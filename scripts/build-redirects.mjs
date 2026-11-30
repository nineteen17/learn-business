// Runs after `next build` (npm's postbuild step), before the service worker is written.
//
// The accounting course moved from the site root to /accounting (docs/COURSE-FRAMEWORK.md).
// GitHub Pages can't redirect on the server, so for every built accounting page this writes a
// small page at its old address that sends the browser on, keeping any ?query and #hash.
// Paths are relative, so it works at the site root and under /<repo-name>/ alike.
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

/** the course folders whose pages used to live at the site root */
export const MOVED = { accounting: "accounting" };

/** old page folder ("cycle/analyse/") → the redirect page's HTML */
export function redirectHtml(oldDir, course) {
  const depth = oldDir.split("/").filter(Boolean).length;
  const target = `${"../".repeat(depth)}${course}/${oldDir}`;
  const t = JSON.stringify(target);
  return `<!doctype html>
<html lang="en-NZ"><head><meta charset="utf-8">
<title>Moved</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${t} + location.search + location.hash)</script>
</head><body><p>This page has moved: <a href="${target}">go to its new address</a>.</p></body></html>
`;
}

/** every built page folder under out/<course>/, as "cycle/analyse/" (the course home itself is skipped: "/" is now the course chooser) */
export function pagesUnder(out, course) {
  const root = join(out, course);
  const dirs = [];
  (function walk(d) {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (f === "index.html" && d !== root) dirs.push(relative(root, d).split(sep).join("/") + "/");
    }
  })(root);
  return dirs.sort();
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const OUT = "out";
  let n = 0;
  for (const course of Object.keys(MOVED)) {
    for (const dir of pagesUnder(OUT, course)) {
      const file = join(OUT, dir, "index.html");
      // never overwrite a real page: a new course must not share a top-level name with an old address
      if (existsSync(file)) throw new Error(`build-redirects: ${file} already exists; the old address /${dir} is taken`);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, redirectHtml(dir, course));
      n++;
    }
  }
  console.log(`redirects: ${n} old addresses point to their new pages`);
}
