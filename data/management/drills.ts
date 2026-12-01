/**
 * The Management course's drills: questions made fresh from a seed and marked straight away, with the working.
 * Same format as the other courses' (data/study/core.ts). Keys start "mgmt-" so they never clash.
 */
import { $, $$, int, mc, num, pick, r2, shuffle, type Drill, type Rng } from "@/data/study/core";
import { ALL_TOPICS, topicHref } from "./course";
import { menuMatrix, type MenuClass } from "@/lib/management/costing";

export const MGMT_DRILL_GROUPS = {
  calculate: { title: "Work it out", blurb: "Type the answer. The working is shown afterwards." },
  classify: { title: "Sort it", blurb: "Quick questions: which kind, which costs count, which group." },
};

const learn = (part: string, slug: string) => {
  const t = ALL_TOPICS.find((x) => x.part.slug === part && x.topic.slug === slug)!;
  return { href: topicHref(t.part, t.topic), label: t.topic.title };
};
const fromBank = (rng: Rng, bank: readonly (readonly [string, string, string])[], options: readonly string[], ask: (s: string) => string) => {
  const [s, right, why] = pick(rng, bank);
  return mc(rng, right, options.filter((o) => o !== right), ask(s), `**${right}.** ${why}`);
};
const p1 = (n: number) => Math.round(n * 10) / 10;

/* ───────────── Part 1 ───────────── */

const FIN_OR_MGMT = [
  ["A profit and loss for the year to 31 March, for IRD and the bank", "Financial accounting", "It reports the past to outsiders, in a set format."],
  ["A weekly report of sales and wage cost by day, for Aroha", "Management accounting", "It's for the manager, in whatever form helps, as often as needed."],
  ["The cost of each item on the menu, to decide prices", "Management accounting", "Product costs for decisions are management accounting; there's no required format."],
  ["The balance sheet in the annual financial statements", "Financial accounting", "A statement for outsiders, under reporting rules."],
  ["A forecast of next summer's sales and staffing", "Management accounting", "Forward-looking estimates for planning are management accounting."],
  ["The GST return for the two months to 31 May", "Financial accounting", "A report to an outsider (IRD) under set rules. (It's tax reporting, but it belongs with the financial records, not management reports.)"],
  ["A comparison of this month's food cost % with the target", "Management accounting", "Control against a target the business set for itself."],
] as const;

const finOrMgmt: Drill = {
  key: "mgmt-fin-or-mgmt", title: "Financial or management?", icon: "🔭", part: 1, group: "classify", length: 6, learn: learn("numbers", "management-accounting"),
  blurb: "Which kind of accounting is each report?",
  make: (rng) => fromBank(rng, FIN_OR_MGMT, ["Financial accounting", "Management accounting"], (s) => `**${s}**: financial or management accounting?`),
};

const COST_TYPES = [
  ["Rent of $3,000 a month under a five-year lease", "Fixed", "The same total whatever the sales, within the lease."],
  ["Coffee beans", "Variable", "Each extra coffee uses another 20g, so the total rises in step with sales."],
  ["Card fees of 0.9% of card sales", "Variable", "A percentage of each sale: the total rises with sales."],
  ["The power bill: a daily fixed charge plus a charge per unit used", "Mixed", "A fixed part (the daily charge) and a variable part (the usage)."],
  ["A second barista, needed once the café passes about 60 coffees an hour", "Stepped", "Fixed for a band of activity, then a jump for the whole shift."],
  ["Takeaway cups and lids", "Variable", "One per takeaway drink."],
  ["Business insurance", "Fixed", "The premium doesn't depend on how many coffees are sold."],
  ["A phone plan with a monthly fee plus a charge per call", "Mixed", "A fixed monthly fee and a variable usage part."],
  ["Depreciation of the espresso machine (straight-line)", "Fixed", "Straight-line depreciation is the same each year, whatever the sales."],
  ["Kitchen staff: one cook per 40 lunches a day", "Stepped", "Each cook covers a band of 40 lunches; the 41st needs another."],
  ["A delivery app's 30% commission", "Variable", "A share of each app sale."],
] as const;

