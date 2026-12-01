"use client";

import { useState } from "react";
import { Curve, Dot, Graph, Guides, INK, Key, Slider, Tag, VLine, money } from "@/components/economics/graph";
import { appOrder, exGst, extraSalesNeeded, jobQuote, menuMatrix, priceForTarget, type MenuClass } from "@/lib/management/costing";
import { ALLOCATED, CATERING, CONTRIBUTION, ICED, icedContribution, icedSold } from "@/data/management/figures";
import { MENU, MENU_MAP, PACKAGING, TAKEAWAY_SHARE, WASTE, itemCost, recipeLines } from "@/data/management/menu";
import { ROASTER_ACTIVITIES, ROASTER_PRODUCTS, GREEN_PER_KG, LABOUR_PER_KG, PACK_PER_KG, ROAST_LOSS } from "@/data/management/roaster";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
const pc = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
const $0 = (n: number) => money(n, 0);

/* ───────────── recipe costing ───────────── */

export function RecipeTool() {
  const [id, setId] = useState("flat-white");
  const [wasteOn, setWasteOn] = useState(true);
  const [target, setTarget] = useState(30);
  const item = MENU_MAP[id];
  const waste = wasteOn ? WASTE : { coffee: 0, dairy: 0, food: 0 };
  const lines = recipeLines(item, waste);
  const c = itemCost(item, { waste });
  const suggested = priceForTarget(c.cost, target / 100);
  return (
    <Box>
      <label className="block max-w-sm">
        <span className="text-sm font-semibold">Menu item</span>
        <select value={id} onChange={(e) => setId(e.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5">
          {MENU.map((m) => <option key={m.id} value={m.id}>{m.name} ({money(m.price)})</option>)}
        </select>
      </label>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={toggle(wasteOn)} aria-pressed={wasteOn} onClick={() => setWasteOn(!wasteOn)}>{wasteOn ? "Waste allowance on" : "Waste allowance off"}</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[30rem] text-[15px]">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Ingredient</th><th className="py-1 pr-2 text-right">Used</th><th className="py-1 pr-2 text-right">Price</th><th className="py-1 pr-2 text-right">Cost</th><th className="py-1 text-right">With waste</th></tr></thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.ing.key} className="border-t border-stone-200">
                <td className="py-1 pr-2">{l.ing.name}{l.ing.from === "books" && <span className="ml-1 text-xs text-emerald-700" title="From Kōwhai's supplier invoices">(invoice)</span>}</td>
                <td className="num py-1 pr-2 text-right">{l.qty} {l.ing.unit}</td>
                <td className="num py-1 pr-2 text-right">{l.ing.unit === "g" || l.ing.unit === "ml" ? `${money(l.ing.price * 1000)}/${l.ing.unit === "g" ? "kg" : "L"}` : money(l.ing.price)}</td>
                <td className="num py-1 pr-2 text-right">{money(l.raw)}</td>
                <td className="num py-1 text-right">{money(l.withWaste)}{l.waste > 0 && <span className="text-xs text-stone-500"> (+{pc(l.waste, 0)})</span>}</td>
              </tr>
            ))}
            {item.pack && (
              <tr className="border-t border-stone-200">
                <td className="py-1 pr-2">{PACKAGING[item.pack].name}, for the {pc(TAKEAWAY_SHARE, 0)} taken away</td>
                <td className="num py-1 pr-2 text-right">{pc(TAKEAWAY_SHARE, 0)}</td>
                <td className="num py-1 pr-2 text-right">{money(PACKAGING[item.pack].cost)}</td>
                <td className="num py-1 pr-2 text-right">{money(c.packaging)}</td>
                <td className="num py-1 text-right">{money(c.packaging)}</td>
              </tr>
            )}
            <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1" colSpan={4}>Cost of one {item.name.toLowerCase()}</td><td className="num py-1 text-right">{money(c.cost)}</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Menu price {money(item.price)} includes GST; Kōwhai keeps {money(item.price)} ÷ 1.15 = <strong>{money(c.ex)}</strong>.</Key>
        <Key color={INK.supply}><strong>Food cost</strong> = {money(c.cost)} ÷ {money(c.ex)} = <strong>{pc(c.foodCostPct)}</strong>. <strong>Contribution</strong> = {money(c.ex)} − {money(c.cost)} = <strong>{money(c.contribution)}</strong> a {item.name.toLowerCase()}, {item.sold} sold on an average day: {$0(c.contribution * item.sold)} a day.</Key>
      </ul>
      <Slider label="Target food cost" value={target} min={20} max={45} step={1} onChange={setTarget} fmt={(n) => `${n}%`} />
      <p className="text-[15px]">For a {target}% food cost: {money(c.cost)} ÷ {(target / 100).toFixed(2)} = {money(c.cost / (target / 100))} before GST, <strong>{money(suggested)}</strong> on the menu (rounded up to the next 10c). Kōwhai charges {money(item.price)}.</p>
      <p className="text-xs text-stone-500">Beans, milk, eggs, bacon and sourdough are priced from Kōwhai&apos;s April 2026 invoices. The other prices, the recipes, the waste allowances and the takeaway share are assumed.</p>
    </Box>
  );
}

