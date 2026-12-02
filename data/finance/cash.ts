/**
 * Part 5 · Cash and working capital. Kōwhai's year 2 figures come from the books (data/books/year2.ts, cashForecast.ts) and are tested;
 * the second site's first-year cash and the catering comparison are assumed and labelled.
 */
import * as Y2 from "@/data/books/year2";
import { SUMMARY } from "@/data/books/cashForecast";
import { balances } from "@/lib/engine/ledger";
import { balanceSheet, cashFlowDirect, cashFlowIndirect, profitAndLoss } from "@/lib/engine/statements";
import { COMPANY_TAX_RATE, LOAN, SITE, TERM_DEPOSIT } from "./kowhai";
import { afterTaxRate } from "./borrowing";

const r2 = (n: number) => Math.round(n * 100) / 100;
const GST = 0.15;

/* ───────────── year 2: profit against cash ───────────── */

const ind = cashFlowIndirect(Y2.BEFORE_CLOSING);
const dir = cashFlowDirect(Y2.BEFORE_CLOSING);
const section = (s: "operating" | "investing" | "financing") => dir.sections.find((x) => x.section === s)!;
const line = (s: "operating" | "investing" | "financing", key: string) => section(s).lines.find((l) => l.key === key)?.amount ?? 0;

export const PROFIT_VS_CASH = {
  profit: ind.profit,
  salaries: ind.nonCashItems.find((l) => l.label === "Shareholder salaries")!.amount,
  depreciation: ind.nonCashItems.find((l) => l.label === "Depreciation")!.amount,
  otherNonCash: r2(ind.nonCashItems.filter((l) => l.label !== "Shareholder salaries" && l.label !== "Depreciation").reduce((s, l) => s + l.amount, 0)),
  workingCapital: r2(ind.workingCapital.reduce((s, l) => s + l.amount, 0)),
  taxOwedUp: ind.workingCapital.find((l) => l.label.endsWith("Income tax payable"))?.amount ?? 0,
  operating: section("operating").total,
  investing: section("investing").total,
  loanRepaid: -line("financing", "borrowings"),
  drawings: -line("financing", "shareholders"),
  dividends: -line("financing", "dividends"),
  cashChange: dir.net,
  opening: SUMMARY.opening,
  closing: SUMMARY.actualClosing,
};

/* ───────────── year 2's balance sheet and the cash conversion cycle ───────────── */

const b2 = balances([Y2.OPENING_ENTRY, ...Y2.BEFORE_CLOSING]);
const pl2 = profitAndLoss(b2), bs2 = balanceSheet(b2);
const ca = (label: string) => bs2.currentAssets.find((l) => l.label.startsWith(label))?.amount ?? 0;
const cl = (label: string) => bs2.currentLiabilities.find((l) => l.label.startsWith(label))?.amount ?? 0;

export const Y2_POSITION = {
  revenue: pl2.revenueTotal,
  cogs: pl2.cogs,
  purchases: pl2.purchasesTotal,
  profitBeforeTax: pl2.profitBeforeTax,
  profitAfterTax: pl2.profitAfterTax,
  stock: ca("Inventory"),
  /** card takings the bank hasn't paid out yet: Kōwhai's only "debtors" at year end */
  cardsOwed: ca("EFTPOS clearing"),
  creditors: cl("Accounts payable"),
  cash: r2(ca("Bank") + ca("Cash on hand") + ca("EFTPOS clearing")),
  currentLiabilities: bs2.currentLiabilitiesTotal,
  ownersOwed: r2(cl("Shareholder current account – Aroha") + cl("Shareholder current account – Ben")),
  taxOwed: cl("Income tax payable"),
  gstOwed: cl("GST"),
  equity: bs2.equityTotal,
};

/** days: stock against cost of sales; card takings and creditors against sales and purchases including GST (as the balances are) */
export const CCC = (() => {
  const p = Y2_POSITION;
  const stockDays = (p.stock / p.cogs) * 365;
  const debtorDays = (p.cardsOwed / (p.revenue * (1 + GST))) * 365;
  const creditorDays = (p.creditors / (p.purchases * (1 + GST))) * 365;
  return { stockDays, debtorDays, creditorDays, cycle: stockDays + debtorDays - creditorDays };
})();

