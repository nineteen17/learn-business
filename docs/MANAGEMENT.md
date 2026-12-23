# Plan: 🧭 Management (course 3)

Status: **all five phases built** (framework and Parts 1–4 on 2026-12-01, Parts 5–8 on 2026-12-02). **Part 7, Customers and sales**, was added on 2026-12-23 (plan and build notes: `docs/CUSTOMERS-SALES.md`); People became Part 8 and Planning and strategy Part 9. The Part sections below keep their original numbers.

## Why

Accounting tells you what happened. Economics tells you why markets and prices behave as they do. Management answers the next question: **how do we run it well, day to day?**

- What does a flat white really cost to make, and what should it sell for?
- How many coffees a day cover the costs, and is a catering job worth taking?
- Did we beat the budget because we were good, or because it was a hot summer?
- How many people should be on the roster at 8am on a Tuesday?
- How much milk should we order, and when?
- Which numbers should Aroha look at every week?
- Who should we hire, and what actually helps people do good work?
- Where should Kōwhai be in five years?

The aim is the **management accounting and operations a business degree teaches**, with the people and strategy parts that meet the numbers. Every technique is taught with Kōwhai's real figures and an interactive tool.

## Principles (agreed 2026-12-01)

1. **Numbers-led.** Costing, pricing, break-even, decisions, budgets, variances, rosters, stock and KPIs are taught in depth, with calculations you can do yourself.
2. **People and strategy, where they meet the numbers.** Hiring, managing staff, planning and strategy each get a Part, focused on decisions with costs and evidence. Not a broad management degree: no full Parts on leadership styles, motivation theories, culture or change management. Where a popular theory is famous but weak, it gets a short, fair mention with its badge.
3. **An evidence badge on every topic.** Management advice is full of fads, so each claim gets a badge, tested like Economics:

   - 🟢 **Standard technique:** taught in every management accounting or operations textbook, and the maths or method is agreed. Cites a textbook.
   - 🟡 **Works, with caveats:** good evidence it helps, but the effect is smaller, or depends more on the setting, than its fans claim. Cites a review, meta-analysis or study.
   - 🔴 **Contested, or popular without good evidence:** the evidence is mixed, or the idea is widely taught but has little support. Cites the review or study that shows it.

   As in Economics: no false balance either way, and a badge isn't opinion. A 🟢 technique still gets a **"Where this technique breaks"** box (for example, break-even assumes a straight-line world).
4. **Kōwhai is the running case, with its real figures.** Wages, stock, costs and sales come from the books (year 1 and year 2), and tests check every figure against the accounting engine so they can't drift (as `data/economics/kowhai.ts` does). A second business is used only where it teaches something better: **Southern Roasters Ltd**, Kōwhai's coffee supplier (already in the books), is the example for overhead allocation, standard costing and process costing, which a café barely needs.
5. **NZ where it applies.** Rosters meet NZ employment rules (breaks, public holidays, minimum wage, availability), and food stock meets the Food Act's food control plans. These are stated briefly with official sources, and the detail is left to the planned Business law course. Everything else is taught as universal.
6. **Built for a beginner.** Every term explained, every number traced to where it came from, a ToolGuide on every interactive, and common mistakes called out.
7. **One question.** If a topic is mainly "what's the law?" it goes to Law; "where does the money come from, and is it worth it?" goes to Finance; "why do markets behave like this?" stays in Economics and is linked.

## What it shares with the other courses

