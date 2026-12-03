import { describe, expect, it } from "vitest";
import { GLOSSARY } from "@/data/glossary";
import { ECON_GLOSSARY } from "@/data/economics/glossary";
import { MGMT_GLOSSARY } from "@/data/management/glossary";
import { FIN_GLOSSARY } from "@/data/finance/glossary";
import { LAW_GLOSSARY } from "@/data/law/glossary";

/**
 * The card writing standard (docs/STUDY-GUIDE.md, W1): a card makes you recall one idea, so it says no more than that.
 * The answer is at most 20 words, the example 25 and the common mistake 20. Everything else goes in the full explanation (body).
 * Words are counted as you read them: a [[link|label]] counts its label, and ** bold marks don't count.
 */
export const LIMITS = { short: 20, example: 25, mistake: 20 } as const;

/** cards that truly can't be shorter, each with its reason. Keep this list short. */
const ALLOW: Record<string, string> = {};

export function words(s?: string): number {
  if (!s) return 0;
  return s
    .replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, "$1")
    .replace(/\[\[(?:[\w-]+:)?([^\]]*)\]\]/g, "$1")
    .replace(/\*\*/g, "")
    .split(/\s+/)
    .filter(Boolean).length;
}

const COURSES = { accounting: GLOSSARY, economics: ECON_GLOSSARY, management: MGMT_GLOSSARY, finance: FIN_GLOSSARY, law: LAW_GLOSSARY };

describe("card writing standard", () => {
  for (const [course, deck] of Object.entries(COURSES)) {
    it(`${course}: every card is within the word limits`, () => {
      const over = deck.flatMap((e) =>
        (Object.keys(LIMITS) as (keyof typeof LIMITS)[])
          .filter((f) => words(e[f]) > LIMITS[f] && !ALLOW[`${course}:${e.key}`])
          .map((f) => `${e.key} ${f}: ${words(e[f])} words (limit ${LIMITS[f]})`),
      );
      expect(over).toEqual([]);
    });
  }

  it("the counter reads links and bold as a reader sees them", () => {
    expect(words("Recorded as [[drawings]] against **her** [[accounting:equity|current account]].")).toBe(7);
  });
});
