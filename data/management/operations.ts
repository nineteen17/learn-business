/**
 * Figures for Part 5 (operations). Kōwhai's monthly sales and staff hours come from the books; the shape of a day
 * (when in the day sales come), the staffing rule, the queue, milk and cup figures are assumed, and labelled.
 * tests/management.test.ts checks every month's hours add up to the books' monthly sales.
 */
import { CLOSING_STOCK, LOAN, MONTHLY_SALES, SHAREHOLDERS } from "@/data/business";
import { LEO_HOURS, MIA_HOURS } from "@/data/books/year";
import { seeded } from "@/data/study/core";
import { r2 } from "@/lib/management/costing";
import { discountRate, eoq, queueWait, reorderPoint, simulatePar } from "@/lib/management/operations";
import { FLAT_WHITE } from "./figures";
import { AVG_ITEM } from "./decisions";
import { MENU, PACKAGING, TAKEAWAY_SHARE, recipeLines, INGREDIENTS } from "./menu";
import { BOOKS, hourCost, RATES } from "./kowhai";

/* ───────────── a day's shape ───────────── */

/** Kōwhai is open 6.30am–5pm every day (assumed; the Economics course found 5pm the best closing time) */
export const SLOTS = [
  { label: "6.30–7", hours: 0.5 }, { label: "7–8", hours: 1 }, { label: "8–9", hours: 1 }, { label: "9–10", hours: 1 },
  { label: "10–11", hours: 1 }, { label: "11–12", hours: 1 }, { label: "12–1", hours: 1 }, { label: "1–2", hours: 1 },
  { label: "2–3", hours: 1 }, { label: "3–4", hours: 1 }, { label: "4–5", hours: 1 },
];
export const OPEN_HOURS_A_DAY = SLOTS.reduce((s, x) => s + x.hours, 0);
/** the share of a day's sales in each slot (assumed): weekdays peak at the commute and lunch, weekends at brunch */
export const SHAPE = {
  weekday: [0.05, 0.14, 0.15, 0.10, 0.08, 0.09, 0.12, 0.09, 0.08, 0.06, 0.04],
  weekend: [0.02, 0.06, 0.11, 0.15, 0.15, 0.13, 0.12, 0.10, 0.07, 0.05, 0.04],
};
/** a weekend day sells 1.3 times an average day; a weekday 0.88 times (assumed: 5 × 0.88 + 2 × 1.3 = 7) */
export const DAY_WEIGHT = { weekday: 0.88, weekend: 1.3 };
export type DayType = keyof typeof SHAPE;

export const MONTHS = Object.keys(MONTHLY_SALES);
export const monthName = (ym: string) => new Date(`${ym}-01T00:00:00Z`).toLocaleString("en-NZ", { month: "long", year: "numeric", timeZone: "UTC" });

/** a month's days, its weekday and weekend sales, and each slot's sales, adding up to the books' monthly sales */
export function monthProfile(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  const daysIn = new Date(Date.UTC(y, m, 0)).getUTCDate();
  let weekdays = 0, weekends = 0;
  for (let d = 1; d <= daysIn; d++) { const w = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); if (w === 0 || w === 6) weekends++; else weekdays++; }
  const base = MONTHLY_SALES[ym] / (weekdays * DAY_WEIGHT.weekday + weekends * DAY_WEIGHT.weekend);
  const day = { weekday: base * DAY_WEIGHT.weekday, weekend: base * DAY_WEIGHT.weekend };
  const slots = (t: DayType) => SLOTS.map((s, i) => ({ ...s, sales: day[t] * SHAPE[t][i], perHour: (day[t] * SHAPE[t][i]) / s.hours }));
  return { ym, sales: MONTHLY_SALES[ym], weekdays, weekends, day, slots };
}

/** a simple forecast: the same month last year × (1 + growth), or the average of the last three months */
export const movingAverage = (values: number[], n = 3) => values.slice(-n).reduce((s, v) => s + v, 0) / Math.min(n, values.length);

/* ───────────── rosters ───────────── */

/** an hour of a staff member's time: Leo's rate plus KiwiSaver and holiday pay (Aroha's and Ben's hours are priced the same, to compare like with like) */
export const STAFF_HOUR = hourCost(RATES.leo);
/** the staffing rule (assumed): one person for each $115 of sales an hour, and never fewer than one */
export const SALES_PER_PERSON_HOUR = 115;
export const staffNeeded = (perHour: number) => Math.max(1, Math.ceil(perHour / SALES_PER_PERSON_HOUR));

/** person-hours a roster uses in a day */
export const rosterHours = (staff: number[]) => staff.reduce((s, n, i) => s + n * SLOTS[i].hours, 0);

/** the hours the books show worked in a week of a month: Mia's 40, Leo's for the month, Aroha's 45 and Ben's 14 */
export function bookHoursAWeek(ym: string) {
  const leo = LEO_HOURS[ym.slice(5, 7)] / 2;
  const owners = SHAREHOLDERS.reduce((s, x) => s + x.hours.cafe, 0);
  return { mia: MIA_HOURS / 2, leo, owners, total: MIA_HOURS / 2 + leo + owners };
}
/** the hours the staffing rule asks for in an average week of a month */
export function ruleHoursAWeek(ym: string) {
  const p = monthProfile(ym);
  const day = (t: DayType) => rosterHours(p.slots(t).map((s) => staffNeeded(s.perHour)));
  return day("weekday") * 5 + day("weekend") * 2;
}

