/**
 * Kōwhai's menu: prices, recipes, and the number of each item sold on an average day.
 *
 * Ingredient prices come from Kōwhai's supplier invoices (data/management/kowhai.ts) where the books have them;
 * the rest (chocolate, chai, bought-in pies and wraps, baking) are assumed. The recipes, the waste allowances
 * and the daily sales mix are assumed too, but set so the menu adds up to the year's books:
 * tests/management.test.ts checks a year of this average day comes within 2% of Kōwhai's café sales,
 * and its ingredient and packaging cost within 1.5 points of the books' cost of sales.
 */
import { SUPPLIER_PRICES as SP } from "./kowhai";
import { exGst, r2 } from "@/lib/management/costing";

export type IngredientGroup = "coffee" | "dairy" | "food" | "packaging";

export interface Ingredient { key: string; name: string; unit: string; price: number; group: IngredientGroup; from: "books" | "assumed" }

/** prices excluding GST, per unit */
export const INGREDIENTS: Record<string, Ingredient> = {
  beans: { key: "beans", name: "Coffee beans", unit: "g", price: SP.beansPerKg / 1000, group: "coffee", from: "books" },
  milk: { key: "milk", name: "Milk", unit: "ml", price: SP.milkPerLitre / 1000, group: "dairy", from: "books" },
  choc: { key: "choc", name: "Drinking chocolate", unit: "g", price: 12 / 1000, group: "food", from: "assumed" },
  chai: { key: "chai", name: "Chai powder", unit: "g", price: 20 / 1000, group: "food", from: "assumed" },
  sourdough: { key: "sourdough", name: "Sourdough slice", unit: "slice", price: SP.sourdoughLoaf / 20, group: "food", from: "books" },
  bacon: { key: "bacon", name: "Bacon", unit: "g", price: SP.baconPerKg / 1000, group: "food", from: "books" },
  egg: { key: "egg", name: "Egg", unit: "egg", price: SP.eggEach, group: "food", from: "books" },
  butter: { key: "butter", name: "Butter and sauces", unit: "g", price: 12 / 1000, group: "food", from: "assumed" },
  pie: { key: "pie", name: "Pie (bought in)", unit: "pie", price: 3.1, group: "food", from: "assumed" },
  wrap: { key: "wrap", name: "Chicken wrap (bought in)", unit: "wrap", price: 4.2, group: "food", from: "assumed" },
  bananaBread: { key: "bananaBread", name: "Banana bread slice (baked in-house)", unit: "slice", price: 1.3, group: "food", from: "assumed" },
  scone: { key: "scone", name: "Scone (baked in-house)", unit: "scone", price: 0.95, group: "food", from: "assumed" },
};

/** the share bought but never sold: spilled shots, milk left in the jug, unsold cabinet food (assumed) */
export const WASTE: Record<Exclude<IngredientGroup, "packaging">, number> = { coffee: 0.10, dairy: 0.30, food: 0.12 };

/** the share of orders taken away, and the packaging each takeaway uses (assumed) */
export const TAKEAWAY_SHARE = 0.55;
export const PACKAGING = { cup: { name: "Cup and lid", cost: 0.24 }, box: { name: "Box", cost: 0.35 }, bag: { name: "Paper bag", cost: 0.1 } } as const;

export interface MenuItem {
  id: string;
  name: string;
  kind: "drink" | "food";
  /** the menu price, including GST */
  price: number;
  recipe: [ingredient: string, qty: number][];
  pack?: keyof typeof PACKAGING;
  /** sold on an average day */
  sold: number;
}

