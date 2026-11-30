/**
 * Every source a consensus badge can cite. The badge rule (docs/ECONOMICS.md):
 * - 🟢 settled cites a standard textbook;
 * - 🟡 mostly agreed and 🔴 contested cite an economist survey, a research review or a study.
 * tests/economics.test.ts enforces it.
 *
 * Checked 1 December 2026: the Clark Center results were read from each survey's own page
 * (the percentages are the confidence-weighted ones the page shows); the CORE sections from its contents.
 */
export type SourceKind = "textbook" | "survey" | "review" | "study" | "original";

export interface Source {
  kind: SourceKind;
  /** how it's cited on the page */
  title: string;
  url?: string;
  /** the finding, for surveys and studies */
  finding?: string;
}

const CORE = "https://books.core-econ.org/the-economy/microeconomics/";
const core = (file: string, section: string, name: string): Source => ({
  kind: "textbook",
  title: `CORE Econ, The Economy 2.0: Microeconomics, ${section} "${name}"`,
  url: `${CORE}${file}.html`,
});

export const SOURCES = {
  coreOpportunity: core("02-technology-incentives-02-economic-decisions", "2.2", "Economic decisions: Opportunity costs, economic rents, and incentives"),
  coreComparative: core("02-technology-incentives-03-comparative-advantage", "2.3", "Comparative advantage, specialization, and markets"),
  coreModels: core("02-technology-incentives-08-economic-models", "2.8", "Economic models: How to see more by looking at less"),
  coreDecisions: core("03-scarcity-wellbeing-05-decision-making-scarcity", "3.5", "Decision-making and scarcity"),
  coreProduction: core("01-prosperity-inequality-06-production-function", "1.6", "Production functions and the diminishing average product of labour"),
  coreFirm: core("06-firm-and-employees-02-firm-structure", "6.2", "The structure of the firm: Owners, managers, and workers"),
  coreScale: core("07-firm-and-customers-03-large-scale-production", "7.3", "Economies of scale and the cost advantages of large-scale production"),
  coreCosts: core("07-firm-and-customers-04-beautiful-cars", "7.4", "Production and costs: The cost function for Beautiful Cars"),
  coreElasticity: core("07-firm-and-customers-05-demand-elasticity-revenue", "7.5", "Demand, elasticity, and revenue"),
  coreProfitMax: core("07-firm-and-customers-06-maximize-profit", "7.6", "Setting price and quantity to maximize profit"),
  coreSurplus: core("07-firm-and-customers-07-divided-surplus", "7.7", "Gains from trade: The surplus and how it is divided"),
  coreMarket: core("08-supply-demand-02-buying-and-selling", "8.2", "Buying and selling: Demand, supply, and the market-clearing price"),
  coreEquilibrium: core("08-supply-demand-03-competitive-equilibrium-price-taking", "8.3", "Competitive equilibrium and price-taking"),
  coreGains: core("08-supply-demand-05-gains-from-trade", "8.5", "Gains from trade in competitive equilibrium"),
  coreChanges: core("08-supply-demand-06-changes-in-supply-demand", "8.6", "Changes in supply and demand"),
  coreLongRun: core("08-supply-demand-07-equilibria", "8.7", "Short-run and long-run equilibria"),
  coreGoodModel: core("08-supply-demand-10-supply-demand-competitive-equilibrium", "8.10", "Supply, demand, and competitive equilibrium: Is this a good model?"),
  coreTax: core("08-supply-demand-12-effect-of-tax", "8.12", "The effect of a tax"),
  corePriceControls: core("08-supply-demand-13-price-controls", "8.13", "Price controls"),

  mankiwThinking: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 2 \"Thinking Like an Economist\" (positive and normative analysis)" },
  mankiwElasticity: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 5 \"Elasticity and Its Application\" (the price elasticity of supply)" },
  mankiwTrade: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 9 \"Application: International Trade\" (the effects of a tariff)" },
  mankiwCosts: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 13 \"The Costs of Production\"" },
  mankiwSunk: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 14 \"Firms in Competitive Markets\" (sunk costs)" },

  clarkRent: {
    kind: "survey",
    title: "Clark Center Forum (Chicago Booth) US economic experts panel, \"Rent Control\", 7 February 2012",
    url: "https://kentclarkcenter.org/surveys/rent-control/",
    finding: "Asked whether rent limits in New York and San Francisco had improved the amount and quality of affordable rental housing: 95% disagreed, 4% were uncertain, 1% agreed (weighted by confidence).",
  },
  clarkGouging: {
    kind: "survey",
    title: "Clark Center Forum US economic experts panel, \"Price Gouging\", 2 May 2012",
    url: "https://kentclarkcenter.org/surveys/price-gouging/",
    finding: "Asked whether Connecticut should ban \"unconscionably excessive\" prices in a weather emergency: 77% disagreed, 15% were uncertain, 7% agreed (weighted by confidence).",
  },
  clarkFreeTrade: {
    kind: "survey",
    title: "Clark Center Forum US economic experts panel, \"Free Trade\", 13 March 2012",
    url: "https://kentclarkcenter.org/surveys/free-trade/",
    finding: "\"Freer trade improves productive efficiency and offers consumers better choices, and in the long run these gains are much larger than any effects on employment\": 96% agreed, 4% uncertain, none disagreed (weighted by confidence).",
  },
  clarkSteel: {
    kind: "survey",
    title: "Clark Center Forum US economic experts panel, \"Steel and Aluminum Tariffs\", 12 March 2018",
    url: "https://kentclarkcenter.org/surveys/steel-and-aluminum-tariffs/",
    finding: "\"Imposing new US tariffs on steel and aluminum will improve Americans' welfare\": 100% disagreed (weighted by confidence).",
  },
  diamondRent: {
    kind: "study",
    title: "Diamond, McQuade & Qian (2019), \"The Effects of Rent Control Expansion on Tenants, Landlords, and Inequality: Evidence from San Francisco\", American Economic Review 109(9)",
    url: "https://www.aeaweb.org/articles?id=10.1257/aer.20181289",
    finding: "Tenants covered by San Francisco's 1994 expansion were more likely to stay in their homes; landlords covered by it cut the rental housing they supplied by 15% (converting to condos or redeveloping), which pushed up rents across the city.",
  },
  chinaShock: {
    kind: "review",
    title: "Autor, Dorn & Hanson (2016), \"The China Shock: Learning from Labor-Market Adjustment to Large Changes in Trade\", Annual Review of Economics 8",
    url: "https://www.annualreviews.org/doi/10.1146/annurev-economics-080315-015041",
    finding: "In the US places most exposed to Chinese imports, wages and employment stayed depressed for at least a decade: the losses from trade are concentrated and slow to heal.",
  },
  syversonPower: {
    kind: "review",
    title: "Syverson (2019), \"Macroeconomics and Market Power: Context, Implications, and Open Questions\", Journal of Economic Perspectives 33(3)",
    url: "https://www.aeaweb.org/articles?id=10.1257/jep.33.3.23",
    finding: "Measured markups and concentration have risen in many industries, but whether that reflects more market power (rather than more efficient big firms) is still an open question.",
  },
  gneezyFine: {
    kind: "study",
    title: "Gneezy & Rustichini (2000), \"A Fine Is a Price\", Journal of Legal Studies 29(1)",
    finding: "Israeli day-care centres that started fining parents for late pick-ups saw more late pick-ups, not fewer: the fine turned a moral obligation into a price.",
  },
  hayek1945: { kind: "original", title: "Hayek (1945), \"The Use of Knowledge in Society\", American Economic Review 35(4)" },
  coase1937: { kind: "original", title: "Coase (1937), \"The Nature of the Firm\", Economica 4(16)" },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;
