# Plan: 🔬 Economics for business (course 2)

Status: **all five phases built** 2026-12-01 (Parts 1–8 and the graph engine, at `/economics`). The optional "one event, every lens" tool is built too (on the reading-arguments page).

### Built in phase 1

- `data/economics/`: `course.ts` (Parts, topics, badges, the badge rule), `topics1–3.ts` (the content), `sources.ts` (every cited source, checked 1 December 2026), `glossary.ts` (59 terms), `drills.ts` (23 drills), `kowhai.ts` (the café figures used, tested against the books).
- `lib/economics/`: `market.ts` and `firm.ts`, the model maths.
- `components/economics/`: `graph.tsx` (the engine), `MarketSandbox`, `ElasticityLab`, `CostCurves`, `SmallTools` (one more hour, baristas, tariff), badges, the study deck and glossary list.
- `app/economics/`: home, `[part]`, `[part]/[topic]`, study, glossary.
- `tests/economics.test.ts`: the maths, the badge rule, the content pattern, glossary rules, drills, and the Kōwhai figures.

### Built in phase 2

- `data/economics/topics4.ts` (Part 4 · Behaviour and information, 6 topics) and `topics5.ts` (Part 5 · Market structures and strategy, 7 topics). Header links, study topics and the deck's Part filter cover both.
- `lib/economics/strategy.ts`: the lemons market, monopoly vs competition, a price per group, and the two-café pricing game (best replies, dominant strategy, Nash equilibria, rival strategies over repeated rounds).
- `components/economics/StrategyTools.tsx`: three interactives: the market for second-hand espresso machines (with and without an inspection), the only café at a ski field (monopoly vs many cafés, with the areas shaded), and the café pricing game (once, or 10 weeks against tit for tat, grim trigger, always full price or always discount).
- Sources added (checked 1 December 2026): CORE 4.4, 4.8, 6.6, 7.8, 7.9, 7.11, 7.12, 8.4, 8.9, 10.8, 10.10; Mankiw's chapters 14–17 and "Frontiers of Microeconomics"; Madrian & Shea (2001), DellaVigna & Linos (2022), Frederick, Lee & Baskin (2014), Ruggeri et al. (2020), Rysman (2009), Shapiro (2018), and the Commerce Commission's grocery (2022) and fuel (2019) market studies; Akerlof, Spence, and Kahneman & Tversky as the originals.
- Glossary 59 → 92 terms (4 new study topics); drills 23 → 33. The figures each example quotes (ski field, student price, lemons, the game) are tested against the model.

### Built in phase 5

- `data/economics/topics8.ts` (Part 8 · Schools of thought, 11 pages, slug `schools`): the mainstream, Keynesian, monetarist, post-Keynesian, Austrian, MMT, Marxian, behavioural and institutional economics, the classical economists as history, and how to read an economics argument online. Header link "8 · Schools", study topic "Schools of thought", and the deck's Part filter cover it.
- Each school page has the planned shape: core ideas, key thinkers and texts, and how it sees markets, money, the cycle and government (the idea); one event through its lens (the example); what's now in the consensus; and what held up, what didn't, and its strongest critics (the breaks box, retitled with the new `breaksTitle` field).
- New `taughtIn` field on a topic: each school page lists the ideas it contributed that are now mainstream, each linking to the Part 1–7 topic that teaches it in full (a green box after the idea). A test checks every link resolves and every absorbed idea in the table above is linked.
- The course home's "On the way" box and `LATER_PARTS` are gone, as all eight Parts exist.
- Sources added (checked 1 December 2026): Gordon & Dahl (2013), Blanchard (2018), Friedman & Kuttner (1992), Karabarbounis & Neiman (2014). Originals: Smith (1776), Ricardo (1817), Marx (1867), Kelton (2020), North (1990).
- Glossary 166 → 188 terms (1 new study topic); drills 60 → 63 (which school said it, what made it into the mainstream, spot the problem in an argument).

