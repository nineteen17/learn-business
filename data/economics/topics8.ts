import type { Topic } from "./course";

/**
 * Part 8 · Schools of thought. A short, fair page for each school, from its own texts, in one shape:
 * core ideas; key thinkers and texts; how it sees markets, money, the cycle and government (the idea);
 * one event through its lens (the example); what's now in the consensus (taughtIn, linking to where it's taught);
 * where its predictions held up or failed, and its strongest critics (the breaks box).
 */
const HELD = "What held up, what didn't, and its critics";

export const TOPICS_8: Topic[] = [
  {
    slug: "mainstream",
    title: "The mainstream: how it came together",
    icon: "🏛️",
    blurb: "Neoclassical micro and New Keynesian macro: what \"mainstream economics\" actually means today, and how it absorbed its rivals.",
    claims: [
      { badge: "settled", claim: "Mainstream economics today combines neoclassical microeconomics (people and firms respond to incentives at the margin; markets, their failures and the fixes) with New Keynesian macroeconomics (sticky prices, expectations, and a central bank steering inflation); it's what the standard textbooks and central banks use.", sources: ["carlinSoskice", "mankiwThinking", "coreModels"] },
      { badge: "mostly", claim: "Since 2008 mainstream macro models have been widely criticised, especially for leaving out finance; leading economists argue for improving them rather than replacing them, and finance, differences between households and behaviour have been added.", sources: ["blanchardModels"] },
    ],
    idea: `[[mainstream-economics|"Mainstream"]] (or "orthodox") economics is what most economists, textbooks and central banks use. It's not one fixed doctrine: it's a toolkit that has absorbed ideas from its rivals for 150 years. Parts 1–7 of this course are mainly mainstream.

**Core ideas.**

• People and firms make choices under scarcity and respond to incentives, deciding at the margin (Part 1).
• Markets coordinate those choices through prices, and usually do it well (Part 2).
• Markets can fail (monopoly, externalities, public goods, hidden information), and well-designed policy can improve on them (Parts 4–6).
• In the short run, prices and wages are sticky, so demand matters for output and jobs; in the long run, output depends on productivity (Part 7).
• Claims are tested against data: models are tools, kept if they predict well.

**Key thinkers and texts.**

• **Neoclassical micro**: Alfred Marshall's *Principles of Economics* (1890) drew the supply and demand diagram; Léon Walras modelled a whole economy of markets at once.
• **The neoclassical synthesis**: Paul Samuelson's textbook *Economics* (1948) made the [[neoclassical-synthesis|neoclassical synthesis]], joining Keynes's macro to neoclassical micro.
• **New Keynesian macro** (from the 1980s): sticky prices with forward-looking people, taught today as the three-equation model (Carlin and Soskice).
• **Behavioural, information and institutional economics**, once outside, are now inside (Akerlof, Stiglitz, Kahneman, Thaler, Ostrom, Acemoglu: all Nobel prize winners).

**How it sees…**

• **Markets**: usually the best way to organise production, with real and fixable failures.
• **Money**: mostly created by banks; its price (the interest rate) is steered by an independent central bank.
• **The cycle**: shocks to demand and supply, amplified by sticky prices and finance.
• **Government**: sets the rules, fixes market failures, redistributes, and stabilises demand with fiscal policy when monetary policy can't.

The rest of Part 8 gives each other school its own page. Where one of their ideas has been absorbed into the mainstream, the page says so and links to where it's taught in full.`,
    example: {
      title: "The mainstream on the 2021–23 inflation",
      text: `A mainstream economist explains the inflation with the tools of Part 7:

• **Supply shocks** (energy, shipping, shortages) shifted aggregate supply up: higher prices, lower output.
• **Demand** was high too, after big fiscal support and near-zero interest rates.
• **Expectations** risked coming unanchored, so central banks had to raise real interest rates above neutral, accepting slower growth.

Inflation came down as the shocks faded and rates rose. The debate inside the mainstream was about the weights (how much demand, how much supply) and whether central banks were too slow, not about the framework.`,
    },
    breaks: `**Held up.** The mainstream's toolkit is how central banks brought inflation down in the 1980s and again in 2022–24, how competition authorities assess mergers, and how carbon prices and auctions are designed. Its empirical turn (natural experiments, randomised trials) won Nobel prizes in 2019 and 2021.

**Didn't.** Most mainstream models before 2008 left out banks and finance, and few economists saw the crisis coming. Rational, identical households turned out to be a poor guide to how people actually spend.

**Its critics.** [[heterodox-economics|Heterodox]] economists (post-Keynesian, Austrian, Marxian, MMT) argue the mainstream assumes too much rationality and equilibrium, ignores power and history, and treats money and finance as an afterthought. Many economists inside the mainstream accept parts of this (Blanchard, 2018), and the models have changed since 2008. A common critic's strawman is that mainstream economics thinks markets are always perfect: the textbooks spend whole chapters on market failure.`,
    breaksTitle: HELD,
    taughtIn: [
      { idea: "Deciding at the margin, the mainstream's basic method.", at: "thinking/the-margin" },
      { idea: "How markets set prices.", at: "markets/equilibrium" },
      { idea: "Market failure and how to fix it.", at: "labour/externalities" },
      { idea: "New Keynesian macroeconomics, as central banks use it.", at: "economy/three-equation-model" },
    ],
    mistakes: [
      "Thinking mainstream economics says markets are always efficient. It has whole fields on market failure, and teaches when government can do better.",
      "Thinking the mainstream is one fixed theory. It has absorbed ideas from Keynesians, monetarists, behavioural and institutional economists, and keeps changing.",
    ],
    drills: ["econ-which-school", "econ-school-consensus"],
  },
  {
    slug: "keynesian",
    title: "Keynesian economics",
    icon: "🎩",
    blurb: "From Keynes in the 1930s Depression to the New Keynesians: demand matters, and governments can help.",
    claims: [
      { badge: "settled", claim: "A fall in total spending can cause recessions and lasting unemployment, because wages and prices adjust slowly; governments and central banks can support demand in a slump. These Keynesian ideas are now part of the mainstream.", sources: ["coreDemandShocks", "mankiwAdAs", "keynes1936"] },
      { badge: "contested", claim: "How much output a dollar of government spending adds (the multiplier) is still disputed, so how far to rely on fiscal policy is too.", sources: ["rameyMultiplier"] },
    ],
    idea: `**Core ideas.** In the 1930s Depression, a quarter of American workers were unemployed for years. The economics of the time said wages would fall until everyone who wanted work found it. John Maynard Keynes argued it wouldn't happen, or not soon enough:

• **Total spending (aggregate demand) decides output and jobs** in the short run. If people and firms spend less, firms produce less and hire fewer.
• **Wages and prices don't fall fast**, and when they do, falling prices can make things worse (debts get heavier).
• **Uncertainty matters.** Investment depends on businesses' expectations and "animal spirits", which can collapse.
• **Saving can hurt in a slump** (the [[paradox-of-thrift|paradox of thrift]]): if everyone saves more at once, spending falls, incomes fall, and total saving may not rise at all.
• **So government should step in**: lower interest rates, and when that isn't enough, spend more or tax less.

**Key thinkers and texts.**

• John Maynard Keynes, *The General Theory of Employment, Interest and Money* (1936).
• John Hicks (1937) turned it into the IS–LM diagram; Paul Samuelson joined it to neoclassical micro (the "neoclassical synthesis").
• [[new-keynesian|New Keynesians]] from the 1980s (George Akerlof, Janet Yellen, Gregory Mankiw, Olivier Blanchard, Michael Woodford) explained *why* prices are sticky, and added expectations.

**How it sees…**

• **Markets**: good at allocating resources, but not self-correcting for the economy as a whole, at least not quickly.
• **Money**: interest rates are the first tool; but in a deep slump, cutting them may not be enough (the [[liquidity-trap|liquidity trap]]).
• **The cycle**: driven largely by swings in demand.
• **Government**: should stabilise demand: run deficits in slumps, surpluses in booms.`,
    example: {
      title: "The Keynesian lens on 2008–09",
      text: `After the 2008 crisis, households and businesses cut spending sharply, and interest rates hit zero. A Keynesian diagnosis: a collapse in demand, with monetary policy out of room.

The Keynesian prescription: government spending and tax cuts to replace the missing demand. The US passed a stimulus of about US$800 billion in 2009, and New Zealand, China and others did similar things. In 2014, 97% of the Clark Center's panel agreed the US stimulus had lowered unemployment. Keynesians then argued that the turn to austerity in Europe from 2010 slowed the recovery, a view the IMF later partly endorsed.`,
    },
    breaks: `**Held up.** Demand-driven recessions and sticky prices are now mainstream, and every central bank's model has them. The idea that fiscal policy helps in a slump with interest rates at zero gained support after 2008.

**Didn't.** The 1960s Keynesian belief in a stable trade-off (a bit more inflation for lower unemployment for good) failed in the 1970s, when inflation and unemployment rose together. "Fine-tuning" the economy proved harder than hoped: forecasts are poor and policy takes time to work.

**Its critics.** Monetarists (Milton Friedman) argued that discretionary policy caused instability and inflation; new classical economists (Robert Lucas) argued that models built on past behaviour break down when policy changes, because people adapt (the "Lucas critique"). Austrians argue that propping up demand delays necessary adjustment. Post-Keynesians, from the other side, argue that the mainstream kept Keynes's mechanics and dropped his deepest point: radical uncertainty.`,
    breaksTitle: HELD,
    taughtIn: [
      { idea: "Recessions can come from too little demand, because wages and prices are sticky.", at: "economy/business-cycle" },
      { idea: "Governments can support demand in a slump; the multiplier and its size.", at: "economy/fiscal-policy" },
      { idea: "Demand shocks in aggregate demand and supply.", at: "economy/ad-as" },
    ],
    mistakes: [
      "Thinking Keynesians want deficits all the time. Keynes's rule was deficits in slumps and surpluses in booms.",
      "Thinking Keynesian economics was abandoned in the 1970s. Its core survived in New Keynesian models; what failed was the belief in a lasting trade-off.",
    ],
    drills: ["econ-which-school", "econ-school-consensus"],
  },
  {
    slug: "monetarist",
    title: "Monetarism",
    icon: "💵",
    blurb: "Milton Friedman's school: inflation is a monetary problem, there's no lasting trade-off, and rules beat discretion.",
    claims: [
      { badge: "settled", claim: "There's no lasting trade-off between inflation and unemployment, high inflation goes with fast money growth over long periods, and controlling inflation is the central bank's job. These monetarist ideas are now part of the mainstream.", sources: ["corePhillips", "mankiwInflation", "friedman1968"] },
      { badge: "mostly", claim: "Monetarism's main policy proposal, steady growth in the money supply, was tried around 1980 and dropped, because the link between money and spending broke down; central banks now steer interest rates instead.", sources: ["friedmanKuttner", "coreInflationTargeting"] },
    ],
    idea: `**Core ideas.**

• **"Inflation is always and everywhere a monetary phenomenon"** (Friedman): sustained inflation comes from money growing faster than output.
• **No lasting trade-off.** A central bank can push unemployment below its [[natural-rate-of-unemployment|natural rate]] only temporarily; once people expect the higher inflation, the gain disappears and inflation keeps rising.
• **Monetary policy is powerful but unreliable.** Its effects come with "long and variable lags", so trying to fine-tune the economy tends to make things worse.
• **So follow a rule.** Friedman proposed the money supply grow at a steady rate (say 3–5% a year) whatever happens.
• **Markets are fairly stable** if money is kept steady. The Great Depression was made far worse by the US central bank letting the money supply collapse.

**Key thinkers and texts.**

• Milton Friedman and Anna Schwartz, *A Monetary History of the United States, 1867–1960* (1963).
• Friedman, "The Role of Monetary Policy" (1968), predicting the breakdown of the Phillips curve before it happened.
• Karl Brunner and Allan Meltzer; later the new classical economists (Robert Lucas, Finn Kydland, Edward Prescott) on expectations and rules.

**How it sees…**

• **Markets**: broadly self-correcting; government's biggest risk is destabilising them.
• **Money**: the key variable; control it and you control inflation.
• **The cycle**: often caused or worsened by monetary mistakes.
• **Government**: keep fiscal policy steady, keep money steady, and let markets work.`,
    example: {
      title: "The monetarist lens on the 1970s, and on 2021",
      text: `**The 1970s.** Inflation and unemployment rose together in many countries, which the Keynesian models of the day said shouldn't happen. Friedman had predicted it: governments had tried to buy lower unemployment with inflation, people came to expect it, and the trade-off vanished. Bringing inflation down took tight money and deep recessions in the early 1980s.

**2021.** Some economists in the monetarist tradition pointed to the very fast growth in broad money during 2020–21 (over 20% a year in the US) as a warning of inflation to come. Inflation did follow, though mainstream economists attribute much of it to supply shocks as well.`,
    },
    breaks: `**Held up.** The natural rate and the expectations-augmented Phillips curve are standard. Central banks are responsible for inflation, and are independent with clear targets: a version of rules over discretion. Friedman and Schwartz's account of the Depression is widely accepted: in 2002 Ben Bernanke, later head of the US central bank, told Friedman of the central bank's role, "we did it… we won't do it again".

**Didn't.** When the US and UK targeted money growth around 1980, the link between money and spending broke down (people's demand for money shifted as banking changed), and the targets were abandoned within a few years. Central banks now set interest rates and target inflation directly. The huge growth in central bank money after 2008 (quantitative easing) didn't cause the inflation a simple monetarist view predicted.

**Its critics.** Keynesians argue markets aren't stable enough to leave alone in a deep slump. Post-Keynesians argue the money supply follows lending (endogenous money), so the central bank can't control it directly, which is what the 1980s experience showed.`,
    breaksTitle: HELD,
    taughtIn: [
      { idea: "No lasting trade-off between inflation and unemployment; expectations matter.", at: "economy/three-equation-model" },
      { idea: "High inflation goes with fast money growth.", at: "economy/inflation" },
      { idea: "Rules, credibility and an independent central bank.", at: "economy/central-bank-independence" },
    ],
    mistakes: [
      "Thinking central banks today target the money supply. They tried in the early 1980s and stopped; they now set interest rates to target inflation.",
      "Thinking monetarism was simply wrong. Its central claims about inflation and expectations are now mainstream.",
    ],
    drills: ["econ-which-school", "econ-school-consensus"],
  },
  {
    slug: "post-keynesian",
    title: "Post-Keynesian economics",
    icon: "🌀",
    blurb: "Keynes's radical side: fundamental uncertainty, money created by banks, and an economy prone to instability.",
    claims: [
      { badge: "settled", claim: "Banks create money when they lend, rather than lending out existing deposits; post-Keynesians argued this for decades, and central banks now describe money creation this way.", sources: ["coreMoneyCreation", "boeMoney"] },
      { badge: "mostly", claim: "Financial instability builds up during booms, as Hyman Minsky argued: rapid credit growth is a strong predictor of financial crises.", sources: ["schularickTaylor", "coreFinancialStability"] },
    ],
    idea: `**Core ideas.** Post-Keynesians argue the mainstream kept Keynes's diagrams and lost his message.

• **Fundamental uncertainty.** The future can't be described by probabilities: no one knows what a new technology or a war will bring. So investment rests on conventions and confidence, which can collapse.
• **Money is created by lending** ([[endogenous-money|endogenous money]]). Banks lend when they see profitable borrowers, and the money supply follows; the central bank sets the interest rate, not the quantity.
• **Demand leads**, in the long run as well as the short run: weak demand can hold back investment and productivity for years.
• **Distribution matters.** How income is split between wages and profits affects spending (workers spend more of what they get), and inflation often reflects conflict over that split.
• **Instability is built in.** In Hyman Minsky's account, stable times encourage riskier borrowing, until the debt can't be serviced.
• **Prices are mostly set by firms**, as a markup on costs, not by auctions balancing supply and demand.

**Key thinkers and texts.**

• John Maynard Keynes (the uncertainty chapters of the *General Theory*); Michał Kalecki, who reached similar conclusions independently.
• Joan Robinson and Nicholas Kaldor at Cambridge; Hyman Minsky, *Stabilizing an Unstable Economy* (1986).
• Today: Marc Lavoie, Engelbert Stockhammer, Steve Keen.

**How it sees…**

• **Markets**: dominated by firms with price-setting power; no automatic tendency to full employment.
• **Money**: created by banks, its price set by the central bank.
• **The cycle**: driven by investment, credit and confidence, with crises built up in the good times.
• **Government**: should keep demand high, regulate finance tightly, and use incomes policies and fiscal policy more than interest rates.`,
    example: {
      title: "The post-Keynesian lens on 2008",
      text: `To a post-Keynesian, 2008 was a "Minsky moment". Years of rising US house prices encouraged lending that could only be repaid if prices kept rising. The longer the calm lasted, the more fragile the system became. When prices stopped rising, borrowers couldn't pay, banks' losses spread, and lending collapsed.

The mainstream models of the time, with no banks in them, didn't see it coming. Minsky's book, out of print for years, was reissued and widely quoted, and central banks now track credit growth and house prices for exactly this reason.`,
    },
    breaks: `**Held up.** Endogenous money is now how central banks describe money creation (Bank of England, 2014). Minsky's instability is backed by evidence that credit booms predict crises, and built into "macroprudential" policy. Markup pricing matches how most firms say they set prices.

**Didn't (or not yet).** Post-Keynesian economics has no single agreed model, which makes its predictions hard to test. The view that interest rates matter little for inflation sat awkwardly with the fall in inflation after rate rises in the 1980s and 2022–24, though post-Keynesians attribute much of that to supply shocks fading.

**Its critics.** Mainstream economists argue that "fundamental uncertainty" makes it hard to say anything testable, and that the useful parts (money creation, financial fragility, markups) have been absorbed already. Others note that incomes policies (controls on wages and prices), which some post-Keynesians favour, were tried in the 1970s with poor results, including in New Zealand's 1982–84 wage and price freeze.`,
    breaksTitle: HELD,
    taughtIn: [
      { idea: "Banks create money when they lend.", at: "economy/money-and-banks" },
      { idea: "Instability builds up in good times (Minsky).", at: "economy/financial-crises" },
    ],
    mistakes: [
      "Treating post-Keynesian and New Keynesian as the same. New Keynesians are mainstream; post-Keynesians reject much of the mainstream framework.",
      "Thinking endogenous money means the central bank is powerless. It sets the interest rate, which shapes how much people want to borrow.",
    ],
    drills: ["econ-which-school", "econ-school-consensus"],
  },
  {
    slug: "austrian",
    title: "Austrian economics",
    icon: "🏔️",
    blurb: "Hayek, Mises and the Austrians: knowledge, entrepreneurship, and a warning about cheap credit.",
    claims: [
      { badge: "settled", claim: "Prices carry information about scarcity that no planner has, and competition is a process of discovery; these ideas of Hayek's are now part of the mainstream.", sources: ["coreGoodModel", "hayek1945"] },
      { badge: "mostly", claim: "Credit booms often end in busts, as the Austrians (and Minsky) warned; but the Austrian view that central banks' low interest rates are the main cause of business cycles, and that recessions are best left to clear on their own, is held by few economists.", sources: ["schularickTaylor", "clarkStimulus"] },
    ],
    idea: `**Core ideas.**

• **Knowledge is spread out.** What an economy runs on (a farmer's knowledge of her soil, a café owner's sense of what sells) is scattered across millions of people. Prices pass it on; no planner could gather it. This [[knowledge-problem|knowledge problem]] was the Austrians' case against central planning, and the Soviet economy's failures bore it out.
• **Competition is a process**, not a state: entrepreneurs spot opportunities others missed, and profits reward them for it.
• **Value is subjective**: things are worth what people value them at, which the Austrian Carl Menger helped establish in the 1870s, alongside the marginal revolution.
• **The Austrian business cycle theory.** When a central bank holds interest rates below where savers and borrowers would set them, businesses start long investment projects that savings can't support. The boom is an illusion, and the bust is the painful correction.
• **Method.** Many Austrians reason from first principles about human action, and are sceptical of mathematical models and statistics.

**Key thinkers and texts.**

• Carl Menger, *Principles of Economics* (1871); Ludwig von Mises, *Human Action* (1949).
• Friedrich Hayek, "The Use of Knowledge in Society" (1945) and *The Road to Serfdom* (1944); Nobel prize 1974.
• Joseph Schumpeter (Austrian-born, not strictly of the school) on entrepreneurs and "creative destruction"; Israel Kirzner on entrepreneurship.

**How it sees…**

• **Markets**: discovery processes that work far better than planners, even when they don't match the textbook's "perfect competition".
• **Money**: should be sound; central banks' cheap credit distorts the economy (some Austrians favour a gold standard or competing private currencies).
• **The cycle**: caused mainly by credit expansion.
• **Government**: small; protect property and contracts, and avoid stimulus, which delays the needed adjustment.`,
    example: {
      title: "The Austrian lens on 2008",
      text: `To an Austrian, the 2008 crisis began years earlier, when the US central bank cut interest rates after 2001, to 1% by 2003, and kept them low. Cheap credit made houses look affordable and building look profitable, so too many houses were built and too much was borrowed. The crash was the correction.

The Austrian prescription was to let it happen: let banks fail and prices fall, so resources move to where they're really wanted, and not to bail out or stimulate. Most governments did the opposite. Austrians argue the low rates and bail-outs since then have stored up the next bust.`,
    },
    breaks: `**Held up.** Hayek's knowledge problem won the 20th century's argument about central planning, and is taught in every textbook. Competition as discovery shapes how competition authorities think. The warning that cheap credit can feed booms that end in busts is supported by evidence on credit booms.

**Didn't.** The policy of letting recessions clear was effectively tried in 1929–33, and the Depression deepened; most economists came to see letting the money supply collapse as a mistake. Austrians predicted that central banks' money creation after 2008 would cause high inflation; it didn't arrive for over a decade, and then with a pandemic and war. The rejection of statistical testing makes Austrian theories hard to check.

**Its critics.** Mainstream economists argue the business cycle theory can't explain why so many workers are unemployed at once, or why slumps happen without credit booms. Keynesians argue that letting demand collapse destroys sound businesses as well as unsound ones.`,
    breaksTitle: HELD,
    taughtIn: [
      { idea: "Prices carry information no planner has (Hayek).", at: "markets/prices-as-signals" },
      { idea: "Competition as a process of discovery.", at: "firms/entry-and-exit" },
    ],
    mistakes: [
      "Thinking \"Austrian\" means economics from Austria today. It's a school of thought, now mostly based in the US.",
      "Dismissing the whole school because of its business cycle theory. Its ideas on prices and knowledge are mainstream.",
    ],
    drills: ["econ-which-school", "econ-school-consensus"],
  },
  {
    slug: "mmt",
    title: "Modern Monetary Theory (MMT)",
    icon: "🖨️",
    blurb: "A government that issues its own currency can't run out of it: the real limit is inflation. What's accepted, and what isn't.",
    claims: [
      { badge: "settled", claim: "A government whose central bank issues its own currency can't be forced to default on debt in that currency, because the currency can always be created; this point, stressed by MMT, is widely accepted.", sources: ["coreCentralBankGov"] },
      { badge: "mostly", claim: "Surveyed economists reject the claims that such governments needn't worry about deficits, or can fund as much spending as they like by creating money; MMT economists say neither describes their view, since they treat inflation as the limit.", sources: ["clarkMmt"] },
    ],
    idea: `**Core ideas.**

• **A currency issuer isn't a household.** A government like New Zealand's spends its own currency into existence; it can't run out, and can't be forced to default on debts in that currency. (Countries using a currency they don't issue, like Greece with the euro, can.)
• **Taxes don't fund spending, in the accounting sense.** Spending comes first; taxes take money back out, which creates demand for the currency and leaves room for spending without inflation.
• **The limit is real resources.** Spending is too high when it runs into the economy's capacity (workers, machines, materials) and causes inflation. Deficits as such don't matter; inflation does.
• **So judge the budget by its effects**, not its size: is there unemployment? Then spend more. Is there inflation? Then tax more or spend less.
• **A [[job-guarantee|job guarantee]]**: the government offers a job at a fixed wage to anyone who wants one, as an automatic stabiliser and an anchor for wages.

**Key thinkers and texts.**

• Warren Mosler, L. Randall Wray (*Modern Money Theory*, 2012), Stephanie Kelton (*The Deficit Myth*, 2020), Pavlina Tcherneva on the job guarantee.
• Roots in Georg Friedrich Knapp's "state theory of money" (1905), Abba Lerner's "functional finance" (1943) and post-Keynesian endogenous money.

**How it sees…**

• **Markets**: unable on their own to deliver full employment.
• **Money**: a creature of the state, accepted because taxes must be paid in it.
• **The cycle**: driven by demand; the government should fill any shortfall.
• **Government**: should use the budget (not interest rates) as the main tool for full employment and stable prices.`,
    example: {
      title: "The MMT lens on 2020–23",
      text: `In 2020 governments ran huge deficits and central banks bought much of the new debt. Interest rates stayed low and no government that borrowed in its own currency had trouble paying. MMT economists saw this as their point proved: the money was there when it was needed.

Then inflation rose in 2021–22. MMT economists said this came mostly from supply shocks and was the limit they'd always described; critics said it showed how hard it is to spot the limit in time, and that MMT's preferred tool (raising taxes or cutting spending quickly) is politically slow, which is why central banks, not budgets, ended up fighting inflation.`,
    },
    breaks: `**Held up.** That a currency issuer can't be forced to default, and that its real constraint is inflation and the economy's capacity, is accepted by many mainstream economists. Japan has carried government debt over 200% of GDP for years with very low interest rates. The emphasis on real resources over accounting totals is widely seen as useful.

**Didn't (or not yet tested).** No country has run policy on MMT lines, so its main proposals (fiscal policy as the main stabiliser, a job guarantee) are largely untested at scale. The 2021–23 inflation showed that the inflation limit can arrive quickly and is hard to reverse.

**Its critics.** Mainstream economists (in the Clark Center's 2019 survey, all of the panel) reject the statement that deficits needn't worry a currency issuer. They argue that creating money to fund spending near capacity causes inflation, that budgets can't be tightened fast enough to control it, and that financing by money creation can undermine trust in the currency (as in high-inflation countries). Some argue that MMT's accurate points were already known, and its new ones are wrong.`,
    breaksTitle: HELD,
    taughtIn: [
      { idea: "A country borrowing in its own currency can't be forced to default; the limit is inflation.", at: "economy/government-debt" },
    ],
    mistakes: [
      "Thinking MMT says deficits never matter. It says the limit is inflation, not the debt itself.",
      "Thinking any country can follow MMT. It applies only to governments that issue their own currency and borrow in it.",
    ],
    drills: ["econ-which-school", "econ-school-consensus"],
  },
  {
    slug: "marxian",
    title: "Marxian economics",
    icon: "⚒️",
    blurb: "Marx on class, profit and crisis: his questions about power and distribution, and why his predictions didn't come true.",
    claims: [
      { badge: "settled", claim: "Employers and workers have conflicting interests over pay and effort; employers pay more than the lowest wage people would accept so that losing the job is costly, and unemployment persists as a result. Mainstream textbooks now teach this model of power at work.", sources: ["coreWageSetting"] },
      { badge: "mostly", claim: "The share of income paid to workers fell in most large economies from the 1980s; why (cheaper machines and computers, market power, weaker bargaining) is debated.", sources: ["karabarbounisNeiman"] },
    ],
    idea: `**Core ideas.**

• **Class.** Capitalism is a system where one class owns the means of production (factories, land, machines) and another must sell its labour to live. Their interests conflict.
• **Exploitation and profit.** In Marx's [[labour-theory-of-value|labour theory of value]], only labour creates value; profit is the "surplus value" workers produce beyond what they're paid.
• **Accumulation.** Competition forces capitalists to invest and mechanise, which raises productivity enormously (Marx admired this) but concentrates ownership.
• **The reserve army of labour.** Unemployment keeps wages down and workers disciplined.
• **Crises are built in.** Overproduction, falling profit rates and financial speculation make capitalism prone to recurring crises, which Marx expected would eventually end it.

**Key thinkers and texts.**

• Karl Marx, *Capital* volume 1 (1867); Marx and Friedrich Engels, *The Communist Manifesto* (1848).
• Later: Rosa Luxemburg, Paul Baran and Paul Sweezy (*Monopoly Capital*, 1966), and modern Marxian economists such as Anwar Shaikh and Richard Wolff. Michał Kalecki drew on Marx too.

**How it sees…**

• **Markets**: powerful and productive, but they hide relations of power between classes.
• **Money**: an expression of value and of the social relations behind it.
• **The cycle**: crises of overproduction and profitability, recurring and deepening.
• **Government**: in capitalism, serves the interests of the owning class; Marx's own goal was to replace the system, not reform it.`,
    example: {
      title: "The Marxian lens on a minimum wage rise",
      text: `Where a mainstream economist asks how many jobs a higher minimum wage costs, a Marxian economist starts from bargaining power: wages are set by the balance of power between workers and employers, not just by productivity. A minimum wage shifts that balance towards workers, at the expense of profits, and employers' warnings about job losses are part of the struggle over the split.

Mainstream economics reaches part of this by a different route: the monopsony model (Part 6) shows employers with power over wages can pay below what workers produce, and a minimum wage can then raise pay and jobs together.`,
    },
    breaks: `**Held up.** Marx's picture of capitalism as dynamic, globalising and crisis-prone looks prophetic in parts. Questions he put at the centre (how income is split between wages and profits, power at work, concentration of wealth) are now studied with mainstream tools: labour's share of income fell in many countries from the 1980s, and work by Thomas Piketty and others put wealth concentration back on the agenda. CORE's textbook models employers paying above the minimum acceptable wage so that losing the job is a threat, an idea with roots in Marx's reserve army.

**Didn't.** Workers' living standards in capitalist countries rose enormously rather than sinking, and the predicted revolutions in advanced economies didn't come. Economies run on Marxist lines (the Soviet Union, Maoist China) suffered the knowledge and incentive problems the Austrians predicted, and most shifted towards markets.

**Its critics.** Almost all economists reject the labour theory of value: the marginal revolution of the 1870s explained prices through scarcity and marginal value instead, and the labour theory has long-known logical problems turning values into prices (the "transformation problem"). Critics also note that profit pays for risk, waiting and organisation, not only exploitation.`,
    breaksTitle: HELD,
    taughtIn: [
      { idea: "Employers' power over wages, and a minimum wage that raises pay and jobs.", at: "labour/monopsony" },
      { idea: "How income is shared, and why inequality rose.", at: "labour/inequality" },
    ],
    mistakes: [
      "Treating Marxian economics and the Soviet economy as the same thing. Marx analysed capitalism; he wrote very little about how socialism should work.",
      "Thinking mainstream economics ignores power and distribution. Monopsony, bargaining and inequality are mainstream fields, even if the framework differs from Marx's.",
    ],
    drills: ["econ-which-school", "econ-school-consensus"],
  },
  {
    slug: "behavioural",
    title: "Behavioural economics",
    icon: "🧠",
    blurb: "From outsiders to Nobel prizes: what psychology added to economics, and which findings held up.",
    claims: [
      { badge: "settled", claim: "People depart from the fully rational model in systematic, predictable ways (loss aversion, defaults, anchoring, present bias); behavioural economics is now part of the mainstream.", sources: ["mankiwFrontiers", "kahnemanTversky1979"] },
      { badge: "mostly", claim: "The central findings replicate, but many published effects are smaller in practice: nudges run by government units raised take-up by about 1.4 percentage points on average, far less than in academic papers.", sources: ["ruggeriProspect", "dellavignaLinos"] },
    ],
    idea: `**Core ideas.**

• **People are boundedly rational.** We have limited attention, memory and time, so we use rules of thumb (Herbert Simon called it "satisficing").
• **The biases are systematic.** Losses hurt about twice as much as equal gains; defaults stick; the first number we see anchors us; we overweight the present (Part 4).
• **Context changes choices.** How options are presented (choice architecture) matters, even when the options are the same.
• **People care about fairness**, and will pay to punish unfairness, as experiments like the ultimatum game show.
• **So policy can be designed for real people**: nudges, defaults (like KiwiSaver's automatic enrolment), and simpler choices.

**Key thinkers and texts.**

• Herbert Simon, "A Behavioral Model of Rational Choice" (1955); Nobel 1978.
• Daniel Kahneman and Amos Tversky, "Prospect Theory" (1979); Kahneman's Nobel 2002, and *Thinking, Fast and Slow* (2011).
• Richard Thaler (Nobel 2017) and Cass Sunstein, *Nudge* (2008); George Akerlof and Robert Shiller, *Animal Spirits* (2009), on behaviour in macro.

**How it sees…**

• **Markets**: competitive markets can punish some biases, but firms can also exploit them (hidden fees, "free" trials that roll over).
• **Money**: people treat money in different "mental accounts", so a tax refund and a pay rise get spent differently.
• **The cycle**: confidence, herding and over-optimism amplify booms and busts.
• **Government**: can help with defaults and better design, without banning choices (Thaler and Sunstein's "libertarian paternalism"), but officials have biases too.`,
    example: {
      cafe: true,
      title: "The behavioural lens at Kōwhai's counter",
      text: `Behavioural economics is everywhere in a café once you look:

• The tip screen's preset 10%, 15% and 20% buttons anchor what people give.
• A loyalty card that starts with two free stamps gets completed more often than one that needs eight from empty (people feel closer to the goal).
• A large coffee priced just above the medium makes the medium look like the sensible choice (the decoy effect).

These are the ideas of Part 4, now standard in marketing and public policy.`,
    },
    breaks: `**Held up.** The central findings (loss aversion, defaults, present bias) replicate across countries, and default enrolment in retirement saving (KiwiSaver, the UK's auto-enrolment) has raised saving substantially. Behavioural ideas moved from the fringe to Nobel prizes and government "nudge units".

**Didn't.** The replication crisis in psychology hit some famous findings: "ego depletion" (willpower as a muscle that tires) and some priming effects failed to replicate. Nudges in practice have much smaller effects than in published studies, partly because of selective publication.

**Its critics.** Some economists argue behavioural findings are a list of effects, not a theory, and that markets and learning correct many biases where stakes are high. Others argue that nudges are a cheap substitute for policies that would do more (taxes, regulation), or that they're manipulative. And critics of the mainstream argue behavioural economics was absorbed as "rational choice plus biases" rather than changing the framework.`,
    breaksTitle: HELD,
    taughtIn: [
      { idea: "Anchoring, loss aversion, defaults, present bias, mental accounting.", at: "behaviour/how-people-decide" },
      { idea: "Nudges and choice architecture, and how big their effects really are.", at: "behaviour/nudges" },
    ],
    mistakes: [
      "Thinking behavioural economics proves people are irrational. It shows they depart from one model of rationality in predictable ways, which can be modelled.",
      "Treating every published bias as solid. The core findings replicate; some famous ones didn't.",
    ],
    drills: ["econ-which-school", "econ-school-consensus"],
  },
  {
    slug: "institutional",
    title: "Institutional economics",
    icon: "⚖️",
    blurb: "The rules of the game: why laws, norms, property rights and organisations shape what economies do.",
    claims: [
      { badge: "settled", claim: "Institutions (laws, property rights, norms and organisations) shape economic behaviour and outcomes; communities can manage shared resources with their own rules, and firms exist where organising inside one costs less than using the market.", sources: ["coreInstitutions", "coreCommons", "coase1937"] },
      { badge: "mostly", claim: "Institutions are a fundamental cause of income differences between countries, though how much, and how to measure it, is debated.", sources: ["ajrInstitutions"] },
    ],
    idea: `There are two institutional traditions: the "old" (from around 1900) and the "new" (from the 1970s), which became mainstream.

**Core ideas.**

• **Institutions are the rules of the game**: formal (laws, property rights, contracts, regulations) and informal (norms, customs, trust). They decide what pays, and so what people do.
• **History matters.** Institutions change slowly and depend on the path that led to them, so economies with similar resources can end up very differently.
• **Transactions cost something.** Finding partners, bargaining and enforcing contracts take time and money, which explains why firms exist (Coase) and why some markets don't.
• **Power and habit** (the old institutionalists): economic life is shaped by power, conspicuous consumption and habit, not only by prices.
• **Communities can govern commons** (Ostrom): neither the market nor the state is the only answer.

**Key thinkers and texts.**

• Old institutionalists: Thorstein Veblen, *The Theory of the Leisure Class* (1899) on [[conspicuous-consumption|conspicuous consumption]]; John R. Commons.
• New institutional economics: Ronald Coase, "The Nature of the Firm" (1937); Douglass North, *Institutions, Institutional Change and Economic Performance* (1990); Oliver Williamson; Elinor Ostrom, *Governing the Commons* (1990). All four won Nobel prizes.
• Daron Acemoglu, Simon Johnson and James Robinson, *Why Nations Fail* (2012); Nobel 2024.

**How it sees…**

• **Markets**: themselves institutions, which work only with the right rules (property, contracts, trust) behind them.
• **Money**: an institution resting on trust and law.
• **The cycle**: less central; institutions shape how economies respond to shocks.
• **Government**: sets and enforces the rules; the key question is whether its institutions are "inclusive" (broad property rights, limited power) or "extractive".`,
    example: {
      title: "The institutional lens on two neighbours",
      text: `North and South Korea shared a language, a culture and a history until 1945. Then the South built markets with property rights (under dictatorship at first, later democracy), and the North built central planning under one family's rule. Today the South is among the world's richest countries and the North among the poorest.

Same geography, same people: different institutions. Institutional economists use cases like this (and the colonial history studied by Acemoglu, Johnson and Robinson) to argue that institutions, more than resources or culture, explain why some countries are rich.`,
    },
    breaks: `**Held up.** New institutional economics is mainstream: transaction costs explain the boundaries of firms (make or buy, Part 3), Ostrom's work changed how commons are managed, and institutions are central to the study of growth. Veblen's "conspicuous consumption" is a standard idea in marketing.

**Didn't.** The old institutionalists left few testable theories and faded after the 1940s. Institutions are hard to measure, and they're shaped by wealth as well as shaping it, so "institutions cause growth" is hard to prove. Exporting good institutions has often failed: rules copied from elsewhere don't work without the norms behind them.

**Its critics.** Geography-first economists (Jeffrey Sachs, Jared Diamond) argue climate, disease and access to the sea matter more. Others question the data and methods of the colonial-history studies. And some argue "institutions" can explain anything after the event, so it needs sharper tests.`,
    breaksTitle: HELD,
    taughtIn: [
      { idea: "Institutions and property rights shape growth.", at: "economy/growth" },
      { idea: "Communities managing commons with their own rules (Ostrom).", at: "labour/public-goods" },
      { idea: "Transaction costs and why firms exist (Coase).", at: "firms/make-or-buy" },
    ],
    mistakes: [
      "Thinking institutions means only government bodies. It means all the rules of the game, including norms and trust.",
      "Treating old and new institutional economics as the same. The new kind uses mainstream tools and is now mainstream.",
    ],
    drills: ["econ-which-school", "econ-school-consensus"],
  },
  {
    slug: "classical",
    title: "Where economics came from: the classical economists",
    icon: "📜",
    blurb: "Smith, Ricardo and Mill: the ideas every school still argues from, as history.",
    claims: [
      { badge: "settled", claim: "Specialisation and trade make both sides better off, even when one is better at everything, because of comparative advantage (Ricardo, 1817); this is one of the most widely agreed results in economics.", sources: ["coreComparative", "mankiwTrade", "ricardo1817"] },
      { badge: "settled", claim: "Prices in competitive markets coordinate the choices of people who never meet, so self-interest can serve the common good (Smith's \"invisible hand\"), within limits Smith himself set out: monopoly, collusion and public goods.", sources: ["coreGoodModel", "smith1776"] },
    ],
    idea: `Every school on these pages claims descent from the classical economists of about 1770–1870. This page is history: their ideas as they wrote them, and what became of them.

**Adam Smith**, *The Wealth of Nations* (1776):

• The [[division-of-labour|division of labour]] makes people far more productive: in his pin factory, ten workers each doing one step made hundreds of times more pins than they could each have made alone.
• The [[invisible-hand|invisible hand]]: "It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest." Markets turn self-interest into service to others.
• **But** Smith also warned that "people of the same trade seldom meet together… but the conversation ends in a conspiracy against the public", argued for public education and infrastructure, and wrote a whole book on moral sentiments.

**David Ricardo**, *On the Principles of Political Economy and Taxation* (1817):

• **Comparative advantage**: countries gain by specialising in what they give up least to make, even if another country is better at everything (Part 2).
• **Rent and distribution**: how income divides between landlords, capitalists and workers, and why landlords gain as population grows.

**John Stuart Mill**, *Principles of Political Economy* (1848): the textbook of its age; separated the laws of production (fixed) from the distribution of income (a matter of social choice), and championed liberty and women's equality.

**Thomas Malthus** (1798) predicted population would outrun food and keep most people near subsistence, which was roughly true of all history before him and wrong ever since.

**What happened next.** Classical economics explained value through costs and labour. In the 1870s the [[marginal-revolution|marginal revolution]] (Jevons, Menger and Walras) explained prices through marginal value and scarcity instead: the start of neoclassical economics. Marx built on the classical labour theory of value; the Austrians and the mainstream built on the marginal revolution.`,
    example: {
      title: "Smith's pin factory and Kōwhai's espresso bar",
      text: `Smith's division of labour is visible in any busy café. One person on the till, one on the machine, one on milk and food: three people specialising make far more coffees an hour than three people each doing everything, because no one switches tasks and each gets faster at theirs.

His limits are visible too. Kōwhai and the café next door competing keeps prices honest; if the street's café owners met to agree prices, that would be Smith's "conspiracy against the public", and illegal under the Commerce Act.`,
    },
    breaks: `**Held up.** Comparative advantage is one of the most agreed results in economics. The invisible hand, with its limits, is the core of Part 2. Smith's warnings about collusion are the basis of competition law.

**Didn't.** The labour theory of value was replaced by marginal analysis. Malthus's population trap was broken by the industrial revolution: incomes rose with population for two centuries. Ricardo expected profits to fall towards zero as land grew scarce; technology kept them up.

**Reading them today.** Smith is claimed by free-marketeers (the invisible hand) and by their critics (his warnings about merchants and his moral philosophy). Both are in his books. Reading the originals is the best guard against people quoting them selectively.`,
    breaksTitle: "What held up, what didn't, and reading them today",
    taughtIn: [
      { idea: "Comparative advantage and the gains from trade (Ricardo).", at: "markets/trade-and-tariffs" },
      { idea: "Prices coordinating choices (Smith's invisible hand, and Hayek's development of it).", at: "markets/prices-as-signals" },
      { idea: "Collusion and competition law (Smith's warning).", at: "competition/competition-policy" },
    ],
    mistakes: [
      "Thinking Smith said markets need no rules. He argued for competition, against collusion, and for public goods like education.",
      "Thinking comparative advantage means being best at something. It means giving up the least to make it.",
    ],
    drills: ["econ-which-school"],
  },
  {
    slug: "reading-arguments",
    title: "How to read an economics argument online",
    icon: "🔎",
    blurb: "What to check before you believe (or share) a claim about the economy, and the common strawmen of \"neoclassical\" economics.",
    claims: [
      { badge: "mostly", claim: "On questions with a large research literature, economists on the Clark Center's panel mostly agree, and their differences don't follow liberal and conservative lines; disagreement is concentrated where the evidence is thin.", sources: ["gordonDahl"] },
      { badge: "settled", claim: "Positive claims (what is, or what will happen) can be checked against evidence; normative claims (what should happen) also depend on values, and economists can disagree about them while agreeing on the facts.", sources: ["mankiwThinking", "coreModels"] },
    ],
    idea: `Economics arguments online often sound more certain, and more divided, than economists are. Six checks help.

**1. Is it positive or normative?** "A higher minimum wage raises some workers' pay and may cost some jobs" is positive: evidence can test it. "The minimum wage should be higher" is normative: it also depends on how you weigh the winners and losers (Part 1). Many arguments slide from one to the other.

**2. What's the badge?** Is the claim settled (🟢), mostly agreed (🟡) or contested (🔴)? Someone presenting a 🔴 question as settled, or a 🟢 one as "just one view", is overstating. Surveys like the Clark Center's show economists agree on more than headlines suggest; their disagreements are mostly where the evidence is thin.

**3. One study, or the weight of evidence?** A single striking study can be wrong. Look for reviews and meta-analyses, which add up many studies (the 🟡 and 🔴 sources on these pages).

**4. Cause, or correlation?** "Countries with high debt grow slowly" doesn't say which causes which (Part 7). Ask how the claim rules out other explanations.

**5. Compared with what?** "This policy has costs" is always true. The question is whether its benefits are bigger than its costs, and how it compares with the alternatives, including doing nothing.

**6. Who's it attacking, and is that fair?** Watch for strawmen:

• "Neoclassical economics assumes people are perfectly rational robots." The simple models do, as a starting point; the mainstream has whole fields (behavioural, information) on what happens when they're not.
• "Economists think markets are always perfect." Textbooks spend chapters on market failure.
• "Economists didn't predict 2008, so economics is useless." Most didn't see that crisis coming, a real failure the field has worked to fix; it doesn't undo what's known about inflation, trade or taxes.
• From the other side: "Heterodox economists are cranks." Several of their ideas (endogenous money, Minsky, behavioural biases) are now mainstream.

[[steel-man|Steel-man]] instead: state the best version of a view you disagree with, ideally in its own writers' words. That's what Part 8 tries to do for each school.`,
    example: {
      title: "Checking a viral claim",
      text: `A post says: "Economists agree: raising the minimum wage destroys jobs. Basic supply and demand!"

• **Positive or normative?** Positive: it's about what happens.
• **The badge?** Part 6 shows the size of the job effect of moderate rises is 🔴 contested: some studies find little or none, others clear losses, and the Clark Center's panel was split. "Economists agree" is false.
• **Strawman?** "Basic supply and demand" leaves out monopsony, which mainstream textbooks teach.
• **What's actually agreed (🟢)?** That a high enough minimum costs jobs, and a minimum below the market wage does nothing.

A fair version: "A very high minimum wage would cost jobs; how much moderate rises cost is debated, and the evidence is mixed." Less shareable, but true.`,
    },
    breaks: `**These checks have limits too.** Surveys measure what economists think, not what's true, and a panel of mostly US economists from a few universities can share blind spots. Consensus has been wrong before (the 1960s faith in a stable inflation–unemployment trade-off). A heterodox claim isn't wrong because it's heterodox, and a mainstream one isn't right because it's mainstream: what matters is the evidence, which is why every badge on these pages cites it.`,
    interactive: "lenses",
    tryThis: [
      "Pick **the 2008 financial crisis** and read the green box first: what most of the schools agree on. Then find the two schools whose remedies are furthest apart (try Austrian and MMT).",
      "Switch to **the 2021–23 inflation** and compare the mainstream with the post-Keynesian card: they agree on the supply shocks, and disagree on the fix.",
      "Pick **a minimum wage rise** and press **Hide the names**. Use what you've read in Part 8 to match each view to its school, then check which ones you mixed up.",
      "For any card you disagree with, try saying its case in your own words before arguing back: that's [[steel-man|steel-manning]].",
    ],
    breaksTitle: "Where these checks break",
    taughtIn: [
      { idea: "Positive and normative statements.", at: "thinking/positive-and-normative" },
      { idea: "The consensus badges and where they come from.", at: "thinking/consensus-badges" },
      { idea: "Models, evidence, and correlation versus cause.", at: "thinking/models-and-evidence" },
    ],
    mistakes: [
      "Treating \"economists disagree\" as meaning anything goes. They agree on a lot; the disagreements are specific, and usually where evidence is thin.",
      "Judging an argument by which school it comes from, rather than by its evidence.",
    ],
    drills: ["econ-read-argument"],
  },
];
