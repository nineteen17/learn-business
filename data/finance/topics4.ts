import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { BORROW, COVENANTS, LOAN_AFTER_TAX, OFFERS, Y1, afterBorrowing, afterTaxRate, debtToEquity, interestCover, offerCost } from "./borrowing";
import { COMPANY_TAX_RATE, LOAN, LOAN_SCHEDULE, LOAN_YEARS } from "./kowhai";
import { annuityPayment } from "@/lib/finance/tvm";
import { SHAREHOLDERS } from "@/data/business";

const $0 = (n: number) => money(n, { dp: 0 });
const $2 = (n: number) => money(n, { dp: 2 });
const pc = (n: number, dp = 1) => pct(n, dp);
const CAPITAL = SHAREHOLDERS.reduce((s, x) => s + x.shares, 0);
const cost = Object.fromEntries(OFFERS.map((o) => [o.key, offerCost(o)]));
const SECOND = { amount: 150_000, rate: 0.095 };
const big = afterBorrowing(SECOND.amount, SECOND.rate);
const PAY = LOAN_SCHEDULE.payment;
const plus2 = annuityPayment(LOAN.principal, (LOAN.rate + 0.02) / 12, LOAN.months) - PAY;
const cover = interestCover(Y1.ebit, Y1.interest), gearing = debtToEquity(Y1.debt, Y1.equity);