Phase 5's badges: each page's claims are about what's agreed. 🟢 the ideas each school contributed that are now mainstream (with textbook sources), and the positive/normative distinction. 🟡 the post-2008 critique of mainstream macro (Blanchard), monetarism's money targets being dropped (Friedman & Kuttner), credit booms and crises (Schularick & Taylor) and how few economists hold the Austrian cycle theory (with the Clark stimulus survey), the MMT survey, labour's falling share (Karabarbounis & Neiman), behavioural findings replicating but smaller in practice, institutions, and economists agreeing more than headlines suggest (Gordon & Dahl). 🔴 the fiscal multiplier (Keynesian page). The schools' own distinctive claims are described in their own terms and evaluated in the "what held up" box rather than given a badge each, to avoid false balance either way.

### Built in phase 4

- `data/economics/topics7.ts` (Part 7 · The whole economy, 15 topics, slug `economy`). Header link "7 · Economy", study topics (the whole economy, money and central banks, fiscal policy and debt) and the deck's Part filter cover it.
- `lib/economics/macro.ts`: an AD–AS model (index numbers, short and long run), a simplified three-equation model (IS, accelerationist Phillips curve, a policy rule, yearly steps), the money story of one bank loan as balance sheets, and an exchange rate's effect on imported beans.
- `components/economics/MacroTools.tsx`: four interactives: a demand-shock and supply-shock sandbox, a central bank simulator (set the rate each year against a 5% inflation shock, with the rule as a hint), Kōwhai's loan as T-accounts for the bank and the café (created, moved, destroyed), and the NZ dollar against the price of imported beans.
- Sources added (checked 1 December 2026): CORE Macroeconomics 1.3, 3.2, 3.4, 3.5, 3.7, 4.2, 4.3, 4.6, 4.8, 4.11, 5.7, 5.9, 5.10, 5.13, 5.14, 6.7, 6.8, 8.9, 8.10, 9.4, 9.7 (every URL checked); Mankiw chapters 23–25 and 28–35; Carlin & Soskice; the Bank of England's "Money creation in the modern economy" (2014); Hazell, Herreño, Nakamura & Steinsson (2022); Havránek & Rusnák (2013); Alesina & Summers (1993); Ramey (2019); Reinhart & Rogoff (2010) and Herndon, Ash & Pollin (2014); Blanchard (2019); Bernanke & Blanchard (2025); Hansen, Toscani & Zhou (IMF, 2023); Schularick & Taylor (2012); Rogoff (1996); Acemoglu, Johnson & Robinson (2001); Clark Center surveys "Economic Stimulus (revisited)" (2014) and "Modern Monetary Theory" (2019). Originals: Keynes (1936), Friedman (1968), Minsky (1986).
- NZ facts: the Reserve Bank's economic objective is read from the Reserve Bank of New Zealand Act 2021, ss 9 and 117 (legislation.govt.nz, version as at 1 July 2026; maximum sustainable employment removed from 20 December 2023). The 1–3% target with a 2% focus is in the Minister's remit, confirmed through secondary reports because rbnz.govt.nz refuses automated readers. Stats NZ headlines: CPI 3.7% in the year to the September 2026 quarter, unemployment 5.7% in that quarter; 7.3% in the year to June 2022 (the highest since 1990, from several reports of Stats NZ's release). **No current OCR is stated**: the pages use an assumed 0.5-point rise and point to rbnz.govt.nz. Kōwhai's loan figures come from `data/business.ts`.
- Glossary 121 → 166 terms (3 new study topics); drills 45 → 60.

Phase 4's badges: 🔴 the size of the fiscal multiplier (Ramey), whether high debt slows growth (Reinhart & Rogoff against Herndon, Ash & Pollin), how much room low interest rates give (Blanchard), and how much profits drove the 2021–23 inflation (the IMF study and its critics). 🟡 a flat Phillips curve (Hazell et al.), the textbook money multiplier getting cause and effect backwards (Bank of England), long and variable lags (Havránek & Rusnák), central bank independence (Alesina & Summers), stimulus working in a slump (the Clark survey, 97%), MMT's "can't be forced to default" against "needn't worry about deficits" (the Clark survey, 100% disagreeing, with MMT economists' answer stated), the causes of the 2021–23 inflation (Bernanke & Blanchard), credit booms predicting crises (Schularick & Taylor), slow PPP (Rogoff) and institutions (Acemoglu, Johnson & Robinson). 🟢 everything else: GDP, unemployment, the CPI and the costs of inflation, the business cycle, AD–AS, the three-equation model and no lasting trade-off, money creation by bank lending, the OCR's transmission, credibility, automatic stabilisers, bank fragility, exchange rates and growth. The schools' ideas now in the consensus are credited where they're taught: Keynes (business cycle, fiscal policy), the monetarists (inflation and money, no lasting trade-off, credibility), the post-Keynesians (money creation, Minsky), institutional economics (growth) and MMT (debt).

### Built in phase 3

- `data/economics/topics6.ts` (Part 6 · Labour, inequality and market failure, 9 topics, slug `labour`). Header link, study topics (labour, inequality, market failure) and the deck's Part filter cover it.
- `lib/economics/labour.ts`: hiring by the value of the marginal product, a labour market with many employers or one (monopsony), each with a minimum wage; an externality with a tax per unit or a cap with tradeable permits; and a four-player public goods game (conditional co-operators, with or without peer punishment).
- `components/economics/LabourTools.tsx`: four interactives: the market for baristas in a town (shift demand and supply), a minimum wage under each model (employment rises with monopsony up to the competitive wage, then falls), a dye works upstream of a swimming spot (the problem, then a tax or a cap), and the street's shared fund.
- Sources added (checked 1 December 2026): CORE 5.11, 5.12, 6.11, 6.12, 6.13, 10.2, 10.3, 10.4, 10.6, 10.7, 10.11; Mankiw chapters 10, 11, 18, 19, 20; Manning (2021), Card & Krueger (1994), Cengiz, Dube, Lindner & Zipperer (2019), Neumark & Shirley (2022), Hyslop & Stillman (2007), Hoffmann, Lee & Lemieux (2020), Dal Bó (2006), the High-Level Commission on Carbon Prices (2017), the Climate Change Commission's NZ ETS explainer; Clark Center surveys "$15 Minimum Wage" (2015), "The US Minimum Wage" (2021), "Inequality and Skills" (2012) and "Carbon Taxes II" (2012), with the confidence-weighted results read from each page's chart data. Originals: Pigou, Coase (1960), Robinson, Ostrom.
- Glossary 92 → 121 terms (3 new study topics); drills 33 → 45. NZ rates in the text (the minimum wage, the KiwiSaver employer rate) come from `lib/nz/rates.ts`, and the café figures are tested against the books.

Phase 3's badges: 🔴 how much moderate minimum wage rises cost in jobs (the competitive and monopsony views, with Neumark & Shirley, Card & Krueger, Cengiz et al. and the two Clark Center surveys). 🟡 how much wage-setting power employers have (Manning), New Zealand's 2001 youth reform (Hyslop & Stillman: no robust job losses, some evidence on study and unemployment), the causes of rising inequality (technology leading, with trade and institutions; the Clark survey and Hoffmann et al.), the right carbon price (the Stern–Stiglitz commission), and government failure (Dal Bó). 🟢 everything else, including that a high enough minimum costs jobs, measuring inequality, externalities, Pigouvian taxes and cap and trade (with the Clark carbon tax survey agreeing), and public goods. What to do about inequality is treated as normative, not badged. MBIE's minimum wage reviews are described but not quoted: its site refuses automated readers, so their estimates couldn't be checked.

Phase 2's badges: everything is 🟢 except where noted. 🟡: how reliable some behavioural effects are (the decoy effect is weak with real products; loss aversion replicates), how big nudges are at scale (about 1.4 percentage points in nudge units' own trials), platforms (whether dominance lasts and how strictly to regulate), and how strict competition enforcement should be. Defaults (automatic enrolment) and cartels are 🟢.

NZ where it genuinely applies: KiwiSaver's automatic enrolment (opt-out from day 14 to day 56, per IRD), the Commerce Commission's grocery and fuel studies, and the criminal cartel offence (from 8 April 2021). Competition law detail is left to the planned Business law course.

Badges as built (phase 1): all of Parts 1–3 is 🟢 except rent control, price-gouging laws, who loses from trade, and the rise in market power (🟡). Nothing in Parts 1–3 turned out 🔴; that's expected, as the contested topics are in Parts 6 and 7. Tariffs: the gains from trade and the cost of a tariff are 🟢 (textbooks, with the Clark Center surveys agreeing); the concentrated losses are 🟡.

## Why

Accounting tells you what happened. Economics tells you **why markets, prices and the economy behave as they do**:

- why a price rise loses some customers but not others;
- why costs per unit fall and then rise;
- why two rival firms might both keep prices high;
- why interest rates go up when inflation does;
- why recessions happen.

It's the "why" underneath the Management and Finance courses.

The aim is **real understanding of business economics**: the concepts a business degree's economics papers cover, taught in plain language and with interactive models. It's not an academic theory course, and not a policy debate club.

## Principles (agreed 2026-12-01)

1. **Mainstream in depth.** Neoclassical micro and New Keynesian macro are the backbone. They're what textbooks, central banks and most economists use, and the shared language you'll meet everywhere.
2. **Other schools: a short, fair section each.** Post-Keynesian, Austrian, monetarist, MMT, Marxian, behavioural, institutional.

   - **Except** where one of their ideas is now in the consensus. Then it's taught **fully, in the topic it belongs to**, and credited to the school (see the table below).
   - Each school is described from its own texts, not from its critics.
3. **A consensus badge on every topic:**

   - 🟢 **Settled:** taught as settled.
   - 🟡 **Mostly agreed, with caveats:** the caveats are stated.
   - 🔴 **Contested:** the main positions are shown with the evidence for each.

   A badge isn't opinion. 🟡 and 🔴 need a cited source (an economist survey, a central bank or research review), and 🟢 cites a standard textbook. **No false balance either way:** a weak claim doesn't get equal standing, and a real debate isn't presented as settled.
4. **Models are tools with stated assumptions.** Each major model has a **"Where this model breaks"** box. For example: perfect competition, then why almost no real market is like that, then what to use instead.
5. **Kōwhai only where it helps.** The café is a good example for elasticity, costs, local competition, a minimum wage rise and interest rates. Elsewhere (trade, monopoly power, crises, platforms) a better example is used.
6. **NZ only where it applies.** Real NZ cases where they're the best example (the RBNZ and the OCR, the Commerce Commission's grocery and fuel market studies, minimum wage decisions). Otherwise the theory is taught as universal, and the data comes from wherever is clearest (Stats NZ, the RBNZ, OECD, US FRED data).
7. **Built for a beginner.** Every term explained, every graph explained in words, every model with a worked example. A ToolGuide on each interactive. Common mistakes called out (for example, confusing a *shift* of demand with a *movement along* it).

