/**
 * Part 11 · Risk management and derivatives. The formulas are the textbook ones (tested); the exchange rates, swap rate,
 * option prices and the machine are examples, labelled on the pages.
 */

const r2 = (n: number) => Math.round(n * 100) / 100;

/* ───────────── a forward contract ───────────── */

/** Kōwhai orders an espresso machine priced in US dollars, paid in 6 months (assumed) */
export const IMPORT = { usd: 12_000, spot: 0.6, forward: 0.598, scenarios: [0.55, 0.6, 0.65] };
/** what US dollars cost in NZ dollars at a rate given as US$ per NZ$1 */
export const nzdCost = (usd: number, rate: number) => r2(usd / rate);

/* ───────────── an interest rate swap ───────────── */

/** a $100,000 floating loan swapped to fixed (assumed): Kōwhai pays the fixed rate to the bank and receives floating */
export const SWAP = { principal: 100_000, fixed: 0.048, margin: 0.02, floats: [0.03, 0.048, 0.06] };
export function swapYear(floating: number, s = SWAP) {
  const loanInterest = r2(s.principal * (floating + s.margin));
  const swapNet = r2(s.principal * (s.fixed - floating)); // paid if positive, received if negative
  return { loanInterest, swapNet, total: r2(loanInterest + swapNet) };
}

/* ───────────── options ───────────── */

export type OptionKind = "call" | "put";
/** what an option is worth at expiry */
export const payoff = (kind: OptionKind, price: number, strike: number) => (kind === "call" ? Math.max(price - strike, 0) : Math.max(strike - price, 0));
/** profit at expiry, after the premium: positive for the buyer, the reverse for the seller (writer) */
export const optionProfit = (kind: OptionKind, side: "buy" | "sell", price: number, strike: number, premium: number) =>
  (side === "buy" ? 1 : -1) * (payoff(kind, price, strike) - premium);

/** the example option (assumed): a share at $50, options with a $50 strike */
export const OPTION_EXAMPLE = { price: 50, strike: 50, callPremium: 5, putPremium: 3 };

/**
 * The one-period binomial model (Cox, Ross & Rubinstein): the share goes up by u or down by d; r is the safe return for the period.
 * Value = [q × up payoff + (1 − q) × down payoff] ÷ (1 + r), with q = (1 + r − d) ÷ (u − d). Delta shares plus a loan copy the option.
 */
export function binomial(o: { price: number; up: number; down: number; strike: number; rate: number; kind: OptionKind }) {
  const su = o.price * o.up, sd = o.price * o.down;
  const cu = payoff(o.kind, su, o.strike), cd = payoff(o.kind, sd, o.strike);
  const q = (1 + o.rate - o.down) / (o.up - o.down);
  const value = (q * cu + (1 - q) * cd) / (1 + o.rate);
  const delta = (cu - cd) / (su - sd);
  const bond = value - delta * o.price;
  return { su, sd, cu, cd, q, value, delta, bond };
}
export const BINOMIAL_EXAMPLE = { price: 50, up: 1.2, down: 0.8, strike: 50, rate: 0.05 };

/** put–call parity for European options: call + strike ÷ (1 + r)^t = put + share */
export const putFromCall = (call: number, price: number, strike: number, rate: number, years = 1) => call - price + strike / Math.pow(1 + rate, years);

/* ───────────── insurance ───────────── */

/** Kōwhai's year 2 insurance premium (the books: $2,600 + GST); the rest is assumed */
export const INSURANCE = { premium: 2_600, insured: 60_000, excess: 1_000 };
/** what the café is out of pocket after a loss, with and without the policy */
export function afterLoss(loss: number, ins = INSURANCE) {
  const paid = Math.max(0, Math.min(loss, ins.insured) - ins.excess);
  return { without: loss, with: r2(loss - paid + ins.premium), paid };
}
