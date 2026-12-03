import type { MenuLink } from "@/lib/courseMenus";
import { FOUNDATIONS, NZ_TOPICS } from "@/data/topics";
import { CYCLE_STEPS } from "@/data/cycle";
import { EXPLORE_TOOLS } from "@/app/accounting/explore/tools";

/** accounting pages outside the menu that teach glossary terms (the map's "More" Part) */
export const ACCOUNTING_MAP_EXTRA: MenuLink[] = [
  { href: "/accounting/us-vs-nz", label: "US GAAP vs New Zealand" },
  { href: "/accounting/study/ir4", label: "Do the company tax return yourself" },
];

/** each accounting page's one-line description, for the map (from the lessons' own blurbs) */
export const ACCOUNTING_BLURBS: Record<string, string> = {
  ...Object.fromEntries(FOUNDATIONS.map((t) => [`/accounting/foundations/${t.slug}`, t.blurb])),
  ...Object.fromEntries(CYCLE_STEPS.map((s) => [`/accounting/cycle/${s.slug}`, s.blurb])),
  ...Object.fromEntries(NZ_TOPICS.map((t) => [`/accounting/nz/${t.slug}`, t.blurb])),
  ...Object.fromEntries(EXPLORE_TOOLS.map((t) => [`/accounting/explore/${t.slug}`, t.blurb])),
  "/accounting/on-the-job": "Kōwhai's books task by task, in the order the bookkeeper and accountant actually do them.",
  "/accounting/us-vs-nz": "Every difference between US GAAP and New Zealand's rules, in one place.",
  "/accounting/study/ir4": "Turn Kōwhai's profit into taxable income, and fill in its real IR4 and imputation return.",
  "/accounting/foundations": "The mental model: what the numbers mean, why debits and credits exist, and how records are organised.",
  "/accounting/cycle": "Kōwhai's full financial year, from the first share issue to the closing entries.",
  "/accounting/nz": "GST, payroll, income tax, depreciation and compliance for a small NZ business.",
};
