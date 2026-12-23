/**
 * Figures for Part 7 (customers and sales). Sales, orders, the margin, the Winter warmers ad and the catering jobs come
 * from Kōwhai's books (tests/management.test.ts checks them); the segment split, funnel rates, loyalty card, ratings and
 * retention rates are assumed, and labelled on the pages.
 */
import { BOOKS } from "./kowhai";
import { CONTRIBUTION, FLAT_WHITE } from "./figures";
import { AVG_ORDER } from "./operations";
import { DASHBOARD, REGULAR_A_YEAR } from "./performance";
import { adBreakEvenSales, daysToDetect, funnel, lifetimeValue, stampCard, starValue } from "@/lib/management/customers";

const DAYS = 365;
/** an average day of year 1: café sales (ex GST) and orders */
export const DAY_SALES = BOOKS.cafeSales / DAYS;
export const DAY_ORDERS = DAY_SALES / AVG_ORDER;
export const RATIO = CONTRIBUTION.ratio;

/* ───────────── segments ───────────── */

export interface Segment { key: string; name: string; when: string; share: number; spend: number; wants: string }
/** the share of orders and average spend for three segments (assumed); passers-by are worked out so the four add up to the books */
const BASE: Segment[] = [
  { key: "commuters", name: "Weekday morning coffee", when: "Mon–Fri, 6:30–9:30am", share: 0.42, spend: 5.9, wants: "A good coffee, fast, on the way to work. Most come several times a week." },
  { key: "lunch", name: "Weekday lunch", when: "Mon–Fri, 11:30am–2pm", share: 0.24, spend: 14.5, wants: "Something fresh and quick from the offices nearby: a sandwich or salad and a drink." },
  { key: "brunch", name: "Weekend brunch", when: "Sat–Sun, 8am–1pm", share: 0.14, spend: 16, wants: "Families and friends with time to sit: a cooked breakfast and coffees." },
];
const passersShare = 1 - BASE.reduce((s, x) => s + x.share, 0);
const passersSpend = (DAY_SALES - BASE.reduce((s, x) => s + DAY_ORDERS * x.share * x.spend, 0)) / (DAY_ORDERS * passersShare);
export const SEGMENTS: Segment[] = [
  ...BASE,
  { key: "passers", name: "Passers-by", when: "Any time", share: passersShare, spend: Math.round(passersSpend * 100) / 100, wants: "Shoppers and visitors who happen to walk past: a coffee and maybe a cake. Most come once." },
];
/** orders a day (averaged over the year) and sales a day for a segment */
export const segmentDay = (s: Segment) => ({ orders: DAY_ORDERS * s.share, sales: DAY_ORDERS * s.share * s.spend });
/** what 10 more orders a week from a segment add in contribution a year */
export const tenMoreAWeek = (s: Segment) => 10 * s.spend * RATIO * 52;
/** catering: a separate, business-to-business segment, from the books: four jobs invoiced, and one done in March and accrued at year end */
export const CATERING_YEAR = { sales: BOOKS.cateringSales, jobs: 5, perJob: BOOKS.cateringSales / 5 };

/* ───────────── funnels ───────────── */

export interface Funnel { key: string; name: string; start: number; steps: { name: string; rate: number }[]; unit: string; valueEach: number; valueLabel: string; story: string }
export const FUNNELS: Funnel[] = [
  {
    key: "offices", name: "A new office block next door", start: 400, unit: "workers",
    steps: [{ name: "Notice Kōwhai", rate: 0.8 }, { name: "Try it once", rate: 0.4 }, { name: "Come back within two weeks", rate: 0.5 }, { name: "Become regulars", rate: 0.4 }],
    valueEach: REGULAR_A_YEAR, valueLabel: "contribution a year from each regular (Part 6)",
    story: "400 people start work in a new building across the road (assumed rates at each step).",
  },
  {
    key: "catering", name: "Catering enquiries", start: 25, unit: "enquiries",
    steps: [{ name: "Get a quote", rate: 0.8 }, { name: "Book the job", rate: 0.25 }],
    valueEach: CATERING_YEAR.perJob, valueLabel: "average sales (ex GST) a job in the books",
    story: "Businesses and schools that ask about catering in a year. Year 1's books have five jobs and $6,000 of sales; the enquiries and quotes are assumed.",
  },
];
export const funnelCounts = (f: Funnel, rates = f.steps.map((s) => s.rate)) => funnel(f.start, rates);

/* ───────────── advertising ───────────── */

/** the Winter warmers campaign (August 2026, from the books): $400 + GST of social media ads */
export const WINTER_AD = { cost: 400, month: "2026-08", days: 31 };
export const AUGUST = DASHBOARD.find((d) => d.ym === WINTER_AD.month)!;
export const AD_SALES_NEEDED = adBreakEvenSales(WINTER_AD.cost, RATIO);
export const AD_ORDERS_NEEDED = AD_SALES_NEEDED / AVG_ORDER;
/** how much orders swing from one ordinary day to the next (a standard deviation, assumed): about 11% of an August day */
export const DAILY_SD = 12;
export const AD_DAYS_TO_DETECT = daysToDetect(DAILY_SD, AD_ORDERS_NEEDED / WINTER_AD.days);

/* ───────────── reviews ───────────── */

/** Kōwhai's Google rating (assumed), and Luca's 5–9% more revenue per star */
export const RATING = { stars: 4.3, reviews: 180 };
export const STAR_LIFT = { low: 0.05, high: 0.09 };
export const HALF_STAR = { low: starValue(BOOKS.cafeSales, STAR_LIFT.low, 0.5, RATIO), high: starValue(BOOKS.cafeSales, STAR_LIFT.high, 0.5, RATIO) };

/* ───────────── loyalty card ───────────── */

/** Kōwhai's app stamp card (assumed): a free coffee for every 10, on 300 stamped coffees a week, a quarter never claimed, $15 a week for the app */
export const CARD = { coffees: 300, every: 10, unredeemed: 0.25, price: FLAT_WHITE.ex, cost: FLAT_WHITE.cost, appFee: 15 };
export const CARD_RESULT = stampCard(CARD);

/* ───────────── lifetime value ───────────── */

export interface CustomerType { key: string; name: string; visits: number; spend: number; retention: number }
/** three kinds of customer (assumed): visits a year, spend per visit (ex GST), and the chance they're still coming a year later */
export const CUSTOMER_TYPES: CustomerType[] = [
  { key: "coffee", name: "Weekday coffee regular", visits: 4 * 46, spend: 5.9, retention: 0.7 },
  { key: "lunch", name: "Lunch regular", visits: 2 * 46, spend: 14.5, retention: 0.6 },
  { key: "brunch", name: "Weekend brunch family", visits: 26, spend: 16, retention: 0.5 },
];
/** the rate used to discount later years (assumed; the Finance course explains discounting) */
export const DISCOUNT_RATE = 0.08;
export const yearly = (c: CustomerType) => c.visits * c.spend * RATIO;
export const typeValue = (c: CustomerType) => lifetimeValue(yearly(c), c.retention, DISCOUNT_RATE);
/** the Winter warmers ad, if it had won three new coffee regulars */
export const AD_WON = 3;
