/**
 * Figures the Management pages quote, worked out from Kōwhai's books and menu so the words and the tools agree.
 */
import { contribution, highLow, leastSquares, extraSalesNeeded, appOrder, allocate, menuMatrix, jobQuote } from "@/lib/management/costing";
import { BOOKS, FIXED_COSTS, REVENUE, STAFF_BY_MONTH, VARIABLE_COSTS, hourCost, RATES } from "./kowhai";
import { MENU, MENU_MAP, averageDay, itemCost } from "./menu";
import { ROASTER_ACTIVITIES, ROASTER_PRODUCTS } from "./roaster";

/* Part 1 */
export const STAFF_POINTS = STAFF_BY_MONTH.map((m) => ({ x: m.sales, y: m.staff, label: m.month }));
export const HIGH_LOW = highLow(STAFF_POINTS);
export const LEAST_SQUARES = leastSquares(STAFF_POINTS);
export const CONTRIBUTION = contribution(REVENUE, VARIABLE_COSTS);
/** trading profit: revenue less variable and fixed costs (before the term deposit's interest) */
export const TRADING_PROFIT = Math.round((CONTRIBUTION.contribution - FIXED_COSTS) * 100) / 100;
export const DAYS = 365;

/* Part 2 */
export const DAY = averageDay();
export const FLAT_WHITE = itemCost(MENU_MAP["flat-white"]);
export const COSTED = MENU.map((m) => ({ item: m, ...itemCost(m) }));
export const MATRIX = menuMatrix(COSTED.map((c) => ({ id: c.item.id, sold: c.item.sold, contribution: c.contribution })));
export const ALLOCATED = allocate(ROASTER_PRODUCTS, ROASTER_ACTIVITIES);
/** the menu's average contribution ratio (contribution ÷ sales), used for discounts */
export const MENU_MARGIN = (DAY.sales - DAY.cost) / DAY.sales;
export const DISCOUNT_10 = extraSalesNeeded(CONTRIBUTION.ratio, 0.1);
export const BACON_APP = appOrder({ priceIncl: MENU_MAP["bacon-egg"].price, commission: 0.3, foodCost: itemCost(MENU_MAP["bacon-egg"], { takeaway: 0 }).cost, packaging: 0.35 });

/** the Tūī Consulting breakfast (April 2026, invoiced at $1,000 + GST): rebuilt as a quote */
export const CATERING = {
  invoiced: 1_000,
  food: 330,
  hours: 6,
  hourly: hourCost(RATES.leo),
  delivery: 25,
  overheadPerHour: 12,
  markup: 0.7,
};
export const CATERING_QUOTE = jobQuote(CATERING);

export { BOOKS, FIXED_COSTS, REVENUE, VARIABLE_COSTS };

/** a new iced latte: its cost (assumed: beans, milk with waste, ice, a cold cup, lid and straw) and three ways to price it */
export const ICED = {
  cost: 1.8,
  /** a café's usual target: ingredients about 28% of the price (excluding GST) */
  targetFoodCost: 0.28,
  /** what three cafés nearby charge, including GST (assumed) */
  rivals: [6.5, 7, 7.5],
  /** from asking regulars: about 30 a day would buy at $5, none at $10, in a straight line between (assumed) */
  demand: { at5: 30, zeroAt: 10 },
};
export const icedSold = (priceIncl: number) => Math.max(0, ICED.demand.at5 * (ICED.demand.zeroAt - priceIncl) / (ICED.demand.zeroAt - 5));
export const icedContribution = (priceIncl: number) => icedSold(priceIncl) * (priceIncl / 1.15 - ICED.cost);