| Topic | Already taught | What Management adds |
|---|---|---|
| Budget vs actual (year 2) | Accounting · Explore · Budget vs actual | Flexed budgets, and splitting each variance into its causes (price, usage, mix, volume) |
| Break-even | Accounting · Explore · Break-even | Several products (sales mix), margin of safety, operating leverage, a CVP chart |
| Cash flow forecast | Accounting · Explore · Cash flow forecast | Linked from budgeting, not repeated. Working capital decisions belong to Finance |
| Ratios | Accounting · Explore · Ratios | Café KPIs (food cost %, wage %, prime cost, average spend, sales per labour hour) |
| Fixed, variable and marginal cost; sunk cost | Economics Part 3 (cost curves) | The accountant's straight-line cost model, separating mixed costs, relevant costing |
| Pricing power, elasticity, price discrimination | Economics Parts 2 and 5 | Setting Kōwhai's actual prices: recipe costing, cost-plus vs value pricing, discounts |
| Behavioural pricing (anchors, decoys) | Economics Part 4 | Menu design, with the badge saying how big the effects really are |
| Principal and agent | Economics Part 4 | Paying and managing staff when effort is hard to see |
| Employment rights | Law (planned) | Only what a roster must respect |

A term is explained **once** and linked across courses (the glossary already supports `economics:` and `accounting:` links).

## The course

Eight Parts. Each topic page follows the Economics pattern: the badge, the idea, a worked example, an interactive, "Where this technique breaks", common mistakes, and "Practise this".

Badges below are **expected** ones, to be confirmed against sources while building.

### Part 1 · The manager's numbers

| Topic | Badge | Example / interactive |
|---|---|---|
| Management vs financial accounting | 🟢 | The same books, asked different questions: "what did we earn?" vs "what should we do on Saturday?" |
| How costs behave: fixed, variable, mixed, stepped | 🟢 | Sort Kōwhai's costs. A second barista is a **stepped** cost |
| Splitting a mixed cost (the high-low method) | 🟢 | Kōwhai's power bill: the fixed charge and the part that rises with sales. **Interactive** scatter plot |
| Contribution margin | 🟢 | What each $1 of sales leaves after ingredients and card fees, from the books |
| Direct and indirect costs, cost objects | 🟢 | The cost of a flat white, a catering job, the kitchen |
| Relevant costs: what changes with the decision | 🟢 | Sunk, committed and opportunity costs (taught in Economics; linked, then applied) |

### Part 2 · Costing and pricing

| Topic | Badge | Example / interactive |
|---|---|---|
| Recipe costing and food cost % | 🟢 | A **recipe costing tool**: a flat white, a bacon sandwich, a slice of banana bread, from supplier prices and portions, including waste |
| Overheads: spreading the costs that aren't in the recipe | 🟢 | Southern Roasters: one overhead rate vs **activity-based costing** (ABC) for a small custom roast against a large standard one |
| Job and process costing | 🟢 | Quoting Kōwhai's wedding catering job (a job); a roaster's cost per kilo (a process) |
| Pricing methods: cost-plus, competitor-based, value-based | 🟢 / 🟡 | Three ways to price a new iced drink, and what each misses |
| Menu engineering | 🟢 technique / 🟡 effects | The **menu matrix** (stars, plowhorses, puzzles, dogs) from Kōwhai's sales mix; where menu-psychology claims are smaller than claimed |
| Discounts and promotions | 🟢 | **How many extra sales a discount needs** to break even, from the contribution margin |
| Delivery apps and other commissions | 🟢 | A 30% commission against a 70% contribution margin: what's left per order (links Economics' platforms topic) |

### Part 3 · Break-even and short-term decisions

