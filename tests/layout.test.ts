import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/** every page.tsx under app/ */
function pages(dir = "app"): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? pages(p) : n === "page.tsx" ? [p] : [];
  });
}

// docs/UI-FIX.md: one page frame (lib/ui.ts PAGE / FRAME), the same width as the header, so pages don't jump
describe("page layout", () => {
  const files = pages();

  it("finds the pages", () => {
    expect(files.length).toBeGreaterThan(30);
  });

  it.each(files)("%s doesn't set its own outer width", (f) => {
    const s = readFileSync(f, "utf8");
    // an outer container is a centred box with a page-sized width; pages must use PAGE or FRAME instead
    expect(s).not.toMatch(/mx-auto[^"]*max-w-(4xl|5xl|6xl|7xl)/);
  });

  it.each(files)("%s sits in the shared frame", (f) => {
    const s = readFileSync(f, "utf8");
    // either the frame itself, or a shell that uses it (the accounting cycle's StepShell)
    expect(/\bPAGE\b|\bFRAME\b|StepShell/.test(s)).toBe(true);
  });

  it("the frame matches the header's width and side padding", () => {
    const ui = readFileSync("lib/ui.ts", "utf8");
    const nav = readFileSync("components/CourseNav.tsx", "utf8");
    expect(ui).toMatch(/FRAME = "mx-auto w-full max-w-7xl px-4"/);
    expect(nav).toMatch(/mx-auto flex max-w-7xl items-center gap-2 px-4/);
  });

  it("the scrollbar's space is always reserved", () => {
    expect(readFileSync("app/globals.css", "utf8")).toMatch(/scrollbar-gutter:\s*stable/);
  });
});
