/**
 * Parts 5–6's rules as functions, used by the "Can we cancel?" and "What can the customer claim?" tools.
 * Each answer names the sections it comes from. Tested in tests/law-course.test.ts.
 */
import type { LawSourceId } from "./sources";

/* ───────────── Part 5 · can we cancel? (Contract and Commercial Law Act 2017, ss 36–38) ───────────── */

export type Problem = "repudiation" | "misrepresentation" | "breach" | "coming";

export const PROBLEMS: { k: Problem; label: string; example: string }[] = [
  { k: "repudiation", label: "They've said they won't perform", example: "The roaster emails: \"We're not supplying you any more.\"" },
  { k: "misrepresentation", label: "They misled us into the contract", example: "The machine supplier said it makes 300 coffees an hour; it makes 150." },
  { k: "breach", label: "They've broken a term", example: "The beans arrive a day late." },
  { k: "coming", label: "It's clear they will break a term", example: "The fit-out builder admits it can't finish before opening day." },
];

export interface CancelFacts {
  problem: Problem;
  /** the parties agreed (expressly or impliedly) that the representation or term was essential */
  essential: boolean;
  /** its effect substantially reduces the benefit, increases the burden, or makes the contract substantially different */
  substantial: boolean;
  /** carried on with the contract after finding out */
  affirmed: boolean;
}

export function canCancel(f: CancelFacts): { cancel: boolean; why: string; sources: LawSourceId[] } {
  if (f.affirmed)
    return { cancel: false, why: "Having carried on with the contract knowing of the problem, you've affirmed it, and lost the right to cancel. You can still claim damages.", sources: ["cclaAffirm", "cclaMisrepDamages"] };
  if (f.problem === "repudiation")
    return { cancel: true, why: "They've made clear they won't perform: that's repudiation, and you can cancel. Tell them you're cancelling; it takes effect when they know.", sources: ["cclaRepudiation", "cclaCancelNotice"] };
  if (f.essential || f.substantial)
    return {
      cancel: true,
      why: `${f.essential ? "The parties agreed it was essential" : "Its effect on you is substantial"}, so you can cancel. Tell them; cancellation takes effect when they know, and you can claim damages as well.`,
      sources: ["cclaCancel", "cclaCancelNotice", ...(f.problem === "misrepresentation" ? (["cclaMisrepDamages"] as const) : [])],
    };
  return {
    cancel: false,
    why: "Not essential, and not substantial in its effect: you can't cancel. The contract continues, but you can claim damages for your loss.",
    sources: ["cclaCancel", ...(f.problem === "misrepresentation" ? (["cclaMisrepDamages"] as const) : [])],
  };
}

/* ───────────── Part 6 · what can the customer claim? (Consumer Guarantees Act 1993) ───────────── */

export type Fault = "minor" | "substantial" | "changeMind" | "misuse" | "knew";

export const FAULTS: { k: Fault; label: string }[] = [
  { k: "minor", label: "A fault that can be fixed (a cracked lid, a wobbly leg)" },
  { k: "substantial", label: "A serious fault: unsafe, or a reasonable customer wouldn't have bought it knowing" },
  { k: "changeMind", label: "Nothing's wrong: they've changed their mind" },
  { k: "misuse", label: "They damaged it by misusing it" },
  { k: "knew", label: "The fault was pointed out before they bought it" },
];

export interface ClaimFacts {
  /** bought for personal, domestic or household use (not to resell or for a business) */
  consumer: boolean;
  /** a business buyer that agreed in writing to exclude the Act, where that's fair and reasonable */
  contractedOut: boolean;
  fault: Fault;
}

export function cgaClaim(f: ClaimFacts): { remedy: string; sources: LawSourceId[] } {
  if (!f.consumer)
    return { remedy: "The Act protects consumers: it doesn't apply to goods of a kind not ordinarily bought for personal use, or bought to resell. Look to the contract, and the Fair Trading Act if they were misled.", sources: ["cgaGuide", "ftaMisleading"] };
  if (f.contractedOut)
    return { remedy: "Two businesses agreed in writing that the Act wouldn't apply. That's allowed between businesses in trade if it's fair and reasonable, so the contract's terms govern.", sources: ["cgaContractOut"] };
  switch (f.fault) {
    case "changeMind":
      return { remedy: "Nothing: the guarantees cover faults, not a change of mind. Any refund is the shop's goodwill or its own policy.", sources: ["cgaGuide"] };
    case "misuse":
    case "knew":
      return { remedy: `No claim: the guarantee isn't failed when ${f.fault === "misuse" ? "the damage comes from misuse" : "the fault was pointed out before purchase"}.`, sources: ["cgaGuide", "cgaQualityMeaning"] };
    case "minor":
      return { remedy: "The supplier chooses to repair, replace or refund, within a reasonable time. Only if it refuses or fails can the customer get it fixed elsewhere at the supplier's cost, or reject it.", sources: ["cgaQuality", "cgaGoodsRemedies"] };
    case "substantial":
      return { remedy: "The customer chooses: reject the goods for a refund or replacement, or keep them and claim the drop in value. Plus any reasonably foreseeable loss.", sources: ["cgaGoodsRemedies", "cgaSubstantial"] };
  }
}
