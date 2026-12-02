"use client";

import { useState } from "react";
import { Curve, Dot, Graph, HLine, INK, Key, Slider } from "@/components/economics/graph";
import { CATERING_CCC, CCC, RUNWAY, breakEvenMonth, cashTiedUp, cycleOf, runway } from "@/data/finance/cash";
import { $0, Bar, Box, axis, pc, toggle } from "./kit";

/* ───────────── the cash conversion cycle ───────────── */

const PRESETS = {
  cafe: { label: "Kōwhai (year 2)", stockDays: Math.round(CCC.stockDays), debtorDays: Math.round(CCC.debtorDays), creditorDays: Math.round(CCC.creditorDays), sales: 470_000, costRatio: 0.3 },
  catering: { label: "A catering business", ...CATERING_CCC },
};
type Preset = keyof typeof PRESETS;

export function CycleTool() {
  const [preset, setPreset] = useState<Preset>("catering");
  const [v, setV] = useState({ ...PRESETS.catering });
  const choose = (k: Preset) => { setPreset(k); setV({ ...PRESETS[k] }); };
  const set = (k: "stockDays" | "debtorDays" | "creditorDays" | "sales") => (n: number) => setV((o) => ({ ...o, [k]: n }));
  const cycle = cycleOf(v);
  const tied = cashTiedUp(v.sales, v.costRatio, cycle);
  const start = PRESETS[preset];
  const was = cashTiedUp(start.sales, start.costRatio, cycleOf(start));
  // a timeline: pay suppliers at creditorDays; goods sold at stockDays; cash in at stockDays + debtorDays
  const end = Math.max(v.stockDays + v.debtorDays, v.creditorDays, 10);
  const at = (d: number) => `${(d / end) * 100}%`;
  return (
    <Box>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(PRESETS) as Preset[]).map((k) => <button key={k} type="button" className={toggle(preset === k)} aria-pressed={preset === k} onClick={() => choose(k)}>{PRESETS[k].label}</button>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Stock days" value={v.stockDays} min={0} max={90} step={1} onChange={set("stockDays")} fmt={(n) => `${n} days`} hint="How long goods sit before they're sold" />
        <Slider label="Debtor days" value={v.debtorDays} min={0} max={90} step={1} onChange={set("debtorDays")} fmt={(n) => `${n} days`} hint="How long customers take to pay" />
        <Slider label="Creditor days" value={v.creditorDays} min={0} max={90} step={1} onChange={set("creditorDays")} fmt={(n) => `${n} days`} hint="How long the business takes to pay suppliers" />
        <Slider label="Sales a year" value={v.sales} min={50_000} max={1_000_000} step={10_000} onChange={set("sales")} fmt={$0} />
      </div>
      <div role="img" aria-label={`Timeline: goods arrive on day 0, are sold on day ${v.stockDays}, customers pay on day ${v.stockDays + v.debtorDays}, suppliers are paid on day ${v.creditorDays}.`} className="space-y-2 text-xs">
        <div className="relative h-7 rounded bg-stone-200">
          <div className="absolute inset-y-0 left-0 flex items-center rounded-l bg-sky-300/80 pl-1 font-semibold" style={{ width: at(v.stockDays) }}>{v.stockDays >= 6 ? "in stock" : ""}</div>
          <div className="absolute inset-y-0 flex items-center bg-amber-300/80 pl-1 font-semibold" style={{ left: at(v.stockDays), width: at(v.debtorDays) }}>{v.debtorDays >= 6 ? "waiting to be paid" : ""}</div>
        </div>
        <div className="relative h-7 rounded bg-stone-200">
          <div className="absolute inset-y-0 left-0 flex items-center rounded-l bg-violet-300/80 pl-1 font-semibold" style={{ width: at(v.creditorDays) }}>{v.creditorDays >= 6 ? "supplier's credit" : ""}</div>
        </div>
        <div className="flex justify-between text-stone-500"><span>day 0: goods arrive</span><span>day {end}</span></div>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Cycle: {v.stockDays} + {v.debtorDays} − {v.creditorDays} = <strong>{cycle} days</strong>. {cycle > 0 ? "The business pays before it's paid." : cycle < 0 ? "Suppliers are paid after customers pay: they fund the business." : "Cash comes in as it goes out."}</Key>
        <Key color={INK.supply}>Cash tied up, about a day&apos;s costs × the cycle: {$0(v.sales * v.costRatio)} ÷ 365 × {cycle} = <strong>{$0(tied)}</strong>{tied < 0 ? " (cash the business holds that suppliers are funding)" : ""}. {Math.abs(tied - was) >= 1 ? <>Against the preset: <strong>{tied < was ? "frees" : "ties up"} {$0(Math.abs(tied - was))}</strong>.</> : null}</Key>
      </ul>
      <p className="text-xs text-stone-500">Costs are taken as {pc(v.costRatio, 0)} of sales ({preset === "cafe" ? "Kōwhai's food and drink purchases" : "assumed"}). Kōwhai&apos;s days come from its year 2 balances, rounded; the catering business is an example.</p>
    </Box>
  );
}

