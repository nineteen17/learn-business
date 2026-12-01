/**
 * Figures for Part 3 (break-even and short-term decisions), worked out from Kōwhai's books and menu.
 * Assumed figures (the conference order, the bakery's price, machine times, the pie buyers' drinks) are labelled.
 */
import { cvp, dropProduct, makeOrBuy, mixRatio, rankByLimit, specialOrder } from "@/lib/management/decisions";
import { r2 } from "@/lib/management/costing";
import { BOOKS, CATERING, CONTRIBUTION, COSTED, DAY, FIXED_COSTS, FLAT_WHITE, REVENUE } from "./figures";
import { hourCost, RATES } from "./kowhai";
import { MENU, MENU_MAP, WASTE, itemCost } from "./menu";

/* ───────────── cost–volume–profit ───────────── */

/** Kōwhai's year 1 on a CVP chart: revenue, the fixed costs, and the contribution margin ratio from the books */
export const CVP = cvp(REVENUE, FIXED_COSTS, CONTRIBUTION.ratio);
/** break-even in customers a day: the average spend per item, and the items sold on an average day */
export const AVG_ITEM = DAY.sales / DAY.items;
export const BREAK_EVEN_ITEMS_A_DAY = CVP.breakEven / 365 / AVG_ITEM;

/** a business with the same sales and profit but mostly variable costs (assumed): a stall paid for by the day, staff by the hour */
export const STALL = { fixed: 40_000 };
export const STALL_RATIO = (CVP.profit + STALL.fixed) / REVENUE;
export const STALL_CVP = cvp(REVENUE, STALL.fixed, STALL_RATIO);

/* ───────────── the sales mix ───────────── */

const feeRate = BOOKS.merchantFees / BOOKS.cafeSales;
const group = (kind: "drink" | "food") => COSTED.filter((c) => c.item.kind === kind).reduce((s, c) => ({ sales: s.sales + c.ex * c.item.sold, cost: s.cost + c.cost * c.item.sold }), { sales: 0, cost: 0 });
const drinks = group("drink"), food = group("food");
const cafeShare = BOOKS.cafeSales / REVENUE;
const raw = {
  drinks: { share: cafeShare * drinks.sales / (drinks.sales + food.sales), costRatio: drinks.cost / drinks.sales },
  food: { share: cafeShare * food.sales / (drinks.sales + food.sales), costRatio: food.cost / food.sales },
};
/** the menu's costs come out a little under the books' (its tests allow 1.5 points), so scale them to the books */
const variableOfCafe = 1 - (CONTRIBUTION.ratio * REVENUE - (1 - (CATERING.food + CATERING.delivery) / CATERING.invoiced) * BOOKS.cateringSales) / BOOKS.cafeSales;
const menuVariable = (raw.drinks.share * (raw.drinks.costRatio + feeRate) + raw.food.share * (raw.food.costRatio + feeRate)) / cafeShare;
const scale = variableOfCafe / menuVariable;

export const MIX = [
  { id: "drinks", name: "Coffee and drinks", share: raw.drinks.share, ratio: 1 - (raw.drinks.costRatio + feeRate) * scale },
  { id: "food", name: "Food", share: raw.food.share, ratio: 1 - (raw.food.costRatio + feeRate) * scale },
  { id: "catering", name: "Catering", share: BOOKS.cateringSales / REVENUE, ratio: 1 - (CATERING.food + CATERING.delivery) / CATERING.invoiced },
];
export const MIX_RATIO = mixRatio(MIX);
/** break-even if food were a given share of café sales (drinks the rest, catering unchanged) */
export function breakEvenAtFoodShare(foodOfCafe: number) {
  const lines = [
    { share: cafeShare * (1 - foodOfCafe), ratio: MIX[0].ratio },
    { share: cafeShare * foodOfCafe, ratio: MIX[1].ratio },
    MIX[2],
  ];
  const ratio = mixRatio(lines);
  return { ratio, breakEven: FIXED_COSTS / ratio };
}
export const FOOD_SHARE_NOW = raw.food.share / cafeShare;

