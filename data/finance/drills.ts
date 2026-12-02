/**
 * The Business finance course's drills: questions made fresh from a seed and marked straight away, with the working.
 * Same format as the other courses' (data/study/core.ts). Keys start "fin-" so they never clash.
 */
import { $, $$, int, mc, num, pick, r2, type Drill, type Rng } from "@/data/study/core";
import { ALL_TOPICS, topicHref } from "./course";
import { annuityPayment, annuityPV, effectiveRate, fv, irr, npv, payback, perpetuityPV, pv, realRate } from "@/lib/finance/tvm";

export const FIN_DRILL_GROUPS = {
  calculate: { title: "Work it out", blurb: "Type the answer. The working is shown afterwards." },
  classify: { title: "Sort it", blurb: "Quick questions: which method, which cash flows count, which decision." },
};

const learn = (part: string, slug: string) => {
  const t = ALL_TOPICS.find((x) => x.part.slug === part && x.topic.slug === slug)!;
  return { href: topicHref(t.part, t.topic), label: t.topic.title };
};
const fromBank = (rng: Rng, bank: readonly (readonly [string, string, string])[], options: readonly string[], ask: (s: string) => string) => {
  const [s, right, why] = pick(rng, bank);
  return mc(rng, right, options.filter((o) => o !== right), ask(s), `**${right}.** ${why}`);
};
const p = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
const whole = (n: number) => Math.round(n);

/* ───────────── Part 1 ───────────── */

const fvDrill: Drill = {
  key: "fin-future-value", title: "Future value", icon: "📈", part: 1, group: "calculate", learn: learn("time-value", "compound-interest"),
  blurb: "What an amount grows to with compound interest.",
  make: (rng) => {
    const amount = int(rng, 2, 50) * 1000, rate = int(rng, 20, 90) / 1000, years = int(rng, 2, 15);
    const ans = whole(fv(amount, rate, years));
    return num(`**${$$(amount)}** is invested at **${p(rate)}** a year, compounded yearly, for **${years} years**. What does it grow to? (To the nearest dollar.)`, ans,
      `[[future-value|Future value]] = ${$$(amount)} × (1 + ${rate.toFixed(3)})^${years} = ${$$(amount)} × ${Math.pow(1 + rate, years).toFixed(4)} = **${$$(ans)}**. Simple interest would give only ${$$(whole(amount * (1 + rate * years)))}; the rest is interest on interest.`, { tolerance: 2, hint: "Nearest dollar" });
  },
};

const pvDrill: Drill = {
  key: "fin-present-value", title: "Present value", icon: "🔁", part: 1, group: "calculate", learn: learn("time-value", "present-value"),
  blurb: "What a later payment is worth today.",
  make: (rng) => {
    const amount = int(rng, 2, 60) * 1000, rate = int(rng, 4, 15) / 100, years = int(rng, 1, 12);
    const ans = whole(pv(amount, rate, years));
    return num(`A customer will pay **${$$(amount)}** in **${years} year${years === 1 ? "" : "s"}**. At a [[discount-rate|discount rate]] of **${p(rate, 0)}**, what's that worth today? (To the nearest dollar.)`, ans,
      `[[present-value|Present value]] = ${$$(amount)} ÷ (1 + ${rate.toFixed(2)})^${years} = ${$$(amount)} ÷ ${Math.pow(1 + rate, years).toFixed(4)} = **${$$(ans)}**.`, { tolerance: 2, hint: "Nearest dollar" });
  },
};

const annuityDrill: Drill = {
  key: "fin-annuity", title: "Annuities and perpetuities", icon: "🔂", part: 1, group: "calculate", learn: learn("time-value", "annuities"),
  blurb: "The value today of a row of equal payments, or payments forever.",
  make: (rng) => {
    const pay = int(rng, 1, 60) * 500, rate = int(rng, 4, 14) / 100;
    if (rng() < 0.3) {
      const ans = whole(perpetuityPV(pay, rate));
      return num(`An investment pays **${$$(pay)}** a year **forever**, starting next year. At **${p(rate, 0)}**, what's it worth today? (To the nearest dollar.)`, ans,
        `A [[perpetuity|perpetuity]] is worth payment ÷ rate = ${$$(pay)} ÷ ${rate.toFixed(2)} = **${$$(ans)}**.`, { tolerance: 2, hint: "Nearest dollar" });
    }
    const n = int(rng, 3, 20);
    const ans = whole(annuityPV(pay, rate, n));
    return num(`A lease pays **${$$(pay)}** at the end of each year for **${n} years**. At **${p(rate, 0)}**, what are the payments worth today? (To the nearest dollar.)`, ans,
      `[[annuity|Annuity]] value = ${$$(pay)} × (1 − ${(1 + rate).toFixed(2)}^−${n}) ÷ ${rate.toFixed(2)} = ${$$(pay)} × ${annuityPV(1, rate, n).toFixed(4)} = **${$$(ans)}**, against ${$$(pay * n)} if you simply added them up.`, { tolerance: 2, hint: "Nearest dollar" });
  },
};

const loanPayDrill: Drill = {
  key: "fin-loan-payment", title: "Loan payment", icon: "🏦", part: 1, group: "calculate", learn: learn("time-value", "loans"),
  blurb: "The equal monthly payment that repays a loan.",
  make: (rng) => {
    const amount = int(rng, 5, 80) * 1000, rate = int(rng, 50, 140) / 1000, years = int(rng, 2, 7);
    const n = years * 12, mr = rate / 12;
    const ans = r2(annuityPayment(amount, mr, n));
    return num(`A business borrows **${$$(amount)}** at **${p(rate)}** a year, charged monthly, repaid in equal monthly payments over **${years} years**. What's the monthly payment?`, ans,
      `Monthly rate r = ${p(rate)} ÷ 12 = ${(mr * 100).toFixed(4)}%; n = ${n} months. Payment = ${$$(amount)} × r ÷ (1 − (1 + r)^−${n}) = **${$(ans)}**. Over the loan that's ${$(r2(ans * n))}, of which ${$(r2(ans * n - amount))} is interest.`, { tolerance: 0.05 });
  },
};

const loanSplitDrill: Drill = {
  key: "fin-loan-interest", title: "Interest or principal?", icon: "✂️", part: 1, group: "calculate", learn: learn("time-value", "loans"),
  blurb: "Split a loan payment into interest and the part that repays the loan.",
  make: (rng) => {
    const balance = int(rng, 10, 90) * 1000, rate = int(rng, 60, 120) / 1000, pay = int(rng, 8, 30) * 100;
    const interest = r2((balance * rate) / 12);
    const askPrincipal = rng() < 0.5;
    const ans = askPrincipal ? r2(pay - interest) : interest;
    return num(`A loan has **${$$(balance)}** owing at the start of the month. The rate is **${p(rate)}** a year, charged monthly, and the payment is **${$$(pay)}**. How much of this payment is **${askPrincipal ? "principal (repaying the loan)" : "interest"}**?`, ans,
      `Interest = ${$$(balance)} × ${p(rate)} ÷ 12 = ${$(interest)}. Principal = ${$$(pay)} − ${$(interest)} = ${$(r2(pay - interest))}. So the answer is **${$(ans)}**. Only the interest is an expense; the principal reduces the loan.`);
  },
};

const effectiveDrill: Drill = {
  key: "fin-effective-rate", title: "Effective rate", icon: "🔍", part: 1, group: "calculate", learn: learn("time-value", "effective-rates"),
  blurb: "The true yearly rate when interest is charged more often than yearly.",
  make: (rng) => {
    const stated = int(rng, 30, 240) / 1000;
    const [m, how] = pick(rng, [[12, "monthly"], [4, "quarterly"], [2, "every six months"], [365, "daily"]] as const);
    const ans = r2(effectiveRate(stated, m) * 100);
    return num(`A loan is quoted at **${p(stated)}** a year, with interest charged **${how}**. What's the [[effective-annual-rate|effective annual rate]]? (A %, to two decimal places.)`, ans,
      `Effective = (1 + ${stated.toFixed(3)} ÷ ${m})^${m} − 1 = **${ans.toFixed(2)}%**, against ${p(stated)} stated. The more often interest is added, the bigger the gap.`, { unit: "%", tolerance: 0.02, hint: "A %, two decimal places" });
  },
};

const realDrill: Drill = {
  key: "fin-real-rate", title: "Real rate", icon: "🎈", part: 1, group: "calculate", learn: learn("time-value", "inflation"),
  blurb: "What money grows by once inflation is taken out.",
  make: (rng) => {
    const nominal = int(rng, 20, 120) / 1000, inflation = int(rng, 5, 60) / 1000;
    const ans = r2(realRate(nominal, inflation) * 100);
    return num(`A deposit pays **${p(nominal)}** a year and inflation is **${p(inflation)}**. What's the [[economics:real-interest-rate|real interest rate]]? (A %, to two decimal places; use the exact formula.)`, ans,
      `Real rate = (1 + ${nominal.toFixed(3)}) ÷ (1 + ${inflation.toFixed(3)}) − 1 = **${ans.toFixed(2)}%**. The quick version, ${p(nominal)} − ${p(inflation)} = ${((nominal - inflation) * 100).toFixed(2)}%, is close but slightly high.`, { unit: "%", tolerance: 0.02, hint: "A %, two decimal places" });
  },
};

/* ───────────── Part 2 ───────────── */

const flowsText = (flows: number[]) => flows.map((c, t) => `• Year ${t}: ${c < 0 ? `−${$$(-c)}` : $$(c)}`).join("\n");

const paybackDrill: Drill = {
  key: "fin-payback", title: "Payback period", icon: "⏱️", part: 2, group: "calculate", learn: learn("investment", "payback"),
  blurb: "How long until a project's cash repays its cost.",
  make: (rng) => {
    const cost = int(rng, 10, 100) * 1000;
    const flows = [-cost, ...Array.from({ length: 6 }, () => int(rng, 4, 40) * 1000)];
    const raw = payback(flows);
    if (!Number.isFinite(raw)) flows[6] = cost;
    const pb = payback(flows), yr = Math.max(1, Math.ceil(pb - 1e-9));
    const ans = Math.round(pb * 10) / 10;
    let cum = -cost;
    const running = flows.slice(1).map((c, i) => { cum += c; return `${i + 1}: ${cum < 0 ? `−${$$(-cum)}` : $$(cum)}`; }).join("; ");
    return num(`A project's cash flows:\n\n${flowsText(flows)}\n\nWhat's its [[payback-period|payback period]] in years, assuming each year's cash arrives evenly? (To one decimal place.)`, ans,
      `Running total after each year: ${running}. It reaches zero during year ${yr}, so payback = ${yr - 1} full years + what's still owed ÷ year ${yr}'s cash ≈ **${ans.toFixed(1)} years**.`, { unit: "", tolerance: 0.1, hint: "Years, one decimal place" });
  },
};

