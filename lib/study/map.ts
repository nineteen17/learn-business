/**
 * A course's mind map (docs/MIND-MAP.md): Part → lesson → the terms that lesson teaches.
 * Generated from the course menu and the glossary, so there's nothing to write or keep in sync:
 * each term goes under the lesson its `href` points to (the longest matching page, so a term on a sub-page
 * or with a #section still lands in the right lesson).
 */
import type { CourseMenu, MenuLink } from "@/lib/courseMenus";

export interface MapLesson { href: string; label: string; terms: string[]; blurb?: string }
export interface MapPart { href: string; label: string; lessons: MapLesson[] }

/** a page path without its query, #section or trailing slash */
export const pagePath = (href: string) => href.split(/[?#]/)[0].replace(/\/$/, "");

/**
 * Build the map. `extra` names pages outside the menu that teach terms (shown as a last Part, "More").
 * Lessons with no terms are left out; a term on a Part's own page goes under "<Part> overview".
 */
export function buildMap(menu: CourseMenu, terms: { key: string; href?: string }[], extra: MenuLink[] = [], blurbs: Record<string, string> = {}): MapPart[] {
  // a section with a single Part (Accounting's "Explore the books") is named after the section
  const parts: MapPart[] = menu.sections.flatMap((s) => s.parts.map((p) => ({ p, label: s.parts.length === 1 && s.label !== "Parts" ? s.label : p.label }))).map(({ p, label }) => ({
    href: p.href, label,
    lessons: [{ href: p.href, label: "Overview", terms: [] }, ...p.topics.map((t) => ({ href: pagePath(t.href), label: t.label, terms: [] as string[] }))],
  }));
  if (extra.length) parts.push({ href: "", label: "More", lessons: extra.map((x) => ({ href: x.href, label: x.label, terms: [] })) });
  const lessons = parts.flatMap((p) => p.lessons);
  const loose: string[] = [];
  for (const t of terms) {
    const path = t.href ? pagePath(t.href) : "";
    const home = lessons.filter((l) => l.href && (path === l.href || path.startsWith(`${l.href}/`))).sort((a, b) => b.href.length - a.href.length)[0];
    if (home) home.terms.push(t.key);
    else loose.push(t.key);
  }
  if (loose.length) parts.push({ href: "", label: "Other", lessons: [{ href: "", label: "Other terms", terms: loose }] });
  return parts.map((p) => ({ ...p, lessons: p.lessons.filter((l) => l.terms.length).map((l) => (blurbs[l.href] ? { ...l, blurb: blurbs[l.href] } : l)) })).filter((p) => p.lessons.length);
}

/**
 * Keep only the first `keep` Parts (the teaching Parts). Every lesson from a later Part (practice tools,
 * reference pages) moves into the Part most of its terms belong to, so a concept explained on a tool page
 * still sits with the ideas it belongs to.
 */
export function foldLessons(parts: MapPart[], keep: number, partOfTerm: (key: string) => number): MapPart[] {
  const main = parts.slice(0, keep).map((p) => ({ ...p, lessons: [...p.lessons] }));
  for (const l of parts.slice(keep).flatMap((p) => p.lessons)) {
    const count = new Map<number, number>();
    for (const k of l.terms) count.set(partOfTerm(k), (count.get(partOfTerm(k)) ?? 0) + 1);
    const best = [...count.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0] ?? 1;
    main[Math.min(Math.max(best, 1), main.length) - 1].lessons.push(l);
  }
  return main;
}
