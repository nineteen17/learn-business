import type { Topic } from "./course";
import { LOAN } from "@/data/business";
import { amortise } from "@/lib/nz/loan";

/* Kōwhai's real loan (data/business.ts), so the OCR example matches the books */
const money0 = (n: number) => `$${Math.round(n).toLocaleString("en-NZ")}`;
const money2 = (n: number) => `$${n.toLocaleString("en-NZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const pct = (r: number) => `${+(r * 100).toFixed(2)}%`;
const PAY = amortise(LOAN.principal, LOAN.rate, LOAN.months).payment;
const PAY_UP = amortise(LOAN.principal, LOAN.rate + 0.005, LOAN.months).payment;
const MORE = Math.round((PAY_UP - PAY) * 100) / 100;

/** Part 7 · The whole economy (macroeconomics) */
export const TOPICS_7: Topic[] = [
  {
    slug: "gdp",
    title: "GDP: what's counted and what isn't",
    icon: "📊",
    blurb: "The economy's headline number: what it measures, three ways to add it up, and what it leaves out.",
    claims: [
      { badge: "settled", claim: "Gross domestic product (GDP) is the market value of all the final goods and services produced in a country in a period; it can be measured by adding up spending, incomes or the value each producer adds, and in principle all three give the same total.", sources: ["coreGdp", "mankiwGdp"] },
      { badge: "settled", claim: "GDP is a measure of production, not of wellbeing: it leaves out unpaid work, leisure, the environment and how income is shared, so it's used alongside other measures.", sources: ["coreGdpMeaning", "mankiwGdp"] },
    ],
    idea: `Parts 1–6 looked at one market or one firm at a time. [[macroeconomics|Macroeconomics]] looks at the whole economy: total output, jobs, prices, interest rates. Its headline number is [[gdp|GDP]], gross domestic product: the value of everything produced in the country in a year (or a quarter).

**Three ways to add it up**, which give the same total because every dollar spent is a dollar of someone's income:

• **Spending**: what households, firms (investment), government and overseas buyers spend on New Zealand-made goods and services. Imports are taken off, because they were made elsewhere.
• **Income**: wages plus profits plus the other incomes that production pays.
• **Value added**: each producer's sales minus what it bought from other producers.

**Only final goods count.** Kōwhai's coffee beans are counted once, inside the price of the coffee, not again when the roaster sells them to Kōwhai. That's why the value-added method subtracts what each business buys from others: otherwise the beans would be counted twice.

**Real and nominal.** GDP in today's prices (nominal) can rise just because prices rose. [[real-gdp|Real GDP]] strips out price changes, so it measures the quantity produced. "The economy grew 2%" means real GDP. And to compare living standards, divide by population: [[gdp-per-person|GDP per person]].

**What it leaves out.** GDP counts what's sold (and what government provides). It misses:

• unpaid work: cooking, caring, volunteering;
• leisure: a country that works shorter hours for the same output is better off, but GDP doesn't show it;
• the environment: cutting down a forest adds to GDP, and the lost forest isn't subtracted;
• who gets the income: GDP per person can rise while most people's incomes stall.

That's why New Zealand's Treasury and Stats NZ also track wellbeing measures alongside GDP. GDP is a measure of production, and a good one; it was never meant to measure how well people live.`,
    example: {
      title: "A flat white, counted once",
      text: `Follow one $5.00 flat white through GDP (assumed figures, before GST):

• a farmer sells milk to a processor: $0.20 of value added;
• the processor sells it to Kōwhai's supplier, adding $0.15;
• an overseas grower's beans arrive, roasted in New Zealand: the import isn't New Zealand production, but the roaster's work adds $0.40;
• Kōwhai sells the coffee for $5.00, having bought $1.10 of milk and beans: it adds $3.90 (its wages, rent and profit come out of that).

Value added in New Zealand: $0.20 + $0.15 + $0.40 + $3.90 = **$4.65**. The spending method gets there too: $5.00 of spending, less the imported beans (about $0.35). Adding every sale along the chain would count the milk three times.

