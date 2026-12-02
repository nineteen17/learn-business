/**
 * Every source a Business finance evidence badge can cite. The badge rule (docs/FINANCE.md), as in Management:
 * - 🟢 standard method cites a textbook (or, for a legal rule, the Act);
 * - 🟡 works with caveats and 🔴 contested cite a review, survey or study.
 * tests/finance.test.ts enforces it.
 *
 * Checked 2 December 2026: the OpenStax sections from the books' own pages (their text read for what each is cited for); Graham & Harvey's figures from the authors' published
 * summary (Journal of Applied Corporate Finance, 2002) and the DOI from Crossref.
 */
export type SourceKind = "textbook" | "law" | "survey" | "review" | "study" | "original" | "data";

export interface Source {
  kind: SourceKind;
  title: string;
  url?: string;
  /** the finding, for reviews, surveys and studies */
  finding?: string;
}

const PF = "https://openstax.org/books/principles-finance/pages/";
const pf = (slug: string, section: string, name: string): Source => ({ kind: "textbook", title: `OpenStax, Principles of Finance, ${section} "${name}"`, url: `${PF}${slug}` });
const MA = "https://openstax.org/books/principles-managerial-accounting/pages/";
const IB = "https://openstax.org/books/introduction-business/pages/";
const ib = (slug: string, section: string, name: string): Source => ({ kind: "textbook", title: `OpenStax, Introduction to Business, ${section} "${name}"`, url: `${IB}${slug}` });
const LEG = "https://www.legislation.govt.nz/act/public/";
const ma = (slug: string, section: string, name: string): Source => ({ kind: "textbook", title: `OpenStax, Principles of Accounting, Volume 2: Managerial Accounting, ${section} "${name}"`, url: `${MA}${slug}` });

