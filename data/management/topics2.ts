import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { priceForTarget } from "@/lib/management/costing";
import { ALLOCATED, BACON_APP, CATERING, CATERING_QUOTE, CONTRIBUTION, COSTED, DAY, DISCOUNT_10, FLAT_WHITE, ICED, MATRIX, icedContribution, icedSold } from "./figures";
import { WASTE, TAKEAWAY_SHARE } from "./menu";
import { BOOKS } from "./kowhai";

const $0 = (n: number) => money(n, { dp: 0 });
const house = ALLOCATED.find((a) => a.product.id === "house")!;
const single = ALLOCATED.find((a) => a.product.id === "single")!;
const cost = (id: string) => COSTED.find((c) => c.item.id === id)!;
const pie = cost("pie"), eggs = cost("eggs-toast"), bacon = cost("bacon-egg");
const costPlus = priceForTarget(ICED.cost, ICED.targetFoodCost);
const rivalAvg = ICED.rivals.reduce((a, b) => a + b, 0) / ICED.rivals.length;
const VALUE_PRICE = 6;

/** Part 2 · Costing and pricing */
export const TOPICS_2: Topic[] = [
  {
    slug: "recipe-costing",
    title: "Recipe costing and food cost %",
    icon: "🧾",
    blurb: "What a flat white, a bacon and egg sandwich and a slice of banana bread really cost to make, waste included.",
    claims: [
      { badge: "settled", claim: "A product's direct materials cost is the quantity of each material used times its price, including the normal waste that can't be avoided; direct materials and direct labour traced to the product, plus a share of overhead, make up its full cost.", sources: ["osProductCosts"] },
    ],
    interactive: "recipe",
    tryThis: [
      "Pick the flat white and read its recipe card: every line is a quantity × a supplier price.",
      "Move the waste slider to zero. That's the cost on paper; the books show what's really bought.",
      "Set a target food cost of 25% and see the price it suggests for the pie.",
    ],
    idea: `A [[recipe-card|recipe card]] (or costing sheet) lists every ingredient in one item, the quantity, and what that quantity costs at the supplier's price. Add them up and you have the item's ingredient cost. It's the café version of a manufacturer's **direct materials**.

Three things make it accurate:

• **Use the price you pay now.** Prices change; a card costed last year is wrong now.
• **Use the quantity actually used.** A flat white's 20g of beans, not "a scoop". That's why cafés weigh doses and use set portion sizes: a recipe card only works if the recipe is followed.
• **Allow for waste.** Milk left in the jug, a shot poured and thrown out while dialling in the grinder, a sandwich that didn't sell. A [[waste-allowance|waste allowance]] adds it in.

The headline number is [[food-cost-percentage|food cost %]]:

**food cost % = ingredient cost ÷ selling price (without GST).**

NZ menu prices include 15% GST, which Kōwhai passes on to IRD, so divide the menu price by 1.15 first.

Food cost % is easy to compare across items and months, and many cafés set a target for it. But a low percentage doesn't mean an item makes the most money: that's [[contribution|contribution]] in dollars (the menu engineering topic).`,
    example: {
      cafe: true,
      title: "A flat white's recipe card",
      text: `Kōwhai's flat white sells for $5.75, so ${money(FLAT_WHITE.ex)} without GST.

• 20g of house blend beans at $38 a kilo (the Southern Roasters invoice): **$0.76**
• 180ml of milk at $1.25 a litre (Valley Dairy, $2.50 for 2 litres): **$0.23**
• Waste: ${pct(WASTE.coffee, 0)} more beans and ${pct(WASTE.dairy, 0)} more milk than the recipe, for dialling in and what's left in the jug
• A cup and lid (24c) for the ${pct(TAKEAWAY_SHARE, 0)} of flat whites taken away: about **13c** on average

Total: **${money(FLAT_WHITE.cost)}**, a food cost of **${pct(FLAT_WHITE.foodCostPct)}**, leaving **${money(FLAT_WHITE.contribution)}** of contribution per cup.

Across Kōwhai's whole menu on an average day (${DAY.items} items, ${$0(DAY.sales)} of sales), the costed recipes come to ${pct(DAY.cost / DAY.sales)} of sales. The year 1 books show cost of sales at ${pct(BOOKS.costOfSales / BOOKS.cafeSales)} of café sales: the recipe cards, with their waste allowances, explain almost all of it.`,
    },
    breaks: `A recipe card is a **standard**, not a fact: it says what an item should cost if the recipe is followed and waste stays normal. The gap between the cards and what's actually bought (Part 4's usage variance, Part 5's stocktake) is where the money goes: free coffees for friends, heavy-handed milk pouring, food thrown out. The cards also leave out labour: a sandwich takes minutes to make, a long black seconds. Food cost % treats them the same.`,
    mistakes: [
      "Working out food cost % on the GST-inclusive menu price. It understates the real percentage.",
      "Costing a recipe without waste, then wondering why the books show a higher cost of sales.",
      "Judging items by food cost % alone. A 54% pie can still be worth selling; it's the dollars of contribution that pay the rent.",
    ],
    drills: ["mgmt-food-cost"],
  },
  {
    slug: "overheads-and-abc",
    title: "Overheads: one rate, or activity-based costing",
    icon: "🏭",
    blurb: "Kōwhai's coffee roaster spreads its overheads two ways, and one of its products turns out to lose money.",
    claims: [
      { badge: "settled", claim: "Traditional costing spreads overhead with one rate based on volume (such as machine hours or kilos); activity-based costing (ABC) groups overhead into activities and assigns each with its own cost driver, so products that use more of an activity (more batches, more set-ups) carry more of its cost.", sources: ["osTraditional", "osAbc", "osAbcCompare"] },
    ],
    interactive: "abc",
    tryThis: [
      "Compare the single origin's cost per kilo under one rate and under ABC. Which activity makes the difference?",
      "Read each activity's driver: why should batches, not kilos, decide who pays for cleaning the roaster?",
    ],
    idea: `Some costs can't be traced to one product: they're [[overhead|overheads]]. To work out a product's full cost, they have to be shared out, or **allocated**.

**The traditional way: one rate.** Add up the overheads, divide by a measure of volume (kilos, machine hours, labour hours), and charge each product that [[overhead-rate|overhead rate]] for every unit. It's simple, and fine when products are alike.

**When it goes wrong.** Products that are small, fiddly or custom use far more of some overheads than their volume suggests: more set-ups, more orders, more checking. One rate spreads those costs over everything by volume, so the big, simple product **subsidises** the small, complicated one.

[[activity-based-costing|Activity-based costing (ABC)]] fixes this in three steps:

• Group the overheads by **activity**: running the machine, setting up batches, buying ingredients.
• For each activity, choose a [[cost-driver|cost driver]]: the thing that makes its cost rise (kilos roasted, number of batches, number of lots bought).
• Charge each product for the drivers it uses: so many batches at so much a batch.

Kōwhai itself barely needs ABC: its overheads are mostly rent and staff, and its products are made the same way. That's why this topic uses Kōwhai's coffee supplier.`,
    example: {
      title: "Southern Roasters: house blend vs single origin",
      text: `Southern Roasters sells Kōwhai its house blend at $38 a kilo and single origin at $48. (The prices are from Kōwhai's invoices; the roaster's costs and volumes are assumed for teaching.) Each year it roasts ${house.product.kg.toLocaleString("en-NZ")}kg of house blend in big 50kg batches, and ${single.product.kg.toLocaleString("en-NZ")}kg of single origin in small 20kg batches from 18 different lots. Its overheads are $360,000 a year.

**One rate per kilo:** $360,000 ÷ 44,000kg = **${money(house.traditional.overheadPerKg)} a kilo** for both. Single origin looks the more profitable: ${money(single.traditional.profitPerKg)} a kilo against ${money(house.traditional.profitPerKg)}.

**ABC:** running the roaster is charged by kilo, but set-ups and cleaning are charged per batch ($120 each), and sourcing and cupping per lot ($4,000 each). Single origin uses a fifth of the batches and nine-tenths of the lots for a tenth of the kilos. Its overhead becomes **${money(single.abc.overheadPerKg)} a kilo**, and it **loses ${money(-single.abc.profitPerKg)} a kilo**. The house blend's overhead falls to ${money(house.abc.overheadPerKg)}.

Single origin isn't necessarily a mistake: it may bring in cafés that then buy the house blend. But now the roaster knows what it costs, and could raise its price, roast bigger batches, or buy fewer lots.`,
    },
    breaks: `ABC is only as good as its drivers, and choosing them is a judgement. It costs time to collect the data and keep it current: Kaplan and Anderson, who helped develop ABC, wrote that many firms found it too costly to maintain and proposed a simpler version, time-driven ABC (2004). And ABC still allocates costs that won't change with the decision: dropping single origin saves the batch and lot costs only if the roaster actually cuts those activities (staff, a buyer's time), not just its share on paper.`,
    mistakes: [
      "Thinking ABC makes overhead disappear. It shares the same total out differently.",
      "Dropping a product because ABC shows a loss, without checking which of its costs would really go.",
      "Using ABC where products are all alike. One rate gives nearly the same answer for much less work.",
    ],
    drills: ["mgmt-abc"],
  },
  {
    slug: "job-and-process-costing",
    title: "Job and process costing",
    icon: "📋",
    blurb: "Quoting Kōwhai's catering (each job different) against a roaster's cost per kilo (every kilo the same).",
    claims: [
      { badge: "settled", claim: "Job costing gathers costs for each distinct job or order (common in services and custom work); process costing averages costs over many identical units moving through a process.", sources: ["osJobVsProcess", "osJobCost", "osJobService", "osProcess"] },
    ],
    interactive: "job-quote",
    tryThis: [
      "Rebuild the Tūī Consulting breakfast as a quote. Does Aroha's $1,000 cover the costs?",
      "Add two hours of preparation and see the price the same markup gives.",
    ],
    idea: `How you cost depends on what you make.

[[job-costing|Job costing]]: each order is different, so each gets its own cost sheet. A catering job, a wedding cake, a builder's renovation, an accountant's tax return. The sheet gathers:

• the **direct materials** for that job (the food);
• the **direct labour** (the hours, at what each hour really costs, including KiwiSaver and holiday pay);
• any other **direct costs** (delivery, hired equipment);
• a share of **overhead**, usually so much per labour hour.

Add a [[markup|markup]] for profit and you have a quote.

[[process-costing|Process costing]]: every unit is the same and flows through the same steps. A roaster's coffee, a brewery's beer, a bakery's bread rolls. Instead of a sheet per order, add up a period's costs for the process and divide by the units made: **cost per unit = total process cost ÷ units**. When some units are half-finished at the end of the month, they're counted as part-units ("equivalent units").

Kōwhai's counter sales are closer to process costing (every flat white the same); its catering is job costing.`,
    example: {
      cafe: true,
      title: "Rebuilding the Tūī Consulting quote",
      text: `Aroha charged Tūī Consulting $1,000 + GST for a breakfast for 40: platters, coffee and delivery. Was it enough? Rebuilt as a job cost sheet (the hours and food are estimates):

• Food and coffee: **${$0(CATERING.food)}**
• Labour: ${CATERING.hours} hours at ${money(CATERING.hourly)} (Leo's $24.50 plus employer KiwiSaver and 8% holiday pay) = **${money(CATERING_QUOTE.labour)}**
• Petrol for the delivery: **${$0(CATERING.delivery)}**
• Overhead at $${CATERING.overheadPerHour} per labour hour (the kitchen, power, equipment): **${$0(CATERING_QUOTE.overhead)}**

Cost: **${money(CATERING_QUOTE.cost)}**. With a ${pct(CATERING.markup, 0)} markup on cost: **${money(CATERING_QUOTE.price)}**. Aroha's $1,000 was about right, and earned ${$0(CATERING.invoiced - CATERING_QUOTE.cost)} above the job's full cost.`,
    },
    breaks: `A quote is only as good as its estimates: a job that takes eight hours instead of six eats the margin, which is why businesses compare each job's actual cost with its quote afterwards. The overhead rate is an average: for a one-off job squeezed into a quiet afternoon, the real extra overhead may be close to nothing (the relevant-costs topic), so a lower price could still be worth taking. And a markup on cost ignores what the customer would pay: the next topic.`,
    mistakes: [
      "Costing labour at the hourly wage alone. KiwiSaver, holiday pay and ACC levies make an hour cost more.",
      "Confusing markup (profit ÷ cost) with margin (profit ÷ price). A 70% markup is a 41% margin.",
      "Using process costing for custom work: the average hides which jobs lose money.",
    ],
    drills: ["mgmt-job-quote", "mgmt-markup-margin"],
  },
  {
    slug: "pricing-methods",
    title: "Pricing: cost-plus, competitors, or value",
    icon: "🏷️",
    blurb: "Three ways to price a new iced latte, and what each one misses.",
    claims: [
      { badge: "settled", claim: "Prices can be set from cost (cost plus a markup), from competitors' prices, or from the value customers place on the product; cost sets a floor and customer value a ceiling, and the textbooks favour starting from value.", sources: ["kotlerPricing"] },
      { badge: "mostly", claim: "Prices ending in 9 (or 99) can raise sales: in field experiments, a $9 ending increased demand, most for new items and least when the item was already marked as on sale.", sources: ["andersonSimester"] },
    ],
    interactive: "pricing",
    tryThis: [
      "Compare the three prices for the iced latte. Which earns the most contribution a day?",
      "Move the price slider and watch cups sold and contribution: where does contribution peak?",
    ],
    idea: `There are three starting points for a price.

[[cost-plus-pricing|Cost-plus]]: cost the item (the recipe card), then add a markup, or divide by a target food cost %. It's simple and makes sure every sale covers its ingredients. But it ignores the customer: the "right" price on paper may be more than people will pay, or much less.

[[competitor-based-pricing|Competitor-based]]: look at what cafés nearby charge and price near them. It's quick and safe in a street of similar cafés (Economics calls this [[economics:monopolistic-competition|monopolistic competition]]). But your costs and your customers aren't theirs, and if everyone copies everyone, no one knows what customers would really pay.

[[value-based-pricing|Value-based]]: start from what the item is worth to the customer, then check it covers the cost. This is what the textbooks recommend, and it's what [[economics:price-elasticity|elasticity]] is about: a price rise loses some customers, and the best price balances the extra margin against the lost sales.

In practice, cafés use all three: **cost is the floor** (never sell below what the ingredients cost you), **value is the ceiling**, and **competitors show where in between** customers will compare you.

**Price endings.** Prices like $5.90 instead of $6 are common. The evidence that they work is real but limited (the badge).`,
    example: {
      cafe: true,
      title: "Pricing a new iced latte",
      text: `Aroha costs an iced latte at **${money(ICED.cost)}** (beans, milk, ice, a cold cup and straw: assumed figures).

• **Cost-plus**, at a ${pct(ICED.targetFoodCost, 0)} food cost: ${money(ICED.cost)} ÷ ${ICED.targetFoodCost} = ${money(ICED.cost / ICED.targetFoodCost)} before GST, **${money(costPlus)}** on the menu.
• **Competitors**: three cafés nearby charge ${ICED.rivals.map((r) => money(r)).join(", ")}; the middle is **${money(rivalAvg)}**.
• **Value**: asking regulars suggests about ${ICED.demand.at5} a day would buy at $5, falling to none at $${ICED.demand.zeroAt}. Contribution a day peaks at about **${money(VALUE_PRICE)}**: ${Math.round(icedSold(VALUE_PRICE))} cups and ${$0(icedContribution(VALUE_PRICE))} a day, against ${$0(icedContribution(costPlus))} at the cost-plus price.

Here cost-plus would have overpriced it, because Kōwhai's regulars care more about price than it assumed. The cost still matters: it sets the floor, and it's why ${money(VALUE_PRICE)} works at all.`,
    },
    breaks: `Value-based pricing needs to know how customers respond to price, and that's hard: a survey of regulars isn't how people behave at the counter, and a trial changes the price for everyone. Prices also send signals (cheap can look low quality) and are hard to raise once set. For a small café the practical version is to test: change one price for a month and watch the sales.`,
    mistakes: [
      "Setting every price by the same food cost % target. Customers don't care what an item costs you.",
      "Copying competitors' prices when your costs, location or quality are different.",
      "Pricing below ingredient cost to win customers, then never raising it.",
    ],
    drills: ["mgmt-price-target", "mgmt-markup-margin"],
  },
  {
    slug: "menu-engineering",
    title: "Menu engineering: stars, plowhorses, puzzles and dogs",
    icon: "⭐",
    blurb: "Kōwhai's menu sorted by popularity and contribution: what to keep, reprice, promote or drop.",
    claims: [
      { badge: "settled", claim: "What an item adds to profit is its contribution (price less variable cost) times the number sold, not its cost as a percentage of price; a lower-percentage item can earn less in total than a higher-percentage one.", sources: ["osContribution"] },
      { badge: "mostly", claim: "Many claims about menu design are weakly supported: an eye-tracking study found no evidence for the long-taught \"sweet spot\" where diners look first; they read the menu in order, like a book.", sources: ["yangMenus"] },
    ],
    interactive: "menu-matrix",
    tryThis: [
      "Find Kōwhai's stars, plowhorses, puzzles and dogs on the grid.",
      "Click the pie: popular, but low contribution. What would raising its price do to the grid?",
      "Notice where the coffees sit. Why might Aroha leave them alone anyway?",
    ],
    idea: `[[menu-engineering|Menu engineering]] (from Kasavana and Smith, 1982) sorts every item on two questions:

• **Is it popular?** The usual test: it sells at least 70% of an equal share. With 13 items, an equal share is 1/13 of sales, so the line is 70% of that.
• **Does it earn a high contribution?** Its contribution (price without GST, less its recipe cost) is at least the menu's average contribution per item sold.

That gives four groups, in the [[menu-matrix|menu matrix]]:

• **Stars**: popular, high contribution. Keep them prominent; don't change them.
• **Plowhorses**: popular, low contribution. Customers love them; try a small price rise, a cheaper recipe or a smaller portion.
• **Puzzles**: high contribution, not popular. Promote them, rename them, move them up the menu, or ask why they don't sell.
• **Dogs**: neither. Drop or replace them, unless they serve another purpose.

The key idea is that **dollars of contribution, not food cost %, pay the rent**. A pie at a 54% food cost earns ${money(pie.contribution)} each; eggs on toast at ${pct(eggs.foodCostPct, 0)} earns ${money(eggs.contribution)}.`,
    example: {
      cafe: true,
      title: "Kōwhai's menu matrix",
      text: `On an average day Kōwhai sells ${MATRIX.total} items. An item is popular if it sells at least ${MATRIX.popularAt.toFixed(1)} a day, and high-contribution if it earns at least ${money(MATRIX.avgContribution)} (the average per item sold).

• **Star**: the bacon and egg sandwich, ${bacon.item.sold} a day at ${money(bacon.contribution)} each.
• **Plowhorses**: the flat white, latte, cappuccino and long black, and the pie.
• **Puzzles**: eggs on toast and the chicken wrap: high contribution, but few sold.
• **Dogs**: mocha, hot chocolate, chai, banana bread and the cheese scone.

The grid says reprice the pie and promote the eggs. It also calls the coffees plowhorses, which is the matrix's blind spot: coffee is why most people come in, and a customer who comes for a flat white often buys the sandwich too.`,
    },
    breaks: `The matrix looks at each item alone, but menus work as a whole: coffee brings people in and food lifts the bill; a dog on the menu might be the only option for a vegan customer who brings four friends. Its lines are arbitrary (why 70%?), and with few items every average moves when one item changes. It also uses ingredient cost only, ignoring that a sandwich takes far more staff time than a long black. And many menu-design claims sold alongside it, like where the eye lands first, have little evidence (the 🟡 badge).`,
    mistakes: [
      "Dropping a dog that brings in customers who buy other things.",
      "Judging items by food cost % instead of contribution in dollars.",
      "Believing menu-layout tricks work as reliably as consultants claim.",
    ],
    drills: ["mgmt-menu-class"],
  },
  {
    slug: "discounts",
    title: "Discounts and promotions",
    icon: "🎟️",
    blurb: "How many extra sales a discount needs just to break even, from the contribution margin.",
    claims: [
      { badge: "settled", claim: "A price cut reduces contribution per unit by the full amount of the cut, so to keep total contribution unchanged, volume must rise by the cut divided by the new contribution per unit.", sources: ["osContribution", "osSensitivity"] },
      { badge: "mostly", claim: "Price promotions lift sales while they run, but the lasting effect is usually small: in grocery scanner data, permanent effects were virtually absent and sales returned to where they had been.", sources: ["pauwelsPromotions"] },
    ],
    interactive: "discount",
    tryThis: [
      "At Kōwhai's contribution margin, how many more sales does a 10% discount need? A 20% one?",
      "Lower the margin to 40% (like a pie). What happens to the extra sales needed for the same discount?",
    ],
    idea: `A discount feels like a small thing ("only 10% off"), but it comes straight out of contribution.

Take an item with a [[contribution-margin-ratio|contribution margin]] of 70%: of each $10 of price, $7 is contribution. Cut the price 10% and the costs don't change, so contribution falls from $7 to **$6**: one-seventh of it, gone. To earn the same total, Kōwhai must sell 7/6 as many, **${pct(1 / 6, 1)} more**.

The formula:

**extra sales needed = discount ÷ (contribution margin − discount)**

(as shares of the original price). The lower the margin, the worse it gets: at a 40% margin, a 10% discount needs a third more sales, and a 40% discount can never pay.

**Does the volume come?** Promotions do lift sales while they run. But some of those sales come from customers who would have bought anyway at full price, some are bought early (and not later), and the lift usually fades when the price goes back up (the 🟡 badge). A discount pays only if it brings **new** sales, and enough of them.`,
    example: {
      cafe: true,
      title: "A 10% happy hour on Kōwhai's whole menu",
      text: `Kōwhai's contribution margin across the year was ${pct(CONTRIBUTION.ratio)} (Part 1). A 10% discount needs sales to rise by 0.10 ÷ (${CONTRIBUTION.ratio.toFixed(3)} − 0.10) = **${pct(DISCOUNT_10)}** just to stand still.

If a quiet 2–4pm brings in ${$0(150)} of sales a day, the discount costs ${$0(15)} of contribution a day on what would have sold anyway. It needs about ${$0(150 * DISCOUNT_10)} of **extra** sales in those hours to cover that, before it makes a cent. If most happy-hour customers are regulars who'd have come anyway, it loses money.`,
    },
    breaks: `The formula assumes costs per item don't change and that the discount affects nothing else. In practice, a discount can bring in customers who also buy at full price (a coffee discount that sells sandwiches), or train regulars to wait for the deal. It also ignores capacity: if the café is already full, extra volume can't come. The formula tells you the hurdle; only a trial tells you if you'll clear it.`,
    mistakes: [
      "Thinking a 10% discount needs 10% more sales. With a 70% margin it needs nearly 17% more.",
      "Counting all sales during a promotion as extra. Many would have happened anyway.",
      "Discounting low-margin items: at a 40% margin, a 40% discount can never pay.",
    ],
    drills: ["mgmt-discount"],
  },
  {
    slug: "commissions",
    title: "Delivery apps and other commissions",
    icon: "🛵",
    blurb: "A 30% commission against Kōwhai's margin: what's left on a bacon and egg sandwich delivered.",
    claims: [
      { badge: "settled", claim: "A commission charged as a share of the selling price is a variable cost: it reduces the contribution of every sale it applies to, so it should be compared with the item's contribution, not its price.", sources: ["osContribution"] },
    ],
    interactive: "commission",
    tryThis: [
      "Set the commission to 30% and compare the sandwich's contribution at the counter and through the app.",
      "Try a flat white through the app. Is it still worth selling?",
      "Raise the app price by $2 (many cafés charge more on apps). How much does that recover?",
    ],
    idea: `Delivery apps, booking sites and card schemes take a **commission**: a share of each sale. Because it rises with sales, it's a [[economics:variable-cost|variable cost]], and it comes out of [[contribution|contribution]].

That's why a commission that sounds modest can take most of an item's profit. A 30% commission is usually charged on the menu price, which includes GST, so it takes about 34.5% of the price Kōwhai keeps. On an item with a 70% contribution margin that leaves about 35%; on a 46% item (like Kōwhai's pie), about 12%, before the extra packaging.

How to judge a commission:

• Compare it with the item's **contribution**, not its price.
• Add the extra variable costs the channel brings (packaging, a second bag, napkins).
• Ask whether the orders are **new**. An app order from someone who would have walked in costs Kōwhai the commission for nothing; one from a new customer across town is extra contribution, even at a lower margin.
• Watch capacity: app orders made at the 8am rush can slow the counter queue (Part 5).

Many cafés charge more on the app than at the counter, or offer only their higher-margin items there. Economics' [[economics:platform|platforms]] topic explains why the apps can charge what they do.`,
    example: {
      cafe: true,
      title: "A bacon and egg sandwich, delivered",
      text: `At the counter, Kōwhai's bacon and egg sandwich sells for $15 (${money(BACON_APP.ex)} without GST) and costs about ${money(BACON_APP.ex - BACON_APP.counter)} to make: **${money(BACON_APP.counter)}** of contribution.

Through an app taking 30% of the menu price (an assumed rate; the app adds GST to its fee, which Kōwhai claims back):

• Price without GST: ${money(BACON_APP.ex)}
• Commission, 30% of $15: −${money(BACON_APP.fee)}
• Ingredients: −${money(BACON_APP.ex - BACON_APP.counter)}
• Box for delivery: −$0.35

Left: **${money(BACON_APP.left)}**, less than half the counter's contribution. Worth it if the orders are new; a loss of ${money(BACON_APP.counter - BACON_APP.left)} on each one that would otherwise have been a walk-in.`,
    },
    breaks: `The comparison treats each order alone. App orders can fill quiet hours (spare capacity, so the extra staff cost is nil) or they can crowd busy ones. Some customers find a café on the app and later walk in. And app commissions vary a lot by provider and plan, and are often negotiable: check the actual contract, not a typical figure.`,
    mistakes: [
      "Comparing the commission with the price (30% of $15) rather than with what the sale earns.",
      "Forgetting the extra packaging and the GST on the app's fee (claimable, but it has to be claimed).",
      "Counting every app order as a new sale.",
    ],
    drills: ["mgmt-app-order"],
  },
];

