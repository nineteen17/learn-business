import { describe, expect, it } from "vitest";
import { ALL_TOPICS, LATER_PARTS, PARTS, claimProblems, topicHref } from "@/data/management/course";
import { SOURCES } from "@/data/management/sources";
import { MGMT_GLOSSARY, MGMT_TERM_MAP } from "@/data/management/glossary";
import { MGMT_DRILLS, MGMT_DRILL_MAP } from "@/data/management/drills";
import { BOOKS, FIXED_COSTS, REVENUE, STAFF_BY_MONTH, SUPPLIER_PRICES, VARIABLE_COSTS, hourCost, RATES } from "@/data/management/kowhai";
import { MENU, averageDay, itemCost } from "@/data/management/menu";
import { ROASTER_ACTIVITIES } from "@/data/management/roaster";
import * as F from "@/data/management/figures";
import { allocate, appOrder, extraSalesNeeded, highLow, jobQuote, leastSquares, menuMatrix, priceForTarget } from "@/lib/management/costing";
import { ECON_TERM_MAP } from "@/data/economics/glossary";
import * as D from "@/data/management/decisions";
import * as S from "@/data/management/strategy";
import { STATIC } from "@/data/management/budgets";
import * as BG from "@/data/management/budgets";
import { cvp, makeOrBuy, materialVariances, mixRatio, rankByLimit, specialOrder } from "@/lib/management/decisions";
import { GLOSSARY_MAP } from "@/data/glossary";
import { DRILL_MAP } from "@/data/study/drills";
import { ECON_DRILL_MAP } from "@/data/economics/drills";
import { $, $$, seeded } from "@/data/study/core";
import { ADJUSTMENTS, DURING_YEAR } from "@/data/books";
import { PAY_RUNS } from "@/data/books/year";
import { balances } from "@/lib/engine/ledger";
import { profitAndLoss } from "@/lib/engine/statements";
import { EMPLOYEES, MONTHLY_SALES } from "@/data/business";
import * as O from "@/data/management/operations";
import * as PF from "@/data/management/performance";
import * as CU from "@/data/management/customers";
import * as SU from "@/data/management/supply";
import { bullwhip, landedCost, swing, totalCost } from "@/lib/management/supply";
import { IMPORTS } from "@/lib/nz/rates";
import { acquisitionCost, adBreakEvenSales, daysToDetect, expectedYears, funnel, lifetimeValue, roas, stampCard, starValue } from "@/lib/management/customers";
import { nps, primeCost, replacementCost, trainingPayback } from "@/lib/management/people";
import { discountRate, eoq, littlesLaw, processTime, queueWait, simulatePar, stockCost } from "@/lib/management/operations";