/** Part 4 · Borrowing */
export const TOPICS_4: Topic[] = [
  {
    slug: "how-banks-lend",
    title: "How banks decide to lend",
    icon: "🏦",
    blurb: "Character, capacity, capital, collateral and conditions: the five Cs, and what Harbour Bank saw in Kōwhai.",
    claims: [
      { badge: "settled", claim: "Lenders judge creditworthiness on five main factors, the \"five Cs\": character, capacity, capital, collateral and conditions.", sources: ["pfReceivables"] },
      { badge: "settled", claim: "Short-term borrowing can be unsecured or secured; secured lenders take a claim over assets as collateral.", sources: ["ibShortTerm"] },
    ],
    idea: `A bank lending to a business is asking one question: **will we get our money back, with interest?** Its answer rests on the [[five-cs|five Cs of credit]]:

• **Character**: is the borrower reliable? The owners' credit history, track record and experience in the industry.
• **Capacity**: can the business afford the payments out of its cash flow? The bank looks at past accounts and the forecast, and how much room there is if things go wrong.
• **Capital**: how much of their own money have the owners put in? Owners with a lot at stake work harder to avoid failure, and their money absorbs the first losses.
• **Collateral**: what can the bank take and sell if the loan isn't repaid? (The next topic.)
• **Conditions**: the economy, the industry, and what the money is for. Lending for equipment that earns money is easier than lending to cover losses.

A brand-new business has no track record, so capacity rests on a forecast, and the bank leans harder on capital and collateral. That's why first loans so often need the owners to guarantee them personally.`,
    example: {
      title: "What Harbour Bank saw in April 2026",
      cafe: true,
      text: `Kōwhai asked for ${$0(LOAN.principal)} over ${LOAN.months / 12} years to finish the fit-out.

• **Character**: Aroha's ten years as a barista and café manager; Ben's steady day job in IT. The bank would also check both owners' credit records.
• **Capacity**: no history yet, so a forecast. The payment of ${$2(PAY)} a month needed about ${$0(PAY * 12)} a year of spare cash, and the bank would want the forecast to show comfortably more.
• **Capital**: the owners put in ${$0(CAPITAL)} of their own, twice what the bank lent.
• **Collateral**: a general security agreement over all the company's assets, plus personal guarantees from both directors.
• **Conditions**: a new café in a seaside suburb of Wellington, borrowing for equipment and fit-out rather than to cover losses.

The bank's view is lopsided: it gets back its money plus ${pc(LOAN.rate)} at best, so it cares far more about the downside than the upside.`,
    },
    breaks: `The five Cs are a checklist, not a formula: two banks can weigh them differently, and judgements about character can carry bias. Big banks now score small loans by computer, leaning on credit records and the owners' own finances more than the business plan. And a strong business can still be refused when the bank's appetite for an industry (hospitality is often seen as high risk) changes.`,
    mistakes: [
      "Expecting a good idea to be enough: without a track record, banks lend on capital and collateral.",
      "Asking to borrow to cover losses: banks lend against future cash, not to fill holes.",
    ],
    drills: ["fin-five-cs"],
  },
  {
    slug: "security",
    title: "Security, guarantees and the PPSR",
    icon: "🔐",
    blurb: "What a general security agreement and a personal guarantee mean, and why the bank registers on the PPSR.",
    claims: [
      { badge: "settled", claim: "In NZ a security interest over personal property (goods, equipment, money owed to the business) is perfected by registering a financing statement on the Personal Property Securities Register; a perfected interest has priority over an unperfected one, and between perfected interests the first registered generally wins.", sources: ["ppsa"] },
      { badge: "settled", claim: "A guarantee must be in writing and signed by the person giving it.", sources: ["plaGuarantee"] },
      { badge: "settled", claim: "A mortgage is a long-term loan with land and buildings as collateral, which the lender can sell if the loan isn't repaid.", sources: ["ibLongTerm"] },
    ],
    idea: `**Security** (or collateral) is a lender's right to take and sell something if the loan isn't repaid. It turns a risky loan into a safer one, so it's cheaper and easier to get.

The main kinds for a small business:

• A [[general-security-agreement|general security agreement]] (GSA): security over **all** the company's present and future personal property: equipment, stock, money customers owe, the bank account. The most common security for a business loan.
• Security over one asset: the espresso machine, a van. Equipment finance works this way.
• A **mortgage** over land or buildings. Many small business owners secure business loans against their own home.

In NZ, security over anything except land is governed by the Personal Property Securities Act 1999. A lender **registers** its interest on the public [[ppsr|Personal Property Securities Register]] (PPSR). Registration matters because if the business fails, the lender who registered first is generally paid first from that property; a lender who never registered can lose out to one who did. Anyone can search the register before lending, or before buying second-hand equipment, to see whether someone else has a claim on it.

A [[personal-guarantee|personal guarantee]] is different: it's a promise by a person (usually the owners) to repay the company's debt if the company can't. It must be in writing and signed. It undoes the main benefit of a company, [[accounting:limited-liability|limited liability]], for that debt: the owners' houses and savings are back on the line.`,
    example: {
      title: "What Ben and Aroha signed",
      cafe: true,
      text: `Harbour Bank's loan to Kōwhai Café Ltd is secured by:

• **A general security agreement** over all the company's assets. The bank registered it on the PPSR, so if the café failed, the bank would be paid from the sale of the equipment, stock and anything customers owed, ahead of unsecured creditors like suppliers.
• **Personal guarantees from both directors.** If selling the café's assets didn't cover what's owed, the bank could claim the rest from Ben and Aroha personally.

At the end of year 1, ${$0(Y1.debt)} is still owing, so that's the most the guarantees could cost them today. As the loan is paid down, the risk falls; when it's repaid, they can ask for the guarantees to be released.`,
    },
    breaks: `A GSA over "all assets" means a second lender has little left to take, so it can make later borrowing harder. Guarantees are often "all obligations" guarantees covering future debts too, not just this loan: read the wording. And security only protects a lender as far as the assets are worth: a café's second-hand fit-out may sell for a fraction of its cost.`,
    mistakes: [
      "Signing a personal guarantee thinking the company structure still protects you.",
      "Buying second-hand equipment without searching the PPSR: a lender's security can follow the goods.",
    ],
    drills: ["fin-security"],
  },
  {
    slug: "kinds-of-borrowing",
    title: "Kinds of business borrowing",
    icon: "🧾",
    blurb: "Term loans, overdrafts, equipment finance, invoice finance, cards and cash advances: what each costs once fees and timing are counted.",
    claims: [
      { badge: "settled", claim: "Businesses borrow short term through lines of credit (overdrafts), trade credit and factoring (selling or borrowing against invoices), and long term through term loans and mortgages.", sources: ["ibShortTerm", "ibLongTerm"] },
      { badge: "settled", claim: "Loans with different fees and payment patterns are compared on their effective annual rate, worked out from the actual cash flows.", sources: ["pfEffective", "pfIrr"] },
    ],
    interactive: "lenders",
    idea: `Different borrowing suits different needs:

• A [[term-loan|term loan]]: a lump sum repaid over a set term, usually monthly. For long-lasting things: a fit-out, a second site.
• An [[overdraft|overdraft]]: permission to take the bank account below zero, up to a limit. Interest only on what's used. For short gaps in cash, like waiting for a big catering invoice to be paid. The bank can usually cut the limit at short notice.
• **Equipment finance** (including hire purchase): a loan secured on the equipment it buys. Easier to get because the lender can take the machine back.
• [[invoice-finance|Invoice finance]]: cash now against invoices customers haven't paid yet. Only for businesses that invoice.
• **A credit card**: free if paid off within the interest-free days, expensive if not.
• A [[merchant-cash-advance|merchant cash advance]]: a lump sum repaid from a share of each day's card sales, for a fixed fee. Quick and unsecured, but often the most expensive.

To compare them, work out what each **really costs a year**: the [[effective-annual-rate|effective annual rate]] from the actual cash flows, fees included. Quoted rates hide fees, and a fixed fee costs more the faster it's repaid.`,
    example: {
      title: `Borrowing ${$0(BORROW)} for a year`,
      text: `Six example offers, each worked out from its actual monthly payments (assumed, not today's market):

${OFFERS.map((o) => `• **${o.name}** (${o.how}): **${pc(cost[o.key].effective)}** a year; ${$0(cost[o.key].dollars)} in interest and fees.`).join("\n")}

The term loan's 9% becomes ${pc(cost.term.effective)} once its fee is counted, because the fee is paid on the whole amount but the balance falls all year. The cash advance's fixed fee is ${$0(BORROW * 0.18)}; repaid over ${cost.mca.months} months, it's over ${pc(cost.mca.effective, 0)} a year.`,
    },
    tryThis: [
      "Speed up the cash advance's repayment to 6 months. What happens to its yearly cost?",
      "Which offers would you rule out for a 3-week gap before a catering invoice is paid?",
    ],
    breaks: `The effective rate is only part of the choice: speed, flexibility and what's at risk matter too. An overdraft can be cut when it's most needed; a cash advance takes a share of sales just when trading is slow. Comparing over 12 months also flatters long loans' fees, which are spread over more years in practice.`,
    mistakes: [
      "Comparing offers on the quoted rate or the fee alone, rather than the total cost a year.",
      "Funding a long-lasting asset with short-term borrowing that can be withdrawn.",
    ],
    drills: ["fin-borrowing-cost"],
  },
  {
    slug: "fixed-or-floating",
    title: "Fixed or floating",
    icon: "📌",
    blurb: "Certainty for a price, or today's rate and the risk it moves: how the OCR feeds through, and whether fixing saves money.",
    claims: [
      { badge: "settled", claim: "A floating (variable) rate moves with market interest rates, so payments can change; a fixed rate stays the same for its term, so the borrower is protected if rates rise but doesn't gain if they fall.", sources: ["pfRateRisk", "pfInterest"] },
      { badge: "mostly", claim: "Floating has generally been the cheaper choice for borrowers who can absorb changes in payments, because fixed rates include a premium for certainty; fixing makes more sense for those with a large loan relative to income, uncertain income or a high cost if they can't pay. (The evidence is from a model of home loans.)", sources: ["campbellCocco2003"] },
    ],
    idea: `A [[floating-rate|floating rate]] moves with the market. A [[fixed-rate|fixed rate]] is set for a period (1, 2, 5 years), whatever happens to rates in the meantime.

Where do the rates come from? NZ banks' floating rates follow the Reserve Bank's [[economics:ocr|official cash rate]] (OCR) closely: when the OCR goes up, floating rates usually follow soon after. Fixed rates follow what markets **expect** rates to do over the fixed term, so they can move before the OCR does.

The trade-off:

• **Floating**: payments can rise (or fall); you can usually repay early without a penalty. On average, it has tended to cost a little less, because the bank charges for the certainty of a fixed rate.
• **Fixed**: payments are known, which helps budgeting; but if rates fall you're stuck, and repaying early can mean a [[break-fee|break fee]] to cover the bank's loss.

So the question isn't really "which will be cheaper?", which nobody can predict reliably. It's **"could we cope if rates rose by 2 or 3 points?"** A business with a big loan and thin margins should value certainty; one with plenty of room can take the risk for the lower average cost. Many borrowers split the loan: part fixed, part floating.`,
    example: {
      title: "Kōwhai's loan is fixed",
      cafe: true,
      text: `Kōwhai's ${$0(LOAN.principal)} loan is fixed at ${pc(LOAN.rate)} for all ${LOAN.months} months, so its payment is ${$2(PAY)} every month whatever the OCR does. For a new business with no track record and every dollar budgeted, that certainty is worth paying for.

Had the loan been floating and rates risen 2 points from the start, the payment would have gone up by about ${$0(plus2)} a month: a nuisance rather than a disaster at this size. On a ${$0(SECOND.amount)} loan for the second site, the same rise would add about ${$0((SECOND.amount * 0.02) / 12)} a month in interest.`,
    },
    breaks: `The evidence that floating is cheaper on average comes mainly from home loans and from particular decades; in a period of steadily rising rates, fixing early won. Break fees can be large when rates have fallen, which makes fixed loans hard to escape just when refinancing would help. And "on average" doesn't matter if one bad year of high payments would sink the business.`,
    mistakes: [
      "Choosing fixed or floating on a guess about where rates are heading.",
      "Fixing a loan you expect to repay early (from selling the business, say) and then paying a break fee.",
    ],
    drills: ["fin-fixed-floating"],
  },
  {
    slug: "covenants",
    title: "Covenants, gearing and interest cover",
    icon: "📐",
    blurb: "The tests a bank writes into a loan, and how Kōwhai's would look after borrowing for a second site.",
    claims: [
      { badge: "settled", claim: "Solvency ratios such as debt-to-equity and times interest earned (interest cover) measure a firm's ability to meet its long-term obligations, and lenders write minimums for them into loan agreements as covenants.", sources: ["pfSolvency"] },
    ],
    interactive: "covenants",
    idea: `A [[covenant|covenant]] is a promise in a loan agreement. Some are about behaviour (send us your accounts each year; don't borrow elsewhere without asking). The ones that matter most are **financial tests**, checked at least once a year. Break one and the bank can demand the money back, raise the rate, or (more often) renegotiate on its terms.

The two most common tests:

• [[interest-cover|Interest cover]] = profit before interest and tax ÷ interest. How many times over the business could pay its interest. A bank might want at least ${COVENANTS.minCover}×.
• [[debt-to-equity|Debt-to-equity]] (a measure of [[gearing|gearing]]) = borrowing ÷ the owners' equity. How much of the business is funded by lenders compared with owners. A bank might want no more than ${COVENANTS.maxDebtToEquity}.

Both ask the same thing in different ways: **how much room is there before the loan becomes a problem?** Interest cover asks it of profit, gearing of the balance sheet.`,
    example: {
      title: "Kōwhai at the end of year 1, and after a big loan",
      cafe: true,
      text: `From the year 1 accounts:

• Profit before interest and tax: ${$2(Y1.profitBeforeTax)} profit before tax + ${$2(Y1.interest)} interest = **${$2(Y1.ebit)}**.
• Interest cover: ${$2(Y1.ebit)} ÷ ${$2(Y1.interest)} = **${cover.toFixed(1)}×**. Profit could fall by ${pc(1 - 1 / cover, 0)} and still cover the interest.
• Debt-to-equity: ${$2(Y1.debt)} of loan ÷ ${$2(Y1.equity)} of equity = **${gearing.toFixed(2)}**.

Now say Kōwhai borrowed ${$0(SECOND.amount)} more for the second site at ${pc(SECOND.rate)} (assumed), before the new site earns anything. Interest would rise to about ${$0(big.interest)} a year: cover **${big.cover.toFixed(1)}×**, still above ${COVENANTS.minCover}×. But debt would be ${$0(big.debt)} against ${$0(Y1.equity)} of equity: **${big.gearing.toFixed(2)}**, over the limit of ${COVENANTS.maxDebtToEquity}. On these example covenants, the bank would want the owners to put in more of their own money, which is where Part 6 picks up.`,
    },
    tryThis: [
      "How much could Kōwhai borrow at 9.5% and still pass both tests?",
      "With $100,000 borrowed, how far could profit fall before interest cover drops below 3×?",
    ],
    breaks: `Ratios use accounting figures, which can be flattered (or hurt) by choices like depreciation rates. They're checked once a year, so they can miss a cash crisis in between. Equity at book value may be far from what the business is worth. And covenants protect the bank, not the owners: passing them doesn't mean the borrowing is wise.`,
    mistakes: [
      "Working out interest cover from profit after interest (it should be before interest and tax).",
      "Only checking the covenants after the year end, when it's too late to fix a breach.",
    ],
    drills: ["fin-interest-cover", "fin-gearing"],
  },
  {
    slug: "after-tax-cost",
    title: "Interest, tax and the true cost",
    icon: "🧮",
    blurb: "Interest is a tax-deductible expense, so for a company the cost of borrowing after tax is the rate × (1 − 28%).",
    claims: [
      { badge: "settled", claim: "Because interest is tax-deductible, the after-tax cost of debt is the interest rate × (1 − the tax rate).", sources: ["pfCostOfDebt"] },
      { badge: "settled", claim: "In NZ a company is allowed a deduction for interest it incurs (with exceptions, for example for qualifying companies).", sources: ["itaInterest"] },
    ],
    idea: `Interest is an expense, so it reduces taxable profit. A company that pays $100 of interest pays ${$0(100 * COMPANY_TAX_RATE)} less tax (at the company rate of ${pc(COMPANY_TAX_RATE, 0)}), so the interest really costs it $${100 - 100 * COMPANY_TAX_RATE}.

That gives the [[after-tax-cost-of-debt|after-tax cost of debt]]:

**after-tax rate = interest rate × (1 − tax rate)**

In NZ, the Income Tax Act lets most companies deduct their interest without having to show what the borrowed money was used for. (Sole traders and partnerships can deduct interest on money used in the business, too; there are special rules for residential property.)

This matters when comparing borrowing with the owners' own money. Dividends to owners aren't deductible; interest is. So debt is cheaper than it looks, which is one reason companies borrow at all. Part 10 asks whether that makes borrowing add value, and why companies don't simply borrow as much as they can. In NZ, the [[accounting:imputation-credit|imputation]] system changes the answer for owners, as Part 10 explains.`,
    example: {
      title: "Kōwhai's loan after tax",
      cafe: true,
      text: `Kōwhai's loan costs ${pc(LOAN.rate)}. After tax: ${pc(LOAN.rate)} × (1 − ${COMPANY_TAX_RATE}) = **${pc(LOAN_AFTER_TAX, 2)}**.

In year 1, it paid ${$2(LOAN_YEARS[0].interest)} of interest, which cut its tax by ${$2(LOAN_YEARS[0].interest * COMPANY_TAX_RATE)}. So the loan's true cost that year was ${$2(LOAN_YEARS[0].interest * (1 - COMPANY_TAX_RATE))}.

For a card at 20.95%, the after-tax cost is ${pc(afterTaxRate(0.2095), 2)}: cheaper than it looks, but still expensive.`,
    },
    breaks: `The tax saving only arrives if the business makes a taxable profit; a loss-making business gets no saving this year (a loss can usually be carried forward to later years, subject to rules about changes of ownership). It assumes the 28% company rate; for a sole trader the saving is at their own marginal rate. And in investment decisions, don't subtract interest from cash flows as well as using an after-tax discount rate: that counts the cost twice.`,
    mistakes: [
      "Comparing a before-tax loan rate with an after-tax return.",
      "Assuming the tax saving applies in a year with no taxable profit.",
    ],
    drills: ["fin-after-tax-rate"],
  },
];
