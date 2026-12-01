import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { FLEXED, ROAST_MONTH, ROAST_VARIANCES, SALES, STATIC, WATERFALL, masterBudget } from "./budgets";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const line = (code: string) => STATIC.lines.find((l) => l.code === code)!;
const flexed = (code: string) => FLEXED.lines.find((l) => l.code === code)!.budget;
const cos = line("cos"), wages = line("600"), salaries = line("605"), fees = line("618");
const volume = WATERFALL.steps.find((s) => s.flexing)!.amount;
const signed = (n: number) => (n >= 0 ? `+${$0(n)}` : `−${$0(-n)}`);
const flat = masterBudget(0), growth10 = masterBudget(0.1);
const rv = ROAST_VARIANCES;

/** Part 4 · Budgets and control */
export const TOPICS_4: Topic[] = [
  {
    slug: "master-budget",
    title: "Why budget, and the master budget",
    icon: "🗂️",
    blurb: "How the sales, cost, wage and cash plans fit together, from Kōwhai's real year 2 budget.",
    claims: [
      { badge: "settled", claim: "A budget is a plan expressed in money. The master budget links operating budgets (sales, purchases, labour, overheads) to financial budgets (the cash budget and budgeted balance sheet); it serves planning, coordination, communication and control.", sources: ["osBudgets", "osOperatingBudgets", "osFinancialBudgets"] },
    ],
    interactive: "master-budget",
    idea: `A [[accounting:budget|budget]] is the plan for a period, in dollars. It does four jobs:

• **Planning**: thinking ahead about prices, staff and costs before they happen.
• **Coordinating**: the barista's roster, the food order and the bank balance all depend on the same sales forecast.
• **Communicating**: everyone knows what's expected.
• **Control**: comparing what happened with the plan, and asking why (the rest of this Part).

The [[master-budget|master budget]] is the whole set, built in an order, because each piece depends on the one before:

• **Sales budget** first: everything else follows from how much you expect to sell.
• **Purchases and cost of sales**: the ingredients that sales will need.
• **Labour**: the rosters and wages to serve those sales.
• **Overheads**: rent, power, insurance, mostly fixed.
• **Budgeted profit and loss**: the operating budgets added up.
• **Cash budget** and **budgeted balance sheet**: when the money actually moves (GST, tax, loan repayments, the [[accounting:cash-flow-forecast|cash flow forecast]]).

Because sales come first, a wrong sales forecast flows through everything. That's why the sales assumption deserves the most thought.`,
    example: {
      cafe: true,
      title: "Kōwhai's year 2 budget",
      text: `In March 2027 Aroha and Ben built year 2's budget (in the Accounting course's budget tool) from year 1's actual figures:

• **Sales**: year 1's ${$0(SALES.lastYear)} plus 5% (a full year of regulars and a small price rise) = **${$0(SALES.budget)}**.
• **Cost of sales and card fees**: the same share of sales as year 1.
• **Wages**: year 1's, plus the pay rises from April.
• **Overheads**: mostly the same, some plus 3% for price rises; depreciation and interest from their schedules.

Budgeted profit before tax: **${$0(STATIC.budget.profitBeforeTax)}**.

The sales assumption carries the whole budget. With no growth, budgeted profit would be ${$0(flat.profitBeforeTax)}; with 10%, ${$0(growth10.profitBeforeTax)}. Five points of growth either way moves profit by about $15,000, because of the operating leverage from Part 3.`,
    },
    tryThis: [
      "Move the sales growth assumption. Which lines move with it and which don't?",
      "Find the growth rate at which budgeted profit matches year 1's.",
    ],
    breaks: `A budget is only as good as its sales forecast, and the forecast is a guess. Budgets also fix a plan for twelve months in a world that changes monthly, and they can become targets people game rather than plans they use (the last two topics). For a small business, a budget that takes a week to build and is never looked at again does nothing; a simple one reviewed every month does more.`,
    mistakes: [
      "Starting with costs. Everything depends on the sales budget, so it comes first.",
      "Treating budgeted profit as cash. The cash budget is a separate step: GST, tax and loan principal move cash without touching profit.",
    ],
    drills: ["mgmt-budget-approach"],
  },
  {
    slug: "budgeting-approaches",
    title: "Budgeting in practice: incremental, zero-based and rolling",
    icon: "🔄",
    blurb: "Last year plus a bit, every cost justified from zero, or a forecast that's always twelve months ahead.",
    claims: [
      { badge: "settled", claim: "Incremental budgeting starts from last year's figures and adjusts them; zero-based budgeting requires every cost to be justified from nothing each period; a rolling budget is updated regularly so it always covers the next twelve months or so.", sources: ["druryBudgeting"] },
      { badge: "mostly", claim: "Most organisations still use an annual budget; rather than replace it, many add regular forecasts, and some run rolling budgets alongside it.", sources: ["libbyLindsay"] },
    ],
    idea: `There are three common ways to build a budget.

[[incremental-budgeting|Incremental budgeting]] starts from last year and adjusts: plus inflation, plus the pay rise, minus the one-off. It's quick and it's what most small businesses do. Its weakness: last year's waste and last year's one-offs carry forward, and nobody asks whether a cost is still needed.

[[zero-based-budgeting|Zero-based budgeting]] starts every cost from zero. Each one has to be justified: what is it for, what would happen without it, is there a cheaper way? It finds waste that incremental budgets hide, but it takes far longer, and for a small business doing it every year is rarely worth it. Doing it every few years, or for one area at a time, captures most of the benefit.

A [[rolling-forecast|rolling forecast]] (or rolling budget) is updated regularly, say every month or quarter, so it always looks twelve months ahead instead of running down to a year-end. It keeps the plan current, but it's more work and it can blur what the target was.

These aren't either-or. A café might set its annual budget incrementally, review one cost area from zero each year, and update a three-month cash forecast every month.`,
    example: {
      cafe: true,
      title: "What zero-based would have caught at Kōwhai",
      text: `Kōwhai's year 2 budget was incremental: year 1 plus adjustments. It worked for most lines, but two show its blind spots:

• **Accounting fees**: budgeted at ${$0(fees.budget)} (year 1's figure), actual ${$0(fees.actual)}. Year 1 only had set-up fees; year 2 brought the first full bill for the annual accounts and tax returns. A zero-based question ("what will the accountant actually do for us this year?") would have caught it.
• **Cost of sales**: copied as year 1's share of sales. But year 1 included building up the café's first stock, which flattered it. Asking "what do we actually buy for each sale?" from scratch would have shown it.

Neither needed a full zero-based budget. Asking "why is this number what it is?" of the biggest lines would have been enough.`,
    },
    breaks: `Zero-based budgeting's promise (justify everything) runs into time: done properly, it can take managers weeks, and the justifications can become paperwork rather than thinking. Rolling forecasts depend on someone actually updating them. And whatever the method, the forecast is only as good as the assumptions: a sophisticated method built on a wild sales guess is still a wild guess.`,
    mistakes: [
      "Thinking incremental means \"same as last year\". It adjusts last year for what's known to be changing.",
      "Doing a full zero-based budget every year in a small business, where reviewing the few biggest costs gets most of the benefit.",
    ],
    drills: ["mgmt-budget-approach"],
  },
  {
    slug: "flexible-budgets",
    title: "Flexible budgets",
    icon: "🪗",
    blurb: "Year 2 flexed to the sales Kōwhai actually made: which variances are left?",
    claims: [
      { badge: "settled", claim: "A flexible budget restates the budget at the actual level of activity: variable costs at their budgeted rate times actual activity, fixed costs unchanged. Comparing actual results with it separates the effect of volume from spending and efficiency.", sources: ["osFlexible"] },
    ],
    interactive: "flex",
    idea: `The budget set in March is a [[static-budget|static budget]]: one figure for each line, for one level of sales. When sales come in different, comparing actual costs with it is unfair. A busier year should have higher ingredient costs; that's not overspending.

A [[accounting:flexible-budget|flexible budget]] fixes this by asking: *what would we have budgeted if we'd known the real sales?*

• **Variable costs** (ingredients, card fees) are re-worked at the budgeted rate × actual sales.
• **Fixed costs** (rent, salaries, insurance) stay as budgeted.

Then compare actual results with the flexed budget. The difference between the static budget and the flexed budget is the [[sales-volume-variance|sales volume variance]]: the effect of selling more or less. The difference between the flexed budget and actual is about **spending and efficiency**: did we pay more, or use more, than we should have for the sales we made?`,
    example: {
      cafe: true,
      title: "Kōwhai's cost of sales, flexed",
      text: `Year 2 café sales were **${$0(SALES.actual)}**, against a budget of ${$0(SALES.budget)}: ${$0(SALES.actual - SALES.budget)} more.

Cost of sales was **${$0(cos.actual)}**, against a budget of ${$0(cos.budget)}: ${$0(cos.actual - cos.budget)} over. Was that overspending?

Flexed to actual sales: ${$0(cos.budget)} × ${$0(SALES.actual)} ÷ ${$0(SALES.budget)} = **${$0(flexed("cos"))}**. So ${$0(flexed("cos") - cos.budget)} of the overrun is just the busier year. The rest, **${$0(cos.actual - flexed("cos"))}**, is real: and it turns out to be the budgeting trap from the last topic (year 1's figure was flattered by building up stock).

The fixed lines don't flex: rent was budgeted at $36,000 and stays $36,000 whatever the sales.`,
    },
    tryThis: [
      "Switch between the **static** and the **flexed** budget. Which variances shrink? Which don't move at all, and why?",
      "Look at the wages line. Why doesn't it flex, even though a busier café needs more staff?",
    ],
    breaks: `Flexing is only as good as the split between fixed and variable. Kōwhai's wages are budgeted as fixed, but Part 1's high-low line showed they rise about 8.5c per dollar of sales: flexing them as fully fixed is too harsh in a busy year and too kind in a quiet one. Stepped costs don't flex smoothly at all. And flexing explains away volume; it doesn't ask whether the sales target itself was right.`,
    mistakes: [
      "Comparing actual costs with the original budget when sales were very different.",
      "Flexing fixed costs too. Rent doesn't rise because sales did.",
      "Flexing the sales line and thinking the sales variance has disappeared. It's still there: as the volume variance.",
    ],
    drills: ["mgmt-flex"],
  },
  {
    slug: "variance-analysis",
    title: "Variance analysis: from budget profit to actual profit",
    icon: "🌊",
    blurb: "A waterfall from the profit Kōwhai planned to the profit it made, one cause at a time.",
    claims: [
      { badge: "settled", claim: "The difference between budgeted and actual profit can be broken into a sales volume variance (from a flexible budget) and price, spending and efficiency variances by line; managers investigate the significant ones rather than all of them (management by exception).", sources: ["osFlexible", "osVarianceUse"] },
    ],
    interactive: "waterfall",
    idea: `A [[accounting:variance|variance]] is the gap between actual and budget, **favourable** if it helps profit and **unfavourable** (adverse) if it hurts. One total ("profit was $8,000 under budget") tells you nothing. The useful version breaks the gap into causes, so each can be explained and owned.

A **variance waterfall** walks from budgeted profit to actual profit, one cause at a time:

• Start at **budgeted profit**.
• **Volume**: more (or fewer) sales at the budget's own margins: the [[sales-volume-variance|sales volume variance]].
• Then each line against the **flexed** budget: ingredients, wages, overheads, each up or down.
• End at **actual profit**.

The steps add up exactly, so nothing hides. Then comes the part that matters: **which ones to investigate**. Not every variance deserves an explanation; managers look at the big ones and the ones that keep repeating (**management by exception**). And for each, ask whether it's controllable (a supplier's price rise, a decision to pay more) and whether it'll happen again.`,
    example: {
      cafe: true,
      title: "Kōwhai's year 2, step by step",
      text: `Budgeted profit before tax: **${$0(WATERFALL.start)}**. Actual: **${$0(WATERFALL.end)}**, ${$0(WATERFALL.start - WATERFALL.end)} short. Where did it go?

${WATERFALL.steps.map((s) => `• ${s.label}: **${signed(s.amount)}**`).join("\n")}

Three explain almost all of it. **Volume** helped (${signed(volume)}): sales beat budget. **Shareholder salaries** cost ${$0(-(salaries.budget - salaries.actual))}: the directors chose to pay themselves more at year end, a decision rather than an overrun. **Cost of sales** was over the flexed budget because the budget copied a flattered year 1 figure. Wages came in under (Mia's leave was paid from the holiday pay set aside the year before: ${$0(wages.budget - wages.actual)} on the wages line).`,
    },
    tryThis: [
      "Follow the waterfall from budget to actual. Which step is biggest?",
      "Which of the variances were decisions, which were errors in the budget, and which were real overspending?",
    ],
    breaks: `A variance says where to look, not what happened: the cost of sales variance could be waste, theft, a supplier's price rise or (as here) a bad budget. Variances also interact: buying cheaper beans may show a favourable price variance and an unfavourable waste one. Splitting them by cause needs judgement as well as arithmetic. And a variance report that arrives two months late is history, not control.`,
    mistakes: [
      "Explaining every variance, however small. Look at the big ones and the ones that repeat.",
      "Treating every unfavourable variance as someone's fault. Some come from a poor budget, some from decisions worth making.",
      "Leaving out the volume step, so a busy month makes the cost lines all look over budget.",
    ],
    drills: ["mgmt-volume-variance", "mgmt-flex"],
  },
  {
    slug: "standard-costing",
    title: "Standard costing",
    icon: "📏",
    blurb: "Southern Roasters: the standard cost of a kilo, and the price and usage variances on green beans.",
    claims: [
      { badge: "settled", claim: "A standard cost is the planned cost of one unit (standard quantity × standard price for each input). A materials variance splits into a price variance, (actual price − standard price) × actual quantity, and a usage (quantity) variance, (actual quantity − standard quantity) × standard price.", sources: ["osStandard", "osMaterials"] },
    ],
    interactive: "standard-cost",
    idea: `For a business that makes the same thing over and over, budgeting each product's cost once is worth doing well. A [[standard-cost|standard cost]] is what one unit *should* cost: the standard quantity of each input × its standard price.

When the actual cost comes in different, the materials variance splits into two questions with different owners:

• **Did we pay more than planned?** The [[price-variance|price variance]] = (actual price − standard price) × actual quantity bought. That's usually purchasing's question: a supplier's price rise, a missed bulk discount.
• **Did we use more than planned?** The [[usage-variance|usage variance]] = (actual quantity − standard quantity for what was made) × standard price. That's production's question: waste, spills, a worse yield, a bad batch.

The two add up to the total difference between the actual cost and the standard cost of what was made. The same split works for labour (rate and efficiency).

Cafés use the idea without the name: Part 2's recipe card is a standard cost, and comparing the food cost % with the target is a variance.`,
    example: {
      cafe: false,
      title: "Southern Roasters' green beans for a month",
      text: `Roasting loses ${pc(1 - 1 / ROAST_MONTH.stdQtyPerUnit, 0)} of the beans' weight, so the standard is **${ROAST_MONTH.stdQtyPerUnit.toFixed(3)} kg of green beans per roasted kilo**, at a standard price of **${money(ROAST_MONTH.stdPrice)}/kg**.

In one month the roaster made **${ROAST_MONTH.units.toLocaleString("en-NZ")} kg** of house blend. It used **${ROAST_MONTH.actualQty.toLocaleString("en-NZ")} kg** of green beans, bought at **${money(ROAST_MONTH.actualPrice)}/kg**.

• Standard quantity for what was made: ${ROAST_MONTH.units.toLocaleString("en-NZ")} ÷ 0.85 = ${rv.standardQty.toLocaleString("en-NZ")} kg, costing ${$0(rv.standardCost)}.
• Actual cost: ${ROAST_MONTH.actualQty.toLocaleString("en-NZ")} × ${money(ROAST_MONTH.actualPrice)} = ${$0(rv.actualCost)}: ${$0(rv.total)} over.
• **Price variance**: (${money(ROAST_MONTH.actualPrice)} − ${money(ROAST_MONTH.stdPrice)}) × ${ROAST_MONTH.actualQty.toLocaleString("en-NZ")} = **${$0(rv.price)} unfavourable**: the beans cost more.
• **Usage variance**: (${ROAST_MONTH.actualQty.toLocaleString("en-NZ")} − ${rv.standardQty.toLocaleString("en-NZ")}) × ${money(ROAST_MONTH.stdPrice)} = **${$0(rv.usage)} unfavourable**: more beans were lost in roasting than planned.

${$0(rv.price)} + ${$0(rv.usage)} = ${$0(rv.total)}. Two problems, two different conversations: one with the importer, one at the roaster.`,
    },
    tryThis: [
      "Set the actual price back to the standard $9. Which variance disappears?",
      "Lower the beans used until the usage variance turns favourable. What roasting loss does that mean?",
    ],
    breaks: `Standards go stale: if the green-bean price has risen for good, every month shows the same "unfavourable" price variance and people stop reading it. Variances can also be traded off against each other: buying cheaper, lower-grade beans gives a favourable price variance and an unfavourable usage one, and blaming purchasing and production separately hides that. In service businesses with no standard product, standards fit only parts of the work.`,
    mistakes: [
      "Working out the usage variance at the actual price. It uses the standard price, so it isn't mixed up with the price variance.",
      "Comparing actual quantity with the standard for the *budgeted* output instead of the standard for what was actually made.",
    ],
    drills: ["mgmt-material-variance"],
  },
  {
    slug: "human-side",
    title: "The human side of budgets",
    icon: "🧑‍🤝‍🧑",
    blurb: "Budget slack, gaming targets, and whether letting staff help set the budget works (with the evidence).",
    claims: [
      { badge: "settled", claim: "Budgets affect behaviour: when people are judged against budgets they help set, they may build in slack; budgets used to evaluate people can be gamed.", sources: ["osBudgetGoals", "jensenBudgets"] },
      { badge: "mostly", claim: "Letting managers take part in setting their budgets is linked to better performance in their own areas, though the link to the whole organisation's performance is mixed.", sources: ["derfussParticipation"] },
      { badge: "mostly", claim: "Specific, difficult goals lead to higher performance than vague or easy ones, if people are committed and get feedback; but goals that are too narrow or too hard can encourage cutting corners and cheating.", sources: ["lockeLatham", "ordonezGoals"] },
    ],
    idea: `A budget isn't only arithmetic. The moment it's used to judge people, it changes what they do.

[[budget-slack|Budget slack]] is padding: asking for more cost or promising less sales than you expect, so the target is easy to beat. It's rational if hitting the budget is rewarded, and it makes the budget less useful for planning.

**Gaming** takes other forms too:

• **Spending to use it up** before the year ends, so next year's budget isn't cut.
• **Pulling sales forward** into this month to hit a target, or pushing them out to the next if this month's is already met.
• **Sandbagging**: holding back good news until it helps.

Economist Michael Jensen argued that paying people against budget targets is "paying people to lie", and that the fix is to stop linking pay to hitting the budget, not to stop budgeting.

What helps? [[participative-budgeting|Participative budgeting]] (letting the people who'll run the plan help set it) is linked to better performance in their own areas: they know things the owner doesn't and own the result. Goals work best when they're **specific and stretching but achievable**, with regular feedback. Very hard, very narrow targets are where corners get cut.`,
    example: {
      cafe: true,
      title: "Leo's food cost target",
      text: `Suppose Aroha gives Leo a bonus if the kitchen's food cost is under 30% of food sales.

Leo is sensible: he hits it. But some ways of hitting it aren't what Aroha wanted. He could cut portions (customers notice), buy cheaper bacon (the menu matrix's stars suffer), or throw out less and serve food that's past its best (a food safety risk). And when Aroha asks him to help set next year's target, he'll suggest 32%.

A better design: agree the target together (participation), look at it alongside the measures that would show the shortcuts (portion checks, customer comments, waste logs), and don't make a large share of his pay depend on one number. Part 6 comes back to this (Goodhart's law).`,
    },
    breaks: `The evidence is mostly from larger organisations with separate departments and managers. In a café where the owner works the floor every day, slack is harder to hide and participation happens over the coffee machine anyway. The participation studies also measure associations: managers who are trusted to set their budgets may differ in other ways.`,
    mistakes: [
      "Treating a budget as purely technical. If people are judged on it, they'll shape it.",
      "Setting very hard targets and tying big rewards to them, then being surprised by shortcuts.",
    ],
    drills: ["mgmt-budget-games"],
  },
  {
    slug: "beyond-budgeting",
    title: "Beyond budgeting?",
    icon: "🚪",
    blurb: "The case for dropping the fixed annual budget, and why the evidence for it is thin.",
    claims: [
      { badge: "contested", claim: "Beyond Budgeting argues fixed annual budgets should be replaced with rolling forecasts, relative targets and decentralised decisions. Surveys find few organisations abandon budgets; most keep them and add forecasting, and evidence that abandoning budgets improves performance is limited.", sources: ["libbyLindsay", "hopeFraser"] },
    ],
    idea: `Since the late 1990s, the [[beyond-budgeting|Beyond Budgeting]] movement has argued that the annual budget does more harm than good. Its case:

• Budgets take months to build and are out of date soon after.
• Fixed targets invite the gaming of the last topic.
• They lock in resources a year ahead, so people can't react to change.

Its alternative: **rolling forecasts** for planning, **relative targets** (beat last year, beat competitors) instead of fixed numbers, and decisions pushed down to the people closest to customers. A few large companies, the Swedish bank Handelsbanken the best known, have run without traditional budgets for decades.

The evidence is thin. Surveys of companies find **most still budget and aren't planning to stop**; what they actually do is keep the annual budget and add more frequent forecasts. The success stories are real, but they're a handful of firms that chose to try it, so it's hard to know whether dropping budgets caused the success.

For a small business, the useful lessons are the modest ones: separate the *forecast* (what we expect) from the *target* (what we're aiming for), update the forecast more often than once a year, and don't pay people for hitting a number they helped set.`,
    example: {
      cafe: true,
      title: "Should Kōwhai drop its budget?",
      text: `Kōwhai's budget is light already: a spreadsheet built in an afternoon from last year's figures, which Aroha checks every month. Most of Beyond Budgeting's complaints (months of negotiation, departments gaming each other) are problems of size Kōwhai doesn't have.

What it could take from the idea: a three-month rolling cash forecast updated each month, alongside the annual budget. That's what most of the surveyed companies do too.`,
    },
    breaks: `"Beyond Budgeting" names a philosophy more than a method, so firms that "adopt" it do very different things, which makes it hard to test. Its champions' stories come from firms that already had decentralised, high-trust cultures; dropping the budget without those may just remove the plan. Treat it as a set of warnings about how budgets go wrong, not a proven replacement.`,
    mistakes: [
      "Thinking most modern companies have abandoned budgets. Surveys find most still use them.",
      "Dropping the annual plan without replacing what it did: coordinating sales, staff, stock and cash.",
    ],
    drills: ["mgmt-budget-approach"],
  },
];
