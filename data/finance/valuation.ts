/**
 * Part 7 · Valuing, buying and selling a small business. Kōwhai at the end of year 2 (31 March 2028), from its books (tested);
 * the market pay for Aroha's role, the resale values, the multiple, the buyer's required return and the lease renewal are assumed and labelled.
 */
import * as Y2 from "@/data/books/year2";
import { BASE } from "@/data/books/payYourself";
import { balances } from "@/lib/engine/ledger";
import { balanceSheet, profitAndLoss } from "@/lib/engine/statements";
import { COMPANY_TAX_RATE } from "./kowhai";
import { PREMISES } from "./funding";

const r2 = (n: number) => Math.round(n * 100) / 100;
const T = COMPANY_TAX_RATE;

const b = balances([Y2.OPENING_ENTRY, ...Y2.BEFORE_CLOSING]);
const pl = profitAndLoss(b), bs = balanceSheet(b);
const expense = (label: string) => pl.expenseGroups.flatMap((g) => g.lines).find((l) => l.label === label)?.amount ?? 0;
const ca = (label: string) => bs.currentAssets.find((l) => l.label.startsWith(label))?.amount ?? 0;

/* ───────────── normalising year 2's profit ───────────── */

export const MARKET_PAY = {
  /** what it would cost to hire a full-time café manager to do Aroha's job (assumed) */
  aroha: 68_000,
  /** Ben's hours priced at Leo's wage and a bookkeeper's rate (the Accounting course's "pay yourself" page) */
  ben: BASE.benWorth,
  /** an employee would also get employer KiwiSaver */
  kiwiSaver: Y2.YEAR2.rates.kiwiSaver.employerMinimum,
};

export function normalise(o: { aroha?: number; ben?: number } = {}) {
  const pbt = pl.profitBeforeTax;
  const interest = expense("Interest expense");
  const oneOff = pl.otherIncomeTotal; // the gain on selling the old till: not part of running the café
  const ownersPaid = expense("Shareholder salaries");
  const market = ((o.aroha ?? MARKET_PAY.aroha) + (o.ben ?? MARKET_PAY.ben)) * (1 + MARKET_PAY.kiwiSaver);
  const ebit = pbt + interest - oneOff + ownersPaid - market;
  return { pbt, interest, oneOff, ownersPaid, market, ebit, afterTax: ebit * (1 - T), depreciation: expense("Depreciation") };
}
export const NORMAL = normalise();
/** what the profit would have looked like if Ben and Aroha had paid themselves nothing */
export const UNPAID_PROFIT = pl.profitBeforeTax + NORMAL.ownersPaid;

/* ───────────── what Kōwhai owns and owes ───────────── */

/** the café's own assets: equipment, stock, a prepayment and the lease bond. Resale values if sold off one by one are assumed */
export const OPERATING_ASSETS = [
  ...Y2.YEAR2_FACTS.assets.map((a) => ({ id: a.id, name: a.name, book: a.book, tax: a.tax, resale: ({ espresso: 6_000, fitout: 0, furniture: 2_500, pos2: 1_000 } as Record<string, number>)[a.id] ?? 0 })),
  { id: "stock", name: "Stock", book: ca("Inventory"), tax: ca("Inventory"), resale: ca("Inventory") },
  { id: "prepaid", name: "Insurance paid in advance", book: ca("Prepaid insurance"), tax: ca("Prepaid insurance"), resale: ca("Prepaid insurance") },
  { id: "bond", name: "Lease bond (repaid by the landlord)", book: 6_000, tax: 6_000, resale: 6_000 },
];
export const ASSETS_BOOK = r2(OPERATING_ASSETS.reduce((s, a) => s + a.book, 0));
export const ASSETS_RESALE = r2(OPERATING_ASSETS.reduce((s, a) => s + a.resale, 0));
/** cash less everything Kōwhai owes, including the loan: what a buyer of the shares also gets */
export const NET_CASH = r2(ca("Bank") + ca("Cash on hand") + ca("EFTPOS clearing") - bs.totalLiabilities);
export const BOOK_EQUITY = bs.equityTotal;

/* ───────────── three ways to value the café ───────────── */

/** years left on the premises lease at the end of year 2 */
export const LEASE_LEFT = PREMISES.years - 2;
export const VALUATION = {
  /** a multiple of normalised profit before interest and tax for a small café (assumed) */
  multiple: 3,
  /** a buyer's required return: Part 3's build-up plus more for one site, one lease and the owner's own work (assumed) */
  rate: 0.18,
  /** a right to renew the lease for another 6 years (assumed) */
  renewal: 6,
  growth: 0,
};

export interface ValueInputs { aroha?: number; multiple?: number; rate?: number; renewal?: number; growth?: number }

export function value(o: ValueInputs = {}) {
  const v = { ...VALUATION, ...o };
  const n = normalise({ aroha: o.aroha });
  const assets = ASSETS_RESALE;
  const byMultiple = Math.max(0, n.ebit * v.multiple);
  // DCF: the after-tax normalised profit (equipment replaced as it wears out, so spending ≈ depreciation) for the years the lease runs,
  // growing at g, then the bond and equipment back at the end
  const years = LEASE_LEFT + v.renewal;
  let dcf = 0;
  for (let y = 1; y <= years; y++) dcf += (n.afterTax * Math.pow(1 + v.growth, y - 1)) / Math.pow(1 + v.rate, y);
  dcf += assets / Math.pow(1 + v.rate, years);
  dcf = Math.max(dcf, assets);
  const implied = byMultiple > 0 ? n.afterTax / byMultiple : 0;
  return {
    n, years, assets, byMultiple, dcf,
    /** what a buyer earns a year, after tax, on the multiple price */
    impliedReturn: implied,
    goodwill: { multiple: Math.max(0, byMultiple - assets), dcf: Math.max(0, dcf - assets) },
  };
}
export const KOWHAI_VALUE = value();
/** the price of the shares: the café's value plus the cash it holds after paying everything it owes */
export const shareValue = (cafe: number) => cafe + NET_CASH;

/* ───────────── selling: tax on an asset sale ───────────── */

/** price for the café (not the shares) split across asset classes, as the purchase price allocation rules need */
export function assetSale(price: number) {
  const equipment = OPERATING_ASSETS.filter((a) => !["stock", "prepaid", "bond"].includes(a.id));
  // equipment allocated at book value (a common, defensible split); stock at cost; the rest is goodwill
  const equipmentPrice = equipment.reduce((s, a) => s + a.book, 0);
  const stock = OPERATING_ASSETS.find((a) => a.id === "stock")!.book;
  const goodwill = Math.max(0, price - equipmentPrice - stock);
  // depreciation recovery: sold above tax value, up to the depreciation (and Investment Boost) claimed
  const recovered = equipment.reduce((s, a) => s + Math.max(0, a.book - a.tax), 0);
  return { equipmentPrice, stock, goodwill, recovered, taxOnRecovery: recovered * T, equipmentTaxValue: equipment.reduce((s, a) => s + a.tax, 0) };
}