/** a catering business for comparison (assumed): invoices on 30 days, carries more stock, pays suppliers on 20th of the month */
export const CATERING_CCC = { stockDays: 12, debtorDays: 35, creditorDays: 25, sales: 200_000, costRatio: 0.7 };
export const cycleOf = (c: { stockDays: number; debtorDays: number; creditorDays: number }) => c.stockDays + c.debtorDays - c.creditorDays;
/** cash tied up: roughly a day's costs × the cycle */
export const cashTiedUp = (salesPerYear: number, costRatio: number, cycleDays: number) => ((salesPerYear * costRatio) / 365) * cycleDays;

/* ───────────── trade credit ───────────── */

/** a discount of d% for paying within `early` days instead of `net` days, as a yearly rate */
export function discountRate(d: number, early: number, net: number) {
  const perPeriod = d / (1 - d);
  const periods = 365 / (net - early);
  return { simple: perPeriod * periods, effective: Math.pow(1 + perPeriod, periods) - 1 };
}

/* ───────────── growth eats cash: the second site's first year ───────────── */

export const RUNWAY = {
  /** a month's sales once the site is fully running: year 3's forecast ÷ 12 */
  fullMonth: SITE.sales[2] / 12,
  ratio: SITE.ratio,
  fixedMonth: SITE.fixedCash / 12,
  /** paid before the doors open: stock, a float, wages for training, marketing (assumed) */
  opening: 14_000,
  /** first month's sales as a share of a full month (assumed) */
  startShare: 0.45,
};

/** month-by-month cash for the second site's first 12 months: sales ramp up over `rampMonths` */
export function runway(o: { start: number; rampMonths: number; startShare?: number }) {
  const s0 = o.startShare ?? RUNWAY.startShare;
  const months = Array.from({ length: 12 }, (_, i) => {
    const share = o.rampMonths <= 1 ? 1 : Math.min(1, s0 + ((1 - s0) * i) / (o.rampMonths - 1));
    const sales = RUNWAY.fullMonth * share;
    const net = sales * RUNWAY.ratio - RUNWAY.fixedMonth;
    return { month: i + 1, sales, net };
  });
  let bal = o.start - RUNWAY.opening;
  const balances = [bal];
  for (const m of months) { bal += m.net; balances.push(bal); }
  const lowest = Math.min(...balances);
  return { months, balances, lowest, lowestMonth: balances.indexOf(lowest), yearSales: months.reduce((s, m) => s + m.sales, 0), firstPositive: months.find((m) => m.net > 0)?.month ?? null };
}
export const breakEvenMonth = RUNWAY.fixedMonth / RUNWAY.ratio;

/* ───────────── tax and GST as cash calls in year 2 ───────────── */

export const TAX_CALLS = [
  ...SUMMARY.gstDue.map((g) => ({ date: g.due, what: `GST for ${g.label}`, amount: g.amount, kind: "gst" as const })),
  ...Y2.PROVISIONAL.instalments.map((p, i) => ({ date: p.date, what: `Provisional tax, instalment ${i + 1} of 3`, amount: p.amount, kind: "tax" as const })),
  { date: SUMMARY.terminalTax.due, what: "Terminal tax: the rest of year 1's income tax", amount: SUMMARY.terminalTax.amount, kind: "tax" as const },
].sort((a, z) => a.date.localeCompare(z.date));

/* ───────────── surplus cash: three uses for $30,000 for a year ───────────── */

export const SURPLUS = 30_000;
/** a possible break fee for repaying the fixed loan early (assumed) */
export const BREAK_FEE = 600;
export const SURPLUS_OPTIONS = (() => {
  const td = SURPLUS * TERM_DEPOSIT.rate * (1 - COMPANY_TAX_RATE);
  const repay = SURPLUS * afterTaxRate(LOAN.rate) - BREAK_FEE * (1 - COMPANY_TAX_RATE);
  return { termDeposit: td, repay, tdRate: TERM_DEPOSIT.rate * (1 - COMPANY_TAX_RATE), repayRate: afterTaxRate(LOAN.rate) };
})();
