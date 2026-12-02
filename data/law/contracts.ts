/**
 * Part 4's rule as a function: the elements of a binding contract, each with the source that sets it.
 * Used by the "Is it a contract?" tool and tested in tests/law-course.test.ts.
 */
import type { LawSourceId } from "./sources";

export type ElementKey = "offer" | "acceptance" | "consideration" | "intention" | "certainty" | "capacity" | "formality";

export const ELEMENTS: { k: ElementKey; ask: string; ifNot: string; sources: LawSourceId[] }[] = [
  { k: "offer", ask: "Did someone make a definite offer (not just a menu, price list or advert inviting offers)?",
    ifNot: "No offer yet: a displayed price is usually an invitation to make an offer. The customer offers; the seller accepts.", sources: ["contractsGuide", "boots"] },
  { k: "acceptance", ask: "Was the offer accepted, unconditionally, and the acceptance communicated?",
    ifNot: "No contract until acceptance is communicated to the person who made the offer (an email counts when it's received). A reply that changes the terms is a counter-offer, not an acceptance.", sources: ["ngoiWen", "cclaAcceptance", "cclaReceipt"] },
  { k: "consideration", ask: "Does each side give something in return (a price, a promise, work), or is the promise made by deed?",
    ifNot: "A promise of something for nothing isn't a contract: there's no consideration. Make it a deed if it should bind.", sources: ["contractsGuide", "abjZyt", "plaDeed"] },
  { k: "intention", ask: "Did both sides intend to be legally bound?",
    ifNot: "Without an intention to be legally bound (a social promise, a deal expressly \"subject to contract\"), there's no contract.", sources: ["contractsGuide"] },
  { k: "certainty", ask: "Are the essential terms agreed (what's supplied, and the price or how it's worked out)?",
    ifNot: "If the essential terms aren't agreed, there's nothing certain enough to enforce: the parties are still negotiating.", sources: ["contractsGuide"] },
  { k: "capacity", ask: "Can both sides contract: adults (or a minor's employment), or a company acting through someone with its authority?",
    ifNot: "A minor's contract can't be enforced against the minor (an employment contract is the exception), and a company is bound only by someone acting with its authority.", sources: ["cclaMinors", "cclaMinorsService", "coContracting"] },
  { k: "formality", ask: "If it's a guarantee or a contract to sell land: is it in writing and signed?",
    ifNot: "A guarantee, or a contract to sell land, must be in writing and signed (an electronic signature can count). Most other contracts can be oral.", sources: ["plaGuarantee", "plaLand", "cclaSignature"] },
];

export type Answers = Record<ElementKey, boolean>;

export function contractCheck(a: Answers) {
  const missing = ELEMENTS.filter((e) => !a[e.k]);
  return { binding: missing.length === 0, missing };
}
