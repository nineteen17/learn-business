import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { CONTRIBUTION, FIXED_COSTS, FLAT_WHITE, REVENUE } from "./figures";
import {
  AVG_ITEM, BAKE, BREAK_EVEN_ITEMS_A_DAY, CONFERENCE, CONFERENCE_EXTRA, CONFERENCE_FULL_COST, CONFERENCE_IN_RUSH, CONFERENCE_RESULT, CVP, DRINKS,
  FIXED_PER_DAY, FIXED_PER_ITEM, FOOD_SHARE_NOW, MIX, MIX_RATIO, PIES, PIE_CONTRIBUTION, PIE_DROP, PIE_LINKED, STALL, STALL_CVP, allocatedFixed, breakEvenAtFoodShare, makeBake,
} from "./decisions";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const ten = CVP.leverage * 0.1;
const be50 = breakEvenAtFoodShare(0.5);
const withLabour = makeBake(true), noLabour = makeBake(false);
const pieAlloc = allocatedFixed("pie");
const top = DRINKS[0], last = DRINKS[DRINKS.length - 1];
const fw = DRINKS.find((d) => d.id === "flat-white")!;
const bestPerDrink = [...DRINKS].sort((a, b) => b.contribution - a.contribution)[0];

/** Part 3 · Break-even and short-term decisions */
export const TOPICS_3: Topic[] = [
  {
    slug: "break-even",
    title: "Cost–volume–profit and break-even",
    icon: "⚖️",
    blurb: "How sales, costs and profit move together, and the sales Kōwhai needs before it makes a cent.",
    claims: [
      { badge: "settled", claim: "Break-even sales = fixed costs ÷ the contribution margin ratio (or, in units, fixed costs ÷ contribution per unit). Above break-even, each sale adds its contribution to profit.", sources: ["osBreakEven", "osSensitivity"] },
    ],
    interactive: "cvp",
    idea: `Part 1 split Kōwhai's costs into **fixed** (rent, salaries, insurance) and **variable** (ingredients, card fees), and found its [[contribution-margin-ratio|contribution margin ratio]]: what each dollar of sales leaves after the variable costs. Put those together and you can answer the owner's first question: *how much do we have to sell before we make any profit?*

[[cost-volume-profit|Cost–volume–profit]] (CVP) analysis draws it. Sales go along the bottom. Two lines go up:

• **Revenue** starts at zero and rises by every dollar of sales.
• **Total cost** starts at the fixed costs (paid even with no sales) and rises more slowly, by the variable cost of each sale.

Where they cross is the [[accounting:break-even|break-even point]]: no profit, no loss. To the left is a loss; to the right, profit.

You don't need the chart to find it. Each dollar of sales contributes its margin ratio towards the fixed costs, so:

**Break-even sales = fixed costs ÷ contribution margin ratio**

The same formula answers "what if?" questions: what if rent goes up, what if we raise prices, what sales give us a $100,000 profit? (Add the profit you want to the fixed costs and divide again.)`,
    example: {
      cafe: true,
      title: "Kōwhai's break-even, from its year 1 books",
      text: `Fixed costs for the year were **${$0(FIXED_COSTS)}** (staff, shareholder salaries, rent, power, insurance, depreciation, interest and the rest). The contribution margin ratio was **${pc(CONTRIBUTION.ratio)}**.

Break-even = ${$0(FIXED_COSTS)} ÷ ${pc(CONTRIBUTION.ratio)} = **${$0(CVP.breakEven)}** of sales a year.

Kōwhai sold ${$0(REVENUE)}, so it cleared break-even by ${$0(CVP.marginOfSafety)}, which earned a trading profit of ${$0(CVP.profit)}. In a day: ${$0(CVP.breakEven / 365)} of sales, or about **${Math.round(BREAK_EVEN_ITEMS_A_DAY)} items** at the average ${money(AVG_ITEM)} each (before GST), just to cover the costs.

One thing to notice: the fixed costs include Aroha's and Ben's **$90,000 of salaries**. Break-even here means "the owners are paid", not "the owners earn nothing".`,
    },
    tryThis: [
      "Find the break-even point where the two lines cross. Check it against fixed costs ÷ the margin ratio.",
      "Raise the fixed costs by $20,000 (a second lease, say). How far does break-even move?",
      "Lower the contribution margin ratio (ingredients cost more). Why does a small change move break-even so much?",
    ],
    breaks: `CVP draws straight lines, and real costs aren't straight for long. Fixed costs are only fixed within the [[relevant-range|relevant range]]: past a point Kōwhai needs another barista, another fridge or a bigger site. Prices aren't fixed either: selling much more usually means discounting. And break-even for a whole café assumes the **mix** of what's sold stays the same (the next topic). Use it for the region around today's sales, not for "what if we tripled".`,
    mistakes: [
      "Dividing fixed costs by the gross margin instead of the contribution margin. Card fees and other variable costs come off too.",
      "Forgetting the owners' salaries. If they're not in the fixed costs, break-even means working for nothing.",
      "Reading break-even as a target. It's the floor: at break-even the business has earned nothing to grow, repay debt or survive a bad month.",
    ],
    drills: ["mgmt-break-even"],
  },
  {
    slug: "sales-mix",
    title: "Several products: the sales mix",
    icon: "🥧",
    blurb: "Coffee, food and catering each leave a different margin, so break-even moves when the mix does.",
    claims: [
      { badge: "settled", claim: "With several products, break-even uses a weighted-average contribution margin based on the sales mix; if the mix shifts towards lower-margin products, break-even rises.", sources: ["osMultiProduct"] },
    ],
    interactive: "sales-mix",
    idea: `Kōwhai doesn't sell one thing. A coffee leaves more of each dollar than a pie does, and catering is different again. The café's overall margin ratio is an **average of its products' ratios, weighted by how much of each it sells**: the [[weighted-contribution-margin|weighted contribution margin]].

That average depends on the [[sales-mix|sales mix]]. If customers switch from coffee to food, the café's margin falls even if no price or cost changes, and break-even rises. If more of the sales are coffee, break-even falls.

To work it out:

• Find each product's contribution margin ratio.
• Multiply each by its share of sales.
• Add them up: that's the weighted ratio. Break-even = fixed costs ÷ weighted ratio.

It's why "sales were up" isn't the whole story. A month with more sales of the wrong things can earn less.`,
    example: {
      cafe: true,
      title: "Kōwhai's three product groups",
      text: `From the menu (Part 2), scaled to agree with the year 1 books:

${MIX.map((m) => `• **${m.name}**: ${pc(m.share)} of sales, contribution margin ratio **${pc(m.ratio)}**`).join("\n")}

Weighted ratio = ${MIX.map((m) => `${pc(m.share)} × ${pc(m.ratio)}`).join(" + ")} = **${pc(MIX_RATIO)}**, the same as the books' ${pc(CONTRIBUTION.ratio)}.

Food is ${pc(FOOD_SHARE_NOW, 0)} of café sales now. If it rose to 50% (a new lunch menu that sells well), the weighted ratio would fall to ${pc(be50.ratio)} and break-even would rise from ${$0(CVP.breakEven)} to **${$0(be50.breakEven)}**: ${$0(be50.breakEven - CVP.breakEven)} more sales just to stand still.`,
    },
    tryThis: [
      "Move food's share of sales up and down. Which way does break-even go, and why?",
      "Compare the coffee and food margin ratios. Why does coffee earn more of each dollar?",
    ],
    breaks: `The weighted average is only right for the mix it was worked out from. Products also aren't independent: a cheaper lunch may bring in customers who buy coffee too, so pushing the high-margin item at the expense of the low-margin one can lose both. And the menu's margins here are averages over a year; a cold week shifts the mix towards hot drinks without anyone deciding anything.`,
    mistakes: [
      "Using a simple average of the products' ratios instead of weighting by sales.",
      "Assuming more sales always lowers the risk. More sales of low-margin items can raise break-even.",
    ],
    drills: ["mgmt-mix"],
  },
  {
    slug: "margin-of-safety",
    title: "Margin of safety and operating leverage",
    icon: "🛟",
    blurb: "How far sales can fall before a loss, and why profit swings more than sales do.",
    claims: [
      { badge: "settled", claim: "The margin of safety is actual (or budgeted) sales less break-even sales. The degree of operating leverage is contribution ÷ profit: the % change in profit for each 1% change in sales. High fixed costs mean high leverage.", sources: ["osMarginOfSafety"] },
    ],
    interactive: "leverage",
    idea: `Two numbers tell you how exposed a business is to a bad year.

The [[margin-of-safety|margin of safety]] is how far sales can fall before the business makes a loss: **sales − break-even sales**, often as a % of sales. A 5% margin of safety means one quiet month could tip it into a loss; 40% means it can take a hit.

[[operating-leverage|Operating leverage]] is why profit swings more than sales. When sales fall, revenue and variable costs fall together, but the fixed costs stay. So profit falls faster than sales. The **degree of operating leverage** measures it:

**Operating leverage = contribution ÷ profit**

If it's 5, a 10% fall in sales cuts profit by about 50%, and a 10% rise adds 50%. A business with high fixed costs (a café with a long lease and permanent staff) has high leverage: great in good years, painful in bad ones. One with mostly variable costs (paying for space and staff only when it trades) has low leverage. The two numbers are linked: operating leverage is 1 ÷ the margin of safety ratio.`,
    example: {
      cafe: true,
      title: "Kōwhai's cushion",
      text: `Sales ${$0(REVENUE)} − break-even ${$0(CVP.breakEven)} = margin of safety **${$0(CVP.marginOfSafety)}**, or **${pc(CVP.marginOfSafetyRatio)}** of sales. Sales could fall by about a fifth before Kōwhai makes a loss.

Operating leverage = contribution ${$0(CVP.contribution)} ÷ profit ${$0(CVP.profit)} = **${CVP.leverage.toFixed(2)}**. So a 10% fall in sales would cut profit by about ${pc(ten, 0)}.

Compare a coffee stall with the same sales and the same profit, but only ${$0(STALL.fixed)} of fixed costs (it pays for its pitch by the day and its staff by the hour). Its leverage is ${STALL_CVP.leverage.toFixed(2)}, and its margin of safety ${pc(STALL_CVP.marginOfSafetyRatio, 0)}. A 10% fall in sales costs it about ${pc(STALL_CVP.leverage * 0.1, 0)} of its profit. The price: in a good year its profit grows much more slowly than Kōwhai's.`,
    },
    tryThis: [
      "Drag sales down 10%. How much does Kōwhai's profit fall? And the stall's?",
      "Find the fall in sales that wipes out Kōwhai's profit. Compare it with the margin of safety.",
    ],
    breaks: `Leverage is measured at today's sales; it changes as sales do (close to break-even it shoots up, because profit is tiny). And real fixed costs can be cut in a long slump (fewer rostered hours, a cheaper lease when it ends), so the "fixed" part shrinks over time. The margin of safety also assumes the sales mix holds.`,
    mistakes: [
      "Thinking a 10% fall in sales means a 10% fall in profit. With fixed costs, profit falls by much more.",
      "Seeing high operating leverage as simply bad. It's risk: bigger losses in bad years and bigger gains in good ones.",
    ],
    drills: ["mgmt-margin-of-safety"],
  },
  {
    slug: "special-orders",
    title: "Special orders",
    icon: "📦",
    blurb: "A one-off order for 200 coffees at a discount: yes or no?",
    claims: [
      { badge: "settled", claim: "For a one-off special order with spare capacity, accept if the price covers the extra (incremental) costs; fixed costs that don't change are irrelevant. If the order displaces regular sales, their lost contribution is an extra cost.", sources: ["osSpecialOrder", "osRelevant"] },
    ],
    interactive: "special-order",
    idea: `A [[special-order|special order]] is a one-off request at a price below the usual one. The instinct is to compare the offered price with the product's [[full-cost|full cost]], including its share of rent and salaries, and say no if it's lower. That's usually wrong.

Ask instead: **what changes if we say yes?** (Part 1's [[relevant-cost|relevant costs]].)

• **Extra revenue**: the order's price × quantity.
• **Extra costs**: the variable costs of making it, and any costs the order itself causes (extra hours, delivery).
• **Lost sales**: if the order uses capacity that regular customers would have used, their lost contribution is a cost too: an [[economics:opportunity-cost|opportunity cost]].

The rent, insurance and salaries are the same either way, so they don't count. If the extra revenue beats the extra costs and lost sales, the order adds to profit.

Then check what the numbers can't show: will regulars hear about the cheap price and want it too? Will it set a price the customer expects next time?`,
    example: {
      cafe: true,
      title: "200 flat whites for a conference",
      text: `A conference next door asks for **${CONFERENCE.qty} flat whites** across one morning at **${money(CONFERENCE.price)} each + GST**, well below the menu's ${money(FLAT_WHITE.ex)}.

The full cost says no: each flat white's ingredients and cup are ${money(CONFERENCE.varCost)}, and its share of the year's fixed costs is ${money(FIXED_PER_ITEM)} (${$0(FIXED_COSTS)} ÷ every item sold in a year), so ${money(CONFERENCE_FULL_COST)} each: "a loss of ${money(CONFERENCE_FULL_COST - CONFERENCE.price)} a cup".

What actually changes:

• Revenue: ${CONFERENCE.qty} × ${money(CONFERENCE.price)} = **${$0(CONFERENCE_RESULT.revenue)}**
• Ingredients and cups: ${CONFERENCE.qty} × ${money(CONFERENCE.varCost)} = ${$0(CONFERENCE_RESULT.variable)}
• Leo's extra ${CONFERENCE.hours} hours: ${money(CONFERENCE_EXTRA)}

Gain: **${money(CONFERENCE_RESULT.gain)}**. The rent is paid either way. But if the order landed in the 8am rush and ${CONFERENCE.displaced} regulars walked out, their ${money(FLAT_WHITE.contribution)} contribution each would be lost too, and the gain falls to ${money(CONFERENCE_IN_RUSH.gain)}. Aroha says yes, for a mid-morning delivery.`,
    },
    tryThis: [
      "Compare the full-cost answer with the relevant-cost answer. Which costs does the full cost include that don't change?",
      "Turn on **the 8am rush**. What does pushing out regulars cost?",
      "Find the lowest price per cup that still adds to profit.",
    ],
    breaks: `"Covers its extra costs" works for genuinely one-off orders. If special prices become regular, they have to cover the fixed costs too, or the whole business runs below break-even. It also assumes spare capacity; with none, the real cost is the sales you give up, which is harder to see. And a cheap price can leak: regulars who hear about it may expect the same.`,
    mistakes: [
      "Rejecting an order because its price is below full cost, when the fixed costs won't change.",
      "Forgetting the extra costs the order causes (hours, delivery, packaging).",
      "Ignoring lost regular sales when the café is busy.",
    ],
    drills: ["mgmt-special-order", "mgmt-relevant"],
  },
  {
    slug: "make-or-buy",
    title: "Make or buy",
    icon: "🍞",
    blurb: "Bake the banana bread in-house, or buy it from a bakery? It depends which costs really change.",
    claims: [
      { badge: "settled", claim: "In a make-or-buy decision, compare the purchase price with the costs that would be avoided by not making (relevant costs); allocated fixed costs that continue either way are irrelevant. Qualitative factors (quality, reliability, control) also matter.", sources: ["osMakeOrBuy"] },
    ],
    interactive: "make-or-buy",
    idea: `A [[make-or-buy|make-or-buy]] decision compares doing something yourself with paying someone else. For a café: bake or buy, clean or hire cleaners, do the books or pay a bookkeeper.

Compare the outside price with **the costs you'd stop paying** if you bought instead:

• Ingredients and materials: yes, they stop.
• Power for the oven: yes, a little.
• Labour: **only if the hours would really be cut** or used for something else that earns. If the baker is paid for those hours anyway, buying in saves nothing on labour.
• Rent, insurance, the oven's depreciation: no. They're paid either way ([[economics:sunk-cost|sunk]] or committed).

Then weigh what the numbers miss: quality ("baked here" sells), reliability (will the bakery deliver on a public holiday?), and control over recipes and allergens.`,
    example: {
      cafe: true,
      title: "Kōwhai's banana bread",
      text: `Mia bakes about ${BAKE.perWeek} slices a week (10 a day), taking about ${BAKE.hours} hours. A local bakery would supply them at ${money(2.4)} a slice before GST.

Per week, with the same 12% allowance for unsold slices both ways:

• **Buy**: ${BAKE.perWeek} × ${money(BAKE.buyPrice)} = **${money(withLabour.buy)}**
• **Make**: ingredients ${BAKE.perWeek} × ${money(BAKE.ingredients)} + oven power ${money(BAKE.power)} = **${money(noLabour.make)}**, if Mia bakes in a quiet afternoon she's paid for anyway.

So making saves **${money(noLabour.saving)}** a week, about ${$0(noLabour.saving * 52)} a year.

But if Aroha has to pay Mia ${BAKE.hours} extra hours at ${money(BAKE.hourly)} (her ${money(26)} rate plus KiwiSaver and holiday pay), making costs ${money(withLabour.make)} and buying is cheaper by ${money(-withLabour.saving)} a week. The answer turns entirely on one question: are those hours really extra?`,
    },
    tryThis: [
      "Switch Mia's baking hours between **spare time** and **paid extra**. Which answer changes?",
      "Find the bakery price at which Kōwhai should buy, even with Mia's spare time.",
    ],
    breaks: `"Spare" labour is rarely completely spare: an afternoon of baking is an afternoon not cleaning, prepping or serving. Buying in also changes the risks: a supplier can raise prices, change the recipe or go out of business. And the comparison is a snapshot. If volumes grow, the in-house cost per slice may fall (the same hours bake more), or a second oven may be needed.`,
    mistakes: [
      "Counting labour as a saving when the staff will be paid for those hours anyway.",
      "Adding a share of rent or depreciation to the cost of making. It doesn't stop if you buy.",
      "Deciding on cost alone when quality is part of what customers pay for.",
    ],
    drills: ["mgmt-make-or-buy"],
  },
  {
    slug: "keep-or-drop",
    title: "Keep or drop a product, or extend the hours",
    icon: "✂️",
    blurb: "A report says the pies lose money. Would dropping them make Kōwhai better off?",
    claims: [
      { badge: "settled", claim: "Drop a product or segment only if the fixed costs avoided exceed the contribution lost (including any lost sales of other products); allocated common fixed costs remain after dropping and are irrelevant.", sources: ["osKeepOrDrop", "osRelevant"] },
    ],
    interactive: "keep-or-drop",
    idea: `Product reports often share out all the fixed costs, so each product carries "its share" of rent and salaries. Some products then show a loss, and the obvious move is to drop them. It's often the wrong move.

The [[keep-or-drop|keep-or-drop]] test asks what really changes:

• **Lost**: the product's contribution (its price less its variable costs).
• **Lost**: sales of other things that go with it, if its buyers go elsewhere (the coffee bought with the pie).
• **Saved**: fixed costs that disappear only because the product goes: [[avoidable-cost|avoidable costs]] such as a machine's power, a supplier's delivery fee, staff hours that are really cut.
• **Not saved**: the shared fixed costs. The rent and salaries the report charged the product get charged to everything else instead.

Drop it only if the savings beat everything lost.

The same test works the other way, for **adding** something: opening later on Fridays, a new pizza night. Count the extra contribution and the extra costs it causes (staff, power), not a share of the rent.`,
    example: {
      cafe: true,
      title: "The pie warmer",
      text: `A report shares Kōwhai's fixed costs (${$0(FIXED_PER_DAY)} a day) across the menu by sales. Pies sell 14 a day and contribute ${money(PIE_CONTRIBUTION)} a day, but are charged ${money(pieAlloc)} of fixed costs: "**a loss of ${money(-(PIE_CONTRIBUTION - pieAlloc))} a day**". Drop them?

What actually changes if pies go:

• Their contribution: −${money(PIE_CONTRIBUTION)}
• About ${pc(PIES.withDrink, 0)} of pie buyers also buy a drink; if half of them go elsewhere: −${money(PIE_LINKED)}
• The pie warmer's power, saved: +${money(PIES.avoidable)}

Change in profit: **−${money(-PIE_DROP.change)} a day**, about ${$0(-PIE_DROP.change * 365)} a year. The ${money(pieAlloc)} of rent and salaries doesn't go anywhere. Kōwhai keeps the pies (and could look at Part 2's fixes for a plowhorse instead: a small price rise, or a cheaper supplier).`,
    },
    tryThis: [
      "Compare the **product report** (with shared fixed costs) with **what changes if it's dropped**. Why do they disagree?",
      "Pick another item. Does any item pass the test for dropping?",
      "Set the linked drink sales to zero. Does that change the answer for the pies?",
    ],
    breaks: `Dropping one product can free space, time or attention for something better, which the simple test misses (that's the next topic). And "avoidable" is a matter of time: over a year almost every cost becomes avoidable (a lease can end, staff hours can change), so a product that's worth keeping this month may not be worth keeping for five years. Customers also judge a café by its whole offering: a short menu can cost visits the numbers can't see.`,
    mistakes: [
      "Dropping a product because it shows a loss after shared fixed costs are charged to it.",
      "Forgetting the other sales a product brings in.",
      "Counting a cost as avoidable when it will only be moved to other products.",
    ],
    drills: ["mgmt-keep-drop", "mgmt-relevant"],
  },
  {
    slug: "bottleneck",
    title: "The bottleneck (limiting factor)",
    icon: "⏱️",
    blurb: "One espresso machine at 8am: which drinks earn the most per minute of machine time?",
    claims: [
      { badge: "settled", claim: "When a resource is constrained, rank products by contribution per unit of the scarce resource, not by contribution per unit sold.", sources: ["osConstrained"] },
    ],
    interactive: "bottleneck",
    idea: `Most of the day, Kōwhai can make whatever customers order. But in the morning rush, the queue is out the door and the espresso machine runs flat out. The machine is the [[limiting-factor|limiting factor]] (the bottleneck): every minute it spends on one drink is a minute it can't spend on another.

When something is scarce, "which product earns the most?" is the wrong question. Ask **which product earns the most per unit of the scarce thing**:

**Contribution per machine minute = contribution per drink ÷ minutes per drink**

A drink that earns a little less but takes half the machine time earns more in the rush. The ranking can be completely different from the ranking per drink.

Then use it: in the rush, the high-per-minute drinks are the ones to make easy to order. Or **widen the bottleneck**: a second grinder, pre-made chai, a batch-brew filter for the queue. Away from the bottleneck, the per-drink ranking is back in charge: when the machine is idle, a minute of it is worth nothing.`,
    example: {
      cafe: true,
      title: "Kōwhai's drinks, per machine minute",
      text: `From the recipe cards (Part 2) and timing each drink at the machine (grinding, the shot and steaming the milk):

${DRINKS.map((d) => `• **${d.name}**: ${money(d.contribution)} a drink, ${Math.round(d.minutes * 60)} seconds → **${money(d.perMinute)} a minute**`).join("\n")}

Per drink, the **${bestPerDrink.name.toLowerCase()}** earns most (${money(bestPerDrink.contribution)}). Per machine minute, the **${top.name.toLowerCase()}** earns most (${money(top.perMinute)}), and the ${last.name.toLowerCase()} least: it earns a good ${money(last.contribution)} a drink but ties the machine up for over a minute. In the rush, an hour of flat whites is worth about ${$0(fw.perMinute * 60)} of contribution; an hour of long blacks ${$0(top.perMinute * 60)}.`,
    },
    tryThis: [
      "Rank the drinks **per drink**, then **per machine minute**. Which drinks move the most?",
      "Set the machine time for a mocha lower (a faster recipe). Where does it move?",
    ],
    breaks: `Customers aren't production lines: you can't make the 8am queue order long blacks, and steering them too hard costs goodwill. The ranking only holds while the resource is really the constraint; for most of the day it isn't. And with two or more constraints at once (the machine **and** the barista **and** the milk fridge), ranking by one isn't enough; that needs linear programming, which is beyond a café.`,
    mistakes: [
      "Ranking products by contribution per item when a resource is scarce.",
      "Applying bottleneck thinking all day, when the constraint only binds in the rush.",
      "Forgetting the cheapest fix: making the bottleneck bigger.",
    ],
    drills: ["mgmt-bottleneck"],
  },
];
