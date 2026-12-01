import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { YEAR } from "./performance";
import { CVP } from "./decisions";
import { FORCES, GROWTH, MODEL, RISKS, SCENARIOS, SURVIVAL, Y2, growthResult, scenarioResult } from "./strategy";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const [down, base, up] = SCENARIOS.map(scenarioResult);
const cat = GROWTH[0], whole = GROWTH[1], second = GROWTH[2];
const catR = growthResult(cat, cat.sales.start), wholeR = growthResult(whole, whole.sales.start), secondR = growthResult(second, second.sales.start);
const topRisks = [...RISKS].sort((a, b) => b.likelihood * b.impact - a.likelihood * a.impact).slice(0, 3);

/** Part 8 · Planning and strategy */
export const TOPICS_8: Topic[] = [
  {
    slug: "mission-and-plans",
    title: "Mission, goals and plans",
    icon: "🗺️",
    blurb: "What a mission and goals are for, and whether writing a business plan helps (the meta-analysis says a little).",
    claims: [
      { badge: "settled", claim: "Planning links a mission (what the business is for) to goals and to the actions, budgets and measures that carry them out; plans are reviewed and revised as results come in.", sources: ["osmMission", "osmPlanning"] },
      { badge: "mostly", claim: "Business planning is positively but modestly related to small firms' performance; the link is weaker for brand-new firms and varies with the setting, so planning works best combined with learning as you go.", sources: ["brinckmannPlanning"] },
    ],
    idea: `Planning connects four things, from the general to the specific:

• A [[mission-statement|mission]]: what the business is for, in a sentence. "Good coffee and simple fresh food, fast, for the people who work and live on Kōwhai Street."
• **Goals**: what it wants to achieve in a period, ideally specific and measurable (Part 7's goal-setting research applies): "Sales of $490,000 in year 3 with prime cost under 68%."
• **Plans**: the actions that should get there: a new lunch menu in March, a second barista on Saturday mornings.
• **Budgets and measures** (Parts 4 and 6): the numbers that show whether it's working.

A [[business-plan|business plan]] puts these on paper, usually with forecasts, for the owners, a bank or an investor.

Does writing one help? A meta-analysis of small-firm studies found that planning is linked to better performance, but **modestly**, and less for brand-new businesses, where so much is unknown that plans change quickly. The authors' advice: plan, but treat the plan as a set of guesses to test, and update it as you learn. A bank will still want a plan for a loan, whatever the research says.`,
    example: {
      cafe: true,
      title: "Kōwhai's plan for year 3",
      text: `**Mission**: good coffee and simple fresh food, fast, for the people who work and live on the street.

**Goals for year 3**: sales up 4% on year 2's ${$0(Y2.sales)}; keep the contribution margin at ${pc(Y2.ratio)}; average wait at 8am under 3 minutes; no staff turnover among the permanent team.

**Plans**: a lunch menu refresh in autumn; a right of renewal on the lease; a training plan for Leo on the machine.

**Measures**: the weekly dashboard (Part 6), the budget (Part 4) and a quarterly review of the plan itself.`,
    },
    breaks: `A plan made once and filed away does nothing. A plan can also lock people into the wrong course when circumstances change, especially early in a business's life. The planning research shows a link, not that writing more pages helps: thinking through the numbers seems to matter more than the document.`,
    mistakes: [
      "A mission so vague it could belong to any business (\"excellence in everything we do\").",
      "Treating the plan as a promise rather than a set of guesses to test.",
    ],
    drills: ["mgmt-plan-level"],
  },
  {
    slug: "business-model",
    title: "The business model",
    icon: "🧩",
    blurb: "Kōwhai's business model on one page: customers, what they get, how it makes money, and what it costs.",
    claims: [
      { badge: "settled", claim: "A business model describes how a business creates value for customers and captures some of it: who the customers are, what it offers them, how it reaches them, how it earns revenue, and the resources and costs needed.", sources: ["oseModel"] },
    ],
    idea: `A [[business-model|business model]] is how the business works, in a page: who pays, for what, and why the money left over covers the costs.

The usual boxes:

• **Customers**: who, exactly? Different groups may want different things.
• **What they get** (the value proposition): why they come here rather than elsewhere.
• **How they're reached**: foot traffic, reviews, word of mouth, delivery apps.
• **How it makes money**: what's sold, at what margin (Parts 2 and 3).
• **What it needs**: the key resources, people and partners.
• **What it costs**: and how much of it is fixed (Part 1).

Writing it down shows where the business depends on one thing (a single big customer, one key person, a lease), and makes it easier to see what a change (a second site, wholesale baking) would do to each box.`,
    example: {
      cafe: true,
      title: "Kōwhai on one page",
      text: `${MODEL.map((m) => `• **${m.box}**: ${m.text}`).join("\n")}

The weak points it shows: the lease, and Mia's skill on the machine. Both turn up again in the risk register.`,
    },
    breaks: `A one-page model leaves out the details that often decide success: execution, timing, the people. It's a snapshot, and good businesses change theirs as they learn. And filling in boxes can feel like progress when nothing has been tested with real customers.`,
    mistakes: [
      "Describing the product instead of why customers choose it.",
      "Leaving out the cost structure, so the model looks profitable when it isn't.",
    ],
    drills: ["mgmt-business-model"],
  },
  {
    slug: "competitive-strategy",
    title: "Competitive strategy: cost, difference or focus",
    icon: "♟️",
    blurb: "Porter's generic strategies, and the contested claim that being \"stuck in the middle\" always fails.",
    claims: [
      { badge: "settled", claim: "Firms compete mainly by having lower costs than rivals or by offering something different that customers will pay more for, across a broad market or a narrow focus (Porter's generic strategies).", sources: ["osmCompetitive", "porterStrategy"] },
      { badge: "contested", claim: "Porter's prediction that firms which don't choose between low cost and differentiation are \"stuck in the middle\" and perform worse wasn't supported when the studies were combined; many successful firms mix the two.", sources: ["campbellHuntStrategy"] },
    ],
    idea: `Why would a customer choose Kōwhai over the café next door? Michael Porter's answer: a business earns above-average profits in one of a few ways, his [[generic-strategies|generic strategies]]:

• **Cost leadership**: lower costs than rivals, so it can charge less or earn more at the same price. A coffee cart with no seating and one person.
• **Differentiation**: something customers value and will pay more for: better coffee, better food, a nicer place, faster service. (The Economics course calls this [[economics:product-differentiation|product differentiation]].)
• **Focus**: either of these for a narrow group: a vegan café; coffee for one office park.

Porter also argued that a firm trying to do both, without being best at either, is "[[stuck-in-the-middle|stuck in the middle]]" and will do worse than firms that choose.

**That last claim is contested.** When the studies were combined in a meta-analysis, cost and difference did describe how firms compete, but the "stuck in the middle" prediction wasn't supported. Many successful businesses keep costs tight *and* offer something different. The useful lesson survives: know why customers choose you, and don't spend on things they don't value.`,
    example: {
      cafe: true,
      title: "Kōwhai's position",
      text: `Kōwhai isn't the cheapest coffee on the street, and doesn't try to be. Its difference: fast service at 8am for office workers, and fresh simple food for the weekend brunch crowd.

Kōwhai also keeps costs tight: Part 2's recipe costing, Part 5's rosters and stock. By Porter's original rule that's "the middle"; on the evidence, it's what most good small businesses do. The danger isn't mixing the two; it's spending on things (table service, an expensive fit-out) that its customers don't value.`,
    },
    breaks: `The generic strategies are broad categories: a description, not a recipe. They say little about how to build a difference or keep it when rivals copy. In a market of many similar small cafés, differences are easy to copy, which is why Economics' monopolistic competition predicts profits get competed away over time.`,
    mistakes: [
      "Competing on price without having lower costs.",
      "Claiming a difference (\"quality\") that customers can't see or don't value.",
    ],
    drills: ["mgmt-generic-strategy"],
  },
  {
    slug: "five-forces",
    title: "The five forces",
    icon: "🖐️",
    blurb: "Kōwhai's street: rivals, new entrants, substitutes, customers and suppliers.",
    claims: [
      { badge: "settled", claim: "An industry's profitability is shaped by five forces: rivalry among existing firms, the threat of new entrants, the threat of substitutes, and the bargaining power of buyers and of suppliers.", sources: ["osmFiveForces", "porterStrategy"] },
    ],
    interactive: "five-forces",
    idea: `Why are some industries more profitable than others? Porter's [[five-forces|five forces]] look at who can squeeze the profit out of a market:

• **Rivalry**: how hard existing competitors fight on price and offers.
• **New entrants**: how easily new businesses can join. Low [[economics:barriers-to-entry|barriers to entry]] mean any profit attracts competitors.
• **Substitutes**: other products that do the same job ([[economics:substitute|substitutes]]): office coffee machines, instant coffee, energy drinks.
• **Buyers' power**: how easily customers can push prices down or switch.
• **Suppliers' power**: how much suppliers can push their prices up. Few suppliers, or one that's hard to replace, means more power.

The stronger the forces, the harder it is to earn more than a normal return. It's the business-strategy version of the Economics course's market structures: cafés are close to [[economics:monopolistic-competition|monopolistic competition]], with many sellers, small differences and easy entry.

The forces don't say what to do, but they show where to look: build loyalty (weakens buyers), lock in a good lease (weakens the strongest supplier), offer what substitutes can't (a place to sit, a person who remembers your order).`,
    example: {
      cafe: true,
      title: "Kōwhai's street",
      text: `${FORCES.map((f) => `• **${f.name}** (${f.rating}/5): ${f.why}`).join("\n")}

Rivals and new entrants are the strongest forces: a typical café market. The supplier with real power is the landlord: there's only one building, and moving would cost the fit-out. (The ratings are a judgement, assumed for teaching.)`,
    },
    tryThis: [
      "Rate each force for Kōwhai's street. Which is strongest, and what could Kōwhai do about it?",
      "How would the ratings change if Kōwhai were the only café in a small town?",
    ],
    breaks: `The five forces describe an industry, not a single business: two cafés in the same street face the same forces and earn very different profits. Ratings are judgements, not measurements. And the framework is static: a new office block, a delivery app or a change in the lease market can shift the forces quickly.`,
    mistakes: [
      "Listing the forces without saying which one matters most, and what to do about it.",
      "Forgetting substitutes: the competition isn't only other cafés.",
    ],
    drills: ["mgmt-five-forces"],
  },
  {
    slug: "swot",
    title: "SWOT and other frameworks",
    icon: "🗂️",
    blurb: "Widely used, little evidence it improves decisions, and how to use it well anyway.",
    claims: [
      { badge: "contested", claim: "SWOT analysis is one of the most widely taught strategy tools, but there's little evidence it improves decisions; a study of company SWOTs found long, vague, unprioritised lists that nobody used afterwards.", sources: ["hillWestbrookSwot", "osmSwot"] },
    ],
    idea: `[[swot-analysis|SWOT]] lists a business's **S**trengths and **W**eaknesses (inside the business) and its **O**pportunities and **T**hreats (outside). It's simple, quick and everywhere: in textbooks, bank loan forms and workshops.

The evidence for it is thin. A study of UK manufacturers' SWOTs, many made with consultants, found the same problems every time:

• **Long lists**: over 40 points on average.
• **Vague words**: "good staff", "competition".
• **No priorities**: everything listed as equally important.
• **No checking**: claims were never tested.
• **No use**: nobody used the results in the later planning.

The authors called for a "product recall". There's no good evidence that SWOT, as usually done, leads to better decisions.

**If you use it anyway** (a bank may ask for one):

• Keep it to the three most important points in each box.
• Make each point specific and checkable: "Mia is our only fully trained barista", not "good staff".
• Link strengths to opportunities, and weaknesses to threats: what will you **do**?
• Turn it into actions with a name and a date, and check them later.

The same applies to other frameworks (PESTLE, the canvas, the matrix of the month): they're prompts for thinking, not evidence.`,
    example: {
      cafe: true,
      title: "Kōwhai's SWOT, done the useful way",
      text: `• **Strength**: fastest service on the street at 8am (measured: under 3 minutes). → **Opportunity**: two new office buildings open next year. **Action**: catering flyers to both, by March (Ben).
• **Weakness**: Mia is the only fully trained barista. → **Threat**: if she leaves, mornings collapse. **Action**: train Leo on the machine, 2 hours a week from now (Mia).
• **Threat**: the lease ends in four years. **Action**: negotiate a right of renewal this year (Aroha).

Three lines, each with an owner and a date: more use than forty bullet points.`,
    },
    breaks: `SWOT can be a useful conversation starter, especially in a team. The weak evidence is about SWOT as usually done (long, vague, unused lists), and there's little research either way on the careful version. Any framework is only as good as the thinking and the follow-up.`,
    mistakes: [
      "A list of forty vague points with no priorities.",
      "A SWOT with no actions, owners or dates.",
    ],
    drills: ["mgmt-fad-check"],
  },
  {
    slug: "growth",
    title: "Growth: a second site, catering, wholesale",
    icon: "🌱",
    blurb: "Contribution and capacity first; the funding decision links to the Finance course.",
    claims: [
      { badge: "settled", claim: "Growth options should be judged on the extra contribution they bring, the extra fixed costs and investment they need, and whether existing capacity can absorb them; growth also strains cash, systems and people.", sources: ["oseGrowth", "osRelevant"] },
    ],
    interactive: "growth",
    idea: `Growth isn't automatically good. Each option should pass the same tests as Part 3's decisions:

• **Extra contribution**: extra sales × the margin on *those* sales (often different from the café's average: wholesale prices are lower).
• **Extra fixed costs**: staff, rent, a van, the depreciation on new equipment.
• **Capacity**: can the existing kitchen, machine and people absorb the extra work? Using spare capacity (an empty oven in the afternoon) is cheap; building new capacity (a second site) is expensive.
• **Investment and payback**: money needed up front ÷ extra profit a year = years to pay back.
• **Risk**: what if the extra sales come in at half the forecast? Each option has its own break-even.

Then the less countable costs: growth eats cash before it makes it (stock, equipment, wages before sales), stretches systems that worked at one size, and takes the owners' time away from what made the first café work.

How to fund it (a loan, the owners' money, a new shareholder) is a finance decision: the planned Business finance course covers it.`,
    example: {
      cafe: true,
      title: "Three ways for Kōwhai to grow",
      text: `• **More catering**: ${$0(cat.sales.start)} of extra sales at a ${pc(cat.ratio, 1)} margin, less ${$0(cat.fixed)} of extra fixed costs = **${$0(catR.profit)}** a year; break-even ${$0(catR.breakEven)} of sales; pays back the ${$0(cat.invest)} in about **${catR.payback.toFixed(1)} years**. It uses the quiet afternoon kitchen.
• **Wholesale baking**: ${$0(whole.sales.start)} of sales at only ${pc(whole.ratio, 0)} (wholesale prices), less ${$0(whole.fixed)} for a baker = **${wholeR.profit < 0 ? `a loss of ${$0(-wholeR.profit)}` : $0(wholeR.profit)}**. It needs ${$0(wholeR.breakEven)} of sales to break even.
• **A second site**: ${$0(second.sales.start)} of sales at ${pc(second.ratio, 0)}, less ${$0(second.fixed)} of fixed costs = **${$0(secondR.profit)}** a year; break-even ${$0(secondR.breakEven)}; the ${$0(second.invest)} fit-out pays back in about **${secondR.payback.toFixed(1)} years**, if the sales come.

Catering is the safe first step: small, using spare capacity. The second site makes most if it works, and needs ${pc(secondR.breakEven / second.sales.start, 0)} of its hoped-for sales just to break even. (All figures assumed.)`,
    },
    tryThis: [
      "Move each option's sales down to half the forecast. Which still makes money?",
      "Find the sales at which wholesale baking breaks even. Is that realistic for an afternoon baker?",
    ],
    breaks: `The margins and fixed costs here are estimates, and growth options are where optimism does the most damage. Payback ignores the time value of money (the finance course covers discounting) and what happens after payback. And the owners' time is the scarcest resource of all: a second site can make the first one worse.`,
    mistakes: [
      "Judging growth by extra sales instead of extra profit.",
      "Using the café's average margin for sales that earn a lower one (wholesale, discounts, delivery apps).",
    ],
    drills: ["mgmt-growth"],
  },
  {
    slug: "risk-and-scenarios",
    title: "Risk and scenarios",
    icon: "🌦️",
    blurb: "A risk register and three scenarios for year 3.",
    claims: [
      { badge: "settled", claim: "Risk management identifies what could go wrong, rates each risk by likelihood and impact, and plans responses (avoid, reduce, insure or accept); scenario planning tests plans against several possible futures rather than one forecast.", sources: ["oseRisk"] },
    ],
    interactive: "scenarios",
    idea: `A budget (Part 4) is one forecast. The future may be worse, or better, or just different. Two simple tools help.

A [[risk-register|risk register]] lists what could go wrong, and for each:

• **Likelihood**: how probable, from 1 (rare) to 5 (likely).
• **Impact**: how bad, from 1 (minor) to 5 (could close the business).
• **Score**: likelihood × impact, to decide what to deal with first.
• **Response**: avoid it, reduce it, insure it, or accept it, and who's responsible.

[[scenario-planning|Scenario planning]] writes a few stories about the future (a downturn, a steady year, a boom) and works out the numbers for each. The point isn't to guess which will happen. It's to see:

• whether the business survives the bad one (the margin of safety, Part 3),
• what you'd do in each, decided calmly in advance,
• and which early signs (leading indicators, Part 6) would tell you which story is unfolding.`,
    example: {
      cafe: true,
      title: "Kōwhai's year 3",
      text: `Starting from year 2's actual results (sales ${$0(Y2.sales)}, a ${pc(Y2.ratio)} contribution margin, ${$0(Y2.fixed)} of fixed costs, profit ${$0(Y2.profit)}):

• **${SCENARIOS[0].name}**: profit falls to **${$0(down.profit)}**; the margin of safety shrinks to ${pc(down.marginOfSafetyRatio)}.
• **${SCENARIOS[1].name}**: profit **${$0(base.profit)}**.
• **${SCENARIOS[2].name}**: profit **${$0(up.profit)}**: slightly *less* than the steady year, because the extra sales need an extra barista. More sales isn't always more profit.

The top three risks by score: ${topRisks.map((r) => `${r.risk.toLowerCase()} (${r.likelihood} × ${r.impact} = ${r.likelihood * r.impact})`).join("; ")}. (The scenarios and risk ratings are assumed.)`,
    },
    tryThis: [
      "Pick the downturn. How far could sales fall before Kōwhai makes a loss?",
      "Sort the risks by score. Which one would you deal with this month?",
    ],
    breaks: `Scenarios are stories, and the real future often isn't one of them (few planned for a pandemic). Likelihood and impact scores are guesses that look precise once written down. Big, rare risks get underrated because they've never happened to you. Insurance and a cash buffer help with the risks no one thought of.`,
    mistakes: [
      "Planning only for the expected year.",
      "A risk register that's written once and never reviewed.",
    ],
    drills: ["mgmt-scenario"],
  },
  {
    slug: "business-survival",
    title: "Why small businesses fail (and survive)",
    icon: "🏁",
    blurb: "New Zealand business survival rates from Stats NZ, and why closing isn't always failing.",
    claims: [
      { badge: "mostly", claim: "Most new businesses close within ten years: of NZ enterprises born in 2015, 44% were still operating after five years and 27% after ten; hospitality was a little lower (40% and 23%). But closure isn't the same as failure: in US data, about a third of owners of closed businesses said they were successful when they closed.", sources: ["statsNzSurvival", "headdClosure"] },
    ],
    interactive: "survival",
    idea: `How likely is a new café to last? [[business-survival-rate|Survival rates]] from Stats NZ follow every enterprise born in a year and count how many are still operating in each later year.

For businesses born in 2015:

• After **one year**: 84% of all new enterprises were still going (86% in accommodation and food services).
• After **five years**: 44% (hospitality 40%).
• After **ten years**: 27% (hospitality 23%).

So most new businesses close within ten years, and hospitality does a little worse than average, though not dramatically.

**Closing isn't always failing.** Owners retire, sell, move or find something better. In US data, about a third of the owners of businesses that closed said the business was **successful** when it closed. Survival statistics count all closures alike.

What helps a café last? The evidence is patchy and hard to separate from luck, but the themes match this course: enough cash to survive the slow start and the bad months; knowing break-even and the margin of safety (Part 3); keeping prime cost under control (Part 6); a lease that doesn't trap you; and people who stay (Part 7).`,
    example: {
      cafe: true,
      title: "Kōwhai's odds",
      text: `If Kōwhai's chances matched the average NZ hospitality business born in 2015, it would have about a **${SURVIVAL.hospitality[4]}%** chance of still trading after five years, and **${SURVIVAL.hospitality[9]}%** after ten.

But averages include businesses that never had a plan, a budget or a margin of safety. Kōwhai made a profit in its first year (${$0(YEAR.profit)} before tax) with a margin of safety of about ${pc(CVP.marginOfSafetyRatio, 0)} (Part 3): better placed than many. The real risks are the ones in its risk register, not the average.`,
    },
    tryThis: [
      "Compare hospitality with all industries. When does the gap open up?",
      "Read the five-year survival rate. Out of 100 cafés opening this year, how many would you expect in five years?",
    ],
    breaks: `Survival statistics count enterprises, not owners: a café sold to a new owner may count as a death and a birth. They include every kind of business in an industry, from food trucks to hotels. They're provisional and revised. And they describe the past: the 2015 cohort lived through COVID-19, which hit hospitality hard.`,
    mistakes: [
      "Reading every closure as a failure.",
      "Treating the average survival rate as your own odds, whatever you do.",
    ],
    drills: ["mgmt-survival"],
  },
  {
    slug: "spotting-fads",
    title: "How to spot a management fad",
    icon: "🔎",
    blurb: "The checks: evidence, who's selling it, and what it costs to try.",
    claims: [
      { badge: "mostly", claim: "Popular management techniques spread partly as fashion: large firms associated with them were more admired and paid their chief executives more, but didn't perform better economically.", sources: ["stawBandwagons"] },
    ],
    interactive: "fad-check",
    idea: `Every year brings a new [[management-fad|management idea]]: a method, a framework, a book, an app. Some are useful; many fade. A study of large US firms found that those associated with popular techniques of the time were more admired and paid their bosses more, but didn't perform better. Fashion rewards adopting an idea, whether or not it works.

This course has put an evidence badge on every topic. You can do the same with any new idea, using six questions (like the Economics course's guide to reading an economics argument):

• **What's the evidence?** Success stories are chosen because they worked. Look for a comparison: did similar businesses that didn't adopt it do worse? Was there a randomised test (like the scheduling and management-practices experiments)?
• **Who's selling it?** A consultant, an author or a software company may be right, but has a reason to say so.
• **Does it claim to work everywhere?** Most real effects depend on the setting (Part 5's lean evidence, Part 4's budgeting surveys).
• **Is there a plausible reason it would work here?** Can you say *how* it would change what happens in your café?
• **What does it cost to try, and can you undo it?** Try small, for a set time, in one part of the business.
• **How will you know if it worked?** Decide the measure before you start, and compare with before (Part 6).

An idea that fails these checks may still be worth trying, if it's cheap and reversible. The checks are about not betting the business on it.`,
    example: {
      cafe: true,
      title: "A consultant's \"Service Excellence System\"",
      text: `A consultant offers Kōwhai a "proven six-step Service Excellence System" for $4,000, with testimonials from twelve happy cafés.

Running the checks: the evidence is testimonials (no comparison); the seller profits; it claims to work for "any hospitality business"; the steps are mostly things this course covers (measure the wait, train on the machine, pair targets); it costs about 6% of a year's profit and can't be tried in part; and there's no measure of success in the offer.

Aroha's alternative: take the two ideas that make sense (time the 8am queue; a 15-minute huddle before the rush), try them for six weeks, and compare the dashboard with the six weeks before.`,
    },
    tryThis: [
      "Pick an idea and work through the six checks. How many does it pass?",
      "Which check would have caught the balanced scorecard's mixed results, or Maslow's hierarchy?",
    ],
    breaks: `The checks can make you too sceptical: every good idea was new once, and most management practices have never been tested with a randomised trial. Small businesses can't wait for perfect evidence. The aim is to match the size of the bet to the strength of the evidence, not to refuse anything untested.`,
    mistakes: [
      "Adopting an idea because successful firms use it (they may succeed despite it).",
      "Trying something new without deciding beforehand how you'll judge it.",
    ],
    drills: ["mgmt-fad-check", "mgmt-claim-check"],
  },
];
