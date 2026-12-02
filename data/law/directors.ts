/**
 * Part 3's figures and rules: Kōwhai's dividend against the solvency test (from the year 2 books,
 * through the Finance course's KOWHAI_DIVIDEND), and the ways a director can become personally liable.
 * Tested in tests/law-course.test.ts.
 */
import { KOWHAI_DIVIDEND } from "@/data/finance/structure";
import type { LawSourceId } from "./sources";

export const DIVIDEND = KOWHAI_DIVIDEND;

/** the two limbs of the solvency test (Companies Act 1993, s 4), straight after a distribution */
export function solvencyAfter(cash: number, d = DIVIDEND) {
  const assets = d.assets - cash, bankAfter = d.bank - cash;
  return {
    assets, liabilities: d.liabilities, surplus: assets - d.liabilities,
    balanceSheet: assets > d.liabilities,
    /** a simple proxy for "able to pay its debts as they become due": cash on hand covers the debts due within a year */
    bankAfter, current: d.current, liquidity: bankAfter >= d.current,
  };
}

export type LiabilityKey = "guarantee" | "insolvent" | "certificate" | "paye" | "safety" | "conflict";

export const LIABILITY: { k: LiabilityKey; ask: string; exposure: string; sources: LawSourceId[] }[] = [
  { k: "guarantee", ask: "I signed a personal guarantee for the company's loan or lease",
    exposure: "If the company defaults, the lender or landlord can recover the guaranteed debt from you personally. It's your own promise, so limited liability doesn't help.",
    sources: ["plaGuarantee"] },
  { k: "insolvent", ask: "The company kept trading and taking on debts when it couldn't pay them",
    exposure: "Reckless trading (s 135) and taking on obligations without reasonable grounds to believe they'll be met (s 136). In a liquidation, the court can order you to contribute to the company's assets (s 301), as in Debut Homes and Mainzeal.",
    sources: ["coReckless", "coObligations", "coCourtOrders"] },
  { k: "certificate", ask: "I signed a solvency certificate for a dividend without reasonable grounds",
    exposure: "If the company didn't pass the solvency test, you're personally liable to repay whatever of the dividend can't be recovered from the shareholders (s 56).",
    sources: ["coDistributions", "coRecover"] },
  { k: "paye", ask: "PAYE was deducted from wages but used to pay other bills instead of Inland Revenue",
    exposure: "PAYE deducted is held in trust for the Crown: it was never the company's money to spend. Letting the company use it to keep trading while it can't pay is a classic sign of reckless trading.",
    sources: ["taaPayeTrust", "coReckless"] },
  { k: "safety", ask: "The company has workers, and I'm a director",
    exposure: "As an officer, you must exercise due diligence to make sure the company meets its health and safety duties. It's a duty of your own, with its own penalties (Part 8).",
    sources: ["hswaOfficer", "hswaOfficerMeaning"] },
  { k: "conflict", ask: "The company did a deal with me (or my family trust) that I didn't disclose",
    exposure: "You had to enter it in the interests register and tell the board (s 140). The company can avoid the deal within 3 months of its disclosure to shareholders, unless it got fair value (s 141), and the breach can lead to a court order in a liquidation.",
    sources: ["coDisclose", "coAvoid", "coCourtOrders"] },
];
