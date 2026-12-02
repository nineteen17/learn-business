/**
 * Kōwhai's figures for the Business finance course. From the books (tested in tests/finance.test.ts): the Harbour Bank loan and its
 * schedule, the term deposit, the company tax rate. Assumed and labelled: the second site's yearly cash flows (built from Management's
 * growth option), the owners' required return, the borrowing offers and the other example projects.
 */
import { LOAN } from "@/data/business";
import { LOAN_SCHEDULE } from "@/data/books/april";
import { COMPANY_TAX_RATE } from "@/lib/nz/rates";
import { GROWTH } from "@/data/management/strategy";

export { LOAN, LOAN_SCHEDULE, COMPANY_TAX_RATE };

/** the loan year by year (Kōwhai's years run April to March, so loan year 1 is the books' year 1) */
export const LOAN_YEARS = Array.from({ length: LOAN.months / 12 }, (_, y) => {
  const rows = LOAN_SCHEDULE.rows.slice(y * 12, y * 12 + 12);
  const sum = (k: "interest" | "principal" | "payment") => Math.round(rows.reduce((s, r) => s + r[k], 0) * 100) / 100;
  return { year: y + 1, interest: sum("interest"), principal: sum("principal"), payment: sum("payment"), closing: rows.at(-1)!.closing };
});
export const LOAN_TOTAL_INTEREST = Math.round(LOAN_SCHEDULE.rows.reduce((s, r) => s + r.interest, 0) * 100) / 100;

/** the term deposit in year 1 (data/books/year.ts): simple interest for 150 days */
export const TERM_DEPOSIT = { amount: 20_000, rate: 0.045, days: 150 };
export const TERM_DEPOSIT_INTEREST = Math.round(TERM_DEPOSIT.amount * TERM_DEPOSIT.rate * (TERM_DEPOSIT.days / 365) * 100) / 100;

/* ───────────── the second site (assumed, from Management's growth option) ───────────── */

const SECOND = GROWTH.find((g) => g.key === "second")!;

/**
 * The second site over a 10-year lease. Management's figures: the fit-out and equipment up front ($150,000), a 68% contribution margin,
 * $160,000 a year of fixed costs including $15,000 of depreciation, and $300,000 of sales once it's established. Added here (assumed):
 * a two-year ramp-up, $6,000 of stock and float tied up while it trades, tax at the company rate, and the fit-out depreciated in equal
 * amounts over the 10 years for tax (an illustration: IRD sets the real rates asset by asset).
 */
export const SITE = {
  invest: SECOND.invest,
  workingCapital: 6_000,
  ratio: SECOND.ratio,
  depreciation: SECOND.invest / 10,
  fixedCash: SECOND.fixed - SECOND.invest / 10,
  sales: [240_000, 280_000, 300_000, 300_000, 300_000, 300_000, 300_000, 300_000, 300_000, 300_000],
  years: 10,
};

export interface SiteInputs { salesScale?: number; ratio?: number; fixedCash?: number; invest?: number; tax?: number }

/** the second site's yearly cash flows after tax: [today, year 1, …, year 10] with every line shown */
export function siteCashFlows(o: SiteInputs = {}) {
  const ratio = o.ratio ?? SITE.ratio, fixedCash = o.fixedCash ?? SITE.fixedCash, invest = o.invest ?? SITE.invest, tax = o.tax ?? COMPANY_TAX_RATE;
  const dep = invest / SITE.years;
  const years = SITE.sales.map((s, i) => {
    const sales = s * (o.salesScale ?? 1);
    const contribution = sales * ratio;
    const beforeTax = contribution - fixedCash - dep;
    // a loss in a year is set against the rest of Kōwhai's profit, so it saves tax (a negative tax bill)
    const taxPaid = beforeTax * tax;
    const wc = i === SITE.years - 1 ? SITE.workingCapital : 0;
    return { year: i + 1, sales, contribution, fixedCash, depreciation: dep, beforeTax, tax: taxPaid, workingCapital: wc, cash: contribution - fixedCash - taxPaid + wc };
  });
  const flows = [-(invest + SITE.workingCapital), ...years.map((y) => y.cash)];
  return { years, flows };
}
export const SITE_FLOWS = siteCashFlows().flows;

/** the return Ben and Aroha want on money they put into a project like this (assumed; Part 3 explains where a figure like this comes from) */
export const OWNERS_RATE = 0.12;

/** more catering (Management's option): $10,000 of equipment over 5 years, after tax */
const CAT = GROWTH.find((g) => g.key === "catering")!;
export const CATERING = (() => {
  const dep = CAT.invest / 5;
  const contribution = CAT.sales.start * CAT.ratio;
  const beforeTax = contribution - CAT.fixed;
  const cash = contribution - (CAT.fixed - dep) - beforeTax * COMPANY_TAX_RATE;
  return { invest: CAT.invest, years: 5, cash, flows: [-CAT.invest, ...Array(5).fill(cash)] as number[] };
})();

/** a pop-up stall at a summer festival: set-up, a year's trading, then restoring the site (an example with two IRRs) */
export const POPUP = { flows: [-16_000, 100_000, -100_000] };

/** two espresso machines for the second site that last different lengths of time (assumed) */
export const MACHINES = [
  { key: "a", name: "Machine A", cost: 16_000, years: 5, running: 2_400 },
  { key: "b", name: "Machine B", cost: 24_000, years: 8, running: 1_900 },
];

/** ways to borrow $10,000 for a year, with the rate as quoted (example rates, not today's market) */
export const BORROWING = [
  { key: "term", name: "Bank term loan", quoted: 0.085, m: 12, fee: 0, flat: false, note: "8.5% a year, charged monthly (like Kōwhai's loan)." },
  { key: "overdraft", name: "Overdraft", quoted: 0.12, m: 12, fee: 150, flat: false, note: "12% a year charged monthly, plus a $150 yearly facility fee." },
  { key: "card", name: "Business credit card", quoted: 0.2095, m: 12, fee: 0, flat: false, note: "20.95% a year charged monthly, if the balance isn't cleared." },
  { key: "flat", name: "Equipment finance, \"6% flat\"", quoted: 0.06, m: 12, fee: 0, flat: true, note: "Interest of 6% on the full $10,000 for the whole year, though the balance falls with each monthly repayment." },
] as const;
