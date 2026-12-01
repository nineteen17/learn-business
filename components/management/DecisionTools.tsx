"use client";

import { useState } from "react";
import { Area, Curve, Dot, FILL, Graph, Guides, INK, Key, Slider, Tag, VLine, money } from "@/components/economics/graph";
import { cvp, dropProduct, makeOrBuy, rankByLimit, specialOrder } from "@/lib/management/decisions";
import { CONTRIBUTION, COSTED, FIXED_COSTS, FLAT_WHITE, REVENUE } from "@/data/management/figures";
import {
  BAKE, CONFERENCE, CVP, FIXED_PER_ITEM, FOOD_SHARE_NOW, MACHINE_SECONDS, MIX, PIES, STALL, STALL_CVP, allocatedFixed, breakEvenAtFoodShare,
} from "@/data/management/decisions";
import { MENU, itemCost } from "@/data/management/menu";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
const $0 = (n: number) => money(n, 0);
const pc = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
const k = (n: number) => `$${Math.round(n / 1000)}k`;

function Row({ label, value, strong, dp = 2 }: { label: React.ReactNode; value: number; strong?: boolean; dp?: number }) {
  return (
    <tr className={cx("border-t border-stone-200", strong && "border-t-2 border-stone-300 font-bold")}>
      <td className="py-1 pr-3">{label}</td>
      <td className={cx("num py-1 text-right", strong && value < 0 && "text-rose-700", strong && value > 0 && "text-emerald-700")}>{value < 0 ? `−${money(-value, dp)}` : money(value, dp)}</td>
    </tr>
  );
}

/* ───────────── the CVP chart ───────────── */

export function CvpTool() {
  const [fixed, setFixed] = useState(Math.round(FIXED_COSTS / 1000));
  const [ratio, setRatio] = useState(Math.round(CONTRIBUTION.ratio * 1000) / 10);
  const [sales, setSales] = useState(Math.round(REVENUE / 1000));
  const r = ratio / 100;
  const c = cvp(sales, fixed, r);
  const be = c.breakEven;
  const cost = (s: number) => fixed + (1 - r) * s;
  const X = { min: 0, max: 600, label: "Sales in the year ($000s)", ticks: [0, 100, 200, 300, 400, 500, 600] };
  const Y = { min: 0, max: 600, label: "Dollars ($000s)", ticks: [0, 100, 200, 300, 400, 500, 600] };
  return (
    <Box>
      <Graph x={X} y={Y} title="Kōwhai's cost–volume–profit chart" desc="Revenue rises from zero; total cost starts at the fixed costs. They cross at break-even: a loss to the left, profit to the right.">
        {be < 600 && <Area points={[[0, 0], [0, fixed], [be, be]]} fill={FILL.loss} />}
        {be < 600 && <Area points={[[be, be], [600, 600], [600, cost(600)]]} fill={FILL.profit} />}
        <Curve f={() => fixed} color={INK.muted} dashed label="Fixed costs" labelAt={560} />
        <Curve f={cost} color={INK.supply} label="Total cost" labelAt={40} />
        <Curve f={(s) => s} color={INK.demand} label="Revenue" labelAt={470} />
        {be <= 600 && <><Guides x={be} y={be} /><Dot x={be} y={be} color={INK.text} r={7} /><Tag x={be} y={be} anchor="end" dx={-10} dy={-10}>Break-even {k(be * 1000)}</Tag></>}
        <VLine x={sales} color={INK.third} label="Sales" />
      </Graph>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Fixed costs a year" value={fixed} min={150} max={350} step={5} onChange={setFixed} fmt={(n) => `$${n}k`} hint={`Year 1: ${$0(FIXED_COSTS)}`} />
        <Slider label="Contribution margin ratio" value={ratio} min={50} max={80} step={0.1} onChange={setRatio} fmt={(n) => `${n.toFixed(1)}%`} hint={`Year 1: ${pc(CONTRIBUTION.ratio)}`} />
        <Slider label="Sales in the year" value={sales} min={200} max={600} step={5} onChange={setSales} fmt={(n) => `$${n}k`} hint={`Year 1: ${$0(REVENUE)}`} />
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.text}><strong>Break-even</strong> = fixed costs ÷ margin ratio = ${fixed}k ÷ {ratio.toFixed(1)}% = <strong>{$0(be * 1000)}</strong> a year, about {$0(be * 1000 / 365)} a day.</Key>
        <Key color={INK.third}>At {$0(sales * 1000)} of sales: contribution {$0(c.contribution * 1000)} − fixed costs {$0(fixed * 1000)} = <strong className={c.profit < 0 ? "text-rose-700" : "text-emerald-700"}>{c.profit < 0 ? `a loss of ${$0(-c.profit * 1000)}` : `a profit of ${$0(c.profit * 1000)}`}</strong>.</Key>
        <Key color={INK.muted}>The fixed costs include Aroha&apos;s and Ben&apos;s $90,000 of salaries, so break-even means the owners are paid.</Key>
      </ul>
    </Box>
  );
}