If Aroha makes coffee for her family at home, none of it is in GDP, though it's the same coffee.`,
    },
    breaks: `GDP is an estimate, built from surveys, tax data and models, and it's revised, sometimes a lot, years later. The hidden economy (cash jobs, illegal trade) is mostly missing. Some things are hard to price: free online services, quality improvements (a phone today against one ten years ago), and government services, which are valued at what they cost. And GDP counts production in New Zealand, including profits that flow to overseas owners; gross national income (GNI) adjusts for that, which matters for a country with a lot of foreign investment.`,
    mistakes: [
      "Adding up every sale. Only final goods count; the parts and ingredients are already inside their price.",
      "Treating GDP growth as the same as people being better off. It measures production, and leaves out leisure, unpaid work, the environment and who gets the income.",
    ],
    drills: ["econ-gdp-counted", "econ-real-growth"],
  },
  {
    slug: "unemployment",
    title: "Unemployment and its kinds",
    icon: "🧑‍💼",
    blurb: "Who counts as unemployed, and the three reasons people are out of work.",
    claims: [
      { badge: "settled", claim: "The unemployment rate is the share of the labour force (people working or looking for work) who are without work, available and actively looking; people not looking aren't in the labour force at all.", sources: ["coreMacroMeasure", "mankiwUnemployment", "statsNzLabour"] },
      { badge: "settled", claim: "Unemployment has three kinds: frictional (between jobs), structural (skills or places that don't match the jobs) and cyclical (too little demand in a downturn); even a healthy economy has some, so the aim isn't zero.", sources: ["mankiwUnemployment", "coreMacroMeasure"] },
    ],
    idea: `Counting the unemployed is harder than it sounds. Stats NZ's household survey sorts every adult into one of three groups:

• **employed**: did at least an hour's paid work in the survey week;
• **unemployed**: no job, but available to work **and** actively looking;
• **not in the labour force**: everyone else: students, retired people, full-time parents, and people who've given up looking.

The [[labour-force|labour force]] is the first two groups together. The [[unemployment-rate|unemployment rate]] is the unemployed as a share of the labour force. In the September 2026 quarter it was **5.7%** (Stats NZ, seasonally adjusted).

**Three kinds of unemployment:**

• [[frictional-unemployment|Frictional]]: people between jobs, or just starting to look. Finding the right match takes time, and that's healthy: a barista who quits to find a better café is frictionally unemployed for a few weeks.
• [[structural-unemployment|Structural]]: the skills people have, or where they live, don't match the jobs on offer. A mill closes in a small town; the workers' skills aren't what the new jobs need. It lasts longer and needs retraining or moving.
• [[cyclical-unemployment|Cyclical]]: there aren't enough jobs because spending in the whole economy has fallen, in a downturn. This is the kind macroeconomic policy tries to fix.

Even in a boom, frictional and structural unemployment remain. The rate when there's no cyclical unemployment is sometimes called the natural rate, or the rate consistent with steady inflation: pushing unemployment below it tends to push wages and prices up faster (the next topics).`,
    example: {
      title: "Reading the headline number",
      text: `Picture a town of 10,000 adults: 6,600 have work, 400 have none and are looking, and 3,000 are studying, retired or not looking.

• Labour force: 6,600 + 400 = **7,000**.
• Unemployment rate: 400 ÷ 7,000 = **5.7%**.
• Participation rate (the labour force as a share of adults): 7,000 ÷ 10,000 = **70%**.

Now 100 of the job-seekers give up looking. The unemployment rate **falls**, to 300 ÷ 6,900 = 4.3%, even though nobody found a job. That's why economists read the unemployment rate alongside the participation rate and the share of adults employed.`,
    },
    breaks: `The definition misses people who'd like more work: a part-timer who wants full-time hours counts as employed (Stats NZ publishes an "underutilisation" rate to catch them). It also misses discouraged workers who've stopped looking. The three kinds overlap in practice: a downturn that lasts can turn cyclical unemployment into structural, as skills fade and people lose touch with work. And the "natural rate" can't be observed directly; estimates move around and are uncertain.`,
    mistakes: [
      "Counting everyone without a job as unemployed. Students, retirees and people not looking aren't in the labour force.",
      "Thinking zero unemployment is the goal. Some frictional unemployment is a sign people can move to better jobs.",
    ],
    drills: ["econ-unemployment-rate", "econ-unemployment-kind"],
  },
  {
    slug: "inflation",
    title: "Inflation: measuring it and why it hurts",
    icon: "🎈",
    blurb: "How the CPI is built, why inflation matters, and why the target isn't zero.",
    claims: [
      { badge: "settled", claim: "Inflation is a rise in the general level of prices, usually measured by a consumers price index (CPI): the cost of a fixed basket of what households buy, compared with a base period.", sources: ["coreInflationMeasure", "mankiwCpi", "statsNzCpi"] },
      { badge: "settled", claim: "Unexpected inflation redistributes from lenders to borrowers and from people on fixed incomes; high and variable inflation makes prices harder to read and planning harder; deflation brings its own dangers, which is why central banks aim for low, stable, positive inflation.", sources: ["coreInflationCost", "mankiwInflation"] },
      { badge: "settled", claim: "Over long periods, high inflation goes with fast growth in the money supply; very high inflation always involves rapid money creation, usually to pay for government spending.", sources: ["mankiwInflation"] },
    ],
    idea: `[[inflation|Inflation]] is prices in general rising: not one price, but the average across everything people buy. A rise in the price of coffee is a relative price change; inflation is when most prices rise together, so each dollar buys less.

**How it's measured.** Stats NZ's [[cpi|consumers price index]] (CPI) prices a fixed "basket" of what New Zealand households buy (food, rent, petrol, power, insurance, a flat white), weighted by how much households spend on each. Every quarter it re-prices the basket. If it cost $100 in the base period and $103.70 a year later, annual inflation is **3.7%**, which was the figure for the year to the September 2026 quarter.

**Why inflation hurts:**

• **It redistributes, when it's unexpected.** Someone who lent at 5% while inflation runs at 7% is repaid in dollars that buy less: the borrower gains. People on incomes that don't keep up (some pensions, wages fixed in long contracts) lose.
• **It blurs price signals.** Part 2 showed prices carry information. When everything is rising, is your supplier's price rise a real change in costs, or just inflation? Mistakes follow.
• **Costs of changing prices.** Reprinting menus, relabelling, renegotiating ("menu costs").
• **Taxes on paper gains.** Tax brackets and interest income are taxed in dollars, not in real terms, so inflation can raise taxes without anyone voting for it.

**Why not zero?** Central banks aim for low positive inflation (2% in New Zealand). A little inflation gives room to cut [[real-interest-rate|real interest rates]] below zero in a slump, and avoids [[deflation|deflation]], where falling prices make debts heavier and encourage people to delay buying.

**Very high inflation.** Every hyperinflation (Germany in 1923, Zimbabwe in 2008) involved a government printing money to pay its bills. Over long periods, inflation goes with money growth: a point the monetarist economists, led by Milton Friedman, pressed hardest, and now standard. (Part 8 has the monetarists in their own words.)`,
    example: {
      cafe: true,
      title: "Menu prices creeping up",
      text: `Say Kōwhai's flat white was $5.00 two years ago. Milk, beans, rent and wages have all risen. If prices in general have risen 4% and then 3.7%, a flat white that kept pace would now cost $5.00 × 1.04 × 1.037 = **$5.39**.

Aroha faces the menu-cost problem directly: reprinting menus and the board, and the risk customers notice. So cafés tend to raise prices in steps (to $5.50, say) once a year rather than by a few cents each month. Between steps, the real price of the coffee falls; at each step, it jumps. That stepwise, staggered pattern across thousands of businesses is one reason inflation takes time to change direction.

And the loan: Kōwhai owes Harbour Bank in dollars. Higher inflation than expected when the ${pct(LOAN.rate)} rate was fixed makes each dollar of the remaining loan worth less in coffees: good for Kōwhai, bad for the bank.`,
    },
    breaks: `A fixed basket overstates the cost of living a little: people switch away from things that got dearer, new products arrive, and quality improves (all hard to price). Everyone's own inflation differs from the CPI: a renter feels rent rises the CPI averages out. And the effects of inflation depend on whether it was expected: if everyone expects 3% and contracts build it in, the redistribution mostly disappears, which is why surprises do the damage.`,
    mistakes: [
      "Calling one price rising inflation. Inflation is the general level; one price rising faster than others is a relative price change.",
      "Thinking falling inflation means prices are falling. It means they're rising more slowly. Falling prices are deflation.",
    ],
    drills: ["econ-cpi"],
  },
  {
    slug: "business-cycle",
    title: "The business cycle",
    icon: "🔄",
    blurb: "Booms and recessions: why output swings around its trend, and why it hurts.",
    claims: [
      { badge: "settled", claim: "Economies grow over time, but output and employment swing above and below their trend: booms and recessions. Recessions bring higher unemployment, and the losses fall unevenly.", sources: ["coreFluctuations", "mankiwAdAs"] },
      { badge: "settled", claim: "Because wages and prices adjust slowly, a fall in total spending (aggregate demand) reduces output and employment in the short run, not just prices; spending by one is income for another, so a fall can feed on itself.", sources: ["coreDemandShocks", "mankiwAdAs", "keynes1936"] },
    ],
    idea: `Real GDP in New Zealand, as in most countries, has grown most years for decades. But not smoothly: it rises faster in some years, falls in others. The swings around the trend are the [[business-cycle|business cycle]].

• **Expansion (boom)**: output grows faster than usual, unemployment falls, businesses find it harder to hire, and inflation tends to rise.
• **Recession**: output falls. A common rule of thumb is two quarters in a row of falling real GDP. Unemployment rises, and the costs fall hardest on people who lose jobs and on young people trying to start.

**What makes the cycle?** Shocks: things that suddenly change spending or costs. A fall in confidence, a rise in interest rates, a collapse in export prices, a pandemic, an oil shock.

**Why a fall in spending costs jobs.** If wages and prices adjusted instantly, a fall in spending would just make everything cheaper and output wouldn't change. But wages are set in contracts and rarely cut; menus and price lists change slowly. So when spending falls, firms sell less, produce less and hire fewer people.

And it spreads. One person's spending is another's income: when Kōwhai's customers cut back, Kōwhai cuts staff hours, and those staff spend less elsewhere. That chain is the **multiplier** (the government topic below).

These ideas are John Maynard Keynes's, from the 1930s Depression: recessions can be caused by too little demand, wages and prices are sticky, and governments can support demand. They're now part of the mainstream consensus. What's still argued over is how much policy can or should do (the topics that follow, and Part 8).`,
    example: {
      cafe: true,
      title: "A recession at the counter",
      text: `Kōwhai sees a recession before the statistics do:

• **Fewer takeaway coffees** from the building site next door, when construction slows (building and investment fall first and furthest in most recessions).
• **Smaller orders**: a muffin with the coffee becomes just the coffee.
• **Catering dries up** as offices cut budgets.

If sales fall 10%, Aroha has choices: cut casual hours (the cheapest and quickest), delay the new grinder (investment falls), or hold prices and accept lower profit. Each choice cuts someone else's income: the casuals spend less, the equipment supplier sells less. Multiply that by every business, and a dip becomes a recession.`,
    },
    breaks: `"Cycle" suggests regular, predictable waves, but recessions come at irregular intervals and differ in size and cause: some from demand (2008's financial crisis), some from supply (the 1970s oil shocks), some from both (2020). Not every economist agrees demand shocks drive most cycles: real business cycle economists argued that technology and other supply shocks explain much of it, and that fluctuations can be efficient responses. Most now accept a mix, with demand shocks mattering a lot because wages and prices are sticky.`,
    mistakes: [
      "Thinking a recession only means lower prices. With sticky wages and prices, falling demand cuts output and jobs.",
      "Treating the cycle as regular. Recessions are irregular, and each has different causes.",
    ],
    drills: ["econ-shock"],
  },
  {
    slug: "ad-as",
    title: "Aggregate demand and supply",
    icon: "📈",
    blurb: "One picture of the whole economy: why demand shocks and cost shocks look so different.",
    claims: [
      { badge: "settled", claim: "In the aggregate demand–aggregate supply model, a demand shock moves output and the price level in the same direction, while a supply (cost) shock moves them in opposite directions, so it brings higher prices with lower output (stagflation).", sources: ["mankiwAdAs", "coreCycleModel"] },
      { badge: "settled", claim: "In the long run output returns to its potential as wages and prices adjust, so a lasting change in demand changes the price level and inflation, not long-run output.", sources: ["mankiwAdAs", "friedman1968"] },
    ],
    interactive: "ad-as",
    tryThis: [
      "Add a demand shock (more spending): output and prices both rise. Then switch to the long run: output goes back to 100, and prices stay higher.",
      "Add a supply shock (costs up): prices rise but output falls. That's stagflation.",
      "Add both at once: they cancel on output, and add up on prices.",
    ],
    idea: `Part 2's supply and demand works for one market. For the whole economy, economists use a similar picture with different axes: total output (real GDP) along the bottom, and the price level up the side.

• [[aggregate-demand|Aggregate demand]] (AD): total spending on the economy's output at each price level, by households, firms, the government and overseas buyers. It slopes down: a lower price level means people's money goes further, and interest rates and the exchange rate tend to fall, so more is bought.
• **Short-run** [[aggregate-supply|aggregate supply]] (SRAS): how much firms produce at each price level while wages and contracts are fixed. It slopes up: if prices rise while wages don't, producing more pays.
• [[potential-output|Potential output]]: what the economy produces with normal unemployment, set by its workers, capital and technology. In the long run, output comes back to it.

**Two kinds of shock look very different:**

• A **demand shock** shifts AD. More spending raises output **and** prices; less spending lowers both. A central bank can lean against it, because cutting the shock's effect on output also cuts its effect on prices.
• A [[supply-shock|supply shock]] shifts SRAS. Dearer oil raises costs at every level of output, so prices rise **and** output falls: [[stagflation|stagflation]]. Now there's a dilemma: fighting the inflation deepens the slump, and supporting output adds to the inflation.

**In the long run** wages and prices catch up. A permanent rise in demand ends up only raising prices, with output back at potential. That's the monetarist point (Milton Friedman, 1968) now in the consensus: demand policy can't keep output above potential for good; trying just raises inflation.`,
    example: {
      title: "Two shocks New Zealand has had",
      text: `**Demand: the 2021 housing and spending boom.** Low interest rates and government support during the pandemic, rising house prices and pent-up spending pushed demand up. Output rose fast, unemployment fell to its lowest in decades, and prices rose.

**Supply: the 2022 energy and shipping shock.** Russia's invasion of Ukraine pushed up oil and food prices, and shipping and factory disruptions raised costs. Petrol rose about a third in the year to June 2022. Costs up at every level of output: higher prices, with growth held back.

New Zealand got both at once, which is part of why inflation reached 7.3% in the year to June 2022, the highest since 1990 (the 2021–23 topic below).`,
    },
    breaks: `AD–AS is a teaching model with a weakness its critics point out: it's about the price **level**, while central banks care about **inflation** (how fast prices rise). Modern macroeconomics uses models of inflation instead (the next topic, the three-equation model), which give the same main lessons. The "long run" can be long: if a slump damages skills and investment, potential output itself can fall ("hysteresis"), so demand may matter for longer than the model says. And the curves aren't independent: a supply shock that cuts incomes also cuts demand.`,
    mistakes: [
      "Treating every rise in prices the same. Demand-led inflation comes with a boom; cost-led inflation comes with a slump, and calls for a different response.",
      "Thinking more demand raises output for good. In the long run output returns to potential, and only prices stay higher.",
    ],
    drills: ["econ-shock"],
  },
  {
    slug: "three-equation-model",
    title: "The three-equation model: a central bank at work",
    icon: "🎛️",
    blurb: "How modern central banks think: set the interest rate against inflation, and accept a downturn to bring it back.",
    claims: [
      { badge: "settled", claim: "Modern monetary policy is taught with a three-equation model: spending depends on the real interest rate (the IS curve), inflation depends on expected inflation and the output gap (the Phillips curve), and the central bank sets its interest rate to steer inflation back to target, accepting a temporary fall in output to do it.", sources: ["carlinSoskice", "coreInflationTargeting", "corePhillips"] },
      { badge: "settled", claim: "There's no lasting trade-off between inflation and unemployment: holding unemployment below its sustainable rate only makes inflation keep rising, as expectations adjust.", sources: ["corePhillips", "mankiwPhillips", "friedman1968"] },
      { badge: "mostly", claim: "Recent evidence suggests the Phillips curve is quite flat (inflation responds only weakly to unemployment), so anchoring inflation expectations does much of the work.", sources: ["hazellPhillips"] },
    ],
    interactive: "central-bank",
    tryThis: [
      "Use the rule each year (the \"What would the rule say?\" button): inflation returns to 2% over about six years, with a modest downturn.",
      "Start again and hold the rate at 3% every year: with 5% inflation that's a negative real rate, and inflation spirals.",
      "Start again and set 14% in year 1: inflation falls fast, but the output gap is deep. Then try to land it gently.",
    ],
    idea: `This is how central banks, including the Reserve Bank of New Zealand, think about their job. It has three parts:

**1. Spending depends on the real interest rate** (the IS curve). The [[real-interest-rate|real interest rate]] is the interest rate minus inflation. At the **neutral** real rate, the economy neither speeds up nor slows down. Above it, borrowing is dear and saving pays, so spending falls and output drops below potential (a negative [[output-gap|output gap]]). Below it, the reverse.

**2. Inflation depends on the output gap and on expectations** (the [[phillips-curve|Phillips curve]]). When output is above potential, firms are stretched and workers scarce, so wages and prices rise faster. And people's [[inflation-expectations|expectations]] matter: if everyone expects 5% inflation, they set wages and prices accordingly, and inflation stays at 5% unless the gap pushes it.

**3. The central bank chooses the interest rate** (the rule) to bring inflation back to target. It looks ahead, because rates affect spending with a delay.

**The key lesson.** To bring inflation down, the central bank must raise the **real** rate above neutral: so its interest rate has to rise by **more** than inflation did. That cools spending, opens a negative output gap, and inflation falls. The cost is lost output and higher unemployment for a while. The fall in inflation then lets rates come back down.

**No lasting trade-off.** In the 1960s many thought a little more inflation could buy permanently lower unemployment. Milton Friedman argued in 1968 that once people expected the higher inflation, the gain would vanish and inflation would just keep rising. The 1970s proved him right. So the target is inflation, not unemployment: a monetarist idea now at the heart of the consensus. The model itself is New Keynesian: it keeps Keynes's sticky prices and demand-driven fluctuations, and adds the monetarists' expectations and rules.`,
    example: {
      title: "The simulator, step by step",
      text: `Inflation has jumped to 5% after an oil shock. The target is 2% and the neutral real rate is 1%.

• **Doing nothing** (rate at 3%) gives a real rate of 3 − 5 = **−2%**, well below neutral. Spending rises, output goes above potential, and inflation climbs.
• **The rule** sets the rate to inflation + the neutral rate + (inflation − target) = 5 + 1 + 3 = **9%**: a real rate of 4%, three points above neutral.
• Next year output falls 3% below potential, and inflation drops to 3.8%. The rule then says 6.5%, and so on: inflation falls to about 2.2% by year 5 and 2% by year 7, as the rate comes back down to 3% (2% inflation plus the 1% neutral rate).

The real Reserve Bank did something similar: it raised the OCR from 0.25% in 2021 to 5.5% in 2023, and inflation came down from 7.3% to within the 1–3% band by late 2024. The numbers in the simulator are made up and its steps are years; the logic is the same.`,
    },
    breaks: `The model is a simplification: the neutral rate can't be observed and estimates of it shift; the output gap is estimated, often wrongly in real time; and the lags between a rate change and inflation are long and variable (about two years on average, the next topics). It treats the economy as one sector, while rate rises hit borrowers and housing much harder than others. Post-Keynesian critics argue inflation is driven more by conflict over income shares (wages against profits) and costs than by the output gap. And when interest rates hit zero, as in 2009–2015 and 2020, the model's main tool runs out (central banks then turned to buying bonds, "quantitative easing").`,
    mistakes: [
      "Thinking a central bank raises rates by the amount inflation rose. To slow the economy, the real rate must rise, so the policy rate must rise by more.",
      "Thinking low unemployment can be bought permanently with a bit more inflation. Once people expect it, inflation just keeps rising.",
    ],
    drills: ["econ-real-rate", "econ-policy-rule"],
  },
  {
    slug: "money-and-banks",
    title: "Money and banks: where money comes from",
    icon: "🏦",
    blurb: "Banks create money when they lend. Shown as T-accounts, the way Accounting taught them.",
    claims: [
      { badge: "settled", claim: "Most money in a modern economy is bank deposits, created when commercial banks make loans: the loan is the bank's asset and the new deposit its liability; repaying a loan destroys the money. Base money (notes and reserves) is created by the central bank.", sources: ["coreMoneyCreation", "boeMoney"] },
      { badge: "mostly", claim: "The textbook money multiplier (banks lend out a multiple of the reserves they hold) gets the direction of cause wrong for modern banking: banks lend first and find reserves afterwards, limited by profitability, capital rules and the central bank's interest rate.", sources: ["boeMoney", "mankiwMoney"] },
    ],
    interactive: "money-creation",
    tryThis: [
      "Step through: the loan is made (money created), spent (money moves), repaid (money destroyed).",
      "In each step, check that each T-account balances: assets equal liabilities (plus equity).",
    ],
    idea: `[[money|Money]] is whatever people use to pay: it's a medium of exchange, a unit of account (prices are in dollars) and a store of value. In New Zealand that means notes and coins, and, far more, the dollars in bank accounts.

**Two kinds of money:**

• [[base-money|Base money]]: notes and coins, and the [[reserves|reserves]] banks keep in their accounts at the Reserve Bank. Only the Reserve Bank creates it.
• [[bank-money|Bank money]]: deposits in commercial banks (ANZ, ASB, BNZ, Westpac, Kiwibank and others). This is most of the money people use: when you pay by card, a deposit moves.

**Where bank money comes from: lending.** When a bank approves a loan, it doesn't hand over someone else's savings. It types the amount into the borrower's account. The bank gains an [[accounting:asset|asset]] (the loan) and a [[accounting:liability|liability]] (the deposit) at the same moment: double entry. New money now exists that didn't before.

When the borrower spends it, the deposit moves to someone else's account, often at another bank, which the banks settle with reserves. When the loan is repaid, the deposit and the loan cancel: money is destroyed.

**So what limits lending?** Not a pile of deposits. Banks lend when they expect to be repaid at a profit; capital rules (set in New Zealand by the Reserve Bank) require them to fund part of their lending with their own money; and the price of reserves, the interest rate the Reserve Bank sets, feeds into what loans cost. Demand matters too: in a slump, fewer people want to borrow.

This understanding, that banks create money when they lend, was long pressed by post-Keynesian economists, and since a 2014 Bank of England paper it's how central banks themselves describe it.`,
    example: {
      cafe: true,
      title: "Kōwhai's loan, in T-accounts",
      text: `Kōwhai borrowed ${money0(LOAN.principal)} from ${LOAN.lender} in April 2026 (Accounting, Part 1). In Kōwhai's books, the entry was Dr Bank, Cr Loan: an asset and a liability.

The bank's books are the mirror image: Dr Loan to Kōwhai (its asset), Cr Kōwhai's deposit (its liability, because it owes Kōwhai that money on demand). Nobody's deposit fell to make the loan: the ${money0(LOAN.principal)} in Kōwhai's account was new money.

Kōwhai then spent it on the espresso machine and fit-out. Those deposits moved to the suppliers' banks. And each month, as Kōwhai repays ${money2(PAY)}, part is interest (the bank's income), and the rest cancels a slice of the loan and the same amount of deposit money.`,
    },
    breaks: `Many textbooks still teach the [[money-multiplier|money multiplier]]: a bank receives a deposit, keeps a fraction as reserves and lends out the rest, which is redeposited and lent again, so reserves × (1 ÷ the reserve ratio) gives the money supply. As a description of how banks decide, it has cause and effect backwards: banks lend first, and the central bank supplies the reserves needed at its chosen interest rate. New Zealand, like many countries, has no reserve requirement at all. The multiplier survives as an accounting ratio between broad money and base money, but that ratio isn't stable and doesn't drive lending. In 2009–21, central banks created huge amounts of reserves (quantitative easing) and broad money rose far less than the multiplier predicts.

The simplified T-accounts also leave out a lot: interest, the bank's own capital, and the fact that banks do compete for deposits, because losing deposits means paying for reserves.`,
    mistakes: [
      "Thinking banks lend out savers' deposits. Lending creates new deposits; the loan comes first.",
      "Thinking repaying a loan just moves money back to the bank. It cancels the deposit: money is destroyed.",
    ],
    drills: ["econ-money-creation"],
  },
  {
    slug: "ocr",
    title: "The Reserve Bank and the OCR",
    icon: "🏛️",
    blurb: "What the OCR is, how a change reaches Kōwhai's loan, its customers and its prices, and why it takes so long.",
    claims: [
      { badge: "settled", claim: "Central banks steer inflation mainly through a short-term interest rate (in New Zealand, the official cash rate, the OCR), which passes into lending and deposit rates, asset prices, the exchange rate and expectations, and through them into spending and prices.", sources: ["coreTransmission", "coreInflationTargeting", "rbnzAct"] },
      { badge: "mostly", claim: "Monetary policy works with long and variable lags: on average prices take about two years or more to respond fully to a rate change, with large differences between countries and episodes.", sources: ["havranekLags"] },
    ],
    idea: `The Reserve Bank of New Zealand's job, under the Reserve Bank of New Zealand Act 2021, is "achieving and maintaining stability in the general level of prices over the medium term". (Until December 2023 it also had to support maximum sustainable employment; a 2023 amendment took that out.) The Minister of Finance sets the detail in a remit: keep annual CPI inflation between **1% and 3%** over the medium term, focusing on **2%**.

The Reserve Bank's [[monetary-policy-committee|Monetary Policy Committee]] meets seven times a year and sets the [[ocr|OCR]], the official cash rate: the interest rate the Reserve Bank pays on banks' reserves (and, roughly, what it charges to lend them reserves overnight). Banks won't lend to each other much below it, or pay much less for funding, so it anchors short-term interest rates across the economy.

**How a change in the OCR reaches spending** (the transmission):

• **Borrowing costs.** Floating mortgage and business loan rates move within days; fixed rates move as they come up for renewal. Most New Zealand mortgages are on fixed rates, often for a year or two, so a rise reaches households over a year or more.
• **Saving.** Term deposits pay more, so saving is more attractive than spending.
• **Asset prices.** Dearer borrowing cools house prices, and people who feel less wealthy spend less.
• **The exchange rate.** Higher New Zealand rates draw money from overseas, which pushes the dollar up, making imports cheaper (the exchange rate topic).
• **Expectations.** If businesses believe the Reserve Bank will get inflation back to 2%, they set prices and wages with that in mind.

All of this takes time. On average across many studies, prices take about two years to respond fully, which is why the Reserve Bank sets the OCR for where inflation is heading, not where it is now.`,
    example: {
      cafe: true,
      title: "An OCR rise reaches Kōwhai",
      text: `Say the Reserve Bank raises the OCR by 0.5 percentage points (an assumed rise; for the current OCR, see rbnz.govt.nz).

**The loan.** Kōwhai's ${money0(LOAN.principal)} loan is fixed at ${pct(LOAN.rate)} for its five years, so its ${money2(PAY)} monthly repayment doesn't change. If it were floating and rose to ${pct(LOAN.rate + 0.005)}, the repayment would rise to ${money2(PAY_UP)}: **${money2(MORE)} a month** more. A new loan for a second machine would cost more too, so Aroha might delay it: the investment channel.

**The customers.** Many have mortgages. As their fixed terms end, a household with a $500,000 mortgage pays roughly $2,500 a year more in interest after a 0.5-point rise. Fewer coffees out, smaller orders.

**The prices.** With customers cutting back, Aroha is slower to raise prices, and so are her suppliers. A higher dollar makes imported beans a little cheaper. That's the point: over a year or two, prices rise more slowly across thousands of businesses like Kōwhai.`,
    },
    breaks: `The transmission depends on the economy's structure, which changes: when most mortgages were floating, a rise hit within weeks; with most on fixed terms, it takes longer. Higher rates fall unevenly: hard on new home buyers, businesses with debt and the building industry, and kind to savers. The Reserve Bank can't fix a supply shock at its source, only stop it spreading into lasting inflation. And it watches more than the CPI: since the 2021 Act it also has a financial stability objective, though monetary policy itself is aimed at prices.`,
    mistakes: [
      "Thinking the OCR is the interest rate on loans. It's the rate on banks' reserves; loan rates are set by banks, and follow it, plus a margin.",
      "Expecting an OCR rise to lower inflation straight away. It works with a lag of a year or two.",
    ],
    drills: ["econ-ocr-effect", "econ-real-rate"],
  },
  {
    slug: "central-bank-independence",
    title: "Central bank independence and credibility",
    icon: "🛡️",
    blurb: "Why governments hand interest rates to an independent bank, and why being believed matters so much.",
    claims: [
      { badge: "settled", claim: "If people believe the central bank will hit its target, inflation expectations stay anchored, wages and prices are set with the target in mind, and inflation is cheaper to control; that credibility is built by a clear target and a record of meeting it.", sources: ["coreAnchored", "carlinSoskice"] },
      { badge: "mostly", claim: "Countries with more independent central banks have had lower and more stable inflation, with no clear cost in growth; how much independence itself causes this is debated, and independence comes with accountability.", sources: ["alesinaSummers"] },
    ],
    idea: `A government that sets interest rates itself has a temptation: cut rates before an election for a quick boom, and leave the inflation for later. People learn to expect that, so they build higher inflation into wages and prices, and the country ends up with more inflation and no extra growth.

**The fix is to tie your own hands.** Hand interest rates to an independent central bank with a clear target and the freedom to hit it. New Zealand was the first country to do this in law, in the Reserve Bank of New Zealand Act 1989, with an explicit inflation target agreed with the Minister of Finance. Many countries followed.

**Credibility.** When people believe the bank will get inflation back to target, [[inflation-expectations|expectations]] stay [[anchored-expectations|anchored]] near 2% even when inflation jumps. A business that expects 2% inflation next year doesn't raise its prices 7% just because this year's inflation was 7%. So a credible bank needs smaller rate rises, and smaller downturns, to bring inflation back. The 1970s showed the reverse: once expectations came unanchored, it took deep recessions in the early 1980s to bring them down.

**Accountability.** Independence isn't freedom from scrutiny. The Reserve Bank publishes its forecasts and reasons, its committee's decisions are recorded, the Minister sets its remit, and Parliament can change the law.

These ideas (that credibility and rules matter, and that discretion can backfire) came from the monetarists and the "rational expectations" economists of the 1970s, and are now part of the consensus.`,
    example: {
      title: "Why the target matters for a price list",
      text: `When Aroha's suppliers review their prices each year, they look at what they expect costs to do. If they trust that inflation will be back near 2%, a supplier that faced 6% cost rises this year might raise prices 4% and expect next year to be calmer. If they think inflation will stay high, they raise 7% to be safe, and the expectation makes itself true.

In 2022–24 inflation in New Zealand and most rich countries came back down without the deep recessions of the early 1980s. Economists widely credit that partly to expectations staying anchored this time: people believed the central banks would act, and they did.`,
    },
    breaks: `Independence moves big decisions away from elected politicians, which some argue is undemocratic, especially when central banks' actions (buying bonds, raising rates) shift wealth between groups. The evidence that independence lowers inflation comes mostly from rich countries in the 1970s–80s, and countries that chose independence may already have disliked inflation. Independence can be eroded by appointments or pressure. And it doesn't settle what the target should be: inflation alone, or inflation and employment (New Zealand has had both, changing in 2018 and 2023).`,
    mistakes: [
      "Thinking independence means the central bank sets its own goals. In New Zealand the law and the Minister's remit set the target; the bank chooses how to reach it.",
      "Thinking credibility is just reputation. It changes behaviour: anchored expectations make inflation cheaper to bring down.",
    ],
    drills: ["econ-policy-rule"],
  },
  {
    slug: "fiscal-policy",
    title: "Government spending, tax and the multiplier",
    icon: "🏗️",
    blurb: "Can government spending lift a slump? Yes, most agree. By how much? That's argued.",
    claims: [
      { badge: "settled", claim: "Automatic stabilisers (tax revenue falls and benefit spending rises in a downturn) cushion recessions without any new decision; deliberate (discretionary) changes to spending and taxes are fiscal policy.", sources: ["coreFiscalMultiplier", "mankiwPolicy"] },
      { badge: "mostly", claim: "Extra government spending or tax cuts raise output and employment in a slump: in 2014, 97% of a panel of leading economists agreed the 2009 US stimulus had lowered unemployment.", sources: ["clarkStimulus", "coreFiscalMultiplier"] },
      { badge: "contested", claim: "How much output each dollar of government spending adds (the fiscal multiplier) is disputed: most average estimates are between 0.6 and 1, but whether it's much larger in a deep slump or when interest rates are stuck at zero is still argued.", sources: ["rameyMultiplier"] },
    ],
    idea: `[[fiscal-policy|Fiscal policy]] is the government's spending and taxing. It affects the whole economy two ways:

• [[automatic-stabilisers|Automatic stabilisers]] work without anyone deciding anything. In a downturn, people earn less so pay less tax, and more people get benefits. That props up spending just when it falls. In a boom, the reverse cools things.
• **Discretionary** policy: deliberate changes, such as a building programme, a tax cut or the 2020 wage subsidy.

**The multiplier.** When the government spends $1 on a new road, the builders earn $1. They spend part of it (say 60c), which becomes someone else's income, who spends part of that, and so on. Add up all the rounds and the total rise in GDP can be more than $1. The [[fiscal-multiplier|fiscal multiplier]] is that total for each dollar spent.

**Why it might be smaller than that:**

• **Leakages**: part of each round goes on imports (made elsewhere), tax and saving. New Zealand imports a lot, so its multiplier is smaller than a big economy's.
• **The central bank responds.** If the economy is near full capacity, the Reserve Bank raises the OCR to stop inflation, which cuts private spending: [[crowding-out|crowding out]].
• **People look ahead.** Some may save a tax cut, expecting higher taxes later.

**Why it might be bigger:** in a deep slump with interest rates at zero, the central bank won't offset the spending, many households spend every extra dollar, and idle workers and machines can be put to use.

That governments can support demand in a slump is Keynes's idea and now mainstream. The size is the argument: most estimates of the average spending multiplier are between about 0.6 and 1; whether it's well above 1 in deep recessions is where the evidence splits.`,
    example: {
      title: "New Zealand's 2020 wage subsidy",
      text: `When the first lockdown began in March 2020, the government paid employers a flat weekly amount for each worker they kept on. Businesses like Kōwhai, which couldn't open, kept paying staff; staff kept spending on what they could.

It was a large discretionary policy, aimed partly at keeping people attached to their jobs (so the economy could restart quickly) and partly at supporting demand. Unemployment rose far less than many feared, and the economy bounced back fast in late 2020. How much of that was the subsidy, how much the low interest rates, and how much the virus being eliminated quickly is hard to separate: the same identification problem that makes the multiplier hard to measure.`,
    },
    breaks: `The simple multiplier model (1 ÷ (1 − the share of each extra dollar spent)) gives big numbers that ignore imports, tax, saving and the central bank's response. Measuring the real multiplier is hard because governments usually spend more when the economy is weak, so spending and slumps go together: researchers look for spending changes unrelated to the cycle (military build-ups, for instance). Timing matters too: by the time a building programme gets going, the recession may be over. And the composition matters: spending on things that raise future productivity (infrastructure, skills) adds to long-run growth in a way transfers don't.`,
    mistakes: [
      "Using the textbook multiplier formula as a real estimate. Real multipliers are smaller, because of imports, taxes, saving and the central bank's response.",
      "Thinking the multiplier is one fixed number. It depends on the state of the economy and what the central bank does.",
    ],
    drills: ["econ-multiplier"],
  },
  {
    slug: "government-debt",
    title: "Government debt",
    icon: "🧾",
    blurb: "How much is too much? The positions, the evidence, and Modern Monetary Theory and its critics.",
    claims: [
      { badge: "contested", claim: "Whether high government debt slows growth, and above what level, is disputed: an influential study found growth fell sharply above 90% of GDP, but correcting its errors removed the sharp threshold, and which causes which is unclear.", sources: ["reinhartRogoff", "herndonCritique"] },
      { badge: "contested", claim: "How costly debt is depends on interest rates against growth: when the interest rate on debt is below the growth rate, debt can be rolled over without later tax rises, but rates can rise, and economists disagree how much room that gives.", sources: ["blanchardDebt"] },
      { badge: "mostly", claim: "A government borrowing in its own currency can't be forced to default, since its central bank can create the currency; but it can't fund unlimited spending that way without causing inflation. Surveyed economists reject the claim that such governments needn't worry about deficits.", sources: ["clarkMmt"] },
    ],
    idea: `When a government spends more than it collects in tax, it runs a [[budget-deficit|deficit]] and borrows the difference, mostly by selling bonds. The total borrowed over the years is [[government-debt|government debt]], usually compared with GDP (debt as a percentage of a year's output), since a richer economy can carry more.

**What's agreed:**

• Borrowing in a recession is normal and sensible: the automatic stabilisers do it on their own.
• What matters is debt relative to the economy, and the interest rate against the growth rate. If the economy grows faster than the interest on the debt, debt shrinks as a share of GDP even with small deficits.
• Debt is a burden if it pays for things with no future benefit, and can be worthwhile if it pays for things that do (infrastructure, education).

**What's argued over (🔴):**

• **"Too much debt slows growth."** A 2010 study by Reinhart and Rogoff found countries with debt above 90% of GDP grew much more slowly, and it was widely cited in arguments for austerity. In 2013 a graduate student, Thomas Herndon, and his professors found a spreadsheet error and other problems; corrected, there was no sharp threshold. High debt and slow growth do go together, but slow growth also raises debt.
• **"Debt is cheap when rates are low."** Olivier Blanchard (2019) showed that when interest rates are below growth, as they were for decades, debt costs less than people assumed. Others warned rates could rise, and in 2022–23 they did.

**Modern Monetary Theory (MMT).** MMT economists stress that a country that borrows in its own currency (New Zealand, the US, Japan) can't be forced to default: its central bank can always create the dollars to pay. That part is now widely accepted. Their conclusion is that the real limit on spending is inflation, not debt, and taxes are a tool to control inflation. Mainstream critics answer that creating money to pay for spending does cause inflation once the economy is near capacity, that the limit can arrive suddenly, and that inflation is harder to stop than to start. In a 2019 survey every economist on the Clark Center's panel rejected the statement that such countries "should not worry about government deficits". MMT economists say that misstates their view. (Part 8 gives MMT its own page.)`,
    example: {
      title: "Debt as a share of the economy",
      text: `Picture an economy with GDP of $400 billion and government debt of $160 billion: debt is 160 ÷ 400 = **40% of GDP**.

Next year GDP grows 4% in dollars (2% real growth plus 2% inflation) to $416 billion. If the government's deficit is $8 billion, debt rises to $168 billion: 168 ÷ 416 = **40.4%**. A deficit of $6.4 billion would keep the ratio at exactly 40%.

So a growing economy can run small deficits forever without its debt ratio rising. The danger comes when the interest rate on the debt rises above growth, or deficits stay large.`,
    },
    breaks: `Debt ratios across countries aren't directly comparable: some count state-owned businesses or local government, some report net debt (minus financial assets) and some gross. The debt a country can safely carry depends on who holds it (its own citizens or foreigners), what currency it's in, how long until it must be repaid, and how much markets trust the government, which can change fast. Countries that borrow in foreign currencies (or, like eurozone countries, can't create their own) can and do default. And how much debt is "too much" is partly a question of values: who should pay for today's spending, now or later.`,
    mistakes: [
      "Treating government debt like a household's. A government lives indefinitely, can tax, and (if it borrows in its own currency) its central bank can create money; the limit is inflation and trust, not running out of cash.",
      "Thinking borrowing in your own currency means deficits never matter. Creating money to pay for spending causes inflation once the economy is near capacity.",
    ],
    drills: ["econ-debt-ratio"],
  },
  {
    slug: "inflation-2021-23",
    title: "What caused the 2021–23 inflation?",
    icon: "🔥",
    blurb: "Demand, supply chains, energy, profits: what the evidence says, and what's still argued.",
    claims: [
      { badge: "mostly", claim: "The 2021–23 inflation came from both strong demand (stimulus, low interest rates, reopening) and supply shocks (energy and food prices, shipping and shortages of goods); studies of the US find price shocks drove most of the early rise, and tight labour markets mattered more later.", sources: ["bernankeBlanchard", "corePandemicInflation"] },
      { badge: "contested", claim: "How much rising profits drove inflation is disputed: one IMF study attributed about 45% of euro area inflation in 2022–23 to profits, as firms passed on costs by more than their costs rose; others argue profits rose because of the shocks rather than causing them.", sources: ["imfProfits"] },
    ],
    idea: `In the year to June 2022, New Zealand's CPI rose **7.3%**, the most since 1990. Most rich countries had their highest inflation in 30–40 years. What caused it is a live debate, and it matters for what central banks do next time.

**The main explanations (all have evidence; the argument is about weights):**

• **Demand.** Governments supported incomes heavily during the pandemic, central banks cut rates to near zero, and people who couldn't travel or eat out saved, then spent. Spending switched to goods (furniture, electronics, home renovation) at the moment factories and ships were disrupted. In New Zealand, low rates fuelled a house price boom, and building costs soared.
• **Supply chains.** Factory shutdowns, port congestion and shortages of shipping containers and computer chips pushed up the cost of goods.
• **Energy and food.** Russia's invasion of Ukraine in February 2022 pushed up oil, gas, fertiliser and grain prices. Petrol in New Zealand rose about 32% in the year to June 2022.
• **Labour markets.** Unemployment fell to its lowest in decades in many countries, including New Zealand; with workers scarce, wages rose faster, which keeps inflation going.
• **Profits.** Some argue firms used the confusion to raise prices by more than their costs ("greedflation" in the headlines). An IMF study found rising profits accounted for about 45% of euro area inflation in 2022–23. Critics answer that profits rose because of the shocks (energy companies and shippers gained from high prices) and fell back as competition returned, and that firms didn't suddenly become greedier.

**What the evidence suggests (🟡):** A careful study of the US by Ben Bernanke and Olivier Blanchard found most of the early inflation came from price shocks (energy, food, shortages), with tight labour markets mattering little at first but more lastingly later. Most economists see a mix: supply shocks lit the fire, strong demand and late rate rises let it spread.`,
    example: {
      cafe: true,
      title: "Kōwhai's costs in 2022",
      text: `A café saw every channel at once (an illustration, not Kōwhai's books):

• **Energy and freight**: suppliers added fuel surcharges to deliveries.
• **Food**: dairy, flour and oil prices jumped worldwide.
• **Wages**: with few people looking for work, cafés had to pay more to hire baristas.
• **Demand**: customers with savings and cheap mortgages kept coming.

Each cost rise was a real reason to raise prices; strong demand meant customers accepted them. Whether a café's margin went up or down depended on how much it raised prices compared with its costs: the profits debate, one business at a time.`,
    },
    breaks: `Separating the causes is hard: the same years had a pandemic, record stimulus, a war, and a shift from services to goods, all interacting. Studies use models that assume a structure, and get different weights. Most of the careful work is on the US and Europe; New Zealand's mix (house prices, building costs, a small open economy with a floating exchange rate) was different. And hindsight is easy: in 2021 most central banks, including the Reserve Bank, judged the rise would be temporary, and were late raising rates.`,
    mistakes: [
      "Picking one cause. The evidence points to a mix; the argument is about the weights.",
      "Thinking higher profits during inflation prove firms caused it. Profits can rise because of a shock, as well as cause inflation.",
    ],
    drills: ["econ-shock"],
  },
  {
    slug: "financial-crises",
    title: "Financial crises: Minsky and 2008",
    icon: "💥",
    blurb: "Why banking systems are fragile, how stability breeds instability, and what changed after 2008.",
    claims: [
      { badge: "settled", claim: "Banks are fragile by design: they fund long-term loans with short-term deposits and borrow heavily against little capital (leverage), so a fall in asset values or a loss of confidence can trigger runs and failures that spread through the system.", sources: ["coreBankRisk", "coreFinancialStability"] },
      { badge: "mostly", claim: "Rapid growth in bank lending is a strong warning sign of financial crises; across 14 countries and 140 years, crises are typically \"credit booms gone bust\".", sources: ["schularickTaylor", "coreFinancialStability"] },
    ],
    idea: `Banks do something useful and risky: they take deposits people can withdraw any time and lend them out for years. They also run with high [[leverage|leverage]]: most of what they lend is funded by deposits and borrowing, with only a thin slice of their own capital. If a bank's assets fall by more than that slice, it's insolvent.

**Why trouble spreads:**

• **Runs.** If depositors fear a bank will fail, it's rational to withdraw first, and a [[bank-run|bank run]] can bring down even a sound bank.
• **Fire sales.** A bank in trouble sells assets fast, pushing their prices down, which hits every other bank holding them.
• **Connections.** Banks lend to each other; one failure creates losses at others.

**Stability breeds instability.** Hyman Minsky, a post-Keynesian economist, argued that long calm periods make lenders and borrowers bolder. Borrowers move from loans they can repay from income, to loans they can only service, to loans that depend on asset prices rising. When prices stop rising, the whole structure falls. Ignored for decades, his idea was everywhere after 2008, when the sudden collapse was called a "Minsky moment". The evidence supports him: across 140 years, the best predictor of a crisis is a boom in bank lending.

**2008.** US house prices rose for years on easy mortgages, many to borrowers who could only repay if prices kept rising. The loans were bundled into securities and sold worldwide. When prices fell, losses spread; in September 2008 Lehman Brothers failed, lending between banks froze, and the world fell into the deepest recession since the 1930s.

**What changed.** Banks must now hold more capital and more easily sold assets; central banks watch credit growth and house prices ("macroprudential" policy). In New Zealand the Reserve Bank limits high loan-to-value mortgage lending and set much higher capital requirements for banks after 2019.`,
    example: {
      title: "Leverage in numbers",
      text: `A bank has $100 of loans, funded by $95 of deposits and borrowing and $5 of its own capital. It's leveraged 20 to 1.

If 3% of its loans go bad, it loses $3: capital falls to $2, still solvent. If 6% go bad, it loses $6, more than its $5 of capital: it can't repay all its depositors.

Now give it $10 of capital per $100 of loans. It survives losses of up to 10%. That's the logic of higher capital requirements: they make each bank less profitable in good times, and much less likely to fail in bad.`,
    },
    breaks: `Crises are easier to explain after the event than to predict: credit booms often end without a crisis, and warning signs are noisy. Regulation pushes risk into less regulated places ("shadow banks"). Rescues prevent collapse but teach banks that they'll be rescued next time (Part 4's moral hazard). And how much capital banks should hold is argued: banks say higher requirements make loans dearer; many economists say the extra cost is small next to the cost of crises.`,
    mistakes: [
      "Thinking a bank run only hits bad banks. Fear can bring down a sound bank, because no bank keeps all deposits in cash.",
      "Thinking calm times mean low risk. Minsky's point is that calm encourages the borrowing that makes the next crisis.",
    ],
    drills: ["econ-leverage"],
  },
  {
    slug: "exchange-rates",
    title: "Exchange rates and trade",
    icon: "💱",
    blurb: "What moves the New Zealand dollar, and why a falling dollar makes imported beans dearer.",
    claims: [
      { badge: "settled", claim: "A floating exchange rate is set by demand and supply for the currency; a fall in the dollar makes imports dearer and exports more competitive, and higher domestic interest rates tend to raise the currency.", sources: ["coreExchangeRate", "mankiwOpen"] },
      { badge: "mostly", claim: "Exchange rates move towards purchasing-power parity (equal prices across countries) only slowly: deviations take about three to five years to halve, and short-run swings are large.", sources: ["rogoffPpp"] },
    ],
    interactive: "exchange-rate",
    tryThis: [
      "Drag the NZ dollar down from US$0.60 to US$0.50: the beans in each coffee cost 20% more.",
      "Drag it up to US$0.70: the same beans are cheaper. Who loses from a strong dollar?",
    ],
    idea: `The [[exchange-rate|exchange rate]] is the price of one currency in another: "the dollar is at 60 US cents" means NZ$1 buys US$0.60. New Zealand's dollar floats: its price is set by demand and supply in currency markets, every second.

**What moves it:**

• **Trade.** Overseas buyers of New Zealand milk powder, meat, logs and tourism need NZ dollars, which pushes the dollar up. When dairy prices rise, the dollar tends to rise too.
• **Interest rates.** If New Zealand rates rise relative to others, investors move money here to earn them, which pushes the dollar up. That's one channel of the OCR.
• **Risk.** In a global panic, investors flee to big "safe" currencies, and small currencies like the NZ dollar fall.

**What it does:**

• A **falling dollar** makes imports dearer (coffee beans, fuel, cars, machines) and exports more competitive (a farmer paid US$1 gets more NZ dollars). It adds to inflation.
• A **rising dollar** does the reverse: cheaper imports and travel, harder times for exporters and tourism.

**Purchasing-power parity.** In the long run, you might expect a coffee to cost the same everywhere once converted, since otherwise traders would buy where it's cheap: [[purchasing-power-parity|purchasing-power parity]] (PPP). It holds only loosely and slowly, because a lot of what we buy (rent, a barista's time) can't be traded.

New Zealand floated its dollar in 1985. Fixing it would mean giving up control of interest rates (which would have to follow the country it's pegged to), so most economists see the float as the right choice for a small trading economy, cushioning shocks: when export prices fall, so does the dollar, which helps exporters.`,
    example: {
      cafe: true,
      title: "Imported beans and the dollar",
      text: `Green coffee beans are traded in US dollars. At an assumed US$7 a kilo, Kōwhai's roaster pays:

• at US$0.60 to the NZ dollar: 7 ÷ 0.60 = **$11.67** a kilo;
• at US$0.50: 7 ÷ 0.50 = **$14.00**, 20% more.

About 20 g of green beans go into a coffee, so the beans in each cup rise from about $0.23 to $0.28. That's a few cents, but on every coffee, and the same fall raises fuel, cups, machines and milk powder for some suppliers. A dollar that falls by a sixth shows up on the menu within a year or so. (Assumed figures; the roaster's own wages and costs are in NZ dollars, so its price rises by less than the beans' share.)`,
    },
    breaks: `Exchange rates are notoriously hard to forecast: in the short run they're driven by expectations, risk appetite and capital flows that no model captures well. Businesses that import can hedge (fix a rate in advance with their bank), which delays the effect. And the "pass-through" from the dollar to shop prices is partial and slow: importers and retailers absorb some changes in their margins rather than reprice every week.`,
    mistakes: [
      "Thinking a strong dollar is always good. It makes imports and travel cheaper, but hurts exporters and tourism.",
      "Getting the direction backwards: if the NZ dollar falls from US$0.60 to US$0.50, imports priced in US dollars get dearer, not cheaper.",
    ],
    drills: ["econ-exchange-rate"],
  },
  {
    slug: "growth",
    title: "Growth: capital, technology, institutions",
    icon: "🌱",
    blurb: "Why some countries are rich: more capital, better technology, and the institutions behind both.",
    claims: [
      { badge: "settled", claim: "Living standards over the long run depend on productivity (output per hour), which grows with more capital per worker and better technology and skills; because more capital alone runs into diminishing returns, lasting growth comes mainly from new technology and better ways of working.", sources: ["coreGrowthCapital", "mankiwGrowth"] },
      { badge: "mostly", claim: "Institutions (secure property rights, the rule of law, limits on rulers' power) are a fundamental cause of differences in income between countries, though how much, and how to measure it, is debated.", sources: ["ajrInstitutions", "coreInstitutions"] },
    ],
    idea: `Over a few years, the business cycle dominates. Over decades, growth is all that matters: a country growing 2% a year doubles its income in about 35 years; at 1%, it takes 70. (The "rule of 70": years to double ≈ 70 ÷ the growth rate.)

**What makes output per person grow?** [[productivity|Productivity]]: output per hour of work. It rises with:

• **Capital**: machines, buildings, computers, roads. A barista with a two-group espresso machine makes more coffees than one with a stovetop pot.
• **Human capital**: skills and education (Part 6).
• **Technology and know-how**: better machines, better methods, better management.

**Why capital alone isn't enough.** Each extra machine adds less than the last (Part 3's diminishing returns). A café with one espresso machine gains a lot from a second; a café with ten gains little from an eleventh. So a country can't grow forever just by saving and building more: lasting growth needs new technology and better ways of working.

**Why don't poor countries just copy?** Technology is largely free to copy, yet the gaps between countries are huge. Many economists now point to [[institutions|institutions]]: the rules of the game. Where property is secure, contracts are enforced, rulers are limited and people can keep the rewards of investing and innovating, they invest and innovate. Daron Acemoglu, Simon Johnson and James Robinson (Nobel prize 2024) showed that former colonies where Europeans set up institutions protecting property became richer than those where they set up institutions to extract wealth. This idea, from institutional economics, is now part of the consensus, though its size is debated.

New Zealand is rich by world standards, but its productivity has grown slowly for decades compared with similar countries. The Productivity Commission and others have pointed to its small size and distance from big markets, low investment in capital per worker, and housing and infrastructure costs.`,
    example: {
      cafe: true,
      title: "Growth at Kōwhai's scale",
      text: `Kōwhai makes more coffees per barista-hour in three ways:

• **Capital**: a second grinder, so baristas don't wait (until a third adds little: diminishing returns).
• **Skills**: a trained barista works faster, with less waste.
• **Know-how**: a better layout, ordering on an app so the queue moves faster.

The first runs out; the last two can keep going. Across the whole economy, that's why productivity growth comes mostly from ideas, and why the institutions that reward investing in them matter so much.`,
    },
    breaks: `Growth theory explains a lot about the past, less about how to make a particular country grow faster: the same policy works in one place and not another. Institutions are hard to measure, and they're shaped by wealth as well as shaping it. GDP growth also carries costs GDP doesn't count (the environment, the earlier GDP topic), and whether growth can continue while cutting emissions is its own debate. Geography, culture, trade, and plain luck all have their advocates.`,
    mistakes: [
      "Thinking more investment alone gives lasting growth. Capital runs into diminishing returns; lasting growth needs better technology and ideas.",
      "Treating small differences in growth rates as unimportant. Over decades, 1% against 2% a year is the difference between doubling income in 70 years or 35.",
    ],
    drills: ["econ-doubling"],
  },
];