export const MENU: MenuItem[] = [
  { id: "flat-white", name: "Flat white", kind: "drink", price: 5.75, recipe: [["beans", 20], ["milk", 180]], pack: "cup", sold: 46 },
  { id: "latte", name: "Latte", kind: "drink", price: 5.75, recipe: [["beans", 20], ["milk", 240]], pack: "cup", sold: 35 },
  { id: "cappuccino", name: "Cappuccino", kind: "drink", price: 5.75, recipe: [["beans", 20], ["milk", 200], ["choc", 2]], pack: "cup", sold: 18 },
  { id: "long-black", name: "Long black", kind: "drink", price: 5, recipe: [["beans", 20]], pack: "cup", sold: 16 },
  { id: "mocha", name: "Mocha", kind: "drink", price: 6.5, recipe: [["beans", 20], ["milk", 220], ["choc", 25]], pack: "cup", sold: 9 },
  { id: "hot-chocolate", name: "Hot chocolate", kind: "drink", price: 5.75, recipe: [["milk", 250], ["choc", 35]], pack: "cup", sold: 10 },
  { id: "chai", name: "Chai latte", kind: "drink", price: 6, recipe: [["milk", 240], ["chai", 25]], pack: "cup", sold: 8 },
  { id: "bacon-egg", name: "Bacon and egg sandwich", kind: "food", price: 15, recipe: [["sourdough", 2], ["bacon", 90], ["egg", 2], ["butter", 15]], pack: "box", sold: 11 },
  { id: "eggs-toast", name: "Eggs on toast", kind: "food", price: 16, recipe: [["sourdough", 2], ["egg", 3], ["butter", 20]], sold: 6 },
  { id: "pie", name: "Mince and cheese pie", kind: "food", price: 7.5, recipe: [["pie", 1]], pack: "bag", sold: 14 },
  { id: "wrap", name: "Chicken wrap", kind: "food", price: 12.5, recipe: [["wrap", 1]], pack: "bag", sold: 9 },
  { id: "banana-bread", name: "Banana bread", kind: "food", price: 6.5, recipe: [["bananaBread", 1]], pack: "bag", sold: 10 },
  { id: "scone", name: "Cheese scone", kind: "food", price: 5.5, recipe: [["scone", 1]], pack: "bag", sold: 7 },
];

export const MENU_MAP = Object.fromEntries(MENU.map((m) => [m.id, m])) as Record<string, MenuItem>;

/** one line of a recipe card: what's used, what it costs before and after waste */
export function recipeLines(item: MenuItem, waste = WASTE) {
  return item.recipe.map(([k, qty]) => {
    const ing = INGREDIENTS[k];
    const raw = ing.price * qty;
    const w = ing.group === "packaging" ? 0 : waste[ing.group];
    return { ing, qty, raw: r2(raw), withWaste: raw * (1 + w), waste: w };
  });
}

/** an item's full cost: ingredients with waste, plus packaging for the share taken away */
export function itemCost(item: MenuItem, { waste = WASTE, takeaway = TAKEAWAY_SHARE } = {}) {
  const ingredients = recipeLines(item, waste).reduce((s, l) => s + l.withWaste, 0);
  const packaging = item.pack ? PACKAGING[item.pack].cost * takeaway : 0;
  const cost = ingredients + packaging;
  const ex = exGst(item.price);
  return { ingredients: r2(ingredients), packaging: r2(packaging), cost: r2(cost), ex, contribution: r2(ex - cost), foodCostPct: cost / ex };
}

/** the average day: sales, and cost by group */
export function averageDay() {
  const groups: Record<IngredientGroup, number> = { coffee: 0, dairy: 0, food: 0, packaging: 0 };
  let sales = 0;
  for (const m of MENU) {
    sales += exGst(m.price) * m.sold;
    for (const l of recipeLines(m)) groups[l.ing.group] += l.withWaste * m.sold;
    if (m.pack) groups.packaging += PACKAGING[m.pack].cost * TAKEAWAY_SHARE * m.sold;
  }
  const cost = Object.values(groups).reduce((a, b) => a + b, 0);
  return { sales: r2(sales), cost: r2(cost), groups, items: MENU.reduce((s, m) => s + m.sold, 0) };
}
