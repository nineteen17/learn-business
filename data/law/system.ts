/**
 * Part 1's rules as functions, for the tools and drills: which forum hears a claim, and when a claim runs out of time.
 * Each result names the sections it comes from (data/law/sources.ts). Tested in tests/law-course.test.ts.
 */
import type { LawSourceId } from "./sources";

/** limits in the Acts, read 2 December 2026 */
export const LIMITS = {
  disputesTribunal: 60_000, // Disputes Tribunal Act 1988 s 10(3)
  districtCourt: 350_000, // District Court Act 2016 s 74
  moneyYears: 6, // Limitation Act 2010 s 11(1)
  lateKnowledgeYears: 3, // s 11(3)(a)
  longstopYears: 15, // s 11(3)(b)
  grievanceDays: 90, // Employment Relations Act 2000 s 114 (employee notification period)
  harassmentMonths: 12, // s 114, for sexual harassment (s 103(1)(d))
};

export type DisputeKind = "contract" | "property" | "employment" | "injury";
export const DISPUTE_KINDS: { k: DisputeKind; label: string; example: string }[] = [
  { k: "contract", label: "A contract", example: "A supplier hasn't paid back a deposit; a customer hasn't paid a catering invoice." },
  { k: "property", label: "Damage to property", example: "A delivery van backs into the café's outdoor furniture." },
  { k: "employment", label: "An employment problem", example: "A former barista says she was unjustifiably dismissed." },
  { k: "injury", label: "A personal injury", example: "A customer burns their hand on a coffee." },
];

export interface ForumAnswer {
  forum: string;
  why: string;
  /** a cheaper or quicker place that can also hear it, if any */
  also?: string;
  sources: LawSourceId[];
}

const $k = (n: number) => `$${n.toLocaleString("en-NZ")}`;

/** where a claim of this kind and size starts */
export function forum(kind: DisputeKind, amount: number): ForumAnswer {
  if (kind === "employment")
    return { forum: "Employment Relations Authority", why: "Employment relationship problems go to the Authority whatever the amount: it has exclusive jurisdiction.", sources: ["eraJurisdiction"] };
  if (kind === "injury")
    return { forum: "ACC, not a court", why: "No one can sue for damages for a personal injury that ACC covers. The customer claims from ACC instead; damage to their property can still be claimed.", sources: ["accBar"] };
  if (amount <= LIMITS.disputesTribunal)
    return { forum: "Disputes Tribunal", why: `Contract claims, and claims for damage to property, of up to ${$k(LIMITS.disputesTribunal)} can go to the Disputes Tribunal: informal, cheap, and no lawyers.`, also: "The District Court can also hear it, at more cost.", sources: ["dtJurisdiction", "dcCivil"] };
  if (amount <= LIMITS.districtCourt)
    return { forum: "District Court", why: `Above the Tribunal's ${$k(LIMITS.disputesTribunal)} limit and up to ${$k(LIMITS.districtCourt)}, a civil claim goes to the District Court.`, also: "Or claim only $60,000 (giving up the rest) to use the Tribunal.", sources: ["dcCivil", "dtJurisdiction"] };
  return { forum: "High Court", why: `Above ${$k(LIMITS.districtCourt)}, a civil claim goes to the High Court, which can hear a claim of any size.`, sources: ["hcJurisdiction", "dcCivil"] };
}

/* ───────────── deadlines ───────────── */

export type ClaimKind = "money" | "grievance" | "harassment";

const iso = (d: Date) => d.toISOString().slice(0, 10);
const parse = (s: string) => new Date(`${s}T00:00:00Z`);
export const addYears = (s: string, n: number) => { const d = parse(s); d.setUTCFullYear(d.getUTCFullYear() + n); return iso(d); };
export const addMonths = (s: string, n: number) => { const d = parse(s); d.setUTCMonth(d.getUTCMonth() + n); return iso(d); };
export const addDays = (s: string, n: number) => { const d = parse(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };

export interface Deadline {
  /** the last day to file (money claims) or raise the grievance */
  lastDay: string;
  rule: string;
  sources: LawSourceId[];
}

/**
 * The last safe day. A money claim filed 6 years or more after the act can be defended, so the last safe day
 * is the day before the 6th anniversary; with late knowledge, the day before 3 years from it, but never past 15 years.
 * A grievance period "begins with" the date of the action, so 90 days ends 89 days after it.
 */
export function deadline(kind: ClaimKind, event: string, learned?: string): Deadline {
  if (kind === "grievance") {
    const from = learned && learned > event ? learned : event;
    return { lastDay: addDays(from, LIMITS.grievanceDays - 1), rule: `90 days, starting on the day of the action (or the day the employee learned of it, if later).`, sources: ["eraGrievance"] };
  }
  if (kind === "harassment") {
    const from = learned && learned > event ? learned : event;
    return { lastDay: addDays(addMonths(from, LIMITS.harassmentMonths), -1), rule: "12 months for a sexual harassment grievance, from the action or from learning of it.", sources: ["eraGrievance"] };
  }
  const primary = addDays(addYears(event, LIMITS.moneyYears), -1);
  if (!learned || learned <= event) return { lastDay: primary, rule: "6 years from the act or omission: file before the 6th anniversary.", sources: ["limMoney"] };
  const late = addDays(addYears(learned, LIMITS.lateKnowledgeYears), -1);
  const longstop = addDays(addYears(event, LIMITS.longstopYears), -1);
  const lastDay = [primary, late < longstop ? late : longstop].sort().at(-1)!;
  const rule = lastDay === primary
    ? "6 years from the act still gives longer than 3 years from the late knowledge date, so the 6 years applies."
    : late < longstop ? "Learned of it late: 3 years from the late knowledge date." : "Learned of it late, but no claim can be brought 15 years or more after the act (the longstop).";
  return { lastDay, rule, sources: ["limMoney", "limLate"] };
}
