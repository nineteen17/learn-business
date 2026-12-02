/**
 * Part 4 · Borrowing: example offers to compare, and the tests a bank applies, with Kōwhai's year 1 figures from the books.
 * Offers are examples (assumed), not today's market, and are labelled so on the pages.
 */
import { BEFORE_CLOSING } from "@/data/books";
import { balances } from "@/lib/engine/ledger";
import { balanceSheet, profitAndLoss } from "@/lib/engine/statements";
import { annuityPayment, irr } from "@/lib/finance/tvm";
import { COMPANY_TAX_RATE, LOAN } from "./kowhai";

export const BORROW = 20_000;

export interface Offer {
  key: string;
  name: string;
  how: string;
  /** monthly cash flows from the borrower's side: + received, − paid */
  flows: (months?: number) => number[];
  note: string;
}

const interestOnly = (rate: number, fee: number) => () => {
  const i = (BORROW * rate) / 12;
  return [BORROW - fee, ...Array(11).fill(-i), -(BORROW + i)];
};

export const OFFERS: Offer[] = [
  { key: "term", name: "Bank term loan", how: "9% a year, $300 fee, 12 equal monthly payments",
    flows: () => [BORROW - 300, ...Array(12).fill(-annuityPayment(BORROW, 0.09 / 12, 12))],
    note: "Cheapest, but needs security and a bank's approval, which takes time." },
  { key: "overdraft", name: "Overdraft", how: "12.5% a year on what's drawn, $150 yearly fee",
    flows: interestOnly(0.125, 150),
    note: "Flexible: interest only on what's used. Here it's fully drawn all year. The bank can cut the limit at short notice." },
  { key: "equipment", name: "Equipment finance", how: "11.5% a year, $395 document fee, 12 monthly payments",
    flows: () => [BORROW - 395, ...Array(12).fill(-annuityPayment(BORROW, 0.115 / 12, 12))],
    note: "Secured on the equipment itself, so easier to get. Usually over 3–5 years; 12 months here so all the offers compare like with like." },
  { key: "invoice", name: "Invoice finance", how: "1.75% of the amount advanced, every month",
    flows: () => [BORROW, ...Array(11).fill(-BORROW * 0.0175), -(BORROW * 1.0175)],
    note: "Cash now against invoices customers haven't paid. Only works for a business that invoices: Kōwhai's catering, not its counter sales." },
  { key: "card", name: "Credit card", how: "20.95% a year, interest charged monthly",
    flows: interestOnly(0.2095, 0),
    note: "Easy, and free if cleared within the interest-free days. Expensive as a loan." },
  { key: "mca", name: "Merchant cash advance", how: "Pay back $1.18 for each $1, taken from card sales",
    flows: (months = 9) => [BORROW, ...Array(months).fill(-(BORROW * 1.18) / months)],
    note: "Quick and unsecured, repaid as a share of each day's card takings. A fixed fee: the faster sales repay it, the higher the yearly cost." },
];

/** the effective yearly cost of an offer, from its actual monthly cash flows */
export function offerCost(o: Offer, months?: number) {
  const f = o.flows(months);
  const monthly = irr(f);
  return { effective: Math.pow(1 + monthly, 12) - 1, dollars: -f.reduce((s, x) => s + x, 0), months: f.length - 1 };
}

/* ───────────── what the bank tests: Kōwhai's year 1, from the books ───────────── */

const b = balances(BEFORE_CLOSING);
const pl = profitAndLoss(b), bs = balanceSheet(b);
const interest = pl.expenseGroups.flatMap((g) => g.lines).find((l) => l.label === "Interest expense")!.amount;

export const Y1 = {
  profitBeforeTax: pl.profitBeforeTax,
  profitAfterTax: pl.profitAfterTax,
  interest,
  /** profit before interest and tax */
  ebit: Math.round((pl.profitBeforeTax + interest) * 100) / 100,
  debt: Math.round(-b["250"] * 100) / 100,
  equity: bs.equityTotal,
  cash: bs.currentAssets.find((l) => l.label.startsWith("Bank"))!.amount,
};
export const interestCover = (ebit: number, interest: number) => ebit / interest;
export const debtToEquity = (debt: number, equity: number) => debt / equity;

/** example covenants a bank might set (assumed): interest cover at least 3×, debt no more than equity */
export const COVENANTS = { minCover: 3, maxDebtToEquity: 1 };

/** Kōwhai after borrowing more (interest only in the first year), with profit before interest and tax down by `drop` */
export function afterBorrowing(extra: number, rate: number, drop = 0) {
  const ebit = Y1.ebit * (1 - drop);
  const int = Y1.interest + extra * rate;
  const debt = Y1.debt + extra;
  const cover = interestCover(ebit, int), gearing = debtToEquity(debt, Y1.equity);
  /** how far profit could fall before interest cover breaks the covenant */
  const headroom = 1 - (COVENANTS.minCover * int) / Y1.ebit;
  return { ebit, interest: int, debt, cover, gearing, headroom, coverOk: cover >= COVENANTS.minCover, gearingOk: gearing <= COVENANTS.maxDebtToEquity };
}

/** interest is deductible for a company, so the cost after tax is the rate × (1 − 28%) */
export const afterTaxRate = (rate: number, tax = COMPANY_TAX_RATE) => rate * (1 - tax);
export const LOAN_AFTER_TAX = afterTaxRate(LOAN.rate);