/* ───────────── activity-based costing at the roaster ───────────── */

export function AbcTool() {
  const [abc, setAbc] = useState(true);
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Costing method">
        <button type="button" className={toggle(!abc)} aria-pressed={!abc} onClick={() => setAbc(false)}>One rate per kilo</button>
        <button type="button" className={toggle(abc)} aria-pressed={abc} onClick={() => setAbc(true)}>Activity-based costing</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] text-[15px]">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Per roasted kilo</th>{ALLOCATED.map((a) => <th key={a.product.id} className="py-1 pr-2 text-right">{a.product.name}</th>)}</tr></thead>
          <tbody>
            <tr className="border-t border-stone-200"><td className="py-1 pr-2">Green beans (÷ {1 - ROAST_LOSS} for roasting loss)</td>{ROASTER_PRODUCTS.map((p) => <td key={p.id} className="num py-1 pr-2 text-right">{money(GREEN_PER_KG[p.id as "house" | "single"] / (1 - ROAST_LOSS))}</td>)}</tr>
            <tr className="border-t border-stone-200"><td className="py-1 pr-2">Labour and packaging</td>{ROASTER_PRODUCTS.map((p) => <td key={p.id} className="num py-1 pr-2 text-right">{money(LABOUR_PER_KG + PACK_PER_KG)}</td>)}</tr>
            {abc ? ROASTER_ACTIVITIES.map((act, i) => (
              <tr key={act.id} className="border-t border-stone-200">
                <td className="py-1 pr-2">{act.name} <span className="text-xs text-stone-500">({money(ALLOCATED[0].abc.byActivity[i].rate)} per {act.driver === "kg roasted" ? "kg" : act.driver.replace(/(ch)?es$|s$/, "$1")})</span></td>
                {ALLOCATED.map((a) => <td key={a.product.id} className="num py-1 pr-2 text-right">{money(a.abc.byActivity[i].perKg)}</td>)}
              </tr>
            )) : (
              <tr className="border-t border-stone-200"><td className="py-1 pr-2">Overhead: $360,000 ÷ 44,000kg</td>{ALLOCATED.map((a) => <td key={a.product.id} className="num py-1 pr-2 text-right">{money(a.traditional.overheadPerKg)}</td>)}</tr>
            )}
            <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1 pr-2">Full cost per kilo</td>{ALLOCATED.map((a) => <td key={a.product.id} className="num py-1 pr-2 text-right">{money(abc ? a.abc.costPerKg : a.traditional.costPerKg)}</td>)}</tr>
            <tr className="border-t border-stone-200"><td className="py-1 pr-2">Price per kilo (Kōwhai&apos;s invoices)</td>{ALLOCATED.map((a) => <td key={a.product.id} className="num py-1 pr-2 text-right">{money(a.product.pricePerKg)}</td>)}</tr>
            <tr className="border-t border-stone-200 font-bold"><td className="py-1 pr-2">Profit per kilo</td>{ALLOCATED.map((a) => { const p = abc ? a.abc.profitPerKg : a.traditional.profitPerKg; return <td key={a.product.id} className={cx("num py-1 pr-2 text-right", p < 0 ? "text-rose-700" : "text-emerald-700")}>{p < 0 ? `−${money(-p)}` : money(p)}</td>; })}</tr>
          </tbody>
        </table>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        {abc ? (
          <>
            <Key color={INK.supply}>Each activity has its own <strong>driver</strong>. Single origin is {ROASTER_PRODUCTS[1].kg.toLocaleString("en-NZ")}kg out of 44,000 (9%), but takes {ROASTER_PRODUCTS[1].drivers.batches} of the 1,000 batches (20%) and {ROASTER_PRODUCTS[1].drivers.lots} of the 20 lots (90%).</Key>
            <Key color="#e11d48">So it carries most of the sourcing cost, and <strong>loses {money(-ALLOCATED[1].abc.profitPerKg)} a kilo</strong>. The house blend was paying for it.</Key>
          </>
        ) : (
          <Key color={INK.demand}>One rate shares the $360,000 by kilos, so every kilo carries the same <strong>{money(ALLOCATED[0].traditional.overheadPerKg)}</strong>. Single origin looks the better product.</Key>
        )}
      </ul>
      <p className="text-xs text-stone-500">Southern Roasters&apos; prices are from Kōwhai&apos;s invoices; its volumes, batches and costs are assumed for teaching.</p>
    </Box>
  );
}

