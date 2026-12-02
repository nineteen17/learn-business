/**
 * Time value of money and investment appraisal: the formulas the Business finance course teaches,
 * as plain functions (OpenStax Principles of Finance, chapters 7–9 and 16). Rates are decimals (0.085 = 8.5%).
 * Cash-flow arrays start at time 0 (today) and step one period at a time.
 */

/** what an amount today grows to after n periods at rate r (compound interest) */
export const fv = (pv: number, r: number, n: number) => pv * Math.pow(1 + r, n);
/** what an amount n periods away is worth today */
export const pv = (fvAmount: number, r: number, n: number) => fvAmount / Math.pow(1 + r, n);
/** simple interest: interest on the original amount only */
export const simpleInterest = (principal: number, r: number, years: number) => principal * r * years;

/** present value of n equal payments at the end of each period */
export const annuityPV = (payment: number, r: number, n: number) => (r === 0 ? payment * n : (payment * (1 - Math.pow(1 + r, -n))) / r);
/** future value of n equal payments at the end of each period */
export const annuityFV = (payment: number, r: number, n: number) => (r === 0 ? payment * n : (payment * (Math.pow(1 + r, n) - 1)) / r);
/** the equal payment that repays `principal` over n periods (a loan payment) */
export const annuityPayment = (principal: number, r: number, n: number) => (r === 0 ? principal / n : (principal * r) / (1 - Math.pow(1 + r, -n)));
/** present value of the same payment forever, starting next period (growing at g, which must be below r) */
export const perpetuityPV = (payment: number, r: number, g = 0) => payment / (r - g);

/** the yearly rate actually earned or paid when a stated (nominal) yearly rate is compounded m times a year */
export const effectiveRate = (nominal: number, m: number) => Math.pow(1 + nominal / m, m) - 1;
/** the real interest rate: what the money grows by after inflation (the exact Fisher formula) */
export const realRate = (nominal: number, inflation: number) => (1 + nominal) / (1 + inflation) - 1;
/** the "rule of 72": roughly how many years money takes to double at a rate of r */
export const ruleOf72 = (r: number) => 72 / (r * 100);

/** net present value of cash flows [t0, t1, …] at rate r */
export const npv = (r: number, flows: number[]) => flows.reduce((s, c, t) => s + c / Math.pow(1 + r, t), 0);

/** every rate between lo and hi where NPV is zero (a project's IRRs), found by scanning for sign changes and bisecting */
export function irrs(flows: number[], lo = -0.9, hi = 10, steps = 4000): number[] {
  const out: number[] = [];
  let a = lo, fa = npv(a, flows);
  for (let i = 1; i <= steps; i++) {
    const b = lo + ((hi - lo) * i) / steps, fb = npv(b, flows);
    if (fa === 0) out.push(a);
    else if (fa * fb < 0) {
      let x = a, y = b;
      for (let k = 0; k < 80; k++) { const m = (x + y) / 2; if (npv(x, flows) * npv(m, flows) <= 0) y = m; else x = m; }
      out.push((x + y) / 2);
    }
    a = b; fa = fb;
  }
  return out;
}
/** the internal rate of return: the discount rate that makes NPV zero (the first one, if there are several; NaN if none) */
export const irr = (flows: number[]) => irrs(flows)[0] ?? NaN;

/** years until the running total of cash flows turns positive, assuming each year's cash arrives evenly (Infinity if never) */
export function payback(flows: number[]): number {
  let cum = flows[0];
  if (cum >= 0) return 0;
  for (let t = 1; t < flows.length; t++) {
    const next = cum + flows[t];
    if (next >= 0) return t - 1 + -cum / flows[t];
    cum = next;
  }
  return Infinity;
}
/** payback using each year's cash flow discounted to today's dollars */
export const discountedPayback = (r: number, flows: number[]) => payback(flows.map((c, t) => c / Math.pow(1 + r, t)));
/** profitability index: present value of the future cash flows ÷ what's invested today */
export const profitabilityIndex = (r: number, flows: number[]) => npv(r, [0, ...flows.slice(1)]) / -flows[0];
/** the equal yearly amount with the same NPV over the project's life (to compare projects that last different lengths of time) */
export const equivalentAnnual = (r: number, flows: number[]) => {
  const value = npv(r, flows);
  return value / annuityPV(1, r, flows.length - 1);
};

/** running totals of cash flows (optionally discounted) */
export const cumulative = (flows: number[], r = 0) => {
  let s = 0;
  return flows.map((c, t) => (s += c / Math.pow(1 + r, t)));
};
