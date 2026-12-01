import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import {
  AVG_ORDER, BEANS_A_YEAR, BEANS_YEAR, BEAN_WEEK, CUPS, CUPS_A_YEAR, CUP_EOQ, CUP_REORDER, EARLY_PAY, EARLY_PAY_RATE, LOAN_RATE, MILK_A_DAY, MINUTES_PER_ORDER,
  PEAK, PEAK_AVG_ONE, PEAK_ONE, PEAK_TWO, SALES_PER_PERSON_HOUR, STAFF_HOUR, bookHoursAWeek, milkRun, monthProfile, rosterHours, ruleHoursAWeek, staffNeeded,
} from "./operations";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const jul = monthProfile("2026-07"), dec = monthProfile("2026-12");
const decWd = dec.slots("weekday"), decWe = dec.slots("weekend");
const decRoster = decWd.map((s) => staffNeeded(s.perHour));
const decHours = rosterHours(decRoster);
const decCost = decHours * STAFF_HOUR;
const julRule = ruleHoursAWeek("2026-07"), julBooks = bookHoursAWeek("2026-07").total;
const decRule = ruleHoursAWeek("2026-12"), decBooks = bookHoursAWeek("2026-12").total;
const m100 = milkRun(100), m90 = milkRun(90), m120 = milkRun(120);
const weekUsed = BEAN_WEEK.opening + BEAN_WEEK.delivered - BEAN_WEEK.closing;
const weekTheory = (BEAN_WEEK.drinks * BEAN_WEEK.gramsPerDrink) / 1000;

