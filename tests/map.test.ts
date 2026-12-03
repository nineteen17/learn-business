import { describe, expect, it } from "vitest";
import { GLOSSARY } from "@/data/glossary";
import { accountingMenu, type CourseMenu } from "@/lib/courseMenus";
import { buildMap, foldLessons, pagePath } from "@/lib/study/map";
import { ACCOUNTING_MAP_EXTRA } from "@/lib/study/mapPages";

const menu: CourseMenu = {
  id: "x", links: [],
  sections: [{ label: "Parts", parts: [{ href: "/x/one", label: "1 · One", topics: [{ href: "/x/one/a", label: "A" }, { href: "/x/one/b", label: "B" }] }] }],
};

describe("the mind map", () => {
  it("puts each term under the longest matching page, keeps course order, and drops empty lessons", () => {
    const parts = buildMap(menu, [
      { key: "t1", href: "/x/one/b#bit" }, { key: "t2", href: "/x/one/a/" }, { key: "t3", href: "/x/one?tab=2" }, { key: "t4", href: "/y" },
    ]);
    expect(parts.map((p) => [p.label, p.lessons.map((l) => [l.label, l.terms])])).toEqual([
      ["1 · One", [["Overview", ["t3"]], ["A", ["t2"]], ["B", ["t1"]]]],
      ["Other", [["Other terms", ["t4"]]]],
    ]);
    expect(pagePath("/a/b/?q=1#c")).toBe("/a/b");
  });

  it("folds practice and reference pages into the Part most of their terms belong to", () => {
    const parts = [
      { href: "/1", label: "1", lessons: [{ href: "/1/a", label: "A", terms: ["a"] }] },
      { href: "/2", label: "2", lessons: [{ href: "/2/b", label: "B", terms: ["b"] }] },
      { href: "", label: "Tools", lessons: [{ href: "/t", label: "T", terms: ["x", "y", "z"] }] },
    ];
    const part: Record<string, number> = { x: 2, y: 2, z: 1 };
    const out = foldLessons(parts, 2, (k) => part[k]);
    expect(out.map((p) => p.lessons.map((l) => l.label))).toEqual([["A"], ["B", "T"]]);
  });

  it("Accounting: every term appears exactly once, and none is left over", () => {
    const part = Object.fromEntries(GLOSSARY.map((e) => [e.key, e.part]));
    const parts = foldLessons(buildMap(accountingMenu(), GLOSSARY, ACCOUNTING_MAP_EXTRA), 4, (k) => part[k]);
    expect(parts).toHaveLength(4);
    const all = parts.flatMap((p) => p.lessons.flatMap((l) => l.terms));
    expect(all.length).toBe(GLOSSARY.length);
    expect(new Set(all).size).toBe(GLOSSARY.length);
    expect(parts.some((p) => p.label === "Other")).toBe(false);
  });
});
