/**
 * The Economics for business course: its Parts, topics and consensus badges. Plan: docs/ECONOMICS.md.
 * Phases 1–5 build all eight Parts.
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

export type Badge = "settled" | "mostly" | "contested";
export const BADGES: Record<Badge, { icon: string; label: string; means: string; cls: string }> = {
  settled: { icon: "🟢", label: "Settled", means: "Taught as settled: standard in the textbooks, and economists across the spectrum agree.", cls: "bg-emerald-50 text-emerald-900 ring-emerald-200" },
  mostly: { icon: "🟡", label: "Mostly agreed", means: "Most economists agree, with caveats. The caveats are stated.", cls: "bg-amber-50 text-amber-900 ring-amber-200" },
  contested: { icon: "🔴", label: "Contested", means: "Economists genuinely disagree. The main positions are shown with the evidence for each.", cls: "bg-rose-50 text-rose-900 ring-rose-200" },
};

/** one claim a topic makes, how settled it is, and what says so */
export interface Claim {
  badge: Badge;
  claim: string;
  sources: SourceId[];
}

export type Interactive =
  | "sandbox-demand" | "sandbox-supply" | "sandbox-equilibrium" | "sandbox-surplus" | "sandbox-tax" | "sandbox-control"
  | "elasticity" | "costs" | "profit" | "marginal-hour" | "baristas" | "tariff" | "badges"
  | "lemons" | "monopoly" | "game"
  | "labour" | "minimum-wage" | "externality" | "pollution-fix" | "public-goods"
  | "ad-as" | "central-bank" | "money-creation" | "exchange-rate"
  | "lenses";

export interface Topic {
  slug: string;
  title: string;
  icon: string;
  /** one line, for lists */
  blurb: string;
  /** the consensus claims; empty only for the page that explains the badges */
  claims: Claim[];
  /** the idea in plain words (RichText: paragraphs, **bold**, [[glossary]] links, • lists) */
  idea: string;
  example: { title: string; text: string; cafe?: boolean };
  interactive?: Interactive;
  /** what to try in the interactive */
  tryThis?: string[];
  /** "Where this model breaks": the model's assumptions and when they fail */
  breaks: string;
  /** a different heading for the breaks box (the schools of thought use "What held up, and its critics") */
  breaksTitle?: string;
  /** ideas this page credits that are taught in full elsewhere: "part-slug/topic-slug" (Part 8) */
  taughtIn?: { idea: string; at: string }[];
  mistakes: string[];
  /** drill keys for "Practise this" */
  drills: string[];
}

export interface Part {
  n: number;
  slug: string;
  title: string;
  icon: string;
  blurb: string;
  topics: Topic[];
}

export const PARTS: Part[] = [
  { n: 1, slug: "thinking", title: "Thinking like an economist", icon: "🧠", blurb: "Scarcity, trade-offs, the margin, incentives, and how economists use models and evidence.", topics: TOPICS_1 },
  { n: 2, slug: "markets", title: "Markets: supply and demand", icon: "⚖️", blurb: "How prices are set, why they move, who gains from trade, and what taxes and price rules do.", topics: TOPICS_2 },
  { n: 3, slug: "firms", title: "Firms, costs and production", icon: "🏭", blurb: "Why costs per unit fall then rise, what profit really is, and how a firm picks its output.", topics: TOPICS_3 },
  { n: 4, slug: "behaviour", title: "Behaviour and information", icon: "🧩", blurb: "How real people decide, nudges, and what happens when one side knows more: lemons, moral hazard, signalling, principals and agents.", topics: TOPICS_4 },
  { n: 5, slug: "competition", title: "Market structures and strategy", icon: "♟️", blurb: "From perfect competition to monopoly, cafés as monopolistic competitors, oligopoly and game theory, price discrimination, platforms and competition law.", topics: TOPICS_5 },
  { n: 6, slug: "labour", title: "Labour, inequality and market failure", icon: "👷", blurb: "What sets wages, employers' power over pay, the minimum wage debate, human capital, inequality, externalities, public goods and government failure.", topics: TOPICS_6 },
  { n: 7, slug: "economy", title: "The whole economy", icon: "🌏", blurb: "GDP, unemployment, inflation, the business cycle, central banks and the OCR, money creation, government spending and debt, financial crises, exchange rates and growth.", topics: TOPICS_7 },
  { n: 8, slug: "schools", title: "Schools of thought", icon: "📚", blurb: "A short, fair page for each school: mainstream, Keynesian, monetarist, post-Keynesian, Austrian, MMT, Marxian, behavioural and institutional; the classical economists; and how to read an economics argument.", topics: TOPICS_8 },
];

export const ALL_TOPICS = PARTS.flatMap((p) => p.topics.map((t) => ({ part: p, topic: t })));
export const topicHref = (part: Part, t: Topic) => `/economics/${part.slug}/${t.slug}`;
export const partOf = (slug: string) => PARTS.find((p) => p.slug === slug);
export const findTopic = (partSlug: string, slug: string) => partOf(partSlug)?.topics.find((t) => t.slug === slug);

/** the overall badge for a list: the least settled claim decides */
export function topicBadges(t: Topic): Badge[] {
  return (["settled", "mostly", "contested"] as Badge[]).filter((b) => t.claims.some((c) => c.badge === b));
}

/** the badge rule: 🟢 needs a textbook; 🟡 and 🔴 need a survey, review or study */
export function claimProblems(c: Claim): string | null {
  const kinds = c.sources.map((s) => SOURCES[s].kind);
  if (!c.sources.length) return "no source";
  if (c.badge === "settled" && !kinds.includes("textbook")) return "settled, but no textbook cited";
  if (c.badge !== "settled" && !kinds.some((k) => k === "survey" || k === "review" || k === "study")) return `${c.badge}, but no survey, review or study cited`;
  return null;
}