/** Part 5 · Operations: rosters, queues and stock */
export const TOPICS_5: Topic[] = [
  {
    slug: "forecasting-demand",
    title: "Forecasting demand by hour and day",
    icon: "🔮",
    blurb: "When Kōwhai's customers come: by hour, weekday against weekend, and summer against winter.",
    claims: [
      { badge: "settled", claim: "Demand forecasts for operations combine a level, a trend and seasonal patterns (by time of day, day of week and time of year); simple methods such as moving averages and same-period-last-year often work well for short horizons.", sources: ["slackOps"] },
    ],
    interactive: "demand",
    idea: `Every operations decision in this Part (how many staff, how much milk, how long the queue) starts with one question: **how busy will we be, and when?** That's a [[demand-forecast|demand forecast]].

A café's demand has layers:

• **The level**: an average day's sales.
• **The trend**: growing or shrinking over months.
• **Patterns that repeat** ([[seasonality|seasonality]]): by hour (the 8am rush, lunch), by day (weekends), and by time of year (summer, Christmas, school holidays).

You don't need fancy maths for a café. Two simple forecasts go a long way:

• **Same period last year, adjusted**: last December's Tuesdays plus the growth since.
• A [[moving-average|moving average]]: the average of the last few weeks, which follows the level as it shifts.

Then layer the patterns on top: split the day into hours using the shape of a typical day. The forecast won't be exact. Its job is to be close enough to roster and order from, and to get better as you compare it with what happened.`,
    example: {
      cafe: true,
      title: "Kōwhai's busiest and quietest days",
      text: `From the books: July was the quietest month (**${$0(jul.sales)}**) and December the busiest (**${$0(dec.sales)}**).

Spread across each month's days (weekend days sell about 1.3 times an average day, weekdays 0.88 times), a July weekday brings in about **${$0(jul.day.weekday)}**, and a December Saturday about **${$0(dec.day.weekend)}**: more than twice as much.

Within a day, the shape matters as much. On a December weekday the 8–9am hour brings in about ${$0(decWd[2].perHour)} and 3–4pm about ${$0(decWd[9].perHour)}. On a December weekend the brunch hours (9–11am) bring in about ${$0(decWe[3].perHour)} an hour. That's what the roster has to follow.

(The monthly sales are Kōwhai's; the shape of the day and the weekend weighting are assumed, set so every month adds up to the books.)`,
    },
    tryThis: [
      "Compare a July weekday with a December weekend day. Where does the extra demand land in the day?",
      "Pick a month and switch between weekday and weekend. Which hours change most?",
    ],
    breaks: `A forecast built from the past assumes the future looks like it. A new café across the road, a wet summer, roadworks outside or a change in nearby offices' hours can shift demand faster than any average can follow. Small samples are noisy, too: one rainy Tuesday tells you little. Use the forecast, then check it every week against what happened, and adjust.`,
    mistakes: [
      "Forecasting the day but rostering for the hour. The total can be right while the 8am rush is understaffed.",
      "Treating last year as the forecast without adjusting for growth or one-off events.",
    ],
    drills: ["mgmt-forecast"],
  },
  {
    slug: "rosters",
    title: "Rosters and labour cost",
    icon: "📅",
    blurb: "Staff each hour against forecast demand, with the wage cost % and sales per labour hour, inside NZ's rules.",
    claims: [
      { badge: "settled", claim: "Labour scheduling matches staff to forecast demand by period; common controls are labour cost as a % of sales and sales per labour hour.", sources: ["slackOps"] },
      { badge: "settled", claim: "In New Zealand, an employee working more than 4 and up to 6 hours is entitled to a 10-minute paid rest break and a 30-minute meal break; more than 6 and up to 8 hours, to two paid rest breaks and a meal break. Working a public holiday is paid at least time and a half, with an alternative holiday if it would otherwise be a working day.", sources: ["eraBreaks", "holidaysAct"] },
    ],
    interactive: "roster",
    idea: `Staff are a café's biggest cost after ingredients, and the one managers can change week by week. A [[roster|roster]] decides who works which hours. A good one puts people where the demand is: enough at 8am that the queue moves, few enough at 3pm that wages aren't wasted.

The usual way to build one:

• Forecast sales for each hour (the last topic).
• Turn sales into staff with a rule of thumb: **one person for each $X of sales an hour**, never fewer than the minimum to open safely.
• Fit people's shifts to that shape, inside the law and their availability.

Two numbers check the result:

• [[wage-percentage|Wage cost %]]: labour cost ÷ sales. Cafés often aim for roughly 25–35% (depending on whether the owners' pay is counted).
• [[sales-per-labour-hour|Sales per labour hour]]: sales ÷ hours rostered. It shows [[economics:productivity|productivity]] hour by hour.

**The rules a roster must respect** (stated briefly; the planned Business law course covers them properly):

• **Breaks**: 2–4 hours of work gets one 10-minute paid rest break; more than 4 and up to 6 hours, a paid rest break and a 30-minute meal break; more than 6 and up to 8 hours, two paid rest breaks and a meal break.
• **Public holidays**: working one that would otherwise be a working day earns at least time and a half **and** an alternative day off later ([[accounting:public-holidays|public holidays]]).
• Never below the [[accounting:minimum-wage|minimum wage]].`,
    example: {
      cafe: true,
      title: "A December weekday, and the year's rosters",
      text: `Kōwhai's rule (assumed): one person for each **${$0(SALES_PER_PERSON_HOUR)}** of sales an hour. On a December weekday that gives ${decRoster.join(", ")} people across the day's ${decRoster.length} slots: **${decHours} person-hours**. At ${money(STAFF_HOUR)} an hour (Leo's rate plus KiwiSaver and holiday pay), that's ${$0(decCost)} against ${$0(dec.day.weekday)} of sales: **${pc(decCost / dec.day.weekday)}** wage cost, ${$0(dec.day.weekday / decHours)} of sales per labour hour.

Across a week, the rule asks for about **${decRule}** person-hours in December, and the books show ${decBooks} worked (Mia's 40, Leo's ${bookHoursAWeek("2026-12").leo}, Aroha's and Ben's 59). Close. In July the rule asks for only **${julRule}**, but ${julBooks} were worked: Mia's 40 hours are fixed whatever the season, and Aroha and Ben work the same hours too. Those extra ${julBooks - julRule} winter hours a week are the price of a permanent barista, and they cover opening, closing and prep, which the rule doesn't count.`,
    },
    tryThis: [
      "Pick December and a weekday. Add a person at 8am, then take one away at 3pm. Watch the wage cost % and sales per labour hour.",
      "Switch to a July weekday. How many hours does the rule's roster need, against December?",
      "Find the hours where one person is under the most pressure (the highest sales per person).",
    ],
    breaks: `"One person per $X" ignores what customers are ordering (a queue of flat whites is faster than a queue of eggs on toast) and the work that isn't selling: opening, cleaning, prep, deliveries. It also treats people as interchangeable, and they aren't: a trainee isn't Mia. Cutting rostered hours to hit a wage % can lengthen the queue and lose more sales than it saves (the queues topic), and constantly changing shifts has its own costs (next topic).`,
    mistakes: [
      "Rostering for the day's average instead of the hour's peak.",
      "Comparing wage % with another café's without checking whether the owners' pay is counted.",
      "Forgetting rest and meal breaks when filling the rush: a 6-hour shift needs a meal break somewhere.",
    ],
    drills: ["mgmt-roster", "mgmt-breaks"],
  },
  {
    slug: "stable-schedules",
    title: "Stable schedules",
    icon: "🧱",
    blurb: "Changing shifts at short notice saves wages on paper. A retail experiment tested what stable shifts do to sales.",
    claims: [
      { badge: "mostly", claim: "In a randomised experiment in retail stores, giving staff more stable and predictable schedules raised sales and labour productivity rather than costing money; it's one large study in one company, so the size of the effect elsewhere is uncertain.", sources: ["gapScheduling"] },
    ],
    idea: `Rostering to the hour (the last topic) can tip into **just-in-time scheduling**: shifts posted a few days ahead, cut at short notice when it's quiet, extended when it's busy. On paper that's efficient: wages follow sales exactly. The alternative is [[stable-scheduling|stable scheduling]]: rosters posted well ahead, similar shifts each week, and fewer last-minute changes.

The hidden costs:

• Staff who can't plan childcare, study or a second job leave, and replacing them is expensive (Part 7).
• Experienced staff are faster and make fewer mistakes; constant churn means more trainees on the floor.
• Uncertain hours mean uncertain pay, which people notice.

The best evidence is a **randomised experiment at Gap stores** in the US. Some stores were given more stable schedules: shifts posted further ahead, more consistent from week to week, staff able to swap shifts, and a core of staff given more hours. The result, against similar stores that carried on as before: **median sales rose 7% and labour productivity 5%**. Stability more than paid for itself.

One study in one retailer isn't proof that it will work everywhere. But it's a randomised test, which is rare in management, and it points the opposite way from the "cut hours the moment it's quiet" instinct.`,
    example: {
      cafe: true,
      title: "Leo's shifts",
      text: `Leo is a university student. His hours in year 1 swung from 24 a fortnight in winter to 44 in summer, which suits him: fewer hours in term time, more in the holidays.

What stable scheduling would ask of Aroha: post the roster two weeks ahead, keep Leo's shifts on the same days each week, and avoid sending him home early on a quiet morning. In return: a kitchen hand who knows the routine, stays through his degree, and can be trusted with the weekend. For a café of four people, losing one good staff member costs more than a few quiet hours of wages.`,
    },
    breaks: `The Gap study is one retailer, in the US, with large stores and many part-time staff; a four-person café is different (the owners absorb much of the flexibility themselves). The effects came from a package of changes, so it can't say which one mattered. And stable schedules need a reasonable forecast: if demand really is unpredictable, someone still carries the risk.`,
    mistakes: [
      "Counting only the wages saved by cutting a shift, not the cost of staff leaving.",
      "Treating one study as proof that stable schedules always pay. It's good evidence, not a law.",
    ],
    drills: ["mgmt-roster"],
  },
  {
    slug: "queues",
    title: "Capacity and queues",
    icon: "🚶",
    blurb: "Why the queue explodes as the espresso machine gets busy, and Little's law.",
    claims: [
      { badge: "settled", claim: "When arrivals and service times vary, waiting time rises steeply as utilisation approaches 100%; average number in the system = arrival rate × average time in the system (Little's law).", sources: ["slackOps"] },
    ],
    interactive: "queue",
    idea: `Here's the surprising part about queues: **a barista who is busy 95% of the time doesn't make a queue 95% as long as one who is 100% busy. They make a queue many times longer than one who is 50% busy.**

[[utilisation|Utilisation]] is the share of time the server is busy: arrivals an hour ÷ what one person can serve an hour. Customers don't arrive evenly, and orders don't take the same time, so even below 100% the queue builds whenever a few people arrive together. As utilisation rises, the gaps that would clear the queue disappear, and the wait grows faster and faster. With random arrivals and one server, the average wait is roughly:

**Wait = service time × utilisation ÷ (1 − utilisation)**

At 50% busy the wait is one service time; at 90%, nine; at 95%, nineteen.

[[littles-law|Little's law]] links the numbers: **people in the café = arrivals per hour × time each spends there**. If 40 people an hour each spend 15 minutes, there are 10 in the café on average. Shorten the time, and the crowd shrinks.

The lessons for a café: don't plan to run the machine at 100%; add capacity for the bursts, not the hourly average; and make service faster or steadier (pre-ground orders, a second person on the register).`,
    example: {
      cafe: true,
      title: "Kōwhai's 8am in December",
      text: `On a December weekday, 8–9am averages about **${PEAK.perHour} orders** (${$0(decWd[2].perHour)} of sales at about ${money(AVG_ORDER)} an order). A barista takes about ${MINUTES_PER_ORDER} minutes an order, so can serve ${60 / MINUTES_PER_ORDER} an hour. Over the hour, one barista is ${pc(PEAK_AVG_ONE.utilisation, 0)} busy, and the average wait is about **${PEAK_AVG_ONE.waitMinutes.toFixed(1)} minutes**. Fine.

But orders bunch. For about 15 minutes around 8am they arrive at twice the hour's rate: ${PEAK.perHour * PEAK.burst} an hour. One barista is then ${pc(PEAK_ONE.utilisation, 0)} busy, and if that rate lasted, the average wait would be **${PEAK_ONE.waitMinutes.toFixed(0)} minutes** (in practice people walk out first). A second person through the burst brings it to **${PEAK_TWO.waitMinutes.toFixed(1)} minutes**.

That's why the roster in the last topic puts two people on at 8am even though the hour's average says one could almost cope.`,
    },
    tryThis: [
      "With one barista, raise the arrivals from 20 to 38 an hour. Watch how slowly the wait grows at first, then how fast.",
      "Add a second barista at 38 an hour. How much does the wait fall?",
      "Use Little's law: if 30 people an hour each spend 10 minutes waiting and ordering, how many are in the café?",
    ],
    breaks: `The formula assumes arrivals are random and the queue can grow forever; real customers see a long queue and leave (that's lost sales, not a long wait), or come back later. It also assumes a steady rate within the period, while real rushes rise and fall within minutes. Use it for the shape of the problem (busy servers mean long waits), not to predict the exact minute.`,
    mistakes: [
      "Planning capacity for the hour's average, when the queue is made by the 15-minute burst.",
      "Expecting 90% utilisation to mean a short queue. It means a long one.",
    ],
    drills: ["mgmt-queue"],
  },
  {
    slug: "stock-levels",
    title: "Stock: par levels, reorder points and order size",
    icon: "🥛",
    blurb: "Milk, beans and cups: when to order and how much, the EOQ formula, and why a café mostly uses par levels instead.",
    claims: [
      { badge: "settled", claim: "Inventory policies balance the costs of ordering and holding stock against the risk of running out: the economic order quantity (EOQ) = √(2 × annual demand × cost per order ÷ holding cost per unit per year); the reorder point = usage during the lead time plus safety stock.", sources: ["slackOps", "osbResources"] },
    ],
    interactive: "stock",
    idea: `Every item a café stocks has the same two risks: **too little** (you run out, and customers go elsewhere) and **too much** (cash tied up, space used, and for fresh food, waste).

For **fresh stock delivered often** (milk, bread), cafés use a [[par-level|par level]]: the amount to have on hand after each delivery. On delivery day, count what's left and order the difference. Set the par too low and you run out before the next delivery; too high and milk passes its use-by date. The right par covers the usage until the next delivery, plus a little [[safety-stock|safety stock]] for a busy day.

For **long-life stock** (cups, lids, beans), two questions:

• **When to order?** The [[reorder-point|reorder point]]: when stock falls to what you'll use while waiting for the delivery, plus a safety buffer.
• **How much?** Ordering often costs time and delivery fees; ordering a lot ties up cash and space. The [[economic-order-quantity|economic order quantity]] (EOQ) balances the two:

**EOQ = √(2 × yearly use × cost per order ÷ cost of holding one unit for a year)**

The total cost is flat near the EOQ, so being roughly right is fine. In practice cafés round to what suppliers sell (cartons, pallets) and to what fits in the storeroom.`,
    example: {
      cafe: true,
      title: "Kōwhai's milk and cups",
      text: `**Milk**: the menu uses about **${MILK_A_DAY.toFixed(1)} litres** a day (more at weekends), delivered Monday, Wednesday and Friday, arriving with about 4 days before its use-by date. Over four weeks of varying demand:

• A par of 90 litres runs short on ${m90.daysShort} days (${m90.short.toFixed(0)} litres short).
• A par of **100** never runs out and throws away ${m100.wasted.toFixed(0)} litres.
• A par of 120 never runs out either, but throws away ${m120.wasted.toFixed(0)} litres.

**Cups**: about ${Math.round(CUPS.perDay)} takeaway cups a day, ${Math.round(CUPS_A_YEAR).toLocaleString("en-NZ")} a year at ${money(CUPS.price)} each. With ${$0(CUPS.orderCost)} to place and receive an order, and a holding cost of 20% of the cup's price a year (cash tied up, space, damage):

EOQ = √(2 × ${Math.round(CUPS_A_YEAR).toLocaleString("en-NZ")} × ${$0(CUPS.orderCost)} ÷ $${(CUPS.price * CUPS.holdingRate).toFixed(3)}) ≈ **${Math.round(CUP_EOQ / 100) * 100} cups**: about six cartons, every ${Math.round(CUP_EOQ / CUPS.perDay / 7)} weeks.

Reorder when stock falls to ${CUPS.leadDays} days' delivery time plus ${CUPS.safetyDays} days' buffer: ${Math.round(CUPS.perDay)} × ${CUPS.leadDays + CUPS.safetyDays} ≈ **${Math.round(CUP_REORDER)} cups**.

(Usage is from the menu; the delivery days, use-by, order cost and holding cost are assumed.)`,
    },
    tryThis: [
      "Move the milk par level from 80 to 160 litres. Find the lowest par that never runs out, and see what higher pars waste.",
      "Switch to cups. Double the order cost: what happens to the EOQ? (It rises, but only by about 40%: the square root.)",
    ],
    breaks: `EOQ assumes steady demand, a fixed price and that stock doesn't go off: fine for cups, wrong for milk. Suppliers' minimum orders, bulk discounts and delivery schedules usually decide the order size anyway. And both methods depend on the usage forecast; a sudden hot week changes milk use more than any formula expects.`,
    mistakes: [
      "Using EOQ for fresh stock with a short life. Use a par level matched to the delivery days.",
      "Setting the reorder point at the lead time's usage with no buffer, so one busy week means running out.",
    ],
    drills: ["mgmt-par", "mgmt-eoq"],
  },
  {
    slug: "waste-and-stocktake",
    title: "Waste and stock control",
    icon: "⚖️",
    blurb: "Theoretical against actual usage: what the stocktake variance tells you.",
    claims: [
      { badge: "settled", claim: "Comparing actual usage (opening stock + purchases − closing stock) with theoretical usage (what the recorded sales should have used, from standard recipes) reveals waste, over-portioning, errors and theft.", sources: ["osStandard", "slackOps"] },
    ],
    interactive: "stocktake",
    idea: `The recipe cards (Part 2) say what each item *should* use. The stock count says what was *actually* used. The gap between them is where money leaks.

[[theoretical-usage|Theoretical usage]] is what the recorded sales should have used: coffees sold × grams per coffee. **Actual usage** comes from the [[accounting:stocktake|stocktake]]:

**Actual usage = opening stock + deliveries − closing stock**

The [[stocktake-variance|stocktake variance]] is actual − theoretical. Some gap is normal (spilt milk, a test shot to set the grind, staff drinks). The questions are: how big, and is it growing? Common causes:

• Over-portioning (a heavy hand with the milk jug).
• Waste: spoilage, dropped items, drinks remade.
• Sales not recorded (an item given away, a till error).
• Theft.

Cafés keep waste down with simple habits: [[accounting:fifo|FIFO]] rotation (oldest at the front), labelled and dated containers, a waste log, and ordering to par. Food businesses in NZ also work under a food control plan or national programme, which already requires much of this (dates, temperatures, records).

Counting weekly for the expensive items (beans, milk, meat) catches a problem in days instead of at year end.`,
    example: {
      cafe: true,
      title: "Kōwhai's coffee beans, for the year and for a week",
      text: `**The year, from the books**: Kōwhai bought ${$0(BEANS_YEAR.bought)} of beans and had ${$0(BEANS_YEAR.closing)} left at year end: **${$0(BEANS_YEAR.used)} used**. The drinks sold needed about ${Math.round(BEANS_YEAR.theoreticalKg)} kg at 20g each; at the house blend's ${money(38)} a kilo, **${$0(BEANS_YEAR.theoretical)}**. The gap is ${$0(BEANS_YEAR.gap)}, **${pc(BEANS_YEAR.gapShare)}** of what was used: test shots, spills, staff coffees, and the dearer single origin. It's close to the 10% the recipe cards allow, so nothing alarming.

**One week's count**: ${BEAN_WEEK.opening} kg on the shelf on Monday, ${BEAN_WEEK.delivered} kg delivered, ${BEAN_WEEK.closing} kg counted on Sunday night. Actual usage = ${BEAN_WEEK.opening} + ${BEAN_WEEK.delivered} − ${BEAN_WEEK.closing} = **${weekUsed} kg**. The till shows ${BEAN_WEEK.drinks} coffees: theoretical ${BEAN_WEEK.drinks} × ${BEAN_WEEK.gramsPerDrink}g = **${weekTheory.toFixed(2)} kg**. Variance ${(weekUsed - weekTheory).toFixed(2)} kg, ${pc((weekUsed - weekTheory) / weekUsed)}: in line with the year. If next week's were 20%, Aroha would start looking.`,
    },
    tryThis: [
      "Change Sunday's count. At what count does the variance pass 15%?",
      "Change the grams per coffee to 22g (a heavier dose). What happens to the variance, and what does that tell you?",
    ],
    breaks: `The comparison is only as good as its inputs: recipes that nobody follows, a till that doesn't record every item, or a rushed count can make the variance meaningless. It shows how much went missing, not why. And for low-value items, counting often costs more staff time than the waste it would catch: count the expensive few often, the rest rarely.`,
    mistakes: [
      "Comparing usage with purchases, ignoring the change in stock on the shelf.",
      "Treating any variance as theft. Most is waste, portioning and recording.",
    ],
    drills: ["mgmt-usage-variance"],
  },
  {
    slug: "suppliers",
    title: "Suppliers",
    icon: "🚚",
    blurb: "One supplier or two, payment terms and early-payment discounts, and the cost of running out.",
    claims: [
      { badge: "settled", claim: "Turning down an early-payment discount is a way of borrowing from the supplier; its cost as a yearly rate is discount ÷ (1 − discount) × 365 ÷ the extra days of credit, usually well above bank rates.", sources: ["osfTradeCredit"] },
      { badge: "settled", claim: "Supplier choice trades off price, quality, reliability and flexibility; a single supplier can mean better prices and a closer relationship, while two or more reduce the risk of disruption.", sources: ["slackOps", "osbResources"] },
    ],
    interactive: "supplier",
    idea: `A café depends on a handful of suppliers: the roaster, the dairy, a food wholesaler, the packaging firm. Three decisions matter most.

**One supplier or two?** One gets better prices, simpler ordering and a relationship (the roaster who squeezes in an emergency delivery). Two protect you if one fails: a truck breaks down, a price jumps, a product changes. A common answer: one main supplier for each category, and a known backup you've ordered from at least once.

**Payment terms.** Most suppliers give trade credit ([[accounting:accounts-payable|accounts payable]]): "payable by the 20th of next month". Some offer an [[early-payment-discount|early-payment discount]] for paying sooner. Turning it down is really borrowing from the supplier, at a rate:

**Yearly rate = discount ÷ (1 − discount) × 365 ÷ days paid early**

A 2% discount for paying 28 days early works out at about 27% a year, far dearer than a bank loan. If you have the cash (or a cheaper overdraft), take the discount.

**The cost of a [[stock-out|stock-out]].** Running out isn't just an embarrassment. Count the lost contribution: the drinks not sold, the customers who go elsewhere and don't come back. That cost is what safety stock and a backup supplier are insuring against.`,
    example: {
      cafe: true,
      title: "Southern Roasters' offer",
      text: `Suppose Southern Roasters offers **${pc(EARLY_PAY.discount, 0)} off** for paying within ${EARLY_PAY.earlyDay} days, instead of on the 20th of next month (about ${EARLY_PAY.usualDay} days).

Paying ${EARLY_PAY.usualDay - EARLY_PAY.earlyDay} days early to save 2%: ${pc(EARLY_PAY.discount, 0)} ÷ ${pc(1 - EARLY_PAY.discount, 0)} × 365 ÷ ${EARLY_PAY.usualDay - EARLY_PAY.earlyDay} = **${pc(EARLY_PAY_RATE)} a year**. Kōwhai's bank loan costs ${pc(LOAN_RATE)}. So waiting for the 20th is like borrowing at ${pc(EARLY_PAY_RATE, 0)}: take the discount.

On ${$0(BEANS_A_YEAR)} of beans a year, that's about **${$0(BEANS_A_YEAR * EARLY_PAY.discount)}** saved, as long as paying early doesn't leave the bank account short when GST or wages fall due (the cash flow forecast).

(The discount offer is assumed; Kōwhai's invoices are payable on the 20th of the next month.)`,
    },
    tryThis: [
      "Set a 1% discount for paying 20 days early. Is it still worth taking at Kōwhai's loan rate?",
      "Find the stock-out cost of running out of milk for a whole morning rush.",
    ],
    breaks: `The yearly-rate formula assumes you'd otherwise pay on the last day, and that you have the cash or a cheap overdraft; a café short of cash may rightly use the free credit instead. Dual sourcing costs something too: smaller orders, less loyalty, two sets of paperwork. And the cost of a stock-out depends on how customers react, which is hard to know until it happens.`,
    mistakes: [
      "Seeing 2% as small. Over a few weeks' credit, it's an expensive loan.",
      "Taking every discount and running short of cash for wages or GST.",
    ],
    drills: ["mgmt-early-pay"],
  },
  {
    slug: "lean",
    title: "Quality and process improvement (lean)",
    icon: "🔧",
    blurb: "Mapping the order-to-cup process, checklists, and what lean's evidence does and doesn't show outside factories.",
    claims: [
      { badge: "settled", claim: "Lean thinking (from the Toyota Production System) looks for steps that don't add value for the customer (waiting, movement, rework, excess stock) and removes them; quality programmes build checks into each step rather than inspecting at the end.", sources: ["osbImproving", "slackOps"] },
      { badge: "mostly", claim: "Standard management practices (process checks, inventory control, maintenance, records) raised productivity in a randomised experiment in Indian textile firms; outside manufacturing, reviews find lean improves some process measures but the evidence on quality and outcomes is weak.", sources: ["bloomIndia", "morarosLean"] },
      { badge: "mostly", claim: "Checklists can cut errors: a before-and-after study across eight hospitals found surgical deaths nearly halved, but when checklists were made compulsory across Ontario, outcomes didn't change significantly. How they're used matters more than having one.", sources: ["haynesChecklist", "urbachChecklist"] },
    ],
    interactive: "process",
    idea: `[[lean|Lean]] started in Toyota's factories. The core idea is simple: look at a process through the customer's eyes and sort every step into three kinds:

• **Value-adding**: the customer would pay for it (pulling the shot, steaming the milk).
• **Necessary but not value-adding**: taking the order, taking payment.
• **Waste**: walking to fetch lids, waiting for the grinder, remaking a wrong order, searching for the oat milk.

Then remove the waste, and make the necessary steps quicker. Mapping a process this way usually shows that only a small share of the time a customer waits is spent making their order.

The other half is **quality built into the process**: checks at each step, not only at the end. A **checklist** is the simplest version: the opening list (machine flushed, fridges at temperature, float counted) and the closing list.

What's the evidence? Two pieces stand out:

• A **randomised experiment** gave Indian textile plants free consulting on standard practices (quality checks, stock control, maintenance, records). Productivity rose 17% in the first year. Management practices matter.
• Outside factories, the evidence is weaker. A systematic review of lean in hospitals found it improved some process measures (patient flow) but no good evidence that it improved quality or outcomes.

Checklists show the same pattern: dramatic results where a team adopted one and used it, little change where one was simply made compulsory.`,
    example: {
      cafe: true,
      title: "A flat white, from order to cup",
      text: `Aroha times a takeaway flat white in the rush. The customer waits about two and a half minutes, but the coffee itself (grind, shot, milk, pour) takes about a minute. The rest is taking the order and payment, walking to the back for lids because the front tub is empty, waiting for the one grinder, and, one order in twenty, remaking a drink with the wrong milk.

Three cheap fixes: restock lids before the rush (a line on the opening checklist), a milk-type sticker on every cup, and pre-grinding during the first quiet minute. They cut the wait without spending on new equipment.`,
    },
    tryThis: [
      "Remove the waste steps one at a time. How much does the customer's wait fall, and what share of the time is now value-adding?",
      "Which of the remaining steps could be done before the customer arrives?",
    ],
    breaks: `Lean was built for repeated, predictable work; a café's rush is closer to that than a hospital ward, but customers still vary. Done badly, "removing waste" becomes cutting staff and the slack that absorbs a busy day (the queues topic). Most lean success stories are case studies chosen because they worked. And a checklist that becomes a box-ticking ritual stops catching anything.`,
    mistakes: [
      "Treating lean as cost-cutting. Its aim is removing steps that don't help the customer.",
      "Introducing a checklist without the team, then assuming it's being followed.",
    ],
    drills: ["mgmt-value-step"],
  },
];
