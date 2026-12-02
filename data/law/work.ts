/**
 * Parts 7–8's rules as functions, used by the "Employee or contractor?", "Was the dismissal fair?" and
 * "Is it notifiable?" tools. Each answer names the sections it comes from. Tested in tests/law-course.test.ts.
 */
import type { LawSourceId } from "./sources";

/* ───────────── Part 7 · employee or contractor? (Employment Relations Act 2000, s 6) ───────────── */

export type GatewayKey = "written" | "otherWork" | "noSetTimes" | "canDecline" | "advice";

/** the gateway test's criteria (s 6(7)), all of which must be met */
export const GATEWAY: { k: GatewayKey; ask: string }[] = [
  { k: "written", ask: "A written agreement says they're an independent contractor (or not an employee)" },
  { k: "otherWork", ask: "They're free to work for others, except while working for you" },
  { k: "noSetTimes", ask: "They don't have to work, or be available, at set times or days or for a minimum period (or they can subcontract the work)" },
  { k: "canDecline", ask: "You can't end the arrangement because they turn down extra work" },
  { k: "advice", ask: "They had a reasonable chance to get independent advice before agreeing" },
];

export type Gateway = Record<GatewayKey, boolean>;

export function workerStatus(g: Gateway): { contractor: boolean | null; why: string; sources: LawSourceId[] } {
  const missing = GATEWAY.filter((c) => !g[c.k]);
  if (!missing.length)
    return { contractor: true, why: "Every gateway criterion is met, so they're a specified contractor, not an employee, from 21 February 2026.", sources: ["eraEmployee", "contractorGuide"] };
  return {
    contractor: null,
    why: `The gateway test isn't met (${missing.length} criterion${missing.length > 1 ? "s" : ""} missing), so the common law test decides: the real nature of the relationship, looking at control, integration into the business, the parties' intention and who bears the economic risk. A \"contractor\" label doesn't decide it.`,
    sources: ["eraEmployee", "contractorGuide", "uber"],
  };
}

/* ───────────── Part 7 · was the dismissal fair? (ss 67B, 103A, 113A) ───────────── */

export type StepKey = "investigated" | "raised" | "respond" | "considered";

/** the s 103A(3) factors, as steps an employer takes before dismissing */
export const STEPS: { k: StepKey; label: string }[] = [
  { k: "investigated", label: "Investigated the concerns properly (for the size of the business)" },
  { k: "raised", label: "Told the employee what the concerns were" },
  { k: "respond", label: "Gave them a real chance to respond (with a support person if they wanted)" },
  { k: "considered", label: "Genuinely considered their explanation before deciding" },
];

export interface DismissalFacts {
  steps: Record<StepKey, boolean>;
  /** a valid trial period, and notice given before it ended */
  trial: boolean;
  /** annual remuneration of $200,000 or more (the s 113B threshold) */
  highEarner: boolean;
}

export function dismissalCheck(f: DismissalFacts): { risk: "low" | "high" | "barred"; why: string; sources: LawSourceId[] } {
  if (f.trial)
    return { risk: "barred", why: "Notice was given within a valid trial period, so the employee can't bring a grievance for unjustified dismissal. Other grievances (discrimination, harassment) are still open.", sources: ["eraTrial", "eraTrialEffect"] };
  if (f.highEarner)
    return { risk: "barred", why: "At $200,000 a year or more, the employee can't bring a grievance for unjustified dismissal (unless the agreement keeps that right). Other grievances are still open.", sources: ["eraHighEarners", "eraThreshold", "eraChangesGuide"] };
  const missed = STEPS.filter((s) => !f.steps[s.k]);
  if (!missed.length)
    return { risk: "low", why: "A fair process: what a fair and reasonable employer could have done, provided the reason itself was good enough. Small slips in process don't make it unjustified if they didn't treat the employee unfairly.", sources: ["eraJustification"] };
  return {
    risk: "high",
    why: `Missing: ${missed.map((s) => s.label.toLowerCase()).join("; ")}. A fair and reasonable employer would usually do these, so the dismissal is at real risk of being unjustified, with remedies such as lost wages and compensation (reduced if the employee contributed).`,
    sources: ["eraJustification", "eraRemedies", "eraContribution"],
  };
}

/* ───────────── Part 8 · is it notifiable? (Health and Safety at Work Act 2015, ss 23–25, 56) ───────────── */

export const EVENTS: { k: string; label: string; notifiable: boolean; why: string; sources: LawSourceId[] }[] = [
  { k: "burn", label: "A barista's serious burn from the steam wand, treated at the hospital emergency department", notifiable: true,
    why: "A serious burn needing immediate treatment (not first aid) is a notifiable injury.", sources: ["hswaNotifiableInjury", "hswaNotifiableEvent"] },
  { k: "cut", label: "A small cut from a knife, fixed with a plaster from the first aid kit", notifiable: false,
    why: "First aid only: not a notifiable injury. Record it in your own incident register.", sources: ["hswaNotifiableInjury"] },
  { k: "laceration", label: "A deep cut from the slicer, needing stitches at the medical centre straight away", notifiable: true,
    why: "Serious lacerations needing immediate treatment are a notifiable injury.", sources: ["hswaNotifiableInjury", "hswaNotifiableEvent"] },
  { k: "gas", label: "A gas leak from the oven, and the café is evacuated, but no one is hurt", notifiable: true,
    why: "An escape of gas exposing people to a serious risk is a notifiable incident, even with no injury.", sources: ["hswaNotifiableIncident", "hswaNotifiableEvent"] },
  { k: "customer", label: "A customer trips over a mop bucket and is admitted to hospital with a broken hip", notifiable: true,
    why: "Admission to hospital for immediate treatment, arising from the work, is a notifiable injury, and customers count.", sources: ["hswaNotifiableInjury", "hswaNotifiableEvent"] },
  { k: "sprain", label: "A kitchen hand twists an ankle and sees a GP two days later", notifiable: false,
    why: "Not one of the listed injuries, and no immediate treatment or hospital admission: not notifiable, though ACC covers it.", sources: ["hswaNotifiableInjury"] },
];

export const notifySteps: LawSourceId[] = ["hswaNotify", "hswaPreserve", "hswaRecords"];
