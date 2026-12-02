/**
 * Part 10 · Capital structure and payout. Kōwhai's figures come from the year 2 books (through Parts 3, 4 and 7);
 * the leverage model is a labelled example built on the textbook's trade-off theory.
 */
import { COMPANY_TAX_RATE, LOAN, LOAN_YEARS } from "./kowhai";
import { buildUpRate } from "./risk";
import { KOWHAI_VALUE, shareValue } from "./valuation";
import { DIVIDEND as Y2_DIVIDEND } from "@/data/books/year2";

const r2 = (n: number) => Math.round(n * 100) / 100;

/* ───────────── the cost of capital ───────────── */

/** WACC = D/V × cost of debt × (1 − tax) + E/V × cost of equity */
export function wacc(o: { debt: number; equity: number; rd: number; re: number; tax?: number }) {
  const v = o.debt + o.equity;
  const wd = v ? o.debt / v : 0, we = v ? o.equity / v : 1;
  const afterTaxDebt = o.rd * (1 - (o.tax ?? COMPANY_TAX_RATE));
  return { wd, we, afterTaxDebt, debtPart: wd * afterTaxDebt, equityPart: we * o.re, wacc: wd * afterTaxDebt + we * o.re };
}

/** Kōwhai at the end of year 2: the loan left, its shares valued as in Part 7 (3× profit plus cash), Part 3's required return */
export const KOWHAI_CAPITAL = {
  debt: LOAN_YEARS[1].closing,
  equity: Math.round(shareValue(KOWHAI_VALUE.byMultiple)),
  rd: LOAN.rate,
  re: buildUpRate(),
  tax: COMPANY_TAX_RATE,
};
export const KOWHAI_WACC = wacc(KOWHAI_CAPITAL);

/* ───────────── does borrowing change value? ───────────── */

/** Modigliani–Miller without tax: the cost of equity rises with borrowing, so the overall cost stays the same */
export const leveredCostOfEquity = (ru: number, rd: number, debtToEquity: number) => ru + (ru - rd) * debtToEquity;

/**
 * An example company (assumed): worth $10 million with no debt. Borrowing adds the tax saved on interest (tax advantage × debt,
 * for debt kept up for good) and takes off the expected costs of financial distress, which grow once debt passes a quarter of value.
 * Solving V = unlevered + advantage × L × V − distress(L) × unlevered for V.
 */
export const LEVERAGE = { unlevered: 10_000_000, distressFrom: 0.25, distressScale: 0.6 };
export const distressCost = (l: number, m = LEVERAGE) => m.distressScale * Math.max(0, l - m.distressFrom) ** 2;
export function firmValue(l: number, advantage: number, m = LEVERAGE) {
  return (m.unlevered * (1 - distressCost(l, m))) / (1 - advantage * l);
}
/** the debt share (0–90%, in 1% steps) that gives the highest value */
export function bestLeverage(advantage: number, m = LEVERAGE) {
  let best = { l: 0, v: firmValue(0, advantage, m) };
  for (let i = 1; i <= 90; i++) {
    const v = firmValue(i / 100, advantage, m);
    if (v > best.v + 0.5) best = { l: i / 100, v };
  }
  return best;
}

/**
 * $1,000 of a company's profit reaching an NZ investor, paid as interest (to a lender) or as a fully imputed dividend (to a shareholder),
 * each taxed at the investor's own rate. With full imputation the company's 28% is only a prepayment, so both routes leave the same.
 */
export function interestOrDividend(profit: number, personalRate: number, companyRate = COMPANY_TAX_RATE) {
  const interestKept = r2(profit * (1 - personalRate));
  const companyTax = r2(profit * companyRate);
  const cashDividend = r2(profit - companyTax);
  const credit = companyTax;
  const extraTax = r2(profit * personalRate - credit);
  return { interestKept, companyTax, cashDividend, credit, extraTax, dividendKept: r2(cashDividend - extraTax) };
}
/** under a classical system (no imputation), the dividend is taxed again in full */
export const classicalDividendKept = (profit: number, personalRate: number, companyRate = COMPANY_TAX_RATE) => r2(profit * (1 - companyRate) * (1 - personalRate));

/* ───────────── Kōwhai's dividend ───────────── */

/** the most imputation credit a dividend can carry: cash × 28/72 (Income Tax Act s OA 18) */
export const maxImputation = (cash: number, rate = COMPANY_TAX_RATE) => r2((cash * rate) / (1 - rate));
export const KOWHAI_DIVIDEND = {
  date: Y2_DIVIDEND.date,
  cash: Y2_DIVIDEND.cash,
  credit: Y2_DIVIDEND.ic,
  icaBefore: Y2_DIVIDEND.icaBefore,
  assets: Y2_DIVIDEND.solvency.assets,
  liabilities: Y2_DIVIDEND.solvency.liabilities,
  bank: Y2_DIVIDEND.solvency.bank,
  current: Y2_DIVIDEND.solvency.current,
};
