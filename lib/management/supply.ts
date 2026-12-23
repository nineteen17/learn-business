/**
 * The maths behind Management Part 5's supply chain topics (docs/SUPPLY-CHAIN.md). Pure functions, tested in
 * tests/management.test.ts.
 */

/** an import shipment, priced in a foreign currency (FOB: the goods loaded on the ship) */
export interface Shipment {
  kg: number;
  /** price per kg, in US dollars, free on board */
  fobPerKg: number;
  /** sea freight and insurance for the shipment, in US dollars */
  freightUsd: number;
  insuranceRate: number;
  /** US dollars per NZ dollar */
  fx: number;
  duty: number;
  /** NZ costs, in NZ dollars excluding GST: the border levy, the customs broker, cartage */
  levy: number;
  broker: number;
  cartage: number;
}

/**
 * The landed cost: what the goods cost once they're in the building, in NZ dollars, excluding GST.
 * NZ Customs values goods for duty at their FOB value; GST is 15% of that value plus duty, freight and insurance.
 */
export function landedCost(s: Shipment, gstRate = 0.15) {
  const fobUsd = s.kg * s.fobPerKg;
  const insuranceUsd = (fobUsd + s.freightUsd) * s.insuranceRate;
  const toNzd = (usd: number) => usd / s.fx;
  const goods = toNzd(fobUsd);
  const freight = toNzd(s.freightUsd);
  const insurance = toNzd(insuranceUsd);
  const duty = goods * s.duty;
  const local = s.levy + s.broker + s.cartage;
  const total = goods + freight + insurance + duty + local;
  const importGst = (goods + duty + freight + insurance) * gstRate;
  return { goods, freight, insurance, duty, levy: s.levy, broker: s.broker, cartage: s.cartage, local, total, perKg: total / s.kg, importGst };
}

/** a supplier option for total cost of ownership */
export interface SupplierOption {
  /** price per unit in NZ dollars excl GST (for a foreign price, converted already) */
  unitPrice: number;
  /** units per order (the minimum order, or what's practical) */
  orderSize: number;
  /** fixed cost per order: delivery, freight, levies, broker, admin */
  perOrder: number;
  /** weeks between ordering and arrival */
  leadWeeks: number;
  /** extra weeks of stock kept in case an order is late */
  safetyWeeks: number;
  /** share of units unusable (faulty, damaged) */
  defectRate: number;
  /** storage a week, in dollars */
  storagePerWeek: number;
}

/**
 * A year of buying `units` from a supplier: price, order costs, faults (bought but unusable), money tied up in stock
 * (average stock = half an order plus the safety stock, valued at the unit price, at `moneyRate` a year), and storage.
 */
export function totalCost(o: SupplierOption, units: number, moneyRate: number) {
  const bought = units / (1 - o.defectRate);
  const price = bought * o.unitPrice;
  const orders = bought / o.orderSize;
  const ordering = orders * o.perOrder;
  const faults = (bought - units) * o.unitPrice;
  const weekly = bought / 52;
  const averageStock = o.orderSize / 2 + weekly * o.safetyWeeks;
  const money = averageStock * o.unitPrice * moneyRate;
  const storage = o.storagePerWeek * 52;
  const total = units * o.unitPrice + faults + ordering + money + storage;
  return { bought, price, orders, ordering, faults, averageStock, money, storage, total, perUnit: total / units };
}

/**
 * The bullwhip effect in a chain of links, each ordering with the classic order-up-to rule:
 *   forecast F = the average of the last `lookback` weeks of the demand it forecasts from;
 *   target stock S = F × `cover` weeks; order = demand received + (S − last week's S), never below zero.
 * Without sharing, each link forecasts from the orders it receives; with sharing, every link forecasts from the end
 * customers' demand. Returns each link's weekly orders (link 0 = the first, ordering from link 1).
 */
export function bullwhip(demand: number[], links: number, lookback: number, cover: number, share: boolean): number[][] {
  const out: number[][] = [];
  let incoming = demand;
  for (let l = 0; l < links; l++) {
    const source = share ? demand : incoming;
    const forecast = source.map((_, t) => {
      const from = Math.max(0, t - lookback + 1);
      const w = source.slice(from, t + 1);
      return w.reduce((s, x) => s + x, 0) / w.length;
    });
    const orders = incoming.map((d, t) => Math.max(0, d + cover * (forecast[t] - (t > 0 ? forecast[t - 1] : forecast[0]))));
    out.push(orders);
    incoming = orders;
  }
  return out;
}

/** the swing in a series: highest − lowest */
export const swing = (xs: number[]) => Math.max(...xs) - Math.min(...xs);