/* ───────────── quoting a catering job ───────────── */

export function JobQuoteTool() {
  const [hours, setHours] = useState(CATERING.hours);
  const [food, setFood] = useState(CATERING.food);
  const [markup, setMarkup] = useState(CATERING.markup * 100);
  const q = jobQuote({ ...CATERING, hours, food, markup: markup / 100 });
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Food and coffee" value={food} min={150} max={600} step={10} onChange={setFood} fmt={(n) => $0(n)} />
        <Slider label="Labour hours" value={hours} min={2} max={12} step={1} onChange={setHours} />
        <Slider label="Markup on cost" value={markup} min={0} max={150} step={10} onChange={setMarkup} fmt={(n) => `${n}%`} />
      </div>
      <table className="w-full max-w-lg text-[15px]">
        <tbody>
          <tr><td className="py-1">Food and coffee</td><td className="num py-1 text-right">{money(food)}</td></tr>
          <tr className="border-t border-stone-200"><td className="py-1">Labour: {hours} h × {money(CATERING.hourly)}</td><td className="num py-1 text-right">{money(q.labour)}</td></tr>
          <tr className="border-t border-stone-200"><td className="py-1">Petrol for the delivery</td><td className="num py-1 text-right">{money(CATERING.delivery)}</td></tr>
          <tr className="border-t border-stone-200"><td className="py-1">Overhead: {hours} h × {money(CATERING.overheadPerHour)}</td><td className="num py-1 text-right">{money(q.overhead)}</td></tr>
          <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1">Cost of the job</td><td className="num py-1 text-right">{money(q.cost)}</td></tr>
          <tr className="border-t border-stone-200"><td className="py-1">Markup {markup}%</td><td className="num py-1 text-right">{money(q.profit)}</td></tr>
          <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1">Quote (before GST)</td><td className="num py-1 text-right">{money(q.price)}</td></tr>
        </tbody>
      </table>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>An hour of Leo&apos;s time costs {money(CATERING.hourly)}, not his $24.50 rate: employer KiwiSaver and 8% holiday pay come on top.</Key>
        <Key color={INK.supply}>A {markup}% markup is a <strong>{pc(markup / (100 + markup))}</strong> margin: profit ÷ price, not ÷ cost.</Key>
        <Key color={q.price >= CATERING.invoiced ? "#10b981" : "#e11d48"}>Aroha invoiced Tūī Consulting <strong>{$0(CATERING.invoiced)}</strong>. {q.price > CATERING.invoiced ? `This quote is ${money(q.price - CATERING.invoiced)} higher.` : `That's ${money(CATERING.invoiced - q.price)} more than this quote.`} {CATERING.invoiced >= q.cost ? `It covered the job's full cost with ${money(CATERING.invoiced - q.cost)} to spare.` : "It didn't cover the job's full cost."}</Key>
      </ul>
      <p className="text-xs text-stone-500">The invoice is from Kōwhai&apos;s April 2026 books; the food cost, hours, overhead rate and markup are estimates.</p>
    </Box>
  );
}

