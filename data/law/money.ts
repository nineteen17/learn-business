/**
 * Parts 11–12's rules as functions, used by the "Must we notify?" and "Where does a creditor rank?" tools.
 * Each answer names the sources it comes from. Tested in tests/law-course.test.ts.
 */
import type { LawSourceId } from "./sources";

/* ───────────── Part 11 · must we notify a privacy breach? (Privacy Act 2020, ss 112–118) ───────────── */

export interface BreachFacts {
  /** was the information about identifiable people? */
  personal: boolean;
  /** health, financial, identity documents, or anything that could embarrass or be used for fraud */
  sensitive: boolean;
  /** protected by a security measure, such as encryption, whose key wasn't also lost */
  encrypted: boolean;
  /** who has it now */
  recipient: "trusted" | "unknown";
  /** got back or deleted, before anyone could misuse it */
  contained: boolean;
}

export const BREACH_QUESTIONS: { k: keyof Omit<BreachFacts, "recipient">; label: string }[] = [
  { k: "personal", label: "It's personal information: about people who can be identified" },
  { k: "sensitive", label: "It's sensitive: health, bank or card details, IRD numbers, ID documents, or private messages" },
  { k: "encrypted", label: "It was protected, for example encrypted, and the key wasn't lost too" },
  { k: "contained", label: "It was got back or deleted before anyone could misuse it" },
];

export const RECIPIENTS: { k: BreachFacts["recipient"]; label: string }[] = [
  { k: "trusted", label: "A known, trusted person (such as the wrong supplier), who confirms they've deleted it" },
  { k: "unknown", label: "Someone unknown, or a hacker" },
];

export function mustNotify(f: BreachFacts): { notify: boolean; head: string; why: string; sources: LawSourceId[] } {
  if (!f.personal)
    return { notify: false, head: "Not a privacy breach", why: "The Privacy Act protects information about identifiable people. Losing other business information isn't a privacy breach, though it may matter for other reasons.", sources: ["privNotifiable"] };
  if (f.encrypted)
    return { notify: false, head: "Probably not notifiable", why: "Information protected by a security measure such as encryption is unlikely to cause serious harm (s 113(e)). Record the breach and why you decided it wasn't notifiable.", sources: ["privHarm", "privOffence"] };
  if (f.contained && f.recipient === "trusted")
    return { notify: false, head: "Probably not notifiable", why: "It was contained quickly and the person who got it is trusted and has deleted it, which reduces the risk (s 113(a) and (d)). Record what happened and why you decided it wasn't notifiable.", sources: ["privHarm", "privOffence"] };
  if (f.sensitive || f.recipient === "unknown")
    return { notify: true, head: "Notify: the Privacy Commissioner and the people affected", why: `It's reasonable to believe serious harm is likely: the information ${f.sensitive ? "is sensitive" : "is in unknown hands"}${f.sensitive && f.recipient === "unknown" ? " and is in unknown hands" : ""}. Notify the Commissioner and each affected person as soon as practicable. Failing to notify the Commissioner is an offence (fine up to $10,000).`, sources: ["privNotifiable", "privNotifyComm", "privNotifyPeople", "privOffence", "breachGuide"] };
  return { notify: false, head: "A judgement call: probably not notifiable", why: "The information isn't sensitive and went to a known person, so serious harm is less likely, but it wasn't contained. Weigh the s 113 factors, ask the person to delete it, and record your decision; if in doubt, ask the Privacy Commissioner's office.", sources: ["privHarm", "breachGuide"] };
}

/* ───────────── Part 12 · where does a creditor rank? (Companies Act 1993, s 312 and Schedule 7) ───────────── */

/** Pop-Up Events Ltd owes Kōwhai $920 for catering (invoice INV-0003) and goes into liquidation; its other figures are assumed */
export const POPUP = {
  liquidator: 15_000,
  employees: 12_000,
  tax: 18_000,
  bank: 60_000,
  unsecured: 80_000,
  kowhai: 920,
} as const;

export type RankKey = "bank-equipment" | "liquidator" | "employees" | "tax" | "bank-stock" | "unsecured";

export interface RankRow { k: RankKey; label: string; claim: number; paid: number; sources: LawSourceId[] }

/**
 * Who gets what, in order. Its bank holds a general security agreement over everything.
 * Equipment goes to the bank first. Preferential claims are paid from what's left over, then from stock and debtors
 * ahead of the bank (Schedule 7, clause 2(1)(b)). The bank's shortfall then ranks with the unsecured creditors.
 */
export function liquidation(equipment: number, stockAndDebtors: number) {
  const c = POPUP;
  const bankFromEquipment = Math.min(c.bank, equipment);
  let free = equipment - bankFromEquipment;
  let stock = stockAndDebtors;
  const pay = (claim: number) => {
    const fromFree = Math.min(claim, free);
    free -= fromFree;
    const fromStock = Math.min(claim - fromFree, stock);
    stock -= fromStock;
    return fromFree + fromStock;
  };
  const liquidator = pay(c.liquidator), employees = pay(c.employees), tax = pay(c.tax);
  // the bank's security over stock and debtors comes after the preferential claims
  const bankFromStock = Math.min(c.bank - bankFromEquipment, stock);
  stock -= bankFromStock;
  // what's left is shared by the unsecured creditors, including the bank's shortfall
  const shortfall = c.bank - bankFromEquipment - bankFromStock;
  const pool = free + stock;
  const unsecuredClaims = c.unsecured + shortfall;
  const centsInDollar = unsecuredClaims ? Math.min(1, pool / unsecuredClaims) : 1;
  const rows: RankRow[] = [
    { k: "bank-equipment", label: "Its bank, from the equipment it holds security over", claim: c.bank, paid: bankFromEquipment, sources: ["ppsaPriority"] },
    { k: "liquidator", label: "The liquidator's fees and costs", claim: c.liquidator, paid: liquidator, sources: ["coPreferential", "coSchedule7"] },
    { k: "employees", label: "Employees: unpaid wages (last 4 months), holiday pay, KiwiSaver", claim: c.employees, paid: employees, sources: ["coSchedule7"] },
    { k: "tax", label: "Inland Revenue: GST and PAYE", claim: c.tax, paid: tax, sources: ["coSchedule7"] },
    { k: "bank-stock", label: "Its bank, from stock and debtors (after the preferential claims)", claim: c.bank - bankFromEquipment, paid: bankFromStock, sources: ["coSchedule7"] },
    { k: "unsecured", label: `Unsecured creditors, including Kōwhai${shortfall > 0 ? " and the bank's shortfall" : ""}`, claim: unsecuredClaims, paid: Math.min(pool, unsecuredClaims), sources: ["coSchedule7"] },
  ];
  return { rows, centsInDollar, kowhai: Math.round(c.kowhai * centsInDollar), shortfall, surplus: Math.max(0, pool - unsecuredClaims) };
}
