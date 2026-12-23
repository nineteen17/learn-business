/**
 * Figures for Part 5's supply chain topics (docs/SUPPLY-CHAIN.md). Border charges and duty are NZ Customs' (lib/nz/rates.ts);
 * Kōwhai's cups a year and coffee a week come from its menu and books; Southern Roasters' import, the cup suppliers and the
 * exchange rate are assumed, and labelled on the pages.
 */
import { GST, IMPORTS } from "@/lib/nz/rates";
import { bullwhip, landedCost, totalCost, type Shipment, type SupplierOption } from "@/lib/management/supply";
import { BOOKS, SUPPLIER_PRICES } from "./kowhai";
import { MENU, PACKAGING, TAKEAWAY_SHARE } from "./menu";
import { ROAST_LOSS } from "./roaster";

/* ───────────── Southern Roasters' green beans ───────────── */

/** the green-bean price per kg that Part 2's roaster figures assume (data/management/roaster.ts: green(9)) */
export const ROASTER_GREEN_PER_KG = 9;
/** an assumed exchange rate: US dollars for one NZ dollar */
export const FX = 0.58;

/** one 20-foot container of Colombian green beans (320 bags of 60kg), bought FOB Cartagena (assumed) */
export const CONTAINER: Shipment = {
  kg: 19_200,
  fobPerKg: 5,
  freightUsd: 3_000,
  insuranceRate: 0.005,
  fx: FX,
  duty: IMPORTS.duty.greenCoffee,
  levy: IMPORTS.highValueLevy.sea.total,
  broker: 250,
  cartage: 600,
};
export const CONTAINER_COST = landedCost(CONTAINER, GST.rate);
/** door to door, from ordering to beans in the roastery (assumed) */
export const IMPORT_LEAD_WEEKS = 10;
/** Southern Roasters' house blend: 40,000kg roasted a year (roaster.ts) needs this much green */
export const GREEN_KG_A_YEAR = 40_000 / (1 - ROAST_LOSS);
export const GREEN_KG_A_WEEK = GREEN_KG_A_YEAR / 52;
/** weeks of use one container covers */
export const CONTAINER_WEEKS = CONTAINER.kg / GREEN_KG_A_WEEK;
/** GST paid at the border comes back in the next two-monthly GST return: on average about this many months later (assumed) */
export const GST_BACK_MONTHS = 2;

/* ───────────── Kōwhai's takeaway cups ───────────── */

/** takeaway cups a year: drinks sold a day × the takeaway share × 365 */
export const CUPS_A_YEAR = Math.round(MENU.filter((m) => m.pack === "cup").reduce((s, m) => s + m.sold, 0) * TAKEAWAY_SHARE * 365);
/** the cost of money tied up in stock, a year (assumed) */
export const MONEY_RATE = 0.08;

export interface CupSupplier extends SupplierOption { key: string; name: string; note: string; usdPerCup?: number; freightUsd?: number }
export const LOCAL_CUPS: CupSupplier = {
  key: "local", name: "Local wholesaler", note: "Delivers each week with the other packaging, no minimum order, billed in NZ dollars.",
  unitPrice: PACKAGING.cup.cost, orderSize: Math.round(CUPS_A_YEAR / 52), perOrder: 0, leadWeeks: 0.2, safetyWeeks: 1, defectRate: 0.005, storagePerWeek: 0,
};
/** an overseas maker (assumed): priced in US dollars per cup and lid, a pallet at a time, shipped as part of a container */
export const OVERSEAS_CUPS: CupSupplier = {
  key: "overseas", name: "Overseas maker", note: "Sells by the pallet (six months of cups), paid before shipping, 8 weeks door to door, priced in US dollars.",
  usdPerCup: 0.085, freightUsd: 400,
  unitPrice: 0.085 / FX, orderSize: Math.round(CUPS_A_YEAR / 2),
  perOrder: 400 / FX + IMPORTS.highValueLevy.sea.total + 250 + 150,
  leadWeeks: 8, safetyWeeks: 4, defectRate: 0.03, storagePerWeek: 10,
};
/** the overseas option at another exchange rate */
export const overseasAt = (fx: number, o: CupSupplier = OVERSEAS_CUPS): CupSupplier => ({
  ...o, unitPrice: (o.usdPerCup ?? 0) / fx, perOrder: (o.freightUsd ?? 0) / fx + IMPORTS.highValueLevy.sea.total + 250 + 150,
});
export const LOCAL_TOTAL = totalCost(LOCAL_CUPS, CUPS_A_YEAR, MONEY_RATE);
export const OVERSEAS_TOTAL = totalCost(OVERSEAS_CUPS, CUPS_A_YEAR, MONEY_RATE);

/* ───────────── the bullwhip ───────────── */

/** Kōwhai's coffee a week: the year's bean purchases ÷ the house blend's price per kg ÷ 52 */
export const COFFEE_KG_A_WEEK = BOOKS.coffeePurchases / SUPPLIER_PRICES.beansPerKg / 52;
/** 26 weeks of coffee used: steady, then 15% more from week 6 when summer starts (assumed) */
export const WEEKS = 26;
export const STEP_WEEK = 6;
export const STEP = 0.15;
export const CHAIN_DEMAND = Array.from({ length: WEEKS }, (_, t) => Math.round(COFFEE_KG_A_WEEK * (t >= STEP_WEEK - 1 ? 1 + STEP : 1) * 10) / 10);
export const CHAIN_LINKS = ["Kōwhai orders from the roaster", "Southern Roasters orders from the importer", "The importer orders from the exporter"];
export const CHAIN_DEFAULT = { lookback: 4, cover: 3 };
export const CHAIN = bullwhip(CHAIN_DEMAND, CHAIN_LINKS.length, CHAIN_DEFAULT.lookback, CHAIN_DEFAULT.cover, false);
export const CHAIN_SHARED = bullwhip(CHAIN_DEMAND, CHAIN_LINKS.length, CHAIN_DEFAULT.lookback, CHAIN_DEFAULT.cover, true);
