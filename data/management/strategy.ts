/**
 * Figures for Part 8 (planning and strategy). Year 2's results come from the books (data/books/budget.ts); NZ business
 * survival rates are Stats NZ's; the scenarios, growth options, risks and five-forces ratings are assumed, and labelled.
 */
import { cvp } from "@/lib/management/decisions";
import { STATIC } from "./budgets";

/* ───────────── year 2, from the books ───────────── */

/** year 2's actual results, split into what moves with sales and what doesn't */
export const Y2 = (() => {
  const a = STATIC.actual;
  const variable = STATIC.lines.filter((l) => l.variable).reduce((s, l) => s + l.actual, 0);
  const fixed = STATIC.lines.filter((l) => l.section === "Expenses" && !l.variable).reduce((s, l) => s + l.actual, 0);
  return { sales: a.revenue, variable, fixed, otherIncome: a.otherIncome, ratio: (a.revenue - variable) / a.revenue, profit: a.profitBeforeTax };
})();

/* ───────────── scenarios for year 3 ───────────── */

export interface Scenario { key: string; name: string; sales: number; ratioPoints: number; fixedRise: number; extraFixed: number; story: string }
/** three stories about year 3 (assumed), each against year 2's actual results */
export const SCENARIOS: Scenario[] = [
  { key: "down", name: "Downturn", sales: -0.08, ratioPoints: -0.02, fixedRise: 0.03, extraFixed: 0, story: "A recession and a new café down the road: sales fall 8%, and dairy prices rise faster than Kōwhai can raise its prices (2 points off the margin)." },
  { key: "base", name: "Steady", sales: 0.04, ratioPoints: 0, fixedRise: 0.03, extraFixed: 0, story: "More of the same: sales up 4%, costs up with inflation." },
  { key: "up", name: "Busy year", sales: 0.1, ratioPoints: 0, fixedRise: 0.03, extraFixed: 20_000, story: "New offices open nearby: sales up 10%, but a part-time barista is needed for the extra mornings." },
];
export function scenarioResult(s: Scenario) {
  const sales = Y2.sales * (1 + s.sales);
  const ratio = Y2.ratio + s.ratioPoints;
  const fixed = Y2.fixed * (1 + s.fixedRise) + s.extraFixed;
  return { sales, ratio, fixed, ...cvp(sales, fixed, ratio) };
}

/** a risk register (assumed): how likely and how bad, each from 1 to 5, and the response */
export const RISKS = [
  { risk: "The espresso machine breaks down", likelihood: 3, impact: 3, response: "A service contract with a 24-hour call-out; a plunger-coffee plan for the gap." },
  { risk: "Mia leaves", likelihood: 3, impact: 4, response: "Train Leo on the machine; stable rosters; check Mia's pay against the market each year." },
  { risk: "Milk and dairy prices jump", likelihood: 4, impact: 2, response: "Re-cost the menu each quarter; price rises in small steps." },
  { risk: "Road works close the street for weeks", likelihood: 2, impact: 4, response: "Keep three months' fixed costs in cash; push catering and online orders." },
  { risk: "The landlord won't renew the lease", likelihood: 2, impact: 5, response: "Negotiate a right of renewal now, years before the lease ends." },
  { risk: "A food safety incident", likelihood: 1, impact: 5, response: "Follow the food control plan; temperature logs; staff training; insurance." },
  { risk: "The card terminal or internet goes down", likelihood: 3, impact: 2, response: "A mobile backup terminal; accept cash." },
];

/* ───────────── growth options ───────────── */

export interface GrowthOption { key: string; name: string; ratio: number; fixed: number; invest: number; sales: { min: number; max: number; start: number }; capacity: string; note: string }
/** three ways to grow (assumed): the margin on the extra sales, extra fixed costs a year (including depreciation), and the money needed up front */
export const GROWTH: GrowthOption[] = [
  { key: "catering", name: "More catering", ratio: 0.645, fixed: 12_000, invest: 10_000, sales: { min: 0, max: 80_000, start: 30_000 }, capacity: "The kitchen is quiet after 2pm, so most of the extra work fits in hours already paid for.", note: "A van lease and a few extra kitchen hours; chafing dishes and platters up front." },
  { key: "wholesale", name: "Wholesale baking", ratio: 0.45, fixed: 26_000, invest: 8_000, sales: { min: 0, max: 100_000, start: 50_000 }, capacity: "A baker 20 hours a week in the afternoons; the oven is free then.", note: "Banana bread and slices for other cafés: a lower price than at the counter, so a lower margin." },
  { key: "second", name: "A second site", ratio: 0.68, fixed: 160_000, invest: 150_000, sales: { min: 100_000, max: 450_000, start: 300_000 }, capacity: "A whole new café: its own rent, staff and manager, and half of Aroha's time.", note: "Fit-out and equipment up front (depreciated over 10 years, included in the fixed costs)." },
];
export function growthResult(o: GrowthOption, sales: number) {
  const r = cvp(sales, o.fixed, o.ratio);
  return { ...r, payback: r.profit > 0 ? o.invest / r.profit : Infinity };
}

/* ───────────── the five forces ───────────── */

/** how much each force squeezes Kōwhai's profits, from 1 (little) to 5 (a lot) (assumed) */
export const FORCES = [
  { key: "rivals", name: "Rivalry among cafés", rating: 4, why: "Three other cafés within 300 metres, all selling much the same coffee at much the same price." },
  { key: "entrants", name: "Threat of new cafés", rating: 4, why: "Opening a café is cheap to start (a lease, a machine, a fit-out): low barriers to entry." },
  { key: "substitutes", name: "Substitutes", rating: 3, why: "Office coffee machines, the supermarket's cold brew, the petrol station's $3 coffee." },
  { key: "buyers", name: "Customers' power", rating: 3, why: "Each customer buys little, but switching cafés costs them nothing." },
  { key: "suppliers", name: "Suppliers' power", rating: 2, why: "Plenty of roasters, dairies and wholesalers want Kōwhai's business; the lease is the exception." },
];

/* ───────────── business survival in NZ ───────────── */

/**
 * Stats NZ, New Zealand business demography statistics: At February 2025, Table 11: the % of enterprises born in 2015
 * still operating at each February from 2016 to 2025 (provisional).
 */
export const SURVIVAL = {
  years: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  hospitality: [86, 69, 56, 46, 40, 35, 31, 28, 26, 23],
  all: [84, 67, 56, 49, 44, 39, 36, 33, 30, 27],
};

/* ───────────── Kōwhai's business model ───────────── */

export const MODEL = [
  { box: "Customers", text: "Office workers on weekday mornings and at lunch; families and friends at weekend brunch; local businesses for catering." },
  { box: "What they get", text: "Good coffee fast in the morning rush; simple, fresh food; a friendly place to sit." },
  { box: "How they're reached", text: "Foot traffic on the street, regulars, Google reviews, word of mouth for catering." },
  { box: "How it makes money", text: `Café sales (about 98% of revenue) and catering. Each dollar of sales leaves about ${Math.round(Y2.ratio * 100)}c after ingredients, packaging and card fees.` },
  { box: "What it needs", text: "The lease on a good street, the espresso machine and kitchen, skilled baristas, reliable suppliers." },
  { box: "What it costs", text: "Mostly fixed: wages and salaries, rent, power, depreciation, interest. Break-even is most of a year's sales (Part 3)." },
];
