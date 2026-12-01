/**
 * Figures for Part 4 (budgets and control): Kōwhai's year 2 budget (data/books/budget.ts, built in the Accounting course)
 * flexed and broken into a variance waterfall; and a standard cost for Southern Roasters' green beans (assumed).
 */
import { BUDGET_LINES, SALES, budgetStatement } from "@/data/books/budget";
import { materialVariances } from "@/lib/management/decisions";
import { GREEN_PER_KG, ROAST_LOSS } from "./roaster";

export const STATIC = budgetStatement(false);
export const FLEXED = budgetStatement(true);
export { SALES };

/* ───────────── the master budget at any growth rate ───────────── */

/** last year's café sales × (1 + growth); lines that move with sales scale with it; the rest stay as budgeted */
export function masterBudget(growth: number) {
  const sales = Math.round((SALES.lastYear * (1 + growth)) / 100) * 100;
  const k = sales / SALES.budget;
  const lines = BUDGET_LINES.map((l) => ({ ...l, budget: l.code === "400" ? sales : l.variable ? l.budget * k : l.budget }));
  const sum = (sec: string) => lines.filter((l) => l.section === sec).reduce((s, l) => s + l.budget, 0);
  const revenue = sum("Revenue");
  const costOfSales = sum("Cost of sales");
  const otherIncome = sum("Other income");
  const expenses = sum("Expenses");
  return { sales, lines, revenue, costOfSales, grossProfit: revenue - costOfSales, otherIncome, expenses, profitBeforeTax: revenue - costOfSales + otherIncome - expenses };
}

/* ───────────── the variance waterfall ───────────── */

const STAFF = ["600", "601", "602", "606"];
const groupOf = (code: string, section: string) =>
  code === "cos" ? "Cost of sales" :
  code === "622" ? "Card fees" :
  code === "410" ? "Catering" :
  section === "Other income" ? "Other income" :
  STAFF.includes(code) ? "Staff wages, KiwiSaver, holiday pay and ACC" :
  code === "605" ? "Shareholder salaries" :
  code === "626" ? "Depreciation" :
  "Other overheads";

/**
 * Budget profit → actual profit in steps. The first step is volume: the extra café sales at the budget's own margins
 * (the sales variance less the flexed variable costs). The rest compare each group with the flexed budget.
 */
export function waterfall() {
  const flexedBudget = Object.fromEntries(FLEXED.lines.map((l) => [l.code, l.budget]));
  const salesLine = STATIC.lines.find((l) => l.code === "400")!;
  let volume = salesLine.actual - salesLine.budget;
  const groups: Record<string, number> = {};
  for (const l of STATIC.lines) {
    if (l.code === "400") continue;
    const flex = flexedBudget[l.code];
    volume -= flex - l.budget;
    const v = l.income ? l.actual - flex : flex - l.actual;
    const g = groupOf(l.code, l.section);
    groups[g] = (groups[g] ?? 0) + v;
  }
  const steps = [
    { label: "More café sales, at the budget's margins", amount: volume, flexing: true },
    ...Object.entries(groups).map(([label, amount]) => ({ label, amount, flexing: false })),
  ].filter((s) => Math.abs(s.amount) >= 0.5);
  return { start: STATIC.budget.profitBeforeTax, end: STATIC.actual.profitBeforeTax, steps };
}
export const WATERFALL = waterfall();

/* ───────────── standard costing at the roaster ───────────── */

/** one month of house blend: the standard allows 1 ÷ 0.85 kg of green beans per roasted kg at $9; what happened (assumed) */
export const ROAST_MONTH = {
  units: 3_400,
  stdQtyPerUnit: 1 / (1 - ROAST_LOSS),
  stdPrice: GREEN_PER_KG.house,
  actualQty: 4_080,
  actualPrice: 9.4,
};
export const ROAST_VARIANCES = materialVariances(ROAST_MONTH);
