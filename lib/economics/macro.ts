/**
 * The model maths for Part 7 (the whole economy): aggregate demand and supply, the three-equation
 * (New Keynesian) model with a central bank, money creation by bank lending, and an exchange rate's effect on
 * imported costs. Pure functions, tested in tests/economics.test.ts. All the numbers are a model, not NZ data.
 */

const r2 = (n: number) => Math.round(n * 100) / 100;

/* ───────────── AD–AS: the price level P and real output Y (both index numbers, 100 = normal) ───────────── */

/** potential output: what the economy produces with normal unemployment */
export const POTENTIAL = 100;

/**
 * Aggregate demand P = 200 − Y + demand; short-run aggregate supply P = 50 + 0.5Y + supply.
 * With no shocks they meet at Y = 100, P = 100.
 * A demand shock moves AD up (more spending at each price level); a supply shock moves SRAS up (dearer oil, say).
 * In the long run prices and wages adjust until output is back at potential: only the price level changes.
 */
export function adas(demand: number, supply: number, longRun = false) {
  if (longRun) return { y: POTENTIAL, p: r2(200 - POTENTIAL + demand) };
  const y = 100 + (demand - supply) / 1.5;
  return { y: r2(y), p: r2(200 - y + demand) };
}

/* ───────────── the three-equation model: a central bank against inflation ───────────── */

export interface ThreeEq {
  /** inflation target, % */
  target: number;
  /** the neutral real interest rate, %: neither speeds the economy up nor slows it down */
  neutral: number;
  /** how strongly the output gap responds to the real interest rate (IS curve) */
  a: number;
  /** how strongly inflation responds to the output gap (Phillips curve) */
  alpha: number;
}
export const THREE_EQ: ThreeEq = { target: 2, neutral: 1, a: 1, alpha: 0.4 };

/** the rule a central bank in this model would follow: the policy rate that brings inflation back gradually */
export function ruleRate(m: ThreeEq, inflation: number, phi = 1) {
  return Math.round((inflation + m.neutral + phi * (inflation - m.target)) * 4) / 4;
}

export interface EqYear { year: number; rate: number; gap: number; inflation: number }

/**
 * Year 0: a shock has pushed inflation to `start`, with output at potential.
 * Each year the central bank sets its policy rate; NEXT year's output gap depends on the real rate it set
 * (rate − this year's inflation, as people expect inflation to stay where it is), against the neutral rate.
 * Inflation then moves with the output gap (the accelerationist Phillips curve: π = last year's π + α × gap).
 */
export function simulate(m: ThreeEq, start: number, rates: number[]): EqYear[] {
  const out: EqYear[] = [{ year: 0, rate: NaN, gap: 0, inflation: start }];
  let pi = start;
  rates.forEach((i, k) => {
    out[k].rate = i;
    const gap = -m.a * (i - pi - m.neutral);
    pi = pi + m.alpha * gap;
    out.push({ year: k + 1, rate: NaN, gap: r2(gap), inflation: r2(pi) });
  });
  return out;
}

/** follow the rule for n years */
export function followRule(m: ThreeEq, start: number, years: number, phi = 1) {
  const rates: number[] = [];
  let rows = simulate(m, start, rates);
  for (let k = 0; k < years; k++) {
    rates.push(ruleRate(m, rows[rows.length - 1].inflation, phi));
    rows = simulate(m, start, rates);
  }
  return rows;
}

/* ───────────── money creation: a bank lends to Kōwhai ───────────── */

export interface Line { label: string; amount: number }
export interface Sheet { assets: Line[]; liabilities: Line[] }
export interface MoneyStep {
  title: string;
  text: string;
  /** Harbour Bank (Kōwhai's bank) */
  bank: Sheet;
  /** Kōwhai */
  kowhai: Sheet;
  /** deposits in the whole economy that this story adds */
  newMoney: number;
}

/** the story of one loan: made (money created), spent (money moves), repaid (money destroyed) */
export function moneySteps(loan: number): MoneyStep[] {
  return [
    {
      title: "Before",
      text: "Nothing has happened yet: no loan, no new deposit.",
      bank: { assets: [], liabilities: [] },
      kowhai: { assets: [], liabilities: [] },
      newMoney: 0,
    },
    {
      title: "The bank lends",
      text: `Harbour Bank approves a $${loan.toLocaleString("en-NZ")} loan and types that amount into Kōwhai's account. The bank now has a new asset (the loan: Kōwhai owes it) and a new liability (the deposit: it owes Kōwhai). No one else's deposit went down. New money has been created.`,
      bank: { assets: [{ label: "Loan to Kōwhai", amount: loan }], liabilities: [{ label: "Kōwhai's deposit", amount: loan }] },
      kowhai: { assets: [{ label: "Money in the bank", amount: loan }], liabilities: [{ label: "Loan from Harbour Bank", amount: loan }] },
      newMoney: loan,
    },
    {
      title: "Kōwhai spends it",
      text: "Kōwhai pays for its espresso machine and fit-out, and the suppliers bank elsewhere. Kōwhai's deposit falls; the suppliers' deposits at their banks rise by the same amount. Harbour Bank settles by moving the same amount of reserves (its own money at the Reserve Bank) to the suppliers' banks. The money still exists: it has moved, not vanished.",
      bank: { assets: [{ label: "Loan to Kōwhai", amount: loan }, { label: "Reserves at the Reserve Bank", amount: -loan }], liabilities: [{ label: "Kōwhai's deposit", amount: 0 }] },
      kowhai: { assets: [{ label: "Equipment and fit-out", amount: loan }, { label: "Money in the bank", amount: 0 }], liabilities: [{ label: "Loan from Harbour Bank", amount: loan }] },
      newMoney: loan,
    },
    {
      title: "Kōwhai repays",
      text: "Over the following years Kōwhai earns deposits from its customers and uses them to repay the loan. Repaying cancels the deposit and the loan together: money is destroyed. (Interest is a separate payment: it's income for the bank.)",
      bank: { assets: [{ label: "Loan to Kōwhai", amount: 0 }], liabilities: [{ label: "Kōwhai's deposit", amount: 0 }] },
      kowhai: { assets: [{ label: "Equipment and fit-out", amount: loan }, { label: "Money in the bank", amount: 0 }], liabilities: [{ label: "Loan from Harbour Bank", amount: 0 }, { label: "Equity (profits kept to repay it)", amount: loan }] },
      newMoney: 0,
    },
  ];
}

export const total = (ls: Line[]) => r2(ls.reduce((s, l) => s + l.amount, 0));

/* ───────────── exchange rates: the price of imported coffee beans ───────────── */

/** NZ dollars for an item priced in US dollars, at a rate of `nzdusd` US dollars per NZ dollar */
export const nzdCost = (usd: number, nzdusd: number) => r2(usd / nzdusd);

/** what the beans in one coffee cost, for beans at `usdPerKg` and `grams` of beans a coffee */
export const beansPerCup = (usdPerKg: number, nzdusd: number, grams: number) => r2((usdPerKg / nzdusd) * (grams / 1000));