| Topic | Badge | Example / interactive |
|---|---|---|
| Cost–volume–profit and break-even | 🟢 | A **CVP chart** of Kōwhai's year, with the break-even point (links the Accounting tool) |
| Several products: the sales mix | 🟢 | Coffee, food and catering: break-even moves when the mix does |
| Margin of safety and operating leverage | 🟢 | How far sales can fall before a loss; why profit swings more than sales |
| Special orders | 🟢 | A one-off order for 200 coffees at a discount: yes or no? |
| Make or buy | 🟢 | Bake in-house or buy from a bakery, with the costs that really change (links Economics) |
| Keep or drop a product, or extend the hours | 🟢 | Dropping the hot breakfast; opening later on Fridays (links Economics' "one more hour") |
| The bottleneck (limiting factor) | 🟢 | One espresso machine at 8am: which drinks earn most per minute of machine time? |

### Part 4 · Budgets and control

| Topic | Badge | Example / interactive |
|---|---|---|
| Why budget, and the master budget | 🟢 | How sales, purchases, wages, overheads and cash fit together (from Kōwhai's year 2 budget) |
| Budgeting in practice: incremental, zero-based, rolling | 🟢 / 🟡 | Zero-based budgeting's costs and benefits |
| Flexible budgets | 🟢 | Year 2 flexed to the sales Kōwhai actually made: which variances are left? |
| Variance analysis: price, usage, volume and mix | 🟢 | A **variance waterfall** from budget profit to actual profit, from the books |
| Standard costing | 🟢 | Southern Roasters: standard cost per kilo, and price and usage variances on green beans |
| The human side of budgets | 🟡 | Budget slack and gaming targets; participation in budgeting (with the evidence) |
| Beyond budgeting? | 🔴 | The case for dropping fixed annual budgets, and the evidence (thin) |

### Part 5 · Operations: rosters, queues, stock and supply

The three supply chain topics (landed cost, total cost, supply risk and the bullwhip effect) were added on 2026-12-23: see [SUPPLY-CHAIN.md](SUPPLY-CHAIN.md).

| Topic | Badge | Example / interactive |
|---|---|---|
| Forecasting demand by hour and day | 🟢 | Kōwhai's sales by hour, weekday vs weekend, summer vs winter |
| Rosters and labour cost | 🟢 | A **roster builder**: staff each hour against forecast demand, with wage % and sales per labour hour. NZ rest and meal breaks and public holidays stated briefly (official sources) |
| Stable schedules | 🟡 | The retail scheduling experiment (more stable shifts, and what happened to sales and staff turnover) |
| Capacity and queues | 🟢 | Why the queue explodes as the machine gets busy: a **queue simulator**; Little's law |
| Stock: par levels, reorder points and order size | 🟢 | Milk, beans and cups: when to order and how much (the EOQ formula, and why a café mostly uses par levels instead) |
| Waste and stock control | 🟢 | Theoretical vs actual usage: the stocktake variance and what it tells you (FIFO rotation; food control plan briefly) |
| Suppliers | 🟢 / 🟡 | One supplier or two, payment terms, and the cost of a stock-out |
| Quality and process improvement (lean) | 🟡 | Mapping the order-to-cup process; checklists; what lean's evidence does and doesn't show outside factories |

### Part 6 · Measuring performance

| Topic | Badge | Example / interactive |
|---|---|---|
| Choosing KPIs: leading and lagging | 🟢 | A **weekly dashboard** for Kōwhai from its books |
| The café KPIs | 🟢 | Average spend, customers a day, food cost %, wage %, prime cost, sales per labour hour |
| Benchmarking | 🟢 / 🟡 | Against last year, the budget, and industry figures (with their limits) |
| When measures go wrong (Goodhart's law) | 🟢 | Targets that get gamed: a wage % target that ruins service |
| Balanced scorecard | 🟡 | Financial, customer, process and people measures together; evidence it helps is mixed |
| Customer measures: reviews, repeat visits, NPS | 🟡 / 🔴 | What reviews and repeat rates tell you; the contested claim that one NPS number predicts growth |

### Part 7 · People

| Topic | Badge | Example / interactive |
|---|---|---|
| The cost of staff turnover | 🟢 | **What it costs to replace a barista**: hiring, training, lost speed, from Kōwhai's figures |
| Hiring: what predicts good performance | 🟡 | Structured interviews and work samples vs unstructured chats (with the revised meta-analysis) |
| Onboarding and training | 🟡 | Training's payback for a new barista |
| Pay and incentives | 🟡 | Hourly pay, bonuses, tips and team incentives; when incentives backfire (links Economics' principal and agent) |
| Goals and feedback | 🟢 / 🟡 | Specific, hard goals (well supported); feedback that hurts performance more often than people think |
| What managers actually do (management practices) | 🟡 | The World Management Survey and the textile-firm experiment: monitoring, targets and incentives, and productivity |
| Popular theories with weak evidence | 🔴 | Maslow's hierarchy, Herzberg's two factors, personality type tests in hiring: what they claim and what the evidence shows |

Employment law (contracts, dismissals, disputes) belongs to the planned Business law course; this Part links there once it exists.

### Part 8 · Planning and strategy

| Topic | Badge | Example / interactive |
|---|---|---|
| Mission, goals and plans | 🟢 / 🟡 | Does writing a business plan help? (the meta-analysis says a little) |
| The business model | 🟢 | Kōwhai's business model on one page: customers, offer, costs, revenue |
| Competitive strategy: cost, difference or focus | 🟢 / 🔴 | Porter's generic strategies; the claim that being "stuck in the middle" always fails is contested |
| The five forces | 🟢 | Kōwhai's street: rivals, suppliers, customers, new entrants, substitutes (links Economics' market structures) |
| SWOT and other frameworks | 🔴 | Widely used, little evidence it improves decisions: how to use it well anyway |
| Growth: a second site, catering, wholesale | 🟢 | Contribution and capacity first; the funding decision links to the Finance course |
| Risk and scenarios | 🟢 | A risk register and three scenarios for year 3 |
| Why small businesses fail (and survive) | 🟡 | Business survival rates (Stats NZ business demography), and what predicts survival |
| How to spot a management fad | n/a | The checks: evidence, who's selling it, what it costs to try (like Economics' "How to read an economics argument") |

## Interactives (the tools)

Most of the build effort goes here, as in Economics. They reuse the Economics graph engine (`components/economics/graph.tsx`) where a graph helps:

1. **Cost behaviour sorter** and the **high-low scatter plot** (Part 1)
2. **Recipe costing** from supplier prices, with waste and food cost % (Part 2)
3. **Activity-based costing** for the roaster: one rate vs ABC (Part 2)
4. **Menu engineering matrix** from Kōwhai's sales mix (Part 2)
5. **Discount calculator**: the extra sales a discount needs (Part 2)
6. **CVP chart** with sales mix, margin of safety and operating leverage (Part 3)
7. **Decision tables** for special orders, make or buy, keep or drop, and the bottleneck (Part 3)
8. **Variance waterfall** from budget to actual, flexed (Part 4)
9. **Roster builder** against hourly demand (Part 5)
10. **Queue simulator** (Part 5)
11. **Stock reorder simulator**: par levels vs EOQ, with stock-outs and waste (Part 5)
12. **Weekly KPI dashboard** (Part 6)
13. **Turnover cost calculator** (Part 7)

## Kōwhai's new figures

Most figures exist already (sales, cost of sales, wages, rent, stock, the year 2 budget). New data, each piece tested to agree with the books:

- **The menu**: about 15 items with prices, recipes and portion costs, and a sales mix that adds up to the books' café sales and cost of sales (within rounding).
- **Hourly sales** for a typical week, adding up to the books' monthly sales.
- **The roster** that produces the books' wage cost.
- **Southern Roasters**: an assumed small roaster's costs (clearly labelled as assumed, not from Kōwhai's books).

## Sources

- **Textbooks for 🟢:** OpenStax's free *Principles of Accounting, Volume 2: Managerial Accounting*, *Principles of Management* and *Organizational Behavior* (as CORE was for Economics), plus standard texts (Drury's *Management and Cost Accounting*, Horngren's *Cost Accounting*, Slack's *Operations Management*) where OpenStax is thin.
- **Evidence for 🟡 and 🔴:** meta-analyses and reviews (for example, on hiring methods, goal setting, feedback, business planning), field experiments (management practices, stable scheduling) and NZ official statistics. Each is checked and listed in the course's sources file with the date it was checked.
- **NZ rules** (breaks, public holidays, minimum wage, food control plans) from legislation.govt.nz, Employment New Zealand and MPI, with `lib/nz/rates.ts` the only place rates live.