/* ───────────── three ways to price an iced latte ───────────── */

export function PricingTool() {
  const [price, setPrice] = useState(6.5);
  const costPlus = priceForTarget(ICED.cost, ICED.targetFoodCost);
  const rivalMid = ICED.rivals[1];
  const X = { min: 4, max: 10, label: "Menu price (incl. GST)", ticks: [4, 5, 6, 7, 8, 9, 10], fmt: (n: number) => `$${n}` };
  const Y = { min: 0, max: 100, label: "Contribution a day", ticks: [0, 20, 40, 60, 80, 100], fmt: (n: number) => `$${n}` };
  const methods = [
    { name: "Cost-plus (28% food cost)", p: costPlus, color: INK.supply },
    { name: "Competitors (middle)", p: rivalMid, color: INK.third },
    { name: "Value (most contribution)", p: 6, color: "#10b981" },
  ];
  return (
    <Box>
      <Graph x={X} y={Y} title="Contribution a day from the iced latte at each price" desc="Contribution rises then falls as the price goes up: more per cup, fewer cups.">
        <Curve f={(p) => icedContribution(p)} from={4} to={10} color={INK.demand} label="Contribution a day" labelAt={4.3} />
        {methods.map((m) => <Dot key={m.name} x={m.p} y={icedContribution(m.p)} color={m.color} />)}
        <Guides x={price} y={icedContribution(price)} />
        <Dot x={price} y={icedContribution(price)} color={INK.text} r={6} />
        <Tag x={price} y={icedContribution(price)}>{$0(icedContribution(price))}</Tag>
      </Graph>
      <Slider label="Try a price" value={price} min={4} max={10} step={0.1} onChange={setPrice} fmt={(n) => money(n)} />
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.text}>At <strong>{money(price)}</strong>: {money(exGst(price))} before GST, {money(Math.max(0, exGst(price) - ICED.cost))} contribution a cup, about <strong>{Math.round(icedSold(price))} cups</strong> a day: <strong>{$0(icedContribution(price))}</strong> a day.</Key>
        {methods.map((m) => <Key key={m.name} color={m.color}><strong>{m.name}</strong>: {money(m.p)}, {Math.round(icedSold(m.p))} cups, {$0(icedContribution(m.p))} a day.</Key>)}
        <Key color={INK.muted}>Below {money(ICED.cost * 1.15)} a cup loses money: the cost is the floor.</Key>
      </ul>
      <p className="text-xs text-stone-500">The cost, rivals&apos; prices and the demand (about 30 a day at $5, none at $10) are assumed.</p>
    </Box>
  );
}

/* ───────────── the menu matrix ───────────── */

const CLASS_STYLE: Record<MenuClass, { label: string; color: string; advice: string }> = {
  star: { label: "Star", color: "#10b981", advice: "Keep it prominent and don't change it." },
  plowhorse: { label: "Plowhorse", color: INK.supply, advice: "Popular but earns little each: try a small price rise, a cheaper recipe or a smaller portion." },
  puzzle: { label: "Puzzle", color: INK.third, advice: "Earns well but few buy it: promote it, rename it, move it up the menu, or find out why." },
  dog: { label: "Dog", color: "#e11d48", advice: "Drop or replace it, unless it brings in customers who buy other things." },
};

