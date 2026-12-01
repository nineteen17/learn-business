/**
 * The Management course's costing maths: cost behaviour, contribution, recipe costing,
 * overhead allocation (one rate vs activity-based costing), the menu matrix, discounts and commissions.
 * Pure functions, tested in tests/management.test.ts.
 */

export const r2 = (n: number) => Math.round(n * 100) / 100;

/* ───────────── cost behaviour ───────────── */

export interface Point { x: number; y: number }

/** the high-low method: a line through the months with the highest and lowest activity */
export function highLow<P extends Point>(points: P[]) {
  const high = points.reduce((a, b) => (b.x > a.x ? b : a));
  const low = points.reduce((a, b) => (b.x < a.x ? b : a));
  const variable = (high.y - low.y) / (high.x - low.x);
  const fixed = high.y - variable * high.x;
  return { high, low, variable, fixed };
}

/** an ordinary least-squares line through every point, for comparison */
export function leastSquares(points: Point[]) {
  const n = points.length;
  const mx = points.reduce((s, p) => s + p.x, 0) / n;
  const my = points.reduce((s, p) => s + p.y, 0) / n;
  const sxy = points.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0);
  const sxx = points.reduce((s, p) => s + (p.x - mx) ** 2, 0);
  const variable = sxy / sxx;
  return { variable, fixed: my - variable * mx };
}

/* ───────────── contribution ───────────── */

/** contribution: what's left of sales after the costs that rise with sales */
export function contribution(sales: number, variableCosts: number) {
  const c = sales - variableCosts;
  return { contribution: c, ratio: c / sales };
}

/* ───────────── GST on menu prices ───────────── */

/** NZ menu prices include GST; the café keeps the price ÷ 1.15 */
export const exGst = (incl: number, rate = 0.15) => r2(incl / (1 + rate));

/** a price that gives a target food cost %, rounded up to the next 10c including GST */
export function priceForTarget(cost: number, target: number, rate = 0.15) {
  const incl = (cost / target) * (1 + rate);
  return Math.ceil(r2(incl * 10)) / 10;
}

/* ───────────── discounts and commissions ───────────── */

/**
 * How much more must sell for a price cut to leave contribution unchanged.
 * `margin` is contribution ÷ price at the old price; `cut` is the discount as a share of the price.
 * Each sale now earns (margin − cut) instead of margin, so volume must rise by cut ÷ (margin − cut).
 */
export function extraSalesNeeded(margin: number, cut: number) {
  if (cut >= margin) return Infinity;
  return cut / (margin - cut);
}

/** what one order earns through a delivery app: the price less GST, the commission, the food and the packaging */
export function appOrder({ priceIncl, commission, foodCost, packaging, gstRate = 0.15 }: { priceIncl: number; commission: number; foodCost: number; packaging: number; gstRate?: number }) {
  const ex = priceIncl / (1 + gstRate);
  // the commission is a share of the menu price (which includes GST); the app adds GST to its fee, which the café claims back
  const fee = priceIncl * commission;
  const left = ex - fee - foodCost - packaging;
  return { ex: r2(ex), fee: r2(fee), left: r2(left), counter: r2(ex - foodCost) };
}

/* ───────────── overhead allocation ───────────── */

export interface AbcProduct {
  id: string;
  name: string;
  kg: number;
  /** green beans per roasted kg, labour and packaging per kg */
  directPerKg: number;
  pricePerKg: number;
  /** how much of each activity's driver this product uses */
  drivers: Record<string, number>;
}
export interface Activity { id: string; name: string; cost: number; driver: string }

/** one overhead rate per kg (the traditional way) against activity-based costing */
export function allocate(products: AbcProduct[], activities: Activity[]) {
  const totalOverhead = activities.reduce((s, a) => s + a.cost, 0);
  const totalKg = products.reduce((s, p) => s + p.kg, 0);
  const perKg = totalOverhead / totalKg;
  const driverTotals = Object.fromEntries(activities.map((a) => [a.id, products.reduce((s, p) => s + (p.drivers[a.id] ?? 0), 0)]));
  return products.map((p) => {
    const abcByActivity = activities.map((a) => {
      const rate = a.cost / driverTotals[a.id];
      const amount = rate * (p.drivers[a.id] ?? 0);
      return { id: a.id, name: a.name, rate, amount, perKg: amount / p.kg };
    });
    const abcPerKg = abcByActivity.reduce((s, x) => s + x.perKg, 0);
    return {
      product: p,
      traditional: { overheadPerKg: perKg, costPerKg: p.directPerKg + perKg, profitPerKg: p.pricePerKg - p.directPerKg - perKg },
      abc: { byActivity: abcByActivity, overheadPerKg: abcPerKg, costPerKg: p.directPerKg + abcPerKg, profitPerKg: p.pricePerKg - p.directPerKg - abcPerKg },
    };
  });
}

/* ───────────── the menu matrix (Kasavana and Smith) ───────────── */

export type MenuClass = "star" | "plowhorse" | "puzzle" | "dog";

/**
 * Popular: sells at least 70% of an equal share of the items sold.
 * High contribution: at least the average contribution per item sold (weighted by sales).
 */
export function menuMatrix(items: { id: string; sold: number; contribution: number }[]) {
  const total = items.reduce((s, i) => s + i.sold, 0);
  const popularAt = (0.7 * total) / items.length;
  const avgContribution = items.reduce((s, i) => s + i.sold * i.contribution, 0) / total;
  const classify = (i: { sold: number; contribution: number }): MenuClass => {
    const popular = i.sold >= popularAt, high = i.contribution >= avgContribution;
    return popular ? (high ? "star" : "plowhorse") : high ? "puzzle" : "dog";
  };
  return { popularAt, avgContribution, total, classes: Object.fromEntries(items.map((i) => [i.id, classify(i)])) as Record<string, MenuClass> };
}

/* ───────────── a job quote ───────────── */

export function jobQuote({ food, hours, hourly, delivery, overheadPerHour, markup }: { food: number; hours: number; hourly: number; delivery: number; overheadPerHour: number; markup: number }) {
  const labour = hours * hourly;
  const overhead = hours * overheadPerHour;
  const cost = food + labour + delivery + overhead;
  const price = cost * (1 + markup);
  return { labour: r2(labour), overhead: r2(overhead), cost: r2(cost), price: r2(price), profit: r2(price - cost) };
}
