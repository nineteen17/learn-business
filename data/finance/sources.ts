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
} satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;