const npvDrill: Drill = {
  key: "fin-npv", title: "Net present value", icon: "✅", part: 2, group: "calculate", learn: learn("investment", "npv"),
  blurb: "Discount each cash flow and add them up.",
  make: (rng) => {
    const cost = int(rng, 10, 80) * 1000, rate = int(rng, 6, 15) / 100, n = int(rng, 2, 4);
    const flows = [-cost, ...Array.from({ length: n }, () => int(rng, Math.round(cost / 1000 / n * 0.6), Math.round(cost / 1000 / n * 1.6)) * 1000)];
    const ans = whole(npv(rate, flows));
    const parts = flows.slice(1).map((c, i) => `${$$(c)} ÷ ${(1 + rate).toFixed(2)}^${i + 1} = ${$$(whole(c / Math.pow(1 + rate, i + 1)))}`).join("; ");
    return num(`A project's cash flows:\n\n${flowsText(flows)}\n\nAt a required return of **${p(rate, 0)}**, what's its [[net-present-value|NPV]]? (To the nearest dollar; it may be negative.)`, ans,
      `${parts}. NPV = −${$$(cost)} + those = **${ans < 0 ? $(ans) : $$(ans)}**. ${ans >= 0 ? "Positive: it earns more than the required return." : "Negative: it earns less than the required return, so reject it."}`, { tolerance: 3, hint: "Nearest dollar; may be negative" });
  },
};

const irrRule: Drill = {
  key: "fin-irr-rule", title: "Accept or reject?", icon: "🎯", part: 2, group: "classify", length: 6, learn: learn("investment", "irr"),
  blurb: "Use IRR and NPV to decide, and spot when IRR misleads.",
  make: (rng) => {
    const kind = int(rng, 0, 2);
    if (kind === 0) {
      const cost = int(rng, 10, 60) * 1000, n = int(rng, 3, 6);
      const flow = Math.round((cost / n) * (int(rng, 110, 160) / 100) / 100) * 100;
      const flows = [-cost, ...Array(n).fill(flow)];
      const i = irr(flows), req = int(rng, 6, 25) / 100;
      const right = i > req ? "Accept" : "Reject";
      return mc(rng, right, ["Accept", "Reject", "Can't tell without the NPV"], `A project costs **${$$(cost)}** and brings **${$$(flow)}** a year for **${n} years**. Its [[internal-rate-of-return|IRR]] is **${p(i)}** and the required return is **${p(req, 0)}**. Accept or reject?`,
        `**${right}.** For a normal project (cost first, cash later), IRR ${i > req ? "above" : "below"} the required return means a ${i > req ? "positive" : "negative"} NPV: at ${p(req, 0)} it's ${$$(whole(npv(req, flows)))}.`);
    }
    if (kind === 1) {
      return mc(rng, "The bigger project, with the higher NPV", ["The bigger project, with the higher NPV", "The small project, with the higher IRR", "Either: they're equally good"],
        "Only one of two projects can be done. A small one has an IRR of 60% and an NPV of $15,000; a big one has an IRR of 22% and an NPV of $70,000. Both are above the 12% required return. Which should be chosen?",
        "**The bigger project, with the higher NPV.** NPV is the extra wealth in dollars; IRR is a percentage that ignores size. When projects are mutually exclusive, choose the higher NPV.");
    }
    return mc(rng, "It can have two IRRs, so use the NPV", ["It can have two IRRs, so use the NPV", "Its IRR is always negative", "IRR and NPV always agree"],
      "A pop-up stall costs $16,000 to set up, brings in $100,000 over a year, then costs $100,000 to restore the site. What's the problem with using its IRR?",
      "**It can have two IRRs, so use the NPV.** The cash flows change sign twice (−, +, −), so NPV is zero at two rates (25% and 400% here). Neither is \"the\" return.");
  },
};

const CHOOSE = [
  ["Two machines for the same bench: one lasts 5 years, the other 8", "Compare equivalent annual costs", "Their lives differ, so convert each to a cost per year of use."],
  ["Two projects, only one can be done: different sizes, both above the required return", "Choose the higher NPV", "NPV is the value added in dollars; IRR ignores size."],
  ["Eight good projects, but only $200,000 to spend this year", "Rank by profitability index", "With limited money, choose the most value per dollar invested."],
  ["One project, cost first then cash: is it worth doing?", "Choose the higher NPV", "A single project with a positive NPV is worth doing (here, against doing nothing, whose NPV is zero)."],
  ["A cheap van that lasts 4 years or a dearer one that lasts 7", "Compare equivalent annual costs", "Different lives: compare the cost per year."],
] as const;

const chooseDrill: Drill = {
  key: "fin-choose-project", title: "Which way to choose?", icon: "⚖️", part: 2, group: "classify", length: 5, learn: learn("investment", "choosing-projects"),
  blurb: "Different sizes, different lives, limited money: which comparison fits?",
  make: (rng) => fromBank(rng, CHOOSE, ["Choose the higher NPV", "Compare equivalent annual costs", "Rank by profitability index", "Choose the higher IRR"], (s) => `**${s}.** How should the choice be made?`),
};

const RELEVANT = [
  ["$3,000 already spent on a site survey", "Leave it out", "A sunk cost: it's spent whatever is decided."],
  ["$6,000 of stock and a cash float, tied up while the site trades", "Include it", "Working capital: cash out at the start, back at the end."],
  ["Interest on the loan that pays for the fit-out", "Leave it out", "The cost of money is in the discount rate; subtracting interest too would count it twice."],
  ["Tax on the extra profit", "Include it", "Cash flows are counted after tax."],
  ["Depreciation of the fit-out, as a cost", "Leave it out", "Depreciation isn't cash. Count only the tax it saves."],
  ["The tax saved because depreciation is deductible", "Include it", "The depreciation tax shield is real cash."],
  ["Rent the café could earn by subletting the room the project would use", "Include it", "An opportunity cost: giving it up is a real cost of the project."],
  ["A share of head office costs that won't change whether or not the project goes ahead", "Leave it out", "Not incremental: it's paid either way."],
] as const;

const relevantDrill: Drill = {
  key: "fin-relevant-cash", title: "Does it count?", icon: "🧾", part: 2, group: "classify", length: 6, learn: learn("investment", "which-cash-flows"),
  blurb: "Include it in the NPV, or leave it out?",
  make: (rng) => fromBank(rng, RELEVANT, ["Include it", "Leave it out"], (s) => `Kōwhai is working out the NPV of a second site. Should this go in the [[relevant-cash-flow|cash flows]]? **${s}**`),
};

const OPTIONS = [
  ["Sign a lease with a break clause after 2 years", "Option to abandon", "It lets Kōwhai walk away if the site fails."],
  ["Wait a year to see whether the new offices open before committing", "Option to wait", "Delay until the uncertainty is resolved."],
  ["Start catering with one van, adding a second if orders grow", "Option to expand", "Start small, and grow if it works."],
  ["Buy a machine that can be sold second-hand for a good price", "Option to abandon", "A good resale value makes it cheaper to walk away."],
  ["Take a lease on the shop next door with first right to the floor above", "Option to expand", "The right to grow later, if it's worth it."],
] as const;

const optionDrill: Drill = {
  key: "fin-real-option", title: "Which real option?", icon: "🚪", part: 2, group: "classify", length: 5, learn: learn("investment", "real-options"),
  blurb: "Name the flexibility a choice gives.",
  make: (rng) => fromBank(rng, OPTIONS, ["Option to wait", "Option to expand", "Option to abandon"], (s) => `Which [[real-option|real option]] does this give? **${s}**`),
};

const METHODS = [
  ["How many years until the cash repays the cost", "Payback period", "It ignores timing and everything after the cut-off."],
  ["Each cash flow discounted to today and added up, less the cost", "Net present value", "The value added, in today's dollars."],
  ["The discount rate at which NPV is zero", "Internal rate of return", "The return the project itself earns."],
  ["Present value of the cash in ÷ the cost today", "Profitability index", "Value per dollar invested: for ranking when money is limited."],
  ["Years until discounted cash repays the cost", "Discounted payback", "Payback with each year's cash discounted first."],
] as const;

const methodDrill: Drill = {
  key: "fin-method", title: "Name the method", icon: "🏢", part: 2, group: "classify", length: 5, learn: learn("investment", "how-firms-decide"),
  blurb: "Which investment measure is being described?",
  make: (rng) => fromBank(rng, METHODS, METHODS.map((m) => m[1]), (s) => `Which method is this? **${s}**`),
};

/* ───────────── Part 3 ───────────── */

const returnsList = (xs: number[]) => xs.map((x) => `${x}%`).join(", ");

const avgDrill: Drill = {
  key: "fin-average-return", title: "Average return", icon: "📏", part: 3, group: "calculate", learn: learn("risk-return", "measuring-risk"),
  blurb: "Add up the years' returns and divide.",
  make: (rng) => {
    const n = int(rng, 4, 6);
    const xs = Array.from({ length: n }, () => int(rng, -30, 40));
    const ans = r2(xs.reduce((a, x) => a + x, 0) / n);
    return num(`An investment returned ${returnsList(xs)} over ${n} years. What's its [[average-return|average return]]? (A %, to two decimal places.)`, ans,
      `Add them: ${xs.join(" + ").replace(/\+ -/g, "− ")} = ${xs.reduce((a, x) => a + x, 0)}. Divide by ${n}: **${ans.toFixed(2)}%** a year.`, { unit: "%", tolerance: 0.02, hint: "A %, two decimal places" });
  },
};

