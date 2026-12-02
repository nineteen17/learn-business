import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { KOWHAI_CAPITAL as K, KOWHAI_DIVIDEND as D, KOWHAI_WACC as W, classicalDividendKept, interestOrDividend, leveredCostOfEquity, maxImputation } from "./structure";

const $0 = (n: number) => money(n, { dp: 0 });
const $2 = (n: number) => money(n, { dp: 2 });
const pc = (n: number, dp = 1) => pct(n, dp);
const io33 = interestOrDividend(1000, 0.33), io39 = interestOrDividend(1000, 0.39);
const ru = 0.1, rd = 0.06;
const solventAfter = D.assets - D.cash - D.liabilities;

/** Part 10 · Capital structure and payout */
export const TOPICS_10: Topic[] = [
  {
    slug: "wacc",
    title: "The cost of capital (WACC)",
    icon: "⚖️",
    blurb: "What a company's money costs, averaged across its lenders and owners. And why one rate doesn't fit every project.",
    claims: [
      { badge: "settled", claim: "The weighted average cost of capital weights the after-tax cost of debt and the cost of equity by their shares of the company's financing.", sources: ["pfWacc", "pfCostOfDebt"] },
      { badge: "mostly", claim: "Many firms use one company-wide rate for every project, though projects differ in risk; firms that do so invest too much in their riskier divisions and too little in their safer ones.", sources: ["grahamHarveyStructure", "kruegerWacc"] },
    ],
    interactive: "wacc",
    idea: `A company raises money from lenders and owners, and each wants a return. The [[wacc|weighted average cost of capital]] (WACC) averages them, weighted by how much of each the company uses:

**WACC = debt share × cost of debt × (1 − tax rate) + equity share × cost of equity**

• The **cost of debt** is what the company pays its lenders. Interest is deductible, so it's taken after tax (Part 4).
• The [[cost-of-equity|cost of equity]] is the return owners want. Nobody sends a bill for it, so it's estimated: by CAPM for a listed company (Part 9), or by building up premiums for a small one (Part 3).
• The weights should be **market values** (what the debt and shares are worth now), not the figures in the balance sheet.

The WACC is the right hurdle rate for a project only if the project is about as risky as the company's average. A safe project judged at the average rate looks worse than it is; a risky one looks better. Surveys find most firms use one company-wide rate anyway, and studies of large groups find they put too much money into their riskier divisions as a result.`,
    example: {
      title: "Kōwhai's WACC",
      cafe: true,
      text: `At the end of year 2, using figures from earlier Parts:

• **Debt**: ${$0(K.debt)} left on the Harbour Bank loan, at ${pc(K.rd)}. After tax: ${pc(K.rd)} × (1 − ${K.tax}) = ${pc(W.afterTaxDebt, 2)}.
• **Equity**: the shares worth about ${$0(K.equity)} (Part 7: 3× normalised profit plus the cash), at the ${pc(K.re, 2)} return Part 3 built up for Ben and Aroha.
• **Weights**: debt ${pc(W.wd)}, equity ${pc(W.we)}.

WACC = ${pc(W.wd)} × ${pc(W.afterTaxDebt, 2)} + ${pc(W.we)} × ${pc(K.re, 2)} = **${pc(W.wacc, 2)}**. With so little debt, Kōwhai's cost of capital is almost all the owners' required return.`,
    },
    tryThis: [
      "Raise the debt to half of Kōwhai's value. Does the WACC fall? What does the next topic say happens to the cost of equity?",
      "Set the cost of equity for a riskier project. How much higher should its hurdle rate be?",
    ],
    breaks: `The cost of equity is an estimate, and a range of a few percentage points is normal. The weights move as the share price and debt change. And the formula assumes the cost of equity doesn't change as debt is added, which the next topic shows is wrong: borrowing more makes the shares riskier.`,
    mistakes: [
      "Using the cost of debt as the hurdle rate because \"that's what the money costs\".",
      "Using one company-wide rate for projects much riskier or safer than the business.",
    ],
    drills: ["fin-wacc"],
  },
  {
    slug: "does-borrowing-matter",
    title: "Does borrowing change a firm's value?",
    icon: "🧩",
    blurb: "Modigliani and Miller: in a perfect market, how a firm is financed doesn't change what it's worth. Every real-world reason it does is a departure from that.",
    claims: [
      { badge: "settled", claim: "In perfect capital markets with no taxes, a firm's value doesn't depend on how it's financed (Modigliani–Miller Proposition I): borrowing raises the shareholders' required return so that the overall cost of capital is unchanged.", sources: ["pfStructure", "pfStructureChoices"] },
      { badge: "contested", claim: "How much financing choices change value in practice is disputed: no single theory explains firms' debt levels, and each works for some firms in some circumstances.", sources: ["myers2001", "frankGoyal2009"] },
    ],
    interactive: "leverage",
    idea: `Franco Modigliani and Merton Miller asked what happens if you strip away taxes, the costs of going broke and every other friction. Their answer, [[modigliani-miller|Modigliani–Miller]] (MM): **the firm is worth the same however it's financed**. Its value comes from its assets' cash flows; splitting those cash flows between lenders and owners doesn't make them bigger.

Debt looks cheaper than equity, so why doesn't borrowing lower the cost of capital? Because debt makes the shares riskier: lenders are paid first, so the owners carry all the swings in what's left. The cost of equity rises by exactly enough to cancel the cheaper debt.

**Cost of equity = unlevered cost + (unlevered cost − cost of debt) × debt ÷ equity**

MM is a benchmark, not a description. Its value is that it tells you where to look: if financing does change value, it must be through something MM assumed away:

• **Tax**: interest is deductible (next topic).
• **Costs of financial distress**: lawyers, lost customers and lost staff when a firm can't pay (the trade-off topic).
• **Information**: managers know more than investors (the pecking order).
• **Incentives**: debt can discipline managers, or tempt owners to gamble (agency costs).`,
    example: {
      title: "Borrowing doesn't make money cheaper",
      text: `A company's assets need a ${pc(ru, 0)} return (its unlevered cost of capital). It can borrow at ${pc(rd, 0)}. No tax (example figures).

• No debt: owners want ${pc(ru, 0)}. Cost of capital ${pc(ru, 0)}.
• Debt equal to equity (debt/equity = 1): owners now want ${pc(ru, 0)} + (${pc(ru, 0)} − ${pc(rd, 0)}) × 1 = **${pc(leveredCostOfEquity(ru, rd, 1), 0)}**. Average: half at ${pc(rd, 0)}, half at ${pc(leveredCostOfEquity(ru, rd, 1), 0)} = **${pc((rd + leveredCostOfEquity(ru, rd, 1)) / 2, 0)}**. Unchanged.

The cheap debt is exactly offset by riskier, dearer equity.`,
    },
    tryThis: [
      "Choose \"NZ owners using imputation\" (no tax advantage), then move the debt from 0% to 25%. Does the value change?",
      "Switch on the full 28% tax advantage. Where is the best level of debt, and why does value fall beyond it?",
    ],
    breaks: `Real markets have taxes, bankruptcy costs and better-informed managers, so MM's exact result doesn't hold. Researchers still disagree about which departures matter most: studies find some support for each theory, for some kinds of firm.`,
    mistakes: [
      "Thinking borrowing lowers the cost of capital because debt's rate is lower than equity's.",
      "Treating MM as a claim about real firms rather than a benchmark that shows where value can come from.",
    ],
    drills: ["fin-levered-equity"],
  },
  {
    slug: "debt-tax-imputation",
    title: "Debt, tax and imputation",
    icon: "🧾",
    blurb: "Interest saves company tax, so textbooks say debt adds value. NZ's imputation system takes most of that advantage away for NZ shareholders.",
    claims: [
      { badge: "settled", claim: "Interest is deductible for a company, so debt creates an interest tax shield; in the textbook model, borrowing adds the value of the tax saved.", sources: ["pfOptimal", "itaInterest"] },
      { badge: "settled", claim: "NZ shareholders receive imputation credits for company tax paid, which they use against their own tax on the dividend; the credit can be at most 28/72 of the cash dividend, and credits above the shareholder's own tax are carried forward, not refunded.", sources: ["itaImputation"] },
      { badge: "mostly", claim: "When Australia introduced imputation in 1987, firms used less debt and more outside equity, in ways that varied with each firm's effective tax rate, as the smaller tax incentive predicts.", sources: ["twite2001"] },
      { badge: "mostly", claim: "In US estimates, the tax benefit of debt is around 10% of firm value, much less once investors' personal taxes are counted.", sources: ["graham2000"] },
    ],
    idea: `In most textbooks, debt has a tax advantage. Interest is a deductible expense; dividends aren't. So a company that borrows pays less tax, and the government's loss is the investors' gain: the [[interest-tax-shield|interest tax shield]]. On a permanent loan, it's worth the tax rate × the debt.

That reasoning assumes profits are **taxed twice**: once in the company, then again when paid out as dividends. That's the US ("classical") system. NZ is different. Under **imputation**, company tax is passed to shareholders as [[accounting:imputation-credit|imputation credits]], which they use against their own tax on the dividend. For an NZ shareholder, company tax is really a prepayment of their own.

So for NZ owners, a dollar of profit ends up taxed at the **investor's own rate** whether it reaches them as interest or as a dividend. The company-level advantage of debt mostly disappears. It survives where the credits can't be used, such as foreign shareholders (who generally can't use NZ imputation credits) or profits that weren't taxed in NZ.

When Australia brought in imputation in 1987, its companies borrowed less, as the theory predicts.`,
    example: {
      title: "$1,000 of profit, two ways to pay it out",
      text: `A company has $1,000 of profit before tax and interest (example figures). An investor taxed at 33% gets it either as interest on a loan or as a fully imputed dividend:

• **As interest**: the company deducts it and pays no tax on it. The investor pays 33%: keeps **${$0(io33.interestKept)}**.
• **As a dividend**: the company pays ${$0(io33.companyTax)} tax and pays a ${$0(io33.cashDividend)} dividend with ${$0(io33.credit)} of imputation credits. The investor owes 33% of $1,000 = $330, less the $280 credit: pays ${$0(io33.extraTax)} more, keeps **${$0(io33.dividendKept)}**.

The same. At 39%, both routes leave ${$0(io39.interestKept)}. Under a classical system with no credits, the dividend would leave only ${$0(classicalDividendKept(1000, 0.33))}: that gap is the "tax advantage of debt" in US textbooks.`,
    },
    breaks: `Investors on rates below 28% can't use all the credits that year (they're carried forward), so for them a dividend is slightly worse than interest. Foreign shareholders and retained profits change the sums. And tax is only one of the things that matter: the costs of too much debt are next.`,
    mistakes: [
      "Applying a US textbook's tax advantage of debt to an NZ company owned by NZ residents.",
      "Thinking imputation credits are cash the shareholder receives: they're a credit against tax.",
    ],
    drills: ["fin-tax-shield", "fin-imputation-route"],
  },
  {
    slug: "trade-off-pecking-order",
    title: "Trade-off and pecking order",
    icon: "🪜",
    blurb: "Two theories of how firms choose their debt: balance its benefits against the risk of distress, or use the cheapest money first. Each fits some firms.",
    claims: [
      { badge: "settled", claim: "Trade-off theory: firms weigh the tax benefit of debt against the rising costs of financial distress, so there's an optimal level of debt, lower for firms whose distress would be more costly.", sources: ["pfOptimal"] },
      { badge: "contested", claim: "The evidence is mixed: more profitable firms borrow less, which fits the pecking order but not the simple trade-off theory; other patterns fit the trade-off theory. No single theory explains firms' debt.", sources: ["famaFrench2002rfs", "frankGoyal2009", "myers2001"] },
      { badge: "mostly", claim: "Surveyed chief financial officers say their main aim in setting debt is financial flexibility and keeping their credit rating, rather than minimising the cost of capital.", sources: ["grahamHarveyStructure"] },
    ],
    idea: `**The [[trade-off-theory|trade-off theory]]**: debt saves tax, but too much debt risks [[financial-distress|financial distress]]: struggling to pay, with lawyers' fees, lost customers, staff and suppliers who leave, and good projects passed up. Firms borrow up to the point where one more dollar of debt adds as much distress risk as tax saved. Firms with steady cash and assets that can be sold (property, power lines) should borrow more; firms whose value is in people and ideas, less.

**The [[pecking-order-theory|pecking order]]**: managers know more about their firm than investors do. Investors suspect a firm that sells new shares thinks they're overpriced, so the price drops on the news. To avoid that, firms use money in order: **profits kept first, then debt, and new shares last**. On this view there's no target debt level; debt is just what's left over.

The evidence splits. Profitable firms borrow less, which fits the pecking order (they don't need to) but not the simple trade-off (they'd benefit most from the tax shield). Industry debt levels and assets that can be borrowed against matter, which fits the trade-off. Asked directly, finance chiefs mostly talk about **flexibility**: keeping room to borrow when they need to.`,
    example: {
      title: "Kōwhai's pecking order",
      cafe: true,
      text: `Part 6's plans for funding the second site follow the pecking order almost exactly:

1. **Kōwhai's own cash first**: the café's spare cash from year 2.
2. **Then the bank**: a loan, within the covenants.
3. **A new shareholder last**: the investor's $70,000 for 35% cost Ben and Aroha about $11,000 of value, because an outsider prices in what they don't know about the café.

For a small business the reasons are practical: keeping control, and the cost and difficulty of finding an investor. The theory says large companies feel the same pull.`,
    },
    tryThis: [
      "In the tool, raise the debt past the best level. Which effect takes over?",
    ],
    breaks: `Neither theory predicts a single firm's debt well. Taxes, distress costs and information gaps are hard to measure, and firms' debt drifts with their share price and profits as much as by decision. Market conditions matter too: firms issue shares when prices are high.`,
    mistakes: [
      "Assuming there's a correct debt ratio that applies to every firm.",
      "Reading a firm's low debt as a mistake: it may be keeping room to borrow.",
    ],
    drills: ["fin-structure-theory"],
  },
  {
    slug: "dividends-buybacks",
    title: "Dividends and buybacks",
    icon: "💸",
    blurb: "Two ways to return cash to owners. Whether the choice changes a firm's value is argued; how managers actually decide is clearer.",
    claims: [
      { badge: "settled", claim: "A company can return cash by paying dividends or by buying back its own shares (repurchased shares are held as treasury stock or cancelled).", sources: ["paTreasury", "companiesBuyback"] },
      { badge: "contested", claim: "Whether payout policy changes a firm's value is contested: in a perfect market it doesn't, and surveyed managers give only moderate support to the theories of why it might (signalling, agency, investor preferences).", sources: ["millerModigliani1961", "bravPayout2005"] },
      { badge: "mostly", claim: "Managers are very reluctant to cut dividends and smooth them over time; many now prefer buybacks as more flexible, and pay out from cash left after investment.", sources: ["bravPayout2005"] },
    ],
    idea: `A company that has more cash than good projects can give it back two ways:

• A **dividend**: cash to every shareholder in proportion to their shares.
• A [[share-buyback|share buyback]]: the company buys some shares back. Shareholders who sell get cash; those who don't own a bigger slice.

In a perfect market (Miller and Modigliani again), the choice, and even whether to pay at all, doesn't change what owners have: cash paid out is cash the company no longer holds, so the share price falls by the same amount. Investors who want cash can sell shares; those who don't can reinvest dividends.

Real reasons it may matter: taxes on dividends and on gains differ; a dividend increase can **signal** managers' confidence; paying cash out stops managers wasting it (agency costs). The evidence for each is moderate at best.

How managers actually behave is clearer. Surveys find they **smooth** dividends, raise them only when they think the increase can be kept up, and are very reluctant to cut them. Buybacks are used for the extra: they can be switched off without anyone treating it as bad news.

In NZ, a company can buy back its shares only if its constitution allows it, and the buyback is subject to the same solvency test as a dividend (next topic).`,
    example: {
      title: "$1 million back to shareholders",
      text: `A listed company with 10 million shares at $10 has $1 million of spare cash (example figures, ignoring tax).

• **Dividend**: 10c a share. Each share then trades at about $9.90: an owner of 1,000 shares has $9,900 of shares and $100 of cash, $10,000 as before.
• **Buyback**: it buys 100,000 shares at $10. 9.9 million shares remain, still at $10. An owner of 1,000 shares who doesn't sell still has $10,000, now a slightly bigger share of the company.

Either way, owners are no richer: the cash was already theirs.`,
    },
    breaks: `The "no difference" result ignores tax, which can favour one route, and the information in a change. For small private companies like Kōwhai, the choice is mostly about tax and the owners' needs, which the Accounting course's "Pay yourself" tool covers.`,
    mistakes: [
      "Treating a dividend as a gain to shareholders: the share price falls by about the same amount.",
      "Thinking a buyback must raise the share price.",
    ],
    drills: ["fin-payout"],
  },
  {
    slug: "kowhai-dividend",
    title: "Imputation, the solvency test and Kōwhai's dividend",
    icon: "📜",
    blurb: "The NZ rules for paying a dividend, worked through on Kōwhai's $20,000: the solvency test, the imputation credits and where they come from.",
    claims: [
      { badge: "settled", claim: "A company may pay a distribution only if the board is satisfied it will pass the solvency test afterwards: able to pay its debts as they fall due, with assets greater than liabilities.", sources: ["companiesSolvency"] },
      { badge: "settled", claim: "Imputation credits come from income tax the company has paid, recorded in its imputation credit account; a dividend can carry credits of at most 28/72 of the cash paid.", sources: ["itaImputation"] },
    ],
    idea: `Kōwhai paid its first dividend in year 2. Three NZ rules applied, each covered in the Accounting course:

• **The [[accounting:solvency-test|solvency test]]** (Companies Act ss 4 and 52). Before paying, the directors must be satisfied that afterwards the company can pay its debts as they fall due, and its assets will be more than its liabilities. The directors who vote for it sign a certificate saying so.
• **Imputation credits**. Every dollar of income tax the company pays goes into its [[accounting:imputation-credit-account|imputation credit account]]. When it pays a dividend it can attach credits, up to 28/72 of the cash (so the dividend plus credits is taxed at 28% in the company). A **fully imputed** dividend carries the maximum.
• **RWT on the dividend**: the company deducts tax so the total reaches 33%, with the credits counting towards it.

From finance's side, the dividend is the last link in the chain: Part 5's cash, Part 7's value, and this Part's question of whether paying out changes either. For Kōwhai the answer is mostly about tax: what Ben and Aroha pay on salary against dividends, and whether the money is more useful in the company (the second site) or in their hands.`,
    example: {
      title: "Kōwhai's dividend, 15 February 2028",
      cafe: true,
      text: `• **Cash dividend**: ${$0(D.cash)}, split 60/40 between Aroha and Ben.
• **Imputation credits attached**: ${$0(D.cash)} × 28/72 = **${$2(maxImputation(D.cash))}**, the maximum. The account held ${$2(D.icaBefore)} of credits from tax already paid, so there was enough.
• **Solvency, before paying**: assets ${$0(D.assets)}, liabilities ${$0(D.liabilities)}, ${$0(D.bank)} in the bank against ${$0(D.current)} of debts due within a year. After the ${$0(D.cash)} dividend, assets still exceed liabilities by ${$0(solventAfter)}, and the bank covers the short-term debts many times over: the test is passed easily.`,
    },
    breaks: `Passing the solvency test doesn't make a dividend wise: it's a legal minimum, not a plan. Cash paid out isn't there for the second site. And imputation only helps shareholders who pay NZ tax.`,
    mistakes: [
      "Paying a dividend because there's profit in the accounts, without checking the cash and the solvency test.",
      "Attaching more imputation credits than 28/72 of the cash dividend, or more than the account holds.",
    ],
    drills: ["fin-max-imputation"],
  },
  {
    slug: "agency-costs",
    title: "Agency costs and governance",
    icon: "🕴️",
    blurb: "When managers aren't the owners, their interests differ. Debt, pay and boards are the tools for lining them up, each with costs of its own.",
    claims: [
      { badge: "settled", claim: "Agency problems arise when managers (agents) act in their own interest rather than shareholders' (principals'), and between shareholders and lenders when risky projects threaten repayment.", sources: ["pfAgency"] },
      { badge: "mostly", claim: "Research on corporate governance finds that legal protection of investors and concentrated ownership both matter for how well outside investors are protected.", sources: ["shleiferVishny1997"] },
    ],
    idea: `Kōwhai's owners run it, so they bear every cost of their own decisions. Most large companies are run by managers who own little of them. That's the Economics course's [[economics:principal-agent|principal–agent problem]], and the costs it causes are [[agency-cost|agency costs]]:

• **Managers against owners**: empire-building, perks, avoiding hard decisions, or sitting on cash rather than paying it out.
• **Owners against lenders**: a firm close to failing has owners with little to lose, who may gamble on risky projects with the lenders' money. Lenders respond with covenants (Part 4) and higher rates.

The tools for lining interests up:

• **Pay linked to results**: shares and options for managers. They can also encourage risk-taking or short-term thinking.
• **Debt**: interest payments take spare cash away from managers who might waste it, and lenders watch closely.
• **Boards and large shareholders**: someone with a big stake has a reason to watch.
• **Law**: directors' duties and disclosure rules.

None is free, which is why agency costs never fully disappear.`,
    example: {
      title: "When Kōwhai takes an outside investor",
      cafe: true,
      text: `Part 6's investor plan would sell 35% of Kōwhai to an outsider. That creates an agency problem where there wasn't one: Ben and Aroha would be running a business partly owned by someone who can't see the day-to-day.

The investor would want what investors in small companies usually ask for: regular accounts, a say in big decisions (the second site, salaries, dividends), and limits on the owners' salaries. Each protects the investor; each costs Ben and Aroha some freedom. That cost is part of why the pecking order puts outside equity last.`,
    },
    breaks: `Agency costs are hard to measure, and some "agency problems" are just honest mistakes. Fixes can backfire: pay tied to the share price can reward short-term moves. And the evidence on governance comes mostly from listed companies.`,
    mistakes: [
      "Assuming managers always act in shareholders' interests because that's their job.",
      "Fixing an agency problem with pay that creates a new one.",
    ],
    drills: ["fin-agency"],
  },
];
