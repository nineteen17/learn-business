import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { CAPM_INPUTS as C, FEE_EXAMPLE as F, TWO_ASSETS as A, afterFees, capm, minRiskWeight, twoAsset } from "./markets";
import { FIRST_YEAR, LAST_YEAR } from "./returns";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const wMin = minRiskWeight(A.shares, A.bonds, A.rho);
const pMin = twoAsset(wMin, A.shares, A.bonds, A.rho);
const p60 = twoAsset(0.6, A.shares, A.bonds, A.rho);
const active = afterFees(F.amount, F.years, F.gross, F.active), passive = afterFees(F.amount, F.years, F.gross, F.passive);

/** Part 9 · Portfolios, prices and market efficiency */
export const TOPICS_9: Topic[] = [
  {
    slug: "portfolio-theory",
    title: "Portfolio theory",
    icon: "🧺",
    blurb: "Mix two investments that don't move together and you can get less risk than either alone. The best mixes form the efficient frontier.",
    claims: [
      { badge: "settled", claim: "A portfolio's expected return is the weighted average of its assets' returns, but its risk is less than the weighted average whenever the assets aren't perfectly correlated; the lower the correlation, the bigger the reduction.", sources: ["pfManyAssets", "markowitz1952"] },
    ],
    interactive: "frontier",
    idea: `Part 3 showed that spreading money over many holdings cuts risk. Portfolio theory works out the best way to do it.

For two investments, A and B, with a share w in A:

• **Return** = w × A's return + (1 − w) × B's return. Just a weighted average.
• **Risk** depends on how they move together ([[correlation|correlation]]). Unless they move in lockstep, the mix is less risky than the weighted average of their risks, because one's bad years are partly offset by the other's.

Try every mix and plot risk against return: you get a curve bending to the left. The point furthest left is the **minimum-risk** mix. The upper part of the curve, from there up, is the [[efficient-frontier|efficient frontier]]: for each level of risk, the most return you can get. Any mix below it is a mistake, because another mix gives more return for the same risk.

Which point on the frontier is right depends on the investor: how much risk they can stomach, and when they'll need the money. That's why KiwiSaver funds come as conservative, balanced and growth: different points on a frontier.`,
    example: {
      title: `US shares and bonds, ${FIRST_YEAR}–${LAST_YEAR}`,
      text: `From the same yearly returns as Part 3 (Damodaran):

• Shares: average ${pc(A.shares.mean)} a year, standard deviation ${pc(A.shares.sd)}.
• Government bonds: average ${pc(A.bonds.mean)}, standard deviation ${pc(A.bonds.sd)}.
• Their correlation: **${A.rho.toFixed(2)}**, close to zero. Over the whole period they barely moved together.

So adding a little of the riskier asset actually **reduces** risk: the minimum-risk mix is about ${pc(wMin, 0)} shares and ${pc(1 - wMin, 0)} bonds, with a standard deviation of ${pc(pMin.sd)}, lower than bonds alone, and a higher average return (${pc(pMin.mean)}). A 60/40 mix averaged ${pc(p60.mean)} with a standard deviation of ${pc(p60.sd)}.`,
    },
    tryThis: [
      "Set the correlation to 1. What happens to the curve, and to the benefit of mixing?",
      "Set it to −0.5. Where is the minimum-risk mix now?",
    ],
    breaks: `The inputs are estimates from the past. Correlations change, and tend to rise in crises just when they matter (Part 3). Optimising on estimated returns is fragile: small changes in the forecasts swing the "best" mix wildly. Standard deviation treats a surprise gain the same as a surprise loss. And over shorter periods, shares and bonds have sometimes fallen together.`,
    mistakes: [
      "Averaging the risks of two assets to get the portfolio's risk: that ignores correlation.",
      "Choosing a mix below the frontier because each part looks safe on its own.",
    ],
    drills: ["fin-portfolio-return"],
  },
  {
    slug: "capm",
    title: "CAPM and beta",
    icon: "β",
    blurb: "The model every course teaches: required return = safe rate + beta × market premium. And the evidence that it predicts returns poorly.",
    claims: [
      { badge: "settled", claim: "The capital asset pricing model says a security's required return is the risk-free rate plus its beta times the market risk premium; beta measures its exposure to market-wide (systematic) risk.", sources: ["pfCapm"] },
      { badge: "contested", claim: "Tested against actual returns, the CAPM performs poorly: shares' betas explain little of the differences in their average returns. It's still widely used, for want of something as simple.", sources: ["famaFrench2004", "famaFrench1992"] },
    ],
    idea: `Part 3 showed diversification removes [[specific-risk|specific risk]] but not [[market-risk|market risk]]. The **capital asset pricing model** ([[capm|CAPM]]) adds a bold step: if investors can diversify away specific risk for free, they should only be paid for market risk. So a share's required return depends on one number, its [[beta|beta]]: how much it moves with the market.

**Required return = safe rate + beta × market risk premium**

• Beta 1: moves with the market; earns the market's return.
• Beta above 1: swings more than the market (airlines, luxury goods); should earn more.
• Beta below 1: steadier (power companies, supermarkets); should earn less.

It's elegant and everywhere: companies use it to set their [[hurdle-rate|hurdle rates]], and regulators use it to set what power lines and airports may charge.

The trouble is the evidence. When researchers sort shares by beta, high-beta shares haven't earned the extra return the model predicts; the line from low to high beta is much flatter than it should be, close to flat in some tests. Defenders say we can't measure "the market" properly; critics say the model is simply wrong. Either way, use it knowing it's a rough guide.`,
    example: {
      title: "A required return by CAPM",
      text: `With Kōwhai's term deposit rate as the safe rate (${pc(C.safe)}) and Part 3's long-run premium of shares over cash (${pc(C.premium, 2)}):

• A share with beta 0.8: ${pc(C.safe)} + 0.8 × ${pc(C.premium, 2)} = **${pc(capm(0.8), 2)}**.
• Beta 1.0: **${pc(capm(1), 2)}**.
• Beta 1.5: **${pc(capm(1.5), 2)}**.

For Kōwhai itself CAPM doesn't help much: it has no share price, so no beta, and Ben and Aroha can't diversify away the café's specific risk; it's most of what they own. That's why Part 3 built their required return up from premiums instead.`,
    },
    breaks: `Beta is measured from past prices, changes over time, and depends on the period and index chosen. The market premium is itself uncertain (Part 3). And the model assumes investors are diversified, which owners of small businesses aren't. Studies also find other things (next topic) explain returns better than beta.`,
    mistakes: [
      "Treating a high beta as a promise of high returns: the evidence says it's not.",
      "Applying CAPM to an owner whose wealth is mostly in one business.",
    ],
    drills: ["fin-capm"],
  },
  {
    slug: "factor-models",
    title: "Factor models",
    icon: "🧮",
    blurb: "Small companies, cheap shares and recent winners have earned more than CAPM predicts. Whether that's risk or mistakes is still argued.",
    claims: [
      { badge: "mostly", claim: "In US data, company size and book-to-market (value) explained differences in average share returns better than beta did.", sources: ["famaFrench1992"] },
      { badge: "mostly", claim: "Shares that have recently done well have tended to keep doing well for 3 to 12 months (momentum).", sources: ["jegadeeshTitman1993"] },
      { badge: "mostly", claim: "Whether these extra returns reward risk or exploit investors' mistakes is debated, and published patterns earn much less after publication.", sources: ["lakonishok1994", "mcleanPontiff2016"] },
    ],
    idea: `If beta alone doesn't explain returns, what does? Researchers found patterns, called **factors**:

• **Size**: smaller companies earned more on average than large ones.
• **Value**: shares cheap relative to their book value or earnings earned more than expensive "growth" shares (the [[value-premium|value premium]]).
• **Momentum**: shares that rose over the past year tended to keep rising for a while ([[momentum|momentum]]).

A [[factor-model|factor model]] explains a share's return by its exposure to several factors at once, not just the market. Fund managers use them to see whether a manager's results came from skill or just from leaning towards cheap or small shares.

The debate is about **why**. One side: these are rewards for risks CAPM misses (small and cheap firms are more likely to fail in bad times). The other: they come from investors' mistakes, such as getting carried away with glamorous growth stories. And some patterns may never have been real: test enough ideas on the same data and some will look good by chance. Published patterns have earned much less after they were published.`,
    example: {
      title: "Reading a fund's results with factors",
      text: `A fund beat the market by 2% a year (example figures). A factor model shows it held mostly small, cheap shares, and that small, cheap shares as a group beat the market by about 2% over the same years.

So the fund's extra return came from its tilt, which anyone could copy cheaply with a small-value index fund, not from the manager picking better shares. Its "skill" (alpha, in the next topics) was about zero.`,
    },
    breaks: `Factors come and go: the value premium was weak for much of the 2010s. Their size depends on the market, period and exact definitions. And a factor that's a reward for risk will, sometimes, lose money for years: that's what makes it risk.`,
    mistakes: [
      "Paying an active fee for a factor tilt you could buy cheaply.",
      "Assuming a pattern found in past data will keep working, especially once it's well known.",
    ],
    drills: ["fin-factor"],
  },
  {
    slug: "efficient-markets",
    title: "Efficient markets",
    icon: "⚖️",
    blurb: "If prices already reflect what's known, nobody can reliably beat the market. How true that is has been argued for fifty years.",
    claims: [
      { badge: "settled", claim: "Market efficiency describes how fully prices reflect information: weak form (past prices), semi-strong (all public information) and strong (all information, including private).", sources: ["pfEfficient"] },
      { badge: "contested", claim: "How efficient real share markets are is contested: one side finds prices hard to predict and beat; the other points to anomalies, excess volatility and bubbles.", sources: ["malkiel2003", "shiller2003"] },
    ],
    idea: `The [[efficient-market-hypothesis|efficient market hypothesis]] says prices already reflect the information available, because if they didn't, traders would buy or sell until they did. It comes in three strengths:

• **Weak**: past prices don't help predict future ones (so chart patterns don't work).
• **Semi-strong**: prices reflect all public information (so reading the news or the annual report doesn't give you an edge; it's already in the price).
• **Strong**: prices reflect even private information (insider trading is illegal partly because this one is false).

"Efficient" doesn't mean prices are right. It means they're hard to beat after costs: mistakes are as likely in one direction as the other, so you can't systematically profit from them.

The other side points to anomalies (the factors in the last topic), prices that swing much more than the dividends they're meant to forecast, and bubbles, such as the late-1990s technology shares, where prices ran far ahead of any plausible value and then collapsed. Bubbles are easy to see afterwards and very hard to time while they're happening, which supports both sides at once.`,
    example: {
      title: "A tip about a listed company",
      text: `You read in the business news that a listed company has won a big contract. Should you buy its shares?

If the market is even semi-strong efficient, the price moved within minutes of the announcement, before you read about it. Buying now gets you the shares at a price that already includes the good news. To profit, you'd need to know something the market doesn't, or to judge the news better than everyone else trading on it.`,
    },
    breaks: `Efficiency can't be tested on its own: every test assumes a model of what returns "should" be (like CAPM), so a failure could be the market's or the model's. Markets for small or rarely traded assets, like a café, are far from efficient: that's why Part 7 needed three methods and a negotiation.`,
    mistakes: [
      "Reading \"efficient\" as \"prices are always right\": it means they're hard to beat.",
      "Thinking a bubble is obvious at the time because it's obvious afterwards.",
    ],
    drills: ["fin-efficiency"],
  },
  {
    slug: "active-passive",
    title: "Active or passive investing",
    icon: "🧭",
    blurb: "Most active funds trail the index after fees, and last year's winners rarely stay on top. Fees compound against you.",
    claims: [
      { badge: "settled", claim: "Fund performance is judged on risk-adjusted measures: the Sharpe ratio (extra return per unit of total risk) and alpha (return above what the fund's risk predicts).", sources: ["pfPerformance"] },
      { badge: "mostly", claim: "Taken together, active equity funds earn about the market before costs, so after fees their investors do worse; few funds show enough skill to cover their costs, and past winners rarely persist.", sources: ["famaFrench2010", "carhart1997"] },
    ],
    idea: `An **active** fund pays managers to pick shares they think will beat the market. A **passive** [[index-fund|index fund]] simply buys everything in an index (like the NZX 50 or a world index) and charges much less.

The arithmetic is simple. Before costs, all investors together **are** the market, so the average active dollar earns the market return. After costs, the average active dollar must earn **less**. Some managers beat the index in any year, but studies find little sign that the same ones keep doing it, and few earn enough to cover their fees.

To judge a fund, compare like with like:

• [[alpha|Alpha]]: return above what its risk (and factor tilts) would predict. Skill shows up here, if anywhere.
• The [[sharpe-ratio|Sharpe ratio]]: return above the safe rate, per unit of risk. A fund that beat the index by taking much more risk hasn't necessarily done well.

Fees matter more than they look, because they compound. In NZ, KiwiSaver funds report their fees, and the difference between a low-fee and a high-fee fund over a working life is large.`,
    example: {
      title: `${$0(F.amount)} over ${F.years} years`,
      text: `${$0(F.amount)} invested for ${F.years} years at ${pc(F.gross, 0)} a year before fees (example figures):

• Fees of ${pc(F.passive, 2)} a year (a typical index fund): grows to **${$0(passive)}**.
• Fees of ${pc(F.active, 2)} a year (a typical active fund): grows to **${$0(active)}**.

The ${pc(F.active - F.passive, 0)} difference in fees costs **${$0(passive - active)}**, ${pc((passive - active) / passive, 0)} of the final amount. The active fund has to beat the index by that 1% every year just to break even.`,
    },
    breaks: `The studies are mostly of US share funds; in smaller or less-researched markets active managers may have more room, though the cost arithmetic still applies. "Passive" still involves choices: which index, how it's weighted. And some investors value things an index doesn't offer, such as excluding companies on ethical grounds.`,
    mistakes: [
      "Picking the fund that did best last year.",
      "Ignoring a fee because it looks small as a percentage.",
    ],
    drills: ["fin-fee-drag"],
  },
  {
    slug: "behavioural-finance",
    title: "Behavioural finance",
    icon: "🧠",
    blurb: "Overconfidence, selling winners too soon and holding losers too long, following the crowd: what the evidence on investors' mistakes shows.",
    claims: [
      { badge: "mostly", claim: "Individual investors who trade most earn the least, consistent with overconfidence.", sources: ["barberOdean2000"] },
      { badge: "mostly", claim: "Investors tend to sell winning investments too soon and hold losers too long (the disposition effect), and it costs them.", sources: ["odean1998"] },
    ],
    idea: `Behavioural finance studies how real investors depart from the rational investor of the models. The best-supported patterns:

• [[overconfidence|Overconfidence]]: investors think they know more than they do, so they trade too much. Each trade costs money, and the trades don't pick better shares on average.
• The [[disposition-effect|disposition effect]]: selling shares that have risen (to lock in the gain) and holding those that have fallen (hoping to get back to even). It links to [[economics:loss-aversion|loss aversion]]: losses hurt more than equal gains please, so people avoid making a loss "real".
• [[herding|Herding]]: following what others are buying, which can push prices further from value and feed bubbles.
• [[economics:anchoring|Anchoring]]: judging a share against the price you paid, which the market doesn't care about.

The practical lessons are dull and effective: trade less, diversify, decide in advance when you'll sell and why, and look at your investments less often.

These are the same habits of mind that the Economics course's [[economics:behavioural-economics|behavioural economics]] covers, applied to money.`,
    example: {
      title: "Two shares, one decision",
      text: `You bought two shares at $10. One is now $13, the other $7. You need cash and must sell one.

Most people sell the $13 share (it feels good to lock in a gain) and keep the $7 one (selling would make the loss real). But what you paid is irrelevant to which will do better from here. If anything, the evidence says the winner tended to keep doing better for a while (momentum), and for tax, realising a loss is often more useful than realising a gain.`,
    },
    breaks: `Lab and brokerage studies show biases on average, not in every investor. Professionals show some of the same biases, but markets can still be hard to beat if the mistakes are random or quickly traded away. And knowing about a bias doesn't stop you having it: rules decided in advance work better than willpower.`,
    mistakes: [
      "Holding a losing investment just to avoid admitting the loss.",
      "Trading more because you feel informed after reading the news.",
    ],
    drills: ["fin-bias"],
  },
  {
    slug: "judging-a-pitch",
    title: "How to judge an investment pitch",
    icon: "🚩",
    blurb: "The checks to run before handing over money, from the course so far and the FMA's scam warnings.",
    claims: [
      { badge: "settled", claim: "In NZ, an offer of financial products to retail investors generally needs a disclosure document unless an exclusion applies, and the FMA warns that a legitimate offer comes with written information and from a licensed provider.", sources: ["fmca", "fmaScams"] },
    ],
    idea: `Everything in this course boils down to a few questions to ask of any investment you're offered:

• **What's the return, and what's the risk?** Higher promised returns mean higher risk (Part 3). Anyone saying high returns come with no risk is wrong or lying.
• **Is the return "guaranteed"?** No investment return is guaranteed except, nearly, by a strong government or bank. A guarantee is only as good as whoever gives it.
• **Why me, why now?** Real investments rarely arrive out of the blue. Pressure to decide fast, or a "secret" opportunity, are warning signs.
• **Can I see it in writing?** Offers to the public in NZ generally need a Product Disclosure Statement; a legitimate provider will give you documents and be licensed.
• **Who are they?** Check the FMA's warnings list and the Financial Services Providers Register before paying.
• **How do I get my money back?** Unusual payment methods (cryptocurrency, overseas accounts, a personal bank account) are a red flag.
• **What does it cost?** Fees compound (the last topic but one).
• **Could I explain it to a friend?** If you can't, walk away.

The FMA says about one in five New Zealanders has been targeted by an investment scam. The checks take minutes; scams take years to recover from.`,
    example: {
      title: "An offer to Ben",
      text: `Ben gets a message on social media: a "trading platform" paying 2% a week, guaranteed, run by AI. A minimum of $5,000, paid in cryptocurrency, and the offer closes Friday. His "account" already shows $300 of profit.

Run the checks: 2% a week is over 180% a year (compounded), with no risk claimed; it arrived out of the blue; pressure to decide by Friday; payment in crypto; profits shown before any money is paid (the FMA names this as a scam sign); nothing in writing. Every check fails. Ben should search the FMA's warnings list and walk away.`,
    },
    breaks: `Passing these checks doesn't make an investment good, only less likely to be a scam: licensed, disclosed investments can still lose money. Sophisticated frauds can look legitimate on paper. And a pitch from a friend or family member skips the "out of the blue" warning while carrying all the other risks.`,
    mistakes: [
      "Trusting a pitch because it shows early profits on screen.",
      "Skipping the checks because the person seems knowledgeable or friendly.",
    ],
    drills: ["fin-pitch"],
  },
];
