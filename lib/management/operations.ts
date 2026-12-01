/**
 * The Management course's operations maths: queues (Little's law, M/M/1 and M/M/c waits),
 * stock (a par-level simulation with use-by dates, EOQ, reorder points), trade-credit discounts
 * and process lead time. Pure functions, tested in tests/management.test.ts.
 */

/* ───────────── queues ───────────── */

/** Little's law: average number in the system = arrival rate × average time in the system */
export const littlesLaw = (arrivalsPerHour: number, minutesInSystem: number) => (arrivalsPerHour * minutesInSystem) / 60;

/**
 * The average wait in the queue (minutes) with `servers` baristas, random arrivals and random service times (M/M/c, Erlang C).
 * Returns Infinity when the arrival rate is at or above what the servers can handle.
 */
export function queueWait({ arrivalsPerHour, minutesPerOrder, servers }: { arrivalsPerHour: number; minutesPerOrder: number; servers: number }) {
  const mu = 60 / minutesPerOrder; // orders an hour one barista can serve
  const a = arrivalsPerHour / mu; // offered load
  const rho = a / servers; // utilisation
  if (rho >= 1) return { utilisation: rho, waitMinutes: Infinity, probWait: 1, inQueue: Infinity };
  let sum = 0, term = 1;
  for (let k = 0; k < servers; k++) { if (k > 0) term *= a / k; sum += term; }
  const last = term * (a / servers) / (1 - rho); // a^c / c! × 1/(1−ρ)
  const probWait = last / (sum + last);
  const waitHours = probWait / (servers * mu - arrivalsPerHour);
  return { utilisation: rho, waitMinutes: waitHours * 60, probWait, inQueue: arrivalsPerHour * waitHours };
}

/* ───────────── stock ───────────── */

/** economic order quantity: the order size that balances ordering costs against holding costs */
export const eoq = ({ annualDemand, orderCost, holdingCostPerUnit }: { annualDemand: number; orderCost: number; holdingCostPerUnit: number }) =>
  Math.sqrt((2 * annualDemand * orderCost) / holdingCostPerUnit);

/** reorder point: what's used while waiting for the delivery, plus a safety buffer */
export const reorderPoint = ({ dailyUse, leadDays, safetyDays }: { dailyUse: number; leadDays: number; safetyDays: number }) => dailyUse * (leadDays + safetyDays);

/** total yearly cost of ordering and holding at an order size */
export const stockCost = ({ annualDemand, orderCost, holdingCostPerUnit, orderSize }: { annualDemand: number; orderCost: number; holdingCostPerUnit: number; orderSize: number }) => ({
  ordering: (annualDemand / orderSize) * orderCost,
  holding: (orderSize / 2) * holdingCostPerUnit,
});

/**
 * Milk by par level: on each delivery day, order enough to bring stock up to `par`; each day, use the oldest first (FIFO);
 * milk older than `shelfLife` days is thrown out. Returns each day's opening stock, delivery, use, shortfall and waste.
 */
export function simulatePar({ par, demand, deliveryDays, shelfLife }: { par: number; demand: number[]; deliveryDays: number[]; shelfLife: number }) {
  let lots: { qty: number; age: number }[] = [];
  const days = demand.map((want, d) => {
    const onHand = lots.reduce((s, l) => s + l.qty, 0);
    const delivered = deliveryDays.includes(d % 7) ? Math.max(0, par - onHand) : 0;
    if (delivered > 0) lots.push({ qty: delivered, age: 0 });
    const opening = onHand + delivered;
    let need = want;
    for (const l of lots) { const take = Math.min(l.qty, need); l.qty -= take; need -= take; }
    const short = need;
    lots.forEach((l) => (l.age += 1));
    const wasted = lots.filter((l) => l.age >= shelfLife).reduce((s, l) => s + l.qty, 0);
    lots = lots.filter((l) => l.age < shelfLife && l.qty > 1e-9);
    return { day: d, opening, delivered, used: want - short, short, wasted, closing: lots.reduce((s, l) => s + l.qty, 0) };
  });
  return {
    days,
    short: days.reduce((s, x) => s + x.short, 0),
    wasted: days.reduce((s, x) => s + x.wasted, 0),
    daysShort: days.filter((x) => x.short > 0).length,
    bought: days.reduce((s, x) => s + x.delivered, 0),
  };
}

/* ───────────── suppliers ───────────── */

/** the yearly interest rate implied by skipping an early-payment discount: discount ÷ (1 − discount) × 365 ÷ days paid early */
export const discountRate = (discount: number, daysEarlier: number) => (discount / (1 - discount)) * (365 / daysEarlier);

/* ───────────── a process ───────────── */

export type StepKind = "value" | "needed" | "waste";
/** lead time and the share of it that adds value, for the steps kept */
export function processTime(steps: { seconds: number; kind: StepKind }[]) {
  const total = steps.reduce((s, x) => s + x.seconds, 0);
  const value = steps.filter((s) => s.kind === "value").reduce((s, x) => s + x.seconds, 0);
  return { total, value, valueShare: total ? value / total : 0 };
}