## Study

As in Economics: a Management glossary (its own study topics, linking to Accounting and Economics terms rather than repeating them), drills with worked answers for every calculation (recipe cost, contribution, break-even, variances, reorder points, roster cost), its own saved-data key, and a deck with a Part filter.

## Build phases

1. **Framework and Parts 1–2:** the course config, home, Part and topic pages, the evidence badge and its test, the glossary and study deck; Kōwhai's menu data; Parts 1 and 2 with their tools.
2. **Parts 3–4:** break-even and decisions, budgets and variances.
3. **Part 5:** operations (hourly sales and roster data, the roster builder, the queue and stock simulators).
4. **Parts 6–7:** KPIs and people.
5. **Part 8:** planning and strategy, and "How to spot a management fad".

### Built in phase 1 (2026-12-01)

- Course: `data/management/course.ts` (badges, Parts, `LATER_PARTS`), topics in `topics1.ts` and `topics2.ts`, sources in `sources.ts`, glossary (35 terms), drills (14).
- Kōwhai's figures: `kowhai.ts` (P&L lines, monthly staff cost, supplier prices, pay rates; all tested against the books), `menu.ts` (13 items, assumed, reconciled to the books within 2% of sales and 1.5 points of food cost), `roaster.ts` (Southern Roasters, assumed apart from its prices), `figures.ts` (every number the pages quote).
- Maths: `lib/management/costing.ts`. Tools: `components/management/CostTools.tsx` (Part 1) and `PricingTools.tsx` (Part 2). A `VLine` was added to the shared graph engine.
- Pages: `app/management/` (home, Part, topic, study, glossary). Tests: `tests/management.test.ts`.