const costType: Drill = {
  key: "mgmt-cost-type", title: "Fixed, variable, mixed or stepped?", icon: "📐", part: 1, group: "classify", length: 8, learn: learn("numbers", "cost-behaviour"),
  blurb: "Sort a cost by how it behaves as the café gets busier.",
  make: (rng) => fromBank(rng, COST_TYPES, ["Fixed", "Variable", "Mixed", "Stepped"], (s) => `How does this cost behave as sales rise? **${s}**`),
};

const highLowDrill: Drill = {
  key: "mgmt-high-low", title: "High-low method", icon: "📉", part: 1, group: "calculate", learn: learn("numbers", "high-low"),
  blurb: "Split a mixed cost into its fixed and variable parts.",
  make: (rng) => {
    const fixed = int(rng, 20, 60) * 100;
    const cents = int(rng, 4, 15);
    const rate = cents / 100;
    const lo = int(rng, 20, 30) * 1000, hi = lo + int(rng, 8, 20) * 1000;
    const costLo = r2(fixed + rate * lo), costHi = r2(fixed + rate * hi);
    const mid = lo + int(rng, 2, 6) * 1000;
    const costMid = r2(fixed + rate * mid + int(rng, -3, 3) * 50);
    const askFixed = rng() < 0.5;
    const rows = shuffle(rng, [[lo, costLo], [mid, costMid], [hi, costHi]]).map(([s, c]) => `• Sales ${$$(s)}: staff cost ${$$(c)}`).join("\n");
    const working = `**Variable rate** = (${$$(costHi)} − ${$$(costLo)}) ÷ (${$$(hi)} − ${$$(lo)}) = ${$$(r2(costHi - costLo))} ÷ ${$$(hi - lo)} = **${cents}c per dollar of sales**. Use the highest and lowest **sales** months, not the highest and lowest costs.`;
    if (askFixed) {
      return num(`Three months of a café's figures:\n\n${rows}\n\nUsing the high-low method, what's the **fixed** part of the monthly staff cost?`, fixed,
        `${working} **Fixed** = ${$$(costHi)} − ${rate.toFixed(2)} × ${$$(hi)} = **${$$(fixed)}** a month.`, { tolerance: 1 });
    }
    return num(`Three months of a café's figures:\n\n${rows}\n\nUsing the high-low method, what's the **variable** cost per dollar of sales? (In cents, e.g. 8 for 8c.)`, cents,
      `${working} So the answer is **${cents}** cents.`, { unit: "", tolerance: 0.1 });
  },
};

const contributionDrill: Drill = {
  key: "mgmt-contribution", title: "Contribution", icon: "➕", part: 1, group: "calculate", learn: learn("numbers", "contribution-margin"),
  blurb: "Work out contribution, the margin ratio, and what a change in sales does to profit.",
  make: (rng) => {
    const sales = int(rng, 30, 60) * 10_000;
    const vc = r2(sales * int(rng, 25, 45) / 100);
    const fixed = int(rng, 10, 25) * 10_000;
    const cm = r2(sales - vc);
    const ratio = cm / sales;
    const kind = pick(rng, ["ratio", "profit-change"] as const);
    if (kind === "ratio") {
      const ans = p1(ratio * 100);
      return num(`A café's year: sales **${$$(sales)}**, variable costs **${$$(vc)}**, fixed costs **${$$(fixed)}**. What's its contribution margin ratio, as a %? (One decimal place.)`, ans,
        `Contribution = ${$$(sales)} − ${$$(vc)} = ${$$(cm)}. Ratio = ${$$(cm)} ÷ ${$$(sales)} = **${ans.toFixed(1)}%**. The fixed costs don't come into it.`, { unit: "%" });
    }
    const change = int(rng, 1, 5) * 10_000;
    const ans = r2(change * ratio);
    return num(`A café's year: sales **${$$(sales)}**, variable costs **${$$(vc)}**, fixed costs **${$$(fixed)}**. If sales rise by **${$$(change)}** and nothing else changes, by how much does profit rise?`, ans,
      `Contribution margin ratio = (${$$(sales)} − ${$$(vc)}) ÷ ${$$(sales)} = ${(ratio * 100).toFixed(1)}%. Fixed costs don't change, so profit rises by the extra contribution: ${$$(change)} × ${(ratio * 100).toFixed(1)}% = **${$(ans)}**.`);
  },
};

