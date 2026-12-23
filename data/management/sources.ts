/**
 * Every source a Management evidence badge can cite. The badge rule (docs/MANAGEMENT.md):
 * - 🟢 standard technique cites a textbook (or, for a legal rule, the Act);
 * - 🟡 works with caveats and 🔴 contested cite a review, meta-analysis or study.
 * tests/management.test.ts enforces it.
 *
 * Checked 1 December 2026 (Parts 3–4's added the same day): the OpenStax sections from the book's own contents; the studies from their
 * publishers' records (Crossref) and abstracts.
 * Part 7 (Customers and sales) added 23 December 2026: the OpenStax Principles of Marketing sections read on openstax.org; the
 * studies from their publishers' records and abstracts (RePEc, NBER, HBS); the Unsolicited Electronic Messages Act read on
 * legislation.govt.nz (version as at 28 October 2021).
 */
import { LAW_SOURCES } from "@/data/law/sources";

export type SourceKind = "textbook" | "law" | "survey" | "review" | "study" | "original";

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

const MK = "https://openstax.org/books/principles-marketing/pages/";
const mk = (slug: string, section: string, name: string): Source => ({
  kind: "textbook",
  title: `OpenStax, Principles of Marketing, ${section} "${name}"`,
  url: `${MK}${slug}`,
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
  osBreakEven: os("3-2-calculate-a-break-even-point-in-units-and-dollars", "3.2", "Calculate a Break-Even Point in Units and Dollars"),
  osMultiProduct: os("3-4-perform-break-even-sensitivity-analysis-for-a-multi-product-environment-under-changing-business-situations", "3.4", "Perform Break-Even Sensitivity Analysis for a Multi-Product Environment under Changing Business Situations"),
  osMarginOfSafety: os("3-5-calculate-and-interpret-a-companys-margin-of-safety-and-operating-leverage", "3.5", "Calculate and Interpret a Company's Margin of Safety and Operating Leverage"),
  osSpecialOrder: os("10-2-evaluate-and-determine-whether-to-accept-or-reject-a-special-order", "10.2", "Evaluate and Determine Whether to Accept or Reject a Special Order"),
  osMakeOrBuy: os("10-3-evaluate-and-determine-whether-to-make-or-buy-a-component", "10.3", "Evaluate and Determine Whether to Make or Buy a Component"),
  osKeepOrDrop: os("10-4-evaluate-and-determine-whether-to-keep-or-discontinue-a-segment-or-product", "10.4", "Evaluate and Determine Whether to Keep or Discontinue a Segment or Product"),
  osConstrained: os("10-6-evaluate-and-determine-how-to-make-decisions-when-resources-are-constrained", "10.6", "Evaluate and Determine How to Make Decisions When Resources Are Constrained"),
  osBudgets: os("7-1-describe-how-and-why-managers-use-budgets", "7.1", "Describe How and Why Managers Use Budgets"),
  osOperatingBudgets: os("7-2-prepare-operating-budgets", "7.2", "Prepare Operating Budgets"),
  osFinancialBudgets: os("7-3-prepare-financial-budgets", "7.3", "Prepare Financial Budgets"),
  osFlexible: os("7-4-prepare-flexible-budgets", "7.4", "Prepare Flexible Budgets"),
  osBudgetGoals: os("7-5-explain-how-budgets-are-used-to-evaluate-goals", "7.5", "Explain How Budgets Are Used to Evaluate Goals"),
  osStandard: os("8-1-explain-how-and-why-a-standard-cost-is-developed", "8.1", "Explain How and Why a Standard Cost Is Developed"),
  osMaterials: os("8-2-compute-and-evaluate-materials-variances", "8.2", "Compute and Evaluate Materials Variances"),
  osVarianceUse: os("8-5-describe-how-companies-use-variance-analysis", "8.5", "Describe How Companies Use Variance Analysis"),
  osPerformance: os("12-1-explain-the-importance-of-performance-measurement", "12.1", "Explain the Importance of Performance Measurement"),
  osEffectiveMeasures: os("12-2-identify-the-characteristics-of-an-effective-performance-measure", "12.2", "Identify the Characteristics of an Effective Performance Measure"),
  osScorecard: os("12-4-describe-the-balanced-scorecard-and-explain-how-it-is-used", "12.4", "Describe the Balanced Scorecard and Explain How It Is Used"),
  osmHr: {
    kind: "textbook",
    title: "OpenStax, Principles of Management, 11.1 \"An Introduction to Human Resource Management\"",
    url: "https://openstax.org/books/principles-management/pages/11-1-an-introduction-to-human-resource-management",
  },
  osmMotivation: {
    kind: "textbook",
    title: "OpenStax, Principles of Management, 14.2 \"Content Theories of Motivation\" (Maslow and Herzberg, with their critiques)",
    url: "https://openstax.org/books/principles-management/pages/14-2-content-theories-of-motivation",
  },
  osobFeedback: {
    kind: "textbook",
    title: "OpenStax, Organizational Behavior, 8.3 \"Feedback\"",
    url: "https://openstax.org/books/organizational-behavior/pages/8-3-feedback",
  },
  osobIncentives: {
    kind: "textbook",
    title: "OpenStax, Organizational Behavior, 8.5 \"Individual and Group Incentive Plans\"",
    url: "https://openstax.org/books/organizational-behavior/pages/8-5-individual-and-group-incentive-plans",
  },
  osmSwot: {
    kind: "textbook",
    title: "OpenStax, Principles of Management, 8.2 \"Using SWOT for Strategic Analysis\"",
    url: "https://openstax.org/books/principles-management/pages/8-2-using-swot-for-strategic-analysis",
  },
  osmFiveForces: {
    kind: "textbook",
    title: "OpenStax, Principles of Management, 8.4 \"A Firm's Micro Environment: Porter's Five Forces\"",
    url: "https://openstax.org/books/principles-management/pages/8-4-a-firms-micro-environment-porters-five-forces",
  },
  osmCompetitive: {
    kind: "textbook",
    title: "OpenStax, Principles of Management, 8.6 \"Competition, Strategy, and Competitive Advantage\"",
    url: "https://openstax.org/books/principles-management/pages/8-6-competition-strategy-and-competitive-advantage",
  },
  osmMission: {
    kind: "textbook",
    title: "OpenStax, Principles of Management, 9.2 \"Firm Vision and Mission\"",
    url: "https://openstax.org/books/principles-management/pages/9-2-firm-vision-and-mission",
  },
  osmPlanning: {
    kind: "textbook",
    title: "OpenStax, Principles of Management, 17.1 \"Is Planning Important?\"",
    url: "https://openstax.org/books/principles-management/pages/17-1-is-planning-important",
  },
  oseModel: {
    kind: "textbook",
    title: "OpenStax, Entrepreneurship, 11.2 \"Designing the Business Model\"",
    url: "https://openstax.org/books/entrepreneurship/pages/11-2-designing-the-business-model",
  },
  oseGrowth: {
    kind: "textbook",
    title: "OpenStax, Entrepreneurship, 10.5 \"Growth: Signs, Pains, and Cautions\"",
    url: "https://openstax.org/books/entrepreneurship/pages/10-5-growth-signs-pains-and-cautions",
  },
  oseRisk: {
    kind: "textbook",
    title: "OpenStax, Entrepreneurship, 13.7 \"Mitigating and Managing Risks\"",
    url: "https://openstax.org/books/entrepreneurship/pages/13-7-mitigating-and-managing-risks",
  },
  druryBudgeting: {
    kind: "textbook",
    title: "Drury, Management and Cost Accounting (Cengage), the chapters on budgeting: incremental, zero-based and activity-based budgeting, and rolling budgets",
  },
  osfTradeCredit: {
    kind: "textbook",
    title: "OpenStax, Principles of Finance, 19.2 \"What Is Trade Credit?\"",
    url: "https://openstax.org/books/principles-finance/pages/19-2-what-is-trade-credit",
  },
  osbResources: {
    kind: "textbook",
    title: "OpenStax, Introduction to Business, 10.4 \"Pulling It Together: Resource Planning\"",
    url: "https://openstax.org/books/introduction-business/pages/10-4-pulling-it-together-resource-planning",
  },
  osbImproving: {
    kind: "textbook",
    title: "OpenStax, Introduction to Business, 10.6 \"Looking for a Better Way: Improving Production and Operations\"",
    url: "https://openstax.org/books/introduction-business/pages/10-6-looking-for-a-better-way-improving-production-and-operations",
  },
  slackOps: {
    kind: "textbook",
    title: "Slack, Brandon-Jones & Burgess, Operations Management (Pearson): the chapters on capacity and demand forecasting, queues (including Little's law), inventory (EOQ and reorder points), scheduling, and lean",
  },
  eraBreaks: {
    kind: "law",
    title: "Employment Relations Act 2000, section 69ZD: rest breaks and meal breaks",
    url: "https://www.legislation.govt.nz/act/public/2000/0024/latest/DLM6803508.html",
  },
  holidaysAct: {
    kind: "law",
    title: "Holidays Act 2003, sections 50 (at least time and a half for working on a public holiday) and 56 (an alternative holiday)",
    url: "https://www.legislation.govt.nz/act/public/2003/0129/latest/whole.html",
  },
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

  libbyLindsay: {
    kind: "survey",
    title: "Libby & Lindsay (2010), \"Beyond budgeting or budgeting reconsidered? A survey of North-American budgeting practice\", Management Accounting Research 21(1), 56–75",
    url: "https://doi.org/10.1016/j.mar.2009.10.003",
    finding: "Surveys of mid-sized and large North-American organisations found most still used annual budgets and weren't planning to drop them; rather than abandon budgets, they were adding forward-looking forecasts, and some used rolling budgets alongside the annual one.",
  },
  derfussParticipation: {
    kind: "review",
    title: "Derfuss (2016), \"Reconsidering the participative budgeting–performance relation: A meta-analysis\", The British Accounting Review 48(1), 17–37",
    url: "https://doi.org/10.1016/j.bar.2015.07.001",
    finding: "A meta-analysis of the studies found involving managers in setting their budgets is linked to better departmental, budget and managerial performance across settings; the link with the whole organisation's performance was mixed and didn't hold everywhere.",
  },
  lockeLatham: {
    kind: "review",
    title: "Locke & Latham (2002), \"Building a practically useful theory of goal setting and task motivation: A 35-year odyssey\", American Psychologist 57(9), 705–717",
    url: "https://doi.org/10.1037/0003-066X.57.9.705",
    finding: "A review of decades of studies: specific, difficult goals lead to higher performance than easy or \"do your best\" goals, provided people are committed, get feedback and have the ability; the effect is weaker for complex tasks people don't yet know how to do.",
  },
  ordonezGoals: {
    kind: "original",
    title: "Ordóñez, Schweitzer, Galinsky & Bazerman (2009), \"Goals Gone Wild: The Systematic Side Effects of Overprescribing Goal Setting\", Academy of Management Perspectives 23(1), 6–16",
    url: "https://repository.upenn.edu/mgmt_papers/325",
  },
  jensenBudgets: {
    kind: "original",
    title: "Jensen (2003), \"Paying People to Lie: the Truth about the Budgeting Process\", European Financial Management 9(3), 379–406",
    url: "https://doi.org/10.1111/1468-036X.00226",
  },
  hopeFraser: { kind: "original", title: "Hope & Fraser (2003), Beyond Budgeting: How Managers Can Break Free from the Annual Performance Trap (Harvard Business School Press)" },
  gapScheduling: {
    kind: "study",
    title: "Williams, Lambert, Kesavan et al. (2018), Stable Scheduling Increases Productivity and Sales: The Stable Scheduling Study (WorkLife Law, University of California Hastings)",
    url: "https://worklifelaw.org/wp-content/uploads/2018/03/Stable-Scheduling-Study-Report.pdf",
    finding: "A randomised experiment in 28 Gap stores over 10 months: stores given more stable, predictable schedules (and staff input into them) saw median sales rise 7% and labour productivity 5% against the control stores.",
  },
  bloomIndia: {
    kind: "study",
    title: "Bloom, Eifert, Mahajan, McKenzie & Roberts (2013), \"Does Management Matter? Evidence from India\", Quarterly Journal of Economics 128(1), 1–51",
    url: "https://doi.org/10.1093/qje/qjs044",
    finding: "A randomised experiment in Indian textile plants: free consulting on standard management practices (quality checks, inventory control, maintenance, records) raised productivity by 17% in the first year, through better quality, efficiency and less inventory.",
  },
  haynesChecklist: {
    kind: "study",
    title: "Haynes et al. (2009), \"A Surgical Safety Checklist to Reduce Morbidity and Mortality in a Global Population\", New England Journal of Medicine 360, 491–499",
    url: "https://pubmed.ncbi.nlm.nih.gov/19144931/",
    finding: "In eight hospitals, deaths after surgery fell from 1.5% before a 19-item checklist was introduced to 0.8% after (a before-and-after comparison, not a randomised trial).",
  },
  urbachChecklist: {
    kind: "study",
    title: "Urbach et al. (2014), \"Introduction of Surgical Safety Checklists in Ontario, Canada\", New England Journal of Medicine 370, 1029–1038",
    url: "https://doi.org/10.1056/NEJMsa1308261",
    finding: "When checklists were made compulsory across 101 Ontario hospitals, deaths and complications after surgery didn't fall significantly (0.71% before, 0.65% after).",
  },
  morarosLean: {
    kind: "review",
    title: "Moraros, Lemstra & Nwankwo (2016), \"Lean interventions in healthcare: do they actually work? A systematic literature review\", International Journal for Quality in Health Care (2016)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4833201",
    finding: "A systematic review of 22 studies: lean improved some process measures (such as patient flow), but the evidence did not support claims that it improves quality of care, staff or patient satisfaction, or health outcomes.",
  },
  goodhart: {
    kind: "original",
    title: "Goodhart (1975), \"Problems of Monetary Management: The U.K. Experience\", Papers in Monetary Economics, Reserve Bank of Australia; and Kerr (1975), \"On the Folly of Rewarding A, While Hoping for B\", Academy of Management Journal 18(4), 769–783",
  },
  kaplanNorton: {
    kind: "original",
    title: "Kaplan & Norton (1992), \"The Balanced Scorecard: Measures That Drive Performance\", Harvard Business Review 70(1), 71–79",
  },
  davisAlbright: {
    kind: "study",
    title: "Davis & Albright (2004), \"An investigation of the effect of Balanced Scorecard implementation on financial performance\", Management Accounting Research 15(2), 135–153",
    url: "https://doi.org/10.1016/j.mar.2003.11.001",
    finding: "In one bank, the branches that adopted a balanced scorecard improved on key financial measures over the period, while the branches that didn't showed no meaningful change (a small quasi-experiment: nine branches, not randomly assigned).",
  },
  ittnerScorecard: {
    kind: "study",
    title: "Ittner, Larcker & Meyer (2003), \"Subjectivity and the Weighting of Performance Measures: Evidence from a Balanced Scorecard\", The Accounting Review 78(3), 725–758",
    url: "https://doi.org/10.2308/accr.2003.78.3.725",
    finding: "In a financial services firm, supervisors weighted the scorecard subjectively, leaned on the financial measures, and changed the criteria from period to period; staff complained of favouritism and the scorecard was abandoned.",
  },
  hoqueScorecard: {
    kind: "review",
    title: "Hoque (2014), \"20 years of studies on the balanced scorecard: Trends, accomplishments, gaps and opportunities for future research\", The British Accounting Review 46(1), 33–59",
    url: "https://doi.org/10.1016/j.bar.2013.10.003",
    finding: "A review of the balanced scorecard research from 1992 to 2011: a large literature, mostly case studies and surveys, with few studies able to show that adopting a scorecard causes better performance.",
  },
  reichheldNps: {
    kind: "original",
    title: "Reichheld (2003), \"The One Number You Need to Grow\", Harvard Business Review 81(12), 46–54",
  },
  keininghamNps: {
    kind: "study",
    title: "Keiningham, Cooil, Andreassen & Aksoy (2007), \"A Longitudinal Examination of Net Promoter and Firm Revenue Growth\", Journal of Marketing 71(3), 39–51",
    url: "https://doi.org/10.1509/jmkg.71.3.39",
    finding: "Using 21 Norwegian firms and over 15,500 customer interviews, the authors could not replicate the claim that Net Promoter is clearly superior to other customer satisfaction measures at predicting growth.",
  },
  lucaYelp: {
    kind: "study",
    title: "Luca (2016), \"Reviews, Reputation, and Revenue: The Case of Yelp.com\", Harvard Business School Working Paper 12-016",
    url: "https://www.library.hbs.edu/working-knowledge/the-yelp-factor-are-consumer-reviews-good-for-business",
    finding: "Seattle restaurants, 2003–2009: a one-star higher Yelp rating was linked to 5–9% more revenue, for independent restaurants but not chains. Using Yelp's rounding of ratings, the effect showed up even between restaurants of the same underlying quality.",
  },
  bousheyTurnover: {
    kind: "review",
    title: "Boushey & Glynn (2012), \"There Are Significant Business Costs to Replacing Employees\", Center for American Progress",
    url: "https://www.americanprogress.org/article/there-are-significant-business-costs-to-replacing-employees/",
    finding: "A review of 30 case studies: the typical (median) cost of replacing an employee was 21% of a year's pay for most jobs, and about 16% for jobs paying under US$30,000; estimates ranged widely, from 6% to over 200%.",
  },
  sackettSelection: {
    kind: "review",
    title: "Sackett, Zhang, Berry & Lievens (2022), \"Revisiting Meta-Analytic Estimates of Validity in Personnel Selection\", Journal of Applied Psychology 107, 2040–2068",
    url: "https://doi.org/10.1037/apl0000994",
    finding: "Re-estimating the classic figures without an over-correction: most hiring methods predict job performance less well than thought (by .10–.20). Structured interviews come out top (about .42); work samples (.33) and cognitive ability tests (.31) next; unstructured interviews (.19) much lower.",
  },
  schmidtHunter: {
    kind: "review",
    title: "Schmidt & Hunter (1998), \"The Validity and Utility of Selection Methods in Personnel Psychology\", Psychological Bulletin 124(2), 262–274",
    url: "https://doi.org/10.1037/0033-2909.124.2.262",
    finding: "The classic summary of 85 years of research: work samples (.54), cognitive ability (.51) and structured interviews (.51) predicted performance best, unstructured interviews less (.38). Later revised downwards (Sackett et al., 2022).",
  },
  arthurTraining: {
    kind: "review",
    title: "Arthur, Bennett, Edens & Bell (2003), \"Effectiveness of Training in Organizations: A Meta-Analysis of Design and Evaluation Features\", Journal of Applied Psychology 88(2), 234–245",
    url: "https://doi.org/10.1037/0021-9010.88.2.234",
    finding: "Across about 1,150 effects, training had a medium-to-large effect on learning, on behaviour at work and on results (d about 0.6), varying with the method, the skill trained and how it was measured.",
  },
  lazearSafelite: {
    kind: "study",
    title: "Lazear (2000), \"Performance Pay and Productivity\", American Economic Review 90(5), 1346–1361",
    url: "https://doi.org/10.1257/aer.90.5.1346",
    finding: "When Safelite Glass switched windscreen fitters from hourly pay to piece rates, output per worker rose 44%: about half from people working harder, half from the firm attracting and keeping more productive workers.",
  },
  jenkinsIncentives: {
    kind: "review",
    title: "Jenkins, Mitra, Gupta & Shaw (1998), \"Are Financial Incentives Related to Performance? A Meta-Analytic Review of Empirical Research\", Journal of Applied Psychology 83(5), 777–787",
    url: "https://doi.org/10.1037/0021-9010.83.5.777",
    finding: "Across 39 studies, financial incentives were related to the quantity of work (a corrected correlation of .34) but not to its quality.",
  },
  gneezyFine: {
    kind: "study",
    title: "Gneezy & Rustichini (2000), \"A Fine Is a Price\", Journal of Legal Studies 29(1), 1–17",
    url: "https://doi.org/10.1086/468061",
    finding: "Ten Israeli day-care centres: where a fine for picking children up late was introduced, late pick-ups rose significantly, and stayed high after the fine was removed. The fine seemed to turn a social obligation into a price.",
  },
  lynnTipping: {
    kind: "review",
    title: "Lynn & McCall (2000), \"Gratitude and gratuity: a meta-analysis of research on the service-tipping relationship\", Journal of Socio-Economics 29(2), 203–214",
    url: "https://doi.org/10.1016/S1053-5357(00)00062-7",
    finding: "Across 13 studies and over 2,500 dining parties, tip size was only weakly related to customers' ratings of the service: tips are a poor measure of service and a weak incentive for it.",
  },
  klugerFeedback: {
    kind: "review",
    title: "Kluger & DeNisi (1996), \"The Effects of Feedback Interventions on Performance: A Historical Review, a Meta-Analysis, and a Preliminary Feedback Intervention Theory\", Psychological Bulletin 119(2), 254–284",
    url: "https://doi.org/10.1037/0033-2909.119.2.254",
    finding: "Across 607 effects, feedback improved performance on average (d = .41), but in over a third of cases it made performance worse, especially when it drew attention to the person rather than the task.",
  },
  bloomWms: {
    kind: "survey",
    title: "Bloom & Van Reenen (2007), \"Measuring and Explaining Management Practices Across Firms and Countries\", Quarterly Journal of Economics 122(4), 1351–1408",
    url: "https://doi.org/10.1162/qjec.2007.122.4.1351",
    finding: "Interviews scoring monitoring, targets and incentives in 732 medium-sized firms in four countries: better-scored firms had higher productivity, profitability and survival, and there was a long tail of badly managed firms, linked to weak competition and family firms passed to the eldest son.",
  },
  wahbaMaslow: {
    kind: "review",
    title: "Wahba & Bridwell (1976), \"Maslow reconsidered: A review of research on the need hierarchy theory\", Organizational Behavior and Human Performance 15(2), 212–240",
    url: "https://doi.org/10.1016/0030-5073(76)90038-6",
    finding: "Reviewing the studies that tested it, the authors found little consistent evidence for Maslow's ranking of needs or for people moving up it in order, and called it close to untestable.",
  },
  houseHerzberg: {
    kind: "review",
    title: "House & Wigdor (1967), \"Herzberg's Dual-Factor Theory of Job Satisfaction and Motivation: A Review of the Evidence and a Criticism\", Personnel Psychology 20(4), 369–389",
    url: "https://doi.org/10.1111/j.1744-6570.1967.tb02440.x",
    finding: "The split between 'motivators' and 'hygiene factors' mostly appears when people are asked to recall good and bad times at work, where they tend to credit themselves for the good and blame circumstances for the bad; other methods don't reproduce it.",
  },
  pittengerMbti: {
    kind: "review",
    title: "Pittenger (2005), \"Cautionary Comments Regarding the Myers-Briggs Type Indicator\", Consulting Psychology Journal 57(3), 210–221",
    url: "https://doi.org/10.1037/1065-9293.57.3.210",
    finding: "The MBTI's types are less stable than its theory needs (many people get a different type when retested weeks later), and there's little evidence that type predicts job performance, so it shouldn't be used for hiring.",
  },
  barrickMount: {
    kind: "review",
    title: "Barrick & Mount (1991), \"The Big Five Personality Dimensions and Job Performance: A Meta-Analysis\", Personnel Psychology 44(1), 1–26",
    url: "https://doi.org/10.1111/j.1744-6570.1991.tb00688.x",
    finding: "Of the Big Five personality traits, conscientiousness was the one consistent (if modest) predictor of job performance across job types.",
  },
  porterStrategy: {
    kind: "original",
    title: "Porter (1979), \"How Competitive Forces Shape Strategy\", Harvard Business Review 57(2), 137–145; and Porter (1980), Competitive Strategy (Free Press)",
  },
  brinckmannPlanning: {
    kind: "review",
    title: "Brinckmann, Grichnik & Kapsa (2010), \"Should entrepreneurs plan or just storm the castle? A meta-analysis on contextual factors impacting the business planning–performance relationship in small firms\", Journal of Business Venturing 25(1), 24–40",
    url: "https://doi.org/10.1016/j.jbusvent.2008.10.007",
    finding: "A meta-analysis of small firms: business planning is positively related to performance, but modestly, and the link depends on the setting (it is weaker for brand-new firms than established ones, and varies with the culture). The authors suggest combining planning with learning as you go.",
  },
  campbellHuntStrategy: {
    kind: "review",
    title: "Campbell-Hunt (2000), \"What have we learned about generic competitive strategy? A meta-analysis\", Strategic Management Journal 21(2), 127–154",
    url: "https://doi.org/10.1002/(SICI)1097-0266(200002)21:2%3C127::AID-SMJ75%3E3.0.CO;2-1",
    finding: "Cost and differentiation do describe how firms compete, but the prediction that firms must pick one or perform worse ('stuck in the middle') was not supported by the combined studies.",
  },
  hillWestbrookSwot: {
    kind: "study",
    title: "Hill & Westbrook (1997), \"SWOT analysis: It's time for a product recall\", Long Range Planning 30(1), 46–52",
    url: "https://doi.org/10.1016/S0024-6301(96)00095-7",
    finding: "Over 20 UK manufacturers' SWOT analyses, made with 14 consulting firms: long lists (over 40 factors on average), vague descriptions, no priorities and no checking, and nobody used the results in the later stages of planning.",
  },
  stawBandwagons: {
    kind: "study",
    title: "Staw & Epstein (2000), \"What Bandwagons Bring: Effects of Popular Management Techniques on Corporate Performance, Reputation, and CEO Pay\", Administrative Science Quarterly 45(3), 523–556",
    url: "https://doi.org/10.2307/2667108",
    finding: "Large US firms associated with popular techniques (quality programmes, empowerment, teams) did not perform better economically, but they were more admired, rated as better managed, and paid their chief executives more.",
  },
  statsNzSurvival: {
    kind: "survey",
    title: "Stats NZ, New Zealand business demography statistics: At February 2025, Table 11 (survival rates of enterprise births by industry)",
    url: "https://www.stats.govt.nz/information-releases/new-zealand-business-demography-statistics-at-february-2025/",
    finding: "Of New Zealand enterprises born in 2015, 84% were still operating a year later, 44% after five years and 27% after ten (provisional). In accommodation and food services: 86%, 40% and 23%.",
  },
  headdClosure: {
    kind: "study",
    title: "Headd (2003), \"Redefining Business Success: Distinguishing Between Closure and Failure\", Small Business Economics 21(1), 51–61",
    url: "https://doi.org/10.1023/A:1024433630958",
    finding: "US Census data: about half of new employer firms survived beyond four years, and about a third of the owners of closed businesses said the business was successful when it closed. Closure isn't the same as failure.",
  },
  /* ───────────── Part 5: supply chain (checked 23 December 2026) ───────────── */
  customsPayments: {
    kind: "law",
    title: "NZ Customs Service, \"Import payments\": duty is worked out on the goods' Customs value; GST of 15% on the Customs value plus duty, shipping and insurance",
    url: "https://www.customs.govt.nz/business/import/import-payments/",
  },
  customsLevies: {
    kind: "law",
    title: "NZ Customs Service, \"Goods levies\": the levies from 1 April 2026 (high-value import by sea $118.44 excl GST: Customs $73.87, MPI $44.57)",
    url: "https://www.customs.govt.nz/business/goods-levies/",
  },
  workingTariff: {
    kind: "law",
    title: "NZ Customs Service, Working Tariff Document (effective 20 October 2026): 0901.11.00 green coffee, free; 0901.21.00 roasted coffee, 5% normal tariff; 4823.69.00 paper cups, free",
    url: "https://www.customs.govt.nz/business/tariffs/working-tariff-document/",
  },
  irdImportGst: {
    kind: "law",
    title: "Inland Revenue, \"Claiming GST\": GST charged by Customs on imported goods can be claimed back by a GST-registered business using them to make taxable supplies",
    url: "https://www.ird.govt.nz/gst/claiming-gst",
  },
  incoterms: {
    kind: "original",
    title: "International Chamber of Commerce, Incoterms® 2020 (the current edition): FOB, CFR and CIF",
    url: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
  },
  osmkSupplyChain: mk("17-5-the-supply-chain-and-its-functions", "17.5", "The Supply Chain and Its Functions"),
  osmkB2bBuying: mk("4-4-stages-in-the-b2b-buying-process", "4.4", "Stages in the B2B Buying Process"),
  slackSupply: {
    kind: "textbook",
    title: "Slack, Brandon-Jones & Burgess, Operations Management (Pearson): the chapter on supply chain management, including supplier selection and supply chain dynamics (the bullwhip effect)",
  },
  ellramTco: {
    kind: "original",
    title: "Ellram (1993), \"A Framework for Total Cost of Ownership\", International Journal of Logistics Management 4(2), 49–60",
    url: "https://doi.org/10.1108/09574099310804984",
  },
  leeBullwhip: {
    kind: "original",
    title: "Lee, Padmanabhan & Whang (1997), \"Information Distortion in a Supply Chain: The Bullwhip Effect\", Management Science 43(4), 546–558",
    url: "https://doi.org/10.1287/mnsc.43.4.546",
  },
  cachonBullwhip: {
    kind: "study",
    title: "Cachon, Randall & Schmidt (2007), \"In Search of the Bullwhip Effect\", Manufacturing & Service Operations Management 9(4), 457–479",
    url: "https://doi.org/10.1287/msom.1060.0149",
    finding: "In US industry-level data, wholesale industries showed the bullwhip effect (orders swinging more than sales), but most retail and manufacturing industries didn't; seasonal industries tended to smooth their orders instead.",
  },
  hendricksSinghal: {
    kind: "study",
    title: "Hendricks & Singhal (2005), \"An Empirical Analysis of the Effect of Supply Chain Disruptions on Long-Run Stock Price Performance and Equity Risk of the Firm\", Production and Operations Management 14(1), 35–52",
    url: "https://doi.org/10.1111/j.1937-5956.2005.tb00008.x",
    finding: "827 publicly announced supply chain disruptions (1989–2000): from a year before to two years after the announcement, the firms' share returns were about 33–40% below their benchmarks, with little sign of quick recovery, and their share prices became more volatile.",
  },
  /* ───────────── Part 7: customers and sales ───────────── */
  osmkSegment: mk("5-1-market-segmentation-and-consumer-markets", "5.1", "Market Segmentation and Consumer Markets"),
  osmkTarget: mk("5-5-selecting-target-markets", "5.5", "Selecting Target Markets"),
  osmkMetrics: mk("2-4-marketing-plan-progress-using-metrics", "2.4", "Marketing Plan Progress Using Metrics"),
  osmkAdMetrics: mk("14-3-the-use-of-metrics-to-measure-advertising-campaign-effectiveness", "14.3", "The Use of Metrics to Measure Advertising Campaign Effectiveness"),
  osmkSelling: mk("15-3-steps-in-the-personal-selling-process", "15.3", "Steps in the Personal Selling Process"),
  osmkSalesPromo: mk("15-6-main-types-of-sales-promotion", "15.6", "Main Types of Sales Promotion"),
  osmkChannels: mk("17-1-the-use-and-value-of-marketing-channels", "17.1", "The Use and Value of Marketing Channels"),
  lewisRao: {
    kind: "study",
    title: "Lewis & Rao (2015), \"The Unfavorable Economics of Measuring the Returns to Advertising\", Quarterly Journal of Economics 130(4), 1941–1973",
    url: "https://doi.org/10.1093/qje/qjv023",
    finding: "25 large online ad field experiments at US retailers and brokerages: one person's purchases swing so much more than an ad's effect that the median 95% confidence interval on a campaign's return was over 100 percentage points wide. Telling a good campaign from a bad one could need over 10 million person-weeks.",
  },
  blakeNoskoTadelis: {
    kind: "study",
    title: "Blake, Nosko & Tadelis (2015), \"Consumer Heterogeneity and Paid Search Effectiveness: A Large-Scale Field Experiment\", Econometrica 83(1), 155–174",
    url: "https://doi.org/10.3982/ECTA12423",
    finding: "eBay switched its search ads off in some areas: brand-keyword ads brought no measurable short-term benefit (buyers came through the free results instead), and the returns on other ads were a fraction of the usual estimates, because most clicks came from frequent buyers who'd have bought anyway.",
  },

  proserpioZervas: {
    kind: "study",
    title: "Proserpio & Zervas (2017), \"Online Reputation Management: Estimating the Impact of Management Responses on Consumer Reviews\", Marketing Science 36(5), 645–665",
    url: "https://doi.org/10.1287/mksc.2017.1043",
    finding: "Hotels that started replying to TripAdvisor reviews (compared with the same hotels on Expedia, where they don't reply) saw ratings rise about 0.12 stars and 12% more reviews; they got fewer, but longer, negative reviews.",
  },
  belliLoyalty: {
    kind: "review",
    title: "Belli, O'Rourke, Carrillat, Pupovac, Melnyk & Napolova (2022), \"40 years of loyalty programs: how effective are they? Generalizations from a meta-analysis\", Journal of the Academy of Marketing Science 50(1), 147–173",
    url: "https://doi.org/10.1007/s11747-021-00804-z",
    finding: "429 effect sizes from studies between 1990 and 2020: loyalty programs do increase loyalty, mainly behaviour (buying more often), much less attitude (how people feel about the brand). The effect depends on the program's design and the industry.",
  },
  reichheldSasser: {
    kind: "original",
    title: "Reichheld & Sasser (1990), \"Zero Defections: Quality Comes to Services\", Harvard Business Review, September–October 1990",
    url: "https://hbr.org/1990/09/zero-defections-quality-comes-to-services",
  },
  reinartzKumar: {
    kind: "study",
    title: "Reinartz & Kumar (2002), \"The Mismanagement of Customer Loyalty\", Harvard Business Review, July 2002",
    url: "https://hbr.org/2002/07/the-mismanagement-of-customer-loyalty",
    finding: "In four companies' customer databases, the link between how long customers stayed and how profitable they were was weak to moderate: some long-standing customers were barely profitable, and some short-term ones very profitable.",
  },
  ehrenbergDj: {
    kind: "review",
    title: "Ehrenberg, Goodhardt & Barwise (1990), \"Double Jeopardy Revisited\", Journal of Marketing 54(3), 82–91",
    url: "https://doi.org/10.1177/002224299005400307",
    finding: "Across many product categories, smaller brands have far fewer buyers, and those buyers also buy them slightly less often: the 'double jeopardy' pattern, with its theory, exceptions and implications.",
  },
  uema: {
    kind: "law",
    title: "Unsolicited Electronic Messages Act 2007, sections 4 (meaning of consent), 9 (unsolicited commercial messages must not be sent) and 11 (a functional unsubscribe facility)",
    url: "https://www.legislation.govt.nz/act/public/2007/7/en/latest/",
  },
  ftaMisleading: { kind: "law", title: LAW_SOURCES.ftaMisleading.title, url: LAW_SOURCES.ftaMisleading.url },
  kasavanaSmith: { kind: "original", title: "Kasavana & Smith (1982), Menu Engineering: A Practical Guide to Menu Analysis (Hospitality Publications)" },
  kaplanAnderson: {
    kind: "original",
    title: "Kaplan & Anderson (2004), \"Time-Driven Activity-Based Costing\", Harvard Business Review, November 2004",
    url: "https://hbr.org/2004/11/time-driven-activity-based-costing",
  },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;
