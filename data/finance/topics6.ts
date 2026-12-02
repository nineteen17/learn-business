import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { BUFFER, FREE_CASH, LEASE_OR_BUY as LB, NEED, PLANS, PREMISES, SITE_FACTS, SPARE, leaseCommitment, leaseOrBuy, planResult } from "./funding";
import { Y2_POSITION as Y } from "./cash";
import { COVENANTS } from "./borrowing";
import { COMPANY_TAX_RATE, OWNERS_RATE, SITE } from "./kowhai";
import { SHAREHOLDERS } from "@/data/business";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const lb = leaseOrBuy();
const prem = leaseCommitment(0), prem2 = leaseCommitment(2);
const plan = Object.fromEntries(PLANS.map((p) => [p.key, { ...p, r: planResult(p) }]));
const inv = plan.investor;
const [aroha, ben] = SHAREHOLDERS;

/** Part 6 · Lease or buy, and raising money */
export const TOPICS_6: Topic[] = [
  {
    slug: "lease-or-buy",
    title: "Lease or buy?",
    icon: "☕",
    blurb: "The next espresso machine: buy it with a loan, or lease it. Compare the after-tax cash flows, discounted at the cost of borrowing.",
    claims: [
      { badge: "settled", claim: "Choices between ways of getting the same asset are compared by discounting each one's relevant after-tax cash flows and choosing the lower present cost.", sources: ["pfNpv", "maRelevant"] },
      { badge: "settled", claim: "For tax, a finance lease is treated as if the lessee bought the asset with a loan from the lessor, so the lessee claims the depreciation and the interest.", sources: ["itaFinanceLease"] },
    ],
    interactive: "leasebuy",
    idea: `Leasing is a way of using an asset without buying it: you pay the owner (the lessor) a regular amount for an agreed term. To compare it with buying, look only at the cash that differs between the two, after tax, and discount it.

• **Buying**: the price today; the tax saved by [[accounting:depreciation|depreciation]] (and any [[accounting:investment-boost|Investment Boost]]); running costs such as servicing; what it sells for at the end, less tax on any depreciation recovered.
• **Leasing**: the payments, which are deductible; usually servicing is included.

Discount both at the **after-tax cost of borrowing**, not the owners' required return. Leasing is a form of borrowing: the payments are as fixed as a loan's, so the fair comparison is with borrowing the price.

There are two kinds of lease:

• An [[operating-lease|operating lease]]: a rental. The payments are an expense; the asset goes back at the end.
• A [[finance-lease|finance lease]]: really a purchase on credit. NZ tax law treats it as one: the business is treated as the owner and claims depreciation and the interest part, not the whole payment. A lease that passes ownership at the end, or runs for most of the asset's life, is usually a finance lease.`,
    example: {
      title: "A second espresso machine",
      cafe: true,
      text: `Kōwhai's machine cost ${$0(LB.cost)}. For the second site, it could buy the same again, borrowing at ${pc(LB.borrowRate)} (${pc(lb.rate, 2)} after tax), or lease one for ${$0(LB.leaseMonthly)} a month over ${LB.years} years with servicing included (assumed).

**Buying**: ${$0(LB.cost)} now. Tax saved by Investment Boost and ${pc(LB.dvRate, 0)} diminishing-value depreciation over four years: ${lb.dep.slice(0, 4).map((d) => $0(d * COMPANY_TAX_RATE)).join(", ")}. Servicing of ${$0(LB.servicing)} a year (${$0(LB.servicing * (1 - COMPANY_TAX_RATE))} after tax). Sold for ${$0(LB.resale)} after ${LB.years} years, less tax on the depreciation that recovers. Present cost: **${$0(lb.pvBuy)}**.

**Leasing**: ${$0(LB.leaseMonthly * 12)} a year, ${$0(LB.leaseMonthly * 12 * (1 - COMPANY_TAX_RATE))} after tax, for ${LB.years} years. Present cost: **${$0(lb.pvLease)}**.

Buying is ${$0(Math.abs(lb.pvLease - lb.pvBuy))} cheaper in today's dollars. The lease would have to be under **${$0(lb.breakEven)} a month** to win. Close enough that convenience (a replacement machine if it breaks) might decide it.`,
    },
    tryThis: [
      "Raise the resale value to $5,000. Does buying pull further ahead?",
      "Raise the borrowing rate. Why does a higher rate make leasing look better?",
    ],
    breaks: `The answer depends on numbers that are guesses: the resale value, servicing costs, and whether the lease's "included" servicing is as good as what you'd arrange. Lease contracts hide costs: end-of-term charges, minimum terms, payments that rise. The model counts payments at year end, which flatters leasing slightly. And a lease still uses up borrowing capacity: banks count it.`,
    mistakes: [
      "Comparing the lease payments with the purchase price, without discounting or tax.",
      "Discounting at the owners' required return instead of the cost of borrowing.",
    ],
    drills: ["fin-lease-buy"],
  },
  {
    slug: "premises-lease",
    title: "The premises lease",
    icon: "🏠",
    blurb: `Kōwhai's lease: ${PREMISES.years} years at ${money(PREMISES.monthly, { dp: 0 })} a month. A commitment worth about ${money(prem.pv, { dp: 0 })} on the day it was signed.`,
    claims: [
      { badge: "settled", claim: "A stream of fixed future payments is a commitment whose present value can be measured like a loan's, by discounting the payments.", sources: ["pfAnnuities"] },
      { badge: "settled", claim: "Under the PPSA, a lease of goods for more than a year is a security interest, which the lessor registers to protect its claim.", sources: ["ppsa"] },
    ],
    idea: `For most cafés the premises lease is the biggest promise they make, bigger than the bank loan. It doesn't appear as debt in a small company's own accounts (they show the rent as an expense each month), but finance treats it like one: a fixed payment, every month, for years, whether the café is busy or not.

What matters in a lease:

• **Term and renewals**: how long you're committed, and whether you have a [[right-of-renewal|right to renew]] at the end. Too short, and you may lose the site after paying for the fit-out; too long, and you can't leave a bad location.
• **Rent reviews**: when and how the rent can rise (to market, by inflation, or a fixed step).
• **Personal guarantees**: landlords often ask the directors to guarantee the rent, which puts their homes at risk, as with a bank guarantee.
• **Make-good**: what you must restore when you leave.

The present value of the rent shows the size of the promise in today's dollars. Fit-out spent on a leased site is worth only as much as the years left to use it.`,
    example: {
      title: "Kōwhai's lease with Esplanade Properties",
      cafe: true,
      text: `${PREMISES.years} years from ${PREMISES.start}, ${$0(PREMISES.monthly)} a month plus GST, with a ${$0(PREMISES.bond)} bond.

• Total rent: ${$0(PREMISES.monthly)} × 12 × ${PREMISES.years} = **${$0(prem.total)}**.
• In today's dollars at the owners' ${pc(OWNERS_RATE, 0)}: **${$0(prem.pv)}**. More than three times the ${$0(50_000)} bank loan.
• At the end of year 2, ${prem2.yearsLeft} years are left: ${$0(prem2.total)} of rent, worth ${$0(prem2.pv)} today.

For the second site, a new lease adds the same kind of promise again. A bank deciding whether to lend for it will look at both leases' rent as well as the loan repayments.`,
    },
    breaks: `Discounting rent at the owners' rate is a choice; at a borrowing rate the figure is higher. Large companies under NZ IFRS 16 put leases on the balance sheet as a liability (small companies on simpler reporting don't), so two cafés with the same lease can look differently geared. And a lease's real cost includes options that are hard to value: the right to renew, or the risk of losing the site.`,
    mistakes: [
      "Treating the lease as only this month's rent, not years of committed payments.",
      "Spending heavily on a fit-out with only a few years of the lease left and no right of renewal.",
    ],
    drills: ["fin-lease-commitment"],
  },
  {
    slug: "debt-or-equity",
    title: "Owners' money, debt or a new shareholder",
    icon: "🧩",
    blurb: "Three places money comes from. Debt must be repaid; a new shareholder takes a share of everything, forever.",
    claims: [
      { badge: "settled", claim: "Businesses raise long-term money as debt, which must be repaid with interest, or equity, which gives investors ownership and a share of profits but no promise of repayment.", sources: ["ibLongTerm", "ibEquity"] },
      { badge: "mostly", claim: "Small firms rely mostly on their owners' money, bank loans and trade credit; the mix changes as a firm grows and gets older, and outside equity is a small part of the picture for most.", sources: ["bergerUdell1998", "entFinance"] },
    ],
    idea: `A small company can fund growth in three ways:

• **Its own cash, or more from the owners**: no interest and no one else to answer to, but it's the owners' savings at risk, and it can leave the business short.
• **Debt**: the bank lends, the owners keep 100% of the business. But repayments are fixed whether trade is good or bad, and covenants and guarantees come with it.
• **A new shareholder** ([[equity-finance|equity finance]]): an investor buys new shares. Nothing to repay, and they share the losses. But they also share the profits and the value, forever, and get a say. The existing owners' share is diluted.

The trade-off: debt is cheaper when things go well (the lender gets only interest); equity is safer when they go badly. A business with steady cash and spare covenant room can afford debt; a risky venture, or one with no security to offer, may have to sell shares.

Selling shares means agreeing what the business is worth. If an investor pays $70,000 for 35%, they're saying the whole is worth $70,000 ÷ 0.35 = $200,000 after their money goes in (the [[implied-valuation|implied valuation]]). Too low a value, and the owners give away more than they get.`,
    example: {
      title: "Where Kōwhai's money came from",
      cafe: true,
      text: `${aroha.name.split(" ")[0]} and ${ben.name.split(" ")[0]} put in ${$0(aroha.shares + ben.shares)} for shares (${pc(aroha.pct, 0)} and ${pc(ben.pct, 0)}) and borrowed ${$0(50_000)} from Harbour Bank, secured over the business and guaranteed personally. Year 1 and 2 profits, not paid out, have grown equity to ${$0(Y.equity)}.

For the second site, an investor offering ${$0(inv.investor)} for ${pc(inv.investorShare, 0)} of a new company running it would value that company at ${$0(inv.investor / inv.investorShare)}. Is that fair? The site's future cash, at the owners' ${pc(OWNERS_RATE, 0)}, is worth about ${$0(inv.r.investorGets / inv.investorShare)}; ${pc(inv.investorShare, 0)} of that is ${$0(inv.r.investorGets)}. The investor would get ${$0(inv.r.investorGets - inv.investor)} more than they pay: a cost to Ben and Aroha, as well as giving up control of a third of the site.`,
    },
    breaks: `"Debt is cheaper" assumes the business can carry it: past a point, more debt raises the risk of failure and the cost of everything else. An investor's value isn't only money: advice, contacts and credibility can be worth the dilution (next topic). And a valuation for a small private company is a negotiation, not a calculation (Part 7).`,
    mistakes: [
      "Thinking equity is free because nothing has to be repaid: the investor takes a share of all future profits.",
      "Agreeing a share price without working out the value it implies for the whole business.",
    ],
    drills: ["fin-implied-value", "fin-debt-equity"],
  },
  {
    slug: "angels-crowdfunding",
    title: "Angels, venture capital and crowdfunding",
    icon: "👼",
    blurb: "Outside investors for small firms: who they are, what they want, and the NZ rules on offering shares to the public.",
    claims: [
      { badge: "settled", claim: "Early-stage ventures may raise equity from angel investors (wealthy individuals), venture capital funds or crowdfunding; venture capital looks for fast-growing firms with a path to a large exit.", sources: ["entFinance", "entFunding"] },
      { badge: "settled", claim: "In NZ, an offer of shares or debt needs no disclosure document if it's made only to wholesale investors, through a licensed intermediary such as an equity crowdfunding platform, or as a small offer to no more than 20 investors raising no more than $2 million in 12 months.", sources: ["fmca"] },
      { badge: "mostly", claim: "Ventures backed by angel groups tend to do better than similar ones that were turned down, which suggests the angels add more than money.", sources: ["kerrLernerSchoar"] },
      { badge: "mostly", claim: "Crowdfunding success goes with the founders' networks and the project's quality; most crowdfunded projects deliver, but most deliver late.", sources: ["mollick2014"] },
    ],
    idea: `Outside equity comes from a few kinds of investor:

• [[angel-investor|Angel investors]]: wealthy individuals, often former business owners, investing their own money in small firms, alone or in groups. They usually want a share, a seat at the table and a way out within some years.
• [[venture-capital|Venture capital]]: funds that invest other people's money in young firms that could grow very large (software, biotech). They expect most investments to fail and a few to return many times over. A café isn't what they're looking for.
• [[crowdfunding|Crowdfunding]]: many people each putting in a little through a website. **Reward** crowdfunding pre-sells a product; **equity** crowdfunding sells shares.

In NZ, offering shares to the public normally needs a full disclosure document under the Financial Markets Conduct Act 2013, which is expensive. Small businesses use exclusions:

• Offers to [[wholesale-investor|wholesale investors]] (for example, someone investing at least $750,000, or a certified eligible investor).
• Offers through a licensed equity crowdfunding platform.
• Small offers: no more than 20 investors and $2 million in any 12 months, made personally (not advertised).

Most small businesses never raise outside equity. For a café, the realistic "investor" is a friend, family member or customer with savings.`,
    example: {
      title: "Could Kōwhai crowdfund the second site?",
      cafe: true,
      text: `Reward crowdfunding could work for a café: pre-sold coffee cards or a "founding member" tab raise cash before opening and prove demand. It's really customers paying in advance, which is a liability, not equity: the coffee still has to be made.

Equity crowdfunding through a licensed platform is possible but costs fees and time, and it means many small shareholders. A single investor through the small-offers exclusion is simpler: one person, a shareholders' agreement, no public offer.

If a regular customer offered ${$0(inv.investor)} for ${pc(inv.investorShare, 0)}, Ben and Aroha would want to know what else they bring: experience, a second site's worth of contacts, or only money.`,
    },
    breaks: `The angel study compares ventures just above and below the angels' cut-off in the US; NZ angel networks are smaller. Crowdfunding research is mostly on reward platforms like Kickstarter, not equity offers. And the legal exclusions have conditions this page doesn't list in full (who counts as an eligible investor, what "personal" means for a small offer): take advice before offering shares.`,
    mistakes: [
      "Advertising shares to the public without a disclosure document or a licensed platform.",
      "Treating reward crowdfunding money as income or equity: it's paid for products still owed.",
    ],
    drills: ["fin-funding-source"],
  },
  {
    slug: "funding-the-second-site",
    title: "Funding the second site",
    icon: "🧭",
    blurb: `Year 3: ${money(NEED, { dp: 0 })} needed. Four ways to fund it, tested against the cash buffer, the bank's covenants and what Ben and Aroha keep.`,
    claims: [
      { badge: "settled", claim: "A financing decision weighs the cost of each source against the risk it adds: debt keeps ownership but adds fixed payments and covenant risk; equity spreads risk but shares the value.", sources: ["ibLongTerm", "ibEquity", "pfSolvency"] },
    ],
    interactive: "funding",
    idea: `Part 2 showed the second site is worth doing: positive NPV at the owners' required return. This topic asks how to pay for it. Three tests:

• **Cash left**: after paying the share from Kōwhai's own cash, is there still a [[cash-buffer|buffer]] for bad months, on top of what's already owed?
• **The bank's tests**: with the new borrowing, does Kōwhai still pass its [[covenant|covenants]], interest cover and debt-to-equity?
• **What the owners keep**: borrowing keeps 100% of the site's value for Ben and Aroha; a new shareholder takes a share of it.

The best plan is usually the cheapest one that passes all three with room to spare, not the one that's cheapest when everything goes to plan.`,
    example: {
      title: "The year 3 decision",
      cafe: true,
      text: `The site needs ${$0(SITE_FACTS.invest)} for the fit-out and equipment plus ${$0(SITE_FACTS.workingCapital)} of working capital: **${$0(NEED)}**.

At the end of year 2 Kōwhai has ${$0(Y.cash)} in the bank, but ${$0(Y.currentLiabilities)} of it is owed within a year (tax ${$0(Y.taxOwed)}, GST ${$0(Y.gstOwed)}, suppliers ${$0(Y.creditors)}, Ben and Aroha's undrawn salaries ${$0(Y.ownersOwed)}, and more). That leaves ${$0(FREE_CASH)}. Keeping a buffer of two months' costs (${$0(BUFFER)}) leaves **${$0(SPARE)}** that could go into the site.

${PLANS.map((p) => `• **${p.name}**: ${p.blurb} Debt-to-equity ${plan[p.key].r.gearing.toFixed(2)} (${plan[p.key].r.gearingOk ? "passes" : "fails"} the ${COVENANTS.maxDebtToEquity.toFixed(1)} limit); interest cover ${plan[p.key].r.cover.toFixed(1)}×; owners' gain ${$0(plan[p.key].r.ownersNpv)}.`).join("\n")}

All bank fails the gearing test. Mostly cash passes everything but leaves only the buffer. The mix keeps more cash at the cost of more interest. The investor plan is the safest, but costs Ben and Aroha about ${$0(plan.cash.r.ownersNpv - inv.r.ownersNpv)} of value and ${pc(inv.investorShare, 0)} of the site.

The figures assume the site's sales forecast (${$0(SITE.sales[0])} in year 1) is right: the tool shows how the plans stand up if it isn't.`,
    },
    tryThis: [
      "Pick the all-bank plan. Which test fails, and by how much?",
      "Cut the site's sales to 70% of forecast and the first café's profit by 40%. Which plans still pass every test, and which still add value for Ben and Aroha?",
    ],
    breaks: `The covenant figures use year 2's profit, before the new site earns anything, which is how a cautious bank would look at it. The value to the owners depends on the site's forecasts and the 12% required return, both uncertain (Parts 2 and 3). The investor's terms are invented: a real negotiation could land anywhere. And the "spare" cash depends on the buffer, which is a judgement.`,
    mistakes: [
      "Spending the whole bank balance on the project, forgetting tax, GST and owners' unpaid salaries.",
      "Choosing the plan that's cheapest if all goes well, without checking what happens if sales come in low.",
    ],
    drills: ["fin-funding-test"],
  },
];