const links = (s: string) => [...s.matchAll(/\[\[([^\]|]+)/g)].map((m) => m[1]);
const resolves = (k: string) =>
  k.startsWith("accounting:") ? GLOSSARY_MAP[k.slice(11)] : k.startsWith("economics:") ? ECON_TERM_MAP[k.slice(10)] : MGMT_TERM_MAP[k];
const TOPIC_HREFS = new Set(ALL_TOPICS.map(({ part, topic }) => topicHref(part, topic)));

describe("management: Kōwhai's figures match its books", () => {
  const pl = profitAndLoss(balances([...DURING_YEAR, ...ADJUSTMENTS]));
  const line = (label: string) => pl.expenseGroups.flatMap((g) => g.lines).find((l) => l.label === label)?.amount ?? 0;
  it("every P&L figure the course quotes", () => {
    expect(pl.revenue.find((l) => l.label === "Café sales")?.amount).toBe(BOOKS.cafeSales);
    expect(pl.revenue.find((l) => l.label === "Catering sales")?.amount).toBe(BOOKS.cateringSales);
    expect(pl.cogs).toBe(BOOKS.costOfSales);
    expect(line("Merchant fees")).toBeCloseTo(BOOKS.merchantFees, 2);
    expect(line("Wages")).toBeCloseTo(BOOKS.staffWages, 2);
    expect(line("KiwiSaver employer contributions")).toBeCloseTo(BOOKS.staffKiwiSaver, 2);
    expect(line("Holiday pay expense")).toBeCloseTo(BOOKS.staffHolidayPay, 2);
    expect(line("Shareholder salaries")).toBe(BOOKS.shareholderSalaries);
    expect(line("ACC levies")).toBeCloseTo(BOOKS.accLevies, 2);
    expect(line("Rent")).toBe(BOOKS.rent);
    expect(line("Power & gas")).toBe(BOOKS.power);
    expect(line("Insurance")).toBe(BOOKS.insurance);
    expect(line("Depreciation")).toBe(BOOKS.depreciation);
    expect(line("Interest expense")).toBeCloseTo(BOOKS.interest, 2);
    expect(pl.profitBeforeTax).toBeCloseTo(BOOKS.profitBeforeTax, 2);
  });
  it("the contribution format adds back to the books' profit", () => {
    const allExpenses = pl.expenseGroups.flatMap((g) => g.lines).reduce((s, l) => s + l.amount, 0);
    expect(VARIABLE_COSTS - BOOKS.costOfSales + FIXED_COSTS).toBeCloseTo(allExpenses, 2);
    expect(REVENUE - VARIABLE_COSTS - FIXED_COSTS + BOOKS.interestIncome).toBeCloseTo(BOOKS.profitBeforeTax, 2);
    expect(F.TRADING_PROFIT + BOOKS.interestIncome).toBeCloseTo(BOOKS.profitBeforeTax, 2);
  });
  it("each month's staff cost is the year 1 pay runs (average fortnight × 26 ÷ 12)", () => {
    const byMonth: Record<string, number[]> = {};
    for (const r of PAY_RUNS) (byMonth[r.date.slice(0, 7)] ??= []).push(r.results.reduce((s, x) => s + x.employerCost, 0));
    const ym = (label: string) => { const [m, y] = label.split(" "); return `${y}-${String(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(m) + 1).padStart(2, "0")}`; };
    for (const m of STAFF_BY_MONTH) {
      const runs = byMonth[ym(m.month)];
      expect(Math.round((runs.reduce((a, b) => a + b, 0) / runs.length) * 26 / 12), m.month).toBe(m.staff);
      expect(MONTHLY_SALES[ym(m.month)], m.month).toBe(m.sales);
    }
  });
  it("supplier prices and pay rates are the ones in the books", () => {
    const desc = (d: string) => DURING_YEAR.flatMap((t) => (t.doc && "items" in t.doc ? (t.doc.items as { desc: string; unit: number }[]) : [])).find((i) => i.desc === d)?.unit;
    expect(desc("Kōwhai House Blend – 1kg bags")).toBe(SUPPLIER_PRICES.beansPerKg);
    expect(desc("Single origin Ethiopia – 1kg bags")).toBe(SUPPLIER_PRICES.singleOriginPerKg);
    expect(desc("Blue top milk 2L")! / 2).toBe(SUPPLIER_PRICES.milkPerLitre);
    expect(desc("Free-range eggs (30 doz)")! / 12).toBe(SUPPLIER_PRICES.eggEach);
    expect(desc("Sourdough loaves")).toBe(SUPPLIER_PRICES.sourdoughLoaf);
    expect(desc("Streaky bacon 5kg")! / 5).toBe(SUPPLIER_PRICES.baconPerKg);
    expect(EMPLOYEES.find((e) => e.id === "mia")?.rate).toBe(RATES.mia);
    expect(EMPLOYEES.find((e) => e.id === "leo")?.rate).toBe(RATES.leo);
  });
  it("the menu's average day adds up to the year's books", () => {
    const d = averageDay();
    expect(Math.abs(d.sales * 365 - BOOKS.cafeSales) / BOOKS.cafeSales).toBeLessThan(0.02);
    expect(Math.abs(d.cost / d.sales - BOOKS.costOfSales / BOOKS.cafeSales)).toBeLessThan(0.015);
  });
});

describe("management: the maths", () => {
  it("high-low and least squares recover a straight line exactly", () => {
    const pts = [10, 20, 30, 45].map((x) => ({ x, y: 100 + 3 * x }));
    expect(highLow(pts).variable).toBeCloseTo(3, 10);
    expect(highLow(pts).fixed).toBeCloseTo(100, 10);
    expect(leastSquares(pts).variable).toBeCloseTo(3, 10);
    expect(leastSquares(pts).fixed).toBeCloseTo(100, 10);
  });
  it("Kōwhai's staff cost: about 8.5c per dollar of sales, as the glossary says", () => {
    expect((F.HIGH_LOW.variable * 100).toFixed(1)).toBe("8.5");
    expect(F.HIGH_LOW.high.label).toBe("Dec 2026");
    expect(F.HIGH_LOW.low.label).toBe("Jul 2026");
  });
  it("a discount's hurdle: 10% off a 70% margin needs a sixth more sales; a cut at or above the margin never pays", () => {
    expect(extraSalesNeeded(0.7, 0.1)).toBeCloseTo(1 / 6, 10);
    expect(extraSalesNeeded(0.4, 0.1)).toBeCloseTo(1 / 3, 10);
    expect(extraSalesNeeded(0.4, 0.4)).toBe(Infinity);
    expect((F.DISCOUNT_10 * 100).toFixed(0)).toBe("17");
  });
  it("an app order: 30% of a $15 sandwich is $4.50", () => {
    expect(F.BACON_APP.fee).toBe(4.5);
    const o = appOrder({ priceIncl: 11.5, commission: 0.2, foodCost: 3, packaging: 0.5 });
    expect(o.ex).toBe(10);
    expect(o.left).toBe(r(10 - 2.3 - 3 - 0.5));
  });
  it("ABC shares out exactly the same overhead as one rate", () => {
    const total = ROASTER_ACTIVITIES.reduce((s, a) => s + a.cost, 0);
    const kg = F.ALLOCATED.reduce((s, a) => s + a.product.kg, 0);
    const abcTotal = F.ALLOCATED.reduce((s, a) => s + a.abc.overheadPerKg * a.product.kg, 0);
    const tradTotal = F.ALLOCATED.reduce((s, a) => s + a.traditional.overheadPerKg * a.product.kg, 0);
    expect(abcTotal).toBeCloseTo(total, 6);
    expect(tradTotal).toBeCloseTo(total, 6);
    expect(kg).toBe(44_000);
    // the lesson: single origin looks profitable under one rate and loses money under ABC
    const single = F.ALLOCATED.find((a) => a.product.id === "single")!;
    expect(single.traditional.profitPerKg).toBeGreaterThan(0);
    expect(single.abc.profitPerKg).toBeLessThan(0);
    expect(allocate([], [])).toEqual([]);
  });
  it("the menu matrix puts the example's items where the page says", () => {
    const c = F.MATRIX.classes;
    expect(c["bacon-egg"]).toBe("star");
    for (const k of ["flat-white", "latte", "cappuccino", "long-black", "pie"]) expect(c[k], k).toBe("plowhorse");
    for (const k of ["eggs-toast", "wrap"]) expect(c[k], k).toBe("puzzle");
    for (const k of ["mocha", "hot-chocolate", "chai", "banana-bread", "scone"]) expect(c[k], k).toBe("dog");
    expect(menuMatrix([{ id: "a", sold: 10, contribution: 5 }, { id: "b", sold: 10, contribution: 5 }]).classes.a).toBe("star");
  });
  it("the flat white, the job quote and the pricing figures the pages quote", () => {
    expect(F.FLAT_WHITE.ex).toBe(5);
    expect(F.FLAT_WHITE.cost).toBe(1.26);
    expect(F.FLAT_WHITE.contribution).toBe(3.74);
    expect(F.CATERING.hourly).toBe(hourCost(RATES.leo));
    expect(Math.round(F.CATERING_QUOTE.price)).toBe(1005);
    expect(F.CATERING_QUOTE.cost).toBeLessThan(F.CATERING.invoiced);
    expect(jobQuote({ food: 100, hours: 2, hourly: 25, delivery: 0, overheadPerHour: 5, markup: 0.5 }).price).toBe(240);
    expect(priceForTarget(1.8, 0.28)).toBe(7.4);
    // the value price earns more than the cost-plus or competitor price, which is the page's point
    expect(F.icedContribution(6)).toBeGreaterThan(F.icedContribution(7.4));
    expect(F.icedContribution(6)).toBeGreaterThan(F.icedContribution(7));
    for (const p of [5.5, 5.9, 6.1, 6.5]) expect(F.icedContribution(6)).toBeGreaterThanOrEqual(F.icedContribution(p) - 0.5);
    expect(itemCost(MENU[0]).foodCostPct).toBeGreaterThan(0.2);
  });
});
const r = (n: number) => Math.round(n * 100) / 100;

describe("management: Part 3, break-even and decisions", () => {
  it("CVP: break-even is fixed ÷ ratio, profit matches the trading profit, leverage is 1 ÷ the margin of safety", () => {
    expect(D.CVP.profit).toBeCloseTo(F.TRADING_PROFIT, 2);
    expect(D.CVP.breakEven * F.CONTRIBUTION.ratio).toBeCloseTo(F.FIXED_COSTS, 2);
    expect(D.CVP.leverage).toBeCloseTo(1 / D.CVP.marginOfSafetyRatio, 10);
    expect(Math.round(D.CVP.breakEven)).toBe(352_034);
    expect(D.CVP.marginOfSafetyRatio).toBeGreaterThan(0.2);
    expect(D.CVP.leverage).toBeGreaterThan(4.8);
    expect(D.CVP.leverage).toBeLessThan(4.9);
    // the stall earns the same, with far less leverage
    expect(D.STALL_CVP.profit).toBeCloseTo(D.CVP.profit, 6);
    expect(D.STALL_CVP.leverage).toBeLessThan(D.CVP.leverage / 2);
    const c = cvp(100, 30, 0.6);
    expect(c.breakEven).toBe(50);
    expect(c.profit).toBe(30);
  });
  it("the sales mix reproduces the books' margin, and more food raises break-even", () => {
    expect(D.MIX_RATIO).toBeCloseTo(F.CONTRIBUTION.ratio, 6);
    expect(D.MIX.reduce((s, m) => s + m.share, 0)).toBeCloseTo(1, 10);
    expect(D.MIX[0].ratio).toBeGreaterThan(D.MIX[1].ratio);
    expect(D.breakEvenAtFoodShare(D.FOOD_SHARE_NOW).breakEven).toBeCloseTo(D.CVP.breakEven, 2);
    expect(D.breakEvenAtFoodShare(0.5).breakEven).toBeGreaterThan(D.CVP.breakEven);
    expect(mixRatio([{ share: 1, ratio: 0.8 }, { share: 3, ratio: 0.4 }])).toBeCloseTo(0.5, 10);
  });
  it("the conference order: a loss at full cost, a gain on what changes, less if it lands in the rush", () => {
    expect(D.CONFERENCE_FULL_COST).toBeGreaterThan(D.CONFERENCE.price);
    expect(D.CONFERENCE_RESULT.gain).toBeCloseTo(316.72, 2);
    expect(D.CONFERENCE_IN_RUSH.gain).toBeGreaterThan(0);
    expect(D.CONFERENCE_IN_RUSH.gain).toBeLessThan(D.CONFERENCE_RESULT.gain);
    expect(specialOrder({ qty: 10, price: 5, varCost: 2, extraCosts: 10 }).gain).toBe(20);
  });
  it("banana bread: make if Mia's time is spare, buy if she's paid extra", () => {
    expect(D.makeBake(false).saving).toBeGreaterThan(0);
    expect(D.makeBake(true).saving).toBeLessThan(0);
    expect(makeOrBuy({ units: 10, makeVariable: 1, makeFixed: 5, labour: 20, labourRelevant: false, buyPrice: 2 }).saving).toBe(5);
  });
  it("the pies: a loss in the report, but dropping them cuts profit", () => {
    expect(D.PIE_FULL_COST_RESULT).toBeLessThan(0);
    expect(D.PIE_DROP.change).toBeLessThan(-40);
    // every food item is worth keeping at the defaults: none passes the drop test
    for (const c of F.COSTED.filter((x) => x.item.kind === "food")) expect(c.contribution * c.item.sold, c.item.id).toBeGreaterThan(D.PIES.avoidable);
  });
  it("the bottleneck: per minute ranks differently from per drink", () => {
    expect(D.DRINKS[0].id).toBe("long-black");
    expect(D.DRINKS[D.DRINKS.length - 1].id).toBe("mocha");
    const perDrink = [...D.DRINKS].sort((a, b) => b.contribution - a.contribution)[0];
    expect(perDrink.id).not.toBe(D.DRINKS[0].id);
    expect(rankByLimit([{ contribution: 4, minutes: 1 }, { contribution: 3, minutes: 0.5 }])[0].contribution).toBe(3);
  });
});

describe("management: Part 4, budgets and variances", () => {
  it("the master budget at 5% growth is the Accounting course's budget", () => {
    expect(BG.masterBudget(0.05).profitBeforeTax).toBeCloseTo(BG.STATIC.budget.profitBeforeTax, 2);
    expect(BG.masterBudget(0.1).profitBeforeTax).toBeGreaterThan(BG.masterBudget(0).profitBeforeTax);
  });
  it("the waterfall's steps add up exactly from budget profit to actual profit", () => {
    const total = BG.WATERFALL.steps.reduce((s, x) => s + x.amount, 0);
    expect(BG.WATERFALL.start + total).toBeCloseTo(BG.WATERFALL.end, 2);
    expect(BG.WATERFALL.end).toBeCloseTo(BG.STATIC.actual.profitBeforeTax, 2);
    const vol = BG.WATERFALL.steps.find((s) => s.flexing)!;
    expect(vol.amount).toBeGreaterThan(0);
    const sal = BG.WATERFALL.steps.find((s) => s.label === "Shareholder salaries")!;
    expect(sal.amount).toBe(-10_000);
  });
  it("flexing changes only the lines that move with sales", () => {
    for (const l of BG.FLEXED.lines) {
      const s = BG.STATIC.lines.find((x) => x.code === l.code)!;
      if (!l.variable) expect(l.budget, l.code).toBe(s.budget);
    }
  });
  it("standard costing: price and usage add up to the total, and match the page", () => {
    const v = BG.ROAST_VARIANCES;
    expect(v.price + v.usage).toBeCloseTo(v.actualCost - v.standardCost, 6);
    expect(v.standardQty).toBeCloseTo(4_000, 6);
    expect(Math.round(v.price)).toBe(1_632);
    expect(Math.round(v.usage)).toBe(720);
    const z = materialVariances({ units: 10, stdQtyPerUnit: 2, stdPrice: 5, actualQty: 20, actualPrice: 5 });
    expect(z.total).toBe(0);
  });
});

describe("management: Part 5, operations", () => {
  it("every month's hourly profile adds up to the books' monthly sales", () => {
    expect(O.MONTHS.length).toBe(Object.keys(MONTHLY_SALES).length);
    for (const ym of O.MONTHS) {
      const p = O.monthProfile(ym);
      for (const t of ["weekday", "weekend"] as const) {
        expect(O.SHAPE[t].reduce((s, x) => s + x, 0)).toBeCloseTo(1, 10);
        expect(p.slots(t).reduce((s, x) => s + x.sales, 0)).toBeCloseTo(p.day[t], 6);
      }
      expect(p.weekdays * p.day.weekday + p.weekends * p.day.weekend).toBeCloseTo(MONTHLY_SALES[ym], 4);
    }
    expect(5 * O.DAY_WEIGHT.weekday + 2 * O.DAY_WEIGHT.weekend).toBeCloseTo(7, 10);
    expect(O.OPEN_HOURS_A_DAY).toBe(10.5);
  });
  it("the staffing rule's hours are close to the books' in December, and below them in winter", () => {
    const dec = O.bookHoursAWeek("2026-12");
    expect(dec.mia).toBe(40);
    expect(dec.owners).toBe(59);
    expect(Math.abs(O.ruleHoursAWeek("2026-12") - dec.total)).toBeLessThan(10);
    expect(O.bookHoursAWeek("2026-07").total - O.ruleHoursAWeek("2026-07")).toBeGreaterThan(10);
    // the glossary quotes a December weekday: 15 hours, about $84 a labour hour, about a third of sales on wages
    const p = O.monthProfile("2026-12");
    const hours = O.rosterHours(p.slots("weekday").map((x) => O.staffNeeded(x.perHour)));
    expect(hours).toBe(15);
    expect(Math.round(p.day.weekday / hours)).toBe(84);
    expect((hours * O.STAFF_HOUR) / p.day.weekday).toBeGreaterThan(0.3);
    expect((hours * O.STAFF_HOUR) / p.day.weekday).toBeLessThan(0.36);
  });
  it("queues: Little's law, the one-server formula and Erlang C", () => {
    expect(littlesLaw(30, 10)).toBe(5);
    // one server: Wq = ρ / (μ − λ)
    const one = queueWait({ arrivalsPerHour: 30, minutesPerOrder: 1.5, servers: 1 });
    expect(one.utilisation).toBeCloseTo(0.75, 10);
    expect(one.waitMinutes).toBeCloseTo(1.5 * 0.75 / 0.25, 8);
    // two servers, a = 1, ρ = 0.5: P(wait) = 1/3, Wq = (1/3) / (2μ − λ)
    const two = queueWait({ arrivalsPerHour: 40, minutesPerOrder: 1.5, servers: 2 });
    expect(two.probWait).toBeCloseTo(1 / 3, 8);
    expect(two.waitMinutes).toBeCloseTo((1 / 3) / (80 - 40) * 60, 8);
    expect(queueWait({ arrivalsPerHour: 40, minutesPerOrder: 1.5, servers: 1 }).waitMinutes).toBe(Infinity);
    expect(O.PEAK_ONE.waitMinutes).toBeGreaterThan(20);
    expect(O.PEAK_TWO.waitMinutes).toBeLessThan(1);
  });
  it("stock: EOQ minimises the yearly cost, and the milk par trade-off holds", () => {
    const args = { annualDemand: O.CUPS_A_YEAR, orderCost: O.CUPS.orderCost, holdingCostPerUnit: O.CUPS.price * O.CUPS.holdingRate };
    const q = eoq(args);
    const tot = (n: number) => { const c = stockCost({ ...args, orderSize: n }); return c.ordering + c.holding; };
    expect(tot(q)).toBeLessThan(tot(q * 0.8));
    expect(tot(q)).toBeLessThan(tot(q * 1.25));
    const c = stockCost({ ...args, orderSize: q });
    expect(c.ordering).toBeCloseTo(c.holding, 6);
    expect(Math.round(O.CUP_EOQ / 100) * 100).toBe(6000);
    const low = O.milkRun(80), mid = O.milkRun(100), high = O.milkRun(140);
    expect(low.short).toBeGreaterThan(0);
    expect(mid.short).toBe(0);
    expect(high.wasted).toBeGreaterThan(mid.wasted);
    // what's used + short + wasted + what's left = demand bought + short
    for (const r of [low, mid, high]) {
      const used = r.days.reduce((s, d) => s + d.used, 0);
      expect(used + r.wasted + r.days[r.days.length - 1].closing).toBeCloseTo(r.bought, 6);
    }
    expect(simulatePar({ par: 10, demand: [5, 5, 5], deliveryDays: [0], shelfLife: 9 }).short).toBe(5);
  });
  it("the stocktake: beans used match the books, and the gap is about the 10% waste allowance", () => {
    expect(O.BEANS_YEAR.used).toBe(BOOKS.coffeePurchases - 1_368);
    expect(Math.round(O.BEANS_YEAR.theoreticalKg)).toBe(905);
    expect(O.BEANS_YEAR.gapShare).toBeGreaterThan(0.08);
    expect(O.BEANS_YEAR.gapShare).toBeLessThan(0.11);
    const bal = balances([...DURING_YEAR, ...ADJUSTMENTS]);
    expect(bal["510"]).toBe(BOOKS.coffeePurchases);
  });
  it("suppliers and the process", () => {
    expect(discountRate(0.02, 28)).toBeCloseTo((0.02 / 0.98) * (365 / 28), 10);
    expect(O.EARLY_PAY_RATE).toBeGreaterThan(0.25);
    expect(O.EARLY_PAY_RATE).toBeGreaterThan(O.LOAN_RATE);
    const p = processTime([{ seconds: 60, kind: "value" }, { seconds: 40, kind: "waste" }]);
    expect(p.valueShare).toBeCloseTo(0.6, 10);
  });
});

describe("management: Parts 6 and 8, performance and people", () => {
  it("the dashboard comes from the books, month by month", () => {
    expect(PF.DASHBOARD.length).toBe(STAFF_BY_MONTH.length);
    for (const d of PF.DASHBOARD) {
      expect(d.v.sales * d.days / 7).toBeCloseTo(MONTHLY_SALES[d.ym], 6);
      expect(d.v.food).toBeCloseTo(0.31, 10);
      expect(d.v.prime).toBeCloseTo(d.v.food + d.v.wage + PF.OWNER_PAY_A_MONTH / d.sales, 10);
    }
    // the books record purchases at 31% of sales in each month
    const bal = balances(DURING_YEAR.filter((t) => t.date.slice(0, 7) === "2026-12"));
    expect(["510", "511", "512", "513"].reduce((s, c) => s + bal[c], 0)).toBeCloseTo(MONTHLY_SALES["2026-12"] * 0.31, 6);
  });
  it("the prime cost split adds back to the books' profit, and the page's figures hold", () => {
    expect(PF.YEAR.profit).toBeCloseTo(BOOKS.profitBeforeTax, 6);
    expect(Math.round(primeCost({ sales: PF.YEAR.sales, food: PF.YEAR.food, labour: PF.YEAR.staff + PF.YEAR.owners }).share * 100)).toBe(69);
    expect(Math.round(primeCost({ sales: PF.YEAR.sales, food: PF.YEAR.food, labour: PF.YEAR.staff }).share * 100)).toBe(48);
    // a regular is worth about $975 a year, and a hundred of them more than the year's profit
    expect(Math.round(PF.REGULAR_A_YEAR)).toBe(975);
    expect(PF.REGULAR_A_YEAR * 100).toBeGreaterThan(BOOKS.profitBeforeTax);
  });
  it("NPS, replacement cost and training payback", () => {
    expect(nps(60, 30, 10)).toBe(50);
    expect(nps(50, 0, 50)).toBe(0);
    expect(nps(0, 100, 0)).toBe(0);
    const r = replacementCost({ advert: 100, hiringHours: 2, adminHours: 0, shadowHours: 0, trainerHours: 0, rampWeeks: 2, hoursAWeek: 10, rampSpeed: 0.5, vacancyHours: 0 }, { manager: 30, trainer: 30, newPerson: 20 });
    expect(r.total).toBe(100 + 60 + 2 * 10 * 0.5 * 20);
    expect(trainingPayback({ cost: 300, weeklyGain: 20, weeksStayed: 10 })).toEqual({ paybackWeeks: 15, net: -100 });
    // replacing Leo: about $2,760, about 14% of his year's pay (the glossary and page quote these)
    expect(Math.round(PF.REPLACE_LEO.total / 10) * 10).toBe(2760);
    expect(Math.round((PF.REPLACE_LEO.total / PF.LEO_YEAR.pay) * 100)).toBe(14);
    expect(PF.TRAINING_RESULT.paybackWeeks).toBeLessThan(26);
  });
});

describe("management: Part 7, customers and sales", () => {
  it("the four segments add up to the books' café sales and orders", () => {
    const orders = CU.SEGMENTS.reduce((s, x) => s + CU.segmentDay(x).orders, 0);
    const sales = CU.SEGMENTS.reduce((s, x) => s + CU.segmentDay(x).sales, 0);
    expect(orders).toBeCloseTo(BOOKS.cafeSales / 365 / O.AVG_ORDER, 6);
    expect(Math.abs(sales * 365 - BOOKS.cafeSales)).toBeLessThan(365); // passers-by's spend is rounded to the cent
    const passers = CU.SEGMENTS.find((x) => x.key === "passers")!;
    expect(passers.spend).toBeGreaterThan(6);
    expect(passers.spend).toBeLessThan(10);
    expect(CU.tenMoreAWeek(CU.SEGMENTS[0])).toBeCloseTo(10 * 5.9 * F.CONTRIBUTION.ratio * 52, 6);
  });
  it("the Winter warmers ad is $400 + GST of advertising in August 2026's books, and catering is five jobs", () => {
    const ad = DURING_YEAR.find((t) => t.title === "Social media advertising")!;
    expect(ad.date.slice(0, 7)).toBe(CU.WINTER_AD.month);
    expect(ad.lines.find((l) => l.account === "617")?.debit).toBe(CU.WINTER_AD.cost);
    const catering = [...DURING_YEAR, ...ADJUSTMENTS].filter((t) => t.lines.some((l) => l.account === "410" && l.credit));
    expect(catering.length).toBe(CU.CATERING_YEAR.jobs);
    expect(catering.reduce((s, t) => s + t.lines.filter((l) => l.account === "410").reduce((a, l) => a + (l.credit ?? 0), 0), 0)).toBe(CU.CATERING_YEAR.sales);
  });
  it("funnels multiply; the office funnel loses most at the first visit", () => {
    expect(funnel(400, [0.8, 0.4, 0.5, 0.4])).toEqual([400, 320, 128, 64, 25.6]);
    expect(CU.funnelCounts(CU.FUNNELS[1])).toEqual([25, 20, 5]);
    expect(CU.funnelCounts(CU.FUNNELS[1])[2]).toBe(CU.CATERING_YEAR.jobs);
  });
  it("the ad: about $576 of extra sales, 59 orders, under 2 a day, and hundreds of days to detect", () => {
    expect(adBreakEvenSales(400, 0.5)).toBe(800);
    expect(CU.AD_SALES_NEEDED).toBeCloseTo(400 / F.CONTRIBUTION.ratio, 6);
    expect(Math.round(CU.AD_ORDERS_NEEDED)).toBe(59);
    expect(daysToDetect(10, 10)).toBe(16);
    expect(CU.AD_DAYS_TO_DETECT).toBeGreaterThan(500);
    expect(roas(2000, 400)).toBe(5);
  });
  it("reviews: half a star is worth $7,600 to $13,600 a year, as the glossary says", () => {
    expect(starValue(100_000, 0.05, 1, 0.5)).toBe(2500);
    expect(Math.round(CU.HALF_STAR.low / 100) * 100).toBe(7600);
    expect(Math.round(CU.HALF_STAR.high / 100) * 100).toBe(13600);
  });
  it("the stamp card: 22.5 free coffees a week, about 34 extra needed", () => {
    const r = stampCard({ coffees: 100, every: 10, unredeemed: 0, price: 5, cost: 1, appFee: 0 });
    expect(r).toMatchObject({ rewards: 10, lost: 50, perExtra: 4, extraNeeded: 12.5, discount: 0.1 });
    expect(CU.CARD_RESULT.rewards).toBeCloseTo(22.5, 6);
    expect(Math.round(CU.CARD_RESULT.extraNeeded)).toBe(34);
  });
  it("lifetime value: the formula, the glossary's $2,100 coffee regular and $133 acquisition cost", () => {
    expect(lifetimeValue(100, 0, 0)).toBe(100);
    expect(lifetimeValue(100, 0.5, 0)).toBe(200);
    expect(expectedYears(0.7)).toBeCloseTo(3.333, 3);
    expect(Math.round(CU.typeValue(CU.CUSTOMER_TYPES[0]) / 100) * 100).toBe(2100);
    expect(Math.round(acquisitionCost(400, 3))).toBe(133);
    expect(CU.typeValue(CU.CUSTOMER_TYPES[0])).toBeGreaterThan(CU.typeValue(CU.CUSTOMER_TYPES[2]) * 3);
  });
});

describe("management: badges and sources", () => {
  it("every 🟡 and 🔴 claim cites a review or study; every 🟢 a textbook", () => {
    for (const { topic } of ALL_TOPICS) for (const c of topic.claims) expect(claimProblems(c), `${topic.slug}: ${c.claim}`).toBeNull();
  });
  it("every topic makes at least one claim", () => {
    for (const { topic } of ALL_TOPICS) expect(topic.claims.length, topic.slug).toBeGreaterThan(0);
  });
  it("sources: links are https, and studies state their finding", () => {
    for (const [id, s] of Object.entries(SOURCES)) {
      if ("url" in s && s.url) expect(s.url, id).toMatch(/^https:\/\//);
      if (s.kind === "survey" || s.kind === "study" || s.kind === "review") expect("finding" in s && s.finding, id).toBeTruthy();
    }
  });
});

describe("management: Part 9, planning and strategy", () => {
  it("splits year 2's actual results into variable and fixed, and the profit adds back", () => {
    expect(S.Y2.sales).toBe(STATIC.actual.revenue);
    expect(S.Y2.sales * S.Y2.ratio - S.Y2.fixed + S.Y2.otherIncome).toBeCloseTo(STATIC.actual.profitBeforeTax, 2);
    expect(S.Y2.profit).toBeCloseTo(72_111.25, 2);
  });
  it("scenarios: the downturn still makes a profit, and the busy year earns less than the steady one", () => {
    const [down, base, up] = S.SCENARIOS.map(S.scenarioResult);
    expect(down.profit).toBeGreaterThan(0);
    expect(down.profit).toBeLessThan(base.profit);
    expect(up.profit).toBeLessThan(base.profit);
    expect(base.profit).toBeCloseTo(base.sales * base.ratio - base.fixed, 6);
  });
  it("growth: catering pays back fastest; wholesale loses money at its forecast", () => {
    const [cat, whole, second] = S.GROWTH.map((g) => S.growthResult(g, g.sales.start));
    expect(cat.payback).toBeLessThan(second.payback);
    expect(whole.profit).toBeLessThan(0);
    expect(whole.payback).toBe(Infinity);
    expect(S.growthResult(S.GROWTH[2], S.GROWTH[2].sales.start / 2).profit).toBeLessThan(0);
  });
  it("survival rates fall year by year, from Stats NZ's table", () => {
    for (const k of ["hospitality", "all"] as const) {
      expect(S.SURVIVAL[k]).toHaveLength(10);
      S.SURVIVAL[k].slice(1).forEach((v, i) => expect(v).toBeLessThan(S.SURVIVAL[k][i]));
    }
    expect([S.SURVIVAL.all[4], S.SURVIVAL.all[9], S.SURVIVAL.hospitality[4], S.SURVIVAL.hospitality[9]]).toEqual([44, 27, 40, 23]);
  });
});

describe("management: content", () => {
  it("has all nine Parts built, numbered in order", () => {
    expect(PARTS.map((p) => p.topics.length)).toEqual([6, 7, 7, 7, 11, 6, 6, 7, 9]);
    expect(PARTS.map((p) => p.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(PARTS.map((p) => p.slug).slice(6)).toEqual(["customers", "people", "strategy"]);
    expect(LATER_PARTS).toEqual([]);
    expect(new Set(ALL_TOPICS.map((x) => x.topic.slug)).size).toBe(ALL_TOPICS.length);
  });
  it("every topic has the full pattern, and every link and drill resolves", () => {
    for (const { topic } of ALL_TOPICS) {
      expect(topic.idea.length, topic.slug).toBeGreaterThan(200);
      expect(topic.breaks.length, topic.slug).toBeGreaterThan(100);
      expect(topic.mistakes.length, topic.slug).toBeGreaterThanOrEqual(2);
      expect(topic.drills.length, topic.slug).toBeGreaterThan(0);
      for (const k of topic.drills) expect(MGMT_DRILL_MAP[k], `${topic.slug} → ${k}`).toBeDefined();
      const text = [topic.idea, topic.example.text, topic.breaks, ...topic.mistakes, ...(topic.tryThis ?? [])].join(" ");
      for (const k of links(text)) expect(resolves(k), `${topic.slug} → [[${k}]]`).toBeDefined();
      expect(text, topic.slug).not.toMatch(/\/(accounting|economics)\//);
      expect(text, topic.slug).not.toMatch(/\*\*\[\[/);
      expect(text, topic.slug).not.toMatch(/NaN|undefined|Infinity/);
      for (const para of [topic.idea, topic.example.text, topic.breaks].flatMap((f) => f.split(/\n\s*\n/))) {
        const lines = para.split("\n").filter((l) => l.trim());
        if (lines.some((l) => l.trim().startsWith("•"))) expect(lines.every((l) => l.trim().startsWith("•")), `${topic.slug}: ${para.slice(0, 60)}`).toBe(true);
      }
    }
  });
});

describe("management: glossary", () => {
  it("has unique keys and terms, none clashing with the other courses' keys", () => {
    expect(new Set(MGMT_GLOSSARY.map((e) => e.key)).size).toBe(MGMT_GLOSSARY.length);
    expect(new Set(MGMT_GLOSSARY.map((e) => e.term.toLowerCase())).size).toBe(MGMT_GLOSSARY.length);
    for (const e of MGMT_GLOSSARY) expect(ECON_TERM_MAP[e.key], `${e.key} is already an Economics term: link it instead`).toBeUndefined();
  });
  it("is ready for study: every term links to its page, essential and working terms have an example, essential terms a common mistake", () => {
    for (const e of MGMT_GLOSSARY) {
      expect(TOPIC_HREFS.has(e.href!), `${e.key} → ${e.href}`).toBe(true);
      if (e.level !== "reference") expect(e.example, `${e.key} has no example`).toBeTruthy();
      if (e.level === "essential") expect(e.mistake, `${e.key} has no common mistake`).toBeTruthy();
      for (const k of links(`${e.short} ${e.body} ${e.example ?? ""} ${e.mistake ?? ""}`)) expect(resolves(k), `${e.key} → [[${k}]]`).toBeDefined();
    }
  });
  it("every term is taught in the Part it says", () => {
    for (const e of MGMT_GLOSSARY) {
      const t = ALL_TOPICS.find(({ part, topic }) => topicHref(part, topic) === e.href)!;
      expect(t.part.n, e.key).toBe(e.part);
    }
  });
});

describe("management: drills", () => {
  it("keys are unique, start mgmt- and don't clash with the other courses'", () => {
    expect(new Set(MGMT_DRILLS.map((d) => d.key)).size).toBe(MGMT_DRILLS.length);
    for (const d of MGMT_DRILLS) {
      expect(d.key).toMatch(/^mgmt-/);
      expect(DRILL_MAP[d.key]).toBeUndefined();
      expect(ECON_DRILL_MAP[d.key]).toBeUndefined();
      expect(TOPIC_HREFS.has(d.learn.href), `${d.key} → ${d.learn.href}`).toBe(true);
    }
  });
  it("every drill makes valid questions, and the working arrives at the answer", () => {
    for (const d of MGMT_DRILLS) {
      for (let seed = 1; seed <= 150; seed++) {
        const q = d.make(seeded(seed * 7919 + d.key.length));
        expect(q.explain.length, d.key).toBeGreaterThan(20);
        expect(`${q.prompt} ${q.explain}`, d.key).not.toMatch(/NaN|undefined|Infinity/);
        for (const k of links(`${q.prompt} ${q.explain}`)) expect(resolves(k), `${d.key} → [[${k}]]`).toBeDefined();
        if (q.kind === "choice") {
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(q.options.length);
          expect(new Set(q.options).size, `${d.key}: ${q.prompt}`).toBe(q.options.length);
          expect(q.explain, d.key).toContain(q.options[q.answer]);
        } else if (q.kind === "number") {
          expect(Number.isFinite(q.answer), q.prompt).toBe(true);
          const shown = q.unit === "$" ? [$(q.answer), $$(q.answer)] : [`${q.answer}`, q.answer.toFixed(2), q.answer.toFixed(1)];
          expect(shown.some((x) => q.explain.includes(x)), `${q.prompt}\n→ ${q.answer} not in: ${q.explain}`).toBe(true);
        }
      }
    }
  });
});

describe("Management Part 5 · supply chain", () => {
  it("places the three supply topics after Suppliers and before lean", () => {
    const slugs = PARTS[4].topics.map((t) => t.slug);
    expect(slugs.slice(-5)).toEqual(["suppliers", "landed-cost", "total-cost", "supply-risk", "lean"]);
  });
  it("uses NZ Customs' border levy, and the tariff's free rates for green coffee and cups", () => {
    expect(IMPORTS.highValueLevy.sea.total).toBeCloseTo(IMPORTS.highValueLevy.sea.customs + IMPORTS.highValueLevy.sea.mpi, 2);
    expect(IMPORTS.highValueLevy.air.total).toBeCloseTo(IMPORTS.highValueLevy.air.customs + IMPORTS.highValueLevy.air.mpi, 2);
    expect([IMPORTS.duty.greenCoffee, IMPORTS.duty.paperCups]).toEqual([0, 0]);
  });
  it("works out a landed cost by hand", () => {
    const c = landedCost({ kg: 1000, fobPerKg: 5, freightUsd: 500, insuranceRate: 0, fx: 0.5, duty: 0.05, levy: 100, broker: 0, cartage: 0 });
    expect(c.goods).toBe(10_000);
    expect(c.freight).toBe(1_000);
    expect(c.duty).toBe(500);
    expect(c.total).toBe(11_600);
    expect(c.importGst).toBeCloseTo((10_000 + 500 + 1_000) * 0.15, 6);
  });
  it("reconciles Southern Roasters' container with the $9/kg green beans Part 2 assumed", () => {
    expect(Math.abs(SU.CONTAINER_COST.perKg - SU.ROASTER_GREEN_PER_KG)).toBeLessThan(0.1);
    expect(SU.CONTAINER.kg).toBeGreaterThan(IMPORTS.highValueOver);
    expect(SU.CONTAINER_WEEKS).toBeGreaterThan(SU.IMPORT_LEAD_WEEKS);
  });
  it("shows the overseas cups cheaper on the invoice but dearer in total", () => {
    expect(SU.OVERSEAS_CUPS.unitPrice).toBeLessThan(SU.LOCAL_CUPS.unitPrice);
    expect(SU.OVERSEAS_TOTAL.total).toBeGreaterThan(SU.LOCAL_TOTAL.total);
    // one shipment a year flips it: the fixed charges are what make overseas dearer
    const once = totalCost({ ...SU.OVERSEAS_CUPS, orderSize: SU.CUPS_A_YEAR }, SU.CUPS_A_YEAR, SU.MONEY_RATE);
    expect(once.total).toBeLessThan(SU.LOCAL_TOTAL.total);
  });
  it("makes the bullwhip grow up the chain, and sharing sales shrinks it at the top", () => {
    const sw = [swing(SU.CHAIN_DEMAND), ...SU.CHAIN.map(swing)];
    for (let i = 1; i < sw.length; i++) expect(sw[i]).toBeGreaterThan(sw[i - 1]);
    expect(swing(SU.CHAIN_SHARED[2])).toBeLessThan(sw[3]);
    // steady demand gives steady orders
    expect(bullwhip([10, 10, 10, 10], 3, 2, 3, false).flat().every((x) => x === 10)).toBe(true);
    expect(SU.CHAIN.flat().every((x) => x >= 0)).toBe(true);
  });
  it("matches the figures quoted in the glossary", () => {
    const d = SU.OVERSEAS_TOTAL.total / SU.LOCAL_TOTAL.total - 1;
    expect(Math.round(d * 100)).toBe(8);
    expect(Math.round((1 - SU.OVERSEAS_CUPS.unitPrice / SU.LOCAL_CUPS.unitPrice) * 100)).toBe(39);
    expect(Math.round(swing(SU.CHAIN[2]) / swing(SU.CHAIN_DEMAND))).toBe(7);
    expect(SU.CONTAINER_COST.perKg.toFixed(2)).toBe("8.98");
  });
});
