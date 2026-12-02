/**
 * The Business law course: its Parts, topics and certainty badges. Plan: docs/LAW.md.
 * Built in six phases; all 13 Parts are now built.
 * Parts 1–12 apply to every business; Part 13 (🏢) is the law only large and listed companies need.
 */
import { LAW_SOURCES, type LawSource, type LawSourceId } from "./sources";
import { TOPICS_1 } from "./topics1";
import { TOPICS_2 } from "./topics2";
import { TOPICS_3 } from "./topics3";
import { TOPICS_4 } from "./topics4";
import { TOPICS_5 } from "./topics5";
import { TOPICS_6 } from "./topics6";
import { TOPICS_7 } from "./topics7";
import { TOPICS_8 } from "./topics8";
import { TOPICS_9 } from "./topics9";
import { TOPICS_10 } from "./topics10";
import { TOPICS_11 } from "./topics11";
import { TOPICS_12 } from "./topics12";
import { TOPICS_13 } from "./topics13";

export type Badge = "plain" | "facts" | "review";
export const BADGES: Record<Badge, { icon: string; label: string; means: string; cls: string }> = {
  plain: { icon: "🟢", label: "The Act says it plainly", means: "The rule is in the words of an Act or regulation. The section is cited and linked.", cls: "bg-emerald-50 text-emerald-900 ring-emerald-200" },
  facts: { icon: "🟡", label: "Depends on the facts", means: "The law sets a test, and how it applies depends on the facts and on what courts have decided. The leading case or official guidance is cited.", cls: "bg-amber-50 text-amber-900 ring-amber-200" },
  review: { icon: "🔴", label: "Under review", means: "A bill is before Parliament, or a new Act has passed but isn't in force yet. What applies until then is set out, and the bill or Act is linked.", cls: "bg-rose-50 text-rose-900 ring-rose-200" },
};

/** Parts 1–12 are for every business; 13 only for large and listed companies */
export type Group = "all" | "markets";
export const GROUPS: Record<Group, { icon: string; title: string; blurb: string }> = {
  all: { icon: "⚖️", title: "Law for every business", blurb: "The law a café and a listed company share: the legal system, companies and directors, contracts, consumers, employment, safety, civil wrongs, property, intellectual property, privacy and insolvency." },
  markets: { icon: "🏢", title: "Companies and markets law (optional)", blurb: "Only for large and listed companies: raising money from the public, market rules, takeovers, big mergers and overseas investment." },
};

/** one rule a topic states, how certain it is, and the law that says so */
export interface Claim {
  badge: Badge;
  claim: string;
  sources: LawSourceId[];
}

export type Interactive = "forum" | "deadline" | "solvency" | "liability" | "contract" | "cancel" | "cga" | "worker" | "dismissal" | "notifiable" | "negligence" | "priority" | "breach" | "rank";

export interface Topic {
  slug: string;
  title: string;
  icon: string;
  blurb: string;
  claims: Claim[];
  /** the rule in plain words (RichText: paragraphs, **bold**, [[glossary]] links, • lists) */
  idea: string;
  example: { title: string; text: string; cafe?: boolean };
  /** leading cases, each with why it matters here */
  cases?: { source: LawSourceId; why: string }[];
  interactive?: Interactive;
  tryThis?: string[];
  /** "When to get a lawyer" */
  lawyer: string;
  mistakes: string[];
  drills: string[];
}

export interface Part {
  n: number;
  slug: string;
  title: string;
  icon: string;
  group: Group;
  blurb: string;
  topics: Topic[];
}

