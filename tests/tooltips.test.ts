import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/** every .tsx file under a folder */
const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? files(p) : p.endsWith(".tsx") ? [p] : [];
});

describe("hover tooltips", () => {
  // An unnamed group-hover tooltip opens whenever ANY ancestor with the `group` class is hovered,
  // which made every term's tooltip in a "How to use this" box pop up at once. Tooltips must use a named group.
  it("show and hide with a named group (group-hover/name), never a bare group-hover", () => {
    const bad = [...files("components"), ...files("app")].filter((f) => /group-(hover|focus-within):(block|inline|flex|visible|opacity-100)/.test(readFileSync(f, "utf8")));
    expect(bad).toEqual([]);
  });
});