/* ───────────── the sales mix ───────────── */

export function SalesMixTool() {
  const [food, setFood] = useState(Math.round(FOOD_SHARE_NOW * 100));
  const m = breakEvenAtFoodShare(food / 100);
  const now = breakEvenAtFoodShare(FOOD_SHARE_NOW);
  return (
    <Box>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[26rem] text-[15px]">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Group</th><th className="py-1 pr-2 text-right">Margin ratio</th><th className="py-1 text-right">Share of sales</th></tr></thead>
          <tbody>
            {MIX.map((g) => {
              const share = g.id === "catering" ? g.share : g.id === "food" ? (1 - MIX[2].share) * food / 100 : (1 - MIX[2].share) * (1 - food / 100);
              return <tr key={g.id} className="border-t border-stone-200"><td className="py-1 pr-2">{g.name}</td><td className="num py-1 pr-2 text-right">{pc(g.ratio)}</td><td className="num py-1 text-right">{pc(share)}</td></tr>;
            })}
            <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1 pr-2">Weighted</td><td className="num py-1 pr-2 text-right">{pc(m.ratio)}</td><td className="num py-1 text-right">100.0%</td></tr>
          </tbody>
        </table>
      </div>
      <Slider label="Food's share of café sales" value={food} min={10} max={70} step={1} onChange={setFood} fmt={(n) => `${n}%`} hint={`Year 1: about ${Math.round(FOOD_SHARE_NOW * 100)}%`} />
      <div className="h-6 w-full overflow-hidden rounded-full bg-stone-200" aria-hidden>
        <div className="flex h-full">
          <div className="h-full bg-sky-500" style={{ width: `${(1 - MIX[2].share) * (1 - food / 100) * 100}%` }} />
          <div className="h-full bg-amber-500" style={{ width: `${(1 - MIX[2].share) * food}%` }} />
          <div className="h-full bg-violet-500" style={{ width: `${MIX[2].share * 100}%` }} />
        </div>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Weighted ratio = each group&apos;s ratio × its share, added up: <strong>{pc(m.ratio)}</strong>.</Key>
        <Key color={INK.text}>Break-even = {$0(FIXED_COSTS)} ÷ {pc(m.ratio)} = <strong>{$0(m.breakEven)}</strong>, {m.breakEven >= now.breakEven ? `${$0(m.breakEven - now.breakEven)} more` : `${$0(now.breakEven - m.breakEven)} less`} than with year 1&apos;s mix.</Key>
      </ul>
      <p className="text-xs text-stone-500">The groups&apos; margins come from the menu (Part 2), scaled to agree with the year 1 books; catering&apos;s from the Tūī Consulting job.</p>
    </Box>
  );
}

/* ───────────── margin of safety and operating leverage ───────────── */