### Ideas from other schools now in the consensus (taught fully, in place)

| Idea                                                                                                                                  | From             | Taught in                    |
| ------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ---------------------------- |
| Recessions can come from too little demand; wages and prices are sticky; governments can support demand in a slump                    | Keynesian        | Part 7                       |
| Inflation is in the end the central bank's job; no lasting trade-off between inflation and unemployment; rules and credibility matter | Monetarist       | Part 7                       |
| Anchoring, loss aversion, defaults, present bias, mental accounting                                                                   | Behavioural      | Part 4 (and used throughout) |
| Banks create money when they lend (as the Bank of England and other central banks now describe it)                                    | Post-Keynesian   | Part 7                       |
| Financial instability builds up in good times (Minsky)                                                                                | Post-Keynesian   | Part 7                       |
| Prices carry information no planner has (Hayek); competition is a discovery process                                                   | Austrian         | Part 2, Part 3               |
| Institutions and property rights shape growth                                                                                         | Institutional    | Part 7                       |
| A country borrowing in its own currency can't be forced to default                                                                    | MMT (and others) | Part 7                       |

## The course

Eight Parts: Parts 1–6 are micro, Part 7 is macro, and Part 8 covers the schools of thought. Each topic page follows the same pattern:

1. the badge;
2. the idea in plain words;
3. a worked example;
4. an interactive model;
5. "Where this model breaks";
6. common mistakes;
7. "Practise this".

