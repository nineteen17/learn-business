// Runs after `next build` (npm's postbuild step). Reads every built page and fails if any internal
// link points to a page or file that doesn't exist. A safety net for moving pages between courses.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

/** does this site path ("/accounting/nz/gst/") exist in the built output? */
export function exists(out, path) {
  const p = decodeURIComponent(path.split(/[?#]/)[0]).replace(/^\/+/, "");
  if (!p) return existsSync(join(out, "index.html"));
  return existsSync(join(out, p, "index.html")) || (existsSync(join(out, p)) && statSync(join(out, p)).isFile()) || existsSync(join(out, `${p}.html`));
}

/** the internal links in a page's HTML (absolute site paths, with the base path removed) */
export function internalLinks(html, base = "") {
  const links = [];
  for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const path = base && href.startsWith(base) ? href.slice(base.length) || "/" : href;
    links.push(path);
  }
  return links;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const OUT = "out";
  const base = process.env.PAGES_BASE_PATH ?? "";
  const broken = [];
  let pages = 0, checked = 0;
  (function walk(d) {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".html")) {
        pages++;
        for (const link of internalLinks(readFileSync(p, "utf8"), base)) {
          checked++;
          if (!exists(OUT, link)) broken.push(`${relative(OUT, p).split(sep).join("/")} → ${link}`);
        }
      }
    }
  })(OUT);
  if (broken.length) {
    console.error(`check-links: ${broken.length} broken internal link(s):\n  ${[...new Set(broken)].slice(0, 50).join("\n  ")}`);
    process.exit(1);
  }
  console.log(`check-links: ${checked} internal links in ${pages} pages, none broken`);
}
