/**
 * The Management course's drills: questions made fresh from a seed and marked straight away, with the working.
 * Same format as the other courses' (data/study/core.ts). Keys start "mgmt-" so they never clash.
 */
import { $, $$, int, mc, num, pick, r2, shuffle, type Drill, type Rng } from "@/data/study/core";
import { ALL_TOPICS, topicHref } from "./course";
import { menuMatrix, type MenuClass } from "@/lib/management/costing";
import { SURVIVAL } from "./strategy";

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
  key: "mgmt-fin-or-mgmt", title: "Financial or management?", part: 1, group: "classify", length: 6, learn: learn("numbers", "management-accounting"),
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
  key: "mgmt-cost-type", title: "Fixed, variable, mixed or stepped?", part: 1, group: "classify", length: 8, learn: learn("numbers", "cost-behaviour"),
  blurb: "Sort a cost by how it behaves as the café gets busier.",
  make: (rng) => fromBank(rng, COST_TYPES, ["Fixed", "Variable", "Mixed", "Stepped"], (s) => `How does this cost behave as sales rise? **${s}**`),
};

const highLowDrill: Drill = {
  key: "mgmt-high-low", title: "High-low method", part: 1, group: "calculate", learn: learn("numbers", "high-low"),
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
  key: "mgmt-contribution", title: "Contribution", part: 1, group: "calculate", learn: learn("numbers", "contribution-margin"),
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
  key: "mgmt-direct-indirect", title: "Direct or indirect?", part: 1, group: "classify", length: 6, learn: learn("numbers", "direct-and-indirect"),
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
  key: "mgmt-relevant", title: "Relevant or not?", part: 1, group: "classify", length: 8, learn: learn("numbers", "relevant-costs"),
  blurb: "Which costs should drive the decision to take a catering job?",
  make: (rng) => fromBank(rng, RELEVANT, ["Relevant", "Not relevant"], (s) => `Kōwhai is deciding whether to take a Saturday catering job. Is this relevant to the decision? **${s}**`),
};

/* ───────────── Part 2 ───────────── */

