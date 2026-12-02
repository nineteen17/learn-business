// `npm run law-links`: checks every case, guidance and bill link the Business law course cites (data/law/sources.ts).
// Each must load from its official site and contain its `check` text. Sections of Acts are checked by
// `npm run law` (scripts/law-check.mjs), which `npm run law-links` runs first.
//
// A site that blocks automated access (BAILII) is marked `robots: false` in the sources: its link is listed
// to check by hand, and not fetched. Needs the internet; takes under a minute.
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../data/law/sources.ts", import.meta.url), "utf8");
const unhtml = (s) => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#0?39;|&rsquo;|&#8217;/g, "’").replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/\s+/g, " ");
const norm = (s) => s.replace(/[’']/g, "'").toLowerCase();

// each non-Act source is one object literal: `id: { kind: "...", title: "...", url: "...", check: "..." | robots: false, ...`
const links = [...src.matchAll(/^\s+(\w+): \{ kind: "(case|guidance|bill|textbook)", title: "((?:[^"\\]|\\.)*)", url: "([^"]+)"(?:, (check: "((?:[^"\\]|\\.)*)"|robots: false))?/gm)]
  .map((m) => ({ id: m[1], kind: m[2], title: m[3].replace(/\\"/g, '"'), url: m[4], check: m[6]?.replace(/\\"/g, '"'), robots: m[5] === "robots: false" }));

let problems = 0;
const byHand = [];
console.log(`Checking ${links.length} case and guidance links.\n`);
for (const l of links) {
  if (l.robots) { byHand.push(l); continue; }
  if (!l.check) { console.log(`✗ ${l.id}: no check text`); problems++; continue; }
  try {
    const res = await fetch(l.url, { headers: { "user-agent": "curl/8.0" }, redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = unhtml(await res.text());
    if (!norm(text).includes(norm(l.check))) { console.log(`✗ ${l.id}: loads, but "${l.check}" isn't on the page any more: re-read it\n   ${l.url}`); problems++; continue; }
    console.log(`✓ ${l.id}: ${l.title}${res.url !== l.url ? `\n   (moved to ${res.url}: update the link)` : ""}`);
    if (res.url.replace(/\/$/, "") !== l.url.replace(/\/$/, "")) problems++;
  } catch (e) {
    console.log(`✗ ${l.id}: couldn't load (${e.message})\n   ${l.url}`);
    problems++;
  }
}
if (byHand.length) {
  console.log(`\nThese sites block automated checks; open each by hand and confirm it's the case cited:`);
  for (const l of byHand) console.log(`  ↷ ${l.title}\n    ${l.url}`);
}
console.log(problems ? `\n${problems} link(s) to look at.` : `\nAll ${links.length - byHand.length} checkable links load and show their text.`);
process.exitCode = problems ? 1 : 0;
