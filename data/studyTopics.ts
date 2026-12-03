import type { GlossaryEntry } from "./glossary";

export type Topic = GlossaryEntry["category"];

/** the glossary's topics, in the order the course meets them, with what each one covers */
export const TOPIC_ORDER: Topic[] = ["basics", "business", "recording", "adjustments", "statements", "gst", "payroll", "tax", "us"];

export const TOPICS: Record<Topic, { title: string; about: string }> = {
  basics: { title: "The basics", about: "What accounting is, the five elements (assets, liabilities, equity, income, expenses), the accounting equation, debits and credits." },
  business: { title: "Business structures", about: "Sole trader, partnership, company, look-through company: who owns it, who's liable, and the Companies Office." },
  recording: { title: "Recording transactions", about: "Source documents, journals, ledgers, T-accounts, debtors and creditors, and the trial balance." },
  adjustments: { title: "Accruals & adjustments", about: "Accruals, prepayments, depreciation, stock and cost of sales, bad and doubtful debts: getting the year's figures right." },
  statements: { title: "Statements & the year end", about: "Profit and loss, balance sheet, cash flow, bank reconciliation, closing the year, ratios and budgets." },
  gst: { title: "GST", about: "Charging and claiming 15% GST, zero-rated and exempt supplies, filing bases, and the GST return." },
  payroll: { title: "Payroll", about: "Paying staff: PAYE, tax codes, KiwiSaver, ESCT, ACC earners' levy, holiday pay and payday filing." },
  tax: { title: "Income tax & shareholders", about: "Company tax, provisional tax, dividends and imputation, shareholder current accounts, FBT, ACC levies and the IR4." },
  us: { title: "US → NZ terms", about: "Words from American (US GAAP) material, each pointing to its NZ equivalent." },
};
