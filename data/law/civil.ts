/**
 * Parts 9–10's rules as functions, used by the "Can they claim in negligence?" and "Who gets the goods?" tools.
 * Each answer names the sources it comes from. Tested in tests/law-course.test.ts.
 */
import type { LawSourceId } from "./sources";

/* ───────────── Part 9 · can they claim in negligence? ───────────── */

export type Harm = "injury" | "property" | "economic";

export const HARMS: { k: Harm; label: string; example: string }[] = [
  { k: "injury", label: "A personal injury", example: "A customer burns their hand on a coffee cup with a loose lid." },
  { k: "property", label: "Damage to property", example: "A shelf falls and smashes a customer's laptop." },
  { k: "economic", label: "Money lost, with no injury or damage", example: "Kōwhai relies on a valuer's careless report and overpays for a second site." },
];

export type ElementKey = "duty" | "breach" | "caused";

export const NEGLIGENCE: { k: ElementKey; label: string }[] = [
  { k: "duty", label: "A duty of care: the harm was reasonably foreseeable and the parties were close enough (for advice, the adviser took responsibility for it)" },
  { k: "breach", label: "Breach: they fell below the care a reasonable person would take" },
  { k: "caused", label: "Caused: the breach caused the harm, and the kind of harm was foreseeable" },
];

export interface NegligenceFacts { harm: Harm; elements: Record<ElementKey, boolean> }

export function negligenceClaim(f: NegligenceFacts): { claim: boolean; why: string; sources: LawSourceId[] } {
  if (f.harm === "injury")
    return { claim: false, why: "ACC covers the injury, so no one can sue for compensation for it. Exemplary damages remain for outrageous conduct, and property damaged in the same accident can still be claimed.", sources: ["accBar", "accExemplary"] };
  const missing = NEGLIGENCE.filter((e) => !f.elements[e.k]);
  if (missing.length)
    return { claim: false, why: `No claim: negligence needs all three elements, and ${missing.map((e) => e.k === "duty" ? "a duty of care" : e.k === "breach" ? "a breach" : "causation").join(" and ")} ${missing.length > 1 ? "are" : "is"} missing.`, sources: f.harm === "economic" ? ["grange"] : ["donoghue"] };
  return {
    claim: true,
    why: f.harm === "economic"
      ? "A claim in negligence for pure economic loss: the adviser assumed responsibility for the advice and the claimant relied on it. These claims are harder to establish than for physical damage."
      : "A claim in negligence: damages to put the claimant where they'd have been, such as the cost of repairing or replacing the property.",
    sources: f.harm === "economic" ? ["grange"] : ["donoghue", "olaDuty"],
  };
}

/* ───────────── Part 10 · who gets the goods? (Personal Property Securities Act 1999) ───────────── */

export type Registration = "none" | "after" | "before";

export const REGISTRATIONS: { k: Registration; label: string }[] = [
  { k: "none", label: "Never registered its retention of title on the PPSR" },
  { k: "after", label: "Registered, but after Kōwhai received the beans" },
  { k: "before", label: "Registered before Kōwhai received the beans" },
];

/** Harbour Bank registered its general security agreement in April 2026, before any of this */
export function whoGetsTheGoods(r: Registration): { winner: "supplier" | "bank"; why: string; sources: LawSourceId[] } {
  if (r === "before")
    return { winner: "supplier", why: "The supplier's retention of title is a purchase money security interest in inventory, perfected before Kōwhai got the beans, so it beats Harbour Bank's earlier general security.", sources: ["ppsaPmsi", "ppsaPerfect", "ppsrGuide"] };
  if (r === "after")
    return { winner: "bank", why: "Both are registered, but the supplier missed the super-priority (it registered after Kōwhai had the beans), so the usual rule applies: first registered wins, and Harbour Bank registered first.", sources: ["ppsaPriority", "ppsaPmsi"] };
  return { winner: "bank", why: "An unregistered retention of title is unperfected, and a perfected security interest beats an unperfected one: the bank takes the beans, and the supplier is an unsecured creditor for the price.", sources: ["ppsaPriority", "ppsaInterest", "ppsrGuide"] };
}
