import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { BORROWING, LOAN, LOAN_SCHEDULE, LOAN_TOTAL_INTEREST, LOAN_YEARS, TERM_DEPOSIT, TERM_DEPOSIT_INTEREST } from "./kowhai";
import { annuityPV, effectiveRate, fv, irr, perpetuityPV, pv, realRate, ruleOf72 } from "@/lib/finance/tvm";

const $0 = (n: number) => money(n, { dp: 0 });
const $2 = (n: number) => money(n, { dp: 2 });
const pc = (n: number, dp = 1) => pct(n, dp);
const first = LOAN_SCHEDULE.rows[0];
const monthly = LOAN.rate / 12;
const flatPay = (10_000 * (1 + 0.06)) / 12;
const flatMonthly = irr([10_000, ...Array(12).fill(-flatPay)]);

/** Part 1 · Money over time */
export const TOPICS_1: Topic[] = [
  {
    slug: "why-now",
    title: "Why a dollar today beats a dollar later",
    icon: "⏳",
    blurb: "Waiting has a cost: the interest you could earn, the prices that rise, and the risk the money never comes.",
    claims: [
      { badge: "settled", claim: "Money now is worth more than the same amount later, because it can earn interest in the meantime, because inflation may cut what it buys, and because a promised payment may not arrive.", sources: ["pfNowLater", "pfInterest"] },
    ],
    idea: `Would you rather have $1,000 today, or $1,000 in a year's time? Almost everyone says today, and they're right, for three reasons:

• **It can earn something.** $1,000 today can go into a term deposit and be more than $1,000 in a year. Waiting costs you that interest: an [[economics:opportunity-cost|opportunity cost]].
• **Prices rise.** With [[economics:inflation|inflation]], $1,000 next year buys less than $1,000 today.
• **Promises can fail.** Money you already have is certain. Money you're promised might come late, or not at all.

This is the [[time-value-of-money|time value of money]], and it's the idea the whole Finance course is built on. It means **you can't add up dollars from different years as if they were the same thing**. A café that pays $150,000 today for a second site and gets $40,000 a year back for ten years hasn't simply made $250,000. The later dollars are worth less.

The **interest rate** is the price of waiting: what a borrower pays, and a lender earns, for having money now instead of later. The rest of this Part turns it into tools: what money grows to (future value), what a later payment is worth now (present value), and what a loan really costs.`,
    example: {
      cafe: true,
      title: "Kōwhai's spare cash",
      text: `In year 1, Ben had **${$0(TERM_DEPOSIT.amount)}** the café didn't need for a few months. He put it in a ${TERM_DEPOSIT.days}-day term deposit at **${pc(TERM_DEPOSIT.rate)}** a year.

Interest = ${$0(TERM_DEPOSIT.amount)} × ${pc(TERM_DEPOSIT.rate)} × ${TERM_DEPOSIT.days}/365 = **${$2(TERM_DEPOSIT_INTEREST)}**, which is in the books as interest income.

That ${$2(TERM_DEPOSIT_INTEREST)} is what the money earned by being available now. If a supplier had offered to be paid ${$0(TERM_DEPOSIT.amount)} in five months instead of today, Kōwhai would have been about ${$0(TERM_DEPOSIT_INTEREST)} better off for agreeing.`,
    },
    breaks: `The time value of money says waiting has a cost; it doesn't say how big. That depends on the interest rate, inflation and the risk, and choosing the right rate is the hard part of almost every finance decision. When rates are near zero (as in parts of the 2010s), the cost of waiting nearly vanishes, but risk doesn't.`,
    mistakes: [
      "Adding up cash flows from different years as if a dollar were a dollar whenever it arrives.",
      "Thinking money sitting in the bank costs nothing: it could have paid down a loan at a higher rate.",
    ],
    drills: ["fin-future-value"],
  },
  {
    slug: "compound-interest",
    title: "Simple and compound interest",
    icon: "📈",
    blurb: "Interest on interest: why money grows faster the longer it's left, and the rule of 72.",
    claims: [
      { badge: "settled", claim: "With compound interest, each period's interest is added to the balance and earns interest itself, so growth speeds up over time; with simple interest, interest is paid only on the original amount.", sources: ["pfTvm", "pfInterest"] },
    ],
    interactive: "compound",
    idea: `There are two ways to pay interest:

• [[simple-interest|Simple interest]]: interest only on the original amount. $20,000 at 4.5% earns $900 every year: $9,000 over ten years.
• [[compound-interest|Compound interest]]: each year's interest is added to the balance, and next year's interest is worked out on the bigger balance. Interest earns interest.

Compound interest after **n** years:

• **Future value = amount today × (1 + rate)ⁿ**

$20,000 at 4.5% for ten years: $20,000 × 1.045¹⁰ = $31,059. That's $11,059 of interest, against $9,000 simple: the extra $2,059 is interest on interest. The gap keeps widening: after 30 years it's $47,000 simple against $74,903 compound.

A quick check, the [[rule-of-72|rule of 72]]: money doubles in roughly 72 ÷ the rate (in %) years. At 4.5%, about 16 years; at 8%, about 9.

Compounding works against you on debt in exactly the same way: unpaid interest on a credit card is added to the balance and charged interest itself.`,
    example: {
      cafe: true,
      title: "Leaving the term deposit to roll over",
      text: `Kōwhai's term deposit earned simple interest for ${TERM_DEPOSIT.days} days: **${$2(TERM_DEPOSIT_INTEREST)}**.

If Ben had instead left ${$0(TERM_DEPOSIT.amount)} at ${pc(TERM_DEPOSIT.rate)} for ten years, adding the interest each year:

• **Compound**: ${$0(TERM_DEPOSIT.amount)} × 1.045¹⁰ = **${$0(fv(TERM_DEPOSIT.amount, TERM_DEPOSIT.rate, 10))}**.
• **Simple**: ${$0(TERM_DEPOSIT.amount)} + 10 × ${$0(TERM_DEPOSIT.amount * TERM_DEPOSIT.rate)} = **${$0(TERM_DEPOSIT.amount * (1 + TERM_DEPOSIT.rate * 10))}**.

The rule of 72 says it would double in about ${ruleOf72(TERM_DEPOSIT.rate).toFixed(0)} years. (Before tax: Kōwhai pays 28% tax on the interest, so it really grows at about ${pc(TERM_DEPOSIT.rate * 0.72, 2)}.)`,
    },
    tryThis: [
      "Set the rate to 8% and the years to 9. Has the money doubled, as the rule of 72 says?",
      "How many years until the compound line is twice as far above the start as the simple line?",
    ],
    breaks: `The formula assumes the same rate every year, which real deposits and loans rarely have for long. It also ignores tax (interest is taxed each year, which slows the growth) and inflation (the dollars at the end buy less). The rule of 72 is only an approximation, good for rates between about 2% and 15%.`,
    mistakes: [
      "Adding the same interest each year when it compounds.",
      "Forgetting that compounding works on debts too: unpaid interest grows.",
    ],
    drills: ["fin-future-value"],
  },
  {
    slug: "present-value",
    title: "Present and future value",
    icon: "🔁",
    blurb: "Turning a later payment into today's dollars (discounting), and today's into later ones.",
    claims: [
      { badge: "settled", claim: "The present value of a future amount is that amount divided by (1 + r)ⁿ, where r is the discount rate per period and n the number of periods; discounting is compounding run backwards.", sources: ["pfTvm", "pfTiming"] },
    ],
    interactive: "tvm",
    idea: `Compounding answers "what will this grow to?". **Discounting** answers the reverse question: "what is a later payment worth today?"

• [[future-value|Future value]] = present value × (1 + r)ⁿ
• [[present-value|Present value]] = future value ÷ (1 + r)ⁿ

The rate **r** used to bring later money back to today is the [[discount-rate|discount rate]]. It's the return you could get elsewhere, for the same risk: what you give up by waiting.

$10,000 promised in 3 years, at a discount rate of 8%: $10,000 ÷ 1.08³ = **$7,938**. That's the amount you'd need to invest today at 8% to have $10,000 in three years, so it's what the promise is worth now.

Two things make a later payment worth less today:

• **A longer wait**: the same $10,000 in 10 years is worth $4,632 at 8%.
• **A higher rate**: in 3 years at 12%, it's worth $7,118.

Present value is how finance compares money at different times: bring everything back to today's dollars, then compare.`,
    example: {
      cafe: true,
      title: "A catering client who wants to pay later",
      text: `A big client offers Kōwhai a choice for a $10,000 catering contract: **$10,000 now**, or **$10,500 in a year**.

Kōwhai's money is earning, or saving, about ${pc(LOAN.rate)} (paying down the bank loan saves ${pc(LOAN.rate)} interest). At that rate:

Present value of $10,500 in a year = $10,500 ÷ 1.085 = **${$0(pv(10_500, LOAN.rate, 1))}**.

That's less than $10,000 today, so Kōwhai should take the money now. The extra $500 for waiting is only 5%, and Kōwhai's money is worth ${pc(LOAN.rate)}.`,
    },
    tryThis: [
      "Find the present value of $10,000 in 5 years at 8%. Now at 4%. Which rate makes the future payment worth more today?",
      "Switch to a series of payments: what are $1,000 a year for 10 years worth today at 8%?",
    ],
    breaks: `Present value is only as good as the discount rate, and that's a judgement. Too low a rate makes distant payments look valuable; too high a rate ignores them. It also treats a promised payment as certain: risk is handled only by raising the rate, which is a blunt tool (Part 3 comes back to this).`,
    mistakes: [
      "Multiplying by (1 + r)ⁿ when discounting, instead of dividing.",
      "Using the rate per year with the number of months (or the other way round).",
    ],
    drills: ["fin-present-value"],
  },
  {
    slug: "annuities",
    title: "Annuities and perpetuities",
    icon: "🔂",
    blurb: "The value of a series of equal payments, for a fixed time or forever.",
    claims: [
      { badge: "settled", claim: "An annuity is a series of equal payments at regular intervals; its present value is payment × (1 − (1 + r)⁻ⁿ) ÷ r. A perpetuity pays forever, and is worth payment ÷ r (or ÷ (r − g) if it grows at g).", sources: ["pfAnnuities", "pfPerpetuities"] },
    ],
    idea: `Many cash flows come as a row of equal payments: rent, loan repayments, lease payments, a pension. A series of equal payments at regular intervals is an [[annuity|annuity]].

You could discount each payment separately and add them up. The annuity formula does it in one step:

• **Present value of an annuity = payment × (1 − (1 + r)⁻ⁿ) ÷ r**

$1,000 a year for 10 years at 8%: $1,000 × (1 − 1.08⁻¹⁰) ÷ 0.08 = **$6,710**. Ten payments of $1,000 are worth only about $6,700 today, because the later ones are discounted heavily.

A [[perpetuity|perpetuity]] pays forever. Its value is surprisingly simple:

• **Present value of a perpetuity = payment ÷ r**

$1,000 a year forever at 8% is worth $12,500. Payments far in the future add almost nothing, which is why "forever" is worth only about twice "ten years" here. If the payment grows at **g** a year, the value is payment ÷ (r − g); this growing perpetuity is the basis of valuing shares and businesses later in the course.

The same formula, turned around, gives the **payment** that repays a loan: that's the next topic.`,
    example: {
      cafe: true,
      title: "What is the lease worth?",
      text: `Suppose Kōwhai's landlord offered to take one lump sum now instead of rent of $36,000 a year for the next 5 years (paid yearly, for simplicity). At 8.5%, the rent is worth:

$36,000 × (1 − 1.085⁻⁵) ÷ 0.085 = **${$0(annuityPV(36_000, 0.085, 5))}** today.

So a lump sum below about ${$0(annuityPV(36_000, 0.085, 5))} would be a good deal for Kōwhai, if it had the cash or could borrow it at 8.5%. Five payments of $36,000 add up to $180,000, but they're worth less than that today.

And a perpetuity: a business that will make $50,000 a year forever, at a 12% rate, is worth $50,000 ÷ 0.12 = **${$0(perpetuityPV(50_000, 0.12))}**.`,
    },
    breaks: `The formulas assume the payments are equal, at regular intervals, at the end of each period, and that the rate doesn't change. Payments at the start of each period (like rent in advance) are worth a little more: multiply by (1 + r). And nothing really lasts forever: a perpetuity is a shortcut for "a very long time", and it's very sensitive to the rate (at 10% instead of 12%, the $50,000 perpetuity is worth $500,000 instead of $416,667).`,
    mistakes: [
      "Adding up the payments (5 × $36,000 = $180,000) as if they were all paid today.",
      "Using the perpetuity formula for something with a fixed end, like a 5-year lease.",
    ],
    drills: ["fin-annuity"],
  },
  {
    slug: "loans",
    title: "Loans: the payment schedule",
    icon: "🏦",
    blurb: "Kōwhai's $50,000 loan, month by month: how each payment splits between interest and paying off the loan.",
    claims: [
      { badge: "settled", claim: "A standard (amortising) loan has equal payments that make it an annuity: each payment covers that period's interest on the balance, and the rest reduces the balance, so the interest share falls and the principal share rises over time.", sources: ["pfAmortization", "pfAnnuities"] },
    ],
    interactive: "loan",
    idea: `Most business loans are repaid in equal monthly payments. The loan is an annuity: the payment is the amount whose present value, at the loan's rate, equals what was borrowed.

• **Payment = amount borrowed × r ÷ (1 − (1 + r)⁻ⁿ)**, with **r** the monthly rate (the yearly rate ÷ 12) and **n** the number of months.

Each payment does two jobs:

• It pays the **interest**: this month's balance × the monthly rate.
• The rest repays [[accounting:principal|principal]], reducing the balance.

Because the balance falls, each month's interest is a little smaller and the principal repaid a little bigger. Early on, most of the payment is interest; by the end, almost all of it is principal. The table that shows this, month by month, is the [[loan-schedule|loan schedule]] (or amortisation schedule).

In the accounts, only the interest is an expense. The principal repaid isn't: it reduces the loan, a liability (the Accounting course covers the entries).`,
    example: {
      cafe: true,
      title: "Kōwhai's Harbour Bank loan",
      text: `Kōwhai borrowed **${$0(LOAN.principal)}** at **${pc(LOAN.rate)}** a year, over **${LOAN.months} months**. The monthly rate is ${pc(LOAN.rate)} ÷ 12 = ${pc(monthly, 4)}.

Payment = ${$0(LOAN.principal)} × ${monthly.toFixed(6)} ÷ (1 − ${(1 + monthly).toFixed(6)}⁻⁶⁰) = **${$2(LOAN_SCHEDULE.payment)}** a month.

The first month: interest = ${$0(LOAN.principal)} × ${pc(monthly, 4)} = ${$2(first.interest)}; principal repaid = ${$2(LOAN_SCHEDULE.payment)} − ${$2(first.interest)} = ${$2(first.principal)}; balance ${$2(first.closing)}.

Year by year: ${LOAN_YEARS.map((y) => `year ${y.year} ${$0(y.interest)} interest`).join(", ")}. In all, Kōwhai pays **${$2(LOAN_TOTAL_INTEREST)}** of interest on the ${$0(LOAN.principal)}. Year 1's ${$2(LOAN_YEARS[0].interest)} and year 2's ${$2(LOAN_YEARS[1].interest)} are the interest expense in the books.`,
    },
    tryThis: [
      "Change the term to 3 years and then 7. How do the monthly payment and the total interest change?",
      "At what point in the loan does the principal part of the payment first exceed the interest part?",
    ],
    breaks: `Real loans don't always follow the textbook: rates may be floating and change during the loan, some loans are interest-only for a time, there may be fees, and repaying early can bring a break fee on a fixed rate. Banks also round payments and calculate interest daily, so a real schedule can differ from this one by a few cents.`,
    mistakes: [
      "Treating the whole loan payment as an expense: only the interest is.",
      "Thinking a longer term is cheaper because the payment is lower: the total interest is higher.",
    ],
    drills: ["fin-loan-payment", "fin-loan-interest"],
  },
  {
    slug: "effective-rates",
    title: "Stated and effective rates",
    icon: "🔍",
    blurb: "Why 12% charged monthly costs more than 12%, and how a \"6% flat\" rate really costs about 11%.",
    claims: [
      { badge: "settled", claim: "The effective annual rate is (1 + stated rate ÷ m)ᵐ − 1, where m is the number of times a year interest is charged; the more often it's compounded, the more the effective rate exceeds the stated one. Comparing loans needs the effective rate, including fees.", sources: ["pfEffective"] },
    ],
    interactive: "effective",
    idea: `Interest rates are usually quoted as a **yearly** rate, the [[stated-rate|stated rate]]. But interest is often charged monthly (or daily), and each month's interest is added to the balance. So the true yearly cost, the [[effective-annual-rate|effective annual rate]], is a little higher:

• **Effective annual rate = (1 + stated rate ÷ m)ᵐ − 1**, with **m** the number of times a year interest is charged.

12% charged monthly: (1 + 0.12 ÷ 12)¹² − 1 = **12.68%**. Kōwhai's 8.5% loan, charged monthly, really costs ${pc(effectiveRate(0.085, 12), 2)} a year.

Fees add to the cost too: a $150 fee on a $10,000 overdraft adds 1.5 points.

Watch out for a [[flat-rate|flat rate]]. Some finance companies quote interest as a percentage of the **original** amount for the whole term, even though you repay it month by month. "6% flat" on $10,000 over a year means $600 of interest, but you only have the full $10,000 for the first month; on average you owe about half of it. The true rate is about **${pc(flatMonthly * 12, 1)}** a year, or ${pc((1 + flatMonthly) ** 12 - 1, 1)} effective.

To compare any two ways of borrowing, convert both to an effective annual rate, including fees.`,
    example: {
      cafe: true,
      title: "Four ways to borrow $10,000 for a year",
      text: `${BORROWING.map((b) => `• **${b.name}**: ${b.note}`).join("\n")}

The tool works out the effective cost of each. The "6% flat" deal sounds cheapest, and isn't: at about ${pc((1 + flatMonthly) ** 12 - 1, 1)} effective, it costs more than the bank loan (${pc(effectiveRate(0.085, 12), 2)}). (The rates are examples, not today's market.)`,
    },
    tryThis: [
      "Which is cheapest once the effective rate is worked out? Which sounded cheapest?",
      "Change how often interest is charged from yearly to daily. How much does the effective rate rise?",
    ],
    breaks: `The effective rate assumes you keep the loan for the full year and the rate doesn't change. An overdraft costs only what you actually use, so its real cost depends on how much of it you draw. Fees spread over a short time make a loan look far more expensive than over a long one.`,
    mistakes: [
      "Comparing a flat rate with a normal (reducing-balance) rate as if they were the same kind of number.",
      "Ignoring fees when comparing loans.",
    ],
    drills: ["fin-effective-rate"],
  },
  {
    slug: "inflation",
    title: "Inflation and real rates",
    icon: "🎈",
    blurb: "Nominal against real: what money grows by once rising prices are taken out.",
    claims: [
      { badge: "settled", claim: "The real interest rate is what money grows by after inflation: (1 + nominal rate) ÷ (1 + inflation) − 1, roughly the nominal rate minus inflation. Cash flows and discount rates must both be nominal, or both real.", sources: ["pfInterest", "pfTvm"] },
    ],
    idea: `Interest rates as quoted are **nominal**: they say how many more dollars you'll have. But if prices rise, each dollar buys less. What matters for what your money can **buy** is the [[economics:real-interest-rate|real interest rate]]:

• **Real rate = (1 + nominal rate) ÷ (1 + inflation) − 1**, roughly the nominal rate minus inflation.

A term deposit at 4.5% when [[economics:inflation|inflation]] is 3% grows your buying power by only (1.045 ÷ 1.03) − 1 = ${pc(realRate(0.045, 0.03), 2)} a year. And tax is charged on the full nominal interest, so after 28% tax the deposit earns 3.24%, and its real return is about **0.2%**. Money in the bank barely keeps up.

For a borrower, inflation helps: Kōwhai repays the loan in dollars that are worth a little less each year.

For investment decisions, the rule is **be consistent**:

• **Nominal cash flows** (forecasts that include price rises) are discounted at a **nominal** rate.
• **Real cash flows** (forecasts in today's prices) are discounted at a **real** rate.

Mixing them (real cash flows with a nominal rate, the common mistake) makes projects look worse than they are.`,
    example: {
      cafe: true,
      title: "Kōwhai's loan in real terms",
      text: `Kōwhai pays **${pc(LOAN.rate)}** on its loan. If inflation averages 2.5% over the five years, the real cost of borrowing is:

(1.085 ÷ 1.025) − 1 = **${pc(realRate(LOAN.rate, 0.025), 2)}** a year.

And the interest is tax-deductible, so after tax the nominal cost is 8.5% × (1 − 0.28) = 6.12%, and the real after-tax cost is about (1.0612 ÷ 1.025) − 1 = **${pc(realRate(0.085 * 0.72, 0.025), 2)}**. The loan is a lot cheaper in real terms than "8.5%" sounds. (The 2.5% inflation is an assumption for the example.)`,
    },
    breaks: `Future inflation isn't known when a loan is signed or a project is costed: real rates are estimates. Different prices rise at different speeds (wages, rent and coffee beans don't follow the price index exactly), so a single inflation rate is a simplification. And tax is charged on nominal interest, which makes real after-tax returns lower than the simple formula suggests.`,
    mistakes: [
      "Discounting forecasts in today's prices at a rate that includes inflation (or the other way round).",
      "Thinking a deposit rate above zero means your savings are growing in buying power.",
    ],
    drills: ["fin-real-rate"],
  },
];
