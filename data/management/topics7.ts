import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { LEO_YEAR, REMAKE_COST, REPLACE_LEO, TRAINING, TRAINING_COST, TRAINING_RESULT, trainingGain } from "./performance";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const share = REPLACE_LEO.total / LEO_YEAR.pay;

/** Part 7 · People */
export const TOPICS_7: Topic[] = [
  {
    slug: "turnover-cost",
    title: "The cost of staff turnover",
    icon: "🚪",
    blurb: "What it costs to replace a barista: hiring, training and lost speed, from Kōwhai's figures.",
    claims: [
      { badge: "settled", claim: "Replacing an employee has costs beyond the job ad: hiring time, administration, training, lower productivity while the new person learns, and the gap while the job is empty.", sources: ["osmHr"] },
      { badge: "mostly", claim: "Across case studies, the typical cost of replacing someone is about a fifth of a year's pay (around 16% for lower-paid jobs), but estimates vary enormously with the job and how costs are counted.", sources: ["bousheyTurnover"] },
    ],
    interactive: "turnover",
    idea: `[[staff-turnover|Staff turnover]] is the share of staff who leave in a year. Some is healthy (students finish their degrees; people move on). But each departure has a cost that never appears as one line in the books, because it's spread across many:

• **Hiring**: the job ad, and the manager's hours reading applications and interviewing.
• **Paperwork**: contract, payroll set-up, IRD forms.
• **Training**: paid shadow shifts while the new person learns, and the trainer's time.
• **Lost speed**: a new barista is slower for weeks, so the roster needs more hours for the same sales, or the queue grows.
• **The gap**: until the new person starts, someone covers (often the owner).

Add these up and the [[cost-of-turnover|cost of turnover]] for even a casual job runs to thousands of dollars. A review of US case studies put the typical cost at about a fifth of a year's pay, lower (about 16%) for lower-paid jobs, but the estimates ranged from 6% to over 200%.

That number is what to weigh against the cost of keeping people: a better rate, stable shifts (Part 5), training and decent management.`,
    example: {
      cafe: true,
      title: "Replacing Leo",
      text: `Leo worked about **${Math.round(LEO_YEAR.hours)} hours** in year 1 (about ${Math.round(LEO_YEAR.hoursAWeek)} a week), earning about ${$0(LEO_YEAR.pay)}. If he left, replacing him (assumed figures):

${REPLACE_LEO.lines.map((l) => `• ${l.label}: ${$0(l.value)}`).join("\n")}

Total: **${$0(REPLACE_LEO.total)}**, about **${pc(share, 0)}** of his year's pay: close to the 16% the review found for lower-paid jobs. The two biggest items, lost speed and the owners covering the gap, never show as a cost line in the books.`,
    },
    tryThis: [
      "Change how long the new person takes to reach full speed. Which item grows?",
      "Set the gap to zero (someone starts the day Leo leaves). How much does that save?",
      "What would a $1 an hour pay rise for Leo cost a year? Compare it with the cost of replacing him.",
    ],
    breaks: `Turnover cost estimates depend on what's counted and how hours are priced: an owner's spare time may cost nothing in cash. Some turnover is useful (a poor performer leaving, a fresh idea arriving). And the cost of replacing someone is only half the comparison: keeping them has costs too.`,
    mistakes: [
      "Counting only the job ad as the cost of someone leaving.",
      "Cutting a pay rise or training to save money, then paying more to replace the person who leaves.",
    ],
    drills: ["mgmt-turnover"],
  },
  {
    slug: "hiring",
    title: "Hiring: what predicts good performance",
    icon: "🤝",
    blurb: "Structured interviews and work samples against unstructured chats, with the revised meta-analysis.",
    claims: [
      { badge: "mostly", claim: "Structured interviews, work samples and ability tests predict job performance better than unstructured interviews; a 2022 re-analysis cut the classic estimates by .10–.20, with structured interviews now top (about .42) and unstructured ones much lower (.19).", sources: ["sackettSelection", "schmidtHunter"] },
    ],
    interactive: "hiring",
    idea: `Most small businesses hire by chatting with a candidate and going on gut feel. Decades of research say that's one of the weaker ways.

The research measures [[predictive-validity|predictive validity]]: the correlation between a hiring method's score and later job performance, from 0 (no link) to 1 (perfect). A correlation of .4 is useful but far from certain.

The best-supported methods for a café:

• A [[structured-interview|structured interview]]: the same job-related questions for every candidate, asked in the same order, scored against answers agreed in advance. "Tell me about a time you had a queue out the door and a customer complaining. What did you do?"
• A [[work-sample|work sample]]: doing part of the job. Make three different coffees during a real rush; take an order at the till.
• **References**, checked with the same questions each time.

In 2022, researchers re-ran the classic numbers and found earlier studies had over-corrected their data. Nearly every method predicts less well than the textbooks said, but the ranking mostly held: structured interviews came out on top, and unstructured interviews still near the bottom.`,
    example: {
      cafe: true,
      title: "Hiring Leo's replacement",
      text: `Aroha's plan: five structured questions (handling a rush, a complaint, a mistake, a dull task, being late), scored 1–5 against notes she and Mia agree beforehand; then a 20-minute paid trial on the machine at 8am; then a reference call with the same three questions.

It takes about an hour more per candidate than a chat. Against the ${$0(REPLACE_LEO.total)} it costs to replace someone who doesn't work out, that hour is cheap.`,
    },
    tryThis: [
      "Switch between the 1998 and 2022 estimates. Which methods dropped most?",
      "Which method would you use first for a barista, and which for a kitchen hand?",
    ],
    breaks: `The figures are averages across many jobs and studies; the spread is wide, and for a small café with a handful of candidates, luck still plays a big part. A correlation of .4 still means many wrong calls. Structured interviews only work if the questions are about the job and the scoring is honest. And these studies predict performance, not whether someone will stay.`,
    mistakes: [
      "Trusting a good chat. Unstructured interviews are among the weakest predictors.",
      "A work sample that tests something the job doesn't need.",
    ],
    drills: ["mgmt-hiring"],
  },
  {
    slug: "training",
    title: "Onboarding and training",
    icon: "🎓",
    blurb: "Training's payback for a new barista.",
    claims: [
      { badge: "mostly", claim: "Workplace training improves learning, behaviour on the job and results, with a medium-to-large average effect (d about 0.6) that varies with the method, the skill trained and how results are measured.", sources: ["arthurTraining"] },
    ],
    interactive: "training",
    idea: `[[onboarding|Onboarding]] is how a new person is brought in: shown the routines, the standards, the people and the reasons. Training is teaching the skills. Both cost paid hours, for the learner and the trainer, and both are often skipped in a busy small business.

The evidence is encouraging: a meta-analysis of training studies found a medium-to-large effect on learning, on behaviour at work and on results. But the effect depended on the method (practice with feedback beats a talk) and the skill trained.

Training is an investment, so judge it like one:

• **Cost**: hours × hourly cost, for the learner and the trainer.
• **Gain**: fewer remade drinks, less waste, faster service in the rush, fewer complaints.
• **Payback**: cost ÷ weekly gain = weeks to pay back.
• **Risk**: if the person leaves before the payback, the business loses. Training and turnover are linked: training people well is also one of the reasons they stay.`,
    example: {
      cafe: true,
      title: "Six hours on milk",
      text: `Mia coaches a new barista for **${TRAINING.hours} hours** on milk texture and order accuracy. Both are paid: ${TRAINING.hours} hours × (the trainee's and Mia's hourly cost) = **${$0(TRAINING_COST)}**.

Before, about ${pc(TRAINING.remakeBefore, 0)} of their ${TRAINING.drinksAWeek} drinks a week are remade (wrong milk, poor texture); after, about ${pc(TRAINING.remakeAfter, 0)}. Each remake costs about ${money(REMAKE_COST)} in ingredients, a cup and time. Gain: ${TRAINING.drinksAWeek} × ${pc(TRAINING.remakeBefore - TRAINING.remakeAfter, 0)} × ${money(REMAKE_COST)} ≈ **${money(trainingGain())} a week**, so it pays back in about **${Math.round(TRAINING_RESULT.paybackWeeks)} weeks**.

That ignores the gains that are harder to count (faster service, happier customers, a barista who feels confident and stays), which is where most of the value usually is. (All figures assumed.)`,
    },
    tryThis: [
      "Change how long the barista stays. When does the training lose money?",
      "Double the training hours. Does it still pay back within six months?",
    ],
    breaks: `Training studies measure what changed right after training; whether it lasts depends on practice and on the workplace backing it up. The payback sum counts only what's easy to count. And training that people can't use (because the routine or the manager doesn't change) is wasted, whatever the evidence says on average.`,
    mistakes: [
      "Skipping training to save hours, then paying for the mistakes every week.",
      "Judging training only on the hours it costs, not on what it saves.",
    ],
    drills: ["mgmt-training-payback"],
  },
  {
    slug: "pay-and-incentives",
    title: "Pay and incentives",
    icon: "💵",
    blurb: "Hourly pay, bonuses, tips and team incentives, and when incentives backfire.",
    claims: [
      { badge: "settled", claim: "Incentive plans pay for results (piece rates, bonuses, profit-sharing, team or gainsharing plans); individual incentives can raise output while sacrificing quality or teamwork when quality isn't measured.", sources: ["osobIncentives"] },
      { badge: "mostly", claim: "Financial incentives raise the quantity of work more reliably than its quality; in one well-known firm, switching to piece rates raised output per worker 44%, half from effort and half from attracting more productive workers.", sources: ["jenkinsIncentives", "lazearSafelite"] },
      { badge: "mostly", claim: "Incentives can backfire: a fine for late pick-ups at day-care centres increased lateness, apparently by turning an obligation into a price. Tips are only weakly related to service quality, so they are a poor measure of it.", sources: ["gneezyFine", "lynnTipping"] },
    ],
    idea: `How people are paid shapes what they do, because pay is an [[economics:incentive|incentive]]. The Economics course's [[economics:principal-agent|principal–agent problem]] is the reason: the owner (principal) can't watch everything the staff (agents) do, so pay is used to line up their interests.

The options:

• **Hourly pay**: simple and fair, but no reward for effort beyond turning up. Most café staff are paid this way.
• [[performance-pay|Performance pay]] for individuals (a [[piece-rate|piece rate]], a sales bonus): rewards output, but only the output you measure.
• **Team incentives** (a share of a good month's profit): encourages helping each other, but some people coast on others' work.
• **Tips**: customers' money, not the café's to keep; in practice they're a weak signal of service.

The evidence:

• Financial incentives reliably raise **quantity**; their link to **quality** is weak. At Safelite, paying windscreen fitters per windscreen raised output per worker 44%, half from people working harder and half from attracting faster workers.
• Incentives can **backfire**. When Israeli day-care centres fined parents for late pick-ups, lateness went *up*: the fine turned guilt into a price. Paying people for something they did out of pride can [[motivation-crowding-out|crowd out]] the pride.
• Anything measured gets gamed (Goodhart's law, Part 6).`,
    example: {
      cafe: true,
      title: "A bonus for the morning crew?",
      text: `Aroha considers paying Mia and Leo $1 for every 10 coffees over 120 in the morning. Likely effects: faster coffees, more upselling. Likely side effects: rushed milk, remakes, the kitchen ignored, and arguments over who made which coffee.

The alternative she picks: a share of any month where sales beat last year's same month by 5% *and* the Google rating doesn't fall, split by hours worked. It rewards the whole café, pairs a sales measure with a quality one, and is simple to check. (An illustration; Kōwhai pays hourly rates in the books.)`,
    },
    breaks: `Lab and field studies of incentives come from particular jobs (fitting windscreens, picking fruit, day care) and may not carry over. In a small team, people's sense of fairness can matter more than the money. Team bonuses work best when people can see how their effort affects the result; across a whole café the link can be weak.`,
    mistakes: [
      "Paying for one measurable output and expecting quality to look after itself.",
      "Assuming more money always means more effort, when it can crowd out pride or goodwill.",
    ],
    drills: ["mgmt-incentive"],
  },
  {
    slug: "goals-and-feedback",
    title: "Goals and feedback",
    icon: "🗣️",
    blurb: "Specific, hard goals (well supported), and feedback that hurts performance more often than people think.",
    claims: [
      { badge: "mostly", claim: "Specific, difficult goals lead to higher performance than vague \"do your best\" goals, when people are committed, have the skill, and get feedback; very narrow or very hard goals can encourage shortcuts.", sources: ["lockeLatham", "ordonezGoals"] },
      { badge: "mostly", claim: "Feedback improves performance on average, but in over a third of studied cases it made performance worse, especially when it focused on the person rather than the task.", sources: ["klugerFeedback", "osobFeedback"] },
    ],
    idea: `Two of the most studied ideas in management.

**Goals.** Decades of research find that a **specific, hard** goal ("under 3 minutes from order to cup at 8am") beats "do your best", as long as:

• the person accepts the goal (commitment),
• they have the skill to reach it (or the goal is to learn the skill),
• they get feedback on how they're doing,
• and the goal isn't so narrow that it invites gaming (Goodhart's law, Part 6) or so hard that it invites cheating.

**Feedback.** Most people assume feedback always helps. A meta-analysis of over 600 results found it helps on average, but in **more than a third** of cases performance got *worse* afterwards. The pattern: feedback about the **task** ("the milk's too hot: aim for when the jug is just too hot to hold") tends to help; feedback that turns attention to the **person** ("you're careless") or compares them with others tends to hurt.

Good feedback in a café is specific, about the task, soon after the event, and points to what to do next.`,
    example: {
      cafe: true,
      title: "The 8am target",
      text: `Aroha's goal for the morning crew: 90% of orders in under 3 minutes at 8am, checked with the order screen's timestamps each Friday. It's specific, hard (they're at about 80%), and the crew agreed it.

Feedback: "Tuesday's slow patch was when the grinder hopper ran out: let's fill it at 7.45", not "Tuesday was bad".

The risk to watch: speed bought with rushed milk. So the Friday chat also looks at remakes and reviews.`,
    },
    breaks: `Goal-setting research is strongest for simple, measurable tasks; for complex work, a hard outcome goal can make people worse while they're still learning (a learning goal works better). Feedback's effect depends heavily on how it's given and received, which is hard to standardise. Both work through the relationship between manager and team, which no rule can replace.`,
    mistakes: [
      "\"Do your best\" goals with no number and no date.",
      "Feedback about the person (\"you're slow\") instead of the task (\"the grinder needs filling before 8\").",
    ],
    drills: ["mgmt-claim-check"],
  },
  {
    slug: "management-practices",
    title: "What managers actually do",
    icon: "🧭",
    blurb: "The World Management Survey and the textile-firm experiment: monitoring, targets and incentives, and productivity.",
    claims: [
      { badge: "mostly", claim: "Firms with better basic management practices (monitoring performance, setting targets, rewarding and developing people) are more productive and profitable, and an experiment that introduced such practices raised productivity; how much the practices cause the gap elsewhere is still debated.", sources: ["bloomWms", "bloomIndia"] },
    ],
    idea: `Is "good management" just a matter of opinion? Two pieces of research say it can be measured, and that it matters.

The **World Management Survey** interviewed managers in hundreds of firms and scored them on basic practices in three areas:

• **Monitoring**: do they track performance, review it regularly, and fix problems?
• **Targets**: are there clear, balanced, stretching goals that people understand?
• **People**: are good performers rewarded and developed, and poor performance dealt with?

Better-scoring firms were more productive, more profitable and more likely to survive. There was also a long tail of very badly managed firms, more common where competition was weak and in family firms handed to the eldest son.

A survey can't prove the practices *cause* the results. So the same researchers ran an **experiment**: Indian textile plants were randomly chosen to get free consulting on standard practices (quality checks, stock control, maintenance, records). Productivity rose 17% in the first year.

For a café, the practices are mostly the ones this course teaches: a weekly look at a few KPIs, clear targets, a roster that follows demand, a stocktake, training, and dealing with problems early.`,
    example: {
      cafe: true,
      title: "Kōwhai's management practices, scored",
      text: `• **Monitoring**: the books are kept monthly; no weekly KPIs yet. Could do better.
• **Targets**: a budget for year 2 (Part 4), but no service targets. Halfway.
• **People**: no structured hiring or training plan. Weakest area.

None of these needs money: they need a few hours a week of Aroha's and Ben's time. That's the experiment's lesson: the cheapest improvements are often the basics. (An illustration, not a formal survey score.)`,
    },
    breaks: `The survey links practices to performance across firms, but better-run firms may also have better products, locations or luck. The experiment was in large textile plants in India, with expert consultants; a small café is different. And practices that suit a factory (detailed targets, close monitoring) can feel oppressive in a four-person team if applied heavy-handedly.`,
    mistakes: [
      "Thinking management quality can't be measured or improved.",
      "Copying big-firm systems wholesale into a small team.",
    ],
    drills: ["mgmt-claim-check"],
  },
  {
    slug: "weak-theories",
    title: "Popular theories with weak evidence",
    icon: "🧪",
    blurb: "Maslow's hierarchy, Herzberg's two factors and personality type tests in hiring: what they claim and what the evidence shows.",
    claims: [
      { badge: "contested", claim: "Maslow's hierarchy of needs (people satisfy needs in a fixed order, from physical to self-actualisation) is widely taught, but studies testing it found little support for the ranking or the order.", sources: ["wahbaMaslow", "osmMotivation"] },
      { badge: "contested", claim: "Herzberg's two-factor theory (some things only prevent dissatisfaction, others motivate) mostly appears with one interview method; other methods don't reproduce the split.", sources: ["houseHerzberg", "osmMotivation"] },
      { badge: "contested", claim: "Personality type tests such as the Myers-Briggs (MBTI) are popular, but types are unstable on retesting and don't predict job performance well enough for hiring; of the Big Five traits, conscientiousness is the one modest, consistent predictor.", sources: ["pittengerMbti", "barrickMount"] },
    ],
    idea: `Some management ideas are famous because they're simple and appealing, not because they're well supported. You'll meet these in courses, training days and job ads, so it's worth knowing what they claim and what the evidence says.

• [[maslows-hierarchy|Maslow's hierarchy of needs]]: a pyramid from physical needs, to safety, belonging, esteem and "self-actualisation" at the top; you move up only when the level below is met. It was proposed from Maslow's observations, not tested data. When researchers tested it, they found little evidence for the order or the ranking. People seek belonging and esteem even when other needs aren't met.
• **Herzberg's two factors**: "hygiene factors" (pay, conditions) only stop people being unhappy; "motivators" (achievement, recognition) make them work harder. The split mostly appears when people are asked to recall good and bad times at work, where we credit ourselves for good events and blame circumstances for bad ones. Other methods don't reproduce it.
• **Personality type tests** (the Myers-Briggs and similar): they sort people into types. Many people get a different type when retested weeks later, and type doesn't predict job performance well. Of the "Big Five" personality traits that research uses, only conscientiousness (careful, reliable) predicts performance consistently, and modestly.

The useful kernels: pay and conditions matter; so do recognition and doing good work; people differ. The problem is the confident, specific structure built on top.`,
    example: {
      cafe: true,
      title: "A personality test for the new barista?",
      text: `A recruitment website offers Aroha a $49 personality type test "to find the perfect barista type". The evidence says the type will often change on retesting and won't predict who makes good coffee in a rush.

Better use of $49 of time: the structured interview and the 20-minute work sample from the hiring topic, which do predict performance.`,
    },
    breaks: `"Weak evidence" isn't "proven false": these theories are hard to test, and parts of them (people have different needs; recognition matters) are sensible. Some personality measures do predict performance modestly. The point is not to sneer at them but to avoid building decisions (who to hire, how to pay) on them.`,
    mistakes: [
      "Hiring or rejecting people on a personality type.",
      "Treating a famous diagram as a tested theory.",
    ],
    drills: ["mgmt-claim-check"],
  },
];
