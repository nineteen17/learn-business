import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { BUILD_UP, LONG_RUN, ONE_SHARE, PREMIUM, buildUpRate, diversificationFloor, growth, longestUnderwater, portfolioSd, slice, stats } from "./risk";
import { FIRST_YEAR, LAST_YEAR } from "./returns";
import { OWNERS_RATE, TERM_DEPOSIT } from "./kowhai";
import { Y1 } from "./borrowing";
import { SHAREHOLDERS } from "@/data/business";

const pc = (n: number, dp = 1) => pct(n, dp);
const S = LONG_RUN.shares, B = LONG_RUN.bonds, C = LONG_RUN.cash;
const recent = slice("shares", LAST_YEAR - 4, LAST_YEAR);
const rs = stats(recent, LAST_YEAR - 4);
const g = { shares: growth(slice("shares", FIRST_YEAR, LAST_YEAR)).at(-1)!, bonds: growth(slice("bonds", FIRST_YEAR, LAST_YEAR)).at(-1)!, cash: growth(slice("cash", FIRST_YEAR, LAST_YEAR)).at(-1)! };
const under = longestUnderwater();
const $big = (n: number) => money(n, { dp: 0 });
const CAPITAL = SHAREHOLDERS.reduce((s, x) => s + x.shares, 0);

