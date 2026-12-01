import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { BOOKS } from "./kowhai";
import { CONTRIBUTION } from "./figures";
import { AVG_ORDER, STAFF_HOUR } from "./operations";
import { DASHBOARD, PURCHASE_SHARE, REGULAR, REGULAR_A_YEAR, YEAR } from "./performance";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const jul = DASHBOARD.find((d) => d.ym === "2026-07")!, dec = DASHBOARD.find((d) => d.ym === "2026-12")!;
const primeAll = (YEAR.food + YEAR.staff + YEAR.owners) / YEAR.sales;
const primeStaff = (YEAR.food + YEAR.staff) / YEAR.sales;

/** Part 6 · Measuring performance */
export const TOPICS_6: Topic[] = [
  {
    slug: "choosing-kpis",
    title: "Choosing KPIs: leading and lagging",
    icon: "📊",
    blurb: "A handful of numbers to run the café by each week, and why some warn you early while others only report the damage.",
    claims: [
      { badge: "settled", claim: "Good performance measures are few, tied to the goals, understood by the people measured, timely, and partly within their control; a mix of leading measures (which move first) and lagging ones (results) gives early warning and confirms outcomes.", sources: ["osPerformance", "osEffectiveMeasures"] },
    ],
    interactive: "dashboard",
    idea: `A [[kpi|key performance indicator]] (KPI) is a number you watch regularly because it tells you whether the business is on track. The skill is choosing **few** of them: a page of forty numbers gets read by nobody.

KPIs come in two kinds:

• A [[lagging-indicator|lagging indicator]] reports a result after it has happened: the month's sales, profit, food cost %. It's what you're trying to achieve, but by the time it moves, the damage (or the good news) is done.
• A [[leading-indicator|leading indicator]] moves first, and drives the result: customers a day, average spend, sales per labour hour, the queue at 8am, the review rating. Watching these lets you act before the month is over.

A good set for a small business:

• Ties each measure to a goal ("grow sales without growing wages as fast").
• Mixes leading and lagging measures.
• Uses a measure the person can influence: Leo can't control the rent, but can control waste.
• Comes often enough to act on: weekly for a café, not yearly.
• Compares each number with something: last week, the same week last year, the budget.`,
    example: {
      cafe: true,
      title: "Kōwhai's year 1, month by month",
      text: `From the books, an average week in July brought in **${$0(jul.v.sales)}** from about **${Math.round(jul.v.customers)}** customers a day; December's, **${$0(dec.v.sales)}** from about **${Math.round(dec.v.customers)}**.

The wage cost % (Mia's and Leo's pay ÷ sales) fell from **${pc(jul.v.wage)}** in July to **${pc(dec.v.wage)}** in December. Wages didn't fall: sales rose faster than the hours. Sales per labour hour tells the same story, from ${$0(jul.v.splh)} to ${$0(dec.v.splh)}.

Purchases are **${pc(PURCHASE_SHARE, 0)}** of sales every month, because the books record them as a fixed share. A real café's weekly purchases bounce with delivery days, which is why food cost is measured properly only with a stocktake (Part 5).`,
    },
    tryThis: [
      "Step through the months. Which KPIs move together, and which barely move?",
      "Find the month with the best sales per labour hour. Is it also the month with the most sales?",
      "Sort the KPIs into leading and lagging. Which would you check every Monday morning?",
    ],
    breaks: `Leading indicators are only useful if they really drive the result: "customers a day" leads sales, but "Instagram followers" may lead nothing. Weekly figures are noisy (one wet week, one public holiday), so react to trends, not one week. And every KPI leaves something out; a café that hits every number can still be unpleasant to visit (Goodhart's law, later in this Part).`,
    mistakes: [
      "Tracking dozens of numbers. Pick five to eight and read them every week.",
      "Watching only lagging results, so problems show up a month too late.",
      "A KPI with no comparison. \"Wage cost 19%\" means little without last month's or the budget's.",
    ],
    drills: ["mgmt-leading-lagging"],
  },
  {
    slug: "cafe-kpis",
    title: "The café KPIs",
    icon: "☕",
    blurb: "Average spend, customers a day, food cost %, wage %, prime cost and sales per labour hour, from Kōwhai's books.",
    claims: [
      { badge: "settled", claim: "Measures work best when they track what a manager can control; a café's largest controllable costs are its direct materials (cost of sales) and labour, so they are tracked as shares of sales, separately and together (prime cost), alongside the drivers of sales: customers and average spend.", sources: ["osEffectiveMeasures", "osProductCosts"] },
    ],
    interactive: "prime-cost",
    idea: `Most cafés run on a short list:

• **Customers a day** (covers): how many orders.
• [[average-spend|Average spend]]: sales ÷ customers. Sales = customers × average spend, so these two explain every change in sales.
• **Food cost %**: cost of sales ÷ sales (Part 2's recipe cards give the target; the stocktake gives the actual).
• [[wage-percentage|Wage cost %]]: labour ÷ sales.
• [[prime-cost|Prime cost]]: cost of sales + **all** labour. It's the biggest block of cost a manager can change week to week, so many operators watch it above all.
• [[sales-per-labour-hour|Sales per labour hour]].

Prime cost has a trap: **whose pay is counted?** In a café where the owners work, their pay may come out as salaries (counted) or as drawings or dividends (not counted). Two cafés with the same costs can show very different prime costs. When comparing, ask what's included.

What's left after prime cost has to pay the rent, power, insurance, the loan and everything else, and leave a profit.`,
    example: {
      cafe: true,
      title: "Kōwhai's prime cost for year 1",
      text: `From the books: cost of sales **${$0(YEAR.food)}**, Mia's and Leo's pay **${$0(YEAR.staff)}**, Aroha's and Ben's salaries **${$0(YEAR.owners)}**, on sales of ${$0(YEAR.sales)}.

Prime cost with the owners' salaries: **${pc(primeAll)}** of sales. Without them: **${pc(primeStaff)}**. Same café, same year: the first is the honest figure for Kōwhai, because Aroha and Ben would have to be replaced by paid staff if they stopped working.

After prime cost, ${$0(YEAR.overheads)} of other costs (rent, power, card fees, depreciation, interest and the rest) leaves a profit before tax of **${$0(YEAR.profit)}**: ${pc(YEAR.profit / YEAR.sales)} of sales.`,
    },
    tryThis: [
      "Lower the food cost % by one point. How much does profit rise?",
      "Take the owners' salaries out. What happens to prime cost %, and does profit change?",
      "Find the wage cost % at which Kōwhai would just break even.",
    ],
    breaks: `Industry rules of thumb for prime cost assume a particular kind of business: a full-service restaurant, a café with paid managers, or one where the owners take no salary. A coffee-led café has a lower food cost than a brunch café, and pays more labour per dollar of sales. Compare with your own past and budget first, and with other businesses only when you know what's in their numbers.`,
    mistakes: [
      "Comparing prime cost with a café whose owners take drawings instead of salaries.",
      "Treating average spend as fixed. It moves with the menu, the prices and the upselling.",
    ],
    drills: ["mgmt-prime-cost"],
  },
  {
    slug: "benchmarking",
    title: "Benchmarking",
    icon: "📏",
    blurb: "Against last year, the budget, and other businesses, and the limits of industry figures.",
    claims: [
      { badge: "settled", claim: "Performance is judged by comparison: against the past, a plan or budget, and other businesses or industry figures (benchmarking); external comparisons are only valid when the measures are defined the same way.", sources: ["osPerformance", "slackOps"] },
    ],
    idea: `A number on its own says little. [[benchmarking|Benchmarking]] compares it with something:

• **Your own past**: this week against last week, and against the same week last year (which removes the season). The fairest comparison, because it's the same café measured the same way.
• **The plan**: actual against budget (Part 4), ideally the flexed budget so that busier weeks aren't counted against you.
• **Other businesses**: industry surveys, an accountant's client averages, a friend's café. Useful for spotting a cost that's far out of line, and for ideas.

External figures come with warnings:

• **Different definitions**: is the owners' pay in "wages"? Is packaging in food cost? Is rent in or out?
• **Different businesses**: a city espresso bar and a country brunch café have different menus, hours and rents.
• **Averages hide the spread**: being "worse than average" may still be normal.
• **Survivors**: surveys only include businesses still trading.

The aim isn't to match an average. It's to ask "why is ours different?" and decide whether that difference is a problem or a choice.`,
    example: {
      cafe: true,
      title: "Is Kōwhai's wage cost high?",
      text: `Kōwhai's staff (Mia and Leo) cost ${pc(YEAR.staff / YEAR.sales)} of sales in year 1. A friend's café reports 30%. Before worrying:

• The friend's 30% includes their manager's salary; Kōwhai's owners' ${$0(BOOKS.shareholderSalaries)} isn't in the ${pc(YEAR.staff / YEAR.sales)}. Add it and Kōwhai is at ${pc((YEAR.staff + YEAR.owners) / YEAR.sales)}.
• The friend opens 7am–3pm; Kōwhai is open until 5pm, and the last two hours are quiet.

Like for like, Kōwhai's labour is higher. The useful question is whether the late afternoon earns its wages (the Economics course's marginal hour, and Part 5's roster).`,
    },
    breaks: `Benchmarking can push every business towards the average, when what makes a café worth visiting may be exactly what makes its numbers different (more staff, better ingredients). Copying another business's figure without its circumstances is cargo-cult management. And comparing with your own past can hide a slow decline if last year was already poor.`,
    mistakes: [
      "Comparing with another café's figures without checking what they include.",
      "Comparing December with November instead of with last December.",
    ],
    drills: ["mgmt-prime-cost"],
  },
  {
    slug: "goodharts-law",
    title: "When measures go wrong (Goodhart's law)",
    icon: "🎯",
    blurb: "Targets that get gamed: a wage % target that ruins service, and how to pair measures so gaming shows up.",
    claims: [
      { badge: "settled", claim: "When a measure becomes a target, people find ways to hit the number without improving what it was meant to show (Goodhart's law; \"rewarding A while hoping for B\"); pairing measures and keeping judgement in the review reduces this.", sources: ["osEffectiveMeasures", "goodhart"] },
    ],
    interactive: "goodhart",
    idea: `[[goodharts-law|Goodhart's law]] says: **when a measure becomes a target, it ceases to be a good measure.** The measure was useful because it moved with what you cared about. Put pressure on the number, and people find ways to move the number without the thing behind it.

Café examples:

• A **wage % target** is hit by sending staff home in the rush. The queue grows, regulars leave, and next month's sales fall.
• A **food cost % target** is hit by smaller portions or cheaper ingredients. Reviews slip.
• A **"no complaints" target** is hit by not recording complaints.
• An **average spend target** is hit by pushy upselling. Customers come less often.

None of these needs dishonesty: people are responding to what they're measured on. The fixes:

• **Pair each measure with one that catches the gaming**: wage % with queue time or reviews; food cost % with waste and customer feedback.
• **Keep judgement**: use numbers to start a conversation, not to decide a bonus automatically.
• **Measure the goal itself** where you can (repeat customers, not just sales).
• **Change measures** when they stop telling you anything.`,
    example: {
      cafe: true,
      title: "Cutting the second barista at 8am",
      text: `Suppose Aroha is told to hold wage cost under 16% in December. The quickest way: cut the second person in the 8–9am rush. That saves one hour a day, about ${money(STAFF_HOUR)}.

But Part 5 showed what one barista means in the burst: a queue of nearly half an hour. If that loses **one regular** who comes three times a week, the cost is ${REGULAR.visitsAWeek} visits × ${REGULAR.weeks} weeks × ${money(AVG_ORDER)} × Kōwhai's ${pc(CONTRIBUTION.ratio)} contribution margin ≈ **${$0(REGULAR_A_YEAR)}** a year. One lost regular wipes out about ${Math.round(REGULAR_A_YEAR / STAFF_HOUR / 7)} weeks of the saving, and the wage % report shows only the saving.

(The regular's visits are assumed.)`,
    },
    tryThis: [
      "Pick each target and read how it gets gamed. Which paired measure would catch it?",
      "Which of Kōwhai's KPIs from the dashboard would be easiest to game?",
    ],
    breaks: `Goodhart's law isn't an argument against measuring: without numbers, problems are found late or not at all. Pairing measures adds cost and complexity, and a determined gamer can game two numbers. The deeper fix is culture and judgement, which are harder to build than a target.`,
    mistakes: [
      "Tying a bonus to a single number and expecting nothing else to change.",
      "Blaming people for gaming a target that the business set up to reward gaming.",
    ],
    drills: ["mgmt-goodhart"],
  },
  {
    slug: "balanced-scorecard",
    title: "Balanced scorecard",
    icon: "🧮",
    blurb: "Financial, customer, process and people measures together; the evidence that it helps is mixed.",
    claims: [
      { badge: "settled", claim: "The balanced scorecard groups measures into four perspectives (financial, customer, internal process, and learning and growth), linked to the strategy, so financial results are read alongside the measures that drive them.", sources: ["osScorecard", "kaplanNorton"] },
      { badge: "mostly", claim: "Evidence that adopting a balanced scorecard improves performance is limited and mixed: some studies find gains, others find it misused or abandoned; most research is case studies and surveys.", sources: ["davisAlbright", "ittnerScorecard", "hoqueScorecard"] },
    ],
    idea: `The [[balanced-scorecard|balanced scorecard]] (Kaplan and Norton, 1992) grew out of a complaint: managers were judged on financial results alone, which lag and can be boosted short-term by cutting things that matter later (training, maintenance, service).

It sets out measures in four perspectives:

• **Financial**: sales growth, profit, cash.
• **Customer**: repeat visits, reviews, complaints.
• **Internal process**: speed of service, waste, order accuracy.
• **Learning and growth** (people): training done, staff turnover, staff ideas used.

The idea is a chain: trained staff → better processes → happier customers → better financial results. Each perspective gets two to four measures, each with a target.

For a café, the useful part is the discipline of the four headings: it stops the weekly review being only about money.

**What's the evidence?** Mixed. In one bank, branches that adopted a scorecard improved their financial results against branches that didn't, but it was nine branches, not randomly chosen. In another financial firm, supervisors weighted the measures by gut feel, leaned on the financial ones anyway, and staff complained of favouritism until the scorecard was dropped. A 20-year review found a large literature but little that shows a scorecard *causes* better performance.`,
    example: {
      cafe: true,
      title: "A one-page scorecard for Kōwhai",
      text: `• **Financial**: sales a week against the same week last year; prime cost %.
• **Customer**: average Google rating; share of customers who are regulars (from the loyalty app).
• **Process**: average wait at 8am; milk and food waste a week.
• **People**: staff turnover in the year; hours of training given.

Eight numbers, read every Monday. Aroha and Ben agree what each should be, and talk through any that move. (An illustration; Kōwhai's books don't record the non-financial measures.)`,
    },
    breaks: `A scorecard is only as good as its measures and the conversations about them. Weighting the four perspectives into one score for bonuses invites the gaming of the last topic and arguments about weights. Many organisations build one, then drift back to the financial measures. And the assumed chain (training → customers → profit) may not hold, or may take longer than the scorecard's review cycle.`,
    mistakes: [
      "Treating the scorecard as a longer list of numbers rather than measures linked to a strategy.",
      "Combining the four perspectives into one weighted score and paying on it.",
    ],
    drills: ["mgmt-leading-lagging", "mgmt-claim-check"],
  },
  {
    slug: "customer-measures",
    title: "Customer measures: reviews, repeat visits, NPS",
    icon: "⭐",
    blurb: "What reviews and repeat rates tell you, and the contested claim that one NPS number predicts growth.",
    claims: [
      { badge: "mostly", claim: "Online ratings affect restaurant revenue: in Seattle, a one-star higher Yelp rating was linked to 5–9% more revenue for independent restaurants (not chains). One city, one period, so the size will vary.", sources: ["lucaYelp"] },
      { badge: "contested", claim: "The claim that a single Net Promoter Score is the one number that predicts growth, better than other customer measures, wasn't supported when independent researchers tested it.", sources: ["reichheldNps", "keininghamNps"] },
    ],
    interactive: "nps",
    idea: `The numbers in the books say what customers spent. Customer measures try to say what they'll do next.

• **Reviews and ratings** (Google, TripAdvisor): public, so they affect new customers. A study of Seattle restaurants found that a one-star higher Yelp rating was worth 5–9% more revenue for independents; chains, which people know already, weren't affected. Read the comments too: they say *what* to fix.
• **Repeat visits**: the share of customers who come back, from a loyalty card or app. For a café, regulars are most of the business, so this is close to the goal itself.
• The [[net-promoter-score|Net Promoter Score]] (NPS): ask "how likely are you to recommend us, 0 to 10?"; the % answering 9–10 (promoters) minus the % answering 0–6 (detractors). It was launched in 2003 as "the one number you need to grow".

**The NPS claim is contested.** When researchers tested it on Norwegian firms with years of data, they couldn't replicate its "clear superiority" over ordinary satisfaction scores in predicting growth. It's a simple question and many firms track it, which is fine; the problem is treating one number as enough. It also throws information away: very different customer mixes give the same score.

A café's regulars are worth far more than one sale each: what matters is their [[customer-lifetime-value|lifetime value]], which is why these measures matter.`,
    example: {
      cafe: true,
      title: "What a regular is worth",
      text: `A regular who comes ${REGULAR.visitsAWeek} times a week for ${REGULAR.weeks} weeks, spending ${money(AVG_ORDER)} each time, brings ${$0(REGULAR.visitsAWeek * REGULAR.weeks * AVG_ORDER)} of sales a year, and about **${$0(REGULAR_A_YEAR)}** of contribution at Kōwhai's ${pc(CONTRIBUTION.ratio)} margin. A hundred regulars like that are about ${$0(REGULAR_A_YEAR * 100)} of contribution: more than Kōwhai's whole profit.

So a review that brings in new customers, or a bad morning that loses an old one, is worth more than the day's takings suggest. (The regular's habits are assumed.)`,
    },
    tryThis: [
      "Set 50% promoters and 50% detractors, then 100% passives. Same NPS?",
      "Raise the promoters by 10 points. How much does the NPS change, and what would you actually do differently?",
    ],
    breaks: `Review sites can be gamed (fake reviews, pressure to rate) and are skewed towards the very happy and the very annoyed. Repeat-visit data needs a loyalty scheme, and only covers people who use it. NPS answers depend on how and when you ask. None of these tells you why customers behave as they do; for that, talk to them.`,
    mistakes: [
      "Chasing the NPS or the rating itself, rather than what customers are saying.",
      "Valuing a regular as one sale instead of a year of visits.",
    ],
    drills: ["mgmt-nps"],
  },
];
