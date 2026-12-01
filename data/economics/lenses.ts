/**
 * "One event, every lens": how each school of thought explains one event, and what it would do, side by side.
 * Each view is the school's own case, in its own terms (from its page in Part 8), not an agreed fact:
 * what's agreed is in `agreed`, which links to the topic that teaches the evidence.
 */

export type SchoolKey =
  | "mainstream" | "keynesian" | "monetarist" | "post-keynesian" | "austrian"
  | "mmt" | "marxian" | "behavioural" | "institutional";

export const LENS_SCHOOLS: SchoolKey[] = [
  "mainstream", "keynesian", "monetarist", "post-keynesian", "austrian", "mmt", "marxian", "behavioural", "institutional",
];

export interface LensEvent {
  key: string;
  title: string;
  icon: string;
  /** what happened, in plain words */
  what: string;
  /** what most of the schools (and the evidence) agree on */
  agreed: string;
  /** "part-slug/topic-slug" of the topic that teaches the evidence */
  at: string;
  /** each school: what caused it, and what to do */
  views: Record<SchoolKey, { cause: string; fix: string }>;
}

export const LENS_EVENTS: LensEvent[] = [
  {
    key: "2008",
    title: "The 2008 financial crisis",
    icon: "🏦",
    what: "US house prices began falling in 2006. Losses on mortgages spread through banks around the world, the investment bank Lehman Brothers failed in September 2008, lending froze, and rich countries fell into their deepest recession since the 1930s.",
    agreed: "Almost everyone now agrees a boom in credit and household debt set it up, and that banks' fragility turned a housing bust into a world recession. Mainstream models now include banks and finance, which most left out before 2008.",
    at: "economy/financial-crises",
    views: {
      mainstream: {
        cause: "A housing and credit boom, bad incentives in lending, too little capital in banks, and a run on banks' short-term funding.",
        fix: "Central banks lend freely and cut rates to zero, then buy bonds; governments rescue banks and add stimulus. Afterwards, make banks hold much more capital.",
      },
      keynesian: {
        cause: "A collapse in spending by households and firms, with interest rates stuck at zero (a liquidity trap), so monetary policy ran out of room.",
        fix: "Government spending and tax cuts to replace the missing demand, kept up until the recovery is secure. Cutting deficits early (austerity) slows the recovery.",
      },
      monetarist: {
        cause: "Following Friedman's history of the 1930s: the danger is a fall in the money supply. Some in this tradition argue tight money in 2008 turned a housing bust into a deep recession.",
        fix: "The central bank must stop money and spending collapsing, by printing money to buy bonds if rates are at zero. Fiscal stimulus is less needed.",
      },
      "post-keynesian": {
        cause: "A \"Minsky moment\": a long calm encouraged ever riskier lending, until borrowers could only repay if house prices kept rising. Instability is built into finance.",
        fix: "A big government and a central bank that lends in a crisis, then tight, lasting regulation of finance and of household debt.",
      },
      austrian: {
        cause: "Interest rates held too low after 2001 sent cheap credit into houses and building that weren't really wanted. The crash was the correction.",
        fix: "Let failing banks fail and prices fall so resources move to better uses. No bail-outs or stimulus, which store up the next bust.",
      },
      mmt: {
        cause: "A build-up of private debt. Households and firms can't create money, so their debts can become unpayable; a currency-issuing government's can't.",
        fix: "Much bigger government deficits to restore private incomes and savings, and a job guarantee. Euro countries, which can't issue their own currency, were the ones at risk of default.",
      },
      marxian: {
        cause: "Wages stagnated for decades while profits and finance grew, so households borrowed to keep spending. Crises like this are built into capitalism.",
        fix: "Regulation alone won't stop the next one: it needs a shift in power and ownership towards workers.",
      },
      behavioural: {
        cause: "Overconfidence and herd behaviour: buyers, lenders and investors believed house prices couldn't fall. Shiller warned of a housing bubble in 2005.",
        fix: "Rules that lean against booms (limits on lending against a house's value) and protect borrowers from loans they can't afford.",
      },
      institutional: {
        cause: "The rules rewarded risk: brokers were paid per loan, rating agencies were paid by the banks they rated, and big banks expected a rescue.",
        fix: "Redesign the incentives: make lenders keep some of the risk, change how rating agencies are paid, and make banks able to fail safely.",
      },
    },
  },
  {
    key: "inflation",
    title: "The 2021–23 inflation",
    icon: "🔥",
    what: "After the 2020 pandemic, inflation rose across rich countries to its highest in 30 to 40 years, peaking in 2022, as energy prices jumped, supply chains jammed and spending bounced back. Central banks raised interest rates fast, and by 2024 inflation was back near their targets.",
    agreed: "Both supply shocks and strong demand played a part, and keeping people's expectations of inflation anchored mattered. The disputes are over the weights, whether central banks were too slow, and the right fix.",
    at: "economy/inflation-2021-23",
    views: {
      mainstream: {
        cause: "Supply shocks (energy, shipping, shortages) plus high demand after big government support and near-zero interest rates.",
        fix: "Raise real interest rates above neutral to cool demand and keep expectations anchored, accepting slower growth for a while.",
      },
      keynesian: {
        cause: "Too much demand in some places (Larry Summers warned in early 2021 that the US stimulus was too big), on top of supply shocks. Others expected it to pass quickly.",
        fix: "Higher interest rates and tighter budgets to cool demand, while protecting the poorest from price rises.",
      },
      monetarist: {
        cause: "Broad money grew very fast in 2020–21 (over 20% a year in the US), and inflation followed, as it always does after fast money growth.",
        fix: "Central banks should have watched money growth and tightened earlier; then slow money growth steadily.",
      },
      "post-keynesian": {
        cause: "Supply shocks gave firms in key sectors the power to raise prices by more than their costs (\"sellers' inflation\"), and workers then fought to catch up.",
        fix: "Targeted measures on the prices that drive the rest (energy, food), including price controls in a crisis, rather than rate rises that cost jobs.",
      },
      austrian: {
        cause: "Years of near-zero interest rates and central banks creating money to buy government debt. The inflation was the bill.",
        fix: "End the money creation, let interest rates rise to what markets set, and accept the recession that follows.",
      },
      mmt: {
        cause: "Mostly supply shocks from the pandemic and the war in Ukraine, not deficits as such. Where spending did outrun capacity, that's the inflation limit MMT describes.",
        fix: "Fix supply and, where needed, raise taxes or cut spending. Rate rises are a blunt tool and raise what the government pays its bondholders.",
      },
      marxian: {
        cause: "A struggle over who bears the cost: profits held up early while workers' real wages fell.",
        fix: "Stronger bargaining power for workers so they don't carry the cost of the shock.",
      },
      behavioural: {
        cause: "When inflation is low, people ignore it; once prices rose fast enough to notice, expectations could shift quickly and feed into wages and prices.",
        fix: "Act and communicate clearly before people start expecting high inflation, because changing expectations later is costly.",
      },
      institutional: {
        cause: "The shock was large, but independent central banks with inflation targets kept long-run expectations anchored, unlike in the 1970s.",
        fix: "Keep the framework that brought inflation down without a 1980s-style slump, and review how central banks read the early signs.",
      },
    },
  },
  {
    key: "minimum-wage",
    title: "A 10% rise in the minimum wage",
    icon: "💵",
    what: "Suppose a government raises the minimum wage by 10%, well above inflation. Many workers in hospitality and retail earn at or near the minimum, like Kōwhai's baristas.",
    agreed: "A high enough minimum wage costs jobs, and one below the market wage does nothing. How many jobs moderate rises cost is contested: some studies find little or no loss, others clear losses.",
    at: "labour/minimum-wage",
    views: {
      mainstream: {
        cause: "Depends on the market. With many competing employers, a price floor costs some jobs; where employers have power over wages (monopsony), it can raise pay and jobs together.",
        fix: "Look at the evidence for that market and at how high the minimum is compared with the typical wage. Moderate rises are debated; big ones are risky.",
      },
      keynesian: {
        cause: "Low-paid workers spend most of a pay rise, so it supports demand for what businesses sell.",
        fix: "Moderate rises are fine, especially when the economy is weak; the gain in spending offsets part of the cost.",
      },
      monetarist: {
        cause: "Friedman argued it prices the least-skilled out of work, especially young people, whose work isn't yet worth the minimum to an employer.",
        fix: "Don't use it: help the low-paid through the tax and benefit system instead (Friedman proposed a negative income tax).",
      },
      "post-keynesian": {
        cause: "Growth can be \"wage-led\": higher wages raise demand and push firms to invest in better equipment and methods.",
        fix: "Support it, as part of a strategy of rising wages, with stronger unions and collective bargaining.",
      },
      austrian: {
        cause: "A price floor set by government: anyone whose work is worth less than the minimum to an employer can't be hired legally.",
        fix: "Abolish it and let employers and workers agree wages.",
      },
      mmt: {
        cause: "Without a job guarantee, a minimum wage helps those in work but does nothing for those who can't find work.",
        fix: "Pair it with a job guarantee: the guaranteed job's wage becomes the real minimum wage for everyone.",
      },
      marxian: {
        cause: "Wages are set by the balance of power between workers and employers. A minimum wage shifts it towards workers, at the expense of profits.",
        fix: "Support it, and read employers' warnings of job losses as part of the struggle over the split.",
      },
      behavioural: {
        cause: "Fairness matters at work: underpaid staff work less hard. The minimum also becomes a reference point, so pay just above it tends to rise too.",
        fix: "Expect effects on pay above the minimum as well as at it, and announce rises early so firms can plan.",
      },
      institutional: {
        cause: "A minimum wage is one of the rules that set pay, alongside unions, employment law and industry agreements.",
        fix: "How it's set matters: for example by an independent commission looking at evidence (as in the UK) or by ministers after an annual review (as in New Zealand).",
      },
    },
  },
];