export function LeverageTool() {
  const [change, setChange] = useState(-10);
  const f = change / 100;
  const kProfit = CVP.contribution * (1 + f) - FIXED_COSTS;
  const sProfit = STALL_CVP.contribution * (1 + f) - STALL.fixed;
  const X = { min: -30, max: 30, label: "Change in sales", ticks: [-30, -20, -10, 0, 10, 20, 30], fmt: (n: number) => `${n > 0 ? "+" : ""}${n}%` };
  const Y = { min: -40, max: 160, label: "Profit ($000s)", ticks: [-40, 0, 40, 80, 120, 160] };
  const pChange = (p: number) => (p - CVP.profit) / CVP.profit;
  return (
    <Box>
      <Graph x={X} y={Y} title="Profit as sales change: Kōwhai against a coffee stall" desc="Both make the same profit at year 1's sales. Kōwhai's line is much steeper because more of its costs are fixed.">
        <Curve f={() => 0} color={INK.muted} />
        <Curve f={(c) => (CVP.contribution * (1 + c / 100) - FIXED_COSTS) / 1000} color={INK.supply} label="Kōwhai" labelAt={22} />
        <Curve f={(c) => (STALL_CVP.contribution * (1 + c / 100) - STALL.fixed) / 1000} color={INK.demand} label="Coffee stall" labelAt={14} />
        <VLine x={change} color={INK.text} />
        <Dot x={change} y={kProfit / 1000} color={INK.supply} r={7} />
        <Dot x={change} y={sProfit / 1000} color={INK.demand} r={7} />
        <VLine x={-CVP.marginOfSafetyRatio * 100} color="#e11d48" label="Kōwhai breaks even" />
      </Graph>
      <Slider label="Change in sales from year 1" value={change} min={-30} max={30} step={1} onChange={setChange} fmt={(n) => `${n > 0 ? "+" : ""}${n}%`} />
      <div className="grid gap-4 sm:grid-cols-2">
        {[{ name: "Kōwhai", color: INK.supply, fixed: FIXED_COSTS, c: CVP, p: kProfit }, { name: "Coffee stall", color: INK.demand, fixed: STALL.fixed, c: STALL_CVP, p: sProfit }].map((b) => (
          <div key={b.name} className="rounded-xl border border-stone-200 bg-white p-3 text-[15px]">
            <div className="font-bold" style={{ color: b.color }}>{b.name}</div>
            <div>Fixed costs {$0(b.fixed)}; margin ratio {pc(b.c.contribution / REVENUE)}</div>
            <div>Margin of safety <strong>{pc(b.c.marginOfSafetyRatio)}</strong>; operating leverage <strong>{b.c.leverage.toFixed(2)}</strong></div>
            <div className="mt-1">Profit at {change > 0 ? "+" : ""}{change}% sales: <strong className={b.p < 0 ? "text-rose-700" : ""}>{b.p < 0 ? `−${$0(-b.p)}` : $0(b.p)}</strong> ({pChange(b.p) >= 0 ? "+" : "−"}{pc(Math.abs(pChange(b.p)), 0)})</div>
          </div>
        ))}
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.supply}>Operating leverage = contribution ÷ profit. Kōwhai&apos;s {CVP.leverage.toFixed(2)} means each 1% change in sales moves profit by about {CVP.leverage.toFixed(1)}%.</Key>
        <Key color="#e11d48">Kōwhai&apos;s margin of safety: sales can fall {pc(CVP.marginOfSafetyRatio)} before a loss (the red line). The stall&apos;s is {pc(STALL_CVP.marginOfSafetyRatio, 0)}.</Key>
      </ul>
      <p className="text-xs text-stone-500">The coffee stall is assumed: the same sales and profit as Kōwhai&apos;s year 1, with {$0(STALL.fixed)} of fixed costs.</p>
    </Box>
  );
}

/* ───────────── a special order ───────────── */

