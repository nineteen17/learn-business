import type { Topic } from "./course";
import { KIWISAVER, MINIMUM_WAGE } from "@/lib/nz/rates";

/* NZ rates come from lib/nz/rates.ts, so a rate change updates these pages too */
const nzd = (n: number) => `$${n.toFixed(2)}`;
const MIN = nzd(MINIMUM_WAGE.adult);
const KS = `${+(KIWISAVER.employerMinimum * 100).toFixed(2)}%`;

/** Part 6 · Labour, inequality and market failure */
export const TOPICS_6: Topic[] = [
  {
    slug: "labour-markets",
    title: "Labour demand and supply; wages",
    icon: "👷",
    blurb: "Why a business hires one more person, and what sets the wage.",
    claims: [
      { badge: "settled", claim: "A firm hires workers up to the point where the value of what the next worker adds equals the wage; labour demand is that value, labour supply the wage needed to attract each extra worker, and in a competitive labour market the wage settles where they meet.", sources: ["mankiwFactors", "coreWageSetting"] },
    ],
    interactive: "labour",
    tryThis: [
      "Raise the demand for baristas: the wage and the number employed both rise.",
      "Add more people wanting barista work (students arriving in February): more are employed, but the wage falls.",
    ],
    idea: `Labour is bought and sold like other things, with two twists: the "product" is a person's time and effort, and the buyer is the business.

**Why a business hires.** Not out of kindness, and not because it has a budget to fill. It hires one more person when what that person adds is worth more than they cost. Economists call what they add the [[value-of-marginal-product|value of the marginal product]]:

• the [[marginal-product|marginal product]]: the extra output the next worker produces;
• times what each unit of output brings in.

Because of [[diminishing-returns|diminishing returns]] (Part 3), each extra worker adds less than the one before. So the value of the next worker falls as a firm hires more, and that falling line is the firm's [[labour-demand|demand for labour]]. A business hires until the value of the next worker falls to the wage.

**Who wants to work.** [[labour-supply|Labour supply]] is how many people want the work at each wage. A higher wage draws people from other jobs, from study, or from time at home, so supply slopes up.

**Where the wage settles.** With many employers competing for workers, the wage settles where supply meets demand, just like any other price (Part 2). That gives the two big forces on pay:

• **Demand for labour rises** when workers produce more (better machines, skills, organisation) or what they make sells for more. Wages rise. This is why pay follows productivity over the long run.
• **Supply of labour rises** when more people want that work (students arriving, migration, a closed factory nearby). Wages fall, or rise more slowly.`,
    example: {
      cafe: true,
      title: "Hiring for Kōwhai's morning rush",
      text: `Part 3's model café makes 40 coffees an hour with one barista on the machine, 90 with two, 120 with three, 135 with four and 140 with five. So the extra coffees from each barista are 40, 50, 30, 15 and 5.

Say each coffee brings in $5.00 before GST, and about 30% of that goes on beans, milk and the cup (Kōwhai's cost of sales ÷ sales). Each coffee leaves about **$3.50**. The value of each extra barista in the rush:

• 1st: 40 × $3.50 = $140 an hour
• 2nd: 50 × $3.50 = $175
• 3rd: 30 × $3.50 = $105
• 4th: 15 × $3.50 = $52.50
• 5th: 5 × $3.50 = $17.50

A barista-hour costs Kōwhai about **$28.99**: Mia's $26, plus ${KS} employer KiwiSaver and 8% holiday pay. So in the rush it's worth having **four** on: the fourth adds $52.50 for $28.99, but a fifth would add $17.50 for the same cost.

At 3pm, with a handful of customers, even the second barista adds almost nothing: the constraint is customers, not the machine. That's why cafés roster heavily for the rush and lightly after it. (The coffee price is an assumed figure; the wage and cost share are Kōwhai's.)`,
    },
    breaks: `The model treats a wage like any other price. Real labour markets are different in ways that matter:

• **Wages are slow to change.** Pay is set in contracts and reviewed yearly; cutting it hurts morale (CORE builds a whole model on employers paying above the lowest acceptable wage so people work hard).
• **Finding a job takes time.** Workers and jobs have to find each other, which gives employers some power over wages (the next topic).
• **Workers aren't identical.** Skills, experience and reliability differ, and they're hard to see in advance (Part 4's hidden information).
• **Bargaining matters.** Unions, collective agreements and laws such as the minimum wage set pay as well as supply and demand.

The core still holds: what a worker adds is what makes hiring worthwhile, and pay rises over time mostly because workers produce more.`,
    mistakes: [
      "Thinking a business hires based on how much work there is to do. It hires while the next person adds more than they cost.",
      "Using the average worker's output. The decision is about the next worker, who usually adds less than the average.",
    ],
    drills: ["econ-vmp", "econ-labour-shift"],
  },
  {
    slug: "monopsony",
    title: "Employers with power over wages (monopsony)",
    icon: "🏔️",
    blurb: "When one employer, or a few, can pay less by hiring fewer, and why the textbook minimum-wage prediction can fail.",
    claims: [
      { badge: "settled", claim: "An employer with power over wages (monopsony) hires fewer workers and pays a lower wage than competing employers would, because hiring one more means raising the wage for all.", sources: ["coreEmployerPower", "mankiwFactors"] },
      { badge: "mostly", claim: "Many real employers have considerable wage-setting power, not just single-employer towns; how much varies by market, and how to measure it is still debated.", sources: ["manningMonopsony"] },
    ],
    interactive: "minimum-wage",
    tryThis: [
      "Start with one big employer and no minimum: note the wage and the number employed, and compare them with many employers.",
      "Raise the minimum wage a dollar at a time from $24: employment rises at first, peaks at the competitive wage, then falls.",
    ],
    idea: `A monopoly is a market with one seller. A [[monopsony|monopsony]] is a market with one **buyer**. In labour markets that means one employer, or a few, that workers can't easily get away from. (The word was coined by the economist Joan Robinson in the 1930s.)

Why it matters: to hire one more worker, a monopsony has to offer a higher wage, and (usually) pay that higher wage to everyone doing the same job. So the next worker costs more than their own wage: the [[marginal-cost-of-labour|marginal cost of labour]] includes the raise for everyone else.

So it stops hiring earlier than competing employers would. The result:

• **fewer workers employed**;
• a **lower wage**, below the value of what the last worker adds;
• and a [[deadweight-loss|deadweight loss]]: jobs that would be worth more than the wage someone would take, that never exist.

It's the mirror image of monopoly, which sells less at a higher price.

**It isn't only company towns.** Modern research finds employers have some power over wages in many markets, because:

• **changing jobs takes time and money**: searching, moving, losing seniority;
• **jobs differ**: hours, location, the boss and the commute all matter, so workers don't leave for a slightly better wage elsewhere;
• **few employers nearby** for specialised skills, in small towns, or because of non-compete clauses.

A sign of wage-setting power: when a firm cuts its pay a little, few of its workers quit. In a perfectly competitive market they would all leave.`,
    example: {
      title: "The ski town",
      text: `Picture a ski town where one company runs the ski field, the lodge and every café. It's the only employer for baristas for miles.

In the model, if baristas could choose among many employers, 30 would be employed at $28 an hour. The one company instead hires **20 at $24**. To get a 21st barista it would have to raise everyone's wage, and on its numbers that isn't worth it.

Now a minimum wage of $26 is introduced. The company can't pay $24 any more. But now that it pays $26 whether it hires 20 or 25, hiring more no longer pushes the wage up for everyone, so it hires up to the **25** people willing to work at $26. The minimum wage has raised pay **and** jobs.

Push the minimum above $28, though, and jobs fall: each barista then costs more than their value to the company. (A model with made-up numbers.)`,
    },
    breaks: `The pure monopsony model (one employer) is rare. The modern version is about degrees of power, which is harder to see and measure: studies estimate it from how many workers quit when pay changes, and the estimates vary a lot by industry and place. Some of what looks like monopsony may be workers choosing jobs for other reasons (a short commute, flexible hours), which also lets employers pay less but isn't the same as a market failure. And the remedy matters: a minimum wage helps only in the range shown; competition law (blocking mergers of big employers, banning no-poach agreements) and making it easier to change jobs address the cause.`,
    mistakes: [
      "Thinking monopsony only means a single employer. A few employers, or high costs of switching jobs, give employers wage-setting power too.",
      "Thinking a minimum wage always raises jobs under monopsony. Only up to the competitive wage; above that it costs jobs here too.",
    ],
    drills: ["econ-labour-model", "econ-monopsony"],
  },
  {
    slug: "minimum-wage",
    title: "Minimum wage: what happens to jobs?",
    icon: "⚖️",
    blurb: "A genuinely contested question: each view, and the evidence for it, including New Zealand's.",
    claims: [
      { badge: "settled", claim: "A minimum wage set far enough above what workers' output is worth reduces employment; a minimum below the wage already paid has no effect.", sources: ["coreMinimumWage", "mankiwEarnings"] },
      { badge: "contested", claim: "How much moderate minimum wage rises cost in jobs: some studies find little or no job loss, others a clear loss, concentrated among the young and least skilled; surveyed economists are split.", sources: ["cardKrueger", "cengizMinimum", "neumarkShirley", "clarkMinimum2015", "clarkMinimum2021"] },
      { badge: "mostly", claim: "New Zealand's large 2001 youth minimum wage rise showed no robust job losses for teenagers, though possibly some effect on study and unemployment.", sources: ["hyslopStillman"] },
    ],
    interactive: "minimum-wage",
    tryThis: [
      "Switch to many employers and set a minimum above $28: employment falls and a gap opens between people wanting work and jobs.",
      "Switch to one big employer and try the same minimums: up to $28 employment rises instead.",
    ],
    idea: `A [[minimum-wage|minimum wage]] is a legal [[price-floor|price floor]] for labour. In New Zealand the adult minimum is **${MIN} an hour** from ${MINIMUM_WAGE.from} (up from ${nzd(MINIMUM_WAGE.previousAdult)}), with starting-out and training rates of ${nzd(MINIMUM_WAGE.startingOut)} (${Math.round(MINIMUM_WAGE.youthShare * 100)}% of the adult rate). It's reviewed every year.

Everyone agrees on two things:

• it **raises pay** for the workers who keep their jobs;
• set **high enough**, it **costs jobs**. Nobody thinks a $60 minimum would leave employment unchanged.

The disagreement is about the range that actually gets chosen. This is a 🔴 topic: here are the main positions and the evidence for each.

**1. The competitive model: moderate rises cost some jobs.** With many employers, a minimum above the market wage makes each worker cost more than the last one hired adds, so firms hire fewer people, cut hours, or substitute machines (self-service kiosks). The people who lose are those with the least experience. **Evidence:** reviewing the US studies, Neumark and Shirley (2022) found a clear majority of estimates negative, strongest for teenagers and the least-educated.

**2. The monopsony view: moderate rises can cost few or no jobs.** If employers have power over wages (the last topic), a minimum can raise pay without cutting jobs, and even add some. **Evidence:** Card and Krueger (1994) compared fast-food restaurants in New Jersey, which raised its minimum, with neighbouring Pennsylvania, which didn't, and found no fall in jobs. Cengiz and colleagues (2019) studied 138 US state rises and found the number of low-wage jobs essentially unchanged five years later.

**3. Firms adjust in other ways.** Even without fewer jobs, the cost goes somewhere: slightly higher prices, lower profits, fewer hours or extras, less staff turnover (which saves on hiring and training), or more effort asked of each worker.

**What surveyed economists say.** Asked in 2015 whether a $15 US minimum by 2020 would substantially lower employment for low-wage workers, the Clark Center's panel split three ways: 34% agreed, 37% were uncertain, 29% disagreed. In 2021, asked whether a $15 federal minimum would lower employment in many states, 50% agreed and 16% disagreed. Many said small rises from a low level do little harm, but very large ones are untested.

**New Zealand's own evidence.** In 2001 New Zealand raised 18–19 year-olds to the adult minimum (a 69% rise for them) and lifted the 16–17 rate by 41% over two years. Hyslop and Stillman (2007) found no robust evidence of lost jobs or hours for teenagers compared with young adults, but some evidence of lower enrolment in education and more unemployment, depending on the method. MBIE's annual minimum wage reviews estimate how many jobs each option might restrain, and the government weighs that against the pay gains. That weighing is a normative choice (Part 1), which is why governments of different colours set different rates on the same advice.`,
    example: {
      cafe: true,
      title: "Kōwhai's rosters after a rise",
      text: `Kōwhai pays Mia $26 and Leo, a casual kitchen hand, $24.50, both above the ${MIN} minimum. So a rise to $24.50 changes nothing for Kōwhai directly.

Suppose instead the minimum rose to **$25.50**. Leo's rate must rise $1 an hour. With ${KS} employer KiwiSaver and the 8% holiday pay he gets as a casual, each hour costs Kōwhai about **$1.12** more. Mia's pay is still above the minimum, but the gap between her and Leo shrinks, so Aroha may feel she should raise Mia's too ("spillover", which studies do find).

What can Aroha do? The positions above predict different answers:

• **Fewer hours**: trim Leo's quietest shifts (the competitive model's prediction for some employers).
• **Higher prices**: add 10c to a coffee. Every café on the street faces the same rise, so customers have nowhere cheaper to go.
• **Lower profit**: absorb it.
• **Lower turnover**: better-paid staff stay longer, which saves on hiring and training.

Most real businesses do a bit of each. Which mix dominates, across the whole economy, is what the evidence argues about. (The $25.50 is a made-up example, not a forecast.)`,
    },
    breaks: `Each study answers a narrow question: one rise, in one place, for one group, over a few years. Results may not carry over to a much bigger rise, a different country, or the long run (when firms can redesign jobs or automate). Measuring the effect is genuinely hard: places that raise minimum wages are often places where wages and jobs were already growing, and researchers disagree about how to choose a fair comparison. The size of the rise relative to typical local pay matters more than the dollar figure. And "jobs" isn't the only outcome: hours, prices, profits, staff turnover and who gets hired all move too.`,
    mistakes: [
      "Thinking economists agree a minimum wage always costs jobs, or that it never does. Both views have serious evidence; the disagreement is about moderate rises.",
      "Treating the debate as purely about evidence. How to weigh higher pay for many against fewer jobs for some is a value judgement.",
    ],
    drills: ["econ-minimum-wage", "econ-labour-model"],
  },
  {
    slug: "human-capital",
    title: "Human capital and education",
    icon: "🎓",
    blurb: "Why skills raise pay, why some jobs pay more for being unpleasant, and what qualifications signal.",
    claims: [
      { badge: "settled", claim: "Education and training build human capital that raises workers' productivity and pay; wages also differ to compensate for job characteristics (compensating differentials), and qualifications can signal ability as well as build it.", sources: ["mankiwEarnings", "coreWageSetting"] },
    ],
    idea: `Why does a surgeon earn more than a barista? The labour market answer is that what each person adds is worth different amounts, and the supply of people who can do each job differs. Three ideas explain most of the gaps.

**Human capital.** [[human-capital|Human capital]] is the skills and knowledge people build through education, training and experience. Like a machine (physical capital), it costs something to build (fees, and the wages given up while studying) and pays off later in higher productivity. Higher productivity means a higher value of the marginal product, so employers will pay more. Pay rises with education and experience in every country's data.

**Compensating differentials.** Some jobs pay more because they're worse to do: night shifts, danger, isolation, dirty work. Others pay less because they're pleasant or meaningful. A [[compensating-differential|compensating differential]] is the extra pay needed to attract people to a less pleasant job.

**Signalling.** A qualification may raise pay partly because it **shows** something employers can't see: that the person is able, organised and persistent enough to finish it ([[signalling|signalling]], Part 4). The two explanations aren't exclusive: a degree can both build skills and signal them.

Other things also affect pay: luck, bargaining power, unions and minimum wages, who you know, and discrimination (paying people differently for the same work because of who they are, which is both unlawful and, in a competitive market, costly to the employer who does it).`,
    example: {
      cafe: true,
      title: "Mia's barista course",
      text: `Mia is thinking of a part-time coffee course and later a hospitality management diploma.

• **The cost**: the fees, plus the evenings she can't pick up extra shifts.
• **The payoff**: if it makes her a faster, better barista and later a café manager, she adds more, and a café can afford to pay her more. Kōwhai already pays her $26 against a ${MIN} minimum, partly because she's skilled and reliable.

There's a signalling side too. A café hiring a manager can't easily see who is good at rosters, stock and staff. A diploma tells them she put in the work, which is worth something even if some of what she learns she already knew.

And compensating differentials: if a café offered her a role that started at 5am, she'd expect more per hour for it.`,
    },
    breaks: `How much of education's payoff is skill and how much is signalling is debated, and it matters: if it's mostly signalling, more education raises the pay of those who get it but not the economy's output. Measuring the true effect of education is hard because the people who study longer may be different to begin with (more able, better connected). Studies that use natural experiments (changes to the school leaving age, for example) still find substantial returns. And earnings depend on more than human capital: two equally skilled people can earn very different amounts depending on their employer, industry, location and bargaining power.`,
    mistakes: [
      "Thinking higher pay always means harder work. Pay reflects how much the work adds and how many people can do it, not effort alone.",
      "Treating human capital and signalling as rivals where only one can be right. A qualification usually does some of both.",
    ],
    drills: ["econ-pay-gaps"],
  },
  {
    slug: "inequality",
    title: "Inequality: measurement and causes",
    icon: "📊",
    blurb: "How inequality is measured (settled), why it rose in many countries (mostly agreed), and what to do (values).",
    claims: [
      { badge: "settled", claim: "Inequality is measured with tools such as the Lorenz curve, the Gini coefficient and income shares; results depend on whether income or wealth, before or after taxes and transfers, and households or individuals are measured.", sources: ["coreInequality", "mankiwInequality"] },
      { badge: "mostly", claim: "Technological change that favours some skills is one of the leading causes of rising earnings inequality in rich countries since about 1980, alongside trade, institutions (unions, minimum wages, tax) and growth at the very top; the weight of each is debated, and differences between countries show institutions matter.", sources: ["clarkInequality", "hoffmannInequality"] },
    ],
    idea: `**Measuring it (🟢).** Inequality is about how unevenly income or wealth is shared. The main tools:

• **Income shares**: the share of all income that goes to the top 10% (or 1%), or the bottom 20%.
• **Ratios**: for example, the income of a household at the 90th percentile divided by one at the 10th.
• The [[lorenz-curve|Lorenz curve]]: line everyone up from poorest to richest, and plot what share of total income the bottom 10%, 20%, 30%… receive. With perfect equality it's a straight diagonal; the more it sags below, the more unequal.
• The [[gini-coefficient|Gini coefficient]]: the gap between the diagonal and the Lorenz curve, as a number from 0 (everyone has the same) to 1 (one person has everything).

Always check **what** is measured. Wealth is far more unequal than income. Income after [[income-redistribution|taxes and transfers]] (benefits, Working for Families) is less unequal than before. Household figures differ from individual ones, and housing costs change the picture again.

**Causes (🟡).** Pay inequality rose in many rich countries from about 1980. The main explanations economists give:

• **Technology** that raises the value of some skills and replaces routine work: the leading single explanation in economist surveys.
• **Trade**: competition from imports hit some industries and towns hard (Part 2).
• **Institutions**: fewer union members, minimum wages falling behind, lower top tax rates.
• **The very top**: since 2000 much of the change is at the top, including income from capital.

Inequality didn't rise everywhere at the same rate (fast in the UK, Germany and the US; little in France), so technology alone can't explain it: each country's institutions shape the outcome.

**What to do about it** is mostly a normative question (Part 1): how much equality to trade for how much else. Evidence helps (how much a tax changes work and saving, what transfers do for children), but values decide.`,
    example: {
      title: "Reading a Lorenz curve",
      text: `Imagine a town of five households, each a fifth of the people, with incomes of $20,000, $40,000, $60,000, $80,000 and $200,000. Total: $400,000.

• The bottom fifth gets $20,000 ÷ $400,000 = **5%** of all income.
• The bottom two-fifths together get $60,000 = **15%**.
• The bottom three-fifths, **30%**; four-fifths, **50%**.
• So the top fifth gets **50%** on its own.

Plotted, those points (20% of people with 5% of income, 40% with 15% and so on) make the Lorenz curve, bending well below the equality line. If the richest household paid $40,000 more in tax and it went to the poorest (incomes now $40,000, $60,000, $60,000, $80,000 and $160,000), the cumulative shares would become 10%, 25%, 40%, 60% and 100%: the curve moves towards the diagonal and the Gini falls. (Made-up figures.)`,
    },
    breaks: `Snapshot measures miss movement: a student on a low income this year may be a high earner in ten. Lifetime inequality is lower than one year's. Income measures can miss things that matter: home production, the value of public services, and wealth held as housing or businesses. Survey data under-count the very top, which is why researchers also use tax records, and the two can disagree. And a rise in inequality can come with everyone getting richer (the top faster) or with the bottom falling behind in real terms, which are very different situations.`,
    mistakes: [
      "Comparing a wealth figure with an income figure. Wealth is much more unequal, so they can't be compared directly.",
      "Treating \"inequality is too high\" as a finding. How high is measurable; whether it's too high is a judgement.",
    ],
    drills: ["econ-income-share"],
  },
  {
    slug: "externalities",
    title: "Externalities",
    icon: "🏭",
    blurb: "Costs and benefits that fall on people outside the deal, and why markets get them wrong.",
    claims: [
      { badge: "settled", claim: "When a production or consumption decision imposes costs (or benefits) on others that the decision-maker doesn't bear, a market produces too much of the harmful thing (or too little of the beneficial one): total surplus is lower than it could be.", sources: ["corePollution", "mankiwExternalities"] },
      { badge: "settled", claim: "If property rights are clear and bargaining is cheap, the people affected can sometimes negotiate an efficient outcome themselves (the Coase theorem); with many people affected, bargaining usually fails.", sources: ["coreBargaining", "mankiwExternalities"] },
    ],
    interactive: "externality",
    tryThis: [
      "Raise the harm per batch: the full-cost line moves up and the deadweight loss grows.",
      "Set the harm to zero: the market's output is then the best one.",
    ],
    idea: `Part 2 showed that a competitive market makes everything worth making and nothing else. That rests on an assumption: everyone affected by a trade is part of it. When others are affected too, the result is wrong.

An [[externality|externality]] is a cost or benefit that falls on someone outside the deal, who isn't paid or doesn't pay for it.

• A [[negative-externality|negative externality]] harms others: pollution, noise, congestion, antibiotic resistance from over-use. The decision-maker ignores that cost, so the market makes **too much**.
• A [[positive-externality|positive externality]] benefits others: vaccination (it protects the people around you too), research others can build on, a well-kept garden. The decision-maker ignores that benefit, so the market makes **too little**.

On a graph, the producer decides on its **private cost**. The **social cost** (or full cost) is the private cost plus the harm to others. The best output is where the value to buyers equals the full cost; the market produces more than that, and each extra unit costs society more than it's worth. That gap is a [[deadweight-loss|deadweight loss]], a [[market-failure|market failure]].

**Can the people involved sort it out themselves?** Sometimes. Ronald Coase showed that if it's clear who has the right (to pollute, or to clean air) and bargaining is cheap, the two sides can negotiate to the efficient outcome, whoever holds the right; the right only decides who pays whom. This is the [[coase-theorem|Coase theorem]]. It works for a café and one neighbour. It fails for a river with thousands of downstream users, or a climate with billions: there are too many people to bargain, and each hopes others will.`,
    example: {
      cafe: true,
      title: "Kōwhai's late-night neighbour",
      text: `Aroha is thinking about Friday night music sessions. They'd bring in about $400 of profit a night. But a neighbour above the café, who starts work at 6am, would lose sleep. That's a negative externality: a cost Kōwhai doesn't pay unless something makes it.

Coase's point: the outcome depends on what it's worth to each side, and talking can find it.

• If the sessions are worth $400 to Kōwhai and the lost sleep is worth (say) $150 a night to the neighbour, it's efficient to have the music. Kōwhai might pay for double glazing, or a night away now and then, and both are better off.
• If the lost sleep is worth $600, it's efficient not to have them, or to finish at 9pm.

Who holds the right (council noise rules) decides who pays whom, but with cheap bargaining they end up at the same efficient choice. Now picture the noise reaching fifty flats: bargaining with fifty people is hard, which is why councils set noise rules instead. (The dollar figures are made up.)`,
    },
    breaks: `The harm is often hard to measure in dollars: what is a night's sleep worth, or a swimmable river? Valuations are estimates, and reasonable people disagree. Many externalities cross borders and generations (climate change), so the people harmed can't take part in any bargain. The Coase result needs low bargaining costs and clear rights, which are rare. And not every annoyance is a market failure worth fixing: if the cost of fixing it is bigger than the harm, leaving it is the efficient choice.`,
    mistakes: [
      "Thinking an externality means someone is behaving badly. The polluter is just ignoring a cost nobody makes them pay.",
      "Thinking the fix is to stop the harmful activity entirely. The efficient amount of pollution is usually not zero: it's where the benefit of one more unit equals its full cost.",
    ],
    drills: ["econ-externality-kind", "econ-externality-loss"],
  },
  {
    slug: "fixing-externalities",
    title: "Fixing externalities: taxes, trading, rules",
    icon: "🧰",
    blurb: "Make polluters pay: a tax, a cap with trading, or rules. New Zealand's emissions trading scheme.",
    claims: [
      { badge: "settled", claim: "A tax per unit equal to the harm (a Pigouvian tax), or a cap with tradeable permits, makes polluters count the harm and gets the efficient output at the lowest total cost, because cuts are made where they're cheapest; rules can work but usually cost more for the same cut.", sources: ["coreFixes", "mankiwExternalities", "clarkCarbon"] },
      { badge: "mostly", claim: "A carbon price is broadly agreed to be the most cost-effective main tool against climate change, but the right level is debated (one major commission put it at US$40–80 a tonne by 2020 and US$50–100 by 2030), as is how much to rely on it alongside other policies.", sources: ["carbonCommission", "clarkCarbon"] },
    ],
    interactive: "pollution-fix",
    tryThis: [
      "With the tax, set it equal to the harm ($200): the deadweight loss disappears.",
      "Switch to a cap and set it at 300 batches: the permit price comes out at $200, the same as the right tax.",
      "Set the tax too high ($400): now too little is made, and a different deadweight loss appears.",
    ],
    idea: `If the problem is that the polluter doesn't pay for the harm, the fix is to make them pay. There are three main ways.

**1. A tax on the harm.** Charge a [[pigouvian-tax|Pigouvian tax]] (after the economist Arthur Pigou) per unit, equal to the harm each unit does. Now the polluter's own cost includes the harm, so its profit-maximising choice is the efficient one. Nobody has to tell it how to cut: it'll cut where cutting is cheapest. And the tax raises money that can cut other taxes or compensate those harmed.

**2. A cap with trading.** Set a limit on the total and issue that many permits, which firms can buy and sell: [[cap-and-trade|cap and trade]]. A firm that can cut cheaply sells its spare permits to one for which cutting is expensive. The trading puts a price on the harm, and cuts happen where they're cheapest, just as with a tax. The difference: a cap fixes the **quantity** and lets the price move; a tax fixes the **price** and lets the quantity move.

**3. Rules.** Limits on each firm, or required technology ("every car must have a catalytic converter"). Rules are simple and certain, and sometimes the right tool (banning a toxic chemical outright). But a rule that makes every firm cut by the same amount ignores that some can cut far more cheaply than others, so the same total cut costs more.

**Climate change** is the biggest externality of all, and economists broadly agree a carbon price is the most cost-effective main tool. In a 2012 survey, 98% of the Clark Center's panel agreed a carbon tax would distort the US economy less than raising the same money from taxes on wages. What price is right, and how much to rely on it alongside subsidies, rules and research funding, is still debated.`,
    example: {
      title: "New Zealand's emissions trading scheme",
      text: `New Zealand prices carbon with a cap and trade scheme, the NZ ETS, set up in 2008.

• It covers about **40%** of New Zealand's domestic emissions: transport fuels, electricity and heat, industry, waste, synthetic gases and forestry. Agriculture, the biggest source, isn't priced.
• Firms covered must hand the government one unit (an **NZU**) for each tonne of emissions.
• The government limits and reduces the number of units supplied over time, partly by auctioning them, so the scarcity sets the price.
• Foresters earn units as their trees absorb carbon, and can sell them to emitters.

For Kōwhai, the scheme arrives in the price of what it buys: fuel companies pass the carbon cost into the price of petrol and diesel, and so the supplier's delivery charge; and gas and power prices include it too. That's the point: the price signal spreads through the whole economy without anyone deciding what each business should cut.

The design questions economists argue about are exactly the ones above: how tight the cap should be, whether to price agriculture, and how much forestry should count, since planting trees is cheaper than cutting emissions but only stores the carbon while the trees stand.`,
    },
    breaks: `The efficient tax needs the harm in dollars, which is uncertain (the damage from a tonne of carbon depends on climate science and on how much weight to give future generations). Cap and trade schemes have their own problems: give away too many permits and the price collapses, and prices can swing. If one country taxes carbon and others don't, production can move abroad ("leakage"), so some industries get free units. And a carbon price falls more heavily on lower-income households, as a share of income, unless the revenue is handed back. Politics often settles for rules because their costs are less visible, even when they cost more.`,
    mistakes: [
      "Thinking a tax and a cap are opposites. Both put a price on the harm; one fixes the price, the other the quantity.",
      "Thinking a pollution tax is a fine for bad behaviour. Its job is to make the price include the harm, so people choose how much to cut.",
    ],
    drills: ["econ-pigou"],
  },
  {
    slug: "public-goods",
    title: "Public goods and the commons",
    icon: "🌳",
    blurb: "Why streetlights, defence and research get under-provided, and fish get over-caught.",
    claims: [
      { badge: "settled", claim: "Goods are classified by whether one person's use reduces another's (rivalry) and whether people can be kept from using them (excludability); public goods (non-rival, non-excludable) tend to be under-provided by markets because of free-riding, and common resources (rival, non-excludable) tend to be over-used.", sources: ["corePublicGoods", "coreCommons", "mankiwPublicGoods"] },
      { badge: "settled", claim: "In experiments, contributions to public goods start fairly high and fall over repeated rounds, but stay high when people can punish free-riders; communities can and do manage shared resources with their own rules.", sources: ["coreRepeated", "coreCommons"] },
    ],
    interactive: "public-goods",
    tryThis: [
      "Put in nothing every week: you earn more than the others at first, then watch what they give.",
      "Turn on fines and try putting in nothing again.",
    ],
    idea: `Two questions sort every good into one of four kinds:

• **Rival?** Does one person's use leave less for others? (My coffee is gone once I drink it; my watching the fireworks doesn't stop you.)
• **Excludable?** Can people who don't pay be kept from using it?

That gives four kinds:

• **Private goods**: rival and excludable. A flat white. Markets handle these well.
• **Club goods**: excludable but not rival (until crowded). Streaming services, a gym, a toll road.
• [[public-good|Public goods]]: neither rival nor excludable. Streetlights, national defence, flood protection, basic research, a fireworks display.
• [[common-resource|Common resources]]: rival but not excludable. Fish in the sea, a shared fridge at work, clean air.

**Public goods get under-provided.** If you can't be kept from benefiting, why pay? Each person hopes others will pay, which is the [[free-rider-problem|free-rider problem]]. So private markets provide too little, which is why public goods are usually paid for by government through taxes and rates, or by groups that can make members contribute.

**Common resources get over-used.** Each fisher gains the full value of the extra fish they catch, but the cost (fewer fish for everyone, and for next year) is shared. So each takes too much: the [[tragedy-of-the-commons|tragedy of the commons]]. It's an externality on the other users.

**But tragedy isn't inevitable.** Elinor Ostrom (Nobel prize 2009) documented communities managing forests, fisheries and irrigation for centuries with their own rules, monitoring and penalties, neither privatised nor run by government. Experiments find the same: people give more when free-riders can be punished. And New Zealand's fisheries quota system (each holder owns a share of the total catch) turns a common resource into something closer to a property right.`,
    example: {
      cafe: true,
      title: "The street's shared fund",
      text: `The cafés and shops on Kōwhai's street want planters, fairy lights and a weekly clean. Everyone benefits from a nicer street, whoever paid: you can't stop a customer enjoying the lights on their way to a shop that didn't chip in. That's a public good, on a small scale.

So each owner is tempted to let the others pay. If they all do, nothing gets done. The fix the street's businesses actually use is to make paying compulsory: many New Zealand town centres have a business association funded by a targeted rate, which the council collects from every business in the area once they have voted to set it up (Auckland calls these business improvement districts).

In the game, try both: just a voluntary fund, and one where the others can fine anyone who doesn't pay their share.`,
    },
    breaks: `Few goods are purely one kind: roads are public until they're congested, then rival; a fish stock can be made excludable with quotas. Whether something is excludable often depends on technology and law (paywalls, toll gantries), so the classification can change. Government provision solves free-riding but brings its own problems: deciding how much to provide without prices to guide it, and political pressure (the government failure topic). And people free-ride less than the simplest model predicts: many give voluntarily, especially when others can see.`,
    mistakes: [
      "Calling anything the government provides a public good. Schools and hospitals are mostly rival and excludable: governments provide them for other reasons.",
      "Thinking the tragedy of the commons can only be solved by privatisation or government control. Communities often manage commons with their own rules.",
    ],
    drills: ["econ-goods-type"],
  },
  {
    slug: "government-failure",
    title: "Government failure",
    icon: "🏛️",
    blurb: "Why interventions to fix market failures can misfire too.",
    claims: [
      { badge: "mostly", claim: "Government interventions can fail as well as markets: regulators can lack information, be influenced by the industries they regulate (regulatory capture), or face political incentives that differ from the public interest; how often and how badly is debated, and a market failure alone doesn't prove intervention will do better.", sources: ["dalBoCapture", "diamondRent"] },
      { badge: "settled", claim: "Markets have limits: some goods and outcomes markets handle badly, which is why every economy combines markets with government and other institutions.", sources: ["coreMarketLimits"] },
    ],
    idea: `This Part has listed the ways markets fail: monopsony, externalities, public goods, the commons (and Part 4's hidden information, Part 5's monopoly). Each suggests a fix by government. But the fixes are run by people with their own information, incentives and pressures, and they can fail too. [[government-failure|Government failure]] is when an intervention makes things worse, or costs more than the problem it fixes.

The main reasons:

• **Not enough information.** Setting the right pollution tax needs the harm in dollars; setting a price needs supply and demand. Officials often don't know, and markets' prices carry information that rules don't (Hayek's point, Part 2).
• [[regulatory-capture|Regulatory capture]]: a regulator comes to serve the industry it regulates. The industry knows the details, lobbies hardest, and may offer future jobs (the "revolving door").
• **Political incentives.** Benefits that are visible and concentrated (a subsidy to one industry) win votes; costs that are spread thinly (slightly higher prices for everyone) are barely noticed. Elections favour the short term.
• **Unintended consequences.** People respond to the incentives a rule actually creates (Part 1). Rent control cut the supply of rental housing in San Francisco (Part 2).

**The lesson isn't "never intervene".** It's to compare **real** markets with **real** governments, not a failing market with an imaginary perfect government (or the reverse). Good policy design helps: independent regulators with clear goals, pricing harms rather than micromanaging (the last two topics), sunset clauses, and checking afterwards whether a policy worked.`,
    example: {
      title: "Rules that protect insiders",
      text: `A classic pattern is licensing that started for safety but grew to protect those already licensed. A city that caps the number of taxi licences, for example, creates licences worth a lot to their holders, who then lobby hard to keep the cap: the higher price and longer waits fall on passengers, each losing a little. When ride-share apps arrived, they got round the cap, and the value of the licences fell in many cities, which is a sign the cap had been holding supply below what passengers wanted.

That doesn't mean all licensing is bad: food safety rules for Kōwhai's kitchen protect customers who can't inspect it themselves (Part 4's hidden information). The question each time is whether the rule fixes a real failure at a reasonable cost, or mainly protects the people it regulates.`,
    },
    breaks: `"Government failure" is sometimes used as if it settled the argument against any intervention, which it doesn't: the evidence is case by case, and many interventions (clean air rules, vaccination programmes, central bank independence) are widely judged successes. Capture is hard to prove, because a regulator agreeing with an industry may simply be right. Economists also differ in their starting assumptions: public choice economists (James Buchanan and others) stress government failure, while others stress market failure, which is one reason policy debates run on.`,
    mistakes: [
      "Thinking a market failure automatically justifies intervention. The intervention has to do better than the failing market, after its own costs.",
      "Thinking government failure means government always does worse. It means it can; the comparison has to be made case by case.",
    ],
    drills: ["econ-failure"],
  },
];