The badges below are **expected** ones, to be confirmed against sources while building.

### Part 1 · Thinking like an economist

| Topic                                                 | Badge | Example / interactive                                                                   |
| ----------------------------------------------------- | ----- | --------------------------------------------------------------------------------------- |
| Scarcity, choice and opportunity cost                 | 🟢    | Aroha's Saturday: open the café or cater a wedding? The cost is what she gives up      |
| Thinking at the margin                                | 🟢    | Is one more hour of opening worth it? The extra sales against the extra wages and power |
| Incentives                                            | 🟢    | Tipping, loyalty cards, and incentives that backfire                                    |
| Models, assumptions and evidence                      | 🟢    | What a model is for; correlation vs cause                                               |
| Positive vs normative ("what is" vs "what should be") | 🟢    | Sorting statements into each                                                            |
| How the consensus badges work                         | n/a   | What 🟢🟡🔴 mean and where they come from (economist surveys and research reviews)      |

### Part 2 · Markets: supply and demand

| Topic                                      | Badge   | Example / interactive                                                                                                                                             |
| ------------------------------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Demand: movements along vs shifts          | 🟢      | Flat whites: price changes vs a new office block opening nearby. A **draggable demand curve**                                                               |
| Supply                                     | 🟢      | Coffee beans: a frost in Brazil shifts supply                                                                                                                     |
| Equilibrium, shortages and surpluses       | 🟢      | A **supply and demand sandbox**: drag either curve and watch price and quantity move                                                                        |
| Prices as signals (Hayek)                  | 🟢      | Why a price rise tells growers to plant more, without anyone telling them                                                                                         |
| Elasticity of demand: price, income, cross | 🟢      | Kōwhai's price-rise test: revenue on a **price slider**. Why the café's specialty drinks are less elastic than its plain filter coffee                    |
| Elasticity of supply                       | 🟢      | Why rents jump when a city grows                                                                                                                                  |
| Consumer and producer surplus              | 🟢      | The shaded areas on the graph, in dollars                                                                                                                         |
| Who really pays a tax (incidence)          | 🟢      | GST, or a tax on sugary drinks: the split depends on elasticities, not on who hands over the money                                                                |
| Price ceilings and floors                  | 🟡      | Rent control (surveys show broad agreement that it reduces supply and quality over time), price gouging rules, minimum prices. Deadweight loss shown on the graph |
| Tariffs and trade                          | 🟢 / 🟡 | Gains from trade are settled; who loses and how to help them is 🟡                                                                                                |

