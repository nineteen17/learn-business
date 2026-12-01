"use client";

import { ECON_GLOSSARY, type EconCategory } from "@/data/economics/glossary";
import { ECON_DRILLS, ECON_DRILL_GROUPS } from "@/data/economics/drills";
import { maskTerm } from "@/data/study/drills";
import { makeDeck } from "@/components/study/deck";
import { Study } from "@/components/study/Study";

export const ECON_TOPICS: Record<EconCategory, { icon: string; title: string; about: string }> = {
  thinking: { icon: "🧠", title: "Thinking like an economist", about: "Scarcity, opportunity cost, the margin, incentives, models, positive vs normative." },
  markets: { icon: "⚖️", title: "Supply and demand", about: "Demand and supply, shifts vs movements, equilibrium, prices as signals." },
  elasticity: { icon: "📏", title: "Elasticity", about: "How strongly buyers and sellers respond to prices, and what that does to revenue." },
  welfare: { icon: "🎁", title: "Surplus, taxes, price rules and trade", about: "Consumer and producer surplus, deadweight loss, who pays a tax, price controls, tariffs." },
  costs: { icon: "🏭", title: "Production and costs", about: "Short and long run, diminishing returns, fixed, variable, average and marginal cost, scale." },
  profit: { icon: "💰", title: "Profit and competition", about: "Economic vs accounting profit, MR = MC, sunk costs, make or buy, entry and exit." },
  behaviour: { icon: "🧩", title: "How people decide", about: "Anchoring, loss aversion, defaults, present bias, mental accounting, nudges." },
  information: { icon: "🔍", title: "Hidden information", about: "Asymmetric information, adverse selection, moral hazard, signalling and screening, principal and agent." },
  structures: { icon: "🏪", title: "Market structures", about: "Perfect competition, monopoly, monopolistic competition, oligopoly." },
  strategy: { icon: "♟️", title: "Strategy and competition policy", about: "Game theory, the prisoner's dilemma, price discrimination, platforms, cartels and mergers." },
  labour: { icon: "👷", title: "Labour markets", about: "Labour demand and supply, monopsony, the minimum wage, human capital, pay gaps." },
  inequality: { icon: "📊", title: "Inequality", about: "Lorenz curves, the Gini coefficient, income shares, redistribution." },
  failure: { icon: "🏭", title: "Market failure and government failure", about: "Externalities, Pigouvian taxes, cap and trade, public goods, the commons, regulatory capture." },
  macro: { icon: "🌏", title: "The whole economy", about: "GDP, unemployment, inflation, the business cycle, aggregate demand and supply, exchange rates, growth." },
  money: { icon: "🏦", title: "Money and central banks", about: "Bank money and base money, the money multiplier, the OCR, real interest rates, the Phillips curve, credibility, financial crises." },
  policy: { icon: "🏗️", title: "Fiscal policy and debt", about: "Automatic stabilisers, the fiscal multiplier, crowding out, deficits and government debt, MMT." },
  schools: { icon: "📚", title: "Schools of thought", about: "The mainstream synthesis, Keynesian, monetarist, post-Keynesian, Austrian, Marxian and institutional economics, the classical economists, and reading economics arguments." },
};

/** economics' deck: its own save keys, so its progress is separate from Accounting's */
export const ECON_DECK = makeDeck({
  course: "economics",
  storageKey: "econ-study-v1",
  settingsKey: "econ-study-settings-v1",
  fileName: "kowhai-economics-progress",
  glossary: ECON_GLOSSARY,
  topics: ECON_TOPICS,
  topicOrder: Object.keys(ECON_TOPICS),
  parts: { 1: "1 · Thinking", 2: "2 · Markets", 3: "3 · Firms", 4: "4 · Behaviour", 5: "5 · Competition", 6: "6 · Labour", 7: "7 · Economy", 8: "8 · Schools" },
  aids: [],
  aidGroups: {},
  aidPart: () => 1,
  aidsForTerm: () => [],
  drills: ECON_DRILLS,
  drillGroups: ECON_DRILL_GROUPS,
  mask: maskTerm,
  exampleLabel: "💡 Example: ",
  exampleWords: "an example",
  drillsIntro: "Questions marked straight away, with the working for every answer. Numbers are made fresh each time, so there's always a new set.",
  exercises: [],
});

export function EconomicsStudy() {
  return <Study deck={ECON_DECK} />;
}