const sdDrill: Drill = {
  key: "fin-std-dev", title: "Standard deviation", icon: "📊", part: 3, group: "calculate", learn: learn("risk-return", "measuring-risk"),
  blurb: "How widely the returns spread around their average.",
  make: (rng) => {
    const mean = int(rng, 2, 12), d = int(rng, 3, 20), e = int(rng, 1, d);
    const xs = shuffleNums(rng, [mean + d, mean - d, mean + e, mean - e]);
    const gaps = xs.map((x) => x - mean);
    const ss = gaps.reduce((a, g) => a + g * g, 0);
    const ans = r2(Math.sqrt(ss / 3));
    return num(`Four years' returns: ${returnsList(xs)}. Their average is ${mean}%. What's the [[standard-deviation|standard deviation]]? (Treat them as a sample: divide by n − 1. A %, two decimal places.)`, ans,
      `Gaps from the average: ${gaps.join(", ")}. Squared: ${gaps.map((g) => g * g).join(", ")}, adding to ${ss}. Divide by 4 − 1 = 3: ${(ss / 3).toFixed(2)}. Square root: **${ans.toFixed(2)}%**.`, { unit: "%", tolerance: 0.02, hint: "A %, two decimal places" });
  },
};
function shuffleNums(rng: Rng, xs: number[]) {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const RISKS = [
  ["A fire closes one café for a month", "Specific risk", "It hits one business; across many investments it averages out."],
  ["A recession cuts spending in every shop and café", "Market risk", "It hits nearly everything at once, so spreading can't remove it."],
  ["The Reserve Bank raises interest rates sharply", "Market risk", "Higher rates weigh on almost every business and share price."],
  ["A company's chief executive resigns suddenly", "Specific risk", "One company's problem."],
  ["A supplier to one firm goes bust", "Specific risk", "It affects that firm, not the market."],
  ["A pandemic shuts borders and businesses everywhere", "Market risk", "A shock to the whole economy."],
  ["A product recall at one food maker", "Specific risk", "One company's bad news."],
] as const;

const diversifyDrill: Drill = {
  key: "fin-diversify", title: "Can you diversify it away?", icon: "🧺", part: 3, group: "classify", length: 6, learn: learn("risk-return", "diversification"),
  blurb: "Specific risk or market risk?",
  make: (rng) => fromBank(rng, RISKS, ["Specific risk", "Market risk"], (s) => `**${s}.** Is this [[specific-risk|specific risk]] (diversifiable) or [[market-risk|market risk]] (not)?`),
};

const requiredDrill: Drill = {
  key: "fin-required-return", title: "Required return", icon: "🎯", part: 3, group: "calculate", learn: learn("risk-return", "owners-return"),
  blurb: "Build up the return owners should want: a safe rate plus premiums for risk.",
  make: (rng) => {
    const safe = int(rng, 20, 60) / 10, prem = int(rng, 40, 80) / 10, small = int(rng, 0, 6);
    const ans = r2(safe + prem + small);
    return num(`A safe term deposit pays **${safe}%**. Shares have earned a [[risk-premium|risk premium]] of about **${prem}%** over cash. For a single small business that's hard to sell, the owners add **${small}%** more. What return should they require? (A %.)`, ans,
      `Required return = safe rate + share premium + small-business premium = ${safe} + ${prem} + ${small} = **${ans.toFixed(2)}%**.`, { unit: "%", tolerance: 0.02, hint: "A %" });
  },
};

/* ───────────── Part 4 ───────────── */

const FIVE_CS = [
  ["The owners have put $100,000 of their own money into the company", "Capital", "The owners' own stake, which absorbs the first losses."],
  ["The forecast shows cash flow of three times the loan payments", "Capacity", "The ability to repay from cash flow."],
  ["The bank takes a general security agreement over the company's assets", "Collateral", "What the bank can sell if the loan isn't repaid."],
  ["The manager has ten years' experience and a clean credit record", "Character", "Reliability and track record."],
  ["Hospitality is in a downturn and the money is to cover losses", "Conditions", "The economy, the industry and the loan's purpose."],
  ["Two years of accounts show steady profits well above the interest", "Capacity", "The cash to make the payments."],
  ["A mortgage over the owners' house backs the loan", "Collateral", "Security the bank can sell."],
  ["The owners have always paid suppliers and the tax department on time", "Character", "A record of keeping promises."],
] as const;

const fiveCsDrill: Drill = {
  key: "fin-five-cs", title: "Which C?", icon: "🏦", part: 4, group: "classify", length: 6, learn: learn("borrowing", "how-banks-lend"),
  blurb: "Name the factor in the five Cs of credit.",
  make: (rng) => fromBank(rng, FIVE_CS, ["Character", "Capacity", "Capital", "Collateral", "Conditions"], (s) => `A bank is deciding whether to lend. Which of the [[five-cs|five Cs]] is this? **${s}.**`),
};

const SECURITY = [
  ["Security over all of a company's equipment, stock and money customers owe", "General security agreement", "A GSA covers all the company's personal property."],
  ["Ben promises in writing to repay the company's loan himself if it can't", "Personal guarantee", "A person's promise, which puts their own assets at risk."],
  ["The bank can sell the owners' house if the loan isn't repaid", "Mortgage", "Security over land and buildings."],
  ["The finance company can take back the coffee roaster it paid for", "Security over one asset", "Equipment finance is secured on the equipment itself."],
  ["Security over everything the company owns now and later, registered on the PPSR", "General security agreement", "The usual security for a business loan."],
] as const;

const securityDrill: Drill = {
  key: "fin-security", title: "What kind of security?", icon: "🔐", part: 4, group: "classify", length: 5, learn: learn("borrowing", "security"),
  blurb: "GSA, guarantee, mortgage or one asset?",
  make: (rng) => fromBank(rng, SECURITY, ["General security agreement", "Personal guarantee", "Mortgage", "Security over one asset"], (s) => `What kind of security is this? **${s}.**`),
};

const borrowCostDrill: Drill = {
  key: "fin-borrowing-cost", title: "What does it really cost?", icon: "🧾", part: 4, group: "calculate", learn: learn("borrowing", "kinds-of-borrowing"),
  blurb: "Turn a monthly fee into a yearly cost.",
  make: (rng) => {
    const f = int(rng, 8, 30) / 10;
    const [what, how] = pick(rng, [["Invoice finance", "charges"], ["A trade supplier's late-payment fee", "is"], ["A store card", "charges"]] as const);
    const ans = r2((Math.pow(1 + f / 100, 12) - 1) * 100);
    return num(`${what} ${how} **${f}% a month**, compounding. What's the [[effective-annual-rate|effective annual rate]]? (A %, to two decimal places.)`, ans,
      `(1 + ${(f / 100).toFixed(3)})^12 − 1 = **${ans.toFixed(2)}%** a year, against ${(f * 12).toFixed(1)}% if you just multiplied by 12.`, { unit: "%", tolerance: 0.05, hint: "A %, two decimal places" });
  },
};

const FIXFLOAT = [
  ["A new business with thin margins and every dollar budgeted", "Fixed", "Certain payments matter more than a slightly lower average cost."],
  ["A business that expects to sell up and repay the loan within a year", "Floating", "A fixed loan would likely mean a break fee."],
  ["A profitable business with plenty of spare cash, happy to ride out rate changes", "Floating", "It can absorb higher payments, for a lower average cost."],
  ["A business that wants some certainty but also to repay early from good years", "Split it", "Fix part for certainty; float part to repay early without fees."],
  ["A big loan for a second site, where a 2-point rise would break the interest cover covenant", "Fixed", "A rate rise it couldn't survive is the risk to avoid."],
] as const;

const fixFloatDrill: Drill = {
  key: "fin-fixed-floating", title: "Fixed or floating?", icon: "📌", part: 4, group: "classify", length: 5, learn: learn("borrowing", "fixed-or-floating"),
  blurb: "Which suits the borrower?",
  make: (rng) => fromBank(rng, FIXFLOAT, ["Fixed", "Floating", "Split it"], (s) => `Which suits this borrower best: a [[fixed-rate|fixed]] or [[floating-rate|floating]] rate, or splitting the loan? **${s}.**`),
};

const coverDrill: Drill = {
  key: "fin-interest-cover", title: "Interest cover", icon: "📐", part: 4, group: "calculate", learn: learn("borrowing", "covenants"),
  blurb: "How many times over can the business pay its interest?",
  make: (rng) => {
    const interest = int(rng, 20, 200) * 100, pbt = int(rng, 10, 400) * 250;
    const ebit = pbt + interest;
    const ans = Math.round((ebit / interest) * 10) / 10;
    return num(`A business made **${$$(pbt)}** of profit before tax, after paying **${$$(interest)}** of interest. What's its [[interest-cover|interest cover]]? (Times, to one decimal place.)`, ans,
      `Profit before interest and tax = ${$$(pbt)} + ${$$(interest)} = ${$$(ebit)}. Interest cover = ${$$(ebit)} ÷ ${$$(interest)} = **${ans.toFixed(1)}×**. ${ans >= 3 ? "Above a typical 3× covenant." : "Below a typical 3× covenant."}`, { unit: "", tolerance: 0.1, hint: "Times, one decimal place" });
  },
};

const gearingDrill: Drill = {
  key: "fin-gearing", title: "Debt-to-equity", icon: "⚖️", part: 4, group: "calculate", learn: learn("borrowing", "covenants"),
  blurb: "Borrowing for each dollar of the owners' money.",
  make: (rng) => {
    const debt = int(rng, 10, 300) * 1000, equity = int(rng, 50, 300) * 1000;
    const ans = r2(debt / equity);
    return num(`A company owes the bank **${$$(debt)}** and its owners' equity is **${$$(equity)}**. What's its [[debt-to-equity|debt-to-equity ratio]]? (Two decimal places.)`, ans,
      `${$$(debt)} ÷ ${$$(equity)} = **${ans.toFixed(2)}**: ${ans <= 1 ? "less" : "more"} borrowing than owners' money.`, { unit: "", tolerance: 0.01, hint: "Two decimal places" });
  },
};

const afterTaxDrill: Drill = {
  key: "fin-after-tax-rate", title: "After-tax cost of debt", icon: "🧮", part: 4, group: "calculate", learn: learn("borrowing", "after-tax-cost"),
  blurb: "Interest is deductible: what does it really cost?",
  make: (rng) => {
    const rate = int(rng, 50, 220) / 10;
    const ans = r2(rate * 0.72);
    return num(`A company borrows at **${rate}%** and pays tax at 28%. What's the [[after-tax-cost-of-debt|after-tax cost]] of the loan? (A %, two decimal places.)`, ans,
      `${rate}% × (1 − 0.28) = ${rate}% × 0.72 = **${ans.toFixed(2)}%**. Each $1 of interest saves 28c of tax.`, { unit: "%", tolerance: 0.02, hint: "A %, two decimal places" });
  },
};

/* ───────────── Part 5 ───────────── */

const profitCashDrill: Drill = {
  key: "fin-profit-to-cash", title: "From profit to cash", icon: "💧", part: 5, group: "calculate", learn: learn("cash", "profit-isnt-cash"),
  blurb: "Add back non-cash costs, adjust for timing, take off what isn't an expense.",
  make: (rng) => {
    const profit = int(rng, 20, 90) * 1000, dep = int(rng, 4, 20) * 500, debtors = int(rng, 1, 12) * 500, repaid = int(rng, 2, 15) * 1000;
    const ans = profit + dep - debtors - repaid;
    return num(`A company made **${$$(profit)}** of profit. Depreciation was **${$$(dep)}**, money owed by customers rose by **${$$(debtors)}**, and it repaid **${$$(repaid)}** of a loan. Nothing else changed. By how much did its bank balance change?`, ans,
      `Start with profit, ${$$(profit)}. Add depreciation, which wasn't cash: +${$$(dep)}. Customers owe ${$$(debtors)} more, so that much of the sales hasn't arrived yet: −${$$(debtors)}. The loan repayment is cash out but not an expense: −${$$(repaid)}. Change in cash: **${$$(ans)}**.`, { hint: "Whole dollars" });
  },
};

const cycleDrill: Drill = {
  key: "fin-cash-cycle", title: "Cash conversion cycle", icon: "🔄", part: 5, group: "calculate", learn: learn("cash", "cash-cycle"),
  blurb: "Stock days + debtor days − creditor days.",
  make: (rng) => {
    const cogs = int(rng, 10, 60) * 10_000, sales = Math.round(cogs * (1.5 + int(rng, 0, 10) / 10) / 1000) * 1000, purchases = cogs;
    const stock = int(rng, 4, 40) * 1000, debtors = int(rng, 0, 50) * 1000, creditors = int(rng, 4, 40) * 1000;
    const sd = (stock / cogs) * 365, dd = (debtors / sales) * 365, cd = (creditors / purchases) * 365;
    const ans = Math.round((sd + dd - cd) * 10) / 10;
    return num(`A business has **${$$(stock)}** of stock, customers owe it **${$$(debtors)}** and it owes suppliers **${$$(creditors)}**. Sales are **${$$(sales)}** a year, cost of sales and purchases both **${$$(cogs)}**. What's its [[cash-conversion-cycle|cash conversion cycle]]? (Days, one decimal place.)`, ans,
      `[[stock-days|Stock days]] = ${$$(stock)} ÷ ${$$(cogs)} × 365 = ${sd.toFixed(1)}. [[debtor-days|Debtor days]] = ${$$(debtors)} ÷ ${$$(sales)} × 365 = ${dd.toFixed(1)}. [[creditor-days|Creditor days]] = ${$$(creditors)} ÷ ${$$(purchases)} × 365 = ${cd.toFixed(1)}. Cycle = ${sd.toFixed(1)} + ${dd.toFixed(1)} − ${cd.toFixed(1)} = **${ans.toFixed(1)} days**${ans < 0 ? ": suppliers are funding the business" : ""}.`, { unit: "", tolerance: 0.3, hint: "Days, one decimal place" });
  },
};

const discountDrill: Drill = {
  key: "fin-discount-rate", title: "Cost of skipping a discount", icon: "🤝", part: 5, group: "calculate", learn: learn("cash", "trade-credit"),
  blurb: "An early-payment discount as a yearly rate.",
  make: (rng) => {
    const d = pick(rng, [1, 1.5, 2, 2.5, 3]), early = pick(rng, [7, 10, 14]), net = pick(rng, [30, 45, 60]);
    const per = d / (100 - d), periods = 365 / (net - early);
    const ans = Math.round(per * periods * 1000) / 10;
    return num(`A supplier offers **${d}/${early}, net ${net}**: ${d}% off if you pay within ${early} days, otherwise the full price by day ${net}. What yearly rate does skipping the discount cost? (Simple rate, %, one decimal place.)`, ans,
      `Skipping the discount means paying ${d}% more on ${100 - d}% for ${net - early} extra days: ${d} ÷ ${100 - d} = ${(per * 100).toFixed(3)}% per ${net - early} days. There are 365 ÷ ${net - early} = ${periods.toFixed(2)} of those in a year: ${(per * 100).toFixed(3)}% × ${periods.toFixed(2)} = **${ans.toFixed(1)}%** a year. Take the discount unless money costs more than that.`, { unit: "%", tolerance: 0.3, hint: "%, one decimal place" });
  },
};

const gapDrill: Drill = {
  key: "fin-cash-gap", title: "Monthly break-even and runway", icon: "📈", part: 5, group: "calculate", learn: learn("cash", "growth-eats-cash"),
  blurb: "Below break-even, every month uses cash.",
  make: (rng) => {
    const fixed = int(rng, 6, 20) * 1000, ratio = int(rng, 4, 8) / 10, sales = int(rng, 5, 20) * 1000;
    const be = r2(fixed / ratio);
    const loss = fixed - sales * ratio;
    if (rng() < 0.5 || loss <= 0) {
      return num(`A new site has **${$$(fixed)}** of fixed cash costs a month and a **${p(ratio, 0)}** contribution margin. What monthly sales does it need to break even on cash?`, be,
        `Each $1 of sales leaves ${ratio.toFixed(1)} after variable costs. Break-even sales = ${$$(fixed)} ÷ ${ratio.toFixed(1)} = **${$$(be)}** a month.`, { tolerance: 1, hint: "To the dollar" });
    }
    const cash = Math.round(loss * int(rng, 3, 10) / 1000) * 1000 + 1000;
    const ans = Math.round((cash / loss) * 10) / 10;
    return num(`A new site sells **${$$(sales)}** a month with a **${p(ratio, 0)}** contribution margin and **${$$(fixed)}** of fixed cash costs. It has **${$$(cash)}** of cash. If nothing changes, how many months will the cash last? (One decimal place.)`, ans,
      `Monthly loss = ${$$(fixed)} − ${$$(sales)} × ${ratio.toFixed(1)} = ${$$(loss)}. [[cash-runway|Runway]] = ${$$(cash)} ÷ ${$$(loss)} = **${ans.toFixed(1)} months**. Break-even is ${$$(be)} of sales a month.`, { unit: "", tolerance: 0.1, hint: "Months, one decimal place" });
  },
};

const gstDrill: Drill = {
  key: "fin-gst-share", title: "The GST in the till", icon: "🗓️", part: 5, group: "calculate", learn: learn("cash", "tax-and-gst"),
  blurb: "How much of the takings belongs to IRD?",
  make: (rng) => {
    const takings = int(rng, 20, 200) * 115;
    const ans = r2((takings * 3) / 23);
    return num(`A café's takings for the week were **${$$(takings)}**, including GST at 15%. How much of that is GST to set aside for IRD?`, ans,
      `GST is 15% of the price before GST, so it's 15/115 = 3/23 of a GST-inclusive amount: ${$$(takings)} × 3 ÷ 23 = **${$(ans)}**. Less the GST on purchases when the return is filed, but set it aside now.`);
  },
};

const surplusDrill: Drill = {
  key: "fin-surplus", title: "Deposit or repay?", icon: "🏦", part: 5, group: "calculate", learn: learn("cash", "surplus-cash"),
  blurb: "Spare cash: which earns more after tax?",
  make: (rng) => {
    const amount = int(rng, 10, 80) * 1000, dep = int(rng, 30, 60) / 10, loan = int(rng, 65, 120) / 10;
    const ans = r2(amount * (loan - dep) / 100 * 0.72);
    return num(`A company has **${$$(amount)}** spare for a year. A term deposit pays **${dep}%**; its loan costs **${loan}%** and can be repaid without a fee. It pays 28% tax. How much better off after tax is it from repaying the loan instead of depositing?`, ans,
      `Repaying saves ${loan}% interest; depositing earns ${dep}%. Both are taxed (or deductible) at 28%: (${loan}% − ${dep}%) × 0.72 × ${$$(amount)} = **${$$(ans)}**.`, { tolerance: 1, hint: "To the dollar" });
  },
};

/* ───────────── Part 6 ───────────── */

const LEASE_BANK = [
  ["Ownership of the machine passes to the café at the end of the lease", "Finance lease", "If it ends up yours, it was really a purchase on credit."],
  ["A grinder hired month to month, returned whenever the café wants", "Operating lease", "A rental: the owner keeps the risks of owning it."],
  ["The lease runs for nearly all of the oven's working life", "Finance lease", "Using it up for its whole life is like owning it."],
  ["A 6-month hire of a marquee for summer events", "Operating lease", "A short rental of part of the asset's life."],
  ["The café can buy the van for $1 at the end of the lease", "Finance lease", "A bargain option to buy makes ownership near-certain."],
] as const;
const leaseBuyDrill: Drill = {
  key: "fin-lease-buy", title: "Finance or operating lease?", icon: "☕", part: 6, group: "classify", length: 5, learn: learn("raising-money", "lease-or-buy"),
  blurb: "Is it really a rental, or a purchase on credit?",
  make: (rng) => fromBank(rng, LEASE_BANK, ["Finance lease", "Operating lease"], (s) => `Which kind of lease is this, most likely? **${s}.**`),
};

const leaseCommitDrill: Drill = {
  key: "fin-lease-commitment", title: "A lease's total rent", icon: "🏠", part: 6, group: "calculate", learn: learn("raising-money", "premises-lease"),
  blurb: "The size of a lease commitment.",
  make: (rng) => {
    const monthly = int(rng, 15, 60) * 100, years = int(rng, 2, 9), done = int(rng, 0, years - 1);
    const ans = monthly * 12 * (years - done);
    return num(`A café signed a **${years}-year** lease at **${$$(monthly)}** a month (plus GST). **${done}** year${done === 1 ? "" : "s"} have passed. How much rent (excluding GST) is it still committed to?`, ans,
      `${years - done} years left × 12 months × ${$$(monthly)} = **${$$(ans)}**. In today's dollars it's less, since later rent is discounted, but it's a promise like a loan's repayments.`);
  },
};

const impliedDrill: Drill = {
  key: "fin-implied-value", title: "Implied valuation", icon: "🏷️", part: 6, group: "calculate", learn: learn("raising-money", "debt-or-equity"),
  blurb: "What an offer for part of a business says the whole is worth.",
  make: (rng) => {
    const share = pick(rng, [10, 15, 20, 25, 30, 35, 40]), money = int(rng, 4, 40) * 5000;
    const post = (money * 100) / share;
    const pre = rng() < 0.5;
    const ans = Math.round(pre ? post - money : post);
    return num(`An investor offers **${$$(money)}** for **${share}%** of a company, paid in as new shares. What [[implied-valuation|value]] does that put on the company ${pre ? "**before** the new money goes in" : "**after** the new money goes in"}? (To the dollar.)`, ans,
      `After: ${$$(money)} ÷ ${(share / 100).toFixed(2)} = ${$$(Math.round(post))}. ${pre ? `Before: ${$$(Math.round(post))} − ${$$(money)} = **${$$(ans)}**.` : `That's **${$$(ans)}** after the investment.`}`, { tolerance: 1, hint: "To the dollar" });
  },
};

const DE_BANK = [
  ["Nothing has to be repaid, but the investor shares every future profit", "Equity", "New shareholders own part of the business for good."],
  ["Payments are fixed whether trade is good or bad", "Debt", "Interest and principal are owed regardless."],
  ["The owners keep 100% of the business", "Debt", "A lender gets interest, not ownership."],
  ["The existing owners' percentage falls", "Equity", "That's dilution."],
  ["Interest is deductible for tax", "Debt", "Dividends aren't deductible; interest is."],
  ["Comes with covenants and often a personal guarantee", "Debt", "Banks protect their loan with tests and security."],
] as const;
const debtEquityDrill: Drill = {
  key: "fin-debt-equity", title: "Debt or equity?", icon: "🧩", part: 6, group: "classify", length: 6, learn: learn("raising-money", "debt-or-equity"),
  blurb: "Which kind of money has this feature?",
  make: (rng) => fromBank(rng, DE_BANK, ["Debt", "Equity"], (s) => `Debt or equity? **${s}.**`),
};

const SOURCE_BANK = [
  ["A retired business owner invests their own money and joins the board", "Angel investor", "An individual investing personally, with advice."],
  ["A fund backs a software start-up hoping for a twenty-fold return", "Venture capital", "Funds chase a few very large wins."],
  ["A café pre-sells 300 coffee cards online to fund a new site", "Reward crowdfunding", "Customers pay in advance for products: money owed in coffee, not shares."],
  ["Hundreds of people buy shares through a licensed online platform", "Equity crowdfunding", "Shares sold to the public through a licensed intermediary."],
  ["The company borrows from its bank, secured over its assets", "Bank loan", "Debt, with security and covenants."],
] as const;
const sourceDrill: Drill = {
  key: "fin-funding-source", title: "Who's investing?", icon: "👼", part: 6, group: "classify", length: 5, learn: learn("raising-money", "angels-crowdfunding"),
  blurb: "Name the source of money.",
  make: (rng) => fromBank(rng, SOURCE_BANK, ["Angel investor", "Venture capital", "Reward crowdfunding", "Equity crowdfunding", "Bank loan"], (s) => `What kind of funding is this? **${s}.**`),
};

const fundTestDrill: Drill = {
  key: "fin-funding-test", title: "Spare cash for a project", icon: "🧭", part: 6, group: "calculate", learn: learn("raising-money", "funding-the-second-site"),
  blurb: "The bank balance, less what's owed, less a buffer.",
  make: (rng) => {
    const bank = int(rng, 100, 300) * 1000, owed = int(rng, 20, 90) * 1000, buffer = int(rng, 10, 60) * 1000;
    const ans = Math.max(0, bank - owed - buffer);
    return num(`A company has **${$$(bank)}** in the bank. It owes **${$$(owed)}** within the year (tax, GST, suppliers) and wants a **${$$(buffer)}** buffer. How much could it put into a new project from its own cash?`, ans,
      `${$$(bank)} − ${$$(owed)} already owed − ${$$(buffer)} [[cash-buffer|buffer]] = **${$$(ans)}**. The rest would have to be borrowed or raised.`);
  },
};

/* ───────────── Part 7 ───────────── */

const multipleDrill: Drill = {
  key: "fin-multiple-value", title: "Value by a multiple", icon: "🏷️", part: 7, group: "calculate", learn: learn("valuing", "three-ways"),
  blurb: "Profit × multiple, then add the cash and take off the debt for the shares.",
  make: (rng) => {
    const ebit = int(rng, 30, 150) * 1000, m = pick(rng, [2, 2.5, 3, 3.5, 4]), cash = int(rng, 0, 80) * 1000, debt = int(rng, 0, 80) * 1000;
    const ev = ebit * m, ans = ev + cash - debt;
    return num(`A café makes **${$$(ebit)}** of normalised profit before interest and tax. Similar cafés sell for **${m}×** that. The company also has **${$$(cash)}** of spare cash and a **${$$(debt)}** bank loan. What are its shares worth?`, ans,
      `The café: ${m} × ${$$(ebit)} = ${$$(ev)} (its [[enterprise-value|enterprise value]]). The shares also come with the cash and the loan: ${$$(ev)} + ${$$(cash)} − ${$$(debt)} = **${$$(ans)}**.`);
  },
};

const normaliseDrill: Drill = {
  key: "fin-normalise", title: "Normalise the profit", icon: "🧽", part: 7, group: "calculate", learn: learn("valuing", "normalising-profit"),
  blurb: "Owners' pay at market rates, one-offs and interest out.",
  make: (rng) => {
    const pbt = int(rng, 20, 120) * 1000, paid = int(rng, 0, 8) * 10_000, market = int(rng, 6, 12) * 10_000, interest = int(rng, 1, 10) * 500, gain = int(rng, 0, 10) * 500;
    const ans = pbt + interest - gain + paid - market;
    return num(`A small company's profit before tax was **${$$(pbt)}**, after **${$$(interest)}** of interest, a one-off gain of **${$$(gain)}** from selling a van, and paying its owner **${$$(paid)}**. Employing someone to do the owner's work would cost **${$$(market)}**. What's its [[normalised-profit|normalised profit]] before interest and tax?`, ans,
      `${$$(pbt)} + ${$$(interest)} interest − ${$$(gain)} one-off + ${$$(paid)} owner's pay − ${$$(market)} market pay = **${$$(ans)}**.${paid < market ? " The owner was underpaid, so the reported profit flattered the business." : ""}`);
  },
};

const impliedDrill2: Drill = {
  key: "fin-implied-return", title: "What a multiple implies", icon: "☕", part: 7, group: "calculate", learn: learn("valuing", "what-is-kowhai-worth"),
  blurb: "A multiple of profit is a required return in disguise.",
  make: (rng) => {
    if (rng() < 0.5) {
      const r = pick(rng, [10, 12.5, 15, 20, 25]);
      const ans = Math.round((100 / r) * 100) / 100;
      return num(`A buyer wants a **${r}%** return a year after tax from a business whose profit won't grow. What multiple of its after-tax profit should they pay at most? (Two decimal places.)`, ans,
        `With no growth, value = profit ÷ return, so the multiple is 1 ÷ ${(r / 100).toFixed(3)} = **${ans.toFixed(2)}×** after-tax profit.`, { unit: "", tolerance: 0.01, hint: "Times, two decimal places" });
    }
    const m = pick(rng, [2, 2.5, 3, 4, 5, 6]);
    const ans = Math.round((100 / m) * 10) / 10;
    return num(`A business sells for **${m}×** its after-tax profit, which won't grow. What yearly return does the buyer earn? (%, one decimal place.)`, ans,
      `Return = profit ÷ price = 1 ÷ ${m} = **${ans.toFixed(1)}%** a year.`, { unit: "%", tolerance: 0.1, hint: "%, one decimal place" });
  },
};

const goodwillDrill: Drill = {
  key: "fin-goodwill", title: "How much is goodwill?", icon: "🤝", part: 7, group: "calculate", learn: learn("valuing", "goodwill"),
  blurb: "The price above what the assets are worth.",
  make: (rng) => {
    const equip = int(rng, 5, 60) * 1000, stock = int(rng, 2, 15) * 500, price = int(rng, 60, 400) * 1000;
    const ans = price - equip - stock;
    return num(`A buyer pays **${$$(price)}** for a café's business. Its equipment is worth **${$$(equip)}** and its stock **${$$(stock)}**. How much of the price is [[goodwill|goodwill]]?`, ans,
      `${$$(price)} − ${$$(equip)} − ${$$(stock)} = **${$$(ans)}**: what the buyer pays for customers, staff, name and site.`);
  },
};

const DEAL_BANK = [
  ["Part of the price is paid after a year, if sales hold up", "Earn-out", "Payment depends on results after the sale."],
  ["The seller lends the buyer part of the price, repaid over three years", "Vendor finance", "The seller becomes a lender."],
  ["The seller won't open a café within 3 km for three years", "Restraint of trade", "A promise not to compete."],
  ["The buyer checks the accounts against the GST returns and reads the lease", "Due diligence", "Checking before signing."],
  ["The seller promises the accounts are correct, with money back if not", "Warranty", "A promise backed by a refund."],
] as const;
const dealDrill: Drill = {
  key: "fin-deal-terms", title: "Name the deal term", icon: "🔍", part: 7, group: "classify", length: 5, learn: learn("valuing", "buying-a-business"),
  blurb: "Ways a buyer and seller share the risk.",
  make: (rng) => fromBank(rng, DEAL_BANK, ["Earn-out", "Vendor finance", "Restraint of trade", "Due diligence", "Warranty"], (s) => `Which deal term is this? **${s}.**`),
};

const recoveryDrill: Drill = {
  key: "fin-recovery", title: "Depreciation recovered on a sale", icon: "🔑", part: 7, group: "calculate", learn: learn("valuing", "selling-and-tax"),
  blurb: "Equipment sold above its tax value.",
  make: (rng) => {
    const cost = int(rng, 10, 40) * 1000, tax = Math.round(cost * int(rng, 20, 60) / 100), sold = Math.round(cost * int(rng, 10, 120) / 100);
    const ans = Math.max(0, Math.min(sold, cost) - tax);
    return num(`Equipment cost **${$$(cost)}**; after depreciation its tax value is **${$$(tax)}**. It's sold with the business for **${$$(sold)}**. How much [[accounting:depreciation-recovery|depreciation recovery]] income is there?`, ans,
      sold <= tax
        ? `Sold for no more than its tax value, so there's nothing to recover: **${$$(ans)}** (a loss of ${$$(tax - sold)} is deductible instead).`
        : `Recovery is the sale price above the tax value, but no more than the depreciation claimed (cost − tax value = ${$$(cost - tax)}): ${sold > cost ? `the price is above cost, so only ${$$(cost)} − ${$$(tax)} counts` : `${$$(sold)} − ${$$(tax)}`} = **${$$(ans)}**.${sold > cost ? ` The ${$$(sold - cost)} above cost is a capital gain, not taxed.` : ""}`);
  },
};

const SALE_BANK = [
  ["The buyer gets the company's bank account and its loan too", "Share sale", "Shares carry the whole company with them."],
  ["The price must be split between stock, equipment and goodwill for tax", "Asset sale", "Each class of asset is taxed differently."],
  ["No GST, because shares are exempt", "Share sale", "The sale of shares is an exempt supply."],
  ["GST is zero-rated if both agree in writing it's a going concern", "Asset sale", "Selling the business's assets as a going concern."],
  ["Equipment sold above its tax value gives depreciation recovery to the company", "Asset sale", "The company sells the equipment, so it's taxed on the recovery."],
  ["The buyer takes on any hidden debts of the company", "Share sale", "The company's history comes with it."],
] as const;
const saleTypeDrill: Drill = {
  key: "fin-sale-type", title: "Share sale or asset sale?", icon: "🔑", part: 7, group: "classify", length: 6, learn: learn("valuing", "selling-and-tax"),
  blurb: "Two ways to sell a company's business.",
  make: (rng) => fromBank(rng, SALE_BANK, ["Share sale", "Asset sale"], (s) => `Share sale or asset sale? **${s}.**`),
};

/* ───────────── Part 8 ───────────── */

const MARKET_BANK = [
  ["A company floats on the NZX, selling new shares to the public", "Primary market", "New securities, and the company receives the money."],
  ["The government sells new 10-year bonds", "Primary market", "A new issue: the government receives the money."],
  ["You buy shares in a listed company from another investor", "Secondary market", "Investor to investor; the company gets nothing."],
  ["A KiwiSaver fund sells some of the bonds it holds", "Secondary market", "Existing bonds changing hands."],
  ["A listed company sells extra new shares to raise money for a factory", "Primary market", "New shares, so the company receives the money."],
] as const;
const marketDrill: Drill = {
  key: "fin-market-type", title: "Primary or secondary market?", icon: "🏛️", part: 8, group: "classify", length: 5, learn: learn("bonds-shares", "how-markets-work"),
  blurb: "Does the issuer get the money?",
  make: (rng) => fromBank(rng, MARKET_BANK, ["Primary market", "Secondary market"], (s) => `Primary or secondary market? **${s}.**`),
};

const bondDrill: Drill = {
  key: "fin-bond-price", title: "Price a bond", icon: "📜", part: 8, group: "calculate", learn: learn("bonds-shares", "bond-prices"),
  blurb: "Coupons as an annuity, plus the face value, at today's yield.",
  make: (rng) => {
    const coupon = int(rng, 2, 8) / 100, years = int(rng, 2, 10), y = int(rng, 2, 9) / 100;
    const c = 1000 * coupon;
    const pvC = r2(annuityPV(c, y, years)), pvF = r2(pv(1000, y, years));
    const ans = r2(pvC + pvF);
    return num(`A **$1,000** bond pays a **${p(coupon, 0)}** coupon once a year and has **${years} years** to maturity. The market yield is **${p(y, 0)}**. What's it worth? (To the cent.)`, ans,
      `Coupons: ${$(c)} a year for ${years} years at ${p(y, 0)} = ${$(pvC)}. Face value: ${$(1000)} ÷ ${(1 + y).toFixed(2)}^${years} = ${$(pvF)}. Price = **${$(ans)}**${coupon > y ? ", above face value because the coupon beats the yield" : coupon < y ? ", below face value because the coupon is less than the yield" : ", exactly face value because the coupon equals the yield"}.`, { tolerance: 0.05 });
  },
};

const CURVE_BANK = [
  ["3-month bills yield 3.0%, 10-year bonds 4.5%", "Normal (upward)", "Longer maturities pay more."],
  ["3-month bills yield 5.5%, 10-year bonds 4.1%", "Inverted (downward)", "Short rates are above long ones."],
  ["Yields are about 4.2% at every maturity", "Flat", "Much the same at every maturity."],
  ["The central bank has raised short rates sharply and markets expect cuts", "Inverted (downward)", "High short rates expected to fall pull long yields below short ones."],
  ["Lenders want extra for tying money up longer, and rates are expected to stay put", "Normal (upward)", "The extra for longer loans tilts the curve up."],
] as const;
const curveDrill: Drill = {
  key: "fin-curve-shape", title: "Name the curve", icon: "📉", part: 8, group: "classify", length: 5, learn: learn("bonds-shares", "yield-curve"),
  blurb: "Normal, flat or inverted?",
  make: (rng) => fromBank(rng, CURVE_BANK, ["Normal (upward)", "Flat", "Inverted (downward)"], (s) => `What shape is the [[yield-curve|yield curve]]? **${s}.**`),
};

const spreadDrill: Drill = {
  key: "fin-credit-spread", title: "The credit spread", icon: "🛡️", part: 8, group: "calculate", learn: learn("bonds-shares", "credit-risk"),
  blurb: "A company's yield over the government's.",
  make: (rng) => {
    const gov = int(rng, 30, 55) / 10, spread = int(rng, 5, 40) / 10, yrs = pick(rng, [3, 5, 7, 10]);
    const corp = r2(gov + spread), ans = r2(corp - gov);
    return num(`A company's ${yrs}-year bond yields **${corp.toFixed(2)}%**. A ${yrs}-year government bond yields **${gov.toFixed(2)}%**. What's the [[credit-spread|credit spread]]? (%, two decimal places.)`, ans,
      `${corp.toFixed(2)}% − ${gov.toFixed(2)}% = **${ans.toFixed(2)}%**: the extra investors want for the chance the company doesn't pay${ans >= 3 ? ", a spread typical of a bond below investment grade" : ""}.`, { unit: "%", tolerance: 0.01, hint: "%, two decimal places" });
  },
};

const gordonDrill: Drill = {
  key: "fin-gordon", title: "Gordon growth", icon: "📈", part: 8, group: "calculate", learn: learn("bonds-shares", "valuing-shares"),
  blurb: "Next year's dividend ÷ (required return − growth).",
  make: (rng) => {
    const d0 = int(rng, 10, 80) / 100, g = int(rng, 0, 5) / 100, r = int(rng, 7, 12) / 100;
    const d1 = r2(d0 * (1 + g)), ans = r2(d1 / (r - g));
    return num(`A company has just paid a dividend of **${$(d0)}** a share. Dividends are expected to grow **${p(g, 0)}** a year forever, and investors want **${p(r, 0)}**. What's a share worth? (To the cent.)`, ans,
      `Next year's dividend: ${$(d0)} × ${(1 + g).toFixed(2)} = ${$(d1)}. [[dividend-discount-model|Value]] = ${$(d1)} ÷ (${p(r, 0)} − ${p(g, 0)}) = **${$(ans)}**.`, { tolerance: 0.02 });
  },
};

const IPO_BANK = [
  ["The company receives the money from the shares it sells at the issue price", "True", "That's the primary-market sale."],
  ["The company receives extra money when the price jumps on the first day", "False", "First-day trading is between investors; the company gets only the issue price."],
  ["On average, IPO prices rise on the first day of trading", "True", "Underpricing: money left on the table."],
  ["Buying every IPO and holding for three years has usually beaten similar listed companies", "False", "IPOs have tended to lag similar firms over the following years."],
  ["An underwriter promises to buy any shares investors don't", "True", "That's what underwriting means."],
  ["Every IPO rises on its first day", "False", "That's only the average; many fall."],
] as const;
const ipoDrill: Drill = {
  key: "fin-ipo", title: "IPO true or false", icon: "🔔", part: 8, group: "classify", length: 6, learn: learn("bonds-shares", "ipos"),
  blurb: "Floats, underpricing and what happens after.",
  make: (rng) => fromBank(rng, IPO_BANK, ["True", "False"], (s) => `True or false? **${s}.**`),
};

/* ───────────── Part 9 ───────────── */

const portfolioDrill: Drill = {
  key: "fin-portfolio-return", title: "A two-asset mix", icon: "🧺", part: 9, group: "calculate", learn: learn("portfolios", "portfolio-theory"),
  blurb: "The return is a weighted average; the risk isn't.",
  make: (rng) => {
    const w = int(rng, 2, 8) / 10, ra = int(rng, 8, 12) / 100, rb = int(rng, 3, 6) / 100;
    if (rng() < 0.5) {
      const ans = Math.round((w * ra + (1 - w) * rb) * 1000) / 10;
      return num(`You put **${p(w, 0)}** in shares expected to return **${p(ra, 0)}** and the rest in bonds expected to return **${p(rb, 0)}**. What's the expected return of the mix? (%, one decimal place.)`, ans,
        `${w.toFixed(1)} × ${p(ra, 0)} + ${(1 - w).toFixed(1)} × ${p(rb, 0)} = **${ans.toFixed(1)}%**. The return is just a weighted average.`, { unit: "%", tolerance: 0.05, hint: "%, one decimal place" });
    }
    const sa = pick(rng, [0.16, 0.18, 0.2]), sb = pick(rng, [0.06, 0.08]), rho = pick(rng, [0, 0.2, 0.5]);
    const v = w * w * sa * sa + (1 - w) ** 2 * sb * sb + 2 * w * (1 - w) * rho * sa * sb;
    const ans = Math.round(Math.sqrt(v) * 1000) / 10;
    return num(`A mix is **${p(w, 0)}** shares (standard deviation **${p(sa, 0)}**) and the rest bonds (standard deviation **${p(sb, 0)}**), with a [[correlation|correlation]] of **${rho}**. What's the mix's standard deviation? (%, one decimal place.)`, ans,
      `Variance = ${w.toFixed(1)}² × ${sa}² + ${(1 - w).toFixed(1)}² × ${sb}² + 2 × ${w.toFixed(1)} × ${(1 - w).toFixed(1)} × ${rho} × ${sa} × ${sb} = ${v.toFixed(5)}. Standard deviation = √${v.toFixed(5)} = **${ans.toFixed(1)}%**, below the weighted average of ${p(w * sa + (1 - w) * sb)} because they don't move in lockstep.`, { unit: "%", tolerance: 0.1, hint: "%, one decimal place" });
  },
};

const capmDrill: Drill = {
  key: "fin-capm", title: "Required return by CAPM", icon: "β", part: 9, group: "calculate", learn: learn("portfolios", "capm"),
  blurb: "Safe rate + beta × market premium.",
  make: (rng) => {
    const rf = int(rng, 20, 55) / 1000, beta = int(rng, 5, 18) / 10, mp = int(rng, 40, 70) / 1000;
    const ans = Math.round((rf + beta * mp) * 10000) / 100;
    return num(`The safe rate is **${p(rf)}**, the market risk premium **${p(mp)}**, and a share's [[beta|beta]] is **${beta.toFixed(1)}**. What return does [[capm|CAPM]] say investors should require? (%, two decimal places.)`, ans,
      `${p(rf)} + ${beta.toFixed(1)} × ${p(mp)} = ${p(rf)} + ${p(beta * mp, 2)} = **${ans.toFixed(2)}%**.${beta > 1 ? " Beta above 1, so more than the market." : beta < 1 ? " Beta below 1, so less than the market." : ""}`, { unit: "%", tolerance: 0.01, hint: "%, two decimal places" });
  },
};

const FACTOR_BANK = [
  ["Small companies earned more on average than large ones", "Size", "The size factor."],
  ["Shares cheap relative to their book value earned more than expensive ones", "Value", "The value premium."],
  ["Shares that rose over the past year kept rising for a few months", "Momentum", "Recent winners kept winning, for a while."],
  ["A share that swings 1.5 times as much as the market", "Market (beta)", "Exposure to the market as a whole."],
  ["A fund holding mostly low price–earnings shares", "Value", "Low P/E means cheap relative to earnings."],
  ["A strategy buying last year's best performers", "Momentum", "Buying recent winners."],
] as const;
const factorDrill: Drill = {
  key: "fin-factor", title: "Which factor?", icon: "🧮", part: 9, group: "classify", length: 6, learn: learn("portfolios", "factor-models"),
  blurb: "Market, size, value or momentum.",
  make: (rng) => fromBank(rng, FACTOR_BANK, ["Market (beta)", "Size", "Value", "Momentum"], (s) => `Which factor is this? **${s}.**`),
};

const EMH_BANK = [
  ["Chart patterns in past prices can't predict future prices", "Weak", "Weak form: past prices are already in the price."],
  ["Reading a company's annual report gives you no edge", "Semi-strong", "Semi-strong: all public information is in the price."],
  ["Even directors trading on unannounced news can't profit", "Strong", "Strong form: even private information is in the price. Evidence says it's false."],
  ["A share's price moves within minutes of a profit announcement", "Semi-strong", "Public news is absorbed fast."],
  ["Last month's rise tells you nothing about next month", "Weak", "Weak form is about past prices."],
] as const;
const emhDrill: Drill = {
  key: "fin-efficiency", title: "Which form of efficiency?", icon: "⚖️", part: 9, group: "classify", length: 5, learn: learn("portfolios", "efficient-markets"),
  blurb: "Weak, semi-strong or strong.",
  make: (rng) => fromBank(rng, EMH_BANK, ["Weak", "Semi-strong", "Strong"], (s) => `Which form of the [[efficient-market-hypothesis|efficient market hypothesis]] says this? **${s}.**`),
};

const feeDrill: Drill = {
  key: "fin-fee-drag", title: "What fees cost", icon: "🧭", part: 9, group: "calculate", learn: learn("portfolios", "active-passive"),
  blurb: "A yearly fee, compounded.",
  make: (rng) => {
    const amount = int(rng, 5, 50) * 1000, years = pick(rng, [10, 20, 30, 40]), gross = int(rng, 5, 8) / 100, lo = pick(rng, [0.002, 0.003, 0.005]), hi = pick(rng, [0.01, 0.0125, 0.015]);
    const a = Math.round(amount * Math.pow(1 + gross - lo, years)), b = Math.round(amount * Math.pow(1 + gross - hi, years));
    const ans = a - b;
    return num(`**${$$(amount)}** grows at **${p(gross, 0)}** a year before fees for **${years} years**. How much more does a fund charging **${p(lo, 2)}** a year leave you with than one charging **${p(hi, 2)}**? (To the nearest dollar.)`, ans,
      `Low fee: ${$$(amount)} × (1 + ${p(gross, 0)} − ${p(lo, 2)})^${years} = ${$$(a)}. High fee: ${$$(amount)} × (1 + ${p(gross, 0)} − ${p(hi, 2)})^${years} = ${$$(b)}. Difference: **${$$(ans)}**.`, { tolerance: 2, hint: "Nearest dollar" });
  },
};

const BIAS_BANK = [
  ["Selling a share that's risen to lock in the gain, and keeping one that's fallen to avoid the loss", "Disposition effect", "Selling winners too soon, holding losers too long."],
  ["Trading every week because you feel you understand the market", "Overconfidence", "Thinking you know more than you do, so trading too much."],
  ["Buying a share because everyone at work is buying it", "Herding", "Following the crowd."],
  ["Refusing to sell until a share gets back to the $10 you paid", "Anchoring", "Judging against the price you paid."],
  ["Being sure you'll pick next year's best fund", "Overconfidence", "Overrating your own judgement."],
] as const;
const biasDrill: Drill = {
  key: "fin-bias", title: "Name the bias", icon: "🧠", part: 9, group: "classify", length: 5, learn: learn("portfolios", "behavioural-finance"),
  blurb: "Investors' best-documented mistakes.",
  make: (rng) => fromBank(rng, BIAS_BANK, ["Disposition effect", "Overconfidence", "Herding", "Anchoring"], (s) => `Which bias is this? **${s}.**`),
};

const PITCH_BANK = [
  ["\"Returns of 2% a week, guaranteed, with no risk\"", "Red flag", "No return is guaranteed without risk; the FMA says a no-risk claim is likely a scam."],
  ["\"Pay in Bitcoin to our overseas account\"", "Red flag", "Unusual payment methods are a scam sign."],
  ["\"The offer closes Friday, so decide now\"", "Red flag", "Pressure to decide fast is a warning sign."],
  ["\"Here's the Product Disclosure Statement, and our licence on the FMA's register\"", "Good sign", "Legitimate offers come with written disclosure from a licensed provider. Still not a guarantee of a good investment."],
  ["\"Your account already shows a profit, before you've paid anything\"", "Red flag", "The FMA lists profits shown before payment as a scam sign."],
  ["\"Fees are 0.3% a year, and the fund holds an index of NZ shares\"", "Good sign", "Clear, low fees and a plain strategy you can explain."],
] as const;
const pitchDrill: Drill = {
  key: "fin-pitch", title: "Red flag or good sign?", icon: "🚩", part: 9, group: "classify", length: 6, learn: learn("portfolios", "judging-a-pitch"),
  blurb: "Checking an investment offer.",
  make: (rng) => fromBank(rng, PITCH_BANK, ["Red flag", "Good sign"], (s) => `An investment offer says: ${s}. Red flag or good sign?`),
};

/* ───────────── Part 10 ───────────── */

const waccDrill: Drill = {
  key: "fin-wacc", title: "Work out the WACC", icon: "⚖️", part: 10, group: "calculate", learn: learn("capital-structure", "wacc"),
  blurb: "Debt after tax and equity, weighted.",
  make: (rng) => {
    const wd = int(rng, 1, 6) / 10, rd = int(rng, 50, 90) / 1000, re = int(rng, 90, 160) / 1000, t = 0.28;
    const ans = Math.round((wd * rd * (1 - t) + (1 - wd) * re) * 10000) / 100;
    return num(`A company is financed **${p(wd, 0)}** by debt at **${p(rd)}** and **${p(1 - wd, 0)}** by equity, whose owners want **${p(re)}**. It pays 28% company tax. What's its [[wacc|WACC]]? (%, two decimal places.)`, ans,
      `After-tax cost of debt: ${p(rd)} × (1 − 0.28) = ${p(rd * (1 - t), 2)}. WACC = ${wd.toFixed(1)} × ${p(rd * (1 - t), 2)} + ${(1 - wd).toFixed(1)} × ${p(re)} = ${p(wd * rd * (1 - t), 2)} + ${p((1 - wd) * re, 2)} = **${ans.toFixed(2)}%**.`, { unit: "%", tolerance: 0.01, hint: "%, two decimal places" });
  },
};

const leveredDrill: Drill = {
  key: "fin-levered-equity", title: "The cost of equity with debt", icon: "🧩", part: 10, group: "calculate", learn: learn("capital-structure", "does-borrowing-matter"),
  blurb: "Modigliani–Miller: owners want more as debt rises.",
  make: (rng) => {
    const ru = int(rng, 8, 14) / 100, rd = int(rng, 4, 7) / 100, de = pick(rng, [0.25, 0.5, 1, 1.5, 2]);
    const ans = Math.round((ru + (ru - rd) * de) * 1000) / 10;
    return num(`With no debt, a company's owners want **${p(ru, 0)}**. It borrows at **${p(rd, 0)}** until its debt is **${de}×** its equity. With no taxes, what return do the owners now want ([[modigliani-miller|Modigliani–Miller]])? (%, one decimal place.)`, ans,
      `${p(ru, 0)} + (${p(ru, 0)} − ${p(rd, 0)}) × ${de} = **${ans.toFixed(1)}%**. The overall cost of capital stays ${p(ru, 0)}: the cheaper debt is cancelled by dearer equity.`, { unit: "%", tolerance: 0.05, hint: "%, one decimal place" });
  },
};

const shieldDrill: Drill = {
  key: "fin-tax-shield", title: "The interest tax shield", icon: "🧾", part: 10, group: "calculate", learn: learn("capital-structure", "debt-tax-imputation"),
  blurb: "Interest × the company tax rate.",
  make: (rng) => {
    const debt = int(rng, 5, 50) * 10_000, rate = int(rng, 50, 100) / 1000;
    const interest = Math.round(debt * rate), ans = Math.round(interest * 0.28);
    return num(`A company borrows **${$$(debt)}** at **${p(rate)}** and pays 28% company tax. How much company tax does the interest save each year (the [[interest-tax-shield|interest tax shield]])? (To the nearest dollar.)`, ans,
      `Interest: ${$$(debt)} × ${p(rate)} = ${$$(interest)}. Tax saved: ${$$(interest)} × 0.28 = **${$$(ans)}**. For NZ shareholders using imputation credits, most of this saving is clawed back in their own tax.`, { tolerance: 1, hint: "Nearest dollar" });
  },
};

const routeDrill: Drill = {
  key: "fin-imputation-route", title: "Interest or imputed dividend", icon: "🧾", part: 10, group: "calculate", learn: learn("capital-structure", "debt-tax-imputation"),
  blurb: "What an investor keeps from $1,000 of profit.",
  make: (rng) => {
    const rate = pick(rng, [0.3, 0.33, 0.39]), profit = int(rng, 1, 10) * 1000;
    const tax = Math.round(profit * 0.28), cash = profit - tax, extra = Math.round(profit * rate - tax), ans = cash - extra;
    return num(`A company makes **${$$(profit)}** of profit, pays 28% tax and pays the rest as a fully imputed dividend to an NZ investor taxed at **${p(rate, 0)}**. How much does the investor keep after their own tax? (To the nearest dollar.)`, ans,
      `Company tax ${$$(tax)}; cash dividend ${$$(cash)} with ${$$(tax)} of [[accounting:imputation-credit|imputation credits]]. Investor's tax: ${p(rate, 0)} × ${$$(profit)} = ${$$(Math.round(profit * rate))}, less the ${$$(tax)} credit = ${$$(extra)}. Kept: ${$$(cash)} − ${$$(extra)} = **${$$(ans)}**: the same as if the ${$$(profit)} had been paid as interest.`, { tolerance: 1, hint: "Nearest dollar" });
  },
};

const THEORY_BANK = [
  ["A profitable firm pays for a new plant from cash it has kept, and borrows only for the rest", "Pecking order", "Internal money first, then debt."],
  ["A firm avoids selling new shares because the price would fall on the news", "Pecking order", "Investors read a share issue as a sign the shares are overpriced."],
  ["A power-lines company borrows heavily because its income is steady and taxed", "Trade-off theory", "Tax benefits outweigh a low risk of distress."],
  ["A software start-up with no saleable assets avoids debt", "Trade-off theory", "Distress would be very costly, so its best debt level is low."],
  ["A firm keeps its debt near a target ratio and adjusts back to it", "Trade-off theory", "A target is what the trade-off theory predicts."],
  ["A firm's debt simply rises in years when its spending exceeds its cash flow", "Pecking order", "Debt fills the gap; there's no target."],
] as const;
const theoryDrill: Drill = {
  key: "fin-structure-theory", title: "Trade-off or pecking order?", icon: "🪜", part: 10, group: "classify", length: 6, learn: learn("capital-structure", "trade-off-pecking-order"),
  blurb: "Which theory does this behaviour fit?",
  make: (rng) => fromBank(rng, THEORY_BANK, ["Trade-off theory", "Pecking order"], (s) => `Which theory does this fit best? **${s}.**`),
};

const PAYOUT_BANK = [
  ["Cash goes to every shareholder in proportion to their shares", "Dividend", "That's a dividend."],
  ["Shareholders who don't sell end up owning a bigger slice", "Share buyback", "Fewer shares remain."],
  ["Managers can switch it off next year without it being read as bad news", "Share buyback", "Surveyed managers see buybacks as more flexible."],
  ["Managers are very reluctant to cut it once it's set", "Dividend", "Dividends are smoothed and cuts avoided."],
  ["In NZ, it needs the company's constitution to allow it", "Share buyback", "Companies Act s 59."],
] as const;
const payoutDrill: Drill = {
  key: "fin-payout", title: "Dividend or buyback?", icon: "💸", part: 10, group: "classify", length: 5, learn: learn("capital-structure", "dividends-buybacks"),
  blurb: "Two ways to return cash.",
  make: (rng) => fromBank(rng, PAYOUT_BANK, ["Dividend", "Share buyback"], (s) => `Dividend or share buyback? **${s}.**`),
};

const maxImpDrill: Drill = {
  key: "fin-max-imputation", title: "Imputation credits on a dividend", icon: "📜", part: 10, group: "calculate", learn: learn("capital-structure", "kowhai-dividend"),
  blurb: "At most 28/72 of the cash dividend.",
  make: (rng) => {
    const cash = int(rng, 2, 80) * 1000, ans = r2((cash * 28) / 72);
    return num(`A company pays a cash dividend of **${$$(cash)}**. What's the most [[accounting:imputation-credit|imputation credit]] it can attach? (To the cent.)`, ans,
      `${$$(cash)} × 28/72 = **${$(ans)}**. Cash plus credits is then ${$(cash + ans)}, of which the credits are 28%: the company tax already paid.`);
  },
};

const AGENCY_BANK = [
  ["A chief executive buys a corporate jet the business doesn't need", "Managers against owners", "Perks paid for by shareholders."],
  ["A company near failure bets its last cash on a long-shot project", "Owners against lenders", "Owners have little to lose; lenders bear the downside."],
  ["Managers keep spare cash rather than paying it out, to fund pet projects", "Managers against owners", "Cash in managers' hands rather than owners'."],
  ["A bank adds a covenant limiting dividends while its loan is outstanding", "Owners against lenders", "Lenders protect themselves from cash leaving for owners."],
  ["Managers turn down a good but risky project to protect their own jobs", "Managers against owners", "Managers' own risk isn't diversified."],
] as const;
const agencyDrill: Drill = {
  key: "fin-agency", title: "Which agency problem?", icon: "🕴️", part: 10, group: "classify", length: 5, learn: learn("capital-structure", "agency-costs"),
  blurb: "Whose interests clash?",
  make: (rng) => fromBank(rng, AGENCY_BANK, ["Managers against owners", "Owners against lenders"], (s) => `Which [[agency-cost|agency problem]] is this? **${s}.**`),
};

/* ───────────── Part 11 ───────────── */

const HEDGE_BANK = [
  ["A café that will pay US dollars for a machine agrees a forward to buy them", "Hedging", "It cancels a risk the café already has."],
  ["A café with no foreign bills buys US dollars forward, expecting the NZ dollar to fall", "Speculating", "It creates a risk to profit from a view."],
  ["A dairy company sells milk powder futures to lock in the price of its output", "Hedging", "It offsets the price risk on what it will sell."],
  ["A borrower with a floating loan swaps to pay fixed", "Hedging", "It removes the interest rate risk on its loan."],
  ["A business with a fixed loan also swaps to pay floating, hoping rates fall", "Speculating", "It adds rate risk it didn't have."],
] as const;
const hedgeDrill: Drill = {
  key: "fin-hedge-or-bet", title: "Hedging or speculating?", icon: "🌪️", part: 11, group: "classify", length: 5, learn: learn("risk-management", "business-risks"),
  blurb: "Does it cancel a risk or create one?",
  make: (rng) => fromBank(rng, HEDGE_BANK, ["Hedging", "Speculating"], (s) => `[[hedging|Hedging]] or [[speculation|speculating]]? **${s}.**`),
};

const forwardDrill: Drill = {
  key: "fin-forward", title: "A forward in NZ dollars", icon: "📅", part: 11, group: "calculate", learn: learn("risk-management", "forwards-futures"),
  blurb: "US dollars ÷ the forward rate.",
  make: (rng) => {
    const usd = int(rng, 4, 40) * 1000, rate = int(rng, 540, 660) / 1000;
    const ans = r2(usd / rate);
    return num(`A business must pay **US$${usd.toLocaleString("en-NZ")}** in 3 months and agrees a [[forward-contract|forward]] at **US$${rate.toFixed(3)}** per NZ$1. What will it pay in NZ dollars? (To the cent.)`, ans,
      `US$${usd.toLocaleString("en-NZ")} ÷ ${rate.toFixed(3)} = **${$(ans)}**, whatever the exchange rate does in the meantime.`);
  },
};

const swapDrill: Drill = {
  key: "fin-swap", title: "A swap payment", icon: "🔄", part: 11, group: "calculate", learn: learn("risk-management", "swaps"),
  blurb: "Fixed minus floating, on the notional amount.",
  make: (rng) => {
    const notional = int(rng, 5, 50) * 10_000, fixed = int(rng, 35, 60) / 1000, floating = int(rng, 25, 70) / 1000;
    const net = Math.round(notional * (fixed - floating)), ans = Math.abs(net);
    return num(`A business has a swap on **${$$(notional)}**: it pays **${p(fixed)}** fixed and receives floating. This year floating is **${p(floating)}**. How much changes hands under the swap? (To the nearest dollar.)`, ans,
      `${$$(notional)} × (${p(fixed)} − ${p(floating)}) = ${net < 0 ? "−" : ""}${$$(ans)}: the business ${net > 0 ? "pays" : net < 0 ? "receives" : "pays nothing,"} **${$$(ans)}**${net === 0 ? "" : net > 0 ? " (floating is below the fixed rate)" : " (floating is above the fixed rate)"}. Only the difference is paid; the ${$$(notional)} itself never changes hands.`, { tolerance: 1, hint: "Nearest dollar" });
  },
};

const payoffDrill: Drill = {
  key: "fin-option-payoff", title: "Option profit at expiry", icon: "🎟️", part: 11, group: "calculate", learn: learn("risk-management", "options"),
  blurb: "Payoff at expiry, less the premium.",
  make: (rng) => {
    const kind = pick(rng, ["call", "put"] as const), strike = int(rng, 4, 12) * 5, price = int(rng, 2, 16) * 5, prem = int(rng, 1, 8);
    const pay = kind === "call" ? Math.max(price - strike, 0) : Math.max(strike - price, 0);
    const ans = pay - prem;
    return num(`You bought a **${kind}** option with a **$${strike}** strike for **$${prem}**. At expiry the share is **$${price}**. What's your profit (negative for a loss)? (To the cent.)`, ans,
      `${kind === "call" ? `[[call-option|Call]] payoff: the larger of $${price} − $${strike} and 0 = $${pay}` : `[[put-option|Put]] payoff: the larger of $${strike} − $${price} and 0 = $${pay}`}. Less the $${prem} premium: **${$(ans)}**.${pay === 0 ? " It expires worthless; you lose the premium." : ""}`);
  },
};

const parityDrill: Drill = {
  key: "fin-put-call", title: "Put–call parity", icon: "🎟️", part: 11, group: "calculate", learn: learn("risk-management", "options"),
  blurb: "Put = call − share + strike ÷ (1 + r).",
  make: (rng) => {
    const S = int(rng, 8, 16) * 5, K = int(rng, 8, 16) * 5, r = pick(rng, [0.03, 0.04, 0.05, 0.06]), C = int(rng, 20, 120) / 10;
    const pvK = r2(K / (1 + r)), ans = r2(C - S + pvK);
    if (ans <= 0) return num(`A share is **$${S}**. A one-year call with a **$${K}** strike costs **$${C.toFixed(2)}**, and the safe rate is **${p(r, 0)}**. Using put–call parity, what's the strike's present value? (To the cent.)`, pvK,
      `$${K} ÷ ${(1 + r).toFixed(2)} = **${$(pvK)}**.`);
    return num(`A share is **$${S}**. A one-year European call with a **$${K}** strike costs **$${C.toFixed(2)}**, and the safe rate is **${p(r, 0)}**. What should a put with the same strike and expiry cost (put–call parity)? (To the cent.)`, ans,
      `Put = call − share + strike ÷ (1 + r) = $${C.toFixed(2)} − $${S} + $${K} ÷ ${(1 + r).toFixed(2)} = $${C.toFixed(2)} − $${S} + ${$(pvK)} = **${$(ans)}**.`, { tolerance: 0.02 });
  },
};

const binomialDrill: Drill = {
  key: "fin-binomial", title: "One-step binomial price", icon: "🌳", part: 11, group: "calculate", learn: learn("risk-management", "pricing-options"),
  blurb: "q = (1 + r − down) ÷ (up − down), then discount.",
  make: (rng) => {
    const S = int(rng, 4, 12) * 10, up = pick(rng, [1.1, 1.2, 1.25, 1.3]), down = pick(rng, [0.75, 0.8, 0.9]), r = pick(rng, [0.02, 0.04, 0.05]);
    const K = S, kind = pick(rng, ["call", "put"] as const);
    const su = r2(S * up), sd = r2(S * down);
    const cu = kind === "call" ? Math.max(su - K, 0) : Math.max(K - su, 0), cd = kind === "call" ? Math.max(sd - K, 0) : Math.max(K - sd, 0);
    const q = (1 + r - down) / (up - down);
    const ans = r2((q * cu + (1 - q) * cd) / (1 + r));
    return num(`A share is **$${S}** and in a year will be **$${su}** or **$${sd}**. The safe rate is **${p(r, 0)}**. What's a one-year **${kind}** with a **$${K}** strike worth ([[binomial-model|binomial model]])? (To the cent.)`, ans,
      `Payoffs: ${$(cu)} if up, ${$(cd)} if down. q = (${(1 + r).toFixed(2)} − ${down}) ÷ (${up} − ${down}) = ${q.toFixed(4)}. Value = (${q.toFixed(4)} × ${$(cu)} + ${(1 - q).toFixed(4)} × ${$(cd)}) ÷ ${(1 + r).toFixed(2)} = **${$(ans)}**.`, { tolerance: 0.02 });
  },
};

const HV_BANK = [
  ["A small importer with a big overdraft could breach its covenants in a bad currency year", "Likely to add value", "Hedging avoids the costs of financial distress."],
  ["A listed firm with no debt and diversified shareholders hedges a small currency exposure", "Unlikely to add value", "Shareholders can diversify the risk themselves; the hedge just costs fees."],
  ["A firm whose good projects would be cut if cash ran short", "Likely to add value", "Hedging keeps cash for investment when outside money is dear."],
  ["An owner with nearly all their wealth in one business", "Likely to add value", "The owner can't diversify the risk away."],
  ["A firm hedges because its competitors do, with no sense of what the risk costs it", "Unlikely to add value", "Less risk isn't automatically more value."],
] as const;
const hvDrill: Drill = {
  key: "fin-hedge-value", title: "Will hedging add value?", icon: "🤔", part: 11, group: "classify", length: 5, learn: learn("risk-management", "does-hedging-add-value"),
  blurb: "Only when the risk itself is costly.",
  make: (rng) => fromBank(rng, HV_BANK, ["Likely to add value", "Unlikely to add value"], (s) => `Is hedging likely to add value here? **${s}.**`),
};

const INS_BANK = [
  ["A policy pays only the part of each loss above the first $1,000", "Moral hazard", "An excess keeps the policyholder careful."],
  ["Insurers ask whether the café has a fire alarm and charge more without one", "Adverse selection", "Pricing by risk, so the riskiest don't pay the same as the safest."],
  ["After insuring the café, the owners stop checking the fryer is off at night", "Moral hazard", "Insured people take less care."],
  ["The businesses most likely to flood are keenest to buy flood cover", "Adverse selection", "Those most likely to claim want insurance most."],
  ["A policy requires a sprinkler system to be inspected yearly", "Moral hazard", "A condition that keeps the insured taking care."],
] as const;
const insDrill: Drill = {
  key: "fin-insurance", title: "Moral hazard or adverse selection?", icon: "☂️", part: 11, group: "classify", length: 5, learn: learn("risk-management", "insurance"),
  blurb: "The two problems that shape every policy.",
  make: (rng) => fromBank(rng, INS_BANK, ["Moral hazard", "Adverse selection"], (s) => `Which problem is this about: [[economics:moral-hazard|moral hazard]] or [[economics:adverse-selection|adverse selection]]? **${s}.**`),
};

export const FIN_DRILLS: Drill[] = [
  fvDrill, pvDrill, annuityDrill, loanPayDrill, loanSplitDrill, effectiveDrill, realDrill,
  paybackDrill, npvDrill, irrRule, chooseDrill, relevantDrill, optionDrill, methodDrill,
  avgDrill, sdDrill, diversifyDrill, requiredDrill,
  fiveCsDrill, securityDrill, borrowCostDrill, fixFloatDrill, coverDrill, gearingDrill, afterTaxDrill,
  profitCashDrill, cycleDrill, discountDrill, gapDrill, gstDrill, surplusDrill,
  leaseBuyDrill, leaseCommitDrill, impliedDrill, debtEquityDrill, sourceDrill, fundTestDrill,
  multipleDrill, normaliseDrill, impliedDrill2, goodwillDrill, dealDrill, recoveryDrill, saleTypeDrill,
  marketDrill, bondDrill, curveDrill, spreadDrill, gordonDrill, ipoDrill,
  portfolioDrill, capmDrill, factorDrill, emhDrill, feeDrill, biasDrill, pitchDrill,
  waccDrill, leveredDrill, shieldDrill, routeDrill, theoryDrill, payoutDrill, maxImpDrill, agencyDrill,
  hedgeDrill, forwardDrill, swapDrill, payoffDrill, parityDrill, binomialDrill, hvDrill, insDrill,
];

export const FIN_DRILL_MAP: Record<string, Drill> = Object.fromEntries(FIN_DRILLS.map((d) => [d.key, d]));
