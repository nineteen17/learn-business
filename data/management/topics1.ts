import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { BOOKS, CONTRIBUTION, FIXED_COSTS, HIGH_LOW, LEAST_SQUARES, REVENUE, TRADING_PROFIT, VARIABLE_COSTS } from "./figures";
import { hourCost, RATES } from "./kowhai";

const $0 = (n: number) => money(n, { dp: 0 });
const hl = HIGH_LOW;
const cents = (n: number) => `${(n * 100).toFixed(1)}c`;
/** a 10% fall in sales: contribution falls by 10%, fixed costs don't */
const fallProfit = CONTRIBUTION.contribution * 0.9 - FIXED_COSTS;
const predict = (sales: number) => hl.fixed + hl.variable * sales;

/** Part 1 · The manager's numbers */
export const TOPICS_1: Topic[] = [
  {
    slug: "management-accounting",
    title: "Management vs financial accounting",
    icon: "🔭",
    blurb: "The same books, asked different questions: \"what did we earn?\" against \"what should we do on Saturday?\"",
    claims: [
      { badge: "settled", claim: "Financial accounting reports the past to outsiders (owners, lenders, IRD) under set rules; management accounting gives managers the information they choose for planning, control and decisions, looking forward as much as back.", sources: ["osMgmtVsFin"] },
    ],
    idea: `The Accounting course built Kōwhai's books: every sale, bill and pay run, ending in a [[accounting:profit-and-loss|profit and loss]] and a balance sheet. That's **financial accounting**. It answers *"what happened, and what do we owe?"* for people outside the business: the bank, IRD, the shareholders. Its rules are fixed (NZ's reporting standards and tax law), its reports come once a year, and it looks back.

[[management-accounting|Management accounting]] uses the same raw numbers to answer different questions for the people running the business:

• **Planning**: what will next summer's sales be, and how many staff will we need?
• **Control**: are we on budget, and if not, why?
• **Decisions**: should we take this catering job, drop the hot breakfast, raise the price of a flat white?

There are no rules about its format. A management report can be weekly, split by product or by hour, and full of estimates and forecasts. Its only test is whether it helps someone decide well.

The biggest difference is in how costs are grouped. The financial P&L groups costs by **what they are** (wages, rent, power). Management accounting groups them by **how they behave** (do they rise with sales?) and by **what they're for** (which product, which job, which decision). That's what Part 1 builds.`,
    example: {
      cafe: true,
      title: "Two questions, one set of books",
      text: `Kōwhai's year 1 profit before tax was **${money(BOOKS.profitBeforeTax)}**. That's the financial accountant's answer, and it's right.

Now Aroha asks: *"If we open on Monday evenings for a pizza night, will we make more?"* The P&L can't answer that. Rent and depreciation won't change; ingredients and Leo's hours will. To answer, she needs costs sorted by behaviour (Part 1), the cost of each pizza (Part 2), and how many she'd need to sell (Part 3). Same books; a different lens.`,
    },
    breaks: `The line isn't sharp. A small business owner like Aroha is both the "outsider" and the manager, and the same accountant does both jobs. Management accounting's freedom is also its risk: with no rules, a report can be built to support a decision already made. The check is to ask what's been estimated, by whom, and what it leaves out.`,
    mistakes: [
      "Thinking management accounts must follow accounting standards. They don't: they can use estimates, forecasts and any grouping that helps.",
      "Using the annual P&L to make a day-to-day decision. It mixes costs that change with the decision and costs that don't.",
    ],
    drills: ["mgmt-fin-or-mgmt"],
  },
  {
    slug: "cost-behaviour",
    title: "How costs behave: fixed, variable, mixed and stepped",
    icon: "📐",
    blurb: "Sort Kōwhai's costs by what happens to them when the café gets busier.",
    claims: [
      { badge: "settled", claim: "Within a relevant range of activity, costs can be classed as fixed (unchanged in total), variable (changing in proportion to activity), mixed (a fixed part plus a variable part) or stepped (fixed over a band of activity, then jumping).", sources: ["osCostBehaviour"] },
    ],
    interactive: "cost-sorter",
    tryThis: [
      "Sort each of Kōwhai's costs, then check. Read the reason for each one you got wrong.",
      "Notice which costs are **stepped**: fixed for a while, then a jump. Staffing is the big one.",
    ],
    idea: `The first question a manager asks of any cost: **what happens to it if we get busier?** The answer puts it in one of four groups.

• [[economics:fixed-cost|Fixed]]: the total stays the same whatever the sales. Rent (${$0(BOOKS.rent / 12)} a month), insurance, the accountant's fee. Fixed in **total**; per coffee it falls as sales grow.
• [[economics:variable-cost|Variable]]: the total rises in step with sales. Beans, milk, cups, card fees. Each extra coffee adds the same amount, so per coffee it's constant.
• [[mixed-cost|Mixed]] (or semi-variable): a fixed part plus a variable part. Kōwhai's power bill has a daily fixed charge plus a charge for each unit used.
• [[stepped-cost|Stepped]]: fixed over a band of activity, then a jump. One barista can make up to a certain number of coffees an hour; past that, Kōwhai needs another person for the whole shift.

All four hold only within a [[relevant-range|relevant range]]: the band of activity the café normally works in. Double Kōwhai's sales and "fixed" rent becomes a bigger lease or a second site.

**How this differs from Economics.** Economics draws costs as curves: [[economics:marginal-cost|marginal cost]] rises as the café gets busier, because of diminishing returns. Accountants usually draw straight lines: a constant variable cost per coffee. Within the relevant range, the straight line is close enough, and much easier to use. Part 3's break-even analysis depends on it.`,
    example: {
      cafe: true,
      title: "Kōwhai's power bill: a mixed cost",
      text: `Kōwhai's first power bill (April 2026, from Kahu Energy) had two parts:

• a **daily fixed charge**: $80 for the 28 days, whatever the café used;
• **electricity used**: 1,950 kWh, $420, which rises with the hours the machine and ovens run.

So power is mixed: about $2.86 a day fixed, plus usage. Mia's wages are fixed (she's permanent, paid for 80 hours a fortnight whether it's busy or not). Leo's are close to stepped: he's rostered in extra shifts in the busy months.`,
    },
    breaks: `Real costs rarely sit neatly in one box. Some "fixed" costs can be cut if you try (advertising, the accountant), and some "variable" ones don't move in small steps (milk comes in 2-litre bottles, beans in 1kg bags). Whether a cost is fixed also depends on the time frame: over a week Mia's wages are fixed; over a year Aroha could change the roster. And behaviour is judged against **one** measure of activity (here, sales): a cost can be fixed against sales but variable against opening hours.`,
    mistakes: [
      "Saying fixed costs \"never change\". They change, just not because sales change. Rent goes up at the lease review.",
      "Thinking a fixed cost is fixed per coffee. It's fixed in total; per coffee it falls as sales rise.",
      "Treating staff as a variable cost. For most cafés, wages are fixed or stepped: you pay for the shift, not per coffee.",
    ],
    drills: ["mgmt-cost-type"],
  },
  {
    slug: "high-low",
    title: "Splitting a mixed cost: the high-low method",
    icon: "📉",
    blurb: "Kōwhai's staff costs month by month: how much is fixed, and how much rises with sales?",
    claims: [
      { badge: "settled", claim: "The high-low method estimates a mixed cost's variable rate as the change in cost between the highest- and lowest-activity periods divided by the change in activity, and the fixed part as what's left; regression uses every period and is usually more accurate.", sources: ["osHighLow"] },
    ],
    interactive: "high-low",
    tryThis: [
      "Read the high and low months, and check the variable rate: the change in cost ÷ the change in sales.",
      "Turn on the **best-fit line** (it uses every month). How different is it from the high-low line?",
      "Move the sales slider to predict a month's staff cost.",
    ],
    idea: `A mixed cost has a fixed part and a variable part, but the bills don't say which is which. The [[high-low-method|high-low method]] splits it using just two months: the busiest and the quietest.

**The steps.**

• Find the month with the **highest activity** (sales) and the one with the **lowest**.
• **Variable rate** = (cost in the high month − cost in the low month) ÷ (high sales − low sales).
• **Fixed part** = cost in either month − variable rate × that month's sales.
• The result is a **cost formula**: cost = fixed + variable rate × sales. Use it to predict any month.

Pick the months by **activity**, not by cost. The month with the highest cost might be high for some other reason.

**The better way, when you have a spreadsheet.** [[regression|Regression]] (a "best-fit" or least-squares line) uses every month, not just two, so one odd month can't throw it off. Spreadsheets do it in one formula. High-low is still worth knowing: it's quick, and it shows what regression is doing.`,
    example: {
      cafe: true,
      title: "Kōwhai's staff costs, from the pay runs",
      text: `Each month's pay-run cost for Mia and Leo (wages plus employer KiwiSaver) against that month's café sales, from the year 1 books:

• **High:** ${hl.high.label}, sales ${$0(hl.high.x)}, staff cost ${$0(hl.high.y)}.
• **Low:** ${hl.low.label}, sales ${$0(hl.low.x)}, staff cost ${$0(hl.low.y)}.

**Variable rate** = (${$0(hl.high.y)} − ${$0(hl.low.y)}) ÷ (${$0(hl.high.x)} − ${$0(hl.low.x)}) = ${$0(hl.high.y - hl.low.y)} ÷ ${$0(hl.high.x - hl.low.x)} = **${cents(hl.variable)} per dollar of sales**.

**Fixed part** = ${$0(hl.high.y)} − ${cents(hl.variable)} × ${$0(hl.high.x)} = **${$0(hl.fixed)} a month**.

That fits what's behind it: Mia's fixed hours are most of the fixed part, and Leo's extra summer shifts are the variable part. A month with ${$0(36_000)} of sales should cost about ${$0(hl.fixed)} + ${cents(hl.variable)} × ${$0(36_000)} = **${$0(predict(36_000))}**. The best-fit line through all eleven months gives ${cents(LEAST_SQUARES.variable)} and ${$0(LEAST_SQUARES.fixed)}: close, because Kōwhai's months sit near a straight line.`,
    },
    breaks: `High-low uses two points and ignores the rest, so if either month is unusual (a week of sick leave, a pay rise part-way through) the formula is wrong for every month. It also assumes a straight line, which only holds within the relevant range. And it finds a pattern, not a cause: Kōwhai's staff cost rises with sales because Aroha rosters Leo on more in summer, not because sales themselves cost wages. If she changed how she rosters, the formula would change.`,
    mistakes: [
      "Choosing the high and low months by cost instead of by activity.",
      "Using the formula far outside the months it came from. Doubling sales would need a second permanent barista, a step the formula can't see.",
    ],
    drills: ["mgmt-high-low"],
  },
  {
    slug: "contribution-margin",
    title: "Contribution margin",
    icon: "➕",
    blurb: "What each dollar of sales leaves after the costs that rise with it, from Kōwhai's books.",
    claims: [
      { badge: "settled", claim: "Contribution margin is sales minus variable costs: the amount available to cover fixed costs and then provide profit. The contribution margin ratio is contribution ÷ sales.", sources: ["osContribution"] },
    ],
    interactive: "contribution",
    tryThis: [
      "Switch between the two layouts of the same P&L. Which one tells you what happens if sales fall?",
      "Move sales down 10%. Profit falls much more than 10%: why?",
    ],
    idea: `Sort a business's costs by behaviour and a new number appears: [[contribution|contribution]].

**Contribution = sales − variable costs.**

It's what each sale **contributes** towards the fixed costs, and once they're covered, to profit. For one coffee, it's the price (without GST) less the beans, milk, cup and card fee. For the year, it's total sales less all the variable costs.

The [[contribution-margin-ratio|contribution margin ratio]] is contribution ÷ sales: how many cents of each sales dollar are left after variable costs. It's the most useful single number in management accounting:

• **Break-even** (Part 3): fixed costs ÷ contribution margin ratio = the sales needed to cover them.
• **What-ifs**: an extra ${$0(1000)} of sales adds ${$0(1000 * CONTRIBUTION.ratio)} of profit, not ${$0(1000)}, and not the net profit margin.
• **Discounts and commissions** (Part 2): a discount comes straight out of contribution.

Laid out this way, the P&L is in the [[contribution-format|contribution format]]: sales, less variable costs, = contribution, less fixed costs, = profit. Same total profit as the usual layout; different groupings.`,
    example: {
      cafe: true,
      title: "Kōwhai's year 1, in the contribution format",
      text: `From the year 1 books (café and catering sales together):

• **Sales**: ${$0(REVENUE)}
• **Variable costs**: ${$0(VARIABLE_COSTS)} (cost of sales ${$0(BOOKS.costOfSales)} and card fees ${$0(BOOKS.merchantFees)})
• **Contribution**: ${$0(CONTRIBUTION.contribution)}, a **contribution margin ratio of ${pct(CONTRIBUTION.ratio)}**
• **Fixed costs**: ${$0(FIXED_COSTS)} (staff, the owners' salaries, rent, power, depreciation, interest and the rest)
• **Trading profit**: ${$0(TRADING_PROFIT)} (plus ${$0(BOOKS.interestIncome)} of term-deposit interest = the books' ${$0(BOOKS.profitBeforeTax)} before tax)

If sales had been 10% lower, contribution would fall 10%, to ${$0(CONTRIBUTION.contribution * 0.9)}, but fixed costs wouldn't move: profit would fall to ${$0(fallProfit)}, a drop of **${pct(1 - fallProfit / TRADING_PROFIT, 0)}**. That's why a quiet month hurts so much: most of Kōwhai's costs are fixed. (Staff are counted as fixed here; the high-low topic shows a small part of them moves with sales.)`,
    },
    breaks: `The contribution format needs every cost sorted into fixed or variable, and that's a judgement: here all staff costs are treated as fixed, though Leo's hours rise a little with sales. The ratio is also an **average** across everything Kōwhai sells: a pie earns a much lower margin than a long black (Part 2), so a change in what people buy changes the ratio. And it assumes prices and costs per unit stay the same as sales change.`,
    mistakes: [
      "Confusing contribution with gross profit. Gross profit subtracts cost of sales only; contribution subtracts every variable cost (card fees, delivery commissions) and nothing fixed.",
      "Using the net profit margin to judge an extra sale. Extra sales add contribution, because the fixed costs are already paid.",
    ],
    drills: ["mgmt-contribution"],
  },
  {
    slug: "direct-and-indirect",
    title: "Direct and indirect costs",
    icon: "🎯",
    blurb: "The cost of a flat white, a catering job or the kitchen: what can be traced to it, and what has to be shared out.",
    claims: [
      { badge: "settled", claim: "A cost is direct if it can be traced to a cost object (a product, job or department) economically, and indirect (overhead) if it's shared and has to be allocated; a product's cost is its direct materials and direct labour plus a share of overhead.", sources: ["osProductCosts", "osTraditional"] },
    ],
    idea: `Before you can say what something costs, decide **what** you're costing. That's the [[cost-object|cost object]]: a flat white, the Tūī catering job, the kitchen, a Saturday.

Then sort each cost by whether it can be traced to that object:

• [[direct-cost|Direct costs]] can be traced to it: the beans and milk in a flat white; the food for a catering job; the hours Leo spent preparing it.
• [[indirect-cost|Indirect costs]], or [[overhead|overheads]], are shared by many cost objects: rent, power, the machine's depreciation, Aroha's time running the place. To include them in a cost, you **allocate** them: share them out on some basis (Part 2).

Direct and indirect is a **different question** from fixed and variable:

• The question here: can it be traced to this one thing?
• Fixed and variable ask: does it change with activity?

A cost can be direct and fixed (a chef hired only for the catering side) or indirect and variable (card fees, which rise with sales but aren't traced to any one item).

The same cost can also be direct for one cost object and indirect for another. Leo's wages are direct to the catering job he spent the morning on, but indirect to any one coffee.`,
    example: {
      cafe: true,
      title: "Costing the Tūī Consulting breakfast",
      text: `In April 2026, Kōwhai catered a breakfast for Tūī Consulting: platters, 40 coffees and delivery, invoiced at $1,000 + GST.

**Direct to the job:** the food and coffee used, about six hours of Leo's and Aroha's time, the drive.

**Indirect:** the rent of the kitchen it was made in, the oven's power, the insurance, the accountant who sent the invoice.

The direct costs are easy to count. The indirect ones are real, but any share given to this one job is an estimate. Part 2 shows how to make that estimate, and when it matters.`,
    },
    breaks: `Tracing costs costs something too. Measuring exactly how much salt went into each sandwich isn't worth it, so small direct costs are often treated as overhead for convenience. And once overheads are allocated, the "full cost" of a product can mislead a decision: dropping a product doesn't save the rent that was allocated to it (Part 3).`,
    mistakes: [
      "Mixing up direct/indirect with variable/fixed. They answer different questions.",
      "Thinking an allocated overhead goes away if you stop making the product. Usually it just gets spread over what's left.",
    ],
    drills: ["mgmt-direct-indirect"],
  },
  {
    slug: "relevant-costs",
    title: "Relevant costs: what changes with the decision",
    icon: "🧭",
    blurb: "Sunk, committed and opportunity costs: which costs to count when deciding.",
    claims: [
      { badge: "settled", claim: "Only relevant costs and revenues should drive a decision: future amounts that differ between the options. Sunk costs (already spent) and costs that are the same whichever option is chosen are irrelevant; opportunity costs are relevant.", sources: ["osRelevant"] },
    ],
    interactive: "relevant",
    tryThis: [
      "For the Saturday catering job, mark each cost as relevant or not, then check.",
      "Spot the opportunity cost: what does the café give up by sending Aroha out?",
    ],
    idea: `For a decision, the only costs that matter are the ones that **change** with the decision. They're the [[relevant-cost|relevant costs]]: future, and different between the options.

**Not relevant:**

• [[economics:sunk-cost|Sunk costs]]: already spent and can't be got back. The fit-out, the espresso machine, last month's advertising.
• [[committed-cost|Committed costs]]: future, but the same whichever option you choose. Rent under the lease, Mia's wages for her rostered hours, the insurance.

**Relevant:**

• **Extra costs** the option brings: ingredients, extra staff hours, delivery.
• **Costs it saves** (avoidable costs): what stops if you drop something.
• [[economics:opportunity-cost|Opportunity costs]]: what you give up. If Aroha caters a function, the café loses whatever she would have made behind the counter.

The method: list the options, and for each one only the amounts that would differ. Then compare. It's the accountant's version of Economics' [[economics:marginal|thinking at the margin]]: Economics explains why; this topic is how to set it out.`,
    example: {
      cafe: true,
      title: "A Saturday catering job",
      text: `A customer asks Kōwhai to cater a Saturday lunch for $1,400 + GST. Which costs count?

• Food and packaging, about $480: **relevant** (only spent if Kōwhai says yes).
• Leo's extra six hours at ${money(hourCost(RATES.leo))} an hour (his rate plus KiwiSaver and holiday pay): **relevant**.
• Saturday's rent and Mia's rostered wages: **not relevant**, paid either way.
• The espresso machine and the platters: **not relevant**, already bought (sunk). Petrol for the delivery: **relevant**.
• Aroha would be away for four hours on a busy Saturday, and the café would sell less without her: an **opportunity cost**, relevant, even though it never appears in the books.

The decision turns on the last line. If the lost café sales would cost more contribution than the job earns, say no, however good $1,400 sounds.`,
    },
    breaks: `"Relevant" depends on the time frame. Over a single Saturday, Mia's wages are committed; over a year, the roster can change and they become avoidable. Opportunity costs are estimates and easy to leave out because they're not in the books. And some things that matter aren't costs at all: a catering job might win a regular customer, or the queue without Aroha might lose one. The numbers are the start of the decision, not all of it.`,
    mistakes: [
      "Counting a sunk cost: \"we've spent $16,000 on the machine, so we have to sell more coffee\".",
      "Including an allocated share of rent in the cost of a one-off job. The rent doesn't change.",
      "Forgetting opportunity costs because they're not in the books.",
    ],
    drills: ["mgmt-relevant"],
  },
];
