import type { Topic } from "./course";

/** Part 3 · Firms, costs and production */
export const TOPICS_3: Topic[] = [
  {
    slug: "production",
    title: "Production and diminishing returns",
    icon: "☕",
    blurb: "A third barista on the same machine adds less than the second.",
    claims: [{ badge: "settled", claim: "In the short run, with some inputs fixed, adding more of a variable input eventually adds less and less output (diminishing marginal returns).", sources: ["coreProduction", "mankiwCosts"] }],
    interactive: "baristas",
    tryThis: ["Add baristas one at a time and watch the right-hand bars: up, then down, then below zero."],
    idea: `A firm turns **inputs** (staff, equipment, ingredients, premises) into **output** (coffees).

Economists split time in two:

• The [[short-run|short run]]: some inputs are fixed. Kōwhai has one espresso machine, one bench and one lease. It can only change staff and ingredients.
• The [[long-run|long run]]: everything can change. A second machine, a bigger site, a second café.

In the short run, adding staff to the fixed machine gives a pattern called [[diminishing-returns|diminishing marginal returns]]. The [[marginal-product|marginal product]] (what one more barista adds) may rise at first, as people split the jobs. But soon each extra barista adds **less** than the one before, because they're sharing the same machine and bench. Eventually one more gets in the way and output falls.`,
    example: {
      cafe: true,
      title: "Baristas on one machine",
      text: `One barista, doing everything: 40 coffees an hour. Two (one on the machine, one on orders and milk): 90. The second added 50, more than the first. Three: 120, so the third added 30. Four: 135 (+15). Five: 140 (+5). Six: 138: the sixth is in the way.

From the third barista on, each adds less: diminishing returns. That's why, in Part 3's next topic, the cost of each extra coffee rises as Kōwhai gets busier. (The figures are a model.)`,
    },
    breaks: `Diminishing returns is a short-run idea: it needs something fixed. In the long run Kōwhai can buy a second machine, and the table starts again. It also says nothing about **when** it starts: in some businesses it sets in early, in others (software, say) very late. And people aren't identical: the third barista might be your best one, and the order you hire in changes the numbers.`,
    mistakes: [
      "Confusing diminishing returns with negative returns. Diminishing means each extra adds **less**, not that output falls.",
      "Applying it to the long run. With nothing fixed, the right idea is economies or diseconomies of scale.",
    ],
    drills: ["econ-diminishing"],
  },
  {
    slug: "costs",
    title: "Costs: fixed, variable, average and marginal",
    icon: "📊",
    blurb: "Kōwhai's cost curves, with the fixed costs from its own books.",
    claims: [{ badge: "settled", claim: "Average total cost usually falls and then rises as output grows, and marginal cost crosses it at its lowest point.", sources: ["coreCosts", "mankiwCosts"] }],
    interactive: "costs",
    tryThis: ["Slide from 20 to 400 coffees: the fixed cost per coffee (AFC) keeps falling.", "Find where MC crosses ATC. That's ATC's lowest point."],
    idea: `Costs come in two kinds:

• [[fixed-cost|Fixed costs]] don't change with output in the short run: rent, insurance, the machine's depreciation. Kōwhai pays them even on a day it sells nothing.
• [[variable-cost|Variable costs]] rise with output: beans, milk, cups, and the extra barista hours.

From those come the per-coffee measures:

• **Average fixed cost (AFC)** = fixed cost ÷ coffees. It always falls: the rent is spread thinner.
• **Average variable cost (AVC)** = variable cost ÷ coffees.
• [[average-total-cost|Average total cost (ATC)]] = total cost ÷ coffees = AFC + AVC.
• [[marginal-cost|Marginal cost (MC)]] = the extra cost of **one more** coffee.

MC rises as the café gets busier, because of diminishing returns: each extra coffee takes more barista time. ATC is U-shaped: it falls while spreading the fixed costs wins, then rises once rising MC wins.

MC crosses ATC at ATC's lowest point. That's just how averages work: if the next coffee costs less than the average, it pulls the average down; if it costs more, it pulls it up.`,
    example: {
      cafe: true,
      title: "Kōwhai's fixed costs, from its books",
      text: `Kōwhai's year had rent of $36,000, insurance of $2,400 and depreciation of $13,080 (see [[accounting:depreciation|depreciation]] in Accounting). That's $51,480 a year, or about **$141 a day**, whether it sells 50 coffees or 400.

At 50 coffees a day that's $2.82 of fixed cost per coffee. At 300 it's 47c. That's the biggest reason a quiet café struggles: its fixed costs per coffee are huge.

The variable side is a model: about $1.50 of beans, milk and cup per coffee, plus barista time that climbs faster as the café gets busier. The tool shows the curves.`,
    },
    breaks: `Accountants and economists split costs differently. An accountant's fixed costs are fixed for the year; an economist's are fixed only for the decision at hand (a casual's wages are variable for a week, but a permanent barista's are nearly fixed). Real cost curves are also rarely smooth Us: costs often stay flat over a wide range, then jump when you need another staff member or machine. And "fixed" depends on the time frame: in the long run, even the lease can change.`,
    mistakes: [
      "Confusing average cost with marginal cost. The average spreads everything; the marginal is only the next one.",
      "Thinking fixed costs matter for how much to produce today. They're paid either way, so they don't change which output is best (they matter for whether to stay in business).",
    ],
    drills: ["econ-costs"],
  },
  {
    slug: "economies-of-scale",
    title: "Economies and diseconomies of scale",
    icon: "🏬",
    blurb: "Why a chain buys beans cheaper, and why giant firms slow down.",
    claims: [{ badge: "settled", claim: "In many industries average cost falls as a firm grows (economies of scale), up to a point; very large firms can face rising average costs from coordination problems (diseconomies of scale).", sources: ["coreScale", "mankiwCosts"] }],
    idea: `In the **long run** a firm can change everything, including its size. [[economies-of-scale|Economies of scale]] are cost advantages from being bigger: average cost falls as the firm grows.

Where they come from:

• **Buying in bulk**: a chain gets beans and milk cheaper per kilo.
• **Spreading big fixed costs**: a brand, an app, a head office, a roastery.
• **Specialisation**: a big firm can afford specialists (a full-time buyer, an accountant).
• **Borrowing**: big firms usually borrow at lower interest rates.

[[diseconomies-of-scale|Diseconomies of scale]] are the opposite: beyond some size, average cost rises. Coordination gets harder, decisions slow down, layers of management cost money, and staff feel less connected to the result.

The size where average cost is lowest tells you a lot about an industry. If it's small compared with the market, there's room for many firms (cafés). If it's huge, a few giants dominate (aircraft, banking).`,
    example: {
      title: "Kōwhai vs a chain",
      text: `A national café chain buys beans by the tonne, has one app and one marketing budget for 100 sites, and trains staff centrally. Its cost per coffee for those things is far below Kōwhai's.

So why does Kōwhai survive? Because many café costs **don't** scale: each site needs its own staff, rent and machine. Economies of scale in cafés are real but limited, so a good independent café can compete on quality and atmosphere, which a chain finds hard to copy at scale.

Compare a supermarket, where buying power and distribution are huge advantages: NZ has only a few big grocery chains. (The Commerce Commission's grocery market study looked at the competition that results; Part 5 covers it.)`,
    },
    breaks: `Economies of scale explain why some industries have few firms, but they're easy to overstate: big firms often say they're efficient when they're really powerful. Telling the two apart is hard and contested (see the 🟡 claim in "Entry, exit and competition"). Diseconomies are also hard to measure: they show up as slow decisions and poor morale, not in a cost line.`,
    mistakes: [
      "Confusing economies of scale (long run, the whole firm grows) with spreading fixed costs over more output in the short run.",
      "Assuming bigger is always cheaper. Past the lowest-cost size, it isn't.",
    ],
    drills: ["econ-scale"],
  },
  {
    slug: "economic-profit",
    title: "Profit: accounting vs economic",
    icon: "💰",
    blurb: "Kōwhai's books show a profit. Is it worth Aroha's and Ben's while?",
    claims: [{ badge: "settled", claim: "Economic profit is accounting profit less the opportunity costs the books don't record, such as the owners' time and capital; zero economic profit (normal profit) means the owners earn what they could elsewhere.", sources: ["coreOpportunity", "mankiwCosts"] }],
    idea: `[[accounting-profit|Accounting profit]] is what the books show: revenue less the costs actually paid or recorded. It's what Kōwhai reports, and it's what's taxed.

[[economic-profit|Economic profit]] goes further. It also subtracts the **opportunity costs** the books never record:

• the return the owners' **money** could have earned elsewhere;
• the pay the owners' **time** could have earned elsewhere, beyond what they already pay themselves.

If economic profit is **zero**, the owners earn exactly what they'd get from their next-best option. Economists call that [[normal-profit|normal profit]]: enough to keep them in the business, no more. Positive economic profit means the business beats the alternatives, and (in a competitive market) attracts imitators. Negative means the owners would be better off elsewhere, even if the books show a profit.`,
    example: {
      cafe: true,
      title: "Is Kōwhai worth it?",
      text: `Kōwhai's books show a **profit before tax of $63,331**, after paying Aroha and Ben salaries of $90,000 between them.

The opportunity costs the books leave out (two are assumptions, marked):

• Their **$100,000 of share capital** could be in a fund earning, say, 5% a year (assumed): **$5,000**.
• Aroha is paid $60,000. Suppose a café-manager job elsewhere would pay her $70,000 (assumed): **$10,000** more.

Economic profit ≈ $63,331 − $5,000 − $10,000 = **about $48,000**. Kōwhai earns well above normal profit: it's worth their while, and other cafés may notice.

If Aroha could earn $120,000 elsewhere, the answer would flip, even though the books wouldn't change at all.`,
    },
    breaks: `Opportunity costs are estimates, and they're personal: Aroha may simply prefer running her own café, and that's worth something real that no number captures. Economic profit is a way of asking the right question, not a figure you can audit. (For the books and the taxman, accounting profit is the one that counts; see [[accounting:net-profit|net profit]].)`,
    mistakes: [
      "Thinking a business with an accounting profit must be worth running. Not if its owners could earn more elsewhere.",
      "Thinking zero economic profit means the business is failing. It means the owners earn what they'd earn elsewhere: a normal return.",
    ],
    drills: ["econ-economic-profit"],
  },
  {
    slug: "mr-equals-mc",
    title: "Maximising profit: MR = MC",
    icon: "🎯",
    blurb: "Keep going while the next one adds more to revenue than to cost.",
    claims: [{ badge: "settled", claim: "A firm makes the most profit at the output where marginal revenue equals marginal cost: it should expand while the next unit adds more to revenue than to cost.", sources: ["coreProfitMax"] }],
    interactive: "profit",
    tryThis: ["Slide the coffees: watch the profit box grow, then shrink.", "Read down the table: stop at the last row where MR (green) is still bigger than MC."],
    idea: `How many coffees should Kōwhai aim to sell, and at what price? This is marginal thinking (Part 1) applied to profit.

• [[marginal-revenue|Marginal revenue (MR)]]: what one more sale adds to revenue.
• **Marginal cost (MC)**: what one more coffee adds to cost.

The rule: **keep expanding while MR is bigger than MC**, because each extra coffee then adds to profit. Stop where they meet: [[mr-equals-mc|MR = MC]]. Past that, each extra coffee costs more than it brings in.

For a café, MR is **less than the price**. To sell more, Kōwhai has to lower the price, and the lower price applies to every cup, not just the extra one. So the extra cup brings in its price, minus what's lost on all the others.

Once you've found the best quantity, the price is whatever demand says customers will pay for that many.`,
    example: {
      cafe: true,
      title: "Reading the table",
      text: `The tool below lists Kōwhai's coffee sales in steps of 20 a day. Going from 160 to 180 coffees, MR is $3.75 a coffee and MC is $3.54: those 20 coffees add profit. Going from 180 to 200, MR falls to $3.25 and MC rises to $3.78: those 20 lose money.

So the best is **180 coffees a day, at $5.75**, for a profit of about $430 a day on coffee (before the owners' own time). Check the profit column: 180 is the highest.

No calculus needed: just compare the next step's extra revenue with its extra cost.`,
    },
    breaks: `Real firms don't know their demand curve, so they can't read MR off it. They approximate: test prices, watch competitors, use rules of thumb like "cost plus a mark-up" (which, done well, ends up near MR = MC). The rule also assumes the only goal is this period's profit. A café might price low to win regulars for the long run, or because Aroha cares about being affordable.`,
    mistakes: [
      "Maximising revenue or sales instead of profit. More sales aren't worth it once MC is above MR.",
      "Thinking MR equals the price. For any firm that has to cut its price to sell more, MR is lower.",
    ],
    drills: ["econ-profit-max"],
  },
  {
    slug: "sunk-costs",
    title: "Sunk costs",
    icon: "🕳️",
    blurb: "The fit-out is spent either way; it shouldn't drive tomorrow's decision.",
    claims: [{ badge: "settled", claim: "Sunk costs, already spent and not recoverable whatever you do next, shouldn't affect future decisions; only costs that differ between the options should.", sources: ["mankiwSunk"] }],
    idea: `A [[sunk-cost|sunk cost]] is money already spent that you can't get back, whatever you decide next.

The rule: **ignore sunk costs**. A decision is a choice between futures; only the costs and benefits that **differ** between those futures matter. Money gone in the past is gone in every future.

It's simple to say and hard to do. People keep going with failing projects "because we've spent so much on it" (the sunk cost fallacy). Businesses keep products running because of what was spent developing them.

The opposite also matters: a cost that isn't spent yet, or that you could still recover (by selling the equipment, say), **isn't** sunk.`,
    example: {
      cafe: true,
      title: "The fit-out",
      text: `Kōwhai spent **$30,000** (plus GST) on its fit-out: the counter, shelving and lighting. It's built into a leased shop, so it can't be sold.

Suppose a better site comes up nearby. Aroha's instinct: "We can't move: we've just spent $30,000 on the fit-out." But the $30,000 is spent whether she moves or stays. The real question is whether the new site's extra sales would outweigh **future** costs: the new fit-out, the move, the lost trade while closed, and breaking the lease.

Those may well say stay. But the old fit-out isn't one of the reasons.`,
    },
    breaks: `The rule is about what's rational for decisions. Sunk costs can still matter for other reasons: abandoning a project can damage a reputation or a team's trust, and those are future costs, so they do count. And sometimes people use "it's sunk" to ignore a genuine lesson: the money is gone, but the mistake that lost it is worth learning from.`,
    mistakes: [
      "Throwing good money after bad: \"we've come this far\".",
      "Treating recoverable costs as sunk. A machine you could sell isn't sunk: selling it is one of the options.",
    ],
    drills: ["econ-sunk"],
  },
  {
    slug: "make-or-buy",
    title: "Why firms exist: make or buy",
    icon: "🥐",
    blurb: "Bake in-house or buy from a bakery? The costs of using the market.",
    claims: [{ badge: "settled", claim: "Firms exist because using the market has costs (finding suppliers, agreeing and enforcing contracts); a firm does in-house what's cheaper to organise by direction than by contract (Coase).", sources: ["coreFirm", "coase1937"] }],
    idea: `If markets are so good at coordinating (Part 2), why do firms exist at all? Why doesn't everyone just buy and sell from each other?

The economist Ronald Coase asked this in 1937. His answer: **using the market has costs** too, now called [[transaction-costs|transaction costs]]: finding suppliers, comparing prices, writing and checking contracts, and dealing with them when they go wrong. Inside a firm, a manager can simply ask someone to do something.

So every firm faces a **make-or-buy** choice. Make it in-house when organising it yourself is cheaper (counting everything); buy it in when the market does it cheaper or better. The boundary of a firm is where those costs balance.`,
    example: {
      cafe: true,
      title: "Bake the croissants, or buy them?",
      text: `Kōwhai sells 60 croissants a day.

**Buy** from a bakery at $2.20 each: $132 a day. No equipment, no early start, but less control, and the bakery could raise its price or deliver late.

**Bake** them: ingredients about 80c each ($48), plus two hours of a baker's time each morning (about $58 at Kōwhai's barista rate with on-costs), plus an oven's depreciation and power (say $15). About **$121 a day**: a little cheaper, but only if the oven and the time are free for it. Add the cost of managing it, and the hassle when the baker's sick.

Close call. Kōwhai might buy croissants (a standard product, easy to buy reliably) but bake its signature banana bread (where control over quality is the point). That's Coase's logic. (The figures are illustrative.)`,
    },
    breaks: `Transaction costs are hard to measure, so the theory explains the pattern better than it predicts any one decision. Other things matter too: trust between firms, what managers enjoy doing, and skills (Kōwhai may simply not have a baker). Later economists (Williamson, Hart) built on Coase's idea; Part 4's principal–agent problem is about the costs of organising **inside** the firm.`,
    mistakes: [
      "Comparing only the price with the ingredients. Making it in-house uses staff time, equipment and management attention too.",
      "Thinking the cheapest option always wins. Control, reliability and quality are part of the cost.",
    ],
    drills: ["econ-make-or-buy"],
  },
  {
    slug: "entry-and-exit",
    title: "Entry, exit and competition",
    icon: "🚪",
    blurb: "Why café profits attract new cafés.",
    claims: [
      { badge: "settled", claim: "Where entry is free, economic profits attract new firms and losses drive firms out, pushing economic profit towards zero in the long run.", sources: ["coreLongRun"] },
      { badge: "mostly", claim: "Measured mark-ups and concentration have risen in many industries in recent decades; how much this reflects more market power, rather than more efficient big firms, is still open.", sources: ["syversonPower"] },
    ],
    idea: `Suppose cafés in a suburb are making a good **economic profit**, more than their owners could earn elsewhere. Others notice. New cafés open. That's **entry**.

Entry shifts the market's supply right, and splits the customers among more cafés. Prices and each café's sales fall, until economic profit is back to roughly **zero** (normal profit). Losses work the other way: cafés close (**exit**), and the survivors' profits recover.

So in a market that's easy to enter, high profits don't last. This is competition as a **process**: a constant search for profit that pushes prices down towards cost, and rewards whoever finds a better product or a cheaper method first. (This view of competition as discovery, rather than a fixed state, owes a lot to the Austrian economists, especially Hayek; it's now part of the mainstream.)

What stops entry: [[barriers-to-entry|barriers to entry]], such as high start-up costs, licences, strong brands, control of a scarce input or location, or economies of scale. Where barriers are high, firms can keep economic profits for a long time: that's [[market-power|market power]] (Part 5).`,
    example: {
      title: "The café boom",
      text: `A suburb gets its first good café, and it's busy all day. Within two years, three more open. The first café's queue shortens, and it has to work harder: better food, a loyalty card, longer hours. Profits fall back towards normal.

Barriers to entering the café market are fairly low (a lease, a fit-out, a machine), so this happens fast. Compare supermarkets: big sites, distribution networks and buying power make entry very hard, which is why the Commerce Commission studied competition in NZ groceries.`,
    },
    breaks: `"Profits fall to zero" is a long-run tendency, not a forecast for any one café. Good locations are limited (the best corner site keeps earning more: an economic rent), brands and loyalty give lasting edges, and entry takes time and can overshoot (too many cafés, then a shakeout). The 🟡 claim is a live research question: are today's big firms profitable because they're better, or because they've become hard to challenge? Economists don't yet agree.`,
    mistakes: [
      "Expecting a profitable business to stay profitable without changing. In an open market, imitators come.",
      "Thinking zero economic profit means no accounting profit. Owners still earn a normal return.",
    ],
    drills: ["econ-entry"],
  },
];