/** Part 3 · Risk and return */
export const TOPICS_3: Topic[] = [
  {
    slug: "measuring-risk",
    title: "Measuring return and risk",
    icon: "📏",
    blurb: "The average return says how much you'd expect; the standard deviation says how far a year can stray from it.",
    claims: [
      { badge: "settled", claim: "Return is measured as the change in value plus any income, as a share of the starting value; risk is usually measured by the spread of returns, their standard deviation.", sources: ["pfOneAsset", "pfSpread"] },
    ],
    idea: `A **return** is what an investment earns in a period, as a percentage of what it was worth at the start: (value at the end − value at the start + any income received) ÷ value at the start.

Two numbers sum up a run of returns:

• The [[average-return|average return]]: add the years up and divide by how many there are. It's what you'd expect in a typical year.
• The [[standard-deviation|standard deviation]]: how far the returns spread out around that average. A big standard deviation means some years are far above average and some far below. In finance, that spread is what **risk** means.

To work out a standard deviation: take each year's gap from the average, square it (so gaps below the average don't cancel gaps above), add them up, divide by the number of years less one, and take the square root. The answer is in the same units as the returns (percentage points).

As a rough guide, about two years in three fall within one standard deviation of the average, and about 19 in 20 within two (if returns follow the familiar bell-shaped curve, which share returns roughly do, with more extreme years than the curve predicts).

There's a second kind of average. The **compound average** (also called the geometric average) is the steady yearly rate that would turn the starting amount into the final one. It's always a little below the simple average when returns vary, because a fall of 50% needs a rise of 100% to get back to where you started.`,
    example: {
      title: `Shares, ${LAST_YEAR - 4} to ${LAST_YEAR}`,
      text: `The US share market's returns (the S&P 500 index, with dividends) for the last five years were: ${recent.map((x, i) => `${LAST_YEAR - 4 + i}: ${x}%`).join("; ")}.

• Average return: add them and divide by 5 = **${pc(rs.mean)}** a year.
• Standard deviation: **${pc(rs.sd)}**. One year in five lost money, and the gap between the best and worst year was ${pc(rs.best - rs.worst, 0)} points.
• Compound average: ${pc(rs.geometric)} a year, a little below the simple average because the returns jumped around.

Kōwhai's term deposit earned ${pc(TERM_DEPOSIT.rate)} with a standard deviation of zero: the return was known in advance.`,
    },
    breaks: `The standard deviation treats a surprise gain as just as "risky" as a surprise loss, though nobody minds the first. It's measured from the past, which may not repeat. Five years is far too few to estimate it well: one crash or boom changes it a lot. And it misses rare disasters: share returns have more extreme years than the bell curve suggests.`,
    mistakes: [
      "Dividing by the number of years when working out a standard deviation from a sample: divide by one less.",
      "Quoting the simple average as the rate money actually grew at. Over several years, the compound average is what you got.",
    ],
    drills: ["fin-average-return", "fin-std-dev"],
  },
  {
    slug: "history",
    title: "A century of returns",
    icon: "📜",
    blurb: `What shares, government bonds and cash earned from ${FIRST_YEAR} to ${LAST_YEAR}: more return came with more risk.`,
    claims: [
      { badge: "settled", claim: "Over long periods shares have earned more than government bonds, and bonds more than short-term cash, with correspondingly larger swings from year to year.", sources: ["pfStocks", "pfBonds", "damodaran"] },
      { badge: "mostly", claim: "The past premium of shares over cash is only a rough guide to the future: in the US it was helped by an unexpected fall in the returns investors demanded, so the premium investors should expect is probably lower than the one they got.", sources: ["famaFrench2002", "damodaran"] },
    ],
    interactive: "history",
    idea: `The longest freely published record of yearly returns is for the United States, from ${FIRST_YEAR}. It compares three things you could have held:

• **Shares**: a slice of hundreds of big companies (the S&P 500 index), with their dividends reinvested.
• **Government bonds**: lending to the US government for 10 years.
• **Cash**: lending to the government for 3 months at a time, the nearest thing to a risk-free return.

Before inflation, from ${FIRST_YEAR} to ${LAST_YEAR}:

• Shares averaged **${pc(S.mean)}** a year (compound ${pc(S.geometric)}), with a standard deviation of **${pc(S.sd)}**. ${S.negative} years of ${S.years} lost money; the worst was ${S.worstYear} (${pc(S.worst)}).
• Bonds averaged **${pc(B.mean)}** (standard deviation ${pc(B.sd)}); their worst year was ${B.worstYear} (${pc(B.worst)}), when interest rates rose fast.
• Cash averaged **${pc(C.mean)}** (standard deviation ${pc(C.sd)}), and never lost money.

$1 put in each at the start of ${FIRST_YEAR} grew to about **${$big(g.shares)}** in shares, ${$big(g.bonds)} in bonds and ${$big(g.cash)} in cash. That gap is compounding at work.

The extra return shares earned over cash is the [[risk-premium|risk premium]]: ${pc(PREMIUM.arithmetic)} a year on the simple average, ${pc(PREMIUM.geometric)} compounded. It's the reward for putting up with the swings. But it isn't guaranteed: shares bought at the start of ${under.start} were worth less than they cost for ${under.years} years.`,
    example: {
      title: "What it means for the café",
      cafe: true,
      text: `Kōwhai's spare cash sat in a term deposit at ${pc(TERM_DEPOSIT.rate)}: safe, but over a long time it grows far more slowly than shares. Ben and Aroha's own savings for retirement (their KiwiSaver) are a different matter: decades away, so they can ride out bad years for a higher long-run return.

The rule of thumb: money you'll need soon (next month's wages, the tax bill) belongs in cash; money you won't need for many years can take more risk.`,
    },
    tryThis: [
      `Set the start year to 1929 and the end to 1940. How did $1 in shares do?`,
      `Start in 2000 and end in 2010. Which of the three did best?`,
      "Find a ten-year window in which cash beat shares.",
    ],
    breaks: `This is one country, and the US was one of the century's great successes; other countries' markets did worse, and some were wiped out by war or revolution, so a US-only history flatters shares. The figures are before inflation and tax: inflation took a big share of cash's and bonds' returns. And the future premium may be lower than the past one: estimates based on company earnings growth put it well below what shares actually earned.`,
    mistakes: [
      "Treating the long-run average as what any one year (or even ten years) will bring.",
      "Comparing returns before inflation with spending needs after inflation.",
    ],
    drills: ["fin-average-return"],
  },
  {
    slug: "diversification",
    title: "Diversification",
    icon: "🧺",
    blurb: "Spreading money across many investments cuts risk a lot, but never to zero, and less in a crash.",
    claims: [
      { badge: "settled", claim: "Combining investments whose returns don't move exactly together reduces risk; the risk that is specific to one company can be diversified away, but the risk common to the whole market cannot.", sources: ["pfManyAssets"] },
      { badge: "mostly", claim: "It takes more holdings than the often-quoted ten to diversify well (one study says 30 to 40), and the benefit shrinks in crashes, when markets tend to fall together.", sources: ["statman1987", "longinSolnik2001"] },
    ],
    interactive: "diversify",
    idea: `**Don't put all your eggs in one basket.** If you own one company's shares and it has a bad year (a product flops, a manager leaves), you take the whole hit. Own 30 companies and that one bad year is a small part of your money, likely offset by another company's good year.

How much this helps depends on how closely the returns move together, measured by their [[correlation|correlation]]: from +1 (always move together, no benefit) through 0 (unrelated) to −1 (always move in opposite directions).

[[diversification|Diversification]] removes one kind of risk but not the other:

• [[specific-risk|Specific risk]] belongs to one company: a fire, a lost contract, a bad manager. Spread across many companies, it largely cancels out.
• [[market-risk|Market risk]] hits nearly everything at once: a recession, a jump in interest rates, a pandemic. No amount of spreading within the share market removes it.

So as you add holdings, risk falls quickly at first and then levels off at the market's own risk. Because anyone can get rid of specific risk cheaply (an index fund holds hundreds of companies), finance theory says investors are only rewarded for bearing market risk. That idea becomes the capital asset pricing model in Part 9.`,
    example: {
      title: "One share against thirty",
      text: `Say a single company's shares have a standard deviation of ${pc(ONE_SHARE.sd, 0)} a year, and any two companies' returns have a correlation of ${ONE_SHARE.rho}.

• 1 company: risk ${pc(ONE_SHARE.sd, 0)}.
• 10 equally weighted: ${pc(portfolioSd(ONE_SHARE.sd, ONE_SHARE.rho, 10))}.
• 30: ${pc(portfolioSd(ONE_SHARE.sd, ONE_SHARE.rho, 30))}.
• However many: never below ${pc(diversificationFloor(ONE_SHARE.sd, ONE_SHARE.rho))}, the market risk.

In a crash, if the correlation jumps to ${ONE_SHARE.crashRho}, even 30 companies carry ${pc(portfolioSd(ONE_SHARE.sd, ONE_SHARE.crashRho, 30))} of risk. (Assumed figures, typical of single shares.)`,
    },
    tryThis: [
      "With a correlation of 0.25, how many holdings get the risk within a percentage point of the floor?",
      "Set the correlation to 1. What does diversification achieve?",
      "Switch on the crash. How much of the benefit disappears?",
    ],
    breaks: `Correlations aren't fixed: they tend to rise in falling markets, just when diversification is wanted. Owning many companies in the same industry or country diversifies less than it seems. And a small business owner is the opposite of diversified: their savings, income and often their house (through a personal guarantee) all ride on one business.`,
    mistakes: [
      "Thinking ten shares, or several funds that hold the same big companies, is well diversified.",
      "Expecting diversification to protect against a market-wide fall.",
    ],
    drills: ["fin-diversify"],
  },
  {
    slug: "owners-return",
    title: "What return should the owners want?",
    icon: "🎯",
    blurb: "Ben and Aroha's money could sit in a term deposit or an index fund. What should Kōwhai have to earn to be worth the risk?",
    claims: [
      { badge: "settled", claim: "Investors require a higher expected return for bearing more risk: the required return is a safe rate plus a premium for risk.", sources: ["pfOneAsset", "pfManyAssets"] },
      { badge: "mostly", claim: "Owners of private businesses take far more risk than share-market investors, but on average have not earned a higher return, so a high premium is what owners should ask for, not what they can count on.", sources: ["moskowitzVJ2002"] },
    ],
    interactive: "required",
    idea: `In Part 2, Kōwhai judged the second site against a [[hurdle-rate|required return]] of ${pc(OWNERS_RATE, 0)}. Where does a number like that come from?

It's the [[economics:opportunity-cost|opportunity cost]] of the owners' money: what they could earn elsewhere for the same risk. Small-business valuers build it up in layers:

• **A safe rate**: what the money earns with no risk. For Ben and Aroha, a term deposit: ${pc(BUILD_UP.safe)}.
• **A premium for risk**: shares have earned about ${pc(PREMIUM.geometric)} a year more than cash over the long run (the [[risk-premium|risk premium]]).
• **A premium for being small and hard to sell**: a single café is riskier than an index of 500 companies (one bad lease or a road closure can sink it), and selling a stake takes months, not seconds. Valuers often add several percentage points; here, ${pc(BUILD_UP.smallPremium, 0)} (assumed).

Total: about **${pc(buildUpRate())}**. So ${pc(OWNERS_RATE, 0)} for the second site is, if anything, on the low side.

There's a puzzle, though. Studies of business owners find that, on average, they **don't** earn more than they'd have got from the share market, despite taking far more risk. People run their own businesses for more than money: independence, the work itself, the hope of a big win.`,
    example: {
      title: "Kōwhai against an index fund",
      cafe: true,
      text: `Ben and Aroha put ${$big(CAPITAL)} into Kōwhai as shares. In year 1 it made ${$big(Y1.profitAfterTax)} after tax, a return of ${pc(Y1.profitAfterTax / CAPITAL, 0)} on their money, after paying them salaries for their work (${SHAREHOLDERS.map((s) => `${s.name.split(" ")[0]} ${$big(s.salary)}`).join(", ")}). That's far above ${pc(buildUpRate())}, but one good first year isn't a long-run average.

The same $100,000 in a share-market index fund would have needed no work, could be sold in a day, and spreads the risk across hundreds of companies. The café has to beat that by enough to be worth the risk, the effort and the money being tied up.`,
    },
    tryThis: [
      "Set the small-business premium to zero. Is the second site's 12% still high enough?",
      "If term deposit rates fell to 3%, what would the required return be?",
    ],
    breaks: `Every layer is a judgement. The share premium depends on which years you measure and which country; the small-business premium has no agreed figure. Owners also tend to be optimistic about their own business. And unless the owners' salaries match what it would cost to hire someone to do their work, part of the "return" is really pay (Part 7 adjusts for this when valuing Kōwhai).`,
    mistakes: [
      "Using the loan's interest rate as the required return for the owners' own money.",
      "Counting the owners' underpaid work as part of the business's return.",
    ],
    drills: ["fin-required-return"],
  },
];