/* ───────────── a special order ───────────── */

/** a conference asks for 200 flat whites one morning at $3.50 each + GST (assumed) */
export const CONFERENCE = {
  qty: 200,
  price: 3.5,
  /** every one takeaway: a cup each */
  varCost: itemCost(MENU_MAP["flat-white"], { takeaway: 1 }).cost,
  hours: 4,
  hourly: hourCost(RATES.leo),
  /** if it lands in the 8am rush, regulars who walk out (assumed) */
  displaced: 30,
};
export const CONFERENCE_EXTRA = r2(CONFERENCE.hours * CONFERENCE.hourly);
export const FIXED_PER_ITEM = FIXED_COSTS / (DAY.items * 365);
export const CONFERENCE_FULL_COST = CONFERENCE.varCost + FIXED_PER_ITEM;
export const CONFERENCE_RESULT = specialOrder({ qty: CONFERENCE.qty, price: CONFERENCE.price, varCost: CONFERENCE.varCost, extraCosts: CONFERENCE_EXTRA });
export const CONFERENCE_IN_RUSH = specialOrder({ qty: CONFERENCE.qty, price: CONFERENCE.price, varCost: CONFERENCE.varCost, extraCosts: CONFERENCE_EXTRA, lostContribution: CONFERENCE.displaced * FLAT_WHITE.contribution });

/* ───────────── make or buy ───────────── */

/** banana bread: baked by Mia, or bought from a bakery (assumed prices and times) */
export const BAKE = {
  perWeek: MENU_MAP["banana-bread"].sold * 7,
  /** ingredients a slice, with the cabinet waste allowance */
  ingredients: r2(1.3 * (1 + WASTE.food)),
  /** oven power a week */
  power: 6,
  hours: 3,
  hourly: hourCost(RATES.mia),
  /** a bakery's price a slice before GST, with the same waste allowance */
  buyPrice: r2(2.4 * (1 + WASTE.food)),
};
export const makeBake = (labourRelevant: boolean) => makeOrBuy({ units: BAKE.perWeek, makeVariable: BAKE.ingredients, makeFixed: BAKE.power, labour: BAKE.hours * BAKE.hourly, labourRelevant, buyPrice: BAKE.buyPrice });

/* ───────────── keep or drop ───────────── */

export const FIXED_PER_DAY = FIXED_COSTS / 365;
/** the share of the day's fixed costs a report would charge an item, by its share of sales */
export const allocatedFixed = (id: string) => {
  const c = COSTED.find((x) => x.item.id === id)!;
  return FIXED_PER_DAY * (c.ex * c.item.sold) / DAY.sales;
};
/** the pie warmer's power, saved if pies go (assumed); and the pie buyers who also buy a drink (assumed) */
export const PIES = { avoidable: 2, withDrink: 0.4, wouldLeave: 0.5 };
const pie = COSTED.find((x) => x.item.id === "pie")!;
export const PIE_CONTRIBUTION = pie.contribution * pie.item.sold;
export const PIE_FULL_COST_RESULT = PIE_CONTRIBUTION - allocatedFixed("pie");
export const PIE_LINKED = pie.item.sold * PIES.withDrink * PIES.wouldLeave * FLAT_WHITE.contribution;
export const PIE_DROP = dropProduct({ contribution: PIE_CONTRIBUTION, avoidable: PIES.avoidable, linkedLost: PIE_LINKED });

/* ───────────── the bottleneck ───────────── */

/** seconds of espresso-machine time each drink takes: grinding, the shot and steaming (assumed) */
export const MACHINE_SECONDS: Record<string, number> = { "flat-white": 50, latte: 55, cappuccino: 55, "long-black": 30, mocha: 65, "hot-chocolate": 40, chai: 40 };
export const DRINKS = rankByLimit(MENU.filter((m) => m.kind === "drink").map((m) => ({ id: m.id, name: m.name, contribution: itemCost(m).contribution, minutes: MACHINE_SECONDS[m.id] / 60 })));
