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

  /* Parts 4–5 (checked 1 December 2026) */
  coreDominant: core("04-strategic-interactions-04-dominant-strategy-equilibrium", "4.4", "Dominant strategy equilibrium and the prisoners' dilemma"),
  coreRepeated: core("04-strategic-interactions-08-repeated-interaction", "4.8", "Repeated interaction: Social norms, reciprocity, and peer punishment in public good games"),
  coreContracts: core("06-firm-and-employees-06-contracts-principals-agents", "6.6", "Getting the work done: Contracts, principals, and agents"),
  corePriceSetting: core("07-firm-and-customers-08-price-setting-competition-market", "7.8", "Price setting, competition, and the market"),
  coreDifferentiate: core("07-firm-and-customers-09-firms-differentiate-products", "7.9", "How firms differentiate their products"),
  coreDecreasing: core("07-firm-and-customers-11-decreasing-long-run-costs", "7.11", "Firms and markets with decreasing long-run average costs"),
  coreMarketPower: core("07-firm-and-customers-12-influencing-market-power", "7.12", "Influencing market power, and competition policy"),
  corePriceTaking: core("08-supply-demand-04-firms-in-competitive-equilibrium", "8.4", "Firms in competitive equilibrium"),
  coreCompetition: core("08-supply-demand-09-how-competition-works", "8.9", "How competition works: Transforming a cartel coordination game into a competitive prisoners' dilemma"),
  corePrincipalAgent: core("10-market-successes-failures-08-principal-agent-relationships", "10.8", "Asymmetric information: Principal–agent relationships, hidden actions, and incomplete contracts"),
  coreHidden: core("10-market-successes-failures-10-hidden-attributes", "10.10", "Asymmetric information: Hidden attributes and adverse selection"),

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
  mankiwCompetitive: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 14 \"Firms in Competitive Markets\"" },
  mankiwMonopoly: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 15 \"Monopoly\" (including price discrimination and public policy toward monopolies)" },
  mankiwMonopolistic: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 16 \"Monopolistic Competition\"" },
  mankiwOligopoly: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 17 \"Oligopoly\" (game theory, the prisoners' dilemma, competition law)" },
  mankiwFrontiers: { kind: "textbook", title: "Mankiw, Principles of Economics, \"Frontiers of Microeconomics\" chapter (asymmetric information and behavioural economics)" },

  madrianShea: {
    kind: "study",
    title: "Madrian & Shea (2001), \"The Power of Suggestion: Inertia in 401(k) Participation and Savings Behavior\", Quarterly Journal of Economics 116(4)",
    url: "https://www.nber.org/papers/w7682",
    finding: "When a large US firm switched its retirement plan from opt-in to automatic enrolment, the share of new employees in the plan rose from about 37% to 86%, and most stayed at the default contribution rate and fund.",
  },
  dellavignaLinos: {
    kind: "study",
    title: "DellaVigna & Linos (2022), \"RCTs to Scale: Comprehensive Evidence From Two Nudge Units\", Econometrica 90(1)",
    url: "https://www.nber.org/papers/w27594",
    finding: "Across 126 trials run by two government nudge units, covering 23 million people, the average nudge raised take-up by 1.4 percentage points: real, but far smaller than the average in published academic papers. About 70% of the gap is explained by selective publication.",
  },
  frederickDecoy: {
    kind: "study",
    title: "Frederick, Lee & Baskin (2014), \"The Limits of Attraction\", Journal of Marketing Research 51(4)",
    url: "https://business.columbia.edu/faculty/research/limits-attraction",
    finding: "The decoy (attraction) effect appeared when options were described with numbers, but in a series of studies with realistic products and pictures it mostly didn't appear at all. (The original authors replied in the same issue, accepting some limits but defending its value.)",
  },
  ruggeriProspect: {
    kind: "study",
    title: "Ruggeri et al. (2020), \"Replicating patterns of prospect theory for decision under risk\", Nature Human Behaviour 4",
    url: "https://ideas.repec.org/a/nat/nathum/v4y2020i6d10.1038_s41562-020-0886-x.html",
    finding: "Kahneman and Tversky's 1979 questions, re-run with 4,098 people in 19 countries: about 94% of the items replicated, though with somewhat smaller effects than the original.",
  },
  rysmanPlatforms: {
    kind: "review",
    title: "Rysman (2009), \"The Economics of Two-Sided Markets\", Journal of Economic Perspectives 23(3)",
    url: "https://www.aeaweb.org/articles?id=10.1257/jep.23.3.125",
    finding: "Platforms serve two groups that each value the other's presence; pricing, competition and policy work differently from ordinary markets, and whether one platform wins depends on things like whether users can easily use several at once.",
  },
  shapiroAntitrust: {
    kind: "review",
    title: "Shapiro (2018), \"Antitrust in a Time of Populism\", International Journal of Industrial Organization 61",
    finding: "Evidence of rising concentration and markups in some US industries supports stronger merger control and enforcement, but antitrust is a poor tool for wider worries such as inequality or political power; economists disagree on how much stricter it should be.",
  },
  comcomGrocery: {
    kind: "study",
    title: "Commerce Commission (8 March 2022), Market study into the retail grocery sector: final report",
    url: "https://comcom.govt.nz/news-and-media/media-releases/2022/grocery-market-study-recommends-changes-to-improve-competition-and-benefit-consumers",
    finding: "Competition isn't working well for consumers: the two major grocery retailers (Foodstuffs and Woolworths NZ) face muted competition from each other, and new rivals face significant barriers, including restrictions on land for new supermarkets. Prices and profits appeared high by international standards.",
  },
  comcomFuel: {
    kind: "study",
    title: "Commerce Commission (5 December 2019), Market study into the retail fuel sector: final report",
    url: "https://comcom.govt.nz/news-and-media/media-releases/2019/retail-fuel-market-study-recommends-changes-to-benefit-competition-and-consumers",
    finding: "Fuel companies had earned persistently higher profits over the previous decade than would be expected in a workably competitive market, with the wholesale market the main problem.",
  },

  /* Part 6 (checked 1 December 2026) */
  coreEmployerPower: core("06-firm-and-employees-12-employers-exercise-power", "6.12", "How employers exercise power"),
  coreMinimumWage: core("06-firm-and-employees-13-minimum-wage", "6.13", "Application: The minimum wage"),
  coreWageSetting: core("06-firm-and-employees-11-wages-employment-unemployment", "6.11", "Putting the wage-setting model to work: Wages, employment, and the rate of unemployment"),
  coreInequality: core("05-the-rules-of-the-game-12-measuring-economic-inequality", "5.12", "Measuring economic inequality"),
  coreIncomeDistribution: core("05-the-rules-of-the-game-11-distribution-of-income", "5.11", "The distribution of income: Endowments, technology, and institutions"),
  corePollution: core("10-market-successes-failures-02-pollution-effects", "10.2", "The external effects of pollution: Private and social costs and benefits"),
  coreBargaining: core("10-market-successes-failures-03-bargaining-property-rights", "10.3", "Solving the problem: Private bargaining and property rights"),
  coreFixes: core("10-market-successes-failures-04-regulation-taxation-compensation", "10.4", "Solving the problem: Regulation, taxation, and compensation"),
  corePublicGoods: core("10-market-successes-failures-06-radio-broadcasting", "10.6", "Public goods, non-rivalry, and excludability: A model of radio broadcasting"),
  coreCommons: core("10-market-successes-failures-07-open-access-shared-resources", "10.7", "Public goods and bads, open access, and shared resources"),
  coreMarketLimits: core("10-market-successes-failures-11-market-limits", "10.11", "The limits of markets"),
  mankiwExternalities: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 10 \"Externalities\"" },
  mankiwPublicGoods: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 11 \"Public Goods and Common Resources\"" },
  mankiwFactors: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 18 \"The Markets for the Factors of Production\"" },
  mankiwEarnings: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 19 \"Earnings and Discrimination\" (human capital, compensating differentials, signalling, the minimum wage)" },
  mankiwInequality: { kind: "textbook", title: "Mankiw, Principles of Economics, chapter 20 \"Income Inequality and Poverty\"" },

  manningMonopsony: {
    kind: "review",
    title: "Manning (2021), \"Monopsony in Labor Markets: A Review\", ILR Review 74(1)",
    url: "https://researchonline.lse.ac.uk/id/eprint/103482",
    finding: "Reviews the accumulating evidence that employers have considerable monopsony power (power to set wages), and its use in explaining the effects of minimum wages, immigration and inequality.",
  },
  cardKrueger: {
    kind: "study",
    title: "Card & Krueger (1994), \"Minimum Wages and Employment: A Case Study of the Fast-Food Industry in New Jersey and Pennsylvania\", American Economic Review 84(4)",
    url: "https://www.nber.org/papers/w4509",
    finding: "When New Jersey raised its minimum wage in 1992 and neighbouring Pennsylvania didn't, employment at New Jersey's fast-food restaurants didn't fall compared with Pennsylvania's. The finding was disputed (including with payroll data) and started the modern debate.",
  },
  cengizMinimum: {
    kind: "study",
    title: "Cengiz, Dube, Lindner & Zipperer (2019), \"The Effect of Minimum Wages on Low-Wage Jobs\", Quarterly Journal of Economics 134(3)",
    url: "https://www.nber.org/papers/w25434",
    finding: "Across 138 US state minimum wage rises (1979–2016), the number of low-wage jobs stayed essentially unchanged over the following five years: jobs paying below the new minimum were replaced by jobs paying at or just above it.",
  },
  neumarkShirley: {
    kind: "review",
    title: "Neumark & Shirley (2022), \"Myth or Measurement: What Does the New Minimum Wage Research Say about Minimum Wages and Job Loss in the United States?\", Industrial Relations 61(4)",
    url: "https://www.nber.org/papers/w28388",
    finding: "Collecting the main estimate from each US study, they find a clear preponderance of negative employment effects, strongest for teens, young adults and the less-educated, and less one-sided in studies of whole low-wage industries.",
  },
  clarkMinimum2015: {
    kind: "survey",
    title: "Clark Center Forum US economic experts panel, \"$15 Minimum Wage\", 22 September 2015",
    url: "https://kentclarkcenter.org/surveys/15-minimum-wage/",
    finding: "\"If the federal minimum wage is raised gradually to $15-per-hour by 2020, the employment rate for low-wage US workers will be substantially lower than it would be under the status quo\": 34% agreed, 37% were uncertain, 29% disagreed (weighted by confidence).",
  },
  clarkMinimum2021: {
    kind: "survey",
    title: "Clark Center Forum US economic experts panel, \"The US Minimum Wage\", 2 February 2021",
    url: "https://kentclarkcenter.org/surveys/the-us-minimum-wage/",
    finding: "\"A federal minimum wage of $15 per hour would lower employment for low-wage workers in many states\" (the federal minimum was $7.25): 50% agreed, 34% were uncertain, 16% disagreed (weighted by confidence).",
  },
  hyslopStillman: {
    kind: "study",
    title: "Hyslop & Stillman (2007), \"Youth Minimum Wage Reform and the Labour Market in New Zealand\", Labour Economics 14(2)",
    url: "https://www.motu.nz/our-research/population-and-labour/firm-performance-and-labour-dynamics/youth-minimum-wage-reform-and-the-labour-market",
    finding: "New Zealand's 2001 reform raised the minimum wage for 18–19 year-olds by 69% and for 16–17 year-olds by 41% over two years. Compared with 20–25 year-olds, they found no robust evidence of lost jobs or hours (some evidence of more), but some evidence of lower enrolment in education and more unemployment, depending on the method.",
  },
  clarkInequality: {
    kind: "survey",
    title: "Clark Center Forum US economic experts panel, \"Inequality and Skills\", 24 January 2012",
    url: "https://kentclarkcenter.org/surveys/inequality-and-skills/",
    finding: "\"One of the leading reasons for rising U.S. income inequality over the past three decades is that technological change has affected workers with some skill sets differently than others\": 88% agreed, 8% were uncertain, 4% disagreed (weighted by confidence). Several added that it isn't the only cause.",
  },
  hoffmannInequality: {
    kind: "review",
    title: "Hoffmann, Lee & Lemieux (2020), \"Growing Income Inequality in the United States and Other Advanced Economies\", Journal of Economic Perspectives 34(4)",
    url: "https://www.aeaweb.org/articles?id=10.1257/jep.34.4.52",
    finding: "Growing inequality in pay is the main driver of growing income inequality; in the US, education (wider pay gaps between education groups) accounts for much of it. Inequality grew fast in Germany, Italy and the UK, but not in France, so country institutions matter too.",
  },
  clarkCarbon: {
    kind: "survey",
    title: "Clark Center Forum US economic experts panel, \"Carbon Taxes II\", 4 December 2012",
    url: "https://kentclarkcenter.org/surveys/carbon-taxes-ii/",
    finding: "A carbon tax (of $20 a ton, rising 4% a year) \"would involve fewer harmful net distortions to the US economy than a tax increase that generated the same revenue by raising marginal tax rates on labor income\": 98% agreed, 2% were uncertain (weighted by confidence).",
  },
  carbonCommission: {
    kind: "review",
    title: "Report of the High-Level Commission on Carbon Prices (Stiglitz & Stern, chairs), Carbon Pricing Leadership Coalition, 29 May 2017",
    url: "https://www.worldbank.org/en/news/press-release/2017/05/29/new-global-pathway-on-carbon-pricing-can-shift-finance-to-sustainable-investments-world-bank",
    finding: "The carbon price consistent with the Paris temperature target is at least US$40–80 a tonne by 2020 and US$50–100 by 2030, if supporting policies are in place; it could start lower if other policies do more, and the right level depends on each country.",
  },
  dalBoCapture: {
    kind: "review",
    title: "Dal Bó (2006), \"Regulatory Capture: A Review\", Oxford Review of Economic Policy 22(2)",
    url: "https://ideas.repec.org/a/oup/oxford/v22y2006i2p203-225.html",
    finding: "Reviews the theory and evidence that regulators can come to serve the industries they regulate (through information, career prospects and lobbying), including evidence on the \"revolving door\" and on how the way regulators are chosen affects outcomes.",
  },
  climateCommissionEts: {
    kind: "study",
    title: "He Pou a Rangi Climate Change Commission, \"What is the NZ Emissions Trading Scheme (NZ ETS)?\"",
    url: "https://www.climatecommission.govt.nz/exploring-the-issues/what-is-the-nz-ets/",
    finding: "The NZ ETS prices about 40% of New Zealand's domestic emissions, covering every sector except agriculture. Covered firms surrender one unit (an NZU) per tonne emitted; the government limits and reduces the units supplied over time, foresters earn units as their trees absorb carbon, and units can be bought and sold.",
  },

  ostrom1990: { kind: "original", title: "Ostrom (1990), Governing the Commons: The Evolution of Institutions for Collective Action (Nobel prize 2009)" },
  coase1960: { kind: "original", title: "Coase (1960), \"The Problem of Social Cost\", Journal of Law and Economics 3" },
  pigou1920: { kind: "original", title: "Pigou (1920), The Economics of Welfare" },
  robinson1933: { kind: "original", title: "Robinson (1933), The Economics of Imperfect Competition (where the word \"monopsony\" comes from)" },

  akerlof1970: { kind: "original", title: "Akerlof (1970), \"The Market for 'Lemons': Quality Uncertainty and the Market Mechanism\", Quarterly Journal of Economics 84(3)" },
  spence1973: { kind: "original", title: "Spence (1973), \"Job Market Signaling\", Quarterly Journal of Economics 87(3)" },
  kahnemanTversky1979: { kind: "original", title: "Kahneman & Tversky (1979), \"Prospect Theory: An Analysis of Decision under Risk\", Econometrica 47(2)" },
  hayek1945:{ kind: "original", title: "Hayek (1945), \"The Use of Knowledge in Society\", American Economic Review 35(4)" },
  coase1937: { kind: "original", title: "Coase (1937), \"The Nature of the Firm\", Economica 4(16)" },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;