const DIRECT = [
  ["The bacon in a bacon and egg sandwich (cost object: the sandwich)", "Direct", "It can be traced to the sandwich."],
  ["The café's rent (cost object: a flat white)", "Indirect", "Shared by everything the café sells; it has to be allocated."],
  ["Leo's four hours preparing platters (cost object: that catering job)", "Direct", "Hours spent only on that job can be traced to it."],
  ["Leo's four hours on the counter (cost object: a single flat white)", "Indirect", "He serves hundreds of items; his time can't economically be traced to one coffee."],
  ["The power for the café (cost object: the kitchen)", "Indirect", "Unless the kitchen has its own meter, power is shared and must be allocated."],
  ["The hire of a marquee for one wedding (cost object: that wedding)", "Direct", "Hired only for that job."],
  ["The accountant's annual fee (cost object: a catering job)", "Indirect", "A general overhead of the whole business."],
] as const;

const directIndirect: Drill = {
  key: "mgmt-direct-indirect", title: "Direct or indirect?", icon: "🎯", part: 1, group: "classify", length: 6, learn: learn("numbers", "direct-and-indirect"),
  blurb: "Can the cost be traced to the cost object?",
  make: (rng) => fromBank(rng, DIRECT, ["Direct", "Indirect"], (s) => `Direct or indirect? **${s}**`),
};

const RELEVANT = [
  ["Food and packaging for the job", "Relevant", "Only spent if the job goes ahead."],
  ["Saturday's rent", "Not relevant", "Paid whether or not Kōwhai takes the job: committed."],
  ["The espresso machine bought last year", "Not relevant", "Sunk: already spent, and no option gets it back."],
  ["Leo's extra hours for the job", "Relevant", "Extra wages, only paid if the job goes ahead."],
  ["Mia's rostered Saturday wages", "Not relevant", "Paid either way."],
  ["Café sales lost while Aroha is away at the job", "Relevant", "An opportunity cost: given up only if the job goes ahead."],
  ["Petrol for the delivery", "Relevant", "Only spent for the job."],
  ["A share of the annual insurance premium", "Not relevant", "The premium doesn't change with the job."],
] as const;

const relevant: Drill = {
  key: "mgmt-relevant", title: "Relevant or not?", icon: "🧭", part: 1, group: "classify", length: 8, learn: learn("numbers", "relevant-costs"),
  blurb: "Which costs should drive the decision to take a catering job?",
  make: (rng) => fromBank(rng, RELEVANT, ["Relevant", "Not relevant"], (s) => `Kōwhai is deciding whether to take a Saturday catering job. Is this relevant to the decision? **${s}**`),
};

/* ───────────── Part 2 ───────────── */

const foodCost: Drill = {
  key: "mgmt-food-cost", title: "Food cost %", icon: "🧾", part: 2, group: "calculate", learn: learn("costing", "recipe-costing"),
  blurb: "Work out an item's food cost % from its recipe and its GST-inclusive price.",
  make: (rng) => {
    const price = int(rng, 10, 32) * 0.5;
    const cost = r2(int(rng, 60, 450) / 100);
    const ex = r2(price / 1.15);
    const ans = p1((cost / ex) * 100);
    return num(`An item's ingredients cost **${$(cost)}**. It sells for **${$(price)}** on the menu, including GST. What's its food cost %? (One decimal place.)`, ans,
      `Take GST out first: ${$(price)} ÷ 1.15 = ${$(ex)}. Food cost % = ${$(cost)} ÷ ${$(ex)} = **${ans.toFixed(1)}%**. Using the GST-inclusive price would understate it.`, { unit: "%" });
  },
};

const abc: Drill = {
  key: "mgmt-abc", title: "Activity-based costing", icon: "🏭", part: 2, group: "calculate", learn: learn("costing", "overheads-and-abc"),
  blurb: "Charge an activity's cost by its driver.",
  make: (rng) => {
    const pool = int(rng, 6, 20) * 10_000;
    const batchesA = int(rng, 4, 12) * 100, batchesB = int(rng, 1, 4) * 50;
    const kgB = int(rng, 2, 8) * 1000;
    const rate = pool / (batchesA + batchesB);
    const ans = r2((rate * batchesB) / kgB);
    return num(`A roaster's batch set-up and cleaning costs **${$$(pool)}** a year. The house blend takes **${batchesA}** batches; the single origin **${batchesB}** batches, for **${kgB.toLocaleString("en-NZ")} kg**. Using batches as the cost driver, how much set-up cost goes on each kilo of single origin?`, ans,
      `Rate per batch = ${$$(pool)} ÷ (${batchesA} + ${batchesB}) = ${$(r2(rate))}. Single origin: ${batchesB} × ${$(r2(rate))} = ${$(r2(rate * batchesB))}, ÷ ${kgB.toLocaleString("en-NZ")} kg = **${$(ans)} a kilo**.`, { tolerance: 0.02 });
  },
};

