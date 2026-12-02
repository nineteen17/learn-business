/**
 * Part 3 · Risk and return: the long-run returns, diversification, and the return Kōwhai's owners should want.
 * Returns come from data/finance/returns.ts (Damodaran's US series); the rest is the textbook formulas plus assumptions, labelled.
 */
import { BONDS, CASH, FIRST_YEAR, LAST_YEAR, SHARES } from "./returns";
import { TERM_DEPOSIT } from "./kowhai";

export interface Stats { mean: number; sd: number; geometric: number; worst: number; worstYear: number; best: number; bestYear: number; negative: number; years: number }

/** average, spread (sample standard deviation), compound average, worst and best year: all as fractions */
export function stats(pcts: readonly number[], from = FIRST_YEAR): Stats {
  const xs = pcts.map((x) => x / 100);
  const n = xs.length;
  const mean = xs.reduce((s, x) => s + x, 0) / n;
  const sd = Math.sqrt(xs.reduce((s, x) => s + (x - mean) ** 2, 0) / (n - 1));
  const geometric = Math.pow(xs.reduce((g, x) => g * (1 + x), 1), 1 / n) - 1;
  const worst = Math.min(...xs), best = Math.max(...xs);
  return { mean, sd, geometric, worst, worstYear: from + xs.indexOf(worst), best, bestYear: from + xs.indexOf(best), negative: xs.filter((x) => x < 0).length, years: n };
}

export const SERIES = {
  shares: { label: "Shares", note: "the S&P 500, with dividends", data: SHARES },
  bonds: { label: "Government bonds", note: "10-year US Treasury bonds", data: BONDS },
  cash: { label: "Cash", note: "3-month Treasury bills", data: CASH },
} as const;
export type SeriesKey = keyof typeof SERIES;

/** the slice of a series from one year to another, inclusive */
export const slice = (k: SeriesKey, from: number, to: number) => SERIES[k].data.slice(from - FIRST_YEAR, to - FIRST_YEAR + 1);

/** what $1 grows to, year by year (index 0 = the start) */
export function growth(pcts: readonly number[]) {
  const out = [1];
  for (const x of pcts) out.push(out.at(-1)! * (1 + x / 100));
  return out;
}

export const LONG_RUN = { shares: stats(SHARES), bonds: stats(BONDS), cash: stats(CASH), from: FIRST_YEAR, to: LAST_YEAR };
/** the extra return shares have earned over cash: average and compound */
export const PREMIUM = { arithmetic: LONG_RUN.shares.mean - LONG_RUN.cash.mean, geometric: LONG_RUN.shares.geometric - LONG_RUN.cash.geometric };

/** the longest run of years in which shares, bought at the start, were still worth less than they cost (before inflation) */
export function longestUnderwater(pcts: readonly number[] = SHARES, from = FIRST_YEAR) {
  const g = growth(pcts);
  let best = { start: from, years: 0 };
  for (let i = 0; i < g.length; i++) {
    let j = i + 1;
    while (j < g.length && g[j] < g[i]) j++;
    if (j - i - 1 > best.years) best = { start: from + i, years: j - i - 1 };
  }
  return best;
}

/**
 * Risk of an equally weighted portfolio of n holdings, each with risk `sd` and the same correlation `rho` with every other:
 * variance = sd² ÷ n + (1 − 1/n) × rho × sd². As n grows, it falls towards the floor √rho × sd, the risk diversification can't remove.
 */
export const portfolioSd = (sd: number, rho: number, n: number) => Math.sqrt((sd * sd) / n + (1 - 1 / n) * rho * sd * sd);
export const diversificationFloor = (sd: number, rho: number) => Math.sqrt(rho) * sd;

/** an example single share and typical correlation (assumed, labelled on the page) */
export const ONE_SHARE = { sd: 0.4, rho: 0.25, crashRho: 0.6 };

/**
 * What return should Ben and Aroha want from Kōwhai? A build-up, as small-business valuers do it:
 * a safe rate (the term deposit), plus the long-run premium of shares over cash, plus an extra for a single small business that's hard to sell (assumed).
 */
export const BUILD_UP = {
  safe: TERM_DEPOSIT.rate,
  sharePremium: PREMIUM.geometric,
  smallPremium: 0.02,
};
export const buildUpRate = (b = BUILD_UP) => b.safe + b.sharePremium + b.smallPremium;
