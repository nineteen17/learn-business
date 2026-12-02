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

export const FIN_DRILLS: Drill[] = [
  fvDrill, pvDrill, annuityDrill, loanPayDrill, loanSplitDrill, effectiveDrill, realDrill,
  paybackDrill, npvDrill, irrRule, chooseDrill, relevantDrill, optionDrill, methodDrill,
];

export const FIN_DRILL_MAP: Record<string, Drill> = Object.fromEntries(FIN_DRILLS.map((d) => [d.key, d]));
