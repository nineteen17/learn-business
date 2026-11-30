/**
 * The maths behind Part 3 (firms, costs and production), with tables instead of calculus:
 * "marginal" is always "what the next step adds".
 */
import type { Demand } from "./market";

const r2 = (n: number) => Math.round(n * 100) / 100;

/* ───────────── production: baristas on one espresso machine ───────────── */

/** coffees an hour with 0–6 baristas sharing one machine and one bench (a model, not Kōwhai's books) */
export const BARISTA_OUTPUT = [0, 40, 90, 120, 135, 140, 138];

/** what each extra barista adds: rises (they split the work), then falls (they queue for the machine) */
export function marginalProducts(output = BARISTA_OUTPUT) {
  return output.slice(1).map((o, i) => o - output[i]);
}

/** the barista from which each extra one adds less than the one before: diminishing returns set in */
export function diminishingFrom(output = BARISTA_OUTPUT) {
  const mp = marginalProducts(output);
  return mp.findIndex((m, i) => i > 0 && m < mp[i - 1]) + 1;
}

/* ───────────── costs ───────────── */

/**
 * total cost of q coffees a day = fixed + v·q + k·q²
 * - fixed: paid whatever the output (rent, insurance, depreciation)
 * - v: ingredients per coffee (beans, milk, cup)
 * - k: extra staff time, rising faster as the café gets busier (diminishing returns again)
 */
export interface CostModel { fixed: number; v: number; k: number }

export const totalCost = (m: CostModel, q: number) => m.fixed + m.v * q + m.k * q * q;

export interface CostRow { q: number; fc: number; vc: number; tc: number; afc: number; avc: number; atc: number; mc: number }

/** the cost table, in steps; mc is the cost of the last step, per coffee */
export function costTable(m: CostModel, step: number, max: number): CostRow[] {
  const rows: CostRow[] = [];
  for (let q = 0; q <= max + 1e-9; q += step) {
    const tc = totalCost(m, q);
    const vc = tc - m.fixed;
    rows.push({
      q, fc: r2(m.fixed), vc: r2(vc), tc: r2(tc),
      afc: q ? r2(m.fixed / q) : NaN, avc: q ? r2(vc / q) : NaN, atc: q ? r2(tc / q) : NaN,
      mc: q ? r2((tc - totalCost(m, q - step)) / step) : NaN,
    });
  }
  return rows;
}

/* ───────────── revenue and profit ───────────── */

export interface ProfitRow { q: number; p: number; tr: number; mr: number; tc: number; mc: number; profit: number }

/** revenue, cost and profit at each output, when the price that sells q comes off the demand curve */
export function profitTable(m: CostModel, D: Demand, step: number, max: number): ProfitRow[] {
  const rows: ProfitRow[] = [];
  for (let q = 0; q <= max + 1e-9; q += step) {
    const p = Math.max(0, D.a - D.b * q);
    const tr = p * q;
    const prevTr = q ? Math.max(0, D.a - D.b * (q - step)) * (q - step) : 0;
    const tc = totalCost(m, q);
    rows.push({ q, p: r2(p), tr: r2(tr), mr: q ? r2((tr - prevTr) / step) : NaN, tc: r2(tc), mc: q ? r2((tc - totalCost(m, q - step)) / step) : NaN, profit: r2(tr - tc) });
  }
  return rows;
}

/**
 * The rule: keep producing while the next step adds more to revenue than to cost (MR ≥ MC).
 * Stop at the last step where that's true. It lands on the highest profit in the table.
 */
export function bestByRule(rows: ProfitRow[]) {
  let best = rows[0];
  for (const row of rows.slice(1)) {
    if (row.mr >= row.mc) best = row;
    else break;
  }
  return best;
}

export const bestByProfit = (rows: ProfitRow[]) => rows.reduce((b, row) => (row.profit > b.profit ? row : b));

/* ───────────── accounting vs economic profit ───────────── */

export interface OpportunityCost { label: string; amount: number }

/** economic profit: accounting profit less the opportunity costs the books never record */
export function economicProfit(accountingProfit: number, costs: OpportunityCost[]) {
  return r2(accountingProfit - costs.reduce((s, c) => s + c.amount, 0));
}