export function MenuMatrixTool() {
  const [sel, setSel] = useState("pie");
  const [rise, setRise] = useState(0);
  const items = MENU.map((m) => {
    const c = itemCost(m);
    const extra = m.id === sel ? rise : 0;
    return { item: m, sold: m.sold, contribution: Math.round((c.contribution + exGst(extra)) * 100) / 100 };
  });
  const mx = menuMatrix(items.map((i) => ({ id: i.item.id, sold: i.sold, contribution: i.contribution })));
  const X = { min: 0, max: 50, label: "Sold on an average day", ticks: [0, 10, 20, 30, 40, 50] };
  const Y = { min: 2, max: 11, label: "Contribution per item", ticks: [2, 4, 6, 8, 10], fmt: (n: number) => `$${n}` };
  const s = items.find((i) => i.item.id === sel)!;
  const cls = mx.classes[sel];
  return (
    <Box>
      <Graph x={X} y={Y} title="Kōwhai's menu matrix" desc="Each dot is a menu item: how many sell a day, and the contribution each earns. Lines mark the popularity and average contribution thresholds.">
        <Curve f={() => mx.avgContribution} color={INK.muted} dashed label={`Average ${money(mx.avgContribution)}`} labelAt={49} />
        {items.map((i) => <Dot key={i.item.id} x={i.sold} y={i.contribution} color={CLASS_STYLE[mx.classes[i.item.id]].color} r={i.item.id === sel ? 8 : 5.5} />)}
        <VLine x={mx.popularAt} color={INK.muted} label={`Popular from ${mx.popularAt.toFixed(1)}`} />
        <Tag x={s.sold} y={s.contribution}>{s.item.name}</Tag>
      </Graph>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">Look at</span>
          <select value={sel} onChange={(e) => { setSel(e.target.value); setRise(0); }} className="mt-1 block w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5">
            {MENU.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </label>
        <Slider label="Raise its menu price by" value={rise} min={0} max={3} step={0.5} onChange={setRise} fmt={(n) => money(n)} hint="Assumes the same number still sell." />
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={CLASS_STYLE[cls].color}><strong>{s.item.name}: {CLASS_STYLE[cls].label}.</strong> {s.sold} a day (popular from {mx.popularAt.toFixed(1)}), {money(s.contribution)} each (average {money(mx.avgContribution)}). {CLASS_STYLE[cls].advice}</Key>
        <Key color={INK.muted}>Popular = at least 70% of an equal share: 0.7 × {mx.total} ÷ {items.length} = {mx.popularAt.toFixed(1)} a day (the vertical line). High contribution = at least the average per item sold (the dashed line).</Key>
        <li className="flex flex-wrap gap-3 text-sm">{(Object.keys(CLASS_STYLE) as MenuClass[]).map((k) => <span key={k} className="inline-flex items-center gap-1.5"><span className="inline-block h-3 w-3 rounded-full" style={{ background: CLASS_STYLE[k].color }} />{CLASS_STYLE[k].label}</span>)}</li>
      </ul>
      <p className="text-xs text-stone-500">Kōwhai&apos;s menu and sales mix are assumed, set to add up to its year 1 books.</p>
    </Box>
  );
}

/* ───────────── discounts ───────────── */

export function DiscountTool() {
  const [margin, setMargin] = useState(Math.round(CONTRIBUTION.ratio * 100));
  const [cut, setCut] = useState(10);
  const need = extraSalesNeeded(margin / 100, cut / 100);
  const rows = [5, 10, 15, 20, 25, 30];
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Contribution margin" value={margin} min={30} max={80} step={1} onChange={setMargin} fmt={(n) => `${n}%`} hint={`Kōwhai's year 1: ${pc(CONTRIBUTION.ratio)}. A pie: about 46%.`} />
        <Slider label="Discount" value={cut} min={5} max={40} step={5} onChange={setCut} fmt={(n) => `${n}%`} />
      </div>
      <p className="text-lg">Sales must rise by <strong className="num">{Number.isFinite(need) ? pc(need) : "— never pays"}</strong> just to earn the same contribution.</p>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Of every $100 of price, contribution was ${margin}. After {cut}% off it&apos;s ${margin - cut}{margin - cut > 0 ? "" : " or less: every sale loses money"}.</Key>
        {Number.isFinite(need) && <Key color={INK.supply}>Extra sales needed = {cut} ÷ ({margin} − {cut}) = <strong>{pc(need)}</strong>. Selling {pc(need)} more just stands still; only sales beyond that add profit.</Key>}
      </ul>
      <div className="overflow-x-auto">
        <table className="w-full max-w-md text-sm">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1">Discount</th><th className="py-1 text-right">Extra sales needed at {margin}%</th></tr></thead>
          <tbody>{rows.map((r) => { const n = extraSalesNeeded(margin / 100, r / 100); return <tr key={r} className={cx("border-t border-stone-200", r === cut && "font-bold")}><td className="py-1">{r}%</td><td className="num py-1 text-right">{Number.isFinite(n) ? pc(n) : "never pays"}</td></tr>; })}</tbody>
        </table>
      </div>
    </Box>
  );
}