/* ───────────── growth eats cash: the second site's first year ───────────── */

export function RunwayTool() {
  const [start, setStart] = useState(30_000);
  const [ramp, setRamp] = useState(9);
  const [limit, setLimit] = useState(20_000);
  const r = runway({ start, rampMonths: ramp });
  const lo = Math.min(...r.balances, -limit, ...r.months.map((m) => m.net)), hi = Math.max(...r.balances, ...r.months.map((m) => m.net), 10_000);
  const ax = axis(lo, hi, 6);
  const Y = { min: ax.min, max: ax.max, label: "Dollars", ticks: ax.ticks, fmt: (n: number) => `${n < 0 ? "−" : ""}$${Math.abs(n / 1000)}k` };
  const X = { min: 0, max: 12.5, label: "Months after opening", ticks: [0, 2, 4, 6, 8, 10, 12] };
  const over = r.lowest < -limit;
  const line = (m: number) => { const i = Math.min(Math.floor(m), 11); return r.balances[i] + (r.balances[i + 1] - r.balances[i]) * (m - i); };
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Cash set aside at opening" value={start} min={0} max={80_000} step={5_000} onChange={setStart} fmt={$0} />
        <Slider label="Months for sales to build up" value={ramp} min={1} max={12} step={1} onChange={setRamp} fmt={(n) => (n === 1 ? "full from day 1" : `${n} months`)} />
        <Slider label="Overdraft limit" value={limit} min={0} max={60_000} step={5_000} onChange={setLimit} fmt={$0} />
      </div>
      <Graph x={X} y={Y} title="The second site's first year: cash each month and the running balance" desc="Bars show each month's cash in or out; early months are negative. A line shows the bank balance falling to a low point, then recovering. A dashed line marks the overdraft limit.">
        <HLine y={0} color={INK.muted} dashed={false} />
        <HLine y={-limit} color={INK.third} label="Overdraft limit" />
        {r.months.map((m) => <Bar key={m.month} x0={m.month - 0.7} x1={m.month - 0.3} y0={0} y1={m.net} fill={m.net < 0 ? "rgba(225,29,72,0.5)" : "rgba(16,185,129,0.5)"} />)}
        <Curve f={line} from={0} to={12} color={INK.demand} />
        <Dot x={r.lowestMonth} y={r.lowest} color={over ? "#e11d48" : INK.demand} r={6} />
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Lowest balance: <strong>{$0(r.lowest)}</strong>, {r.lowestMonth === 0 ? "on opening day" : `at the end of month ${r.lowestMonth}`}. {over ? <strong>Below the overdraft limit by {$0(-limit - r.lowest)}: the cash runs out.</strong> : "Within the overdraft limit."}</Key>
        <Key color="#e11d48">Months losing cash: {r.firstPositive ? r.firstPositive - 1 : 12}. Break-even is {$0(breakEvenMonth)} of sales a month; a full month is {$0(RUNWAY.fullMonth)}.</Key>
        <Key color={INK.supply}>To stay inside the limit with this ramp-up, set aside at least <strong>{$0(Math.max(0, start - r.lowest - limit))}</strong>.</Key>
      </ul>
      <p className="text-xs text-stone-500">Sales start at {pc(RUNWAY.startShare, 0)} of a full month and rise in a straight line. {pc(RUNWAY.ratio, 0)} contribution margin, {$0(RUNWAY.fixedMonth)} of fixed cash costs a month and {$0(RUNWAY.opening)} spent before opening (Part 2&apos;s forecasts; the opening spend is assumed). The fit-out is paid separately. GST and tax timing left out.</p>
    </Box>
  );
}
