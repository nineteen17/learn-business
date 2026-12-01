/**
 * Figures for Part 6 (measuring performance) and Part 7 (people). Monthly sales, purchases, staff costs and hours come
 * from Kōwhai's books; the hiring, training and survey figures are assumed, and labelled on the pages.
 */
import { LEO_HOURS } from "@/data/books/year";
import { PURCHASE_MIX } from "@/data/business";
import { replacementCost, trainingPayback } from "@/lib/management/people";
import { BOOKS, REVENUE, STAFF_BY_MONTH, hourCost, RATES } from "./kowhai";
import { CONTRIBUTION, FLAT_WHITE } from "./figures";
import { AVG_ORDER, MONTHS, STAFF_HOUR, bookHoursAWeek, monthName } from "./operations";

/* ───────────── Part 6: the dashboard ───────────── */

/** purchases are recorded at this share of sales each month (the books' purchase mix) */
export const PURCHASE_SHARE = Object.values(PURCHASE_MIX).reduce((s, x) => s + x, 0);
/** the shareholders' salaries, a month */
export const OWNER_PAY_A_MONTH = BOOKS.shareholderSalaries / 12;

export type KpiKey = "sales" | "customers" | "spend" | "food" | "wage" | "prime" | "splh";
export const KPIS: { key: KpiKey; label: string; kind: "leading" | "lagging"; fmt: "$" | "%" | "n"; better: "up" | "down"; about: string }[] = [
  { key: "customers", label: "Customers a day", kind: "leading", fmt: "n", better: "up", about: "Orders a day (sales ÷ the average order). Moves before the month's profit does." },
  { key: "spend", label: "Average spend", kind: "leading", fmt: "$", better: "up", about: "Sales ÷ orders. Assumed flat at the menu's average order; in a real café the till reports it." },
  { key: "splh", label: "Sales per labour hour", kind: "leading", fmt: "$", better: "up", about: "Sales ÷ hours worked, including Aroha's and Ben's." },
  { key: "sales", label: "Sales a week", kind: "lagging", fmt: "$", better: "up", about: "The month's sales (ex GST) ÷ its days × 7." },
  { key: "food", label: "Purchases % of sales", kind: "lagging", fmt: "%", better: "down", about: "Ingredients and packaging bought ÷ sales. The true food cost needs a stocktake." },
  { key: "wage", label: "Wage cost %", kind: "lagging", fmt: "%", better: "down", about: "Mia's and Leo's pay, KiwiSaver and holiday pay ÷ sales." },
  { key: "prime", label: "Prime cost %", kind: "lagging", fmt: "%", better: "down", about: "Purchases + all staff pay, including the owners' salaries, ÷ sales." },
];

/** each month of year 1's KPIs, from the books */
export const DASHBOARD = MONTHS.map((ym, i) => {
  const { sales, staff } = STAFF_BY_MONTH[i];
  const [y, m] = ym.split("-").map(Number);
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const purchases = sales * PURCHASE_SHARE;
  const hours = bookHoursAWeek(ym).total * (days / 7);
  const v: Record<KpiKey, number> = {
    sales: (sales / days) * 7,
    customers: sales / days / AVG_ORDER,
    spend: AVG_ORDER,
    food: purchases / sales,
    wage: staff / sales,
    prime: (purchases + staff + OWNER_PAY_A_MONTH) / sales,
    splh: sales / hours,
  };
  return { ym, name: monthName(ym), days, sales, staff, purchases, hours, v };
});

/* ───────────── Part 6: prime cost from the year's books ───────────── */

export const YEAR = (() => {
  const food = BOOKS.costOfSales;
  const staff = BOOKS.staffWages + BOOKS.staffKiwiSaver + BOOKS.staffHolidayPay;
  const owners = BOOKS.shareholderSalaries;
  const overheads = BOOKS.merchantFees + BOOKS.accLevies + BOOKS.rent + BOOKS.power + BOOKS.insurance + BOOKS.depreciation + BOOKS.interest + BOOKS.otherOverheads;
  const profit = REVENUE - food - staff - owners - overheads + BOOKS.interestIncome;
  return { sales: REVENUE, food, staff, owners, overheads, profit };
})();

/* ───────────── Part 6: a regular's value ───────────── */

/** a regular (assumed): three visits a week, 48 weeks a year, at the average order */
export const REGULAR = { visitsAWeek: 3, weeks: 48 };
export const REGULAR_A_YEAR = REGULAR.visitsAWeek * REGULAR.weeks * AVG_ORDER * CONTRIBUTION.ratio;

/* ───────────── Part 7: replacing Leo ───────────── */

/** Leo's year: hours from the pay runs (each month's fortnightly hours × 26 ÷ 12) and pay at his rate */
export const LEO_YEAR = (() => {
  const hours = Object.values(LEO_HOURS).reduce((s, h) => s + h, 0) / 12 * 26;
  return { hours, pay: hours * RATES.leo, hoursAWeek: hours / 52 };
})();
/** what replacing a barista like Leo takes (assumed, labelled) */
export const REPLACE = {
  advert: 200,
  hiringHours: 6,
  adminHours: 2,
  shadowHours: 12,
  trainerHours: 10,
  rampWeeks: 6,
  hoursAWeek: Math.round(LEO_YEAR.hoursAWeek),
  rampSpeed: 0.7,
  vacancyHours: 32,
};
/** hours priced: the manager's and the vacancy's at Mia's cost (Aroha's time could be spent elsewhere); the trainer is Mia; the new person at Leo's rate */
export const REPLACE_RATES = { manager: hourCost(RATES.mia), trainer: hourCost(RATES.mia), newPerson: STAFF_HOUR };
export const REPLACE_LEO = replacementCost(REPLACE, REPLACE_RATES);

/* ───────────── Part 7: training payback ───────────── */

/** coaching a new barista on milk and speed (assumed): hours for the trainee and Mia, and what it saves a week */
export const TRAINING = {
  hours: 6,
  /** drinks the barista makes a week, and the share remade before and after (wrong milk, poor texture) */
  drinksAWeek: 300,
  remakeBefore: 0.06,
  remakeAfter: 0.02,
};
/** the cost of a remade drink: a flat white's ingredients and packaging, plus a minute and a half of barista time */
export const REMAKE_COST = FLAT_WHITE.cost + (STAFF_HOUR * 1.5) / 60;
export const TRAINING_COST = TRAINING.hours * (STAFF_HOUR + hourCost(RATES.mia));
export const trainingGain = (before = TRAINING.remakeBefore, after = TRAINING.remakeAfter) => TRAINING.drinksAWeek * (before - after) * REMAKE_COST;
export const TRAINING_RESULT = trainingPayback({ cost: TRAINING_COST, weeklyGain: trainingGain(), weeksStayed: 26 });

/* ───────────── Part 7: hiring methods ───────────── */

/** how well each method predicts job performance (correlation, 0 to 1): the 1998 estimates and the 2022 revision */
export const HIRING_METHODS = [
  { method: "Structured interview", note: "the same job-related questions for everyone, scored against set answers", old: 0.51, revised: 0.42 },
  { method: "Work sample", note: "doing part of the job: making three coffees in the rush", old: 0.54, revised: 0.33 },
  { method: "Cognitive ability test", note: "a general reasoning test", old: 0.51, revised: 0.31 },
  { method: "Conscientiousness", note: "a personality questionnaire's 'careful and reliable' score", old: 0.31, revised: 0.19 },
  { method: "Unstructured interview", note: "a chat that goes wherever it goes", old: 0.38, revised: 0.19 },
];