export function SpecialOrderTool() {
  const [qty, setQty] = useState(CONFERENCE.qty);
  const [price, setPrice] = useState(CONFERENCE.price);
  const [hours, setHours] = useState(CONFERENCE.hours);
  const [rush, setRush] = useState(false);
  const extra = hours * CONFERENCE.hourly;
  const lost = rush ? CONFERENCE.displaced * FLAT_WHITE.contribution : 0;
  const o = specialOrder({ qty, price, varCost: CONFERENCE.varCost, extraCosts: extra, lostContribution: lost });
  const full = CONFERENCE.varCost + FIXED_PER_ITEM;
  const fullResult = qty * (price - full);
  const lowest = (extra + lost) / qty + CONFERENCE.varCost;
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Coffees" value={qty} min={50} max={400} step={10} onChange={setQty} />
        <Slider label="Price each (before GST)" value={price} min={1.5} max={5} step={0.1} onChange={setPrice} fmt={(n) => money(n)} />
        <Slider label="Leo's extra hours" value={hours} min={0} max={8} step={1} onChange={setHours} />
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={toggle(rush)} aria-pressed={rush} onClick={() => setRush(!rush)}>{rush ? `In the 8am rush: ${CONFERENCE.displaced} regulars walk out` : "Mid-morning: spare capacity"}</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-rose-200 bg-white p-3">
          <div className="font-bold">The full-cost view</div>
          <table className="mt-1 w-full text-[15px]"><tbody>
            <Row label={`Revenue: ${qty} × ${money(price)}`} value={qty * price} />
            <Row label={`Full cost: ${qty} × ${money(full)}`} value={-qty * full} />
            <Row label="Looks like" value={fullResult} strong />
          </tbody></table>
          <p className="mt-1 text-xs text-stone-500">Full cost = {money(CONFERENCE.varCost)} ingredients and cup + {money(FIXED_PER_ITEM)} share of the year&apos;s fixed costs.</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-white p-3">
          <div className="font-bold">What actually changes</div>
          <table className="mt-1 w-full text-[15px]"><tbody>
            <Row label={`Revenue: ${qty} × ${money(price)}`} value={o.revenue} />
            <Row label={`Ingredients and cups: ${qty} × ${money(CONFERENCE.varCost)}`} value={-o.variable} />
            <Row label={`Leo: ${hours} h × ${money(CONFERENCE.hourly)}`} value={-extra} />
            {rush && <Row label={`Lost regulars: ${CONFERENCE.displaced} × ${money(FLAT_WHITE.contribution)}`} value={-lost} />}
            <Row label="Change in profit" value={o.gain} strong />
          </tbody></table>
        </div>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color="#10b981">The rent, salaries and insurance are paid either way, so they&apos;re left out of the decision.</Key>
        <Key color={INK.text}>The lowest price that still adds to profit: about <strong>{money(Math.ceil(lowest * 100) / 100)}</strong> a cup.</Key>
      </ul>
      <p className="text-xs text-stone-500">The conference order and the walk-outs are assumed; the costs are from the recipe card and Leo&apos;s pay.</p>
    </Box>
  );
}

/* ───────────── make or buy ───────────── */

