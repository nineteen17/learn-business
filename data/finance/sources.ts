/**
 * Every source a Business finance evidence badge can cite. The badge rule (docs/FINANCE.md), as in Management:
 * - 🟢 standard method cites a textbook (or, for a legal rule, the Act);
 * - 🟡 works with caveats and 🔴 contested cite a review, survey or study.
 * tests/finance.test.ts enforces it.
 *
 * Checked 2 December 2026: the OpenStax sections from the books' own pages; Graham & Harvey's figures from the authors' published
 * summary (Journal of Applied Corporate Finance, 2002) and the DOI from Crossref.
 */
export type SourceKind = "textbook" | "law" | "survey" | "review" | "study" | "original";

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
} satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;