const jobQuoteDrill: Drill = {
  key: "mgmt-job-quote", title: "Quote a job", icon: "📋", part: 2, group: "calculate", learn: learn("costing", "job-and-process-costing"),
  blurb: "Build a catering quote from its costs and a markup.",
  make: (rng) => {
    const food = int(rng, 15, 60) * 10, hours = int(rng, 3, 10), hourly = 27.32, delivery = int(rng, 2, 6) * 10, oh = int(rng, 8, 15);
    const markup = int(rng, 4, 8) / 10;
    const labour = r2(hours * hourly), overhead = hours * oh;
    const costT = r2(food + labour + delivery + overhead);
    const ans = r2(costT * (1 + markup));
    return num(`Quote a catering job: food **${$$(food)}**, **${hours} hours** of labour at **${$(hourly)}** an hour (wage plus KiwiSaver and holiday pay), delivery **${$$(delivery)}**, overhead at **${$$(oh)} per labour hour**, and a **${(markup * 100).toFixed(0)}% markup** on cost. What's the price (before GST)?`, ans,
      `Labour ${hours} × ${$(hourly)} = ${$(labour)}; overhead ${hours} × ${$$(oh)} = ${$$(overhead)}. Cost = ${$$(food)} + ${$(labour)} + ${$$(delivery)} + ${$$(overhead)} = ${$(costT)}. Price = ${$(costT)} × ${(1 + markup).toFixed(1)} = **${$(ans)}**.`, { tolerance: 0.05 });
  },
};

const markupMargin: Drill = {
  key: "mgmt-markup-margin", title: "Markup and margin", icon: "🔁", part: 2, group: "calculate", learn: learn("costing", "job-and-process-costing"),
  blurb: "Turn a markup into a margin, and back.",
  make: (rng) => {
    if (rng() < 0.5) {
      const mu = int(rng, 2, 20) * 10;
      const ans = p1((mu / (100 + mu)) * 100);
      return num(`A ${mu}% markup on cost is what margin on the price? (As a %, one decimal place.)`, ans,
        `Take a cost of $100: the price is $${100 + mu} and the profit $${mu}. Margin = ${mu} ÷ ${100 + mu} = **${ans.toFixed(1)}%**. Margin is always smaller than markup.`, { unit: "%" });
    }
    const mg = int(rng, 2, 8) * 10;
    const ans = p1((mg / (100 - mg)) * 100);
    return num(`A ${mg}% margin on the price is what markup on cost? (As a %, one decimal place.)`, ans,
      `Take a price of $100: the cost is $${100 - mg} and the profit $${mg}. Markup = ${mg} ÷ ${100 - mg} = **${ans.toFixed(1)}%**.`, { unit: "%" });
  },
};

const priceTarget: Drill = {
  key: "mgmt-price-target", title: "Price for a target food cost", icon: "🏷️", part: 2, group: "calculate", learn: learn("costing", "pricing-methods"),
  blurb: "What menu price (including GST) gives a target food cost %?",
  make: (rng) => {
    const cost = r2(int(rng, 80, 500) / 100);
    const target = int(rng, 22, 35) / 100;
    const ex = r2(cost / target);
    const ans = r2(ex * 1.15);
    return num(`An item's ingredients cost **${$(cost)}**. Kōwhai wants a food cost of **${(target * 100).toFixed(0)}%**. What menu price, **including GST**, gives exactly that? (To the cent; in practice it'd be rounded to a tidy price.)`, ans,
      `Price before GST = ${$(cost)} ÷ ${target.toFixed(2)} = ${$(ex)}. Add GST: ${$(ex)} × 1.15 = **${$(ans)}**.`, { tolerance: 0.05 });
  },
};

const MENU_NAMES = ["Flat white", "Pie", "Wrap", "Scone", "Toastie", "Muffin", "Smoothie", "Salad"];
const CLASS_LABEL: Record<MenuClass, string> = { star: "Star", plowhorse: "Plowhorse", puzzle: "Puzzle", dog: "Dog" };

