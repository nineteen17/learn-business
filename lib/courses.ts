/**
 * The courses, in learning order (docs/COURSES.md). Only built courses get a tile on the home page;
 * the rest are listed as "on the way". Each course lives under its own address (/accounting/...).
 */
export interface Course {
  id: string;
  icon: string;
  title: string;
  /** the one question the course answers */
  question: string;
  blurb: string;
  href: string;
  built: boolean;
}

export const COURSES: Course[] = [
  {
    id: "accounting", icon: "📒", title: "Accounting", href: "/accounting", built: true,
    question: "What happened, and what do we owe?",
    blurb: "Follow Kōwhai Café through two real years of books: recording, the year end, the financial statements, GST, payroll and income tax, all for New Zealand.",
  },
  {
    id: "economics", icon: "🔬", title: "Economics for business", href: "/economics", built: true,
    question: "Why do markets, prices and the economy behave as they do?",
    blurb: "Supply and demand, costs, competition, behaviour, and the whole economy, with interactive graphs and a consensus badge on every topic.",
  },
  {
    id: "management", icon: "🧭", title: "Management", href: "/management", built: true,
    question: "How do we run it well, day to day?",
    blurb: "Costing and pricing, break-even, budgets, rosters, stock and suppliers, performance and planning.",
  },
  {
    id: "finance", icon: "💰", title: "Business finance", href: "/finance", built: true,
    question: "Where does the money come from, and is it worth spending?",
    blurb: "Money over time, whether an investment is worth it, risk and return, borrowing, cash and working capital, lease or buy and raising money, valuing a business, bonds and shares, portfolios and market efficiency, capital structure and payout, and risk management and derivatives.",
  },
  {
    id: "law", icon: "⚖️", title: "Business law", href: "/law", built: true,
    question: "What are we required, and allowed, to do?",
    blurb: "The NZ legal system, business structures, directors' duties, contracts and their remedies, consumer law, employment, health and safety, torts, leases and security, intellectual property, competition, privacy, insolvency and disputes, with every rule linked to its section or case; plus optional law for large and listed companies.",
  },
];

/** remembered so the home page can offer "Continue" */
export const LAST_COURSE_KEY = "last-course-v1";
