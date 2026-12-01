/**
 * Southern Roasters Ltd: Kōwhai's coffee supplier, used where a manufacturer teaches costing better than a café.
 * Its selling prices are the ones on Kōwhai's invoices ($38 a kilo for the house blend, $48 for single origin);
 * everything else about the roaster (volumes, costs, batches) is assumed for teaching.
 */
import type { AbcProduct, Activity } from "@/lib/management/costing";

/** roasting loses about 15% of the green beans' weight as water and chaff (assumed) */
export const ROAST_LOSS = 0.15;
const green = (perKg: number) => Math.round((perKg / (1 - ROAST_LOSS)) * 100) / 100;
/** direct labour and packaging per roasted kilo (assumed) */
export const LABOUR_PER_KG = 2;
export const PACK_PER_KG = 1;

export const ROASTER_PRODUCTS: AbcProduct[] = [
  {
    id: "house", name: "House blend", kg: 40_000, pricePerKg: 38,
    directPerKg: green(9) + LABOUR_PER_KG + PACK_PER_KG,
    // 50kg batches; two green-bean origins sourced and cupped each year
    drivers: { roasting: 40_000, batches: 800, lots: 2 },
  },
  {
    id: "single", name: "Single origin", kg: 4_000, pricePerKg: 48,
    directPerKg: green(16) + LABOUR_PER_KG + PACK_PER_KG,
    // 20kg batches; a new small lot every few weeks
    drivers: { roasting: 4_000, batches: 200, lots: 18 },
  },
];

export const ROASTER_ACTIVITIES: Activity[] = [
  { id: "roasting", name: "Running the roaster (power, gas, maintenance)", cost: 160_000, driver: "kg roasted" },
  { id: "batches", name: "Setting up, cleaning and testing each batch", cost: 120_000, driver: "batches" },
  { id: "lots", name: "Sourcing, importing and cupping each green-bean lot", cost: 80_000, driver: "lots" },
];

export const GREEN_PER_KG = { house: 9, single: 16 };