export function MakeOrBuyTool() {
  const [paid, setPaid] = useState(false);
  const [buyPrice, setBuyPrice] = useState(2.4);
  const r = makeOrBuy({ units: BAKE.perWeek, makeVariable: BAKE.ingredients, makeFixed: BAKE.power, labour: BAKE.hours * BAKE.hourly, labourRelevant: paid, buyPrice: buyPrice * 1.12 });
  const breakEvenPrice = (r.make / BAKE.perWeek) / 1.12;
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Mia's baking hours">
        <button type="button" className={toggle(!paid)} aria-pressed={!paid} onClick={() => setPaid(false)}>Mia bakes in spare time</button>
        <button type="button" className={toggle(paid)} aria-pressed={paid} onClick={() => setPaid(true)}>Mia is paid extra hours</button>
      </div>
      <Slider label="Bakery's price a slice (before GST)" value={buyPrice} min={1.5} max={4} step={0.1} onChange={setBuyPrice} fmt={(n) => money(n)} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-3">
          <div className="font-bold">Make ({BAKE.perWeek} slices a week)</div>
          <table className="mt-1 w-full text-[15px]"><tbody>
            <Row label={`Ingredients: ${BAKE.perWeek} × ${money(BAKE.ingredients)}`} value={BAKE.perWeek * BAKE.ingredients} />
            <Row label="Oven power" value={BAKE.power} />
            <Row label={<span className={paid ? "" : "text-stone-400 line-through"}>Mia: {BAKE.hours} h × {money(BAKE.hourly)}</span>} value={paid ? BAKE.hours * BAKE.hourly : 0} />
            <Row label={<span className="text-stone-400 line-through">Share of rent and the oven&apos;s depreciation</span>} value={0} />
            <Row label="Cost a week" value={r.make} strong />
          </tbody></table>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-3">
          <div className="font-bold">Buy</div>
          <table className="mt-1 w-full text-[15px]"><tbody>
            <Row label={`${BAKE.perWeek} × ${money(buyPrice)} + 12% unsold`} value={r.buy} />
            <Row label="Cost a week" value={r.buy} strong />
          </tbody></table>
        </div>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={r.saving >= 0 ? "#10b981" : "#e11d48"}>{r.saving >= 0 ? <>Making saves <strong>{money(r.saving)}</strong> a week (about {$0(r.saving * 52)} a year).</> : <>Buying saves <strong>{money(-r.saving)}</strong> a week (about {$0(-r.saving * 52)} a year).</>}</Key>
        <Key color={INK.text}>Buying wins below about <strong>{money(breakEvenPrice)}</strong> a slice{paid ? " (with Mia's hours paid extra)" : " (with Mia's time free)"}.</Key>
        <Key color={INK.muted}>Struck-out costs are paid either way, so they don&apos;t count.{paid ? "" : " Mia's hours are struck out because she's paid for them anyway."}</Key>
      </ul>
      <p className="text-xs text-stone-500">The bakery&apos;s price, the oven power and the baking hours are assumed; Mia&apos;s hourly cost is her pay rate plus KiwiSaver and holiday pay.</p>
    </Box>
  );
}

/* ───────────── keep or drop ───────────── */

const FOODS = MENU.filter((m) => m.kind === "food");

