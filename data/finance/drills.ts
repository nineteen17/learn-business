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

export const FIN_DRILLS: Drill[] = [
  fvDrill, pvDrill, annuityDrill, loanPayDrill, loanSplitDrill, effectiveDrill, realDrill,
  paybackDrill, npvDrill, irrRule, chooseDrill, relevantDrill, optionDrill, methodDrill,
  avgDrill, sdDrill, diversifyDrill, requiredDrill,
  fiveCsDrill, securityDrill, borrowCostDrill, fixFloatDrill, coverDrill, gearingDrill, afterTaxDrill,
];

export const FIN_DRILL_MAP: Record<string, Drill> = Object.fromEntries(FIN_DRILLS.map((d) => [d.key, d]));
