/**
 * The Management course's measures and people maths: Net Promoter Score, prime cost, the cost of replacing someone,
 * and a training payback. Pure functions, tested in tests/management.test.ts.
 */

/** Net Promoter Score from the shares answering 9–10 (promoters), 7–8 (passives) and 0–6 (detractors): % promoters − % detractors */
export function nps(promoters: number, passives: number, detractors: number) {
  const n = promoters + passives + detractors;
  if (!n) return 0;
  return Math.round(((promoters - detractors) / n) * 100);
}

/** prime cost: food (cost of sales) plus all labour; as a share of sales */
export const primeCost = ({ sales, food, labour }: { sales: number; food: number; labour: number }) => ({ prime: food + labour, share: (food + labour) / sales });

export interface ReplaceCosts {
  /** cash spent: job ad and similar */
  advert: number;
  /** hours of the manager's time: writing the ad, reading applications, interviews */
  hiringHours: number;
  /** payroll set-up, contract, IRD forms */
  adminHours: number;
  /** paid hours the new person spends shadowing before they count on the roster */
  shadowHours: number;
  /** hours an experienced person spends training them */
  trainerHours: number;
  /** weeks until the new person is at full speed, their rostered hours a week, and their speed meanwhile (0–1) */
  rampWeeks: number;
  hoursAWeek: number;
  rampSpeed: number;
  /** hours of the vacancy covered by the owners */
  vacancyHours: number;
}
/** the cost of replacing someone, item by item, with each hour priced at the given rates */
export function replacementCost(c: ReplaceCosts, rates: { manager: number; trainer: number; newPerson: number }) {
  const lines = [
    { label: "Job ad", value: c.advert },
    { label: "Hiring: the manager's time", value: c.hiringHours * rates.manager },
    { label: "Paperwork and payroll set-up", value: c.adminHours * rates.manager },
    { label: "Training: the new person's paid shadow shifts", value: c.shadowHours * rates.newPerson },
    { label: "Training: the trainer's time", value: c.trainerHours * rates.trainer },
    { label: "Lost speed while they learn", value: c.rampWeeks * c.hoursAWeek * (1 - c.rampSpeed) * rates.newPerson },
    { label: "The gap: shifts the owners cover", value: c.vacancyHours * rates.manager },
  ];
  return { lines, total: lines.reduce((s, l) => s + l.value, 0) };
}

/** a training course's cost and weekly gain, the weeks to pay back, and the net result if the person stays `weeksStayed` */
export function trainingPayback({ cost, weeklyGain, weeksStayed }: { cost: number; weeklyGain: number; weeksStayed: number }) {
  return { paybackWeeks: weeklyGain > 0 ? cost / weeklyGain : Infinity, net: weeklyGain * weeksStayed - cost };
}