/* ───────────── queues ───────────── */

/** the average order: about 1.6 items (assumed) at the menu's average price */
export const ITEMS_PER_ORDER = 1.6;
export const AVG_ORDER = AVG_ITEM * ITEMS_PER_ORDER;
/** a barista takes about 1.5 minutes per order: taking it, the coffee and handing it over (assumed) */
export const MINUTES_PER_ORDER = 1.5;
const dec = monthProfile("2026-12");
/** December's busiest weekday hour, and the burst inside it: orders arrive about twice as fast for 15 minutes (assumed) */
export const PEAK = { perHour: Math.round(dec.slots("weekday")[2].perHour / AVG_ORDER), burst: 2 };
export const PEAK_ONE = queueWait({ arrivalsPerHour: PEAK.perHour * PEAK.burst, minutesPerOrder: MINUTES_PER_ORDER, servers: 1 });
export const PEAK_TWO = queueWait({ arrivalsPerHour: PEAK.perHour * PEAK.burst, minutesPerOrder: MINUTES_PER_ORDER, servers: 2 });
export const PEAK_AVG_ONE = queueWait({ arrivalsPerHour: PEAK.perHour, minutesPerOrder: MINUTES_PER_ORDER, servers: 1 });

/* ───────────── stock ───────────── */

const perDay = (key: string) => MENU.reduce((s, m) => s + recipeLines(m).filter((l) => l.ing.key === key).reduce((t, l) => t + l.qty, 0) * m.sold, 0);
/** milk poured on an average day (litres), plus 10% left in jugs (assumed) */
export const MILK_A_DAY = r2((perDay("milk") / 1000) * 1.1);
/** 28 days of milk use, varying ±25% around the average, weekends busier (fixed so the page is the same each visit) */
export const MILK_DEMAND = (() => {
  const rng = seeded(2026);
  return Array.from({ length: 28 }, (_, d) => {
    const weekend = d % 7 === 5 || d % 7 === 6;
    const w = weekend ? DAY_WEIGHT.weekend : DAY_WEIGHT.weekday;
    return r2(MILK_A_DAY * w * (0.75 + rng() * 0.5));
  });
})();
/** Valley Dairy delivers Monday, Wednesday and Friday (day 0 is a Monday); milk arrives with about 4 days left before its use-by date (assumed) */
export const MILK_RULES = { deliveryDays: [0, 2, 4], shelfLife: 4, price: INGREDIENTS.milk.price * 1000 };
export const milkRun = (par: number) => simulatePar({ par, demand: MILK_DEMAND, deliveryDays: MILK_RULES.deliveryDays, shelfLife: MILK_RULES.shelfLife });
/** a litre of milk makes about five flat whites; when it runs out, assume half those customers leave */
export const LOST_PER_LITRE = r2(5 * FLAT_WHITE.contribution * 0.5);

/** takeaway cups: a year's use, and what it costs to order and to hold them (assumed) */
export const CUPS = {
  perDay: MENU.filter((m) => m.pack === "cup").reduce((s, m) => s + m.sold, 0) * TAKEAWAY_SHARE,
  price: PACKAGING.cup.cost,
  /** the delivery fee and the time to order and put away */
  orderCost: 30,
  /** a year's cost of holding one cup: tied-up cash at the loan's interest rate, plus storage space and damage (assumed 20% in all) */
  holdingRate: 0.2,
  leadDays: 5,
  safetyDays: 3,
};
export const CUPS_A_YEAR = CUPS.perDay * 365;
export const CUP_EOQ = eoq({ annualDemand: CUPS_A_YEAR, orderCost: CUPS.orderCost, holdingCostPerUnit: CUPS.price * CUPS.holdingRate });
export const CUP_REORDER = reorderPoint({ dailyUse: CUPS.perDay, leadDays: CUPS.leadDays, safetyDays: CUPS.safetyDays });

/* ───────────── the stocktake ───────────── */

/** year 1's coffee beans: bought, left at year end, so used; against what the drinks sold needed at the house blend's price */
export const BEANS_YEAR = (() => {
  const closing = CLOSING_STOCK.find((s) => s.item.startsWith("Coffee beans"))!.value;
  const used = BOOKS.coffeePurchases - closing;
  const theoreticalKg = (perDay("beans") / 1000) * 365;
  const theoretical = theoreticalKg * INGREDIENTS.beans.price * 1000;
  return { bought: BOOKS.coffeePurchases, closing, used, theoreticalKg, theoretical, gap: used - theoretical, gapShare: (used - theoretical) / used };
})();
/** one week's count (assumed): opening stock, the delivery and the coffees sold */
export const BEAN_WEEK = { opening: 12, delivered: 20, drinks: Math.round(perDay("beans") / 20 * 7), gramsPerDrink: 20, closing: 13 };

/* ───────────── suppliers ───────────── */

/** an early-payment offer (assumed): 2% off for paying within 7 days instead of on the 20th of next month (about 35 days) */
export const EARLY_PAY = { discount: 0.02, earlyDay: 7, usualDay: 35 };
export const EARLY_PAY_RATE = discountRate(EARLY_PAY.discount, EARLY_PAY.usualDay - EARLY_PAY.earlyDay);
export const LOAN_RATE = LOAN.rate;
/** a year's beans from Southern Roasters, to price the discount */
export const BEANS_A_YEAR = BOOKS.coffeePurchases;