const menuClass: Drill = {
  key: "mgmt-menu-class", title: "Star, plowhorse, puzzle or dog?", icon: "⭐", part: 2, group: "classify", learn: learn("costing", "menu-engineering"),
  blurb: "Place a menu item in the menu matrix.",
  make: (rng) => {
    const names = shuffle(rng, MENU_NAMES).slice(0, 4);
    const items = names.map((n) => ({ id: n, sold: int(rng, 2, 30), contribution: r2(int(rng, 200, 900) / 100) }));
    const m = menuMatrix(items);
    const target = pick(rng, items);
    const cls = m.classes[target.id];
    const right = CLASS_LABEL[cls];
    const table = items.map((i) => `• ${i.id}: ${i.sold} a day, ${$(i.contribution)} contribution each`).join("\n");
    return mc(rng, right, Object.values(CLASS_LABEL).filter((x) => x !== right),
      `A small menu, sold on an average day:\n\n${table}\n\nWhere does the **${target.id}** sit in the menu matrix?`,
      `**${right}.** Total sold: ${m.total}. Popular means at least 70% of an equal share: 0.7 × ${m.total} ÷ ${items.length} = ${m.popularAt.toFixed(1)}; the ${target.id} sells ${target.sold}, so it's ${target.sold >= m.popularAt ? "popular" : "not popular"}. Average contribution per item sold = ${$(r2(m.avgContribution))}; the ${target.id} earns ${$(target.contribution)}, so it's ${target.contribution >= m.avgContribution ? "high" : "low"}.`);
  },
};

const discount: Drill = {
  key: "mgmt-discount", title: "Extra sales a discount needs", icon: "🎟️", part: 2, group: "calculate", learn: learn("costing", "discounts"),
  blurb: "How much must sales rise for a discount to break even?",
  make: (rng) => {
    const margin = int(rng, 40, 75) / 100;
    const cut = int(rng, 1, 6) * 5 / 100;
    const ans = p1((cut / (margin - cut)) * 100);
    return num(`An item has a contribution margin of **${(margin * 100).toFixed(0)}%** of its price. Kōwhai offers **${(cut * 100).toFixed(0)}% off**. By what % must sales of it rise to earn the same total contribution? (One decimal place.)`, ans,
      `Each sale's contribution falls from ${(margin * 100).toFixed(0)}% to ${((margin - cut) * 100).toFixed(0)}% of the old price. Extra sales needed = ${(cut * 100).toFixed(0)} ÷ ${((margin - cut) * 100).toFixed(0)} = **${ans.toFixed(1)}%**.`, { unit: "%" });
  },
};

const appOrderDrill: Drill = {
  key: "mgmt-app-order", title: "What an app order leaves", icon: "🛵", part: 2, group: "calculate", learn: learn("costing", "commissions"),
  blurb: "An item's contribution after a delivery app's commission.",
  make: (rng) => {
    const price = int(rng, 10, 30);
    const comm = int(rng, 15, 35) / 100;
    const food = r2(price * int(rng, 20, 40) / 100);
    const pack = 0.35;
    const ex = r2(price / 1.15), fee = r2(price * comm);
    const ans = r2(ex - fee - food - pack);
    return num(`An item sells for **${$$(price)}** (including GST) through a delivery app that takes **${(comm * 100).toFixed(0)}%** of the menu price (the app's GST on its fee is claimed back). Ingredients cost **${$(food)}** and the box **${$(pack)}**. What does Kōwhai have left from each order?`, ans,
      `Price without GST: ${$$(price)} ÷ 1.15 = ${$(ex)}. Commission: ${$$(price)} × ${(comm * 100).toFixed(0)}% = ${$(fee)}. Left: ${$(ex)} − ${$(fee)} − ${$(food)} − ${$(pack)} = **${$(ans)}**.`, { tolerance: 0.02 });
  },
};

export const MGMT_DRILLS: Drill[] = [
  finOrMgmt, costType, highLowDrill, contributionDrill, directIndirect, relevant,
  foodCost, abc, jobQuoteDrill, markupMargin, priceTarget, menuClass, discount, appOrderDrill,
];

export const MGMT_DRILL_MAP: Record<string, Drill> = Object.fromEntries(MGMT_DRILLS.map((d) => [d.key, d]));