export const SOURCES = {
  pfInterest: pf("3-4-interest-rates", "3.4", "Interest Rates"),
  pfNowLater: pf("7-1-now-versus-later-concepts", "7.1", "Now versus Later Concepts"),
  pfTvm: pf("7-2-time-value-of-money-tvm-basics", "7.2", "Time Value of Money (TVM) Basics"),
  pfPerpetuities: pf("8-1-perpetuities", "8.1", "Perpetuities"),
  pfAnnuities: pf("8-2-annuities", "8.2", "Annuities"),
  pfAmortization: pf("8-3-loan-amortization", "8.3", "Loan Amortization"),
  pfEffective: pf("8-4-stated-versus-effective-rates", "8.4", "Stated versus Effective Rates"),
  pfTiming: pf("9-1-timing-of-cash-flows", "9.1", "Timing of Cash Flows"),
  pfPayback: pf("16-1-payback-period-method", "16.1", "Payback Period Method"),
  pfNpv: pf("16-2-net-present-value-npv-method", "16.2", "Net Present Value (NPV) Method"),
  pfIrr: pf("16-3-internal-rate-of-return-irr-method", "16.3", "Internal Rate of Return (IRR) Method"),
  pfAlternatives: pf("16-4-alternative-methods", "16.4", "Alternative Methods"),
  pfChoosing: pf("16-5-choosing-between-projects", "16.5", "Choosing between Projects"),
  maRelevant: ma("10-1-identify-relevant-information-for-decision-making", "10.1", "Identify Relevant Information for Decision-Making"),
  maCapital: ma("11-1-describe-capital-investment-decisions-and-how-they-are-applied", "11.1", "Describe Capital Investment Decisions and How They Are Applied"),
  maPayback: ma("11-2-evaluate-the-payback-and-accounting-rate-of-return-in-capital-investment-decisions", "11.2", "Evaluate the Payback and Accounting Rate of Return in Capital Investment Decisions"),
  maDcf: ma("11-4-use-discounted-cash-flow-models-to-make-capital-investment-decisions", "11.4", "Use Discounted Cash Flow Models to Make Capital Investment Decisions"),
  maCompare: ma("11-5-compare-and-contrast-non-time-value-based-methods-and-time-value-based-methods-in-capital-investment-decisions", "11.5", "Compare and Contrast Non-Time-Value-Based Methods and Time-Value-Based Methods in Capital Investment Decisions"),

  // Part 3 · risk and return
  pfSpread: pf("13-2-measures-of-spread", "13.2", "Measures of Spread"),
  pfStocks: pf("12-4-historical-picture-of-returns-to-stocks", "12.4", "Historical Picture of Returns to Stocks"),
  pfBonds: pf("12-3-historical-picture-of-returns-to-bonds", "12.3", "Historical Picture of Returns to Bonds"),
  pfOneAsset: pf("15-1-risk-and-return-to-an-individual-asset", "15.1", "Risk and Return to an Individual Asset"),
  pfManyAssets: pf("15-2-risk-and-return-to-multiple-assets", "15.2", "Risk and Return to Multiple Assets"),
  // Part 4 · borrowing
  pfReceivables: pf("19-4-receivables-management", "19.4", "Receivables Management (the five Cs of credit)"),
  ibShortTerm: ib("16-3-obtaining-short-term-financing", "16.3", "Obtaining Short-Term Financing"),
  ibLongTerm: ib("16-4-raising-long-term-financing", "16.4", "Raising Long-Term Financing"),
  pfRateRisk: pf("20-4-interest-rate-risk", "20.4", "Interest Rate Risk"),
  pfSolvency: pf("6-4-solvency-ratios", "6.4", "Solvency Ratios"),
  pfCostOfDebt: pf("17-2-the-costs-of-debt-and-equity-capital", "17.2", "The Costs of Debt and Equity Capital"),
  ppsa: { kind: "law", title: "Personal Property Securities Act 1999, ss 17 (security interest), 41 (perfection by registration) and 66 (priority)", url: `${LEG}1999/0126/latest/whole.html` },
  plaGuarantee: { kind: "law", title: "Property Law Act 2007, s 27 (a guarantee must be in writing and signed)", url: `${LEG}2007/0091/latest/whole.html` },
  itaInterest: { kind: "law", title: "Income Tax Act 2007, s DB 7 (a company is allowed a deduction for interest)", url: `${LEG}2007/0097/latest/DLM1512385.html` },

  // Part 5 · cash and working capital
  pfWorkingCapital: pf("19-1-what-is-working-capital", "19.1", "What Is Working Capital?"),
  pfTradeCredit: pf("19-2-what-is-trade-credit", "19.2", "What Is Trade Credit?"),
  pfCashMgmt: pf("19-3-cash-management", "19.3", "Cash Management"),
  pfInventory: pf("19-5-inventory-management", "19.5", "Inventory Management"),
  pfEfficiency: pf("6-2-operating-efficiency-ratios", "6.2", "Operating Efficiency Ratios"),
  ibCashFlows: ib("14-6-the-statement-of-cash-flows", "14.6", "The Statement of Cash Flows"),
  gstReturns: { kind: "law", title: "Goods and Services Tax Act 1985, ss 15–16 (taxable periods; returns and payment due on the 28th of the month after the period, 15 January for November, 7 May for March)", url: `${LEG}1985/0141/latest/DLM83422.html` },
  itaProvisional: { kind: "law", title: "Income Tax Act 2007, s RC 9 (provisional tax payable in instalments)", url: `${LEG}2007/0097/latest/DLM1519822.html` },
  companiesSolvency: { kind: "law", title: "Companies Act 1993, ss 4 and 52 (a distribution needs the board to be satisfied the company will pass the solvency test)", url: `${LEG}1993/0105/latest/DLM320170.html` },
  // Part 6 · lease or buy, raising money
  itaFinanceLease: { kind: "law", title: "Income Tax Act 2007, s FA 6 (a finance lease is treated as a sale to the lessee with a loan from the lessor)", url: `${LEG}2007/0097/latest/DLM1516278.html` },
  ibEquity: ib("16-5-equity-financing", "16.5", "Equity Financing"),
  entFinance: { kind: "textbook", title: "OpenStax, Entrepreneurship, 9.1 \"Overview of Entrepreneurial Finance and Accounting Strategies\"", url: "https://openstax.org/books/entrepreneurship/pages/9-1-overview-of-entrepreneurial-finance-and-accounting-strategies" },
  entFunding: { kind: "textbook", title: "OpenStax, Entrepreneurship, 9.2 \"Special Funding Strategies\" (bootstrapping, crowdfunding, grants)", url: "https://openstax.org/books/entrepreneurship/pages/9-2-special-funding-strategies" },
  fmca: { kind: "law", title: "Financial Markets Conduct Act 2013, Schedule 1, clauses 3 (wholesale investors), 6 (offers through licensed intermediaries, such as crowdfunding platforms) and 12 (small offers: up to 20 investors and $2 million in 12 months)", url: `${LEG}2013/0069/latest/whole.html` },

  // Part 7 · valuing, buying and selling a small business
  pfMultiples: pf("11-1-multiple-approaches-to-stock-valuation", "11.1", "Multiple Approaches to Stock Valuation"),
  pfDcfValue: pf("11-3-discounted-cash-flow-dcf-model", "11.3", "Discounted Cash Flow (DCF) Model"),
  paGoodwill: { kind: "textbook", title: "OpenStax, Principles of Accounting, Volume 1: Financial Accounting, 11.1 \"Distinguish between Tangible and Intangible Assets\" (goodwill)", url: "https://openstax.org/books/principles-financial-accounting/pages/11-1-distinguish-between-tangible-and-intangible-assets" },
  ibBuying: ib("5-4-ready-set-start-your-own-business", "5.4", "Ready, Set, Start Your Own Business (buying a small business)"),
  itaRecovery: { kind: "law", title: "Income Tax Act 2007, s EE 48 (depreciation recovery income when an asset sells for more than its tax value, up to the depreciation and Investment Boost claimed)", url: `${LEG}2007/0097/latest/DLM1514660.html` },
  itaIntangibles: { kind: "law", title: "Income Tax Act 2007, s EE 6(3) and Schedule 14 (only the intangibles listed are depreciable; goodwill isn't one)", url: `${LEG}2007/0097/latest/DLM1514508.html` },
  itaRestrictive: { kind: "law", title: "Income Tax Act 2007, s CE 9 (a payment for a restrictive covenant is income, except on the sale of a business when the conditions in subsection (3) are met)", url: `${LEG}2007/0097/latest/DLM1512805.html` },
  itaAllocation: { kind: "law", title: "Income Tax Act 2007, s GC 20 (buyer and seller agree how the price is split between classes of property, and both must use it)", url: `${LEG}2007/0097/latest/whole.html#LMS519816` },
  gstGoingConcern: { kind: "law", title: "Goods and Services Tax Act 1985, s 11(1)(m) (the sale of a going concern between registered persons is zero-rated, if agreed in writing)", url: `${LEG}1985/0141/latest/DLM82734.html` },
  itaPersonalProperty: { kind: "law", title: "Income Tax Act 2007, ss CB 4 and CB 5 (gains on personal property, such as shares, are income only if it was bought to resell or the seller deals in it)", url: `${LEG}2007/0097/latest/DLM1512409.html` },
  irdBusinessSale: { kind: "original", title: "Inland Revenue, \"Tax on business asset sales\" and \"Tax on business share sales\" (goodwill, restrictive covenants, earn-outs, GST)", url: "https://www.ird.govt.nz/income-tax/income-tax-for-businesses-and-organisations/buying-or-selling-a-business/tax-on-asset-sales" },

  // Part 8 · bonds and shares
  pfMarkets: pf("1-5-markets-and-participants", "1.5", "Markets and Participants"),
  pfInstruments: pf("1-7-financial-instruments", "1.7", "Financial Instruments"),
  ibSecurities: ib("16-6-securities-markets", "16.6", "Securities Markets"),
  pfBondTraits: pf("10-1-characteristics-of-bonds", "10.1", "Characteristics of Bonds"),
  pfBondValue: pf("10-2-bond-valuation", "10.2", "Bond Valuation"),
  pfYieldCurve: pf("10-3-using-the-yield-curve", "10.3", "Using the Yield Curve"),
  pfBondRisk: pf("10-4-risks-of-interest-rates-and-default", "10.4", "Risks of Interest Rates and Default"),
  pfDdm: pf("11-2-dividend-discount-models-ddms", "11.2", "Dividend Discount Models (DDMs)"),
  // Part 9 · portfolios, prices and market efficiency
  pfCapm: pf("15-3-the-capital-asset-pricing-model-capm", "15.3", "The Capital Asset Pricing Model (CAPM)"),
  pfPerformance: pf("15-4-applications-in-performance-measurement", "15.4", "Applications in Performance Measurement"),
  pfEfficient: pf("11-5-efficient-markets", "11.5", "Efficient Markets"),
  markowitz1952: { kind: "original", title: "Markowitz (1952), \"Portfolio selection\", Journal of Finance 7(1), 77–91", url: "https://doi.org/10.2307/2975974" },
  fmaScams: { kind: "original", title: "Financial Markets Authority, \"Scam basics\" (what to check before you invest, and the signs of a scam)", url: "https://www.fma.govt.nz/scams/scam-basics/" },

  // Part 10 · capital structure and payout
  pfStructure: pf("17-1-the-concept-of-capital-structure", "17.1", "The Concept of Capital Structure"),
  pfWacc: pf("17-3-calculating-the-weighted-average-cost-of-capital", "17.3", "Calculating the Weighted Average Cost of Capital"),
  pfStructureChoices: pf("17-4-capital-structure-choices", "17.4", "Capital Structure Choices"),
  pfOptimal: pf("17-5-optimal-capital-structure", "17.5", "Optimal Capital Structure"),
  pfAgency: pf("2-4-agency-issues-shareholders-and-corporate-boards", "2.4", "Agency Issues: Shareholders and Corporate Boards"),
  paTreasury: { kind: "textbook", title: "OpenStax, Principles of Accounting, Volume 1: Financial Accounting, 14.2 \"Analyze and Record Transactions for the Issuance and Repurchase of Stock\" (treasury stock)", url: "https://openstax.org/books/principles-financial-accounting/pages/14-2-analyze-and-record-transactions-for-the-issuance-and-repurchase-of-stock" },
  companiesBuyback: { kind: "law", title: "Companies Act 1993, ss 58–59 (a company may buy back its own shares if its constitution allows, subject to s 52's solvency test)", url: `${LEG}1993/0105/latest/DLM320180.html` },
  itaImputation: { kind: "law", title: "Income Tax Act 2007, ss OA 18 (maximum imputation ratio: tax rate ÷ (1 − tax rate)), LE 1 (tax credit for imputation credits) and LE 3 (remaining credits carried forward)", url: `${LEG}2007/0097/latest/DLM1518689.html` },
  millerModigliani1961: { kind: "original", title: "Miller & Modigliani (1961), \"Dividend policy, growth, and the valuation of shares\", Journal of Business 34(4), 411–433", url: "https://doi.org/10.1086/294442" },
  // Part 11 · risk management and derivatives
  pfRiskMgmt: pf("20-1-the-importance-of-risk-management", "20.1", "The Importance of Risk Management"),
  pfCommodity: pf("20-2-commodity-price-risk", "20.2", "Commodity Price Risk"),
  pfFx: pf("20-3-exchange-rates-and-risk", "20.3", "Exchange Rates and Risk"),
  pfInterestRisk: pf("20-4-interest-rate-risk", "20.4", "Interest Rate Risk"),
  mitForwards: { kind: "textbook", title: "MIT OpenCourseWare, 15.401 Finance Theory I (Andrew Lo, 2008), Lectures 8–9: Forwards and Futures", url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/forward-and-futures-contracts/" },
  mitOptions: { kind: "textbook", title: "MIT OpenCourseWare, 15.401 Finance Theory I (Andrew Lo, 2008), Lectures 10–11: Options (payoffs, puts as insurance, the binomial model, Black–Scholes/Merton)", url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/options/" },
  peInsurance: { kind: "textbook", title: "OpenStax, Principles of Economics 3e, 16.2 \"Insurance and Imperfect Information\"", url: "https://openstax.org/books/principles-economics-3e/pages/16-2-insurance-and-imperfect-information" },
  coxRossRubinstein1979: { kind: "original", title: "Cox, Ross & Rubinstein (1979), \"Option pricing: a simplified approach\", Journal of Financial Economics 7(3), 229–263", url: "https://doi.org/10.1016/0304-405X(79)90015-1" },
  blackScholes1973: { kind: "original", title: "Black & Scholes (1973), \"The pricing of options and corporate liabilities\", Journal of Political Economy 81(3), 637–654", url: "https://doi.org/10.1086/260062" },
  frootScharfsteinStein1993: { kind: "original", title: "Froot, Scharfstein & Stein (1993), \"Risk management: coordinating corporate investment and financing policies\", Journal of Finance 48(5), 1629–1658", url: "https://doi.org/10.1111/j.1540-6261.1993.tb05123.x" },

  bmaRealOptions: { kind: "textbook", title: "Brealey, Myers & Allen, Principles of Corporate Finance (McGraw-Hill), the chapter on real options" },

  grahamHarvey: {
    kind: "survey",
    title: "Graham & Harvey (2001), \"The theory and practice of corporate finance: evidence from the field\", Journal of Financial Economics 60(2–3), 187–243",
    url: "https://doi.org/10.1016/S0304-405X(01)00044-7",
    finding: "A survey of 392 US chief financial officers: 74.9% always or almost always used NPV and 75.7% IRR; payback was next (56.7%), despite its textbook flaws. Large firms relied more on NPV; small firms leaned on payback. More than a quarter said they used real options.",
  },
  grahamHarveyJacf: {
    kind: "survey",
    title: "Graham & Harvey (2002), \"How do CFOs make capital budgeting and capital structure decisions?\", Journal of Applied Corporate Finance 15(1), 8–23 (the authors' summary of the survey)",
    url: "https://people.duke.edu/~charvey/Research/Published_Papers/P76_How_do_CFOs.pdf",
    finding: "The same survey, summarised by the authors: payback was \"surprising\" in its popularity given textbooks had stressed its shortcomings for decades; firm size strongly shaped practice.",
  },
  damodaran: {
    kind: "data",
    title: "Damodaran, \"Historical Returns on Stocks, Bonds and Bills\", NYU Stern (US yearly returns 1928–2025, data dated January 2026)",
    url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html",
  },
  famaFrench2002: {
    kind: "study",
    title: "Fama & French (2002), \"The equity premium\", Journal of Finance 57(2), 637–659",
    url: "https://doi.org/10.1111/1540-6261.00437",
    finding: "Estimated from dividend and earnings growth, the expected equity premium for 1951–2000 was 2.55% or 4.32% a year, far below the 7.43% that shares actually earned over cash. The high realised return was largely an unexpected gain, so history probably overstates what to expect.",
  },
  statman1987: {
    kind: "study",
    title: "Statman (1987), \"How many stocks make a diversified portfolio?\", Journal of Financial and Quantitative Analysis 22(3), 353–363",
    url: "https://doi.org/10.2307/2330969",
    finding: "A well-diversified portfolio of randomly chosen shares needs at least 30 to 40 of them, not the 10 often quoted.",
  },
  longinSolnik2001: {
    kind: "study",
    title: "Longin & Solnik (2001), \"Extreme correlation of international equity markets\", Journal of Finance 56(2), 649–676",
    url: "https://doi.org/10.1111/0022-1082.00340",
    finding: "Correlation between countries' share markets rises in falling (bear) markets, but not in rising ones: diversification helps least when it's needed most.",
  },
  moskowitzVJ2002: {
    kind: "study",
    title: "Moskowitz & Vissing-Jørgensen (2002), \"The returns to entrepreneurial investment: a private equity premium puzzle?\", American Economic Review 92(4), 745–778",
    url: "https://doi.org/10.1257/00028280260344452",
    finding: "US owners of private businesses hold very concentrated stakes, yet their returns were no higher than the share market's. The authors suggest the non-money benefits of owning a business, a liking for long-shot payoffs, or over-optimism about survival as reasons people do it anyway.",
  },
  campbellCocco2003: {
    kind: "study",
    title: "Campbell & Cocco (2003), \"Household risk management and optimal mortgage choice\", Quarterly Journal of Economics 118(4), 1449–1494",
    url: "https://doi.org/10.1162/003355303322552847",
    finding: "A model of home borrowers finds floating (adjustable) rates generally attractive, but less so for a borrower who is risk-averse, has a large loan relative to income, risky income, or a high cost if they default.",
  },
  bergerUdell1998: {
    kind: "review",
    title: "Berger & Udell (1998), \"The economics of small business finance: the roles of private equity and debt markets in the financial growth cycle\", Journal of Banking & Finance 22(6–8), 613–673",
    url: "https://doi.org/10.1016/S0378-4266(98)00038-7",
    finding: "A review of small business finance in the US: firms move through a \"financial growth cycle\", and the best mix of owners' money, borrowing and outside equity changes with the firm's size and age.",
  },
  koeplin2000: {
    kind: "study",
    title: "Koeplin, Sarin & Shapiro (2000), \"The private company discount\", Journal of Applied Corporate Finance 12(4), 94–101",
    url: "https://doi.org/10.1111/j.1745-6622.2000.tb00022.x",
    finding: "Private US companies were bought at an average 20–30% lower multiple of earnings (EBIT and EBITDA) than similar listed companies.",
  },
  estrellaMishkin1998: {
    kind: "study",
    title: "Estrella & Mishkin (1998), \"Predicting U.S. recessions: financial variables as leading indicators\", Review of Economics and Statistics 80(1), 45–61",
    url: "https://doi.org/10.1162/003465398557320",
    finding: "Tested out of sample, the slope of the yield curve was the best single predictor of US recessions more than one quarter ahead, better than share prices and other indicators.",
  },
  ritterWelch2002: {
    kind: "review",
    title: "Ritter & Welch (2002), \"A review of IPO activity, pricing, and allocations\", Journal of Finance 57(4), 1795–1828",
    url: "https://doi.org/10.1111/1540-6261.00478",
    finding: "A review of the evidence: firms going public reward first-day investors with considerable underpricing, and the authors argue that behaviour and conflicts of interest explain more of it than unequal information.",
  },
  ritter1991: {
    kind: "study",
    title: "Ritter (1991), \"The long-run performance of initial public offerings\", Journal of Finance 46(1), 3–27",
    url: "https://doi.org/10.1111/j.1540-6261.1991.tb03743.x",
    finding: "US firms that went public in 1975–84 did substantially worse than matched firms over the three years after their first day of trading, worst of all in busy IPO years.",
  },
  famaFrench2004: {
    kind: "review",
    title: "Fama & French (2004), \"The capital asset pricing model: theory and evidence\", Journal of Economic Perspectives 18(3), 25–46",
    url: "https://doi.org/10.1257/0895330042162430",
    finding: "The CAPM is still widely used to estimate the cost of equity and judge fund managers, but its empirical record is poor, poor enough to invalidate the way it is used in applications.",
  },
  famaFrench1992: {
    kind: "study",
    title: "Fama & French (1992), \"The cross-section of expected stock returns\", Journal of Finance 47(2), 427–465",
    url: "https://doi.org/10.1111/j.1540-6261.1992.tb04398.x",
    finding: "Size and book-to-market explained the differences in US average share returns; once beta was allowed to vary separately from size, beta itself had no relation to average returns.",
  },
  jegadeeshTitman1993: {
    kind: "study",
    title: "Jegadeesh & Titman (1993), \"Returns to buying winners and selling losers\", Journal of Finance 48(1), 65–91",
    url: "https://doi.org/10.1111/j.1540-6261.1993.tb04702.x",
    finding: "Buying recent winners and selling recent losers earned significant returns over 3 to 12 months, not explained by risk; part of the gain reversed over the next two years.",
  },
  lakonishok1994: {
    kind: "study",
    title: "Lakonishok, Shleifer & Vishny (1994), \"Contrarian investment, extrapolation, and risk\", Journal of Finance 49(5), 1541–1578",
    url: "https://doi.org/10.1111/j.1540-6261.1994.tb04772.x",
    finding: "Value strategies (shares cheap relative to earnings, dividends or book value) earned higher returns because they exploit investors\u2019 mistakes, the authors argue, not because they are riskier.",
  },
  mcleanPontiff2016: {
    kind: "study",
    title: "McLean & Pontiff (2016), \"Does academic research destroy stock return predictability?\", Journal of Finance 71(1), 5–32",
    url: "https://doi.org/10.1111/jofi.12365",
    finding: "Across 97 published return predictors, returns were 26% lower out of sample and 58% lower after publication, suggesting investors learn about mispricing from the research.",
  },
  malkiel2003: {
    kind: "review",
    title: "Malkiel (2003), \"The efficient market hypothesis and its critics\", Journal of Economic Perspectives 17(1), 59–82",
    url: "https://doi.org/10.1257/089533003321164958",
    finding: "A survey of the attacks on market efficiency, concluding that share markets are more efficient and less predictable than many academic papers suggest.",
  },
  shiller2003: {
    kind: "review",
    title: "Shiller (2003), \"From efficient markets theory to behavioral finance\", Journal of Economic Perspectives 17(1), 83–104",
    url: "https://doi.org/10.1257/089533003321164967",
    finding: "Faith in efficient markets was eroded by anomalies and evidence that prices move more than later dividends justify, leading to behavioural finance and the study of obstacles to smart money.",
  },
  famaFrench2010: {
    kind: "study",
    title: "Fama & French (2010), \"Luck versus skill in the cross-section of mutual fund returns\", Journal of Finance 65(5), 1915–1947",
    url: "https://doi.org/10.1111/j.1540-6261.2010.01598.x",
    finding: "Taken together, US active equity funds hold close to the market, so their high costs show up as lower returns for investors; few funds earn enough to cover their costs.",
  },
  carhart1997: {
    kind: "study",
    title: "Carhart (1997), \"On persistence in mutual fund performance\", Journal of Finance 52(1), 57–82",
    url: "https://doi.org/10.1111/j.1540-6261.1997.tb03808.x",
    finding: "Common factors and expenses almost completely explain why some funds keep doing well; the only real persistence is among the worst funds, and the results don\u2019t support skilled managers.",
  },
  barberOdean2000: {
    kind: "study",
    title: "Barber & Odean (2000), \"Trading is hazardous to your wealth\", Journal of Finance 55(2), 773–806",
    url: "https://doi.org/10.1111/0022-1082.00226",
    finding: "Among 66,465 US households, those who traded most earned 11.4% a year against the market\u2019s 17.9%; overconfidence can explain the trading and the poor results.",
  },
  odean1998: {
    kind: "study",
    title: "Odean (1998), \"Are investors reluctant to realize their losses?\", Journal of Finance 53(5), 1775–1798",
    url: "https://doi.org/10.1111/0022-1082.00072",
    finding: "In 10,000 brokerage accounts, investors were much more likely to sell winners than losers (the disposition effect), and later returns didn\u2019t justify it.",
  },
  grahamHarveyStructure: {
    kind: "survey",
    title: "Graham & Harvey (2002), \"How do CFOs make capital budgeting and capital structure decisions?\", Journal of Applied Corporate Finance 15(1), 8–23 (capital structure and the cost of capital)",
    url: "https://people.duke.edu/~charvey/Research/Published_Papers/P76_How_do_CFOs.pdf",
    finding: "Nearly 60% of surveyed US firms would use a single company-wide discount rate for a new project; about three-quarters used CAPM for the cost of equity. The main aim in setting debt was financial flexibility, tied to a target credit rating, not minimising the cost of capital; about 45% rated the tax advantage of debt important.",
  },
  kruegerWacc: {
    kind: "study",
    title: "Krüger, Landier & Thesmar (2015), \"The WACC fallacy: the real effects of using a unique discount rate\", Journal of Finance 70(3), 1253–1285",
    url: "https://doi.org/10.1111/jofi.12250",
    finding: "In US conglomerates, divisions riskier than the firm as a whole got more investment and safer ones less, as expected if one rate is used for all; acquisitions of riskier targets by safer bidders were received worse.",
  },
  myers2001: {
    kind: "review",
    title: "Myers (2001), \"Capital structure\", Journal of Economic Perspectives 15(2), 81–102",
    url: "https://doi.org/10.1257/jep.15.2.81",
    finding: "There is no universal theory of the debt–equity choice. The trade-off, pecking order and free cash flow theories each work for some firms in some circumstances.",
  },
  frankGoyal2009: {
    kind: "study",
    title: "Frank & Goyal (2009), \"Capital structure decisions: which factors are reliably important?\", Financial Management 38(1), 1–37",
    url: "https://doi.org/10.1111/j.1755-053X.2009.01026.x",
    finding: "For US listed firms 1950–2003, the most reliable factors were industry debt levels, market-to-book, tangible assets, profits (more profit, less debt), size and expected inflation; the evidence fits some versions of the trade-off theory.",
  },
  famaFrench2002rfs: {
    kind: "study",
    title: "Fama & French (2002), \"Testing trade-off and pecking order predictions about dividends and debt\", Review of Financial Studies 15(1), 1–33",
    url: "https://doi.org/10.1093/rfs/15.1.1",
    finding: "More profitable firms are less indebted, confirming the pecking order and contradicting the trade-off model; other patterns fit both, and short-term changes in investment and earnings are mostly absorbed by debt.",
  },
  twite2001: {
    kind: "study",
    title: "Twite (2001), \"Capital structure choices and taxes: evidence from the Australian dividend imputation tax system\", International Review of Finance 2(4), 217–234",
    url: "https://doi.org/10.1111/1468-2443.00027",
    finding: "After Australia introduced dividend imputation in 1987, firms changed their capital structure in line with its incentives: less debt, varying with each firm\u2019s effective tax rate, and more outside equity.",
  },
  graham2000: {
    kind: "study",
    title: "Graham (2000), \"How big are the tax benefits of debt?\", Journal of Finance 55(5), 1901–1941",
    url: "https://doi.org/10.1111/0022-1082.00277",
    finding: "For US firms, the tax benefit of debt was about 9.7% of firm value, or as low as 4.3% net of personal taxes; large, profitable firms with low distress costs used debt conservatively.",
  },
  bravPayout2005: {
    kind: "survey",
    title: "Brav, Graham, Harvey & Michaely (2005), \"Payout policy in the 21st century\", Journal of Financial Economics 77(3), 483–527",
    url: "https://doi.org/10.1016/j.jfineco.2004.07.004",
    finding: "From 384 surveyed finance executives: managers are very reluctant to cut dividends and smooth them; many now use buybacks as a more flexible alternative, paid from cash left after investment; their views give at most moderate support to agency, signalling and clientele explanations.",
  },
  shleiferVishny1997: {
    kind: "review",
    title: "Shleifer & Vishny (1997), \"A survey of corporate governance\", Journal of Finance 52(2), 737–783",
    url: "https://doi.org/10.1111/j.1540-6261.1997.tb04820.x",
    finding: "A survey of research on corporate governance, stressing the importance of legal protection of investors and of concentrated ownership in governance systems around the world.",
  },
  allayannisWeston2001: {
    kind: "study",
    title: "Allayannis & Weston (2001), \"The use of foreign currency derivatives and firm market value\", Review of Financial Studies 14(1), 243–276",
    url: "https://doi.org/10.1093/rfs/14.1.243",
    finding: "Among 720 large US firms in 1990–95, those using currency derivatives were valued higher, a premium of about 4.87% of firm value for firms exposed to exchange rates.",
  },
  jinJorion2006: {
    kind: "study",
    title: "Jin & Jorion (2006), \"Firm value and hedging: evidence from U.S. oil and gas producers\", Journal of Finance 61(2), 893–919",
    url: "https://doi.org/10.1111/j.1540-6261.2006.00858.x",
    finding: "For 119 US oil and gas producers in 1998–2001, hedging reduced share price sensitivity to oil and gas prices but did not seem to affect their market values.",
  },
  guayKothari2003: {
    kind: "study",
    title: "Guay & Kothari (2003), \"How much do firms hedge with derivatives?\", Journal of Financial Economics 70(3), 423–461",
    url: "https://doi.org/10.1016/S0304-405X(03)00179-X",
    finding: "Among 234 large non-financial derivative users, even extreme moves in rates and prices would change the median firm\u2019s derivative portfolio by amounts small relative to its size and cash flows.",
  },
  kerrLernerSchoar: {
    kind: "study",
    title: "Kerr, Lerner & Schoar (2014), \"The consequences of entrepreneurial finance: evidence from angel financings\", Review of Financial Studies 27(1), 20–55",
    url: "https://doi.org/10.1093/rfs/hhr098",
    finding: "Ventures funded by two successful US angel groups did better than ventures they only just rejected: better survival, growth and later exits. But being funded didn't make it easier to raise money later, suggesting the angels' advice and connections mattered more than the money.",
  },
  mollick2014: {
    kind: "study",
    title: "Mollick (2014), \"The dynamics of crowdfunding: an exploratory study\", Journal of Business Venturing 29(1), 1–16",
    url: "https://doi.org/10.1016/j.jbusvent.2013.06.005",
    finding: "Across 48,500 Kickstarter projects, success went with the founders' personal networks and the project's quality. Most founders delivered what they promised, but over 75% delivered late.",
  },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;
