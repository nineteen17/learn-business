import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { BREAK_FEE, CATERING_CCC, CCC, PROFIT_VS_CASH as P, RUNWAY, SURPLUS, SURPLUS_OPTIONS as SO, TAX_CALLS, Y2_POSITION as Y, breakEvenMonth, cashTiedUp, cycleOf, discountRate, runway } from "./cash";
import { COMPANY_TAX_RATE, LOAN, LOAN_YEARS, SITE, TERM_DEPOSIT } from "./kowhai";

const $0 = (n: number) => money(n, { dp: 0 });
const $2 = (n: number) => money(n, { dp: 2 });
const pc = (n: number, dp = 1) => pct(n, dp);
const d1 = (n: number) => n.toFixed(1);
const cat = cycleOf(CATERING_CCC);
const disc = discountRate(0.02, 10, 30);
const run = runway({ start: 0, rampMonths: 9 });
const nz = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric" });
const gstTotal = TAX_CALLS.filter((t) => t.kind === "gst" && t.date < "2028-04-01").reduce((s, t) => s + t.amount, 0);
const taxTotal = TAX_CALLS.filter((t) => t.kind === "tax" && t.date < "2028-04-01").reduce((s, t) => s + t.amount, 0);

/** Part 5 · Cash and working capital */
export const TOPICS_5: Topic[] = [
  {
    slug: "profit-isnt-cash",
    title: "Profit isn't cash",
    icon: "💧",
    blurb: `Year 2: Kōwhai made ${$0(P.profit)} of profit, and its bank balance rose ${$0(P.cashChange)}. Why the two differ.`,
    claims: [
      { badge: "settled", claim: "Profit is measured on the accrual basis, so it differs from the cash a business generates; the statement of cash flows reconciles the two, through non-cash expenses such as depreciation and changes in working capital.", sources: ["ibCashFlows", "pfWorkingCapital"] },
    ],
    idea: `Profit counts income when it's **earned** and expenses when they're **used up** (the [[accounting:accrual-basis|accrual basis]]). Cash counts money when it actually moves. Over a business's whole life they add up to the same thing; in any one year they can be far apart.

The usual reasons:

• **Non-cash expenses.** [[accounting:depreciation|Depreciation]] spreads an asset's cost over its life as an expense, but the cash went out when it was bought.
• **Timing.** Selling on credit gives profit now and cash later; buying on credit does the opposite. Tax and GST are owed before they're paid.
• **Things that aren't expenses at all.** Repaying a loan, buying equipment, paying the owners a dividend: all cash out, none of them in the profit.

So a profitable business can run out of cash (especially while it's growing, a later topic), and a loss-making one can have plenty for a while. Finance cares about cash, because cash pays the wages and the loan.`,
    example: {
      title: "Kōwhai's year 2",
      cafe: true,
      text: `Profit after tax was **${$0(P.profit)}**, but the bank went up by **${$0(P.cashChange)}**, from ${$0(P.opening)} to ${$0(P.closing)}. The cash flow statement explains the gap:

• Profit: ${$0(P.profit)}.
• Add Ben and Aroha's salaries, an expense credited to their [[accounting:shareholder-current-account|current accounts]] rather than paid out as wages: +${$0(P.salaries)}. (They took cash out as drawings instead; below.)
• Add depreciation, which isn't cash: +${$0(P.depreciation)}.
• Working capital and other timing: +${$0(P.workingCapital + P.otherNonCash)}, most of it tax owed but not yet paid (+${$0(P.taxOwedUp)}).
• That's **${$0(P.operating)}** of cash from running the café.
• Less equipment bought: ${$0(-P.investing)}. Less loan principal repaid: ${$0(P.loanRepaid)}. Less the owners' drawings: ${$0(P.drawings)}. Less a dividend: ${$0(P.dividends)}.
• Net: **+${$0(P.cashChange)}**.

Kōwhai's bank balance is also much bigger than its spare cash, as later topics show: ${$0(Y.currentLiabilities)} of it is owed within a year, including ${$0(Y.ownersOwed)} of salaries the owners haven't drawn yet.`,
    },
    breaks: `The split between "operating", "investing" and "financing" cash involves choices (where interest goes, for instance). A cash flow statement looks backwards; a forecast is needed to see a shortfall coming. And a big bank balance at one date can hide a squeeze during the year: GST, tax and wages don't fall evenly.`,
    mistakes: [
      "Spending the bank balance as if it were profit, forgetting the tax, GST and wages it has to cover.",
      "Treating a loan repayment or a dividend as an expense: they're cash out, but not costs in the profit.",
    ],
    drills: ["fin-profit-to-cash"],
  },
  {
    slug: "cash-cycle",
    title: "The cash conversion cycle",
    icon: "🔄",
    blurb: "Stock days + debtor days − creditor days: how long each dollar is tied up. A café's is negative.",
    claims: [
      { badge: "settled", claim: "The cash conversion cycle is days of inventory plus days of receivables minus days of payables: the time between paying for inputs and collecting cash from customers.", sources: ["pfWorkingCapital", "pfEfficiency"] },
    ],
    interactive: "cycle",
    idea: `Every business pays for things before it's paid for what it sells, or the other way round. The [[cash-conversion-cycle|cash conversion cycle]] measures the gap in days:

• [[stock-days|Stock days]] = stock ÷ cost of sales × 365: how long goods sit before they're sold.
• [[debtor-days|Debtor days]] = money customers owe ÷ sales × 365: how long customers take to pay.
• [[creditor-days|Creditor days]] = money owed to suppliers ÷ purchases × 365: how long the business takes to pay.

**Cycle = stock days + debtor days − creditor days.**

A positive cycle means the business funds its customers and its stock until the cash comes in: the longer the cycle and the bigger the sales, the more cash is tied up. A negative cycle means suppliers are funding the business: it sells and collects before it pays. That's why supermarkets and cafés can grow on little cash, while manufacturers and wholesalers need overdrafts.

To shorten it: hold less stock, get paid sooner (deposits, shorter terms, chasing late payers), or pay suppliers later (within the terms: paying late damages trust and can cost discounts).`,
    example: {
      title: "Kōwhai's counter against a catering business",
      cafe: true,
      text: `From the year 2 accounts (balances at 31 March 2028; sales and purchases including GST, as the balances are):

• Stock days: ${$0(Y.stock)} ÷ ${$0(Y.cogs)} × 365 = **${d1(CCC.stockDays)}**. Milk and food turn over fast.
• Debtor days: only card takings the bank hasn't paid out, ${$0(Y.cardsOwed)}: **${d1(CCC.debtorDays)}**.
• Creditor days: ${$0(Y.creditors)} owed to suppliers: **${d1(CCC.creditorDays)}**.
• Cycle: ${d1(CCC.stockDays)} + ${d1(CCC.debtorDays)} − ${d1(CCC.creditorDays)} = **${d1(CCC.cycle)} days**. Suppliers fund Kōwhai's stock and then some.

A catering business invoicing on 30 days is different. With ${CATERING_CCC.stockDays} stock days, ${CATERING_CCC.debtorDays} debtor days and ${CATERING_CCC.creditorDays} creditor days (assumed), its cycle is **+${cat} days**. On ${$0(CATERING_CCC.sales)} a year of sales, with costs ${pc(CATERING_CCC.costRatio, 0)} of sales, that ties up about **${$0(cashTiedUp(CATERING_CCC.sales, CATERING_CCC.costRatio, cat))}** of cash, permanently, growing with the business.`,
    },
    tryThis: [
      "Start from the catering preset. What would cutting debtor days from 35 to 14 (asking for deposits) free up?",
      "Double the sales. What happens to the cash tied up?",
    ],
    breaks: `Year-end balances can be unusual: a café's stock on 31 March may not be typical, and a big invoice paid the day before balance date changes debtor days a lot. Averages over the year are better where you have them. And creditor days can look good because the business is paying late, which is a warning sign, not a strength.`,
    mistakes: [
      "Using sales instead of cost of sales for stock days.",
      "Celebrating long creditor days that come from paying suppliers late.",
    ],
    drills: ["fin-cash-cycle"],
  },
  {
    slug: "trade-credit",
    title: "Trade credit as finance",
    icon: "🤝",
    blurb: "Paying suppliers on 30 days is a free loan, until there's a discount for paying early. Then it's an expensive one.",
    claims: [
      { badge: "settled", claim: "Trade credit is short-term finance from suppliers; when a discount is offered for early payment, giving it up is a cost that can be expressed as an annual interest rate, usually a high one.", sources: ["pfTradeCredit"] },
    ],
    idea: `When a supplier lets you pay 30 days after delivery, it's lending you the goods for a month, for free. That's [[trade-credit|trade credit]], and for most small businesses it's the biggest source of short-term finance after the owners' own money.

It stops being free when there's an [[management:early-payment-discount|early-payment discount]]. "2/10, net 30" means: take 2% off if you pay within 10 days; otherwise pay the full amount by day 30. Not taking the discount means paying 2% more to keep the money for 20 extra days. As a yearly rate:

• 2% ÷ 98% = 2.04% for 20 days.
• There are 365 ÷ 20 = 18.25 lots of 20 days in a year.
• Simple rate: 2.04% × 18.25 = **${pc(disc.simple)}**; compounded, **${pc(disc.effective)}**.

So unless money is costing you more than about ${pc(disc.simple, 0)} a year, take the discount, even if you have to use an overdraft to do it. And if there's no discount, use the full 30 days: paying early gives the supplier a free loan.`,
    example: {
      title: "Should Kōwhai pay the roaster early?",
      cafe: true,
      text: `Say Kōwhai's coffee roaster offers 2/10, net 30 on a ${$0(3_000)} monthly bill (assumed). Paying on day 10 costs ${$0(2_940)}; paying on day 30 costs ${$0(3_000)}. The extra ${$0(60)} buys 20 days' use of ${$0(2_940)}: about ${pc(disc.simple, 0)} a year.

Kōwhai has cash earning ${pc(TERM_DEPOSIT.rate)} in a term deposit, and its loan costs ${pc(LOAN.rate)}. Either way, the discount wins by a mile: ${$0(60 * 12)} a year for paying 20 days sooner.`,
    },
    breaks: `The yearly-rate formula assumes you'd otherwise pay exactly on day 30 and could repeat the trade all year. Some suppliers quietly accept late payment, which changes the sums (but costs goodwill). And the rate is only "high" against what money costs you: a business that can't get any other finance may have no choice.`,
    mistakes: [
      "Paying early when there's no discount: it's a free loan to the supplier.",
      "Thinking a 2% discount is small: for 20 days' money, it's over 37% a year.",
    ],
    drills: ["fin-discount-rate"],
  },
  {
    slug: "growth-eats-cash",
    title: "Growth eats cash",
    icon: "📈",
    blurb: "A new site loses money before it makes it. The question isn't whether it's profitable, but whether the cash lasts until it is.",
    claims: [
      { badge: "settled", claim: "Growth needs extra working capital and often runs at a loss at first, so a growing business can be profitable and still run short of cash; a cash budget shows the shortfall in advance.", sources: ["pfWorkingCapital", "pfCashMgmt"] },
    ],
    interactive: "runway",
    idea: `A new venture spends before it earns: fit-out, stock, staff training and marketing go out before the first customer, and sales start slowly while the costs start in full. That gap has to be funded, on top of the cost of the equipment.

Two numbers matter:

• The **monthly break-even**: fixed cash costs ÷ the contribution margin. Below it, every month loses cash.
• The [[cash-runway|cash runway]]: how many months the cash on hand lasts at the current rate of loss. If sales reach break-even before the runway ends, the business survives; if not, it needs more money, fast.

Growing too fast for the cash available has a name, [[overtrading|overtrading]]: plenty of orders, no money to fill them. It's a classic way for a profitable small business to fail.

The defence is a month-by-month cash budget (the Accounting course builds one for Kōwhai's year 2) and a [[cash-buffer|buffer]]: money or an agreed overdraft held back for the months that go worse than planned.`,
    example: {
      title: "The second site's first year",
      cafe: true,
      text: `Once running, the second site should sell about ${$0(RUNWAY.fullMonth)} a month, with a ${pc(RUNWAY.ratio, 0)} contribution margin against ${$0(RUNWAY.fixedMonth)} of fixed cash costs a month (Part 2's forecasts). Monthly break-even: ${$0(RUNWAY.fixedMonth)} ÷ ${RUNWAY.ratio} = **${$0(breakEvenMonth)}** of sales.

Before opening it spends ${$0(RUNWAY.opening)} (stock, a float, training wages, marketing; assumed). If sales start at ${pc(RUNWAY.startShare, 0)} of a full month and build up over 9 months (about ${$0(run.yearSales)} in year 1, close to Part 2's ${$0(SITE.sales[0])}):

• Months 1–${(run.firstPositive ?? 1) - 1} lose cash; month ${run.firstPositive} is the first to make some.
• The cash need peaks at **${$0(-run.lowest)}** in month ${run.lowestMonth}, on top of the ${$0(SITE.invest)} fit-out.

So the site needs that much set aside, or an overdraft agreed before it opens. If sales take a year to build instead, the low point gets deeper: the tool shows by how much.`,
    },
    tryThis: [
      "Set the ramp-up to 12 months. How much deeper does the low point go?",
      "With an overdraft limit of $20,000, how much cash must be set aside so the bank balance never goes below the limit?",
    ],
    breaks: `The ramp-up is the hardest number to forecast and the one that matters most. The model leaves out GST and tax timing, which add their own swings (next topic), and assumes costs are steady when a new site often overspends early. Banks are slow to agree an overdraft for a business that's already short: arrange it before you need it.`,
    mistakes: [
      "Budgeting for the fit-out but not for the months of losses before the site breaks even.",
      "Arranging an overdraft only once the cash has run out.",
    ],
    drills: ["fin-cash-gap"],
  },
  {
    slug: "tax-and-gst",
    title: "Tax and GST timing",
    icon: "🗓️",
    blurb: "GST every two months, provisional tax three times a year, terminal tax after year end: the cash calls a café must plan for.",
    claims: [
      { badge: "settled", claim: "A two-monthly GST return and payment is due on the 28th of the month after the period ends, except 15 January for a period ending in November and 7 May for one ending in March.", sources: ["gstReturns"] },
      { badge: "settled", claim: "Provisional tax is paid in instalments during the income year rather than in one sum after it ends.", sources: ["itaProvisional"] },
    ],
    idea: `Two kinds of tax money pass through a café's bank account, and both are cash calls that don't line up with when the money came in.

• **GST**: 15% of every sale belongs to IRD. Kōwhai collects it at the till and pays it over every two months, less the GST on its purchases. It was never Kōwhai's money: a café that spends its GST is borrowing from IRD without asking.
• **Income tax**: once a company's tax bill is over $5,000, it pays [[accounting:provisional-tax|provisional tax]] in instalments during the year, based on last year's tax. Whatever is left (terminal tax) is due after the year ends.

So a café needs a calendar of tax dates and a habit: move the GST (3/23 of the GST-inclusive takings) and a share of profit for tax into a separate account as the money comes in. The dates bunch up, too: in late August, GST and the first provisional instalment fall due on the same day.`,
    example: {
      title: "Kōwhai's tax calls in year 2",
      cafe: true,
      text: `From the books, the payments to IRD from April 2027 to March 2028:

${TAX_CALLS.filter((t) => t.date < "2028-04-01").map((t) => `• ${nz(t.date)}: ${t.what}, ${$2(t.amount)}`).join("\n")}

That's ${$0(gstTotal)} of GST and ${$0(taxTotal)} of income tax in the year. Then, just after year end: ${TAX_CALLS.filter((t) => t.date >= "2028-04-01").map((t) => `${t.what.charAt(0).toLowerCase() + t.what.slice(1)} (${$2(t.amount)}, ${nz(t.date)})`).join("; ")}. Two of the dates (28 August and 15 January) each carry both GST and provisional tax.`,
    },
    breaks: `The dates depend on the balance date, the GST filing frequency and whether a tax agent files the return (which can push terminal tax later). Provisional tax based on last year can be too little in a growing year, leaving a big terminal bill; the Accounting course compares the methods. And GST on a big purchase (like a fit-out) comes back as a refund, which helps cash in that period.`,
    mistakes: [
      "Treating GST collected as the café's own money until the return is due.",
      "Forgetting the terminal tax that lands after the year end, on top of the next year's first instalments.",
    ],
    drills: ["fin-gst-share"],
  },
  {
    slug: "surplus-cash",
    title: "Surplus cash",
    icon: "🏦",
    blurb: "Keep it, earn interest, repay the loan, or pay a dividend: what spare cash is best used for, after tax.",
    claims: [
      { badge: "settled", claim: "Cash beyond what the business needs can be held in short-term, low-risk investments, used to repay debt or returned to the owners; the comparison is made after tax.", sources: ["pfCashMgmt", "pfCostOfDebt"] },
      { badge: "settled", claim: "A company may pay a dividend only if the board is satisfied it will pass the solvency test afterwards: able to pay its debts as they fall due, with assets exceeding liabilities.", sources: ["companiesSolvency"] },
    ],
    idea: `First, work out what's really spare: the bank balance, less everything owed within the year (GST, tax, suppliers, wages, money owed to the owners), less a buffer for bad months. Then the choices:

• **Keep it on deposit**: safe and easy to get back, but interest is taxed, so a ${pc(TERM_DEPOSIT.rate)} deposit earns a company ${pc(SO.tdRate, 2)} after tax.
• **Repay debt early**: every dollar repaid saves the loan's interest, which is a guaranteed return equal to the after-tax cost of the loan. Usually beats a deposit, because banks charge more on loans than they pay on deposits. But a fixed-rate loan may charge a [[break-fee|break fee]], and money repaid is hard to borrow back.
• **Pay it to the owners**: a [[accounting:dividend|dividend]], with imputation credits for the tax already paid. Only if the company passes the [[accounting:solvency-test|solvency test]] afterwards.
• **Keep it for a plan**: like a second site. Then the deposit is a waiting room, and it should be easy to get at when needed.`,
    example: {
      title: `${$0(SURPLUS)} for a year`,
      cafe: true,
      text: `Say ${$0(SURPLUS)} of Kōwhai's cash is truly spare for a year.

• Term deposit at ${pc(TERM_DEPOSIT.rate)}: ${$0(SURPLUS * TERM_DEPOSIT.rate)} interest, ${$0(SURPLUS * TERM_DEPOSIT.rate * COMPANY_TAX_RATE)} tax, **${$0(SO.termDeposit)}** kept.
• Repay that much of the ${pc(LOAN.rate)} loan (${$0(LOAN_YEARS[1].closing)} owed at the end of year 2): saves ${$0(SURPLUS * LOAN.rate)} of interest, which would have saved ${$0(SURPLUS * LOAN.rate * COMPANY_TAX_RATE)} of tax: ${$0(SURPLUS * LOAN.rate * (1 - COMPANY_TAX_RATE))} better off. Less a break fee of, say, ${$0(BREAK_FEE)} (after tax ${$0(BREAK_FEE * (1 - COMPANY_TAX_RATE))}; assumed): **${$0(SO.repay)}**.

Repaying wins, as long as the money won't be needed back soon. With a second site in the plan for next year, Ben and Aroha might keep it liquid instead and accept the smaller return.`,
    },
    breaks: `"Spare" depends on the buffer, which is a judgement. Repaying a loan is hard to undo: banks lend most readily to businesses that don't need it. A dividend's value to the owners depends on their own tax rates, which the company's sums don't show. And interest rates change: today's comparison may flip within a year.`,
    mistakes: [
      "Counting the whole bank balance as spare, including GST, tax and the owners' unpaid salaries.",
      "Comparing a deposit rate before tax with a loan rate after tax, or the other way round.",
    ],
    drills: ["fin-surplus"],
  },
];
