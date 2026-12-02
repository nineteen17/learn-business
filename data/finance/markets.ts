/**
 * Parts 8–9 · Bonds, shares and portfolios. The formulas are the textbook ones (tested); the long-run figures come from
 * Damodaran's US series (data/finance/returns.ts); everything else is an example, labelled on the pages.
 */
import { annuityPV, pv } from "@/lib/finance/tvm";
import { BONDS, SHARES } from "./returns";
import { LONG_RUN, PREMIUM } from "./risk";
import { TERM_DEPOSIT } from "./kowhai";

/* ───────────── bonds ───────────── */

/** a bond's price: the coupons (paid yearly) and the face value at maturity, each discounted at the market yield */
export const bondPrice = (face: number, coupon: number, years: number, yld: number) => annuityPV(face * coupon, yld, years) + pv(face, yld, years);

/** the yield that makes the price equal to a given price (bisection) */
export function yieldToMaturity(price: number, face: number, coupon: number, years: number) {
  let lo = -0.5, hi = 1;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (bondPrice(face, coupon, years, mid) > price) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

/** the example bond: $1,000, 4.5% coupon, 10 years (assumed) */
export const EXAMPLE_BOND = { face: 1_000, coupon: 0.045, years: 10 };

/** three stylised yield curves, yield (%) by years to maturity (examples, not market data) */
export const CURVE_YEARS = [0.25, 1, 2, 3, 5, 7, 10, 20, 30];
export const CURVES = {
  normal: { label: "Normal (upward)", yields: [3.0, 3.3, 3.6, 3.8, 4.1, 4.3, 4.5, 4.8, 4.9] },
  flat: { label: "Flat", yields: [4.2, 4.2, 4.15, 4.15, 4.2, 4.2, 4.2, 4.25, 4.25] },
  inverted: { label: "Inverted (downward)", yields: [5.5, 5.3, 4.9, 4.6, 4.3, 4.2, 4.1, 4.2, 4.3] },
} as const;
export type CurveKey = keyof typeof CURVES;

/* ───────────── shares ───────────── */

/** Gordon growth: the price of a share whose dividend (next year D1) grows at g forever, at required return r */
export const gordon = (d1: number, r: number, g: number) => d1 / (r - g);
/** the example listed company (assumed) */
export const LISTED = { price: 4.2, eps: 0.3, dividend: 0.21, growth: 0.03 };

/* ───────────── portfolios ───────────── */

/** the correlation of two series of yearly returns */
export function correlation(a: readonly number[], b: readonly number[]) {
  const n = Math.min(a.length, b.length);
  const ma = a.slice(0, n).reduce((s, x) => s + x, 0) / n, mb = b.slice(0, n).reduce((s, x) => s + x, 0) / n;
  let sab = 0, saa = 0, sbb = 0;
  for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); saa += (a[i] - ma) ** 2; sbb += (b[i] - mb) ** 2; }
  return sab / Math.sqrt(saa * sbb);
}

/** US shares and government bonds, 1928–2025 (Damodaran): average, standard deviation and their correlation */
export const TWO_ASSETS = {
  shares: { mean: LONG_RUN.shares.mean, sd: LONG_RUN.shares.sd },
  bonds: { mean: LONG_RUN.bonds.mean, sd: LONG_RUN.bonds.sd },
  rho: correlation(SHARES, BONDS),
};

/** a two-asset portfolio with weight w in A: expected return and risk */
export function twoAsset(w: number, a: { mean: number; sd: number }, b: { mean: number; sd: number }, rho: number) {
  const mean = w * a.mean + (1 - w) * b.mean;
  const sd = Math.sqrt(w * w * a.sd * a.sd + (1 - w) ** 2 * b.sd * b.sd + 2 * w * (1 - w) * rho * a.sd * b.sd);
  return { mean, sd };
}
/** the weight in A with the least risk */
export function minRiskWeight(a: { sd: number }, b: { sd: number }, rho: number) {
  const w = (b.sd * b.sd - rho * a.sd * b.sd) / (a.sd * a.sd + b.sd * b.sd - 2 * rho * a.sd * b.sd);
  return Math.max(0, Math.min(1, w));
}

/* ───────────── CAPM ───────────── */

/** the safe rate and the market premium used in the examples: Kōwhai's term deposit and the long-run share premium (Part 3) */
export const CAPM_INPUTS = { safe: TERM_DEPOSIT.rate, premium: PREMIUM.geometric };
export const capm = (beta: number, safe = CAPM_INPUTS.safe, premium = CAPM_INPUTS.premium) => safe + beta * premium;

/* ───────────── fees ───────────── */

/** what an amount grows to over the years at a gross return less a yearly fee */
export const afterFees = (amount: number, years: number, gross: number, fee: number) => amount * Math.pow(1 + gross - fee, years);
export const FEE_EXAMPLE = { amount: 10_000, years: 30, gross: 0.06, active: 0.0125, passive: 0.0025 };