### Built in phase 2 (2026-12-01)

- Topics: `topics3.ts` (Part 3, slug `decisions`) and `topics4.ts` (Part 4, slug `budgets`); 22 glossary terms and 12 drills; sources for OpenStax chapters 3, 7, 8 and 10, Drury, and the budgeting studies.
- Maths: `lib/management/decisions.ts` (CVP, mix, special order, make or buy, drop, bottleneck, materials variances).
- Figures: `data/management/decisions.ts` (Part 3; the conference order, bakery price, machine times and pie buyers' drinks are assumed) and `budgets.ts` (Part 4: the year 2 budget from `data/books/budget.ts`, flexed, the waterfall, and an assumed roaster month).
- Tools: `components/management/DecisionTools.tsx` (7) and `BudgetTools.tsx` (4).
- The plan's "variance by price, usage, volume and mix" is covered as volume (the waterfall) and price and usage (standard costing); a separate mix variance was left out because Kōwhai's budget isn't set by product.

### Built in phase 3 (2026-12-02)

- Topics: `topics5.ts` (Part 5, slug `operations`, 8 topics); 18 glossary terms in two new study topics (operations, stock) and 9 drills.
- Sources: Slack, Brandon-Jones & Burgess's *Operations Management* (textbook, no link); OpenStax *Introduction to Business* 10.4 and 10.6 and *Principles of Finance* 19.2; the Gap stable scheduling experiment; Bloom et al. (2013); the surgical checklist studies (Haynes 2009, Urbach 2014); the Moraros (2016) review of lean in healthcare. A new source kind, `law`, lets a 🟢 legal rule cite the Act: the Employment Relations Act 2000 s 69ZD (rest and meal breaks) and the Holidays Act 2003 ss 50 and 56, both read from legislation.govt.nz.
- Maths: `lib/management/operations.ts` (Little's law, the M/M/c queue wait, EOQ, reorder point, a par-level milk simulation with use-by dates and FIFO, the early-payment discount rate, process lead time).
- Figures: `data/management/operations.ts`. From the books: monthly sales, Mia's, Leo's and the shareholders' hours, beans bought ($39,303) and left at year end ($1,368). Assumed and labelled: opening hours 6.30am–5pm, the shape of the day, the weekend weighting (each month still adds up to the books exactly, tested), the staffing rule ($115 of sales an hour a person), order time, the milk deliveries and use-by, the cup order and holding costs, one week's bean count, and the early-payment offer.
- Tools: `components/management/OperationsTools.tsx` (7): demand by hour, the roster builder, the queue (wait against arrivals for 1–3 baristas, worked out with the standard queueing formula rather than a random simulation, so it's the same each visit), stock (milk par level over four weeks; cups EOQ), the stocktake, suppliers (discount rate and the cost of a stock-out) and the order-to-cup process.
- Suppliers is 🟢 for both claims (the discount maths and the one-or-two-suppliers trade-off are textbook); the plan's 🟡 option wasn't needed.

### Built in phase 4 (2026-12-02)

- Topics: `topics6.ts` (Part 6, slug `performance`, 6 topics) and `topics7.ts` (Part 7, slug `people`, 7 topics); 20 glossary terms in two new study topics (kpis, people) and 9 drills.
- Sources: OpenStax *Principles of Managerial Accounting* 12.1, 12.2 and 12.4, *Principles of Management* 11.1 and 14.2, *Organizational Behavior* 8.3 and 8.5; Goodhart and Kerr, Kaplan and Norton, Reichheld (originals); and, for the 🟡 and 🔴 claims, Davis & Albright, Ittner et al. and Hoque on the scorecard, Keiningham et al. on NPS, Luca on Yelp, Boushey & Glynn on turnover, Sackett et al. (2022) and Schmidt & Hunter (1998) on hiring, Arthur et al. on training, Lazear, Jenkins et al., Gneezy & Rustichini and Lynn & McCall on pay and tips, Kluger & DeNisi on feedback, Bloom & Van Reenen on management practices, and Wahba & Bridwell, House & Wigdor, Pittenger and Barrick & Mount on the popular theories. Every DOI was checked to resolve.
- Maths: `lib/management/people.ts` (NPS, prime cost, replacement cost, training payback).
- Figures: `data/management/performance.ts`. From the books: monthly sales, purchases (31% of sales each month), staff cost, the owners' salaries, hours worked, Leo's hours and rate; the year's prime cost split adds back to the books' profit exactly (tested). Assumed and labelled: the average order, a regular's visits, the hiring and training figures, and the remake rates.
- Tools: `components/management/PeopleTools.tsx` (7): the weekly KPI dashboard, prime cost, Goodhart's law (five targets, gamed and honest), NPS, the cost of replacing Leo, hiring methods (1998 against 2022), and training payback.
- Pay and incentives, goals and feedback, management practices and the popular theories have no tool; their drills sort claims by evidence badge.

### Built in phase 5 (2026-12-02)

- Topics: `topics8.ts` (Part 8, slug `strategy`, 9 topics); 11 glossary terms in a new study topic (strategy) and 8 drills.
- Sources: OpenStax *Principles of Management* 8.2, 8.4, 8.6, 9.2 and 17.1, and *Entrepreneurship* 10.5, 11.2 and 13.7; Porter (original); and, for the 🟡 and 🔴 claims, Brinckmann et al. (2010) on planning, Campbell-Hunt (2000) on generic strategies, Hill & Westbrook (1997) on SWOT, Stats NZ's business demography (Table 11) and Headd (2003) on survival, and Staw & Epstein (2000) on management fashions. Every DOI was checked to resolve; the survival rates were read from Stats NZ's own workbook.
- Figures: `data/management/strategy.ts`. From the books: year 2's actual results split into variable (cost of sales, merchant fees) and fixed, adding back to the books' profit (tested). From Stats NZ: the 2015 cohort's survival rates. Assumed and labelled: the scenarios, the growth options, the risk ratings and the five-forces ratings.
- Tools: `components/management/StrategyTools.tsx` (5): the five forces, growth options, scenarios and the risk register, survival rates, and the fad check.
- "How to spot a management fad" was planned without a badge; it has 🟡, because its one claim (fashion, not performance, drives adoption) cites a study.

Each phase ends with every test passing, a clean build with no broken links, the 390px check, the CHANGELOG and this file updated, and a commit and deploy.
