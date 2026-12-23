"use client";

import { MGMT_GLOSSARY, type MgmtCategory } from "@/data/management/glossary";
import { MGMT_DRILLS, MGMT_DRILL_GROUPS } from "@/data/management/drills";
import { maskTerm } from "@/data/study/drills";
import { STUDY_KEYS } from "@/lib/study/keys";
import { makeDeck } from "@/components/study/deck";
import { Study } from "@/components/study/Study";

export const MGMT_TOPICS: Record<MgmtCategory, { title: string; about: string }> = {
  basics: { title: "Management accounting basics", about: "Management vs financial accounting, cost objects, direct and indirect costs, overheads." },
  behaviour: { title: "How costs behave", about: "Fixed, variable, mixed and stepped costs, the relevant range, the high-low method and regression." },
  contribution: { title: "Contribution", about: "Contribution, the contribution margin ratio and the contribution format." },
  decisions: { title: "Costs for decisions", about: "Relevant, committed and avoidable costs; full cost; special orders, make or buy, keep or drop, and the limiting factor." },
  costing: { title: "Costing", about: "Recipe cards, food cost %, waste, overhead rates, activity-based costing, job and process costing." },
  pricing: { title: "Pricing and the menu", about: "Markup and margin, cost-plus, competitor and value-based pricing, price endings, menu engineering, promotions, commissions." },
  breakeven: { title: "Break-even", about: "Cost–volume–profit, the sales mix and weighted margin, margin of safety, operating leverage." },
  budgets: { title: "Budgets", about: "The master budget, incremental and zero-based budgeting, rolling forecasts, budget slack, participation, Beyond Budgeting." },
  variances: { title: "Variances", about: "Static and flexed budgets, the sales volume variance, standard costs, price and usage variances." },
  operations: { title: "Operations", about: "Demand forecasts, seasonality, rosters, wage cost %, stable schedules, utilisation, queues, Little's law, lean." },
  stock: { title: "Stock and suppliers", about: "Par levels, safety stock, reorder points, EOQ, theoretical usage, stocktake variance, early-payment discounts, stock-outs." },
  supply: { title: "Supply chain", about: "Landed cost, Customs value, GST on imports, Incoterms, lead time, total cost of ownership, minimum orders, the bullwhip effect and single points of failure." },
  kpis: { title: "Measuring performance", about: "KPIs, leading and lagging indicators, average spend, prime cost, benchmarking, Goodhart's law, the balanced scorecard, NPS." },
  customers: { title: "Customers and sales", about: "Segments and targets, the sales funnel and conversion rates, incremental sales and holdout tests, ROAS, word of mouth, loyalty programs, retention, double jeopardy, lifetime value and acquisition cost." },
  people: { title: "People", about: "Staff turnover and its cost, predictive validity, structured interviews, work samples, onboarding, performance pay, crowding out, Maslow." },
  strategy: { title: "Planning and strategy", about: "Mission, business plans and models, generic strategies, the five forces, SWOT, risk registers, scenarios, survival rates and management fads." },
};

/** Management's deck: its own save keys, so its progress is separate from the other courses' */
export const MGMT_DECK = makeDeck({
  course: "management",
  storageKey: STUDY_KEYS.management,
  settingsKey: "mgmt-study-settings-v1",
  fileName: "kowhai-management-progress",
  glossary: MGMT_GLOSSARY,
  topics: MGMT_TOPICS,
  topicOrder: Object.keys(MGMT_TOPICS),
  parts: { 1: "1 · Numbers", 2: "2 · Costing", 3: "3 · Decisions", 4: "4 · Budgets", 5: "5 · Operations", 6: "6 · Performance", 7: "7 · Customers", 8: "8 · People", 9: "9 · Strategy" },
  aids: [],
  aidGroups: {},
  aidPart: () => 1,
  aidsForTerm: () => [],
  drills: MGMT_DRILLS,
  drillGroups: MGMT_DRILL_GROUPS,
  mask: maskTerm,
  exampleLabel: "Example: ",
  exampleWords: "an example",
  drillsIntro: "Questions marked straight away, with the working for every answer. Numbers are made fresh each time, so there's always a new set.",
  exercises: [],
});

export function ManagementStudy() {
  return <Study deck={MGMT_DECK} />;
}
