/**
 * The Business finance course: its Parts, topics and evidence badges. Plan: docs/FINANCE.md.
 * All 11 Parts are built (phases 1–6).
 * The course has three groups: foundations for both halves (Parts 1–3), 🏪 finance for a small business (4–7) and 🏢 companies and markets (8–11).
 */
import { SOURCES, type SourceId } from "./sources";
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

export type Badge = "settled" | "mostly" | "contested";
export const BADGES: Record<Badge, { icon: string; label: string; means: string; cls: string }> = {
  settled: { icon: "🟢", label: "Standard method", means: "In every finance textbook; the maths or method is agreed.", cls: "bg-emerald-50 text-emerald-900 ring-emerald-200" },
  mostly: { icon: "🟡", label: "Works, with caveats", means: "Good evidence, but smaller, or more dependent on the setting, than often claimed. The caveats are stated.", cls: "bg-amber-50 text-amber-900 ring-amber-200" },
  contested: { icon: "🔴", label: "Contested", means: "The evidence is mixed, or a famous model predicts poorly. What the studies on each side show is set out.", cls: "bg-rose-50 text-rose-900 ring-rose-200" },
};

/** the three groups of Parts */
export type Half = "both" | "small" | "markets";
export const HALVES: Record<Half, { icon: string; title: string; blurb: string }> = {
  both: { icon: "🧱", title: "Foundations", blurb: "The tools both halves run on: money over time, whether an investment is worth it, and risk and return." },
  small: { icon: "🏪", title: "Finance for a small business", blurb: "Kōwhai's decisions: borrowing, cash, lease or buy, raising money, and what the café is worth." },
  markets: { icon: "🏢", title: "Companies and markets", blurb: "The corporate finance and investing half of a degree: bonds, shares, portfolios, capital structure and derivatives." },
};

/** one claim a topic makes, how well supported it is, and what says so */
export interface Claim {
  badge: Badge;
  claim: string;
  sources: SourceId[];
}

export type Interactive =
  | "compound" | "tvm" | "loan" | "effective"
  | "payback" | "npv" | "irr" | "compare" | "tornado"
  | "history" | "diversify" | "required"
  | "lenders" | "covenants"
  | "cycle" | "runway" | "leasebuy" | "funding"
  | "valuation"
  | "bond" | "frontier"
  | "wacc" | "leverage" | "forward" | "payoff";

export interface Topic {
  slug: string;
  title: string;
  icon: string;
  blurb: string;
  claims: Claim[];
  /** the idea in plain words (RichText: paragraphs, **bold**, [[glossary]] links, • lists) */
  idea: string;
  example: { title: string; text: string; cafe?: boolean };
  interactive?: Interactive;
  tryThis?: string[];
  /** "Where this method breaks" */
  breaks: string;
  mistakes: string[];
  drills: string[];
}

export interface Part {
  n: number;
  slug: string;
  title: string;
  icon: string;
  half: Half;
  blurb: string;
  topics: Topic[];
}

export const PARTS: Part[] = [
  { n: 1, slug: "time-value", half: "both", title: "Money over time", icon: "⏳", blurb: "Why a dollar today beats a dollar later: interest and compounding, present and future values, annuities, Kōwhai's loan payment by payment, effective rates and inflation.", topics: TOPICS_1 },
  { n: 2, slug: "investment", half: "both", title: "Is it worth it? Investment decisions", icon: "🧮", blurb: "Payback, net present value and IRR, choosing between projects, which cash flows count, sensitivity, the value of waiting, and how firms really decide. The second site is the example.", topics: TOPICS_2 },
  { n: 3, slug: "risk-return", half: "both", title: "Risk and return", icon: "🎲", blurb: "Measuring risk, a century of returns from shares, bonds and cash, diversification, and what return the owners of a small business should want.", topics: TOPICS_3 },
  { n: 4, slug: "borrowing", half: "small", title: "Borrowing", icon: "🏦", blurb: "How banks decide, security and personal guarantees, kinds of business borrowing and what each really costs, fixed or floating, covenants, and the after-tax cost.", topics: TOPICS_4 },
  { n: 5, slug: "cash", half: "small", title: "Cash and working capital", icon: "💧", blurb: "Why profit isn't cash, the cash conversion cycle, trade credit, how growth eats cash, tax and GST timing, and what to do with surplus cash.", topics: TOPICS_5 },
  { n: 6, slug: "raising-money", half: "small", title: "Lease or buy, and raising money", icon: "🤝", blurb: "Lease or buy, the premises lease, owners' money against debt or a new shareholder, angels and crowdfunding, and funding the second site.", topics: TOPICS_6 },
  { n: 7, slug: "valuing", half: "small", title: "Valuing, buying and selling a small business", icon: "🏷️", blurb: "Three ways to value a business, normalising profit, what Kōwhai is worth, goodwill, due diligence and deal terms, and selling and tax.", topics: TOPICS_7 },
  { n: 8, slug: "bonds-shares", half: "markets", title: "Bonds and shares", icon: "📜", blurb: "How markets work, bond prices and yields, the yield curve, credit risk, valuing shares, and IPOs.", topics: TOPICS_8 },
  { n: 9, slug: "portfolios", half: "markets", title: "Portfolios, prices and market efficiency", icon: "📊", blurb: "Portfolio theory, CAPM and its evidence, factor models, efficient markets, active against passive, behavioural finance, and judging a pitch.", topics: TOPICS_9 },
  { n: 10, slug: "capital-structure", half: "markets", title: "Capital structure and payout", icon: "⚖️", blurb: "The cost of capital, whether borrowing changes value, debt and NZ's imputation, trade-off and pecking order, dividends and buybacks, Kōwhai's dividend, and agency costs.", topics: TOPICS_10 },
  { n: 11, slug: "risk-management", half: "markets", title: "Risk management and derivatives", icon: "🛡️", blurb: "The risks a business faces, forwards and futures, swaps, options and how they're priced, whether hedging adds value, and insurance.", topics: TOPICS_11 },
];

/** the Parts still to come (docs/FINANCE.md), shown on the course home */
export const LATER_PARTS: { n: number; title: string; icon: string; half: Half; blurb: string }[] = [
];

export const ALL_TOPICS = PARTS.flatMap((p) => p.topics.map((t) => ({ part: p, topic: t })));
export const topicHref = (part: Part, t: Topic) => `/finance/${part.slug}/${t.slug}`;
export const partOf = (slug: string) => PARTS.find((p) => p.slug === slug);
export const findTopic = (partSlug: string, slug: string) => partOf(partSlug)?.topics.find((t) => t.slug === slug);

export function topicBadges(t: Topic): Badge[] {
  return (["settled", "mostly", "contested"] as Badge[]).filter((b) => t.claims.some((c) => c.badge === b));
}

/** the badge rule: 🟢 needs a textbook; 🟡 and 🔴 need a review, survey or study */
export function claimProblems(c: Claim): string | null {
  const kinds = c.sources.map((s) => SOURCES[s].kind);
  if (!c.sources.length) return "no source";
  if (c.badge === "settled" && !kinds.some((k) => k === "textbook" || k === "law")) return "standard method, but no textbook (or Act) cited";
  if (c.badge !== "settled" && !kinds.some((k) => k === "survey" || k === "review" || k === "study")) return `${c.badge}, but no review or study cited`;
  return null;
}