export const PARTS: Part[] = [
  { n: 1, slug: "legal-system", group: "all", title: "The NZ legal system", icon: "🏛️", blurb: "Where law comes from and how to read a section, which court or tribunal hears what, precedent, Te Tiriti o Waitangi, and how long you have to bring a claim.", topics: TOPICS_1 },
  { n: 2, slug: "structures", group: "all", title: "Business structures and companies", icon: "🏢", blurb: "Sole trader, partnership or company; separate legal personality and its limits; the constitution and shareholders' votes; shareholder agreements; and keeping a company in good standing.", topics: TOPICS_2 },
  { n: 3, slug: "directors", group: "all", title: "Directors' duties", icon: "🧑‍⚖️", blurb: "Who counts as a director; good faith and conflicts; reckless trading and the Debut Homes and Mainzeal cases; care and reliance on advice; dividends and the solvency test; and when directors are personally liable.", topics: TOPICS_3 },
  { n: 4, slug: "contracts", group: "all", title: "Contracts: making them", icon: "✍️", blurb: "What makes a contract; offer and acceptance; consideration, intention and deeds; minors, companies and the contracts that must be in writing; and electronic contracts and signatures.", topics: TOPICS_4 },
  { n: 5, slug: "contract-problems", group: "all", title: "Contracts: terms, problems and remedies", icon: "🧩", blurb: "How contracts are read; misrepresentation and mistake; when you can cancel; damages and other remedies; unfair contract terms; and third parties.", topics: TOPICS_5 },
  { n: 6, slug: "consumer", group: "all", title: "Consumer law", icon: "🛒", blurb: "Misleading conduct; unsubstantiated claims, pricing and unconscionable conduct; consumer guarantees; contracting out between businesses; food law; and the Commerce Commission's enforcement.", topics: TOPICS_6 },
  { n: 7, slug: "employment", group: "all", title: "Employment law", icon: "🧑‍🍳", blurb: "Employee or contractor and the 2026 gateway test; employment agreements and trial periods; good faith; wages, deductions and breaks; holidays and the Employment Leave Act; dismissal and personal grievances; and restraints.", topics: TOPICS_7 },
  { n: 8, slug: "health-safety", group: "all", title: "Health, safety and accidents", icon: "🦺", blurb: "The PCBU's duty and what's reasonably practicable; officers' due diligence; notifiable events; ACC and the bar on suing; and offences, penalties and the 2027 reform.", topics: TOPICS_8 },
  { n: 9, slug: "torts", group: "all", title: "Torts: civil wrongs", icon: "⚠️", blurb: "Negligence and what ACC leaves for the courts; negligent advice; occupiers' liability; nuisance, noise and Parliament's 2026 climate bar; defamation and online reviews; and vicarious liability.", topics: TOPICS_9 },
  { n: 10, slug: "property", group: "all", title: "Leases, property and security", icon: "🔑", blurb: "Commercial leases; unpaid rent, cancellation and relief; personal property securities and the PPSR; suppliers' retention of title; and personal guarantees.", topics: TOPICS_10 },
  { n: 11, slug: "ip-privacy", group: "all", title: "Intellectual property, competition and privacy", icon: "™️", blurb: "Trade marks and passing off; copyright and music licences; cartels and the Commerce Act; the Privacy Act's principles; and notifiable privacy breaches.", topics: TOPICS_11 },
  { n: 12, slug: "insolvency", group: "all", title: "Insolvency, debt recovery and disputes", icon: "📉", blurb: "Getting paid and the statutory demand; liquidation and where a creditor ranks; voidable transactions; when your own company can't pay; bankruptcy and its alternatives; and resolving disputes.", topics: TOPICS_12 },
  { n: 13, slug: "markets", group: "markets", title: "Companies and markets law", icon: "📈", blurb: "Raising money from the public; continuous disclosure; insider trading; the Takeovers Code; mergers and clearance; overseas investment consent; and large companies' reporting and audit.", topics: TOPICS_13 },
];

/** the Parts still to come (docs/LAW.md), shown on the course home */
export const LATER_PARTS: { n: number; title: string; icon: string; group: Group; blurb: string }[] = [];

export const ALL_TOPICS = PARTS.flatMap((p) => p.topics.map((t) => ({ part: p, topic: t })));
export const topicHref = (part: Part, t: Topic) => `/law/${part.slug}/${t.slug}`;
export const partOf = (slug: string) => PARTS.find((p) => p.slug === slug);
export const findTopic = (partSlug: string, slug: string) => partOf(partSlug)?.topics.find((t) => t.slug === slug);

export function topicBadges(t: Topic): Badge[] {
  return (["plain", "facts", "review"] as Badge[]).filter((b) => t.claims.some((c) => c.badge === b));
}

/** the badge rule: 🟢 cites an Act in force; 🟡 a case or official guidance; 🔴 a bill, or an Act not yet in force */
export function claimProblems(c: Claim): string | null {
  if (!c.sources.length) return "no source";
  const kinds = c.sources.map((s) => LAW_SOURCES[s].kind);
  if (c.badge === "plain" && !c.sources.some((s) => LAW_SOURCES[s].kind === "act" && !(LAW_SOURCES[s] as LawSource).ref?.inForce)) return "says the Act is plain, but cites no section in force";
  if (c.badge === "facts" && !kinds.some((k) => k === "case" || k === "guidance")) return "depends on the facts, but cites no case or guidance";
  if (c.badge === "review" && !kinds.includes("bill") && !c.sources.some((s) => (LAW_SOURCES[s] as LawSource).ref?.inForce)) return "under review, but cites no bill or Act not yet in force";
  return null;
}
