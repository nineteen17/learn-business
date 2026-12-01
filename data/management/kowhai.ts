/**
 * Kōwhai Café's figures the Management course uses, from its year 1 books (1 April 2026 – 31 March 2027).
 * Copied here so the course's pages don't load the whole ledger; tests/management.test.ts checks every one
 * against the accounting engine, the pay runs and the supplier invoices, so they can't drift.
 */
import { CURRENT_PAYROLL } from "@/lib/nz/rates";

export const BOOKS = {
  cafeSales: 436_700,
  cateringSales: 6_000,
  costOfSales: 131_577,
  merchantFees: 3_695.87,
  /** wages, employer KiwiSaver and holiday pay for Mia and Leo */
  staffWages: 75_068.36,
  staffKiwiSaver: 2_627.4,
  staffHolidayPay: 4_266.97,
  shareholderSalaries: 90_000,
  accLevies: 783.46,
  rent: 36_000,
  power: 6_470,
  insurance: 2_400,
  depreciation: 13_080,
  interest: 3_928.47,
  /** every other running cost: cleaning, rubbish, repairs, internet, advertising, accountant, software, licences, bank fees, entertainment, bad debts, low-value assets */
  otherOverheads: 9_841,
  /** interest on a term deposit: not from trading, so it's left out of contribution */
  interestIncome: 369.86,
  profitBeforeTax: 63_331.33,
  /** coffee beans bought in the year (account 510), for the stocktake check in Part 5 */
  coffeePurchases: 39_303,
};

export const REVENUE = BOOKS.cafeSales + BOOKS.cateringSales;
/** the costs that rise and fall with sales: ingredients and packaging (cost of sales) and card fees */
export const VARIABLE_COSTS = BOOKS.costOfSales + BOOKS.merchantFees;
/** everything else in the profit and loss */
export const FIXED_COSTS = Math.round((BOOKS.staffWages + BOOKS.staffKiwiSaver + BOOKS.staffHolidayPay + BOOKS.shareholderSalaries + BOOKS.accLevies
  + BOOKS.rent + BOOKS.power + BOOKS.insurance + BOOKS.depreciation + BOOKS.interest + BOOKS.otherOverheads) * 100) / 100;

/**
 * Each month's pay-run cost for Mia and Leo (wages plus employer KiwiSaver, as an average fortnight × 26 ÷ 12)
 * against that month's café sales. Mia's hours are fixed; Leo's casual hours rise in the busy summer months.
 * April is left out: its sales were entered day by day, not as one monthly figure.
 */
export const STAFF_BY_MONTH = [
  { month: "May 2026", sales: 34_000, staff: 6_444 },
  { month: "Jun 2026", sales: 31_000, staff: 6_088 },
  { month: "Jul 2026", sales: 30_000, staff: 6_088 },
  { month: "Aug 2026", sales: 31_500, staff: 6_207 },
  { month: "Sep 2026", sales: 34_000, staff: 6_444 },
  { month: "Oct 2026", sales: 37_000, staff: 6_444 },
  { month: "Nov 2026", sales: 39_000, staff: 6_682 },
  { month: "Dec 2026", sales: 44_000, staff: 7_275 },
  { month: "Jan 2027", sales: 41_000, staff: 7_275 },
  { month: "Feb 2027", sales: 40_000, staff: 6_801 },
  { month: "Mar 2027", sales: 38_000, staff: 6_444 },
];

/** supplier prices from Kōwhai's April 2026 invoices (excluding GST) */
export const SUPPLIER_PRICES = {
  beansPerKg: 38, // Southern Roasters, house blend 1kg bags
  singleOriginPerKg: 48,
  milkPerLitre: 1.25, // Valley Dairy, blue top 2L at $2.50
  eggEach: 0.75, // Fresh Fields, $9 a dozen
  sourdoughLoaf: 5.5,
  baconPerKg: 11, // $55 for 5kg
};

/** Mia's and Leo's hourly rates, and what an hour of their time really costs Kōwhai */
export const RATES = { mia: 26, leo: 24.5, employerKiwiSaver: CURRENT_PAYROLL.kiwiSaver.employerMinimum, holidayPay: 0.08 };
export const hourCost = (rate: number) => Math.round(rate * (1 + RATES.employerKiwiSaver + RATES.holidayPay) * 100) / 100;