### Part 3 · Firms, costs and production

| Topic                                                   | Badge   | Example / interactive                                                                                                                                     |
| ------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Production: the short and long run, diminishing returns | 🟢      | A third barista on the same machine adds less than the second                                                                                             |
| Costs: fixed, variable, average, marginal               | 🟢      | Kōwhai's real costs: rent and insurance (fixed), milk and beans (variable). **Cost curves** drawn from the books, where accounting genuinely helps |
| Economies and diseconomies of scale                     | 🟢      | Why a chain buys beans cheaper; why giant firms slow down                                                                                                 |
| Profit: accounting vs economic                          | 🟢      | Kōwhai's accounting profit against what Aroha and Ben could earn elsewhere                                                                               |
| Maximising profit (marginal revenue = marginal cost)    | 🟢      | Taught with tables and sliders, no calculus                                                                                                               |
| Sunk costs                                              | 🟢      | The fit-out is spent either way; it shouldn't drive tomorrow's decision                                                                                   |
| Why firms exist: make or buy                            | 🟢      | Bake in-house or buy from a bakery? (transaction costs)                                                                                                   |
| Entry, exit and competition as a process                | 🟢 / 🟡 | Why café profits attract new cafés                                                                                                                      |

### Part 4 · Behaviour and information

| Topic                                                                                       | Badge   | Example / interactive                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| How real people decide: anchoring, loss aversion, defaults, present bias, mental accounting | 🟢 / 🟡 | Menu design: the $9 item that makes $6 look cheap; "small, medium, large" (the decoy effect). Where the effects are smaller than first claimed (some studies didn't replicate), say so |
| Choice architecture and nudges                                                              | 🟡      | KiwiSaver's automatic enrolment: a real NZ default, used where it's a genuine example                                                                                                  |
| Hidden information: adverse selection                                                       | 🟢      | Used cars (the "market for lemons"), insurance                                                                                                                                         |
| Moral hazard                                                                                | 🟢      | Insurance and risk-taking                                                                                                                                                              |
| Signalling and screening                                                                    | 🟢      | Warranties, qualifications, reviews                                                                                                                                                    |
| Principal and agent                                                                         | 🟢      | Owners and managers; paying staff for effort you can't see                                                                                                                             |

### Part 5 · Market structures and strategy

| Topic                               | Badge | Example / interactive                                                                                                                                                                                                           |
| ----------------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Perfect competition (the benchmark) | 🟢    | With a large "Where this model breaks" box                                                                                                                                                                                      |
| Monopoly and market power           | 🟢    | Deadweight loss; why monopolies charge more                                                                                                                                                                                     |
| Monopolistic competition            | 🟢    | Cafés themselves: many sellers, slightly different products. Kōwhai fits naturally here                                                                                                                                       |
| Oligopoly and game theory           | 🟢    | A **payoff-matrix game**: two cafés deciding whether to discount. The prisoner's dilemma, repeated games, keeping prices high without agreeing to. NZ example: the Commerce Commission's grocery and fuel market studies |
| Price discrimination                | 🟢    | Student discounts, happy hours, early-bird pricing                                                                                                                                                                              |
| Platforms and network effects       | 🟡    | Delivery apps taking a cut from cafés; why one platform wins                                                                                                                                                                   |
| Competition policy                  | 🟡    | What regulators look for. Links to the Law course for the legal rules                                                                                                                                                           |

### Part 6 · Labour, inequality and market failure

| Topic                                              | Badge   | Example / interactive                                                                                                                                                                                       |
| -------------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Labour demand and supply; wages                    | 🟢      | Hiring a barista: the value of the extra coffees they make                                                                                                                                                  |
| Employers with market power over wages (monopsony) | 🟡      | Why the textbook minimum-wage prediction can fail                                                                                                                                                           |
| **Minimum wage: what happens to jobs?**      | 🔴      | Kōwhai's rosters after a rise. Each position against the evidence: the competitive model's prediction, the monopsony view, the studies (Card and Krueger and those since), and what NZ's own reviews found |
| Human capital and education                        | 🟢      |                                                                                                                                                                                                             |
| Inequality: measurement and causes                 | 🟡 / 🔴 | How it's measured is settled; the causes and remedies are contested                                                                                                                                         |
| Externalities                                      | 🟢      | Pollution, and the café's noisy late-night neighbour                                                                                                                                                       |
| Fixing externalities: taxes, trading, rules        | 🟢 / 🟡 | A carbon price is broadly agreed to be the efficient tool; the right level is debated. NZ's emissions trading scheme is a real example                                                                      |
| Public goods and the commons                       | 🟢      |                                                                                                                                                                                                             |
| Government failure                                 | 🟡      | Why interventions can misfire too                                                                                                                                                                           |

### Part 7 · The whole economy (macro)

NZ comes in more here, because the RBNZ and the OCR genuinely affect Kōwhai.

| Topic                                                                                                   | Badge   | Example / interactive                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GDP: measuring the economy                                                                              | 🟢      | What's counted and what isn't                                                                                                                                                                                         |
| Unemployment and its kinds                                                                              | 🟢      |                                                                                                                                                                                                                       |
| Inflation: measuring it and why it hurts                                                                | 🟢      | CPI; why menu prices keep creeping up                                                                                                                                                                                 |
| The business cycle                                                                                      | 🟢      |                                                                                                                                                                                                                       |
| Demand and supply for the whole economy (AD–AS)                                                        | 🟢      | A **demand-shock / supply-shock sandbox**                                                                                                                                                                       |
| The New Keynesian model: the Phillips curve, the central bank's rule, demand (the three-equation model) | 🟢 / 🟡 | A **central bank simulator**: set interest rates against an inflation shock                                                                                                                                     |
| Money and banks: how money is created                                                                   | 🟢      | Banks create deposits when they lend, shown with **bank balance sheets as T-accounts** (a link to Accounting, where it genuinely helps). The textbook "money multiplier" with its "Where this model breaks" box |
| Central banks, interest rates and the OCR                                                               | 🟢 / 🟡 | The RBNZ and the OCR, and what an OCR rise does to Kōwhai's loan, its customers and its prices                                                                                                                       |
| Central bank independence and credibility                                                               | 🟡      |                                                                                                                                                                                                                       |
| Government spending, tax and the multiplier                                                             | 🟡 / 🔴 | That spending boosts the economy is agreed; how much it boosts it is 🔴                                                                                                                                               |
| Government debt: when is it a problem?                                                                  | 🔴      | Positions and evidence, including the MMT view and its critics                                                                                                                                                        |
| What caused the 2021–23 inflation?                                                                     | 🟡 / 🔴 | Demand, supply chains, energy and profits: the evidence on each                                                                                                                                                       |
| Financial crises (Minsky, the 2008 crisis)                                                              | 🟡      | How instability builds up in good times                                                                                                                                                                               |
| Exchange rates and trade                                                                                | 🟢 / 🟡 | Why a falling dollar makes imported coffee beans dearer                                                                                                                                                               |
| Growth: capital, technology, institutions                                                               | 🟢 / 🟡 |                                                                                                                                                                                                                       |

### Part 8 · Schools of thought

A short, fair page for each school, written from its own texts, all in the same shape:

1. core ideas;
2. key thinkers and texts;
3. how it sees markets, money, the cycle and government;
4. **what's now part of the consensus** (linking to where that's taught);
5. where its predictions held up or failed;
6. its strongest critics.

