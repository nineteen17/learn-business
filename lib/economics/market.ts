/**
 * The maths behind the Economics course's markets: straight-line demand and supply, equilibrium,
 * surplus, a tax, price controls and elasticity. Algebra only, no calculus (docs/ECONOMICS.md).
 *
 * Curves are written the way they're drawn, with price up the side:
 *   demand  P = a − b·Q  (falls: a higher price, fewer bought)
 *   supply  P = c + d·Q  (rises: a higher price, more offered)
 */
export interface Demand { a: number; b: number }
export interface Supply { c: number; d: number }

const r = (n: number, dp = 4) => Math.round(n * 10 ** dp) / 10 ** dp;

/** the price buyers will pay for the Q-th unit */
export const demandPrice = (D: Demand, q: number) => D.a - D.b * q;
/** the price sellers need for the Q-th unit */
export const supplyPrice = (S: Supply, q: number) => S.c + S.d * q;
/** how many are bought at price p (never negative) */
export const quantityDemanded = (D: Demand, p: number) => Math.max(0, (D.a - p) / D.b);
/** how many are offered at price p (never negative) */
export const quantitySupplied = (S: Supply, p: number) => Math.max(0, (p - S.c) / S.d);

/** where the curves cross: the only price at which the amount bought equals the amount offered */
export function equilibrium(D: Demand, S: Supply) {
  const q = Math.max(0, (D.a - S.c) / (D.b + S.d));
  return { q: r(q), p: r(demandPrice(D, q)) };
}

/** consumer surplus: what buyers would have paid above the price, added up (the triangle under demand, above the price) */
export const consumerSurplus = (D: Demand, p: number, q: number) => r(((D.a - p) + (demandPrice(D, q) - p)) / 2 * q);
/** producer surplus: what sellers get above the least they'd accept (the triangle above supply, under the price) */
export const producerSurplus = (S: Supply, p: number, q: number) => r(((p - S.c) + (p - supplyPrice(S, q))) / 2 * q);

/**
 * A tax of t per unit, collected from sellers. Supply shifts up by t.
 * Who really pays is split by the slopes, not by who hands the money over:
 * buyers' share = b / (b + d): the steeper (less elastic) side pays more.
 */
export function withTax(D: Demand, S: Supply, t: number) {
  const before = equilibrium(D, S);
  const q = Math.max(0, (D.a - S.c - t) / (D.b + S.d));
  const buyerPrice = demandPrice(D, q);
  const sellerPrice = buyerPrice - t;
  const buyerShare = t ? (buyerPrice - before.p) / t : D.b / (D.b + S.d);
  return {
    q: r(q),
    buyerPrice: r(buyerPrice),
    sellerPrice: r(sellerPrice),
    revenue: r(t * q),
    buyerShare: r(buyerShare),
    sellerShare: r(1 - buyerShare),
    /** the trades that no longer happen, valued at what they'd have been worth */
    deadweight: r(0.5 * t * (before.q - q)),
    cs: consumerSurplus(D, buyerPrice, q),
    ps: producerSurplus(S, sellerPrice, q),
  };
}

/**
 * A legal limit on price. A ceiling only bites below equilibrium, a floor only above it.
 * The short side of the market decides how much is traded.
 */
export function withPriceControl(D: Demand, S: Supply, limit: number, kind: "ceiling" | "floor") {
  const e = equilibrium(D, S);
  const binds = kind === "ceiling" ? limit < e.p : limit > e.p;
  if (!binds) return { binds, p: e.p, q: e.q, demanded: e.q, supplied: e.q, shortage: 0, surplus: 0, deadweight: 0, cs: consumerSurplus(D, e.p, e.q), ps: producerSurplus(S, e.p, e.q) };
  const demanded = quantityDemanded(D, limit);
  const supplied = quantitySupplied(S, limit);
  const q = Math.min(demanded, supplied);
  return {
    binds,
    p: limit,
    q: r(q),
    demanded: r(demanded),
    supplied: r(supplied),
    shortage: r(Math.max(0, demanded - supplied)),
    surplus: r(Math.max(0, supplied - demanded)),
    deadweight: r(0.5 * (e.q - q) * (demandPrice(D, q) - supplyPrice(S, q))),
    // assumes the units go to the buyers who value them most (the best case: in a real shortage they often don't)
    cs: consumerSurplus(D, limit, q),
    ps: producerSurplus(S, limit, q),
  };
}

/**
 * Price elasticity of demand at a point on a straight-line demand curve, as a positive number:
 * the % change in quantity for a 1% change in price. Above 1 is elastic, below 1 inelastic.
 */
export function pointElasticity(D: Demand, p: number) {
  const q = quantityDemanded(D, p);
  return q > 0 ? r(p / (D.b * q)) : Infinity;
}

/** elasticity between two points, using the midpoints so it's the same whichever way you go */
export function arcElasticity(p1: number, q1: number, p2: number, q2: number) {
  const dq = (q2 - q1) / ((q1 + q2) / 2);
  const dp = (p2 - p1) / ((p1 + p2) / 2);
  return r(Math.abs(dq / dp));
}

/** the price that brings in the most revenue on a straight-line demand curve: where elasticity is exactly 1 */
export const revenueMaxPrice = (D: Demand) => r(D.a / 2);

export const elasticityWord = (e: number) => (e > 1.0001 ? "elastic" : e < 0.9999 ? "inelastic" : "unit elastic");

/**
 * Trade at a world price, with a tariff of t per unit on imports.
 * Without trade the country would be at its own equilibrium; with trade, buyers pay the world price
 * and the gap between what's bought and what's made here is imported. A tariff raises the price here by t.
 */
export function withTariff(D: Demand, S: Supply, world: number, t: number) {
  const at = (p: number) => {
    const demanded = quantityDemanded(D, p);
    const made = Math.min(demanded, quantitySupplied(S, p));
    return { p, demanded: r(demanded), made: r(made), imports: r(demanded - made) };
  };
  const free = at(world);
  const taxed = at(world + t);
  return {
    free,
    taxed,
    /** what the government collects on the imports that still come in */
    revenue: r(t * taxed.imports),
    /** buyers lose: they pay t more on what they still buy, and give up some purchases */
    buyersLose: r(t * (taxed.demanded + free.demanded) / 2),
    /** local producers gain: a higher price on what they made before, and on the extra they now make */
    producersGain: r(t * (taxed.made + free.made) / 2),
    /** the two triangles: extra made here at a higher cost than importing it, and purchases no longer made */
    deadweight: r(0.5 * t * (taxed.made - free.made) + 0.5 * t * (free.demanded - taxed.demanded)),
  };
}
