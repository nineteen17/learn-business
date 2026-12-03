/**
 * Each course's saved-progress key in localStorage. Accounting keeps its original key so nobody's progress resets.
 * The decks (components/study/AccountingStudy.tsx and the others) and the lesson pages' MarkReady both use these.
 */
export const STUDY_KEYS = {
  accounting: "study-v1",
  economics: "econ-study-v1",
  management: "mgmt-study-v1",
  finance: "fin-study-v1",
  law: "law-study-v1",
} as const;
export type CourseId = keyof typeof STUDY_KEYS;

/**
 * What opening a lesson marks ready for Continue (docs/STUDY-GUIDE.md, F5): the cards whose term links to
 * this page (both ways round), and the drills whose "revise" link points here.
 */
export function readyIds(href: string, glossary: readonly { key: string; href?: string }[], drills: readonly { key: string; learn: { href: string } }[], extraDrills: readonly string[] = []) {
  const cards = glossary.filter((e) => e.href?.split("#")[0] === href).flatMap((e) => [`f:${e.key}`, `r:${e.key}`]);
  const ds = new Set([...drills.filter((d) => d.learn.href.split(/[?#]/)[0] === href).map((d) => d.key), ...extraDrills]);
  return [...cards, ...[...ds].map((k) => `d:${k}`)];
}
