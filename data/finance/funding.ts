/**
 * Part 6 · Lease or buy, and raising money. Kōwhai's machine, lease and year 2 position come from the books; offers, the investor's terms
 * and the plans are assumed and labelled on the pages.
 */
import { FIXED_ASSETS } from "@/data/business";
import { DEPRECIATION } from "@/lib/nz/rates";
import { annuityPayment, annuityPV, npv } from "@/lib/finance/tvm";
import { COMPANY_TAX_RATE, LOAN_YEARS, OWNERS_RATE, SITE, SITE_FLOWS, siteCashFlows } from "./kowhai";
import { afterTaxRate, interestCover, debtToEquity, COVENANTS } from "./borrowing";
import { Y2_POSITION } from "./cash";

const T = COMPANY_TAX_RATE;

/* ───────────── lease or buy: the next espresso machine ───────────── */

const MACHINE = FIXED_ASSETS.find((a) => a.id === "espresso")!;

export const LEASE_OR_BUY = {
  cost: MACHINE.cost,
  dvRate: MACHINE.dvRate,
  boost: DEPRECIATION.investmentBoostRate,
  years: 5,
  /** servicing the owner pays each year; the lease includes it (assumed) */
  servicing: 600,
  /** what the machine sells for after 5 years (assumed) */
  resale: 3_000,
  /** lease: a monthly payment including servicing, 60 months (assumed) */
  leaseMonthly: 360,
  /** the rate the business would borrow at to buy (assumed) */
  borrowRate: 0.095,
};

export interface LeaseBuyInputs { leaseMonthly?: number; resale?: number; borrowRate?: number }

/**
 * After-tax cash flows of each choice, year by year (0 = today), from Kōwhai's side (costs negative).
 * Buying: the price today; tax saved by Investment Boost and diminishing-value depreciation; servicing after tax; the resale at the end,
 * with tax on any depreciation recovered (no depreciation in the year it's sold, as IRD's guide says).
 * Leasing: twelve payments a year, deductible, counted at each year end (a simplification).
 * Both are discounted at the after-tax cost of borrowing, since leasing is a form of borrowing.
 */
export function leaseOrBuy(o: LeaseBuyInputs = {}) {
  const L = { ...LEASE_OR_BUY, ...o };
  const rate = afterTaxRate(L.borrowRate);
  const buy = [-L.cost];
  let taxValue = L.cost;
  const dep: number[] = [];
  for (let y = 1; y <= L.years; y++) {
    let d = 0;
    if (y < L.years) {
      const boost = y === 1 ? L.cost * L.boost : 0;
      d = boost + (taxValue - boost) * L.dvRate;
    }
    dep.push(d);
    taxValue -= d;
    let cash = d * T - L.servicing * (1 - T);
    if (y === L.years) cash += L.resale - (L.resale - taxValue) * T;
    buy.push(cash);
  }
  const lease = [0, ...Array(L.years).fill(-L.leaseMonthly * 12 * (1 - T))];
  const pvBuy = -npv(rate, buy), pvLease = -npv(rate, lease);
  /** the monthly lease payment at which the two cost the same */
  const breakEven = pvBuy / (annuityPV(1, rate, L.years) * 12 * (1 - T));
  return { buy, lease, dep, rate, pvBuy, pvLease, breakEven, cheaper: pvLease < pvBuy ? ("lease" as const) : ("buy" as const) };
}

/* ───────────── the premises lease ───────────── */

export const PREMISES = { monthly: 3_000, years: 6, start: "1 April 2026", bond: 6_000 };
/** the rent still to pay, and what it's worth today at the owners' rate, from a given number of years in */
export function leaseCommitment(yearsIn = 0, rate = OWNERS_RATE) {
  const left = PREMISES.years - yearsIn;
  return { yearsLeft: left, total: PREMISES.monthly * 12 * left, pv: annuityPV(PREMISES.monthly, rate / 12, left * 12) };
}

/* ───────────── funding the second site, at the start of year 3 ───────────── */

export const NEED = -SITE_FLOWS[0];
/** cash Kōwhai should keep: two months of year 2's cash costs (a rule of thumb) */
export const BUFFER = Math.round(((Y2_POSITION.revenue - Y2_POSITION.profitBeforeTax) / 12) * 2 / 1000) * 1000;
/** cash not already owed to someone: year 2's cash less everything due within a year (tax, GST, suppliers, owners' unpaid salaries) */
export const FREE_CASH = Y2_POSITION.cash - Y2_POSITION.currentLiabilities;
export const SPARE = Math.max(0, Math.floor((FREE_CASH - BUFFER) / 1000) * 1000);

const Y2_EBIT = Y2_POSITION.profitBeforeTax + LOAN_YEARS[1].interest;
const Y3_LOAN_INTEREST = LOAN_YEARS[2].interest;
const OLD_DEBT = LOAN_YEARS[1].closing;

