/**
 * Every source a Management evidence badge can cite. The badge rule (docs/MANAGEMENT.md):
 * - 🟢 standard technique cites a textbook;
 * - 🟡 works with caveats and 🔴 contested cite a review, meta-analysis or study.
 * tests/management.test.ts enforces it.
 *
 * Checked 1 December 2026: the OpenStax sections from the book's own contents; the studies from their
 * publishers' records (Crossref) and abstracts.
 */
export type SourceKind = "textbook" | "survey" | "review" | "study" | "original";

export interface Source {
  kind: SourceKind;
  title: string;
  url?: string;
  /** the finding, for reviews and studies */
  finding?: string;
}

const OS = "https://openstax.org/books/principles-managerial-accounting/pages/";
const os = (slug: string, section: string, name: string): Source => ({
  kind: "textbook",
  title: `OpenStax, Principles of Accounting, Volume 2: Managerial Accounting, ${section} "${name}"`,
  url: `${OS}${slug}`,
});

export const SOURCES = {
  osMgmtVsFin: os("1-2-distinguish-between-financial-and-managerial-accounting", "1.2", "Distinguish between Financial and Managerial Accounting"),
  osCostBehaviour: os("2-2-identify-and-apply-basic-cost-behavior-patterns", "2.2", "Identify and Apply Basic Cost Behavior Patterns"),
  osHighLow: os("2-3-estimate-a-variable-and-fixed-cost-equation-and-predict-future-costs", "2.3", "Estimate a Variable and Fixed Cost Equation and Predict Future Costs"),
  osContribution: os("3-1-explain-contribution-margin-and-calculate-contribution-margin-per-unit-contribution-margin-ratio-and-total-contribution-margin", "3.1", "Explain Contribution Margin and Calculate Contribution Margin per Unit, Contribution Margin Ratio, and Total Contribution Margin"),
  osSensitivity: os("3-3-perform-break-even-sensitivity-analysis-for-a-single-product-under-changing-business-situations", "3.3", "Perform Break-Even Sensitivity Analysis for a Single Product under Changing Business Situations"),
  osProductCosts: os("4-2-describe-and-identify-the-three-major-components-of-product-costs-under-job-order-costing", "4.2", "Describe and Identify the Three Major Components of Product Costs under Job Order Costing"),
  osJobVsProcess: os("4-1-distinguish-between-job-order-costing-and-process-costing", "4.1", "Distinguish between Job Order Costing and Process Costing"),
  osJobCost: os("4-5-compute-the-cost-of-a-job-using-job-order-costing", "4.5", "Compute the Cost of a Job Using Job Order Costing"),
  osJobService: os("4-8-explain-how-a-job-order-cost-system-applies-to-a-nonmanufacturing-environment", "4.8", "Explain How a Job Order Cost System Applies to a Nonmanufacturing Environment"),
  osProcess: os("5-1-compare-and-contrast-job-order-costing-and-process-costing", "5.1", "Compare and Contrast Job Order Costing and Process Costing"),
  osTraditional: os("6-1-calculate-predetermined-overhead-and-total-cost-under-the-traditional-allocation-method", "6.1", "Calculate Predetermined Overhead and Total Cost under the Traditional Allocation Method"),
  osAbc: os("6-3-calculate-activity-based-product-costs", "6.3", "Calculate Activity-Based Product Costs"),
  osAbcCompare: os("6-4-compare-and-contrast-traditional-and-activity-based-costing-systems", "6.4", "Compare and Contrast Traditional and Activity-Based Costing Systems"),
  osRelevant: os("10-1-identify-relevant-information-for-decision-making", "10.1", "Identify Relevant Information for Decision-Making"),
  kotlerPricing: {
    kind: "textbook",
    title: "Kotler & Armstrong, Principles of Marketing (Pearson), the chapters on pricing: customer value-based, cost-based and competition-based pricing",
  },

  andersonSimester: {
    kind: "study",
    title: "Anderson & Simester (2003), \"Effects of $9 Price Endings on Retail Sales: Evidence from Field Experiments\", Quantitative Marketing and Economics 1, 93–110",
    url: "https://www.kellogg.northwestern.edu/faculty/research/detail/2003/effects-of-9-price-endings-on-retail-sales-evidence",
    finding: "In three field experiments with a mail-order clothing retailer, a $9 price ending raised demand in all three; the effect was stronger for new items and weaker when the item also had a \"Sale\" sign.",
  },
  yangMenus: {
    kind: "study",
    title: "Yang (2012), \"Eye movements on restaurant menus: A revisitation on gaze motion and consumer scanpaths\", International Journal of Hospitality Management 31, 1021–1029",
    url: "https://doi.org/10.1016/j.ijhm.2011.12.008",
    finding: "An eye-tracking study of diners reading a two-page menu found no evidence of the long-claimed \"sweet spot\": people read the menu in order, like a book, and least looked at the bottom corners.",
  },
  pauwelsPromotions: {
    kind: "study",
    title: "Pauwels, Hanssens & Siddarth (2002), \"The Long-Term Effects of Price Promotions on Category Incidence, Brand Choice, and Purchase Quantity\", Journal of Marketing Research 39(4), 421–439",
    url: "https://doi.org/10.1509/jmkr.39.4.421.19114",
    finding: "Using weekly scanner data for two grocery products, permanent effects of price promotions were \"virtually absent\": sales rose during the promotion and then returned to where they were.",
  },

  kasavanaSmith: { kind: "original", title: "Kasavana & Smith (1982), Menu Engineering: A Practical Guide to Menu Analysis (Hospitality Publications)" },
  kaplanAnderson: {
    kind: "original",
    title: "Kaplan & Anderson (2004), \"Time-Driven Activity-Based Costing\", Harvard Business Review, November 2004",
    url: "https://hbr.org/2004/11/time-driven-activity-based-costing",
  },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;
