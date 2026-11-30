import type { Topic } from "./course";

/** Part 1 · Thinking like an economist */
export const TOPICS_1: Topic[] = [
  {
    slug: "opportunity-cost",
    title: "Scarcity, choice and opportunity cost",
    icon: "⚖️",
    blurb: "Everything has a cost: what you give up to get it.",
    claims: [{ badge: "settled", claim: "The real cost of a choice is the value of the best alternative you give up (its opportunity cost), not just the money spent.", sources: ["coreOpportunity"] }],
    idea: `Economics starts from one fact: [[scarcity]]. Time, money, staff and space are limited, and there's always more you'd like to do with them than you can. So every choice is a trade-off.

The cost of a choice is what you give up to make it: its [[opportunity-cost|opportunity cost]]. Not every alternative, just the **best** one you didn't take.

This is wider than the money that leaves the bank. Time has an opportunity cost. So does money sitting in a business (it could be earning interest elsewhere), and a café table taken by one customer for three hours.`,
    example: {
      cafe: true,
      title: "Aroha's Saturday",
      text: `A couple asks Aroha to cater their wedding on a Saturday. The café would have to close for the day.

• Open the café as usual: a Saturday usually leaves about **$900** after ingredients and wages.
• Cater the wedding: they'll pay **$2,400**, and the food and extra help cost **$1,100**, leaving **$1,300**.

The opportunity cost of catering is the $900 the café would have made. Catering still wins, by $400. But the decision rests on that comparison, not on "$2,400 is a lot of money". If the wedding paid only $1,900 (leaving $800), it would *lose* $100 against opening, even though it looks profitable on its own.

(The Saturday figures are made up for the example.)`,
    },
    breaks: `Opportunity cost needs you to know the alternatives and their values. In real life you often can't: the wedding couple might recommend Kōwhai to friends (a benefit that's hard to price), and the regulars might go elsewhere and not come back (a cost that's hard to price). The idea still holds; the numbers get fuzzy. Good decisions name the hard-to-price items rather than leave them out.`,
    mistakes: [
      "Counting **every** alternative you gave up. The opportunity cost is only the **best** one: you could only have done one thing instead.",
      "Thinking a free thing costs nothing. A \"free\" training day still costs the day's wages or sales you give up.",
      "Leaving out your own time. Aroha's hours have an opportunity cost even if the books never record it (see [[economic-profit]] in Part 3).",
    ],
    drills: ["econ-opportunity-cost"],
  },
  {
    slug: "the-margin",
    title: "Thinking at the margin",
    icon: "➕",
    blurb: "Most decisions are about one more, not all or nothing.",
    claims: [{ badge: "settled", claim: "Good decisions compare the extra benefit of one more step with its extra cost (marginal thinking), not the averages or totals.", sources: ["coreDecisions", "coreProfitMax"] }],
    interactive: "marginal-hour",
    tryThis: ["Move the closing time one hour at a time and watch only the bar for the hour you add.", "Find the hour where the bar first turns red. Close before it."],
    idea: `Most real decisions aren't "all or nothing". They're "a bit more or a bit less": one more hour open, one more staff member, one more item on the menu. Economists call this the [[marginal|margin]].

The rule: **do one more if its extra benefit is bigger than its extra cost.** Keep going until it isn't.

Averages can mislead. Kōwhai's afternoon as a whole might be profitable, while its last hour loses money. Only the marginal view shows that.`,
    example: {
      cafe: true,
      title: "Should Kōwhai stay open until 7?",
      text: `Each hour after 2pm needs a barista and power, and brings in that hour's sales. Ingredients take about 30c of each sales dollar (Kōwhai's cost of sales against its sales).

The 2–3pm hour adds about $100. The 4–5pm hour still adds about $20. The 5–6pm hour brings in $45 of sales but costs about $33 in wages and power plus $13 of ingredients: it **loses** about $1.50. So close at 5.

The tool below lets you try each closing time.`,
    },
    breaks: `Marginal thinking assumes you can add things one small step at a time, and that each step stands on its own. Some decisions are lumpy: a second espresso machine is all or nothing. And some steps affect each other: closing at 5 might mean commuters who come at 5:30 stop coming at 3 too. Then look at the whole package, still asking "what changes if we do this?"`,
    mistakes: [
      "Deciding on the **average**. \"The afternoon is profitable, so stay open later\" misses that the last hour might not be.",
      "Counting costs that don't change. Rent is the same whether you close at 5 or 7, so it doesn't belong in the decision (see [[sunk-cost|sunk costs]] in Part 3).",
    ],
    drills: ["econ-margin"],
  },
  {
    slug: "incentives",
    title: "Incentives",
    icon: "🥕",
    blurb: "People respond to costs and rewards, sometimes in ways you didn't intend.",
    claims: [
      { badge: "settled", claim: "People respond to incentives: change the costs or rewards of an action and behaviour changes.", sources: ["coreOpportunity"] },
      { badge: "mostly", claim: "Money incentives can backfire when they replace a sense of duty or fairness, as a fine for late day-care pick-ups did.", sources: ["gneezyFine"] },
    ],
    idea: `An [[incentive]] is anything that changes the costs or rewards of an action. Prices, wages, bonuses, fines, taxes, discounts, even praise and shame.

People respond to incentives, so changing them changes behaviour. That's how a loyalty card works, and why a tax on sugary drinks reduces how many are bought.

But people respond to the incentive **you actually created**, which isn't always the one you meant.`,
    example: {
      title: "Incentives that backfire",
      text: `• **A fine that became a price.** Day-care centres in Israel started fining parents who picked up their children late. Late pick-ups went **up**. Before, being late felt like letting the teachers down; the fine turned it into a service you could buy. (A well-known study by Gneezy and Rustichini.)
• **Paying for the wrong thing.** Pay a barista per coffee made and you'll get fast coffees, and perhaps poor ones and impatient service. Pay only by the hour and there's no reward for working hard on a busy morning.
• **A loyalty card that works.** "The 10th coffee free" gives regulars a reason to come back to *you*, rather than to whichever café is closest. Its cost is about a 10% discount, paid only to customers who keep coming.`,
    },
    breaks: `The simple story is that people respond to money. Real people also care about fairness, duty, reputation and what others do. Sometimes adding money **crowds out** those motives (the day-care fine). Part 4 covers how real people decide.`,
    mistakes: [
      "Assuming people will do what you intended, not what you rewarded. Ask \"how could someone game this?\"",
      "Thinking incentives are only about money. Time, effort, status and guilt are incentives too.",
    ],
    drills: ["econ-incentives"],
  },
  {
    slug: "models-and-evidence",
    title: "Models, assumptions and evidence",
    icon: "🗺️",
    blurb: "A model is a simplified map: useful because it leaves things out.",
    claims: [
      { badge: "settled", claim: "Economic models are deliberate simplifications, judged by whether they explain and predict well, not by whether their assumptions are perfectly realistic.", sources: ["coreModels"] },
      { badge: "settled", claim: "Two things moving together (correlation) doesn't show that one causes the other.", sources: ["coreModels"] },
    ],
    idea: `An [[economic-model|economic model]] is a simplified picture of how something works, like a map. A map that showed every tree would be useless. A good model leaves out what doesn't matter for the question, so you can see what does.

Every model rests on **assumptions**. Supply and demand assumes many buyers and sellers, and that everyone knows the prices. Those assumptions are never exactly true. The question is whether the model still explains and predicts well enough.

Models often change one thing and hold everything else fixed: [[ceteris-paribus|ceteris paribus]] ("other things equal").

Then the model meets evidence. The hard part is [[causation|cause]]: when two things move together, did one cause the other?`,
    example: {
      title: "Ice cream and sunburn",
      text: `Ice cream sales and sunburn rise and fall together. Ice cream doesn't cause sunburn: sunny weather causes both.

Business data has the same trap. Kōwhai's sales are higher on days it runs a special. Does the special cause the sales? Maybe. Or maybe Aroha runs specials on Saturdays, which are busy anyway. To know, compare like with like: specials on some Saturdays and not others.

Economists find causes with experiments (randomly choosing who gets the special), or "natural experiments": a law that changed in one city but not the next.`,
    },
    breaks: `Every model in this course has a "Where this model breaks" box, like this one. That's the honest way to use models: know what each assumes, and use a different tool when the assumptions fail badly. The danger is forgetting that a model is a map, and arguing with the territory.`,
    mistakes: [
      "Rejecting a model because its assumptions aren't literally true. All models simplify; the test is whether it explains and predicts what you care about.",
      "Treating a correlation as a cause. Look for the third thing that might drive both.",
    ],
    drills: ["econ-cause"],
  },
  {
    slug: "positive-and-normative",
    title: "Positive vs normative",
    icon: "🔍",
    blurb: "\"What is\" can be tested; \"what should be\" also needs values.",
    claims: [{ badge: "settled", claim: "Positive statements describe how the world is and can be tested with evidence; normative statements say how it should be and rest partly on values.", sources: ["mankiwThinking"] }],
    idea: `Economists separate two kinds of statement:

• A [[positive-statement|positive statement]] is about **what is**, or what will happen. It can be checked against evidence, at least in principle: "A higher minimum wage raises the pay of low-paid workers." It may be true or false, but evidence can settle it.
• A [[normative-statement|normative statement]] is about **what should be**: "The minimum wage should be higher." Evidence helps, but the answer also depends on values: how you weigh workers' pay against business costs, or fairness against efficiency.

Clue words for normative: *should*, *ought*, *fair*, *better*, *too high*.

Many economic arguments are really disagreements about values dressed up as disagreements about facts, or the other way round. Separating the two is the first step to a useful argument.`,
    example: {
      title: "Sorting statements",
      text: `• "Raising the price of a flat white by 50c will lose Kōwhai about 5% of its coffee customers." **Positive**: a testable prediction (try it and count).
• "Kōwhai should charge more for oat milk." **Normative**: it depends on what Aroha values.
• "GST makes food dearer for low-income families." **Positive**: you can measure it.
• "GST shouldn't apply to food." **Normative**: a judgement about fairness and simplicity.

Economists mostly agree on the positive statements in this course. They disagree more on the normative ones, because they don't all share the same values.`,
    },
    breaks: `The line isn't always clean. Choosing what to measure ("GDP" or "wellbeing") already involves values, and loaded words ("handout", "investment") can slip values into a positive statement. Use the distinction as a tool, not a wall.`,
    mistakes: [
      "Thinking a positive statement must be true. \"The moon is made of cheese\" is positive: it's testable, and false.",
      "Thinking normative means \"just opinion\". Evidence still matters to normative questions; it just doesn't settle them alone.",
    ],
    drills: ["econ-positive-normative"],
  },
  {
    slug: "consensus-badges",
    title: "How the consensus badges work",
    icon: "🟢",
    blurb: "What 🟢 🟡 🔴 mean, and where they come from.",
    claims: [],
    interactive: "badges",
    idea: `You'll see economists on YouTube and in the news disagreeing loudly. Some of that is real disagreement; a lot is about values (the normative side), and some is people outside the mainstream. To keep this course honest, every topic carries a **consensus badge** for each claim it makes:

• 🟢 **Settled**: standard in the textbooks, and economists across the spectrum agree. Taught as settled.
• 🟡 **Mostly agreed**: most economists agree, with caveats. The caveats are stated.
• 🔴 **Contested**: economists genuinely disagree. The main positions are shown, with the evidence for each.

**Every badge cites its source.** A 🟢 cites a standard textbook (mainly CORE Econ's free *The Economy 2.0*). A 🟡 or 🔴 cites an economist survey, a research review or a major study. If there's no clear source, the claim gets 🟡, never 🟢 by default.

**No false balance either way.** A weak claim doesn't get equal standing with a strong one, and a real debate isn't presented as settled.`,
    example: {
      title: "Where the surveys come from",
      text: `The **Clark Center Forum** (at the University of Chicago's Booth School) regularly asks a panel of about 40 leading economists, from across the political spectrum, whether they agree with a statement. Their answers, weighted by how confident each economist is, give a good picture of the consensus. For example:

• "Freer trade improves productive efficiency and offers consumers better choices, and in the long run these gains are much larger than any effects on employment." **96% agreed** (2012).
• Rent limits in New York and San Francisco had improved the amount and quality of affordable housing? **95% disagreed** (2012).
• An anti-price-gouging law for weather emergencies? **77% disagreed, 15% uncertain** (2012): agreement, but less than on rent control. That's the difference between 🟢 and 🟡.`,
    },
    breaks: `Surveys of economists tell you what economists think, which isn't the same as what's true. Economists share training and can share blind spots, and US panels lean towards US evidence. That's why the badges also lean on research reviews, and why Part 8 gives each school of thought a fair hearing in its own words.`,
    mistakes: [
      "Reading 🟢 as \"good\" and 🔴 as \"bad\". The badge is about how settled the evidence is, not whether the idea is right or popular.",
      "Treating one economist on social media as the consensus. Check what the surveys and reviews say.",
    ],
    drills: ["econ-badge"],
  },
];
