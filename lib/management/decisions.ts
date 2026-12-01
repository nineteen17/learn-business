/**
 * The Management course's decision and control maths: cost–volume–profit, the sales mix,
 * short-term decisions (special orders, make or buy, keep or drop, the bottleneck),
 * and standard cost variances. Pure functions, tested in tests/management.test.ts.
 */

/** cost–volume–profit at a level of sales */
export function cvp(sales: number, fixed: number, ratio: number) {
  const contribution = sales * ratio;
  const profit = contribution - fixed;
  const breakEven = fixed / ratio;
  return {
    contribution,
    profit,
    breakEven,
    /** how far sales can fall before a loss */
    marginOfSafety: sales - breakEven,
    marginOfSafetyRatio: (sales - breakEven) / sales,
    /** % change in profit for a 1% change in sales */
    leverage: contribution / profit,
  };
}

/** the contribution margin ratio of a mix: each line's ratio, weighted by its share of sales */
export function mixRatio(lines: { share: number; ratio: number }[]) {
  const total = lines.reduce((s, l) => s + l.share, 0);
  return lines.reduce((s, l) => s + l.share * l.ratio, 0) / total;
}

/** a one-off order at a special price: only the costs that change, plus any regular sales it pushes out */
export function specialOrder({ qty, price, varCost, extraCosts, lostContribution = 0 }: { qty: number; price: number; varCost: number; extraCosts: number; lostContribution?: number }) {
  const revenue = qty * price;
  const variable = qty * varCost;
  return { revenue, variable, gain: revenue - variable - extraCosts - lostContribution };
}

/** make or buy: the costs that differ between the two (labour only if it would really be paid) */
export function makeOrBuy({ units, makeVariable, makeFixed, labour, labourRelevant, buyPrice }: { units: number; makeVariable: number; makeFixed: number; labour: number; labourRelevant: boolean; buyPrice: number }) {
  const make = units * makeVariable + makeFixed + (labourRelevant ? labour : 0);
  const buy = units * buyPrice;
  return { make, buy, saving: buy - make };
}

/** what dropping a product does to profit: its contribution goes, avoidable costs are saved, and some linked sales go too */
export function dropProduct({ contribution, avoidable, linkedLost }: { contribution: number; avoidable: number; linkedLost: number }) {
  return { change: avoidable - contribution - linkedLost };
}

/** rank products by contribution per unit of the scarce resource */
export function rankByLimit<T extends { contribution: number; minutes: number }>(items: T[]) {
  return items.map((i) => ({ ...i, perMinute: i.contribution / i.minutes })).sort((a, b) => b.perMinute - a.perMinute);
}

/**
 * Materials variances against a standard. Positive = adverse (cost more than the standard allows).
 * Price: (actual price − standard price) × actual quantity. Usage: (actual quantity − standard quantity) × standard price.
 */
export function materialVariances({ units, stdQtyPerUnit, stdPrice, actualQty, actualPrice }: { units: number; stdQtyPerUnit: number; stdPrice: number; actualQty: number; actualPrice: number }) {
  const standardQty = units * stdQtyPerUnit;
  const price = (actualPrice - stdPrice) * actualQty;
  const usage = (actualQty - standardQty) * stdPrice;
  return { standardQty, standardCost: standardQty * stdPrice, actualCost: actualQty * actualPrice, price, usage, total: price + usage };
}
