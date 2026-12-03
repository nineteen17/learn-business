import { describe, expect, it } from "vitest";
import { GLOSSARY } from "@/data/glossary";
import { accountingMenu, type CourseMenu } from "@/lib/courseMenus";
import { buildMap, pagePath } from "@/lib/study/map";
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

  it("Accounting: every term appears exactly once, and none is left over", () => {
    const parts = buildMap(accountingMenu(), GLOSSARY, ACCOUNTING_MAP_EXTRA);
    const all = parts.flatMap((p) => p.lessons.flatMap((l) => l.terms));
    expect(all.length).toBe(GLOSSARY.length);
    expect(new Set(all).size).toBe(GLOSSARY.length);
    expect(parts.some((p) => p.label === "Other")).toBe(false);
  });
});
