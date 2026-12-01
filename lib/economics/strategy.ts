/**
 * The model maths for Parts 4–5: a lemons market (hidden quality), monopoly vs competition,
 * price discrimination, and a two-café pricing game. Pure functions, tested in tests/economics.test.ts.
 */
import type { Demand } from "./market";

const r2 = (n: number) => Math.round(n * 100) / 100;

/* ───────────── a lemons market ───────────── */

/**
 * Second-hand items whose quality only the seller knows. Each seller values theirs at somewhere
 * between lo and hi (spread evenly). Buyers would pay `premium` × the seller's value if they could see it,
 * but they can't, so they offer premium × the average value of the items still on sale.
 * Only sellers whose item is worth less than the offer sell. Each round the good ones leave.
 */
export interface LemonsRound { round: number; price: number; onSale: number; avgValue: number }

export function lemonsRounds(lo: number, hi: number, premium: number, rounds = 8): LemonsRound[] {
  const out: LemonsRound[] = [];
  let top = hi; // the best item still on sale
  for (let i = 0; i < rounds; i++) {
    const avgValue = (lo + top) / 2;
    const price = premium * avgValue;
    out.push({ round: i + 1, price: r2(price), onSale: r2((top - lo) / (hi - lo)), avgValue: r2(avgValue) });
    top = Math.min(hi, Math.max(lo, price));
  }
  return out;
}

/**
 * Where the price settles: the p with p = premium × (lo + p) / 2, i.e. premium × lo / (2 − premium).
 * If that's above the first offer, the best items never leave and the first offer stands.
 */
export function lemonsSettle(lo: number, hi: number, premium: number) {
  const first = premium * (lo + hi) / 2;
  return r2(premium >= 2 ? first : Math.min(first, (premium * lo) / (2 - premium)));
}

/* ───────────── monopoly vs competition (straight-line demand, constant marginal cost) ───────────── */

export interface Outcome { q: number; p: number; cs: number; profit: number; deadweight: number }

/** many sellers: price is pushed down to marginal cost */
export function competitive(d: Demand, mc: number): Outcome {
  const q = Math.max(0, (d.a - mc) / d.b);
  return { q: r2(q), p: mc, cs: r2((d.a - mc) * q / 2), profit: 0, deadweight: 0 };
}

/** one seller: MR = a − 2bQ, set equal to MC */
export function monopoly(d: Demand, mc: number): Outcome {
  const q = Math.max(0, (d.a - mc) / (2 * d.b));
  const p = d.a - d.b * q;
  const qc = (d.a - mc) / d.b;
  return { q: r2(q), p: r2(p), cs: r2((d.a - p) * q / 2), profit: r2((p - mc) * q), deadweight: r2((p - mc) * (qc - q) / 2) };
}

/** the price that maximises profit from one group, given its demand and the marginal cost */
export const groupPrice = (d: Demand, mc: number) => monopoly(d, mc);

/* ───────────── a pricing game between two cafés ───────────── */

export type Move = "full" | "discount";
/** profit a day for (my move, their move) */
export type Payoffs = Record<Move, Record<Move, number>>;

/** the café game: both full price 500 each; undercut a full-price rival and win 650 (they get 300); both discount 350 each */
export const CAFE_GAME: Payoffs = {
  full: { full: 500, discount: 300 },
  discount: { full: 650, discount: 350 },
};

export const bestResponse = (g: Payoffs, theirs: Move): Move => (g.discount[theirs] > g.full[theirs] ? "discount" : "full");

/** a move that's best whatever the other does, if there is one */
export function dominant(g: Payoffs): Move | null {
  const a = bestResponse(g, "full"), b = bestResponse(g, "discount");
  return a === b ? a : null;
}

/** the Nash equilibria of a symmetric 2×2 game: pairs where each move is a best response to the other */
export function nash(g: Payoffs): [Move, Move][] {
  const moves: Move[] = ["full", "discount"];
  return moves.flatMap((m) => moves.filter((t) => bestResponse(g, t) === m && bestResponse(g, m) === t).map((t) => [m, t] as [Move, Move]));
}

/** is it a prisoner's dilemma: a dominant move that leaves both worse off than the other pair? */
export function isDilemma(g: Payoffs) {
  return dominant(g) === "discount" && g.full.full > g.discount.discount;
}

export type Strategy = "always-full" | "always-discount" | "tit-for-tat" | "grim";
export const STRATEGIES: Record<Strategy, { name: string; how: string }> = {
  "always-full": { name: "Always full price", how: "Never discounts, whatever you do." },
  "always-discount": { name: "Always discount", how: "Discounts every week." },
  "tit-for-tat": { name: "Tit for tat", how: "Starts at full price, then copies what you did last week." },
  grim: { name: "Grim trigger", how: "Full price until you discount once; then discounts for ever." },
};

/** the rival's move this round, given what you did in earlier rounds */
export function rivalMove(s: Strategy, mine: Move[]): Move {
  switch (s) {
    case "always-full": return "full";
    case "always-discount": return "discount";
    case "tit-for-tat": return mine.length ? mine[mine.length - 1] : "full";
    case "grim": return mine.includes("discount") ? "discount" : "full";
  }
}

/** play your moves against a strategy: each round's pair and the running totals */
export function playRounds(g: Payoffs, s: Strategy, mine: Move[]) {
  let me = 0, them = 0;
  const rounds = mine.map((m, i) => {
    const t = rivalMove(s, mine.slice(0, i));
    me += g[m][t];
    them += g[t][m];
    return { mine: m, theirs: t, me: g[m][t], them: g[t][m] };
  });
  return { rounds, me, them };
}