const foodCost: Drill = {
  key: "mgmt-food-cost", title: "Food cost %", part: 2, group: "calculate", learn: learn("costing", "recipe-costing"),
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
  key: "mgmt-abc", title: "Activity-based costing", part: 2, group: "calculate", learn: learn("costing", "overheads-and-abc"),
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
  key: "mgmt-job-quote", title: "Quote a job", part: 2, group: "calculate", learn: learn("costing", "job-and-process-costing"),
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
  key: "mgmt-markup-margin", title: "Markup and margin", part: 2, group: "calculate", learn: learn("costing", "job-and-process-costing"),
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
  key: "mgmt-price-target", title: "Price for a target food cost", part: 2, group: "calculate", learn: learn("costing", "pricing-methods"),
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
  key: "mgmt-menu-class", title: "Star, plowhorse, puzzle or dog?", part: 2, group: "classify", learn: learn("costing", "menu-engineering"),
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
  key: "mgmt-discount", title: "Extra sales a discount needs", part: 2, group: "calculate", learn: learn("costing", "discounts"),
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
  key: "mgmt-app-order", title: "What an app order leaves", part: 2, group: "calculate", learn: learn("costing", "commissions"),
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

/* ───────────── Part 3 ───────────── */

const breakEvenDrill: Drill = {
  key: "mgmt-break-even", title: "Break-even sales", part: 3, group: "calculate", learn: learn("decisions", "break-even"),
  blurb: "Fixed costs ÷ the contribution margin ratio, and the sales for a target profit.",
  make: (rng) => {
    const fixed = int(rng, 12, 30) * 10_000;
    const ratio = int(rng, 55, 75) / 100;
    const target = rng() < 0.5 ? 0 : int(rng, 2, 8) * 10_000;
    const ans = Math.round((fixed + target) / ratio);
    const ask = target ? `What sales would give a profit of **${$$(target)}**? (To the dollar.)` : "What are its break-even sales? (To the dollar.)";
    const working = target
      ? `Each dollar of sales contributes ${(ratio * 100).toFixed(0)}c. To cover the fixed costs **and** earn the profit: (${$$(fixed)} + ${$$(target)}) ÷ ${(ratio * 100).toFixed(0)}% = **${$$(ans)}**.`
      : `Each dollar of sales contributes ${(ratio * 100).toFixed(0)}c towards the fixed costs. Break-even = ${$$(fixed)} ÷ ${(ratio * 100).toFixed(0)}% = **${$$(ans)}**.`;
    return num(`A café's fixed costs are **${$$(fixed)}** a year and its contribution margin ratio is **${(ratio * 100).toFixed(0)}%**. ${ask}`, ans, working, { tolerance: 1, hint: "To the dollar" });
  },
};

const mixDrill: Drill = {
  key: "mgmt-mix", title: "Break-even with a sales mix", part: 3, group: "calculate", learn: learn("decisions", "sales-mix"),
  blurb: "Weight each product's margin by its share of sales.",
  make: (rng) => {
    const drinkShare = int(rng, 50, 70);
    const dr = int(rng, 68, 80), fr = int(rng, 50, 65);
    const weighted = p1((drinkShare * dr + (100 - drinkShare) * fr) / 100);
    const askBe = rng() < 0.5;
    const working = `Weighted ratio = ${drinkShare}% × ${dr}% + ${100 - drinkShare}% × ${fr}% = **${weighted.toFixed(1)}%**. Weight by share of sales, not a simple average.`;
    if (!askBe) return num(`A café's sales are **${drinkShare}% drinks** (contribution margin ratio **${dr}%**) and **${100 - drinkShare}% food** (ratio **${fr}%**). What's its weighted contribution margin ratio, as a %? (One decimal place.)`, weighted, working, { unit: "%" });
    const fixed = int(rng, 15, 30) * 10_000;
    const ans = Math.round(fixed / (weighted / 100));
    return num(`A café's sales are **${drinkShare}% drinks** (contribution margin ratio **${dr}%**) and **${100 - drinkShare}% food** (ratio **${fr}%**). Fixed costs are **${$$(fixed)}**. What are its break-even sales? (Round the weighted ratio to one decimal place first; answer to the dollar.)`, ans,
      `${working} Break-even = ${$$(fixed)} ÷ ${weighted.toFixed(1)}% = **${$$(ans)}**.`, { tolerance: 2, hint: "To the dollar" });
  },
};

const mosDrill: Drill = {
  key: "mgmt-margin-of-safety", title: "Margin of safety and leverage", part: 3, group: "calculate", learn: learn("decisions", "margin-of-safety"),
  blurb: "How far sales can fall, and how much profit moves when they do.",
  make: (rng) => {
    const sales = int(rng, 30, 60) * 10_000;
    const ratio = int(rng, 55, 75) / 100;
    const fixed = Math.round(sales * ratio * int(rng, 60, 85) / 100 / 1000) * 1000;
    const cm = sales * ratio, profit = cm - fixed, be = fixed / ratio;
    if (rng() < 0.5) {
      const ans = p1((sales - be) / sales * 100);
      return num(`A café sells **${$$(sales)}** a year. Its fixed costs are **${$$(fixed)}** and its contribution margin ratio **${(ratio * 100).toFixed(0)}%**. What's its margin of safety, as a % of sales? (One decimal place.)`, ans,
        `Break-even = ${$$(fixed)} ÷ ${(ratio * 100).toFixed(0)}% = ${$$(Math.round(be))}. Margin of safety = (${$$(sales)} − ${$$(Math.round(be))}) ÷ ${$$(sales)} = **${ans.toFixed(1)}%**.`, { unit: "%" });
    }
    const fall = int(rng, 5, 15);
    const lev = cm / profit;
    const ans = p1(lev * fall);
    return num(`A café sells **${$$(sales)}** a year with fixed costs of **${$$(fixed)}** and a contribution margin ratio of **${(ratio * 100).toFixed(0)}%**. If sales fall by **${fall}%**, by what % does profit fall? (One decimal place.)`, ans,
      `Contribution = ${$$(sales)} × ${(ratio * 100).toFixed(0)}% = ${$$(Math.round(cm))}; profit = ${$$(Math.round(cm))} − ${$$(fixed)} = ${$$(Math.round(profit))}. Operating leverage = contribution ÷ profit = ${lev.toFixed(2)}. Profit falls by ${lev.toFixed(2)} × ${fall}% = **${ans.toFixed(1)}%**: the fixed costs don't fall with sales.`, { unit: "%", tolerance: 0.3 });
  },
};

const specialOrderDrill: Drill = {
  key: "mgmt-special-order", title: "A special order", part: 3, group: "calculate", learn: learn("decisions", "special-orders"),
  blurb: "What a one-off order adds to profit, counting only what changes.",
  make: (rng) => {
    const qty = int(rng, 10, 40) * 10;
    const price = int(rng, 30, 45) / 10;
    const vc = int(rng, 110, 160) / 100;
    const fixedShare = int(rng, 250, 380) / 100;
    const hours = int(rng, 2, 6), rate = 28;
    const displaced = rng() < 0.4 ? int(rng, 10, 30) : 0;
    const lostEach = 3.7;
    const ans = r2(qty * (price - vc) - hours * rate - displaced * lostEach);
    const rush = displaced ? ` It falls in the morning rush, and **${displaced} regulars** would walk out (each would have left **${$(lostEach)}** of contribution).` : " The café has spare capacity at that time.";
    return num(`A conference wants **${qty} coffees** at **${$(price)}** each (before GST). Each coffee's ingredients and cup cost **${$(vc)}**; its share of fixed costs is **${$(fixedShare)}**. The order needs **${hours} extra staff hours** at **${$(rate)}** an hour.${rush} By how much does the order change profit?`, ans,
      `Count only what changes. Contribution: ${qty} × (${$(price)} − ${$(vc)}) = ${$(r2(qty * (price - vc)))}. Extra hours: ${hours} × ${$(rate)} = ${$(hours * rate)}.${displaced ? ` Lost regulars: ${displaced} × ${$(lostEach)} = ${$(r2(displaced * lostEach))}.` : ""} The ${$(fixedShare)} share of fixed costs is paid either way, so it's left out. Change in profit: **${$(ans)}**.`);
  },
};

const makeOrBuyDrill: Drill = {
  key: "mgmt-make-or-buy", title: "Make or buy", part: 3, group: "calculate", learn: learn("decisions", "make-or-buy"),
  blurb: "Compare the outside price with the costs that would really stop.",
  make: (rng) => {
    const units = int(rng, 5, 15) * 10;
    const ing = int(rng, 90, 160) / 100;
    const buy = r2(ing + int(rng, 60, 140) / 100);
    const hours = int(rng, 2, 5), rate = 29;
    const paid = rng() < 0.5;
    const rent = int(rng, 3, 8) * 10;
    const make = r2(units * ing + (paid ? hours * rate : 0));
    const ans = r2(units * buy - make);
    return num(`A café bakes **${units} slices** a week. Ingredients cost **${$(ing)}** a slice, and the baker spends **${hours} hours** at **${$(rate)}** an hour ${paid ? "**paid as extra hours** (they'd be cut if the café bought in)" : "**in quiet time they're paid for anyway**"}. A share of rent of **${$$(rent)}** a week is charged to the kitchen. A bakery would supply the slices at **${$(buy)}** each. How much a week does **making** save compared with buying? (Negative if buying is cheaper.)`, ans,
      `Buying costs ${units} × ${$(buy)} = ${$(r2(units * buy))}. Making costs the ingredients, ${units} × ${$(ing)} = ${$(r2(units * ing))}${paid ? `, plus the extra hours, ${hours} × ${$(rate)} = ${$(hours * rate)}` : " (the baker's hours are paid either way, so they don't count)"}: ${$(make)}. The rent is paid either way. Making saves **${$(ans)}** a week.`);
  },
};

const keepDropDrill: Drill = {
  key: "mgmt-keep-drop", title: "Keep or drop?", part: 3, group: "calculate", learn: learn("decisions", "keep-or-drop"),
  blurb: "What dropping a product really does to profit.",
  make: (rng) => {
    const contribution = int(rng, 30, 90);
    const allocated = contribution + int(rng, 5, 30);
    const avoidable = int(rng, 0, 10);
    const linked = int(rng, 0, 15);
    const ans = r2(avoidable - contribution - linked);
    return num(`A report says a café's pies lose money: they contribute **${$$(contribution)}** a day but are charged **${$$(allocated)}** a day of shared rent and salaries. Dropping them would save **${$$(avoidable)}** a day of pie-warmer power, and lose **${$$(linked)}** a day of contribution from drinks pie buyers also buy. By how much would dropping pies change profit per day? (Negative if profit falls.)`, ans,
      `Lost: the pies' contribution, ${$$(contribution)}, and the linked drinks, ${$$(linked)}. Saved: the avoidable ${$$(avoidable)}. The ${$$(allocated)} of shared costs stays and is charged to everything else. Change: ${$$(avoidable)} − ${$$(contribution)} − ${$$(linked)} = **${$(ans)}** a day.`);
  },
};

const bottleneckDrill: Drill = {
  key: "mgmt-bottleneck", title: "The bottleneck", part: 3, group: "classify", learn: learn("decisions", "bottleneck"),
  blurb: "Which product earns most per minute of the scarce resource?",
  make: (rng) => {
    const names = shuffle(rng, ["Flat white", "Long black", "Mocha", "Chai latte", "Iced latte", "Hot chocolate"]).slice(0, 3);
    const items = names.map((n) => ({ n, c: int(rng, 30, 45) / 10, s: int(rng, 25, 70) }));
    const per = (i: { c: number; s: number }) => r2(i.c / (i.s / 60));
    // one clear winner: if two tie, give the first a little more contribution
    const order = [...items].sort((a, b) => per(b) - per(a));
    if (per(order[0]) === per(order[1])) order[0].c = r2(order[0].c + 0.1);
    const win = [...items].sort((a, b) => per(b) - per(a))[0];
    const list = items.map((i) => `• **${i.n}**: ${$(i.c)} contribution, ${i.s} seconds of machine time`).join("\n");
    return mc(rng, win.n, items.filter((i) => i.n !== win.n).map((i) => i.n),
      `In the morning rush the espresso machine is the bottleneck.\n\n${list}\n\nWhich drink earns the most per minute of machine time?`,
      `**${win.n}.** Per machine minute = contribution ÷ (seconds ÷ 60): ${items.map((i) => `${i.n} ${$(i.c)} ÷ ${(i.s / 60).toFixed(2)} = ${$(per(i))}`).join("; ")}. When a resource is scarce, rank by contribution per unit of it.`);
  },
};

/* ───────────── Part 4 ───────────── */

const APPROACHES = [
  ["Next year's budget is this year's figures plus 3% for price rises and the agreed pay rises", "Incremental budgeting", "It starts from last year and adjusts for known changes."],
  ["Every cost must be justified from nothing: what it's for, and what would happen without it", "Zero-based budgeting", "Nothing carries forward automatically."],
  ["Each month the plan is updated so it always covers the next twelve months", "Rolling forecast", "The period just ended drops off and a new one is added."],
  ["Sales are budgeted first; purchases, wages, overheads, profit and cash follow from them", "Master budget", "The linked set of budgets, built in order from the sales budget."],
  ["No fixed annual targets: rolling forecasts, targets relative to competitors, decisions pushed down", "Beyond Budgeting", "It replaces the fixed annual budget rather than improving it."],
  ["The café's marketing spend is rebuilt from scratch this year, asking what each item achieves", "Zero-based budgeting", "Justifying the cost from zero, even for one area."],
  ["A new quarter is added to the cash forecast at the end of each quarter", "Rolling forecast", "It rolls forward so the horizon stays the same length."],
] as const;

const budgetApproach: Drill = {
  key: "mgmt-budget-approach", title: "Which way of budgeting?", part: 4, group: "classify", length: 6, learn: learn("budgets", "budgeting-approaches"),
  blurb: "Incremental, zero-based, rolling, the master budget, or Beyond Budgeting?",
  make: (rng) => fromBank(rng, APPROACHES, ["Incremental budgeting", "Zero-based budgeting", "Rolling forecast", "Master budget", "Beyond Budgeting"], (s) => `Which is this? **${s}**`),
};

const flexDrill: Drill = {
  key: "mgmt-flex", title: "Flex the budget", part: 4, group: "calculate", learn: learn("budgets", "flexible-budgets"),
  blurb: "Re-work a variable cost for the sales actually made, then find the real variance.",
  make: (rng) => {
    const budgetSales = int(rng, 40, 60) * 1000;
    const actualSales = budgetSales + int(rng, -8, 8) * 500;
    const rate = int(rng, 28, 35) / 100;
    const budgetCost = Math.round(budgetSales * rate);
    const flexed = r2(budgetCost * actualSales / budgetSales);
    const actualCost = Math.round(flexed + int(rng, -12, 12) * 50);
    const askVar = rng() < 0.5;
    const working = `Flexed budget = ${$$(budgetCost)} × ${$$(actualSales)} ÷ ${$$(budgetSales)} = ${$(flexed)}.`;
    if (!askVar) return num(`A café budgeted **${$$(budgetSales)}** of sales and **${$$(budgetCost)}** of cost of sales for the month. It actually sold **${$$(actualSales)}**. What's the flexed budget for cost of sales?`, flexed, `Cost of sales moves with sales, so scale it to the actual sales. ${working.replace(`= ${$(flexed)}`, `= **${$(flexed)}**`)}`);
    const v = r2(flexed - actualCost);
    return num(`A café budgeted **${$$(budgetSales)}** of sales and **${$$(budgetCost)}** of cost of sales for the month. It actually sold **${$$(actualSales)}**, and cost of sales was **${$$(actualCost)}**. What's the cost of sales variance against the **flexed** budget? (Positive if favourable, negative if unfavourable.)`, v,
      `${working} Variance = flexed − actual = ${$(flexed)} − ${$$(actualCost)} = **${$(v)}** (${v >= 0 ? "favourable: less than the sales justified" : "unfavourable: more than the sales justified"}).`);
  },
};

const volumeDrill: Drill = {
  key: "mgmt-volume-variance", title: "Sales volume variance", part: 4, group: "calculate", learn: learn("budgets", "variance-analysis"),
  blurb: "The profit effect of selling more or less, at the budget's margins.",
  make: (rng) => {
    const budget = int(rng, 30, 50) * 1000;
    const actual = budget + int(rng, -10, 10) * 500 || budget + 1500;
    const ratio = int(rng, 60, 75) / 100;
    const ans = r2((actual - budget) * ratio);
    return num(`A café budgeted sales of **${$$(budget)}** with a contribution margin ratio of **${(ratio * 100).toFixed(0)}%**. It actually sold **${$$(actual)}**. What's the sales volume variance? (Positive if favourable.)`, ans,
      `Volume variance = (actual − budgeted sales) × the budgeted margin ratio = (${$$(actual)} − ${$$(budget)}) × ${(ratio * 100).toFixed(0)}% = **${$(ans)}**: the extra (or missing) contribution, before asking whether anything cost more than it should.`);
  },
};

const materialDrill: Drill = {
  key: "mgmt-material-variance", title: "Price and usage variances", part: 4, group: "calculate", learn: learn("budgets", "standard-costing"),
  blurb: "Split a materials overspend into paying more and using more.",
  make: (rng) => {
    const units = int(rng, 20, 40) * 100;
    const stdQty = pick(rng, [1.2, 1.25, 1.1]);
    const stdPrice = int(rng, 8, 12);
    const actualPrice = r2(stdPrice + int(rng, -6, 8) / 10);
    const standardQty = Math.round(units * stdQty);
    const actualQty = standardQty + int(rng, -10, 15) * 10;
    const askPrice = rng() < 0.5;
    const price = r2((actualPrice - stdPrice) * actualQty), usage = r2((actualQty - standardQty) * stdPrice);
    const facts = `A roaster's standard is **${stdQty} kg** of green beans per roasted kg, at **${$$(stdPrice)}/kg**. This month it roasted **${units.toLocaleString("en-NZ")} kg**, using **${actualQty.toLocaleString("en-NZ")} kg** of green beans bought at **${$(actualPrice)}/kg**.`;
    if (askPrice) return num(`${facts} What's the **price** variance? (Positive if unfavourable: more cost than the standard.)`, price,
      `Price variance = (actual price − standard price) × actual quantity = (${$(actualPrice)} − ${$$(stdPrice)}) × ${actualQty.toLocaleString("en-NZ")} = **${$(price)}** (${price > 0 ? "unfavourable" : price < 0 ? "favourable" : "none"}).`);
    return num(`${facts} What's the **usage** variance? (Positive if unfavourable: more cost than the standard.)`, usage,
      `Standard quantity for what was made = ${units.toLocaleString("en-NZ")} × ${stdQty} = ${standardQty.toLocaleString("en-NZ")} kg. Usage variance = (actual − standard quantity) × standard price = (${actualQty.toLocaleString("en-NZ")} − ${standardQty.toLocaleString("en-NZ")}) × ${$$(stdPrice)} = **${$(usage)}** (${usage > 0 ? "unfavourable" : usage < 0 ? "favourable" : "none"}). It uses the standard price, so it isn't mixed up with the price variance.`);
  },
};

const GAMES = [
  ["Asked for next year's sales forecast, a manager on a bonus for beating it suggests 5% below what she expects", "Building in slack", "Padding the target so it's easy to beat."],
  ["In March, with budget left over, a manager orders new chairs the café doesn't need, so next year's budget isn't cut", "Use it or lose it spending", "Spending to protect next year's budget, not because it's needed."],
  ["With this month's target already met, a manager asks a catering client to pay next month instead", "Moving results between periods", "Shifting sales to whichever period helps the target."],
  ["A barista and the owner agree a food cost target together from last quarter's recipe cards and supplier prices", "A fair target", "Set together, from evidence, and not padded."],
  ["A chef on a food cost bonus quietly cuts portion sizes", "Hitting the number, not the goal", "The target is met in a way that harms what it was meant to protect."],
  ["Near the end of the month, a manager rushes sales through so they count towards this month's bonus target", "Moving results between periods", "Pulling sales forward into the period that's measured."],
] as const;

const budgetGames: Drill = {
  key: "mgmt-budget-games", title: "Budget games", part: 4, group: "classify", length: 6, learn: learn("budgets", "human-side"),
  blurb: "Spot slack, gaming and fair targets.",
  make: (rng) => fromBank(rng, GAMES, ["Building in slack", "Use it or lose it spending", "Moving results between periods", "Hitting the number, not the goal", "A fair target"], (s) => `What's going on? **${s}**`),
};

/* ───────────── Part 5 ───────────── */

const forecastDrill: Drill = {
  key: "mgmt-forecast", title: "Forecast next month", part: 5, group: "calculate", learn: learn("operations", "forecasting-demand"),
  blurb: "A three-month moving average, or last year's month plus growth.",
  make: (rng) => {
    if (rng() < 0.5) {
      const v = [int(rng, 30, 40), int(rng, 30, 42), int(rng, 32, 44)].map((x) => x * 1000);
      const ans = r2((v[0] + v[1] + v[2]) / 3);
      return num(`A café's sales for the last three months were **${$$(v[0])}**, **${$$(v[1])}** and **${$$(v[2])}**. Using a three-month [[moving-average|moving average]], what's the forecast for next month?`, ans,
        `Add the three months and divide by three: (${$$(v[0])} + ${$$(v[1])} + ${$$(v[2])}) ÷ 3 = **${$(ans)}**. Next month, drop the oldest month and add the newest.`);
    }
    const last = int(rng, 30, 45) * 1000;
    const g = int(rng, 2, 10);
    const ans = r2(last * (1 + g / 100));
    return num(`Last December a café sold **${$$(last)}**. Sales are running **${g}%** above last year. What's the forecast for this December?`, ans,
      `Same month last year, adjusted for growth: ${$$(last)} × ${(1 + g / 100).toFixed(2)} = **${$(ans)}**. Using last year's same month keeps the seasonal pattern in the forecast.`);
  },
};

const rosterDrill: Drill = {
  key: "mgmt-roster", title: "Wage cost % and sales per labour hour", part: 5, group: "calculate", learn: learn("operations", "rosters"),
  blurb: "Labour cost ÷ sales, and sales ÷ hours rostered.",
  make: (rng) => {
    const hours = int(rng, 24, 44) / 2;
    const rate = int(rng, 2600, 3000) / 100;
    const sales = int(rng, 90, 180) * 10;
    const cost = r2(hours * rate);
    if (rng() < 0.5) {
      const ans = p1((cost / sales) * 100);
      return num(`A café rosters **${hours} hours** at **${$(rate)}** an hour (including KiwiSaver and holiday pay) on a day it sells **${$$(sales)}**. What's the [[wage-percentage|wage cost %]]? (To one decimal place.)`, ans,
        `Labour cost = ${hours} × ${$(rate)} = ${$(cost)}. Wage cost % = ${$(cost)} ÷ ${$$(sales)} = **${ans.toFixed(1)}%**.`, { unit: "%", tolerance: 0.1, hint: "One decimal place" });
    }
    const ans = r2(sales / hours);
    return num(`A café rosters **${hours} hours** on a day it sells **${$$(sales)}**. What are its [[sales-per-labour-hour|sales per labour hour]]?`, ans,
      `Sales per labour hour = ${$$(sales)} ÷ ${hours} = **${$(ans)}**.`);
  },
};

const BREAKS = [
  ["3 hours", "One 10-minute paid rest break", "2 to 4 hours: one paid rest break."],
  ["4 hours exactly", "One 10-minute paid rest break", "Up to and including 4 hours is one paid rest break; the meal break starts above 4 hours."],
  ["5 hours", "One rest break and one 30-minute meal break", "More than 4 and up to 6 hours: one paid rest break and one meal break."],
  ["6 hours", "One rest break and one 30-minute meal break", "More than 4 and up to 6 hours: one paid rest break and one meal break."],
  ["7 hours", "Two rest breaks and one 30-minute meal break", "More than 6 and up to 8 hours: two paid rest breaks and a meal break."],
  ["8 hours", "Two rest breaks and one 30-minute meal break", "More than 6 and up to 8 hours: two paid rest breaks and a meal break."],
  ["1½ hours", "No break required", "The entitlement starts at 2 hours of work."],
] as const;
const breaksDrill: Drill = {
  key: "mgmt-breaks", title: "Rest and meal breaks", part: 5, group: "classify", length: 6, learn: learn("operations", "rosters"),
  blurb: "What the Employment Relations Act gives for each shift length.",
  make: (rng) => fromBank(rng, BREAKS, ["No break required", "One 10-minute paid rest break", "One rest break and one 30-minute meal break", "Two rest breaks and one 30-minute meal break"],
    (s) => `Under NZ's Employment Relations Act, what breaks is an employee entitled to in a work period of **${s}**?`),
};

const queueDrill: Drill = {
  key: "mgmt-queue", title: "Queues and Little's law", part: 5, group: "calculate", learn: learn("operations", "queues"),
  blurb: "People in the café = arrivals × time; and how utilisation drives the wait.",
  make: (rng) => {
    if (rng() < 0.5) {
      const arrivals = int(rng, 12, 48);
      const mins = int(rng, 4, 20);
      const ans = p1((arrivals * mins) / 60);
      return num(`**${arrivals}** customers an hour arrive at a café, and each spends **${mins} minutes** queuing, ordering and waiting. Using [[littles-law|Little's law]], how many are in the café on average? (To one decimal place.)`, ans,
        `Number in the system = arrival rate × time in the system. With the time in hours: ${arrivals} × ${mins} ÷ 60 = **${ans}**.`, { unit: "", tolerance: 0.1, hint: "One decimal place" });
    }
    const service = pick(rng, [1, 1.5, 2]);
    const capacity = 60 / service;
    const arrivals = int(rng, Math.ceil(capacity * 0.4), Math.floor(capacity * 0.95));
    const u = arrivals / capacity;
    const ans = p1((service * u) / (1 - u));
    return num(`One barista takes **${service} minutes** an order, on average, and **${arrivals}** orders arrive an hour at random. Using wait ≈ service time × utilisation ÷ (1 − utilisation), how long is the average wait in the queue, in minutes? (To one decimal place.)`, ans,
      `The barista can serve 60 ÷ ${service} = ${capacity} an hour, so [[utilisation]] = ${arrivals} ÷ ${capacity} = ${(u * 100).toFixed(1)}%. Wait ≈ ${service} × ${u.toFixed(3)} ÷ ${(1 - u).toFixed(3)} = **${ans}** minutes.`, { unit: "", tolerance: 0.15, hint: "Minutes, one decimal place" });
  },
};

const parDrill: Drill = {
  key: "mgmt-par", title: "Par levels and reorder points", part: 5, group: "calculate", learn: learn("operations", "stock-levels"),
  blurb: "How much to order to reach par, and when to reorder.",
  make: (rng) => {
    if (rng() < 0.5) {
      const par = int(rng, 8, 16) * 10;
      const left = int(rng, 5, Math.floor(par * 0.6));
      const ans = par - left;
      return num(`A café's milk [[par-level|par level]] is **${par} litres**. On delivery morning there are **${left} litres** in the chiller. How many litres should it order?`, ans,
        `Order up to par: ${par} − ${left} = **${ans}** litres.`, { unit: "", tolerance: 0, hint: "Litres" });
    }
    const daily = int(rng, 50, 120);
    const lead = int(rng, 3, 7);
    const safety = int(rng, 1, 4);
    const ans = daily * (lead + safety);
    return num(`A café uses **${daily}** takeaway cups a day. Deliveries take **${lead} days**, and it keeps **${safety} days'** use as safety stock. What's the [[reorder-point|reorder point]]?`, ans,
      `Reorder point = daily use × (delivery days + safety days) = ${daily} × (${lead} + ${safety}) = **${ans}** cups.`, { unit: "", tolerance: 0, hint: "Cups" });
  },
};

const eoqDrill: Drill = {
  key: "mgmt-eoq", title: "Economic order quantity", part: 5, group: "calculate", learn: learn("operations", "stock-levels"),
  blurb: "√(2 × yearly use × cost per order ÷ holding cost per unit).",
  make: (rng) => {
    const demand = int(rng, 10, 40) * 1000;
    const order = int(rng, 2, 8) * 10;
    const hold = int(rng, 2, 10) / 100;
    const ans = Math.round(Math.sqrt((2 * demand * order) / hold));
    return num(`A café uses **${demand.toLocaleString("en-NZ")}** lids a year. Each order costs **${$$(order)}** to place and receive, and holding one lid for a year costs **${$(hold)}**. What's the [[economic-order-quantity|economic order quantity]]? (To the nearest lid.)`, ans,
      `EOQ = √(2 × ${demand.toLocaleString("en-NZ")} × ${order} ÷ ${hold}) = **${ans}** lids. In practice, round to the nearest carton.`, { unit: "", tolerance: 2, hint: "Nearest whole lid" });
  },
};

const usageDrill: Drill = {
  key: "mgmt-usage-variance", title: "Stocktake variance", part: 5, group: "calculate", learn: learn("operations", "waste-and-stocktake"),
  blurb: "Actual usage (opening + deliveries − closing) against what the sales should have used.",
  make: (rng) => {
    const opening = int(rng, 8, 16);
    const delivered = int(rng, 15, 25);
    const grams = pick(rng, [18, 20, 22]);
    const cap = ((opening + delivered) * 1000) / grams;
    const drinks = int(rng, Math.round(cap * 0.55), Math.round(cap * 0.8));
    const theory = (drinks * grams) / 1000;
    const closing = Math.max(1, Math.round(opening + delivered - theory * (1 + int(rng, 2, 15) / 100)));
    const actual = opening + delivered - closing;
    const ans = r2(actual - theory);
    return num(`A café starts the week with **${opening} kg** of beans, receives **${delivered} kg**, and counts **${closing} kg** on Sunday night. The till shows **${drinks}** coffees at **${grams}g** each. What's the [[stocktake-variance|stocktake variance]], in kg? (Actual − theoretical, to two decimal places.)`, ans,
      `Actual usage = ${opening} + ${delivered} − ${closing} = ${actual} kg. [[theoretical-usage|Theoretical usage]] = ${drinks} × ${grams}g = ${theory.toFixed(2)} kg. Variance = ${actual} − ${theory.toFixed(2)} = **${ans.toFixed(2)} kg** (${((ans / actual) * 100).toFixed(1)}% of what was used).`, { unit: "", tolerance: 0.01, hint: "kg, two decimal places" });
  },
};

const earlyPayDrill: Drill = {
  key: "mgmt-early-pay", title: "Early-payment discounts", part: 5, group: "calculate", learn: learn("operations", "suppliers"),
  blurb: "The yearly interest rate of turning down a discount.",
  make: (rng) => {
    const d = pick(rng, [1, 1.5, 2, 2.5, 3]);
    const days = int(rng, 15, 40);
    const ans = p1((d / (100 - d)) * (365 / days) * 100);
    return num(`A supplier offers **${d}%** off for paying **${days} days** earlier than usual. What yearly interest rate is the café effectively paying if it turns the [[early-payment-discount|discount]] down? (To one decimal place.)`, ans,
      `Rate = discount ÷ (1 − discount) × 365 ÷ days = ${d / 100} ÷ ${(1 - d / 100).toFixed(3)} × 365 ÷ ${days} = **${ans.toFixed(1)}%** a year. Compare that with what the café pays on its loan or overdraft.`, { unit: "%", tolerance: 0.1, hint: "One decimal place" });
  },
};

const STEPS = [
  ["Pulling the espresso shot", "Value-adding", "The customer is paying for the coffee itself."],
  ["Steaming and pouring the milk", "Value-adding", "It's part of what the customer is buying."],
  ["Taking the customer's payment", "Necessary, not value-adding", "The customer doesn't pay for it, but it can't be dropped; make it quick."],
  ["Taking the order at the counter", "Necessary, not value-adding", "Needed, but it doesn't change the coffee; make it quick and accurate."],
  ["Walking to the storeroom for lids mid-order", "Waste", "Unnecessary movement: restock before the rush."],
  ["Remaking a drink made with the wrong milk", "Waste", "Rework: fix the cause (mark the cup) rather than the drink."],
  ["Waiting for the grinder to finish another order", "Waste", "Waiting: a bottleneck to plan around or pre-grind for."],
  ["Searching the chiller for the oat milk", "Waste", "Searching is waste: a fixed place for everything removes it."],
] as const;
const valueStep: Drill = {
  key: "mgmt-value-step", title: "Value or waste?", part: 5, group: "classify", length: 6, learn: learn("operations", "lean"),
  blurb: "Sort steps in making a coffee the lean way.",
  make: (rng) => fromBank(rng, STEPS, ["Value-adding", "Necessary, not value-adding", "Waste"], (s) => `In lean terms, which kind of step is **${s}**?`),
};

/* ───────────── Part 5: supply chain ───────────── */

const landedCostDrill: Drill = {
  key: "mgmt-landed-cost", title: "Landed cost a kilo", part: 5, group: "calculate", learn: learn("operations", "landed-cost"),
  blurb: "Turn an overseas price into what the goods cost here.",
  make: (rng) => {
    const kg = pick(rng, [5_000, 10_000, 19_200]);
    const usd = pick(rng, [4, 4.5, 5, 5.5, 6]);
    const fx = pick(rng, [0.55, 0.58, 0.6, 0.62]);
    const freight = pick(rng, [2_000, 3_000, 4_000]);
    const local = pick(rng, [800, 1_000, 1_200]);
    const goods = (kg * usd) / fx, fr = freight / fx;
    const ans = r2((goods + fr + local) / kg);
    return num(`An importer buys **${kg.toLocaleString("en-NZ")}kg** of green beans at **US$${usd.toFixed(2)} a kilo**, FOB. Sea freight is **US$${freight.toLocaleString("en-NZ")}**. The NZ dollar buys **US$${fx.toFixed(2)}**. Duty is free, and the border levy, broker and cartage come to **${$$(local)}** (NZ dollars, excl GST). Ignoring insurance, what's the [[landed-cost|landed cost]] a kilo in NZ dollars?`, ans,
      `Beans: ${kg.toLocaleString("en-NZ")} × US$${usd.toFixed(2)} ÷ ${fx.toFixed(2)} = ${$(r2(goods))}. Freight: US$${freight.toLocaleString("en-NZ")} ÷ ${fx.toFixed(2)} = ${$(r2(fr))}. Plus ${$$(local)}: ${$(r2(goods + fr + local))} ÷ ${kg.toLocaleString("en-NZ")}kg = **${$(ans)}** a kilo. (GST at the border isn't a cost: it's claimed back.)`, { tolerance: 0.01 });
  },
};

const importGstDrill: Drill = {
  key: "mgmt-import-gst", title: "GST at the border", part: 5, group: "calculate", learn: learn("operations", "landed-cost"),
  blurb: "15% on the Customs value plus duty, freight and insurance.",
  make: (rng) => {
    const value = pick(rng, [20_000, 40_000, 80_000, 120_000, 165_000]);
    const dutyRate = pick(rng, [0, 0, 5]);
    const freight = pick(rng, [2_000, 3_500, 5_000]);
    const ins = pick(rng, [200, 400, 800]);
    const duty = (value * dutyRate) / 100;
    const ans = r2((value + duty + freight + ins) * 0.15);
    return num(`Goods arrive with a Customs value of **${$$(value)}**, duty of **${dutyRate}%**, and freight and insurance of **${$$(freight)}** and **${$$(ins)}** (all NZ dollars). How much [[import-gst|GST]] does Customs charge?`, ans,
      `Duty: ${$$(value)} × ${dutyRate}% = ${$$(duty)}. GST: 15% × (${$$(value)} + ${$$(duty)} + ${$$(freight)} + ${$$(ins)}) = **${$(ans)}**. A GST-registered importer claims it back in the next GST return, so it's a cash-flow cost, not a real one.`);
  },
};

const totalCostDrill: Drill = {
  key: "mgmt-total-cost", title: "Total cost, two suppliers", part: 5, group: "calculate", learn: learn("operations", "total-cost"),
  blurb: "Price plus the costs behind it: which supplier is cheaper over a year?",
  make: (rng) => {
    const units = pick(rng, [20_000, 25_000, 30_000]);
    const local = pick(rng, [0.22, 0.24, 0.26]);
    const over = pick(rng, [0.14, 0.15, 0.16, 0.18]);
    const shipments = pick(rng, [1, 2, 3, 4]);
    const perShipment = pick(rng, [800, 1_000, 1_200]);
    const storage = pick(rng, [0, 300, 500]);
    const localTotal = units * local;
    const overTotal = units * over + shipments * perShipment + storage;
    const ans = r2(overTotal - localTotal);
    return num(`Kōwhai needs **${units.toLocaleString("en-NZ")}** cups a year. A local wholesaler charges **${$(local)}** a cup, delivered. An overseas maker charges **${$(over)}** a cup (NZ dollars), but each of **${shipments}** shipments a year costs **${$$(perShipment)}** in freight, levy, broker and cartage, and storage costs **${$$(storage)}** a year. By how much is the overseas option **dearer** over a year? (Negative if it's cheaper.)`, ans,
      `Local: ${units.toLocaleString("en-NZ")} × ${$(local)} = ${$$(r2(localTotal))}. Overseas: ${units.toLocaleString("en-NZ")} × ${$(over)} + ${shipments} × ${$$(perShipment)} + ${$$(storage)} = ${$$(r2(overTotal))}. Difference: **${$(ans)}**${ans > 0 ? ": the cheaper price costs more in total" : ": the overseas cups win, before counting faults and cash tied up"}.`);
  },
};

const BULLWHIP_CAUSES = [
  ["The roaster sees Kōwhai's orders jump and orders extra green beans, not knowing Kōwhai was just building up stock", "Forecasting from orders, not sales", "Each link only sees the orders it gets, and reads a stock top-up as rising demand."],
  ["A café orders a month's milk in one go to save on delivery fees", "Ordering in batches", "One big order a month looks like a spike, then nothing."],
  ["A wholesaler offers 10% off cups this month, so cafés buy three months' worth", "Price promotions", "Buying ahead when prices are low, then ordering nothing for weeks."],
  ["Oat milk is short, so every café orders double, hoping to get half", "Rationing and shortage gaming", "Over-ordering when supply is rationed, then cancelling when it eases."],
  ["The importer bases its orders on the roaster's orders, which already include safety stock", "Forecasting from orders, not sales", "Forecasts built on orders compound every link's own adjustments."],
  ["The roaster runs a 'buy 10 bags, get 1 free' deal at the end of each quarter", "Price promotions", "Deals make orders bunch up around them."],
] as const;

const bullwhipCause: Drill = {
  key: "mgmt-bullwhip-cause", title: "Why the orders swing", part: 5, group: "classify", length: 6, learn: learn("operations", "supply-risk"),
  blurb: "Name the cause of the bullwhip effect in each case.",
  make: (rng) => fromBank(rng, BULLWHIP_CAUSES, ["Forecasting from orders, not sales", "Ordering in batches", "Price promotions", "Rationing and shortage gaming"], (s) => `Which cause of the [[bullwhip-effect|bullwhip effect]] is this? **${s}.**`),
};

const bullwhipOrder: Drill = {
  key: "mgmt-bullwhip-order", title: "An order up the chain", part: 5, group: "calculate", learn: learn("operations", "supply-risk"),
  blurb: "Demand plus the top-up to a higher target stock.",
  make: (rng) => {
    const before = pick(rng, [20, 40, 50, 100]);
    const rise = pick(rng, [2, 4, 5, 10]);
    const cover = pick(rng, [2, 3, 4]);
    const ans = before + rise + cover * rise;
    return num(`A roaster's customer usually orders **${before}kg** a week. This week it orders **${before + rise}kg**, and the roaster raises its forecast to match. The roaster keeps **${cover} weeks** of its forecast in stock. How much does the roaster order this week, to meet the new demand and lift its stock to the new target?`, ans,
      `It passes on the ${before + rise}kg, plus the top-up: target stock rises by ${cover} weeks × ${rise}kg = ${cover * rise}kg. Order: ${before + rise} + ${cover * rise} = **${ans}**kg. A ${rise}kg rise became a ${ans - before}kg jump: that's the [[bullwhip-effect|bullwhip effect]].`, { unit: "", tolerance: 0, hint: "Kilograms" });
  },
};

/* ───────────── Part 6 ───────────── */

const LEAD_LAG = [
  ["Customers a day", "Leading", "It moves first and drives sales."],
  ["The average wait at 8am", "Leading", "A long queue today means fewer customers next week."],
  ["The Google rating", "Leading", "It shapes how many new customers come."],
  ["Bookings for next month's catering", "Leading", "Known before the sales happen."],
  ["Hours of training given this month", "Leading", "It drives future speed and quality."],
  ["Last month's profit", "Lagging", "A result, known after the month is over."],
  ["The year's food cost %", "Lagging", "It reports what already happened, once the stocktake is done."],
  ["Last quarter's sales", "Lagging", "A result that can't now be changed."],
  ["Staff turnover for the year", "Lagging", "It counts departures after they've happened."],
] as const;
const leadLag: Drill = {
  key: "mgmt-leading-lagging", title: "Leading or lagging?", part: 6, group: "classify", length: 6, learn: learn("performance", "choosing-kpis"),
  blurb: "Does the measure warn you early, or report the result?",
  make: (rng) => fromBank(rng, LEAD_LAG, ["Leading", "Lagging"], (s) => `For a café, is **${s}** a [[leading-indicator|leading]] or a [[lagging-indicator|lagging]] indicator?`),
};

const primeCostDrill: Drill = {
  key: "mgmt-prime-cost", title: "Prime cost", part: 6, group: "calculate", learn: learn("performance", "cafe-kpis"),
  blurb: "Cost of sales plus all labour, as a % of sales.",
  make: (rng) => {
    const sales = int(rng, 30, 60) * 1000;
    const food = Math.round(sales * int(rng, 26, 34) / 100);
    const staff = Math.round(sales * int(rng, 18, 30) / 100);
    const owners = rng() < 0.5 ? int(rng, 4, 8) * 1000 : 0;
    const ans = p1(((food + staff + owners) / sales) * 100);
    const ownerText = owners ? ` and the owners' salaries are **${$$(owners)}**` : "";
    return num(`A café's month: sales **${$$(sales)}**, cost of sales **${$$(food)}**, staff wages **${$$(staff)}**${ownerText}. What's its [[prime-cost|prime cost]] as a % of sales? (To one decimal place.)`, ans,
      `Prime cost = cost of sales + all labour = ${$$(food)} + ${$$(staff)}${owners ? ` + ${$$(owners)}` : ""} = ${$$(food + staff + owners)}. As a share of sales: ${$$(food + staff + owners)} ÷ ${$$(sales)} = **${ans.toFixed(1)}%**.`, { unit: "%", tolerance: 0.1, hint: "One decimal place" });
  },
};

const GAMING = [
  ["Wage cost % is under target, but the 8am queue has doubled", "Hours were cut in the rush", "Pair wage % with the wait at 8am (or reviews)."],
  ["Food cost % fell 3 points in a month, and portions look smaller", "Portions were cut", "Pair food cost % with customer feedback and the recipe cards."],
  ["Zero complaints recorded this month, but the reviews mention rude service", "Complaints weren't recorded", "Count complaints from more than one source, such as reviews."],
  ["Average spend is up, but regulars are visiting less often", "Pushy upselling", "Pair average spend with repeat visits."],
  ["Waste is down to almost nothing, but the cabinet is half empty by 11am", "Too little was made", "Pair waste with stock-outs or sales lost."],
] as const;
const goodhartDrill: Drill = {
  key: "mgmt-goodhart", title: "Spot the gaming", part: 6, group: "classify", length: 5, learn: learn("performance", "goodharts-law"),
  blurb: "A target was hit. How, and what would have caught it?",
  make: (rng) => fromBank(rng, GAMING, GAMING.map((g) => g[1]), (s) => `[[goodharts-law|Goodhart's law]]: **${s}.** What's the most likely way the number was hit?`),
};

const npsDrill: Drill = {
  key: "mgmt-nps", title: "Net Promoter Score", part: 6, group: "calculate", learn: learn("performance", "customer-measures"),
  blurb: "% promoters (9–10) minus % detractors (0–6).",
  make: (rng) => {
    const n = pick(rng, [50, 80, 100, 120, 200]);
    const pro = int(rng, Math.round(n * 0.2), Math.round(n * 0.7));
    const det = int(rng, 0, Math.round((n - pro) * 0.6));
    const pas = n - pro - det;
    const ans = Math.round(((pro - det) / n) * 100);
    return num(`A café surveys **${n}** customers: **${pro}** answer 9 or 10, **${pas}** answer 7 or 8, and **${det}** answer 0 to 6. What's its [[net-promoter-score|Net Promoter Score]]? (A whole number.)`, ans,
      `Promoters: ${pro} ÷ ${n} = ${((pro / n) * 100).toFixed(1)}%. Detractors: ${det} ÷ ${n} = ${((det / n) * 100).toFixed(1)}%. NPS = promoters % − detractors % ≈ **${ans}**. The passives count in the total but not in either group.`, { unit: "", tolerance: 1, hint: "A whole number from −100 to 100" });
  },
};

/* ───────────── Part 7 ───────────── */

const segmentValue: Drill = {
  key: "mgmt-segment-value", title: "What a segment is worth", part: 7, group: "calculate", learn: learn("customers", "segments"),
  blurb: "Extra orders a week from a segment, turned into contribution a year.",
  make: (rng) => {
    const orders = pick(rng, [5, 10, 15, 20, 25]);
    const spend = pick(rng, [5.5, 6, 6.5, 12, 14.5, 16, 18]);
    const ratio = int(rng, 60, 75);
    const ans = Math.round(orders * spend * (ratio / 100) * 52);
    return num(`Kōwhai could win **${orders} more orders a week** from a [[market-segment|segment]] that spends **${$(spend)}** an order (ex GST). The contribution margin is **${ratio}%**. How much contribution would that add in a year of 52 weeks? (To the nearest dollar.)`, ans,
      `${orders} orders × ${$(spend)} × ${ratio}% × 52 weeks = **${$$(ans)}** a year.`, { tolerance: 1, hint: "Whole dollars" });
  },
};

const funnelDrill: Drill = {
  key: "mgmt-funnel", title: "Through the funnel", part: 7, group: "calculate", learn: learn("customers", "finding-customers"),
  blurb: "Multiply the conversion rates to find how many reach the end.",
  make: (rng) => {
    const start = pick(rng, [200, 300, 400, 500, 800, 1000]);
    const a = pick(rng, [60, 70, 80, 90]), b = pick(rng, [20, 30, 40, 50]), c = pick(rng, [30, 40, 50, 60]);
    const ans = Math.round(start * a * b * c / 1e6);
    return num(`**${start}** people work in a new building nearby. **${a}%** notice Kōwhai, **${b}%** of those try it, and **${c}%** of those come back and become regulars. How many new regulars is that? (To the nearest whole person.)`, ans,
      `Multiply along the [[sales-funnel|funnel]]: ${start} × ${a}% = ${r2(start * a / 100)}; × ${b}% = ${r2(start * a * b / 1e4)}; × ${c}% = ${r2(start * a * b * c / 1e6)}, about **${ans}** regulars. (Not ${start} × (${a}% + ${b}% + ${c}%): rates are multiplied, not added.)`, { unit: "", tolerance: 1, hint: "A whole number of people" });
  },
};

const adBreakEven: Drill = {
  key: "mgmt-ad-breakeven", title: "An ad's break-even", part: 7, group: "calculate", learn: learn("customers", "advertising"),
  blurb: "How many extra orders an ad must cause to pay for itself.",
  make: (rng) => {
    const cost = pick(rng, [200, 300, 400, 500, 600, 800]);
    const ratio = int(rng, 60, 75);
    const order = pick(rng, [8, 9, 9.75, 10, 12]);
    const sales = cost / (ratio / 100);
    const ans = Math.ceil(sales / order);
    return num(`Kōwhai spends **${$$(cost)}** (ex GST) on a month of ads. The contribution margin is **${ratio}%** and the average order is **${$(order)}**. How many **extra** orders must the ads cause to pay for themselves? (Round up to a whole order.)`, ans,
      `[[incremental-sales|Extra sales]] needed = ${$$(cost)} ÷ ${ratio}% = ${$(r2(sales))}. ÷ ${$(order)} an order = ${r2(sales / order)}, so **${ans}** extra orders: about ${(ans / 30).toFixed(1)} a day over a month, which is hard to see among normal day-to-day swings.`, { unit: "", tolerance: 0, hint: "A whole number of orders" });
  },
};

const starValueDrill: Drill = {
  key: "mgmt-star-value", title: "What a better rating is worth", part: 7, group: "calculate", learn: learn("customers", "reviews"),
  blurb: "Turn the evidence on star ratings into contribution a year.",
  make: (rng) => {
    const sales = pick(rng, [300_000, 400_000, 436_700, 500_000]);
    const lift = pick(rng, [5, 6, 7, 8, 9]);
    const stars = pick(rng, [0.5, 1]);
    const ratio = int(rng, 60, 75);
    const ans = Math.round(sales * lift / 100 * stars * ratio / 100);
    return num(`An independent café has sales of **${$$(sales)}** a year and a contribution margin of **${ratio}%**. Suppose each extra star on its rating brings **${lift}%** more sales. What would **${stars === 1 ? "one more star" : "half a star more"}** add to contribution a year? (To the nearest dollar.)`, ans,
      `${$$(sales)} × ${lift}% × ${stars} star${stars === 1 ? "" : "s"} × ${ratio}% = **${$$(ans)}** a year. (Studies found 5–9% more revenue per star for independents, almost nothing for chains.)`, { tolerance: 1, hint: "Whole dollars" });
  },
};

const stampCardDrill: Drill = {
  key: "mgmt-stamp-card", title: "Does the stamp card pay?", part: 7, group: "calculate", learn: learn("customers", "loyalty"),
  blurb: "The extra coffees a loyalty card must bring to cover its free ones.",
  make: (rng) => {
    const coffees = pick(rng, [200, 250, 300, 400]);
    const every = pick(rng, [8, 10, 12]);
    const price = pick(rng, [4.8, 5, 5.2]);
    const cost = pick(rng, [1.2, 1.3, 1.5]);
    const free = coffees / every;
    const ans = Math.round(free * price / (price - cost) * 10) / 10;
    return num(`Regulars who'd come anyway get **1 free coffee for every ${every}**. They buy **${coffees}** coffees a week, and every reward is claimed. A coffee sells for **${$(price)}** ex GST and its ingredients and cup cost **${$(cost)}**. How many **extra** paid coffees a week must the card bring to break even? (One decimal place.)`, ans,
      `Free coffees: ${coffees} ÷ ${every} = ${r2(free)} a week. Each would have been paid for, so the card gives away ${r2(free)} × ${$(price)} = ${$(r2(free * price))}. Each extra paid coffee earns ${$(price)} − ${$(cost)} = ${$(r2(price - cost))}. Extra coffees needed: ${$(r2(free * price))} ÷ ${$(r2(price - cost))} = **${ans.toFixed(1)}** a week.`, { unit: "", tolerance: 0.1, hint: "Coffees a week, one decimal place" });
  },
};

const CUSTOMER_CLAIMS = [
  ["Loyalty programs make people buy more often", "🟡 Works, with caveats", "A meta-analysis of 30 years of studies found they do, mainly in behaviour, not in how people feel; it depends on the design."],
  ["A 5% rise in customer retention always raises profits by 25–95%", "🔴 Contested or unsupported", "It comes from a few firms' examples, not a general finding; tested on customer data, loyalty and profit were only weakly linked."],
  ["Sales during an ad campaign show what the ad caused", "🔴 Contested or unsupported", "Experiments find ordinary estimates flatter ads: many buyers were coming anyway, and the noise hides small effects."],
  ["For independent restaurants, a higher star rating brings more revenue", "🟡 Works, with caveats", "About 5–9% per star in one well-designed study (Seattle, Yelp); chains hardly moved."],
  ["Replying to reviews lifts a business's rating a little", "🟡 Works, with caveats", "In a study of hotels, about 0.12 stars and more reviews; it hasn't been tested on cafés."],
  ["Small brands have fewer buyers, who are also slightly less loyal", "🟡 Works, with caveats", "Double jeopardy is well replicated for packaged goods; less tested for a single local business."],
] as const;

const customerClaims: Drill = {
  key: "mgmt-customer-claims", title: "Customer claims: how well supported?", part: 7, group: "classify", length: 6, learn: learn("customers", "loyalty"),
  blurb: "Give each claim about customers and marketing its evidence badge.",
  make: (rng) => fromBank(rng, CUSTOMER_CLAIMS, ["🟡 Works, with caveats", "🔴 Contested or unsupported"], (s) => `Which badge fits this claim? **${s}.**`),
};

const lifetimeValueDrill: Drill = {
  key: "mgmt-lifetime-value", title: "Customer lifetime value", part: 7, group: "calculate", learn: learn("customers", "lifetime-value"),
  blurb: "A customer's contribution over all the years they keep coming.",
  make: (rng) => {
    const visits = pick(rng, [50, 100, 150, 180]);
    const spend = pick(rng, [6, 8, 10, 15]);
    const ratio = pick(rng, [60, 65, 70]);
    const retention = pick(rng, [50, 60, 70, 80]);
    const yearly = visits * spend * ratio / 100;
    const ans = Math.round(yearly / (1 - retention / 100));
    return num(`A regular visits **${visits}** times a year and spends **${$(spend)}** each time (ex GST). The contribution margin is **${ratio}%**, and each year **${retention}%** of regulars keep coming. Ignoring discounting, what's the regular's [[customer-lifetime-value|lifetime value]]? (To the nearest dollar.)`, ans,
      `A year's contribution: ${visits} × ${$(spend)} × ${ratio}% = ${$$(r2(yearly))}. Expected years: 1 ÷ (1 − ${retention}%) = ${r2(1 / (1 - retention / 100))}. Lifetime value: ${$$(r2(yearly))} × ${r2(1 / (1 - retention / 100))} = **${$$(ans)}**.`, { tolerance: 2, hint: "Whole dollars" });
  },
};

const acquisitionCostDrill: Drill = {
  key: "mgmt-acquisition-cost", title: "What it costs to win a customer", part: 7, group: "calculate", learn: learn("customers", "lifetime-value"),
  blurb: "Spend ÷ new customers won, compared with what they're worth.",
  make: (rng) => {
    const spend = pick(rng, [300, 400, 600, 900, 1200]);
    const won = pick(rng, [2, 3, 4, 5, 6, 8]);
    const ans = r2(spend / won);
    return num(`A campaign cost **${$$(spend)}** and won **${won}** new regulars. ${won * 10} other customers bought during the campaign but were already regulars. What's the [[customer-acquisition-cost|customer acquisition cost]]?`, ans,
      `Divide by the **new** customers only: ${$$(spend)} ÷ ${won} = **${$(ans)}** each. The existing regulars weren't won by the campaign, so they don't count.`);
  },
};

/* ───────────── Part 8 ───────────── */

const turnoverDrill: Drill = {
  key: "mgmt-turnover", title: "The cost of replacing someone", part: 8, group: "calculate", learn: learn("people", "turnover-cost"),
  blurb: "Add up hiring, training, lost speed and the gap.",
  make: (rng) => {
    const rate = int(rng, 26, 32);
    const advert = int(rng, 1, 4) * 100;
    const hiring = int(rng, 3, 8);
    const training = int(rng, 8, 20);
    const weeks = int(rng, 3, 8);
    const hrs = int(rng, 15, 30);
    const speed = pick(rng, [0.6, 0.7, 0.8]);
    const lost = weeks * hrs * (1 - speed) * rate;
    const ans = r2(advert + (hiring + training) * rate + lost);
    return num(`A café pays **${$$(rate)}** an hour (all costs included). Replacing a barista takes a **${$$(advert)}** job ad, **${hiring} hours** of the manager's time, and **${training} hours** of paid training. For **${weeks} weeks** the new barista works **${hrs} hours** a week at **${Math.round(speed * 100)}%** of full speed. Pricing every hour at ${$$(rate)}, what's the [[cost-of-turnover|cost of replacing them]]?`, ans,
      `Ad ${$$(advert)} + hiring and training (${hiring} + ${training}) × ${$$(rate)} = ${$(advert + (hiring + training) * rate)}, plus lost speed ${weeks} × ${hrs} × ${Math.round((1 - speed) * 100)}% × ${$$(rate)} = ${$(lost)}. Total **${$(ans)}**.`);
  },
};

const PAIRS = [
  ["Structured interview", "Unstructured interview", "Structured interviews (about .42) predict performance far better than unstructured chats (about .19)."],
  ["Work sample", "Unstructured interview", "Doing part of the job (about .33) beats a chat (about .19)."],
  ["Structured interview", "Personality type test (MBTI)", "Type tests don't predict job performance well; structured interviews are the top method in the 2022 re-analysis."],
  ["Cognitive ability test", "Years of schooling", "Ability tests (about .31) predict better than years of education, which predicts little."],
  ["Work sample", "Personality type test (MBTI)", "A work sample tests the job itself; types are unstable and predict little."],
  ["Structured interview", "Handwriting analysis", "Handwriting analysis predicts essentially nothing."],
] as const;
const hiringDrill: Drill = {
  key: "mgmt-hiring", title: "Which hiring method predicts better?", part: 8, group: "classify", length: 5, learn: learn("people", "hiring"),
  blurb: "Pairs of methods, ranked by the evidence.",
  make: (rng) => {
    const [a, b, why] = pick(rng, PAIRS);
    return mc(rng, a, [b], `Which predicts job performance better, on the research evidence: **${shuffle(rng, [a, b]).join("** or **")}**?`, `**${a}.** ${why}`);
  },
};

const trainingDrill: Drill = {
  key: "mgmt-training-payback", title: "Training payback", part: 8, group: "calculate", learn: learn("people", "training"),
  blurb: "Training cost ÷ weekly gain = weeks to pay back.",
  make: (rng) => {
    const hours = int(rng, 4, 12);
    const rateA = int(rng, 26, 29), rateB = int(rng, 28, 32);
    const cost = hours * (rateA + rateB);
    const drinks = int(rng, 20, 40) * 10;
    const cut = int(rng, 2, 6);
    const each = int(rng, 15, 25) / 10;
    const gain = r2(drinks * (cut / 100) * each);
    const ans = p1(cost / gain);
    return num(`Training a barista takes **${hours} hours** each from the trainee (**${$$(rateA)}** an hour) and the trainer (**${$$(rateB)}** an hour). It cuts remade drinks by **${cut} percentage points** on **${drinks}** drinks a week, and each remake costs **${$(each)}**. How many weeks does the training take to pay back? (To one decimal place.)`, ans,
      `Cost: ${hours} × (${$$(rateA)} + ${$$(rateB)}) = ${$$(cost)}. Weekly gain: ${drinks} × ${cut}% × ${$(each)} = ${$(gain)}. Payback = ${$$(cost)} ÷ ${$(gain)} = **${ans.toFixed(1)} weeks**.`, { unit: "", tolerance: 0.1, hint: "Weeks, one decimal place" });
  },
};

const INCENTIVES = [
  ["Baristas paid per coffee make more coffees, but remakes double", "Quantity up, quality down", "Incentives raise what's measured (quantity) more reliably than what isn't (quality)."],
  ["After a $5 fine for late arrival, more staff start arriving late", "Crowding out: the fine became a price", "Like the day-care fine, a penalty can turn a duty into something you can pay for."],
  ["A team bonus for the month's sales, and two people coast while the others work harder", "Free riding", "In a team incentive, each person's effort has a small effect on their own share."],
  ["A bonus for zero waste, and the cabinet runs empty by 11am", "Gaming the measure", "Goodhart's law: the number moved, not the goal."],
  ["Tips go to whoever is on the till, and the kitchen stops helping at the counter", "Rewarding A while hoping for B", "Pay rewarded one role's contact with customers, not the teamwork the café needs."],
] as const;
const incentiveDrill: Drill = {
  key: "mgmt-incentive", title: "When incentives go wrong", part: 8, group: "classify", length: 5, learn: learn("people", "pay-and-incentives"),
  blurb: "Name the problem.",
  make: (rng) => fromBank(rng, INCENTIVES, INCENTIVES.map((x) => x[1]), (s) => `What's going wrong? **${s}.**`),
};

const CLAIMS = [
  ["Specific, hard goals beat \"do your best\", when people are committed and get feedback", "🟡 Works, with caveats", "A large body of research supports it, with conditions: commitment, skill, feedback, and goals that don't invite gaming."],
  ["Feedback always improves performance", "🔴 Contested or unsupported", "In a meta-analysis, over a third of feedback interventions made performance worse."],
  ["People satisfy needs strictly in Maslow's order, from physical to self-actualisation", "🔴 Contested or unsupported", "Tests of the hierarchy found little support for the ranking or the order."],
  ["Personality type tests (MBTI) are a good way to choose staff", "🔴 Contested or unsupported", "Types are unstable on retesting and predict job performance poorly."],
  ["Firms with better monitoring, targets and people management tend to be more productive", "🟡 Works, with caveats", "The World Management Survey links them, and an experiment found gains; how much is cause rather than correlation elsewhere is debated."],
  ["Financial incentives raise the quantity of work", "🟡 Works, with caveats", "A meta-analysis found a reliable link to quantity, but not to quality."],
  ["Structured interviews predict job performance better than unstructured ones", "🟡 Works, with caveats", "Well supported, though the 2022 re-analysis lowered every estimate and the spread is wide."],
  ["A balanced scorecard reliably improves a firm's performance", "🔴 Contested or unsupported", "Studies are mixed: some gains, some misuse and abandonment, and little causal evidence."],
  ["Herzberg's hygiene factors can't motivate, only prevent dissatisfaction", "🔴 Contested or unsupported", "The split mostly appears with one interview method; others don't reproduce it."],
] as const;
const claimCheck: Drill = {
  key: "mgmt-claim-check", title: "How well supported is it?", part: 8, group: "classify", length: 6, learn: learn("people", "weak-theories"),
  blurb: "Give each management claim its evidence badge.",
  make: (rng) => fromBank(rng, CLAIMS, ["🟡 Works, with caveats", "🔴 Contested or unsupported"], (s) => `Which badge fits this claim? **${s}.**`),
};

/* ───────────── Part 9 ───────────── */

const PLAN_LEVELS = [
  ["Good coffee and simple fresh food, fast, for the people who work and live on the street", "Mission", "What the business is for, in a sentence: no number, no date."],
  ["Sales of $490,000 in year 3, with prime cost under 68%", "Goal", "A specific, measurable result for a period."],
  ["Average wait at 8am under 3 minutes by June", "Goal", "A measurable result to reach by a date."],
  ["A new lunch menu in March, and a second barista on Saturday mornings", "Plan", "Actions that should get to the goals."],
  ["Negotiate a right of renewal on the lease this year", "Plan", "An action, with a time, to deal with a risk."],
  ["The weekly dashboard of customers a day, average spend and wage cost %", "Measure", "The numbers that show whether the plan is working."],
  ["Comparing each month's actual results with the budget", "Measure", "Budget against actual checks progress (Part 4)."],
] as const;

const planLevel: Drill = {
  key: "mgmt-plan-level", title: "Mission, goal, plan or measure?", part: 9, group: "classify", length: 6, learn: learn("strategy", "mission-and-plans"),
  blurb: "Where does each statement sit in the plan?",
  make: (rng) => fromBank(rng, PLAN_LEVELS, ["Mission", "Goal", "Plan", "Measure"], (s) => `In Kōwhai's plan, what is this? **${s}**`),
};

const MODEL_BOXES = [
  ["Office workers on weekday mornings and families at weekend brunch", "Customers", "Who pays."],
  ["Good coffee, fast, in the morning rush", "What they get", "Why customers choose Kōwhai: the value proposition."],
  ["Foot traffic, Google reviews and word of mouth", "How they're reached", "The channels that bring customers in."],
  ["Café sales and catering, keeping about 69c of each dollar after ingredients and card fees", "How it makes money", "The revenue and the margin on it."],
  ["The lease on a good street, the espresso machine and skilled baristas", "What it needs", "The key resources and people."],
  ["Wages, rent, power and depreciation, mostly fixed", "What it costs", "The cost structure (Part 1)."],
  ["Local businesses ordering platters for meetings", "Customers", "A second customer group, with different needs."],
] as const;

const businessModelDrill: Drill = {
  key: "mgmt-business-model", title: "Which box?", part: 9, group: "classify", length: 6, learn: learn("strategy", "business-model"),
  blurb: "Place each part of Kōwhai's business model.",
  make: (rng) => fromBank(rng, MODEL_BOXES, ["Customers", "What they get", "How they're reached", "How it makes money", "What it needs", "What it costs"], (s) => `Which box of the [[business-model|business model]] is this? **${s}**`),
};

const STRATEGIES = [
  ["A coffee cart with no seating, one person and a $3.50 flat white", "Cost leadership", "Lower costs than rivals let it charge less."],
  ["A café roasting its own single-origin beans, at $6.50 a cup", "Differentiation", "Something customers value and pay more for, across a broad market."],
  ["A fully vegan café for the city's vegans", "Focus", "Aimed at one narrow group."],
  ["A café serving only the staff of one office park", "Focus", "A narrow market served well."],
  ["A café chain buying in bulk and running lean rosters to undercut everyone", "Cost leadership", "Competing by having the lowest costs."],
  ["A café known for the best brunch in town, with queues on Sundays", "Differentiation", "A difference customers will pay and wait for."],
] as const;

const strategyDrill: Drill = {
  key: "mgmt-generic-strategy", title: "Cost, difference or focus?", part: 9, group: "classify", length: 5, learn: learn("strategy", "competitive-strategy"),
  blurb: "Which of Porter's generic strategies is each café following?",
  make: (rng) => fromBank(rng, STRATEGIES, ["Cost leadership", "Differentiation", "Focus"], (s) => `Which [[generic-strategies|generic strategy]]? **${s}**`),
};

const FORCE_BANK = [
  ["Three other cafés within 300 metres cut their prices", "Rivalry", "Existing competitors fighting on price."],
  ["A new café is fitting out across the road", "New entrants", "A business joining the market; easy because barriers to entry are low."],
  ["The office upstairs installs a bean-to-cup coffee machine", "Substitutes", "A different product doing the same job."],
  ["A big office asks for 20% off its weekly catering order, or it'll go elsewhere", "Buyers' power", "A large customer pushing the price down."],
  ["The landlord raises the rent at review, knowing a move would cost the fit-out", "Suppliers' power", "A supplier that's hard to replace can push its price up."],
  ["The only local dairy raises milk prices 15%", "Suppliers' power", "Few alternatives give the supplier power."],
  ["Supermarkets start selling cold brew for $3", "Substitutes", "Another product meeting the same need."],
] as const;

const forcesDrill: Drill = {
  key: "mgmt-five-forces", title: "Which force?", part: 9, group: "classify", length: 6, learn: learn("strategy", "five-forces"),
  blurb: "Name the force behind each pressure on Kōwhai's profits.",
  make: (rng) => fromBank(rng, FORCE_BANK, ["Rivalry", "New entrants", "Substitutes", "Buyers' power", "Suppliers' power"], (s) => `Which of the [[five-forces|five forces]] is this? **${s}**`),
};

const FAD_BANK = [
  ["Twelve cafés say the system transformed their business", "What's the evidence?", "Testimonials are chosen because they worked; there's no comparison with cafés that didn't adopt it."],
  ["The only study of the method was paid for by the company selling it", "Who's selling it?", "The source profits if you believe it."],
  ["It \"works for any business, any size, anywhere\"", "Does it claim to work everywhere?", "Real effects usually depend on the setting."],
  ["Nobody can explain how a new mission poster would change the 8am queue", "Is there a plausible reason it would work here?", "If you can't say how it changes what happens, it probably won't."],
  ["It needs a $15,000 system and a year's contract before you can see results", "What does it cost to try, and can you undo it?", "Expensive and hard to reverse: no way to try it small."],
  ["Six months in, nobody can say whether it helped, because nothing was measured before", "How will you know if it worked?", "Decide the measure, and record the 'before', at the start."],
] as const;

const fadDrill: Drill = {
  key: "mgmt-fad-check", title: "Which check fails?", part: 9, group: "classify", length: 6, learn: learn("strategy", "spotting-fads"),
  blurb: "A new idea sounds great. Which of the six checks does it fail?",
  make: (rng) => fromBank(rng, FAD_BANK, FAD_BANK.map((f) => f[1]), (s) => `Spotting a [[management-fad|fad]]: **${s}.** Which check does it fail?`),
};

const scenarioDrill: Drill = {
  key: "mgmt-scenario", title: "A scenario's profit", part: 9, group: "calculate", learn: learn("strategy", "risk-and-scenarios"),
  blurb: "Sales change, margin change: what's the profit in this scenario?",
  make: (rng) => {
    const sales = int(rng, 40, 60) * 10_000;
    const ratio = int(rng, 60, 72);
    const fixed = Math.round((sales * ratio) / 100 * int(rng, 75, 90) / 100 / 1000) * 1000;
    const change = pick(rng, [-15, -10, -8, -5, 5, 8, 10]);
    const pts = change < 0 ? pick(rng, [0, -1, -2]) : 0;
    const newSales = sales * (1 + change / 100);
    const newRatio = ratio + pts;
    const ans = Math.round((newSales * newRatio) / 100 - fixed);
    return num(`A café's sales last year were **${$$(sales)}**, with a contribution margin of **${ratio}%** and fixed costs of **${$$(fixed)}**. In a scenario, sales ${change < 0 ? "fall" : "rise"} **${Math.abs(change)}%**${pts ? ` and the margin falls **${-pts} points** to ${newRatio}%` : ""}, and fixed costs stay the same. What's the profit in this [[scenario-planning|scenario]]?`, ans,
      `Sales: ${$$(sales)} × ${(1 + change / 100).toFixed(2)} = ${$$(newSales)}. Contribution: ${$$(newSales)} × ${newRatio}% = ${$$(r2((newSales * newRatio) / 100))}. Profit = contribution − fixed costs = ${$$(r2((newSales * newRatio) / 100))} − ${$$(fixed)} = **${$$(ans)}**.`, { tolerance: 1 });
  },
};

const growthDrill: Drill = {
  key: "mgmt-growth", title: "A growth option", part: 9, group: "calculate", learn: learn("strategy", "growth"),
  blurb: "Break-even sales and payback for a way to grow.",
  make: (rng) => {
    const ratio = int(rng, 40, 70);
    const fixed = int(rng, 8, 40) * 1000;
    const invest = int(rng, 5, 30) * 1000;
    const breakEven = Math.round(fixed / (ratio / 100));
    if (rng() < 0.5) {
      return num(`Kōwhai is thinking about a new line of business. The extra sales would earn a contribution margin of **${ratio}%**, and it would add **${$$(fixed)}** a year of fixed costs. What extra sales a year would it need to break even?`, breakEven,
        `Break-even = extra fixed costs ÷ contribution margin = ${$$(fixed)} ÷ ${ratio}% = **${$$(breakEven)}** of extra sales a year.`, { tolerance: 2 });
    }
    const sales = breakEven + int(rng, 5, 30) * 1000;
    const profit = (sales * ratio) / 100 - fixed;
    const ans = p1(invest / profit);
    return num(`A growth option needs **${$$(invest)}** up front. It would bring **${$$(sales)}** of extra sales a year at a **${ratio}%** contribution margin, and **${$$(fixed)}** a year of extra fixed costs. How many years would it take to pay back the money up front? (To one decimal place.)`, ans,
      `Extra profit: ${$$(sales)} × ${ratio}% − ${$$(fixed)} = ${$(r2(profit))} a year. Payback = ${$$(invest)} ÷ ${$(r2(profit))} = **${ans.toFixed(1)} years**.`, { unit: "", tolerance: 0.1, hint: "Years, one decimal place" });
  },
};

const survivalDrill: Drill = {
  key: "mgmt-survival", title: "Survival rates", part: 9, group: "calculate", learn: learn("strategy", "business-survival"),
  blurb: "Turn Stats NZ's survival rates into numbers of businesses.",
  make: (rng) => {
    const which = rng() < 0.5 ? "hospitality" : "all";
    const n = pick(rng, [200, 300, 400, 500, 1000]);
    const a = int(rng, 1, 5), b = a + int(rng, 2, 5);
    const ra = SURVIVAL[which][a - 1], rb = SURVIVAL[which][b - 1];
    const ans = Math.round((n * (ra - rb)) / 100);
    return num(`Stats NZ's [[business-survival-rate|survival rates]] for ${which === "hospitality" ? "accommodation and food businesses" : "all NZ businesses"} born in 2015: **${ra}%** were still operating after **${a} year${a === 1 ? "" : "s"}**, and **${rb}%** after **${b} years**. Out of **${n}** such businesses starting together, how many would you expect to close between year ${a} and year ${b}?`, ans,
      `Still operating after ${a}: ${n} × ${ra}% = ${(n * ra) / 100}. After ${b}: ${n} × ${rb}% = ${(n * rb) / 100}. Closed in between: **${ans}**. (Some of them will have been sold or wound up successfully, not failed.)`, { unit: "", tolerance: 1, hint: "A whole number of businesses" });
  },
};

export const MGMT_DRILLS: Drill[] = [
  finOrMgmt, costType, highLowDrill, contributionDrill, directIndirect, relevant,
  foodCost, abc, jobQuoteDrill, markupMargin, priceTarget, menuClass, discount, appOrderDrill,
  breakEvenDrill, mixDrill, mosDrill, specialOrderDrill, makeOrBuyDrill, keepDropDrill, bottleneckDrill,
  budgetApproach, flexDrill, volumeDrill, materialDrill, budgetGames,
  forecastDrill, rosterDrill, breaksDrill, queueDrill, parDrill, eoqDrill, usageDrill, earlyPayDrill, landedCostDrill, importGstDrill, totalCostDrill, bullwhipCause, bullwhipOrder, valueStep,
  leadLag, primeCostDrill, goodhartDrill, npsDrill,
  segmentValue, funnelDrill, adBreakEven, starValueDrill, stampCardDrill, customerClaims, lifetimeValueDrill, acquisitionCostDrill,
  turnoverDrill, hiringDrill, trainingDrill, incentiveDrill, claimCheck,
  planLevel, businessModelDrill, strategyDrill, forcesDrill, fadDrill, scenarioDrill, growthDrill, survivalDrill,
];

export const MGMT_DRILL_MAP: Record<string, Drill> = Object.fromEntries(MGMT_DRILLS.map((d) => [d.key, d]));
