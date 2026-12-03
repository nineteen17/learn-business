/**
 * Each course's menu: its sections (a dropdown each on wide screens), their Parts, and each Part's topics.
 * Built from the course data, so a new topic appears in the menu by itself. Used by components/CourseNav.tsx.
 * Each course's layout calls only its own builder, so a page carries only its own course's menu.
 */
import { FOUNDATIONS, NZ_TOPICS } from "@/data/topics";
import { CYCLE_STEPS } from "@/data/cycle";
import { EXPLORE_TOOLS } from "@/app/accounting/explore/tools";
import * as econ from "@/data/economics/course";
import * as mgmt from "@/data/management/course";
import * as fin from "@/data/finance/course";
import * as law from "@/data/law/course";

export interface MenuLink { href: string; label: string }
export interface MenuPart extends MenuLink { topics: MenuLink[] }
export interface MenuSection { label: string; parts: MenuPart[] }
export interface CourseMenu { id: string; sections: MenuSection[]; links: MenuLink[] }

/** every course's menu ends with Continue (one tap to a study round, docs/STUDY-GUIDE.md F1), Study and the Glossary */
const tail = (base: string): MenuLink[] => [{ href: `${base}/study?go=1`, label: "▶ Continue" }, { href: `${base}/study`, label: "Study" }, { href: `${base}/glossary`, label: "Glossary" }];

/** a course whose Parts all have the same shape: number, slug, title and topics */
function partsOf<P extends { n: number; slug: string; title: string; topics: { slug: string; title: string }[] }>(base: string, parts: P[], href: (p: P, t: P["topics"][number]) => string): MenuPart[] {
  return parts.map((p) => ({ href: `${base}/${p.slug}`, label: `${p.n} · ${p.title}`, topics: p.topics.map((t) => ({ href: href(p, t), label: t.title })) }));
}

export function accountingMenu(): CourseMenu {
  const b = "/accounting";
  return {
    id: "accounting",
    sections: [
      {
        label: "Parts",
        parts: [
          { href: `${b}/foundations`, label: "1 · Foundations", topics: FOUNDATIONS.map((t) => ({ href: `${b}/foundations/${t.slug}`, label: t.title })) },
          { href: `${b}/cycle`, label: "2 · The accounting cycle", topics: CYCLE_STEPS.map((s) => ({ href: `${b}/cycle/${s.slug}`, label: `${s.n}. ${s.title}` })) },
          { href: `${b}/nz`, label: "3 · NZ tax and rules", topics: NZ_TOPICS.map((t) => ({ href: `${b}/nz/${t.slug}`, label: t.title })) },
          { href: `${b}/on-the-job`, label: "4 · A year on the job", topics: [] },
        ],
      },
      { label: "Explore the books", parts: [{ href: `${b}/explore`, label: "All the tools", topics: EXPLORE_TOOLS.map((t) => ({ href: `${b}/explore/${t.slug}`, label: t.title })) }] },
    ],
    // the mind map is a pilot in Accounting only (docs/MIND-MAP.md)
    links: [...tail(b), { href: `${b}/map`, label: "Mind map" }],
  };
}

export function economicsMenu(): CourseMenu {
  return { id: "economics", sections: [{ label: "Parts", parts: partsOf("/economics", econ.PARTS, econ.topicHref) }], links: tail("/economics") };
}

export function managementMenu(): CourseMenu {
  return { id: "management", sections: [{ label: "Parts", parts: partsOf("/management", mgmt.PARTS, mgmt.topicHref) }], links: tail("/management") };
}

export function financeMenu(): CourseMenu {
  const halves: fin.Half[] = ["both", "small", "markets"];
  const short: Record<fin.Half, string> = { both: "Foundations", small: "Small business", markets: "Markets" };
  return {
    id: "finance",
    sections: halves.map((h) => ({ label: `${short[h]}`, parts: partsOf("/finance", fin.PARTS.filter((p) => p.half === h), fin.topicHref) })),
    links: tail("/finance"),
  };
}

export function lawMenu(): CourseMenu {
  const groups: law.Group[] = ["all", "markets"];
  const short: Record<law.Group, string> = { all: "Every business", markets: "Markets" };
  return {
    id: "law",
    sections: groups.map((g) => ({ label: `${short[g]}`, parts: partsOf("/law", law.PARTS.filter((p) => p.group === g), law.topicHref) })),
    links: tail("/law"),
  };
}