export interface Plan {
  key: string;
  name: string;
  blurb: string;
  cash: number;
  bank: number;
  bankRate: number;
  bankYears: number;
  equipment: number;
  equipmentRate: number;
  equipmentYears: number;
  investor: number;
  /** the investor's share of the new site (it's set up as its own company) */
  investorShare: number;
}

const BANK = { rate: 0.095, years: 7 };
const EQUIP = { rate: 0.115, years: 5 };

export const PLANS: Plan[] = [
  { key: "cash", name: "Mostly cash", blurb: "Spend Kōwhai's spare cash and borrow the rest.", cash: 0, bank: 0, bankRate: BANK.rate, bankYears: BANK.years, equipment: 0, equipmentRate: EQUIP.rate, equipmentYears: EQUIP.years, investor: 0, investorShare: 0 },
  { key: "bank", name: "All bank loan", blurb: "Keep the cash; borrow the lot from Harbour Bank over 7 years.", cash: 0, bank: NEED, bankRate: BANK.rate, bankYears: BANK.years, equipment: 0, equipmentRate: EQUIP.rate, equipmentYears: EQUIP.years, investor: 0, investorShare: 0 },
  { key: "mix", name: "Cash, bank and equipment finance", blurb: "Half the spare cash, equipment finance for the machines, a bank loan for the rest.", cash: 0, bank: 0, bankRate: BANK.rate, bankYears: BANK.years, equipment: 50_000, equipmentRate: EQUIP.rate, equipmentYears: EQUIP.years, investor: 0, investorShare: 0 },
  { key: "investor", name: "A new shareholder", blurb: "An investor puts in $70,000 for 35% of a new company that runs the second site; cash and a small loan cover the rest.", cash: 0, bank: 0, bankRate: BANK.rate, bankYears: BANK.years, equipment: 0, equipmentRate: EQUIP.rate, equipmentYears: EQUIP.years, investor: 70_000, investorShare: 0.35 },
];
// fill in each plan's cash and bank so that it adds up to the need
for (const p of PLANS) {
  if (p.key === "cash") { p.cash = Math.min(SPARE, NEED); p.bank = NEED - p.cash; }
  if (p.key === "mix") { p.cash = Math.round(SPARE / 2 / 1000) * 1000; p.bank = NEED - p.cash - p.equipment; }
  if (p.key === "investor") { p.cash = Math.round(Math.min(SPARE / 2, NEED - p.investor) / 1000) * 1000; p.bank = NEED - p.investor - p.cash; }
}

/** what each plan does to Kōwhai: cash left, the bank's tests, repayments, and Ben and Aroha's share of the value the site adds */
export function planResult(p: Plan, o: { salesScale?: number; drop?: number } = {}) {
  const flows = o.salesScale === undefined ? SITE_FLOWS : siteCashFlows({ salesScale: o.salesScale }).flows;
  const ebit = Y2_EBIT * (1 - (o.drop ?? 0));
  const bankPay = p.bank ? annuityPayment(p.bank, p.bankRate / 12, p.bankYears * 12) * 12 : 0;
  const equipPay = p.equipment ? annuityPayment(p.equipment, p.equipmentRate / 12, p.equipmentYears * 12) * 12 : 0;
  // first year's interest, roughly: the rate on the amount borrowed less half a year's principal
  const firstInterest = (amt: number, rate: number, pay: number) => (amt ? amt * rate - (pay - amt * rate) * rate / 2 : 0);
  const newInterest = firstInterest(p.bank, p.bankRate, bankPay) + firstInterest(p.equipment, p.equipmentRate, equipPay);
  const debt = OLD_DEBT + p.bank + p.equipment;
  const cover = interestCover(ebit, Y3_LOAN_INTEREST + newInterest);
  const gearing = debtToEquity(debt, Y2_POSITION.equity);
  const cashLeft = FREE_CASH - p.cash;
  // value: the site's future cash at the owners' rate; the investor pays for a share of it
  const pvFuture = npv(OWNERS_RATE, [0, ...flows.slice(1)]);
  const siteNpv = pvFuture - NEED;
  const investorGets = pvFuture * p.investorShare;
  const ownersNpv = siteNpv - (investorGets - p.investor);
  return {
    repaymentsYear: bankPay + equipPay, newInterest, debt, cover, gearing, cashLeft,
    coverOk: cover >= COVENANTS.minCover, gearingOk: gearing <= COVENANTS.maxDebtToEquity, bufferOk: cashLeft >= BUFFER,
    ownersShare: 1 - p.investorShare, siteNpv, ownersNpv, investorGets,
  };
}

export const SITE_FACTS = { need: NEED, invest: SITE.invest, workingCapital: SITE.workingCapital, y2Ebit: Y2_EBIT, oldDebt: OLD_DEBT, y3Interest: Y3_LOAN_INTEREST };
