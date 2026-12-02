import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { CATERING, MACHINES, OWNERS_RATE, POPUP, SITE, SITE_FLOWS, COMPANY_TAX_RATE, siteCashFlows } from "./kowhai";
import { discountedPayback, equivalentAnnual, irr, irrs, npv, payback, profitabilityIndex } from "@/lib/finance/tvm";
import { WAIT } from "./investment";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const r = OWNERS_RATE;
const siteNpv = npv(r, SITE_FLOWS), siteIrr = irr(SITE_FLOWS), sitePb = payback(SITE_FLOWS);
const catNpv = npv(r, CATERING.flows), catIrr = irr(CATERING.flows);
const y = siteCashFlows().years;
const [popLo, popHi] = irrs(POPUP.flows);
const eac = MACHINES.map((m) => -equivalentAnnual(r, [-m.cost, ...Array(m.years).fill(-m.running)]));

/** Part 2 · Is it worth it? Investment decisions */
export const TOPICS_2: Topic[] = [
  {
    slug: "payback",
    title: "Payback and accounting return",
    icon: "⏱️",
    blurb: "How long until the money comes back: quick, widely used, and blind to what happens afterwards.",
    claims: [
      { badge: "settled", claim: "The payback period is how long a project takes to return its initial cost from its cash flows; it ignores the time value of money and everything after the cut-off. Discounted payback fixes the first problem, not the second.", sources: ["pfPayback", "maPayback", "pfAlternatives"] },
      { badge: "mostly", claim: "Despite its flaws, payback is widely used alongside NPV and IRR, especially by smaller firms: a majority of surveyed CFOs always or almost always used it.", sources: ["grahamHarvey", "grahamHarveyJacf"] },
    ],
    interactive: "payback",
    idea: `The [[payback-period|payback period]] is how long it takes for a project's cash to repay what it cost. Add up the cash flows year by year until the running total turns positive.

It's popular because it's simple, and because it speaks to a real worry for a small business: **how long is our money at risk?**

But it has two big flaws:

• **It ignores the time value of money.** A dollar in year 4 counts the same as a dollar in year 1. [[discounted-payback|Discounted payback]] fixes this by discounting each year's cash first, so it's always longer.
• **It ignores everything after the cut-off.** A project that pays back in 3 years and then stops looks better than one that pays back in 4 and earns for another 20.

The **accounting rate of return** (average profit ÷ the amount invested) is the other quick measure. It uses profit rather than cash, and also ignores timing.

Surveys of chief financial officers find payback is still used by a majority of companies, more by small ones, usually alongside NPV rather than instead of it. As a rough check on risk, it's fine; as the only test, it rejects good long-term projects.`,
    example: {
      cafe: true,
      title: "When does the second site pay back?",
      text: `The second site costs **${$0(-SITE_FLOWS[0])}** today (${$0(SITE.invest)} of fit-out and equipment, ${$0(SITE.workingCapital)} of stock and float). After tax, it brings in ${$0(y[0].cash)} in year 1, ${$0(y[1].cash)} in year 2, then ${$0(y[2].cash)} a year.

Running total: −${$0(-SITE_FLOWS[0])}, then −${$0(-(SITE_FLOWS[0] + y[0].cash))} after year 1, −${$0(-(SITE_FLOWS[0] + y[0].cash + y[1].cash))} after year 2, and it turns positive during year 5: payback **${sitePb.toFixed(1)} years**. Discounted at ${pc(r, 0)}, it's **${discountedPayback(r, SITE_FLOWS).toFixed(1)} years**.

If Ben and Aroha insisted on payback within 3 years, they'd reject it. The next topic shows it's worth about ${$0(siteNpv)} more than it costs. (Management Part 8 gave a payback of 3.4 years using profit before tax and before the ramp-up; here it's cash after tax, year by year.)`,
    },
    tryThis: [
      "Set the cut-off to 3 years, then 5. Which decision does each give for the second site?",
      "Compare payback with discounted payback. Why is the discounted one always longer?",
    ],
    breaks: `Payback has no right answer for the cut-off: 3 years is a habit, not a calculation. It can rank a quick small project above a slower, far more valuable one. And with uneven cash flows (a big cost in the middle of a project, like replacing the machine), the running total can turn positive and then negative again.`,
    mistakes: [
      "Using payback as the only test, and rejecting long-lived projects that are worth much more than they cost.",
      "Working out payback from profit instead of cash flow (depreciation isn't a cash cost).",
    ],
    drills: ["fin-payback"],
  },
  {
    slug: "npv",
    title: "Net present value",
    icon: "✅",
    blurb: "Bring every cash flow back to today's dollars and add them up: if the total is positive, the project is worth more than it costs.",
    claims: [
      { badge: "settled", claim: "Net present value is the sum of a project's cash flows, each discounted to today at the required rate of return, less the initial cost. A positive NPV means the project earns more than that rate and adds that much value; it's the standard test for an investment decision.", sources: ["pfNpv", "maDcf"] },
    ],
    interactive: "npv",
    idea: `[[net-present-value|Net present value]] (NPV) puts the time value of money to work on a whole project:

• Discount each year's cash flow back to today: cash ÷ (1 + r)ᵗ.
• Add them all up, including the cost today (a negative number).

**NPV = −cost today + cash₁ ÷ (1 + r) + cash₂ ÷ (1 + r)² + … + cashₙ ÷ (1 + r)ⁿ**

The rate **r** is the return the owners could get elsewhere for the same risk: their [[hurdle-rate|required return]]. Then:

• **NPV above zero**: the project earns more than the required return. Take it; it makes the owners richer by the NPV, in today's dollars.
• **NPV below zero**: it earns less. The money would do better elsewhere.
• **NPV of zero**: it earns exactly the required return, no more.

NPV is the method textbooks recommend because it does what payback doesn't: it counts **all** the cash flows, and it counts them at the **right value** for when they arrive. And NPVs add up: two projects together are worth the sum of their NPVs.

The hard parts are the inputs: forecasting the cash flows, and choosing the rate.`,
    example: {
      cafe: true,
      title: "Is the second site worth it?",
      text: `At Ben and Aroha's required return of **${pc(r, 0)}** (assumed for now; Part 3 explains where it comes from):

• Today: −${$0(-SITE_FLOWS[0])}
• Year 1: ${$0(y[0].cash)} ÷ 1.12 = ${$0(y[0].cash / 1.12)}
• Year 2: ${$0(y[1].cash)} ÷ 1.12² = ${$0(y[1].cash / 1.12 ** 2)}
• Years 3–10: ${$0(y[2].cash)} a year, worth ${$0(SITE_FLOWS.slice(3).reduce((s, c, i) => s + c / 1.12 ** (i + 3), 0))} today (year 10 includes the ${$0(SITE.workingCapital)} of stock and float coming back)

**NPV = ${$0(siteNpv)}.** The second site is worth about ${$0(siteNpv)} more than it costs, if the forecasts are right. Each year's cash is sales × ${pc(SITE.ratio, 0)} margin − ${$0(SITE.fixedCash)} of cash costs − tax at ${pc(COMPANY_TAX_RATE, 0)} (after ${$0(SITE.depreciation)} of depreciation). (All forecasts assumed.)`,
    },
    tryThis: [
      "Raise the required return until the NPV reaches zero. What rate is that? (It's the IRR, the next topic.)",
      "Cut sales by 10%. Is the second site still worth it?",
    ],
    breaks: `NPV is exact arithmetic on uncertain guesses. A forecast that's a little too hopeful each year adds up to a large error, and project forecasts tend to be optimistic. The required return is a judgement, and the answer can be very sensitive to it. NPV also doesn't capture things that are hard to put in dollars (the owners' time and stress), or the value of being able to change course (the real-options topic).`,
    mistakes: [
      "Discounting at the loan's interest rate when the owners' own money is also at risk (Part 10 covers the cost of capital).",
      "Including depreciation as a cash cost (it only matters through the tax it saves).",
    ],
    drills: ["fin-npv"],
  },
  {
    slug: "irr",
    title: "Internal rate of return",
    icon: "🎯",
    blurb: "The return a project earns: the discount rate at which its NPV is zero, and when it misleads.",
    claims: [
      { badge: "settled", claim: "The internal rate of return is the discount rate that makes a project's NPV zero; a project whose IRR exceeds the required return has a positive NPV. A project whose cash flows change sign more than once can have several IRRs, or none.", sources: ["pfIrr", "maDcf"] },
      { badge: "mostly", claim: "IRR is as popular with chief financial officers as NPV (about three-quarters always or almost always use each), probably because a percentage is easy to compare with a required return.", sources: ["grahamHarvey"] },
    ],
    interactive: "irr",
    idea: `The [[internal-rate-of-return|internal rate of return]] (IRR) is the rate the project itself earns: the discount rate at which its NPV is exactly zero.

On a graph of NPV against the discount rate (an [[npv-profile|NPV profile]]), NPV falls as the rate rises, and the IRR is where the line crosses zero.

The decision rule matches NPV for an ordinary project (cost first, cash later):

• **IRR above the required return**: NPV is positive; take it.
• **IRR below**: NPV is negative; don't.

Managers like it because "this project earns 21%" is easy to compare with "we need 12%". But it has traps:

• **Several IRRs.** If the cash flows change sign more than once (a cost at the end, like restoring a site), there can be two IRRs, or none, and neither is "the" return.
• **Scale.** A small project can have a huge IRR and a small NPV (the next topic).
• **Reinvestment.** IRR implicitly assumes cash can be reinvested at the IRR itself. The modified IRR (MIRR) assumes a more realistic rate.

When IRR and NPV disagree, NPV is right.`,
    example: {
      cafe: true,
      title: "The second site, and a festival pop-up",
      text: `The second site's IRR is **${pc(siteIrr)}**: the NPV profile crosses zero there. That's above the ${pc(r, 0)} Ben and Aroha need, so IRR agrees with NPV: take it.

A summer festival pop-up is different: ${$0(-POPUP.flows[0])} to set up, ${$0(POPUP.flows[1])} of cash from a year's trading, then ${$0(-POPUP.flows[2])} to restore the site at the end. Its NPV is zero at **${pc(popLo, 0)}** and again at **${pc(popHi, 0)}**: two IRRs. Neither tells you the return. The NPV does: at ${pc(r, 0)} it's ${$0(npv(r, POPUP.flows))}, a loss in today's dollars. (Figures assumed.)`,
    },
    tryThis: [
      "Find where the second site's NPV line crosses zero. Does it match the IRR shown?",
      "Switch to the pop-up. Between which two rates is its NPV positive?",
    ],
    breaks: `IRR can't rank projects of different sizes or lives, it can have several answers or none, and there's no IRR at all for a project whose cash flows are all positive. It also can't handle a required return that changes over time. Use it as a summary alongside NPV, never on its own.`,
    mistakes: [
      "Choosing the project with the highest IRR when the projects can't both be done.",
      "Reporting one IRR for a project whose cash flows change sign more than once.",
    ],
    drills: ["fin-irr-rule"],
  },
  {
    slug: "choosing-projects",
    title: "Choosing between projects",
    icon: "⚖️",
    blurb: "Different sizes and lives: when IRR and NPV disagree, the profitability index, and equivalent annual cost.",
    claims: [
      { badge: "settled", claim: "For mutually exclusive projects, choose the one with the higher NPV, not the higher IRR; compare projects with different lives using an equivalent annual amount; when capital is limited, rank projects by NPV per dollar invested (the profitability index).", sources: ["pfChoosing", "pfAlternatives"] },
    ],
    interactive: "compare",
    idea: `Often you can't do everything. Projects are [[mutually-exclusive|mutually exclusive]] when choosing one rules out the other: two machines for the same bench, two uses for the same space. Three problems come up:

• **Different sizes.** A small project can have a much higher IRR and a much lower NPV. The NPV is the extra wealth, so the bigger NPV wins, as long as there's money for it. The two NPV profiles cross at some rate: below it, the big project is worth more.
• **Different lives.** A cheap machine that lasts 5 years and a dear one that lasts 8 can't be compared on NPV alone, because the cheap one has to be replaced sooner. Convert each to an [[equivalent-annual-cost|equivalent annual cost]]: the yearly amount with the same present value over its life. The lower one wins.
• **Limited money.** When there's only so much to invest ([[capital-rationing|capital rationing]]), rank projects by the [[profitability-index|profitability index]]: the present value of the cash in ÷ the cost. It shows NPV per dollar invested.`,
    example: {
      cafe: true,
      title: "Second site or more catering? Machine A or B?",
      text: `**Size.** More catering costs ${$0(CATERING.invest)} and has an IRR of **${pc(catIrr, 0)}**. The second site costs ${$0(-SITE_FLOWS[0])} with an IRR of ${pc(siteIrr, 0)}. By IRR, catering wins easily. But at ${pc(r, 0)} catering's NPV is ${$0(catNpv)} and the second site's ${$0(siteNpv)}. If Kōwhai can only do one (Aroha's time is the limit), the second site adds more value. (If both can be done, do both: they both have positive NPVs.)

**Lives.** For the new site's espresso machine: **${MACHINES[0].name}** costs ${$0(MACHINES[0].cost)}, lasts ${MACHINES[0].years} years and costs ${$0(MACHINES[0].running)} a year to run; **${MACHINES[1].name}** costs ${$0(MACHINES[1].cost)}, lasts ${MACHINES[1].years} years, ${$0(MACHINES[1].running)} a year. Equivalent annual cost at ${pc(r, 0)}: A **${$0(eac[0])}**, B **${$0(eac[1])}**. B costs more up front but less per year of use. (Figures assumed.)

**Per dollar.** The second site's profitability index is ${profitabilityIndex(r, SITE_FLOWS).toFixed(2)}; catering's is ${profitabilityIndex(r, CATERING.flows).toFixed(2)}.`,
    },
    tryThis: [
      "Find the rate where the two NPV lines cross. Below it, which project is worth more?",
      "At what required return would catering be the better choice even though it's smaller?",
    ],
    breaks: `Equivalent annual cost assumes each machine is replaced with an identical one forever, at the same price, which technology and inflation make unlikely. Real limits on money are often self-imposed (a bank would lend for a good project), and the profitability index can mislead when projects come in lumps that don't fit the budget exactly.`,
    mistakes: [
      "Picking the higher IRR between mutually exclusive projects.",
      "Comparing the total cost of machines that last different lengths of time.",
    ],
    drills: ["fin-choose-project"],
  },
  {
    slug: "which-cash-flows",
    title: "Which cash flows count",
    icon: "🧾",
    blurb: "Only the extra cash the decision causes, after tax: depreciation's tax saving, working capital, and sunk costs.",
    claims: [
      { badge: "settled", claim: "An investment is judged on its incremental after-tax cash flows: the cash that changes because of the decision. Sunk costs are left out; opportunity costs, working capital and tax (including the tax saved by depreciation) are included; financing costs are left out because the discount rate already allows for them.", sources: ["maRelevant", "maDcf", "pfNpv"] },
    ],
    idea: `NPV is only as good as the cash flows that go into it. The rule is the same as Management's relevant costs: **count only what changes because of the decision**, as cash, after tax.

• **Leave out [[economics:sunk-cost|sunk costs]]**: money already spent, like a feasibility study, can't be got back whatever you decide.
• **Include [[economics:opportunity-cost|opportunity costs]]**: if the project uses something you already own (a spare room you could rent out), its value elsewhere is a cost.
• **Include [[accounting:working-capital|working capital]]**: stock, a cash float and money owed by customers tie up cash while the project runs. It comes back at the end.
• **Use cash, not profit.** Depreciation isn't a cash payment. But it is tax-deductible, so it saves tax: the [[depreciation-tax-shield|depreciation tax shield]] = depreciation × the tax rate.
• **After tax.** A New Zealand company pays 28% tax on its profit, so a project's cash flows are counted after the tax they cause (or save).
• **Leave out interest.** The cost of the money is in the discount rate. Subtracting interest as well would count it twice.

The [[relevant-cash-flow|relevant cash flows]] are what's left.`,
    example: {
      cafe: true,
      title: "The second site's year 3, line by line",
      text: `• Sales: ${$0(y[2].sales)}
• Contribution at ${pc(SITE.ratio, 0)}: ${$0(y[2].contribution)}
• Less cash costs (rent, wages, power and the rest): ${$0(y[2].fixedCash)}
• Less depreciation (not cash, but it reduces taxable profit): ${$0(y[2].depreciation)}
• Taxable profit: ${$0(y[2].beforeTax)}; tax at ${pc(COMPANY_TAX_RATE, 0)}: ${$0(y[2].tax)}
• **Cash flow** = contribution − cash costs − tax = **${$0(y[2].cash)}**

The ${$0(SITE.depreciation)} of depreciation saves ${$0(SITE.depreciation * COMPANY_TAX_RATE)} of tax a year: the tax shield. Left out: the $3,000 Aroha already spent on a site survey (sunk), and the interest on any loan (it's in the ${pc(r, 0)} rate). (Figures assumed; the tax depreciation is spread evenly over 10 years for illustration: IRD sets the actual rates asset by asset.)`,
    },
    breaks: `Deciding what's "incremental" takes judgement: will the second site take some customers from the first? Does it use Aroha's time, which has a value? Taxes change, and loss-making years only save tax if the rest of the business is profitable. Inflation must be treated consistently (the inflation topic). Real forecasts miss things; the classic misses are working capital and the cost of the owners' time.`,
    mistakes: [
      "Subtracting interest from the cash flows and then discounting them as well.",
      "Including money already spent because \"we've come this far\".",
    ],
    drills: ["fin-relevant-cash"],
  },
  {
    slug: "sensitivity",
    title: "Sensitivity, scenarios and break-even",
    icon: "🌪️",
    blurb: "Which forecast matters most? A tornado chart for the second site.",
    claims: [
      { badge: "settled", claim: "Sensitivity analysis changes one input at a time to see how much the NPV moves, showing which forecasts matter most; scenario analysis changes several together; break-even analysis finds the value of an input at which NPV is zero.", sources: ["maCapital", "maDcf"] },
    ],
    interactive: "tornado",
    idea: `An NPV is a single number built on many guesses. Before trusting it, find out **which guesses matter**.

• [[sensitivity-analysis|Sensitivity analysis]]: change one input at a time (sales, margin, costs, the rate) between a low and a high value, and see how far the NPV moves. Drawn as a **tornado chart**, with the biggest swing at the top.
• **Scenario analysis**: change several inputs together into a story (a downturn: lower sales *and* margins). Management Part 8's scenarios are this, for one year.
• **Break-even analysis**: how far can one input fall before the NPV reaches zero? That's the project's margin for error.

The point isn't the numbers themselves. It's to find where to spend effort: on the forecast that swings the answer most, check it harder, test it small first, or find a way to protect against it (a shorter lease, a break clause).`,
    example: {
      cafe: true,
      title: "What could sink the second site?",
      text: `The tool swings each input of the second site between a low and a high case and redraws the NPV (${$0(siteNpv)} in the base case).

**Sales** and the **contribution margin** swing it most: each point of margin is worth about ${$0(Math.abs(npv(r, siteCashFlows({ ratio: SITE.ratio + 0.01 }).flows) - siteNpv))} of NPV. The fit-out cost matters much less. So the effort should go into checking the sales forecast (how many people walk past, what the nearest café takes) rather than haggling over the fit-out.

The break-even: sales can fall to about **${pc(WAIT.breakEvenScale, 0)}** of the forecast before the NPV reaches zero. (Figures assumed.)`,
    },
    tryThis: [
      "Which input swings the NPV most? Which least?",
      "Widen the sales range to ±30%. Does the low case still have a positive NPV?",
    ],
    breaks: `Sensitivity analysis moves one thing at a time, but in real life things move together (a recession cuts sales and margins at once). The low and high cases are themselves guesses: a range that's too narrow gives false comfort. It shows what matters, not how likely each outcome is; simulations that add probabilities exist, but need even more guesses.`,
    mistakes: [
      "Testing every input by the same ±10%, when some are far more uncertain than others.",
      "Stopping at the base-case NPV.",
    ],
    drills: ["fin-npv"],
  },
  {
    slug: "real-options",
    title: "Real options: waiting, expanding, walking away",
    icon: "🚪",
    blurb: "The value of being able to change course, which a standard NPV misses.",
    claims: [
      { badge: "settled", claim: "Real options (to wait, expand, scale down or abandon) give managers flexibility to act on new information; a project's value includes the value of these choices, which a standard NPV calculated from expected cash flows leaves out.", sources: ["bmaRealOptions"] },
      { badge: "mostly", claim: "Real options are widely taught, and more than a quarter of surveyed chief financial officers said they used them, but formal real-option models are complex and most firms use the idea informally.", sources: ["grahamHarveyJacf"] },
    ],
    idea: `A standard NPV assumes you decide **now or never**, and then follow the plan whatever happens. Real managers can change course as they learn. Those choices are [[real-option|real options]]:

• **The option to wait**: delay until you know more (whether the new offices really open).
• **The option to expand**: start small, and grow if it works.
• **The option to abandon**: walk away if it fails, and sell the equipment (a lease with a break clause is worth something for this reason).

Options are valuable because they let you **avoid the bad outcomes and keep the good ones**. The more uncertain the future, the more the flexibility is worth.

The catch: waiting has a cost too. Profits you'd have made in the meantime are lost, and a rival might take the spot. The question is whether what you learn is worth more than what you give up.`,
    example: {
      cafe: true,
      title: "Build now, or wait a year?",
      text: `Suppose the second site's sales depend on whether two office buildings nearby open: a 50% chance of sales **20% above** the forecast, 50% of **20% below**. (Figures assumed.)

• **Build now**: NPV in the good case ${$0(WAIT.good)}, in the bad case ${$0(WAIT.bad)}. Expected NPV: **${$0(WAIT.buildNow)}**.
• **Wait a year**, when the offices' fate is known. Build only if they open. In today's dollars: 50% × ${$0(WAIT.good)} ÷ 1.12 = **${$0(WAIT.wait)}** (and nothing lost in the bad case).

Waiting is worth **${$0(WAIT.wait - WAIT.buildNow)}** more, even though it gives up a year: the option to avoid the bad case is valuable. The standard NPV of building now misses this.`,
    },
    breaks: `Real options are hard to value: the probabilities and outcomes are guesses, and formal option-pricing models (Part 11) assume conditions a café never meets. Waiting can also lose the opportunity altogether. The lasting lesson is qualitative: flexibility has value, so keep options open where it's cheap to do so.`,
    mistakes: [
      "Rejecting a project because its NPV is slightly negative, without valuing the chance to expand later.",
      "Waiting forever: options lose value if the opportunity disappears.",
    ],
    drills: ["fin-real-option"],
  },
  {
    slug: "how-firms-decide",
    title: "How firms really decide",
    icon: "🏢",
    blurb: "What surveys of finance chiefs show: NPV and IRR at the top, payback close behind, and small firms differ.",
    claims: [
      { badge: "mostly", claim: "In a survey of 392 US chief financial officers, about three-quarters always or almost always used NPV and IRR, and a majority also used payback; large firms relied more on NPV, small firms more on payback.", sources: ["grahamHarvey", "grahamHarveyJacf"] },
    ],
    idea: `Textbooks say: use NPV. What do businesses actually do?

The best-known survey asked 392 American chief financial officers how they decide on investments:

• **IRR**: 75.7% always or almost always used it.
• **NPV**: 74.9%.
• **Payback**: 56.7%, despite decades of textbooks pointing out its flaws.
• **Real options**: more than a quarter said they used them.

Two patterns stood out:

• **Size matters.** Large companies relied much more on NPV; small companies leaned on payback.
• **Methods are combined.** Most firms used several measures together, not one.

Why would a small firm prefer payback? It's easy, it needs no discount rate, and for an owner whose savings and house are on the line, getting the money back quickly is itself a goal. The risk is rejecting projects that pay back slowly but are worth a lot.

A sensible small-business approach: work out the **NPV** at a rate that reflects the risk, check the **payback** for how long your money is exposed, and test the **sensitivity** of both.`,
    example: {
      cafe: true,
      title: "Kōwhai's checklist for the second site",
      text: `Ben and Aroha's decision, using everything in this Part:

• **NPV** at ${pc(r, 0)}: **${$0(siteNpv)}**. Worth more than it costs.
• **IRR**: ${pc(siteIrr)}, well above ${pc(r, 0)}.
• **Payback**: ${sitePb.toFixed(1)} years. Their savings are at risk for over four years.
• **Sensitivity**: it depends most on sales; the NPV stays positive down to about ${pc(WAIT.breakEvenScale, 0)} of the forecast.
• **Real options**: if the offices' opening is uncertain, waiting a year may be worth more.

The numbers say "yes, probably". How to pay for it is Part 6.`,
    },
    breaks: `Surveys report what managers say they do, which may be tidier than what they really do. The best-known one is of large US companies in 1999; small and New Zealand businesses may differ, and practice has changed with spreadsheets. "Most firms use payback" doesn't make payback a good method on its own.`,
    mistakes: [
      "Concluding that NPV is only for big companies: the arithmetic is the same for a café.",
      "Trusting one measure without checking the others.",
    ],
    drills: ["fin-method"],
  },
];
