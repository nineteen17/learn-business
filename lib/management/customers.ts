/**
 * The maths behind Management · Customers and sales (docs/CUSTOMERS-SALES.md). Pure functions, tested in
 * tests/management.test.ts.
 */

/** a funnel: start with `people`, keep a share at each step; returns how many reach each step */
export function funnel(people: number, rates: number[]): number[] {
  const out = [people];
  for (const r of rates) out.push(out[out.length - 1] * r);
  return out;
}

/** extra sales (ex GST) an ad must cause to pay for itself: its cost ÷ the contribution margin ratio */
export const adBreakEvenSales = (cost: number, ratio: number) => cost / ratio;

/**
 * Days needed in each group (with the ad, and without) to tell a lift of `lift` orders a day from normal day-to-day
 * swings of `sd` orders, with the usual 5% significance and 80% power: n = 2 × (1.96 + 0.84)² × sd² ÷ lift².
 */
export const daysToDetect = (sd: number, lift: number) => Math.ceil((2 * (1.96 + 0.8416) ** 2 * sd * sd) / (lift * lift));

/** return on ad spend: sales ÷ ad cost. It counts sales, not profit, and all sales, not only the extra ones */
export const roas = (sales: number, cost: number) => sales / cost;

/** what a change in rating is worth a year: sales × the % lift per star × stars × the contribution margin ratio */
export const starValue = (sales: number, liftPerStar: number, stars: number, ratio: number) => sales * liftPerStar * stars * ratio;

/**
 * A stamp card ("buy n − 1, get the nth free"), for customers who were coming anyway.
 * - `coffees`: coffees a week bought by card holders, `every`: a free one per this many coffees
 * - `unredeemed`: the share of rewards never claimed (cards lost or forgotten)
 * - `price`: a coffee's price ex GST, `cost`: its ingredients and packaging, `appFee`: the app's cost a week
 * Cost: each claimed reward is a coffee the regular would have paid for (lost price; the ingredients are used either way).
 * Extra coffees needed: that cost ÷ what each extra paid coffee earns (price − cost).
 */
export function stampCard(o: { coffees: number; every: number; unredeemed: number; price: number; cost: number; appFee: number }) {
  const rewards = (o.coffees / o.every) * (1 - o.unredeemed);
  const lost = rewards * o.price + o.appFee;
  const perExtra = o.price - o.cost;
  return { rewards, lost, perExtra, extraNeeded: lost / perExtra, discount: (1 / o.every) * (1 - o.unredeemed) };
}

/**
 * Customer lifetime value: a year's contribution counted in full for the first year, then each later year kept with
 * probability `retention` and discounted at `rate`. Summed to infinity: yearly × (1 + rate) ÷ (1 + rate − retention).
 */
export const lifetimeValue = (yearly: number, retention: number, rate: number) => (yearly * (1 + rate)) / (1 + rate - retention);
/** expected years a customer stays, counting the first: 1 ÷ (1 − retention) */
export const expectedYears = (retention: number) => 1 / (1 - retention);
/** customer acquisition cost: what was spent winning customers ÷ the customers won */
export const acquisitionCost = (spend: number, won: number) => spend / won;
