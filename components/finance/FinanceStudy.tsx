"use client";

import { FIN_GLOSSARY, type FinCategory } from "@/data/finance/glossary";
import { FIN_DRILLS, FIN_DRILL_GROUPS } from "@/data/finance/drills";
import { maskTerm } from "@/data/study/drills";
import { makeDeck } from "@/components/study/deck";
import { Study } from "@/components/study/Study";

export const FIN_TOPICS: Record<FinCategory, { icon: string; title: string; about: string }> = {
  time: { icon: "⏳", title: "Money over time", about: "The time value of money, simple and compound interest, present and future value, discount rates, annuities and perpetuities." },
  rates: { icon: "🏦", title: "Loans and rates", about: "Loan schedules, stated and effective rates, flat rates." },
  appraisal: { icon: "🧮", title: "Investment appraisal", about: "Payback, NPV, the required return, IRR and the NPV profile, relevant cash flows, the depreciation tax shield, sensitivity analysis." },
  choosing: { icon: "⚖️", title: "Choosing between projects", about: "Mutually exclusive projects, equivalent annual cost, the profitability index, capital rationing, real options." },
  risk: { icon: "🎲", title: "Risk and return", about: "Average return, standard deviation, the risk premium, correlation, diversification, specific and market risk." },
  lending: { icon: "🏦", title: "How businesses borrow", about: "The five Cs, general security agreements, the PPSR, personal guarantees, term loans, overdrafts, invoice finance, merchant cash advances." },
  debt: { icon: "📐", title: "Managing debt", about: "Fixed and floating rates, break fees, covenants, interest cover, debt-to-equity, gearing, the after-tax cost of debt." },
  cash: { icon: "💧", title: "Cash and working capital", about: "The cash conversion cycle, stock, debtor and creditor days, trade credit, cash runway, overtrading, cash buffers." },
  valuing: { icon: "🏷️", title: "Valuing, buying and selling", about: "Normalised profit, earnings multiples, DCF valuation, enterprise value, goodwill, due diligence, earn-outs, vendor finance, restraints of trade, share and asset sales, purchase price allocation." },
  funding: { icon: "🤝", title: "Leasing and raising money", about: "Finance and operating leases, lease terms, equity finance, dilution, implied valuation, angels, venture capital, crowdfunding, wholesale investors." },
  markets: { icon: "📜", title: "Bonds and shares", about: "Primary and secondary markets, bonds, coupons, yield to maturity, interest rate risk, the yield curve, credit ratings and spreads, the dividend discount model, P/E ratios, IPOs and underpricing." },
  portfolios: { icon: "📊", title: "Portfolios and market efficiency", about: "The efficient frontier, CAPM and beta, factor models, value and momentum, efficient markets, index funds, alpha, the Sharpe ratio, overconfidence, the disposition effect, herding." },
  structure: { icon: "⚖️", title: "Capital structure and payout", about: "WACC, the cost of equity, Modigliani–Miller, the interest tax shield, financial distress, trade-off and pecking order theories, share buybacks, agency costs." },
  derivatives: { icon: "🛡️", title: "Risk management and derivatives", about: "Hedging and speculation, forwards, futures, interest rate swaps, calls and puts, strike prices and premiums, payoff diagrams, put–call parity, the binomial model, Black–Scholes." },
};

/** Finance's deck: its own save keys, so its progress is separate from the other courses' */
export const FIN_DECK = makeDeck({
  course: "finance",
  storageKey: "fin-study-v1",
  settingsKey: "fin-study-settings-v1",
  fileName: "kowhai-finance-progress",
  glossary: FIN_GLOSSARY,
  topics: FIN_TOPICS,
  topicOrder: Object.keys(FIN_TOPICS),
  parts: { 1: "1 · Time value", 2: "2 · Investment", 3: "3 · Risk", 4: "4 · Borrowing", 5: "5 · Cash", 6: "6 · Funding", 7: "7 · Valuing", 8: "8 · Bonds & shares", 9: "9 · Portfolios", 10: "10 · Structure", 11: "11 · Derivatives" },
  aids: [],
  aidGroups: {},
  aidPart: () => 1,
  aidsForTerm: () => [],
  drills: FIN_DRILLS,
  drillGroups: FIN_DRILL_GROUPS,
  mask: maskTerm,
  exampleLabel: "💡 Example: ",
  exampleWords: "an example",
  drillsIntro: "Questions marked straight away, with the working for every answer. Numbers are made fresh each time, so there's always a new set.",
  exercises: [],
});

export function FinanceStudy() {
  return <Study deck={FIN_DECK} />;
}
