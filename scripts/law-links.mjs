// `npm run law-links`: checks every case, guidance and bill link the Business law course cites (data/law/sources.ts).
// Each must load from its official site and contain its `check` text. Sections of Acts are checked by
// `npm run law` (scripts/law-check.mjs), which `npm run law-links` runs first.
//
// A site that blocks automated access (BAILII) is marked `robots: false` in the sources: its link is listed
// to check by hand, and not fetched. Judgments that are PDFs are read with pdftotext (Poppler, which also
// comes with Git for Windows). Needs the internet; takes under a minute.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const src = readFileSync(new URL("../data/law/sources.ts", import.meta.url), "utf8");
const unhtml = (s) => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#0?39;|&rsquo;|&#8217;/g, "’").replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/\s+/g, " ");
const norm = (s) => s.replace(/[’']/g, "'").replace(/\s+/g, " ").toLowerCase();
const PDFTOTEXT = [process.env.PDFTOTEXT, "pdftotext", "C:/Program Files/Git/mingw64/bin/pdftotext.exe"].filter(Boolean);
const pdfText = (buf) => {
  // some pdftotext builds can't read from a pipe, so go through a temporary file
  const dir = mkdtempSync(join(tmpdir(), "law-links-")), file = join(dir, "judgment.pdf");
  writeFileSync(file, buf);
  try {
    for (const cmd of PDFTOTEXT) {
      const out = spawnSync(cmd, ["-q", "-enc", "UTF-8", file, "-"]);
      if (!out.error && out.status === 0) return out.stdout.toString();
    }
    return null;
  } finally { rmSync(dir, { recursive: true, force: true }); }
};

// each non-Act source is one object literal: `id: { kind: "...", title: "...", url: "...", check: "..." | robots: false, ...`
const links = [...src.matchAll(/^\s+(\w+): \{ kind: "(case|guidance|bill|textbook)", title: "((?:[^"\\]|\\.)*)", url: "([^"]+)"(?:, (check: "((?:[^"\\]|\\.)*)"|robots: false))?/gm)]
  .map((m) => ({ id: m[1], kind: m[2], title: m[3].replace(/\\"/g, '"'), url: m[4], check: m[6]?.replace(/\\"/g, '"'), robots: m[5] === "robots: false" }));

let problems = 0, unread = 0, ok = 0;
const byHand = [];
console.log(`Checking ${links.length} case and guidance links.\n`);
for (const l of links) {
  if (l.robots) { byHand.push(l); continue; }
  if (!l.check) { console.log(`✗ ${l.id}: no check text`); problems++; continue; }
  try {
    const res = await fetch(l.url, { headers: { "user-agent": "curl/8.0" }, redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    let text;
    if (buf.subarray(0, 5).toString() === "%PDF-") {
      text = pdfText(buf);
      if (text === null) { console.log(`~ ${l.id}: a PDF that loads, but pdftotext isn't installed to read it\n   ${l.url}`); unread++; continue; }
    } else text = unhtml(buf.toString("utf8"));
    if (!norm(text).includes(norm(l.check))) { console.log(`✗ ${l.id}: loads, but "${l.check}" isn't on the page any more: re-read it\n   ${l.url}`); problems++; continue; }
    if (res.url.replace(/\/$/, "") !== l.url.replace(/\/$/, "")) { console.log(`✗ ${l.id}: moved to ${res.url}: update the link`); problems++; continue; }
    console.log(`✓ ${l.id}: ${l.title}`);
    ok++;
  } catch (e) {
    console.log(`✗ ${l.id}: couldn't load (${e.message})\n   ${l.url}`);
    problems++;
  }
}
if (byHand.length) {
  console.log(`\nThese sites block automated checks; open each by hand and confirm it's the case cited:`);
  for (const l of byHand) console.log(`  ↷ ${l.title}\n    ${l.url}`);
}
console.log(problems
  ? `\n${problems} link(s) to look at.`
  : `\nAll ${ok} checked links load and show their text${unread ? `; ${unread} PDF(s) load but weren't read (install pdftotext)` : ""}.`);
process.exitCode = problems ? 1 : 0;
