/**
 * The model maths for Part 6: labour markets (competitive and monopsony, with a minimum wage),
 * externalities (a tax or a cap), and a public goods game. Pure functions, tested in tests/economics.test.ts.
 */

const r2 = (n: number) => Math.round(n * 100) / 100;

/* ───────────── labour demand: the value of what one more worker makes ───────────── */

/**
 * Hire while the next worker adds more than they cost: the value of their marginal product
 * (extra output × what each unit earns after ingredients) against the wage.
 * Returns how many to hire, and each worker's value.
 */
export function hiresAtWage(output: number[], perUnit: number, wage: number) {
  const values = output.slice(1).map((o, i) => r2((o - output[i]) * perUnit));
  let n = 0;
  while (n < values.length && values[n] >= wage) n++;
  return { hires: n, values };
}

/* ───────────── a labour market: wage w for L workers ───────────── */

/** labour demand: w = a − bL (what employers would pay for the L-th worker: the value of their marginal product) */
export interface LabourDemand { a: number; b: number }
/** labour supply: w = c + dL (the wage needed to attract L workers) */
export interface LabourSupply { c: number; d: number }

export interface LabourOutcome {
  /** workers employed */
  employed: number;
  wage: number;
  /** people who want a job at this wage but can't get one */
  unemployed: number;
  /** does the minimum wage change anything? */
  binds: boolean;
}

/** many employers competing for workers: the wage where supply meets demand */
export function labourCompetitive(D: LabourDemand, S: LabourSupply, minimum = 0): LabourOutcome {
  const L = (D.a - S.c) / (D.b + S.d);
  const w = S.c + S.d * L;
  if (minimum <= w) return { employed: r2(L), wage: r2(w), unemployed: 0, binds: false };
  const employed = Math.max(0, (D.a - minimum) / D.b);
  const wanting = (minimum - S.c) / S.d;
  return { employed: r2(employed), wage: minimum, unemployed: r2(wanting - employed), binds: true };
}

/**
 * One employer (or a few) with power over wages: to hire one more worker it must raise the wage for everyone,
 * so the marginal cost of labour is c + 2dL. It hires until that equals the value of the next worker.
 * A minimum wage between the monopsony wage and the competitive wage RAISES employment;
 * above the competitive wage it lowers it.
 */
export function labourMonopsony(D: LabourDemand, S: LabourSupply, minimum = 0): LabourOutcome {
  const Lm = (D.a - S.c) / (D.b + 2 * S.d);
  const wm = S.c + S.d * Lm;
  if (minimum <= wm) return { employed: r2(Lm), wage: r2(wm), unemployed: 0, binds: false };
  const supplied = (minimum - S.c) / S.d;
  const demanded = Math.max(0, (D.a - minimum) / D.b);
  const employed = Math.min(supplied, demanded);
  return { employed: r2(employed), wage: minimum, unemployed: r2(supplied - employed), binds: true };
}

/* ───────────── an externality: a market whose output harms others ───────────── */

/** demand P = a − bQ, the producers' own (private) cost P = c + dQ, and harm to others of `harm` per unit */
export interface Polluter { a: number; b: number; c: number; d: number; harm: number }

export interface PolluterOutcome {
  q: number;
  /** what buyers pay */
  price: number;
  /** the output that's best for everyone, counting the harm */
  best: number;
  /** total gain lost compared with the best output */
  deadweight: number;
  /** tax (or permit) revenue */
  revenue: number;
}

/** the outcome with a tax of t per unit (0 = no tax): producers treat the tax as a cost */
export function withPigouTax(m: Polluter, t: number): PolluterOutcome {
  const q = Math.max(0, (m.a - m.c - t) / (m.b + m.d));
  const best = Math.max(0, (m.a - m.c - m.harm) / (m.b + m.d));
  // between q and best, each unit's value to buyers differs from its full cost (private + harm) by a straight line
  // that is (harm − t) at q and 0 at best, so the loss is a triangle
  const deadweight = Math.abs(m.harm - t) * Math.abs(q - best) / 2;
  return { q: r2(q), price: r2(m.a - m.b * q), best: r2(best), deadweight: r2(deadweight), revenue: r2(t * q) };
}

/** a cap of `cap` units with tradeable permits: the permit price is the gap between what buyers pay and the private cost */
export function withCap(m: Polluter, cap: number) {
  const free = (m.a - m.c) / (m.b + m.d);
  const q = Math.min(cap, free);
  const permit = Math.max(0, m.a - m.b * q - (m.c + m.d * q));
  return { ...withPigouTax(m, permit), q: r2(q), permit: r2(permit) };
}

/* ───────────── a public goods game: four cafés and a shared street fund ───────────── */

export interface PublicGoodsGame {
  /** players, including you */
  players: number;
  /** each player's weekly budget */
  budget: number;
  /** the fund is multiplied by this, then shared equally */
  multiplier: number;
}
export const STREET_FUND: PublicGoodsGame = { players: 4, budget: 20, multiplier: 2 };

/** one player's payoff: what they kept, plus an equal share of the multiplied fund */
export const payoff = (g: PublicGoodsGame, mine: number, all: number[]) =>
  r2(g.budget - mine + (g.multiplier * all.reduce((s, x) => s + x, 0)) / g.players);

export interface PGRound { mine: number; others: number; payoffMe: number; payoffOther: number; fine: number }

/**
 * The other three cafés are "conditional co-operators", as most people are in experiments:
 * they start at $12 and then match the average of last week, less $1 (they drift down as some give less).
 * With peer punishment on, they don't drift, and when you give less than they do,
 * they fine you $3 for every $1 of the gap (costing each of them $1 per $1 of gap, shared).
 */
export function playPublicGoods(g: PublicGoodsGame, mine: number[], punish: boolean): PGRound[] {
  const out: PGRound[] = [];
  let others = 12;
  for (const m of mine) {
    const all = [m, ...Array(g.players - 1).fill(others)];
    const gap = Math.max(0, others - m);
    const fine = punish ? 3 * gap : 0;
    const cost = punish ? gap / (g.players - 1) : 0;
    out.push({ mine: m, others, payoffMe: r2(payoff(g, m, all) - fine), payoffOther: r2(payoff(g, others, all) - cost), fine });
    const avg = all.reduce((s, x) => s + x, 0) / g.players;
    others = Math.max(0, Math.min(g.budget, Math.round(punish ? Math.max(avg, others) : avg - 1)));
  }
  return out;
}
