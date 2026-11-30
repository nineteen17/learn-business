import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COURSES } from "@/lib/courses";
import { redirectHtml } from "../scripts/build-redirects.mjs";
import { internalLinks } from "../scripts/check-links.mjs";

describe("courses", () => {
  it("each course has a unique id and address, and every built course has its folder", () => {
    expect(new Set(COURSES.map((c) => c.id)).size).toBe(COURSES.length);
    expect(new Set(COURSES.map((c) => c.href)).size).toBe(COURSES.length);
    for (const c of COURSES) {
      expect(c.href).toBe(`/${c.href.slice(1)}`);
      if (c.built) expect(existsSync(`app${c.href}/page.tsx`), c.id).toBe(true);
      expect(c.question.endsWith("?"), c.id).toBe(true);
    }
  });

  it("only the home page sits at the top of app/: every page belongs to a course", () => {
    const courseDirs = new Set(COURSES.map((c) => c.href.slice(1)));
    const topDirs = readdirSync("app", { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
    for (const d of topDirs) expect(courseDirs.has(d), `app/${d} isn't a course folder`).toBe(true);
  });

  it("a redirect page sends an old address on to its new one, keeping the query and hash", () => {
    const html = redirectHtml("glossary/memory-aids/", "accounting");
    // two folders deep: up two, then into the course
    expect(html).toContain('href="../../accounting/glossary/memory-aids/"');
    expect(html).toContain('url=../../accounting/glossary/memory-aids/');
    expect(html).toContain('location.replace("../../accounting/glossary/memory-aids/" + location.search + location.hash)');
    expect(redirectHtml("study/", "accounting")).toContain('"../accounting/study/"');
  });

  it("the link check finds internal links and strips the base path", () => {
    const html = '<a href="/accounting/nz/gst/">x</a><a href="https://ird.govt.nz">y</a><a href="//cdn.x">z</a><link href="/repo/_next/a.css">';
    expect(internalLinks(html)).toEqual(["/accounting/nz/gst/", "/repo/_next/a.css"]);
    expect(internalLinks('<a href="/repo/accounting/">a</a><a href="/repo">b</a>', "/repo")).toEqual(["/accounting/", "/"]);
  });
});