/* ───────────── delivery app commission ───────────── */

export function CommissionTool() {
  const [id, setId] = useState("bacon-egg");
  const [commission, setCommission] = useState(30);
  const [uplift, setUplift] = useState(0);
  const item = MENU_MAP[id];
  const food = itemCost(item, { takeaway: 0 }).cost;
  const pack = item.pack ? PACKAGING[item.pack].cost : 0;
  const o = appOrder({ priceIncl: item.price + uplift, commission: commission / 100, foodCost: food, packaging: pack });
  const counter = Math.round((exGst(item.price) - food) * 100) / 100;
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="text-sm font-semibold">Item</span>
          <select value={id} onChange={(e) => setId(e.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5">
            {MENU.map((m) => <option key={m.id} value={m.id}>{m.name} ({money(m.price)})</option>)}
          </select>
        </label>
        <Slider label="App commission" value={commission} min={0} max={40} step={1} onChange={setCommission} fmt={(n) => `${n}%`} />
        <Slider label="App price above the counter" value={uplift} min={0} max={4} step={0.5} onChange={setUplift} fmt={(n) => `+${money(n)}`} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {[{ title: "At the counter", rows: [["Price without GST", exGst(item.price)], ["Ingredients", -food]], left: counter },
          { title: "Through the app", rows: [["Price without GST", o.ex], [`Commission (${commission}% of ${money(item.price + uplift)})`, -o.fee], ["Ingredients", -food], [item.pack ? PACKAGING[item.pack].name : "Packaging", -pack]], left: o.left }].map((col) => (
          <div key={col.title} className="rounded-xl border border-stone-200 bg-white p-3">
            <div className="font-bold">{col.title}</div>
            <table className="mt-1 w-full text-[15px]"><tbody>
              {col.rows.map(([l, v]) => <tr key={l as string}><td className="py-0.5">{l}</td><td className="num py-0.5 text-right">{(v as number) < 0 ? `−${money(-(v as number))}` : money(v as number)}</td></tr>)}
              <tr className="border-t-2 border-stone-300 font-bold"><td className="py-0.5">Left (contribution)</td><td className={cx("num py-0.5 text-right", col.left < 0 && "text-rose-700")}>{col.left < 0 ? `−${money(-col.left)}` : money(col.left)}</td></tr>
            </tbody></table>
          </div>
        ))}
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.supply}>The app keeps <strong>{pc(counter > 0 ? 1 - o.left / counter : 1, 0)}</strong> of what this item would earn at the counter. The commission is charged on the GST-inclusive price; the app adds GST to its fee, which Kōwhai claims back.</Key>
        <Key color={INK.muted}>Worth it for orders that wouldn&apos;t otherwise happen; a loss of {money(Math.max(0, counter - o.left))} on each one that would have been a walk-in.</Key>
      </ul>
      <p className="text-xs text-stone-500">Commission rates vary by app and plan; 30% is an assumed example.</p>
    </Box>
  );
}