Pages:

- **Mainstream:** neoclassical micro and New Keynesian macro, and how they came together.
- **Keynesian**, from the 1930s to the New Keynesians.
- **Monetarist.**
- **Post-Keynesian.**
- **Austrian.**
- **MMT.**
- **Marxian.**
- **Behavioural.**
- **Institutional.**
- **"Where economics came from":** the classical economists (Smith, Ricardo, Mill) as history.
- **"How to read an economics argument online":** what to look for, the common strawmen of "neoclassical", and checking claims against the consensus.

Optional extra, **built 2026-12-01**: a **"one event, every lens"** tool (2008, the 2021–23 inflation, a minimum wage rise: each school's explanation side by side), the "Try it" on the reading-arguments page, with a guess-the-school mode. Data in `data/economics/lenses.ts`.

## Interactives (the tools)

The interactives are what make this course different from a textbook, so most of the build effort goes here. One reusable **graph engine** (SVG, draggable curves, shaded areas, labelled intersections, phone-friendly) drives:

1. the supply and demand sandbox: shifts, equilibrium, surplus, taxes, price controls;
2. elasticity: a price slider with revenue;
3. cost curves: fixed, variable, average, marginal, with the profit-maximising point;
4. market structures compared: the same costs under competition, monopoly and monopolistic competition;
5. a game theory payoff matrix: play against a rival café, one-shot and repeated;
6. AD–AS shocks;
7. a central bank simulator (the three-equation model): an inflation shock, then you set the rate;
8. money creation with T-accounts (bank and borrower balance sheets).

Every interactive explains each line and number in words beside the graph, as the accounting tools do.

## Study

- **A glossary for this course only** (economics terms), using the existing rules: working terms have an example, essential terms have a common mistake, and every link resolves. It links to Accounting's glossary for shared terms (profit, liability, interest) rather than repeating them.
- **Flashcards** use the same study system, scoped to this course, with its own topics (the Parts) and its own saved progress.
- **Drills that mark themselves:**
  - elasticity and revenue;
  - equilibrium after a shift;
  - tax incidence;
  - consumer surplus and deadweight loss;
  - profit-maximising output;
  - cost curve readings;
  - game outcomes;
  - shift or movement along?;
  - positive or normative?;
  - **settled or contested?**;
  - **which school would argue this?**
- **Memory aids** where they help (for example, "P.E.D. elastic: price up, revenue down").

## Sources

| Use                                                     | Source                                                                                                                                                                       |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mainstream micro and macro (main)                       | CORE Econ, *The Economy* (free, current, and already covers behavioural, institutions and inequality); Mankiw, *Principles of Economics*; Krugman & Wells, *Economics* |
| New Keynesian macro, banks and the three-equation model | Carlin & Soskice, *Macroeconomics: Institutions, Instability, and the Financial System*                                                                                    |
| Money creation                                          | Bank of England Quarterly Bulletin 2014 Q1, "Money creation in the modern economy"; the RBNZ's own explainers                                                                |
| The consensus                                           | Clark Center Forum economist surveys (Chicago Booth), central bank and research reviews                                                                                      |
| Post-Keynesian                                          | Lavoie, *Post-Keynesian Economics: New Foundations*; Minsky, *Stabilizing an Unstable Economy*                                                                           |
| MMT                                                     | Mitchell, Wray & Watts, *Macroeconomics*                                                                                                                                   |
| Austrian                                                | Hayek, "The Use of Knowledge in Society" (1945); Mises, *Human Action*                                                                                                     |
| Monetarist                                              | Friedman, "The Role of Monetary Policy" (1968)                                                                                                                               |
| Marxian, and schools compared                           | Wolff & Resnick, *Contending Economic Theories*                                                                                                                            |
| Behavioural                                             | Kahneman, *Thinking, Fast and Slow*; Thaler, *Misbehaving*; the later replication studies                                                                                |
| Institutional                                           | Acemoglu & Robinson, *Why Nations Fail* (and the 2024 Nobel work)                                                                                                          |
| Minimum wage evidence                                   | Card & Krueger (1994) and the studies since; MBIE's minimum wage reviews                                                                                                     |
| Data                                                    | Stats NZ, the RBNZ, OECD, FRED: whichever is clearest for the point                                                                                                          |

Theory is checked against these texts. Data is checked against the official source, with an "as at" date. Each 🟡 / 🔴 badge links to its source.

## Build

| Piece                                                                                                                                    | Where                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Course config, nav, home                                                                                                                 | the course framework (COURSES.md step 1)                              |
| Topic pages (one Part at a time)                                                                                                         | `app/economics/...`                                                 |
| Graph engine and interactives                                                                                                            | shared UI (the graph engine could serve Management and Finance later) |
| Model maths: equilibrium, elasticity, surplus, incidence, costs, MR = MC, game payoffs, AD–AS, the three-equation model, money creation | pure functions in the economics course's `lib`                      |
| Badges and their sources                                                                                                                 | data, with a type that **requires** a source for 🟡 / 🔴        |
| Glossary, drills, memory aids                                                                                                            | the course's own data files                                           |

**Tests:**

- the model maths, for example:
  - equilibrium solves both curves;
  - elasticity and revenue agree;
  - incidence shares add to 100%;
  - MR = MC gives the highest profit in the table;
  - the three-equation model returns to target after a shock;
  - money creation balances both sides;
- every 🟡 / 🔴 topic has a cited source;
- every school page has its own-text source and a "now in the consensus" section;
- the glossary rules;
- drill answers appear in their explanations;
- no links to Accounting except deliberate glossary links.

**Phases:** each phase is usable on its own.

1. Parts 1–3: the core of micro, and the graph engine.
2. Parts 4–5: behaviour, information, market structures, game theory.
3. Part 6: labour and market failure.
4. Part 7: macro.
5. Part 8: the schools.

## Decisions needed

1. **Build order: framework first, then Economics.** Recommended. The alternative, Economics first inside the current app and moved later, means doing the move twice.
2. **Maths level.** Recommended: **algebra, graphs, tables and sliders, no calculus.** "Marginal" is taught as "the next one" with tables. Optional "with calculus" notes could come later.
3. **Main mainstream text.** Recommended: **CORE Econ *The Economy*** as the main reference. It's free, current, and already includes behavioural economics, institutions and inequality, which suits this course's honesty about the models. Mankiw and Krugman & Wells check the standard points.
4. **Badge rule.** Recommended: 🟡 / 🔴 always need a cited source, enforced by a test, and 🟢 cites a textbook. A topic with no clear source is marked 🟡 with a note, never 🟢 by default.
5. **Phase 1 scope.** Recommended: Parts 1–3 plus the graph engine. That's the micro core, enough to be useful, and it proves the interactives before the bigger Parts.

## Still to verify before building

- That each expected badge holds up against the sources (especially rent control, tariffs, the multiplier, the 2021–23 inflation, nudge effect sizes).
- The current editions and availability of the texts above (CORE Econ's *The Economy 2.0*; Carlin & Soskice's latest edition).
- NZ examples only where used: the RBNZ's OCR explainers, the Commerce Commission's market studies, MBIE's minimum wage reviews, the NZ ETS.

## Size

The biggest course yet. About eight Parts and 60 topics, plus the interactives, so it's built in the five phases above. Phase 1 (Parts 1–3 and the graph engine) is a little bigger than the Explore tools built so far, mostly because of the graph engine. Every later phase reuses it.
