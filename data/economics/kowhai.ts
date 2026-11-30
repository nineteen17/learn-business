/**
 * Kōwhai Café figures the Economics course uses, where the café's real books genuinely help.
 * They're copied here (so the economics pages don't load the whole ledger) and
 * tests/economics.test.ts checks every one against the accounting engine, so they can't drift.
 */
import { CURRENT_PAYROLL } from "@/lib/nz/rates";
export const KOWHAI_BOOKS = {
  /** the year's figures, from Kōwhai's profit and loss (1 April 2026 – 31 March 2027) */
  cafeSales: 436_700,
  costOfSales: 131_577,
  rent: 36_000,
  insurance: 2_400,
  depreciation: 13_080,
  power: 6_470,
  shareholderSalaries: 90_000,
  profitBeforeTax: 63_331.33,
  /** Aroha's and Ben's share capital */
  shareCapital: 100_000,
  arohaSalary: 60_000,
  /** Mia's hourly rate, and the employer's KiwiSaver minimum */
  baristaRate: 26,
  employerKiwiSaver: CURRENT_PAYROLL.kiwiSaver.employerMinimum,
};

const r2 = (n: number) => Math.round(n * 100) / 100;

/** the costs that don't change with the number of coffees: rent, insurance and depreciation, per day */
export const FIXED_PER_DAY = r2((KOWHAI_BOOKS.rent + KOWHAI_BOOKS.insurance + KOWHAI_BOOKS.depreciation) / 365);

/** what one more barista-hour costs: Mia's rate, plus employer KiwiSaver and 8% holiday pay */
export const BARISTA_HOUR = r2(KOWHAI_BOOKS.baristaRate * (1 + KOWHAI_BOOKS.employerKiwiSaver + 0.08));

/** ingredients as a share of sales (cost of sales ÷ café sales), so each extra $1 of sales keeps about 70c */
export const INGREDIENT_SHARE = r2(KOWHAI_BOOKS.costOfSales / KOWHAI_BOOKS.cafeSales);
