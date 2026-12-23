/**
 * The Management course: its Parts, topics and evidence badges. Plan: docs/MANAGEMENT.md.
 * All nine Parts are built: Parts 1–8 in phases 1–5, and Part 7 (Customers and sales, docs/CUSTOMERS-SALES.md) on 2026-12-23,
 * which moved People to Part 8 and Planning and strategy to Part 9.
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
import { TOPICS_CUSTOMERS } from "./topicsCustomers";
import { TOPICS_SUPPLY } from "./topicsSupply";

export type Badge = "settled" | "mostly" | "contested";
export const BADGES: Record<Badge, { icon: string; label: string; means: string; cls: string }> = {
  settled: { icon: "🟢", label: "Standard technique", means: "Taught in every management accounting or operations textbook; the method is agreed.", cls: "bg-emerald-50 text-emerald-900 ring-emerald-200" },
  mostly: { icon: "🟡", label: "Works, with caveats", means: "Good evidence it helps, but less, or less often, than its fans claim. The caveats are stated.", cls: "bg-amber-50 text-amber-900 ring-amber-200" },
  contested: { icon: "🔴", label: "Contested or weak evidence", means: "The evidence is mixed, or the idea is popular without much support. What the studies show is set out.", cls: "bg-rose-50 text-rose-900 ring-rose-200" },
};

/** one claim a topic makes, how well supported it is, and what says so */
export interface Claim {
  badge: Badge;
  claim: string;
  sources: SourceId[];
}

export type Interactive =
  | "cost-sorter" | "high-low" | "contribution" | "relevant"
  | "recipe" | "abc" | "job-quote" | "pricing" | "menu-matrix" | "discount" | "commission"
  | "cvp" | "sales-mix" | "leverage" | "special-order" | "make-or-buy" | "keep-or-drop" | "bottleneck"
  | "master-budget" | "flex" | "waterfall" | "standard-cost"
  | "demand" | "roster" | "queue" | "stock" | "stocktake" | "supplier" | "landed-cost" | "tco" | "bullwhip" | "process"
  | "dashboard" | "prime-cost" | "goodhart" | "nps"
  | "segments" | "funnel" | "ad-test" | "star-value" | "stamp-card" | "lifetime-value"
  | "turnover" | "hiring" | "training"
  | "five-forces" | "growth" | "scenarios" | "survival" | "fad-check";

export interface Topic {
  slug: string;
  title: string;
  blurb: string;
  claims: Claim[];
  /** the idea in plain words (RichText: paragraphs, **bold**, [[glossary]] links, • lists) */
  idea: string;
  example: { title: string; text: string; cafe?: boolean };
  interactive?: Interactive;
  tryThis?: string[];
  /** "Where this technique breaks" */
  breaks: string;
  mistakes: string[];
  drills: string[];
}

export interface Part {
  n: number;
  slug: string;
  title: string;
  blurb: string;
  topics: Topic[];
}

export const PARTS: Part[] = [
  { n: 1, slug: "numbers", title: "The manager's numbers", blurb: "The same books, asked different questions: how costs behave, contribution, and which costs matter for a decision.", topics: TOPICS_1 },
  { n: 2, slug: "costing", title: "Costing and pricing", blurb: "What each item really costs, spreading the costs that aren't in a recipe, quoting a job, setting prices, the menu matrix, discounts and delivery apps.", topics: TOPICS_2 },
  { n: 3, slug: "decisions", title: "Break-even and short-term decisions", blurb: "Cost–volume–profit, the sales mix, margin of safety, special orders, make or buy, keep or drop, and the bottleneck.", topics: TOPICS_3 },
  { n: 4, slug: "budgets", title: "Budgets and control", blurb: "The master budget, ways to budget, flexible budgets, variances from budget to actual, standard costing, and the human side of budgets.", topics: TOPICS_4 },
  { n: 5, slug: "operations", title: "Operations: rosters, queues, stock and supply", blurb: "Forecasting demand by the hour, rosters and labour cost, stable schedules, queues, par levels and reorder points, waste and suppliers, importing and the landed cost, total cost of ownership, supply chain risk and the bullwhip effect, and lean.", topics: [...TOPICS_5.slice(0, -1), ...TOPICS_SUPPLY, ...TOPICS_5.slice(-1)] },
  { n: 6, slug: "performance", title: "Measuring performance", blurb: "Choosing KPIs, the café numbers that matter, benchmarking, Goodhart's law, the balanced scorecard, and customer measures.", topics: TOPICS_6 },
  { n: 7, slug: "customers", title: "Customers and sales", blurb: "Who the customers are, how they find you and how catering is sold, whether advertising pays, reviews, loyalty schemes, and what a customer is worth.", topics: TOPICS_CUSTOMERS },
  { n: 8, slug: "people", title: "People", blurb: "The cost of turnover, hiring that predicts performance, training, pay and incentives, goals and feedback, management practices, and popular theories with weak evidence.", topics: TOPICS_7 },
  { n: 9, slug: "strategy", title: "Planning and strategy", blurb: "Mission and plans, the business model, competitive strategy, the five forces, SWOT, growth, risk and scenarios, why small businesses fail, and spotting a management fad.", topics: TOPICS_8 },
];

/** the Parts still to come (docs/MANAGEMENT.md), shown on the course home */
export const LATER_PARTS: { n: number; title: string; blurb: string }[] = [];

export const ALL_TOPICS = PARTS.flatMap((p) => p.topics.map((t) => ({ part: p, topic: t })));
export const topicHref = (part: Part, t: Topic) => `/management/${part.slug}/${t.slug}`;
export const partOf = (slug: string) => PARTS.find((p) => p.slug === slug);
export const findTopic = (partSlug: string, slug: string) => partOf(partSlug)?.topics.find((t) => t.slug === slug);

export function topicBadges(t: Topic): Badge[] {
  return (["settled", "mostly", "contested"] as Badge[]).filter((b) => t.claims.some((c) => c.badge === b));
}

/** the badge rule: 🟢 needs a textbook; 🟡 and 🔴 need a review, meta-analysis or study */
export function claimProblems(c: Claim): string | null {
  const kinds = c.sources.map((s) => SOURCES[s].kind);
  if (!c.sources.length) return "no source";
  if (c.badge === "settled" && !kinds.some((k) => k === "textbook" || k === "law")) return "standard technique, but no textbook (or Act) cited";
  if (c.badge !== "settled" && !kinds.some((k) => k === "survey" || k === "review" || k === "study")) return `${c.badge}, but no review or study cited`;
  return null;
}