export function KeepOrDropTool() {
  const [id, setId] = useState("pie");
  const [withDrink, setWithDrink] = useState(PIES.withDrink * 100);
  const [leave, setLeave] = useState(PIES.wouldLeave * 100);
  const [avoid, setAvoid] = useState(PIES.avoidable);
  const c = COSTED.find((x) => x.item.id === id)!;
  const contribution = c.contribution * c.item.sold;
  const alloc = allocatedFixed(id);
  const linked = c.item.sold * (withDrink / 100) * (leave / 100) * FLAT_WHITE.contribution;
  const d = dropProduct({ contribution, avoidable: avoid, linkedLost: linked });
  return (
    <Box>
      <label className="block max-w-sm">
        <span className="text-sm font-semibold">Drop which item?</span>
        <select value={id} onChange={(e) => { setId(e.target.value); setAvoid(e.target.value === "pie" ? PIES.avoidable : 0); }} className="mt-1 block w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5">
          {FOODS.map((m) => <option key={m.id} value={m.id}>{m.name} ({m.sold} a day)</option>)}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Buyers who also buy a drink" value={withDrink} min={0} max={80} step={5} onChange={setWithDrink} fmt={(n) => `${n}%`} />
        <Slider label="…who'd go elsewhere" value={leave} min={0} max={100} step={10} onChange={setLeave} fmt={(n) => `${n}%`} />
        <Slider label="Costs that stop (a day)" value={avoid} min={0} max={20} step={1} onChange={setAvoid} fmt={(n) => money(n, 0)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-rose-200 bg-white p-3">
          <div className="font-bold">The product report (a day)</div>
          <table className="mt-1 w-full text-[15px]"><tbody>
            <Row label={`Contribution: ${c.item.sold} × ${money(c.contribution)}`} value={contribution} />
            <Row label="Share of fixed costs, by sales" value={-alloc} />
            <Row label="Profit or loss" value={contribution - alloc} strong />
          </tbody></table>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-white p-3">
          <div className="font-bold">If it&apos;s dropped (a day)</div>
          <table className="mt-1 w-full text-[15px]"><tbody>
            <Row label="Its contribution goes" value={-contribution} />
            <Row label="Drinks its buyers took elsewhere" value={-linked} />
            <Row label="Costs that stop" value={avoid} />
            <Row label="Change in profit" value={d.change} strong />
          </tbody></table>
        </div>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={d.change >= 0 ? "#10b981" : "#e11d48"}>{d.change >= 0 ? <>Dropping it would add <strong>{money(d.change)}</strong> a day.</> : <>Dropping it would cost <strong>{money(-d.change)}</strong> a day, about {$0(-d.change * 365)} a year.</>} The {money(alloc)} share of fixed costs stays, charged to everything else.</Key>
      </ul>
      <p className="text-xs text-stone-500">How many buyers also buy a drink, how many would leave, and the costs that stop are assumed; each lost drink is counted at a flat white&apos;s {money(FLAT_WHITE.contribution)}.</p>
    </Box>
  );
}

/* ───────────── the bottleneck ───────────── */

export function BottleneckTool() {
  const [by, setBy] = useState<"drink" | "minute">("minute");
  const [secs, setSecs] = useState<Record<string, number>>(MACHINE_SECONDS);
  const [edit, setEdit] = useState("mocha");
  const drinks = MENU.filter((m) => m.kind === "drink").map((m) => ({ id: m.id, name: m.name, contribution: itemCost(m).contribution, minutes: secs[m.id] / 60 }));
  const ranked = rankByLimit(drinks);
  const rows = by === "minute" ? ranked : [...ranked].sort((a, b) => b.contribution - a.contribution);
  const max = Math.max(...ranked.map((d) => d.perMinute));
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Rank by">
        <button type="button" className={toggle(by === "drink")} aria-pressed={by === "drink"} onClick={() => setBy("drink")}>Rank per drink</button>
        <button type="button" className={toggle(by === "minute")} aria-pressed={by === "minute"} onClick={() => setBy("minute")}>Rank per machine minute</button>
      </div>
      <ol className="space-y-2">
        {rows.map((d, i) => (
          <li key={d.id} className="rounded-xl border border-stone-200 bg-white p-2.5 text-[15px]">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span><span className="num mr-1 text-stone-400">{i + 1}.</span><strong>{d.name}</strong></span>
              <span className="num text-sm text-stone-600">{money(d.contribution)} a drink · {Math.round(d.minutes * 60)}s · <strong className="text-stone-900">{money(d.perMinute)}/min</strong></span>
            </div>
            <div className="mt-1.5 h-2.5 w-full rounded-full bg-stone-100" aria-hidden><div className="h-full rounded-full bg-amber-500" style={{ width: `${(by === "minute" ? d.perMinute / max : d.contribution / Math.max(...drinks.map((x) => x.contribution))) * 100}%` }} /></div>
          </li>
        ))}
      </ol>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">Change a drink&apos;s machine time</span>
          <select value={edit} onChange={(e) => setEdit(e.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5">
            {drinks.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </label>
        <Slider label="Seconds on the machine" value={secs[edit]} min={20} max={90} step={5} onChange={(v) => setSecs({ ...secs, [edit]: v })} fmt={(n) => `${n}s`} />
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.supply}>Per machine minute = contribution ÷ minutes. In the rush, a full hour of <strong>{ranked[0].name.toLowerCase()}s</strong> would earn about {$0(ranked[0].perMinute * 60)}; of <strong>{ranked[ranked.length - 1].name.toLowerCase()}s</strong>, {$0(ranked[ranked.length - 1].perMinute * 60)}.</Key>
        <Key color={INK.muted}>Outside the rush the machine has spare time, and the per-drink ranking is the one that matters.</Key>
      </ul>
      <p className="text-xs text-stone-500">Machine times are assumed; contributions are from the recipe cards (Part 2).</p>
    </Box>
  );
}
