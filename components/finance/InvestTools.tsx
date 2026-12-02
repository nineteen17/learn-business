"use client";

import { useState } from "react";
import { Area, Curve, Dot, Graph, HLine, INK, Key, Slider, Tag, VLine, money } from "@/components/economics/graph";
import { CATERING, OWNERS_RATE, POPUP, SITE, siteCashFlows } from "@/data/finance/kowhai";
import { tornado } from "@/data/finance/investment";
import { cumulative, discountedPayback, irr, irrs, npv, payback, profitabilityIndex } from "@/lib/finance/tvm";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
const $0 = (n: number) => (n < 0 ? `−${money(-n, 0)}` : money(n, 0));
const pc = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
const k$ = (n: number) => (Math.abs(n) >= 1000 ? `${n < 0 ? "−" : ""}${+(Math.abs(n) / 1000).toFixed(1)}k` : `${Math.round(n)}`);
function axis(lo: number, hi: number, n = 5) {
  const raw = (hi - lo) / n || 1;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw)!;
  const min = Math.floor(lo / step) * step, max = Math.ceil(hi / step) * step;
  return { min, max, ticks: Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => min + i * step) };
}
const Bar = ({ x0, x1, y0, y1, fill }: { x0: number; x1: number; y0: number; y1: number; fill: string }) => <Area points={[[x0, y0], [x1, y0], [x1, y1], [x0, y1]]} fill={fill} />;
/** a running total drawn as straight steps between year ends (cash assumed to arrive evenly through each year) */
const piecewise = (vals: number[]) => (t: number) => {
  const i = Math.min(Math.floor(t), vals.length - 2);
  return vals[i] + (vals[i + 1] - vals[i]) * (t - i);
};
const YEARS_X = { min: 0, max: 10, label: "Years from today", ticks: [0, 2, 4, 6, 8, 10], fmt: (n: number) => `${n}` };

/* ───────────── payback ───────────── */

export function PaybackTool() {
  const [cutoff, setCutoff] = useState(3);
  const flows = siteCashFlows().flows;
  const plain = cumulative(flows), disc = cumulative(flows, OWNERS_RATE);
  const pb = payback(flows), dpb = discountedPayback(OWNERS_RATE, flows);
  const Y = axis(Math.min(...plain), Math.max(...plain));
  return (
    <Box>
      <Slider label="Payback cut-off (must pay back within)" value={cutoff} min={1} max={10} step={0.5} onChange={setCutoff} fmt={(n) => `${n} years`} />
      <Graph x={YEARS_X} y={{ ...Y, label: "Running total of cash ($)", fmt: k$ }} title="The second site's running total of cash" desc="Two lines start below zero at the cost of the site and climb as cash comes in. The plain line crosses zero first; the discounted line, later.">
        <HLine y={0} color={INK.muted} dashed={false} />
        <Curve f={piecewise(plain)} color={INK.demand} label="Plain" labelAt={8.6} />
        <Curve f={piecewise(disc)} color={INK.supply} label="Discounted" labelAt={8.2} />
        <VLine x={cutoff} color={INK.third} label="Cut-off" />
        <Dot x={pb} y={0} color={INK.demand} r={6} />
        {dpb <= 10 && <Dot x={dpb} y={0} color={INK.supply} r={6} />}
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Payback: <strong>{pb.toFixed(1)} years</strong>. {pb <= cutoff ? "Within the cut-off: accept." : "Longer than the cut-off: payback says reject."}</Key>
        <Key color={INK.supply}>Discounted payback at {pc(OWNERS_RATE, 0)}: <strong>{dpb.toFixed(1)} years</strong>. Always longer, because later dollars count for less.</Key>
        <Key color={INK.third}>Either way, the cash after the cut-off is ignored. By year 10 the plain total is {$0(plain.at(-1)!)}, and the NPV is {$0(npv(OWNERS_RATE, flows))}.</Key>
      </ul>
      <p className="text-xs text-stone-500">The second site&apos;s cash after tax, assumed (see the NPV topic for every line). Cash is assumed to arrive evenly through each year.</p>
    </Box>
  );
}

/* ───────────── NPV ───────────── */

export function NpvTool() {
  const [rate, setRate] = useState(OWNERS_RATE * 100);
  const [scale, setScale] = useState(100);
  const r = rate / 100;
  const flows = siteCashFlows({ salesScale: scale / 100 }).flows;
  const pvs = flows.map((c, t) => c / Math.pow(1 + r, t));
  const value = pvs.reduce((s, x) => s + x, 0);
  const Y = axis(Math.min(...flows), Math.max(...flows));
  const X = { min: -0.6, max: 10.6, label: "Year", ticks: [0, 2, 4, 6, 8, 10], fmt: (n: number) => `${n}` };
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Required return (discount rate)" value={rate} min={0} max={30} step={0.5} onChange={setRate} fmt={(n) => `${n}%`} />
        <Slider label="Sales against the forecast" value={scale} min={60} max={130} step={5} onChange={setScale} fmt={(n) => `${n}%`} />
      </div>
      <Graph x={X} y={{ ...Y, label: "Dollars", fmt: k$ }} title="The second site: each year's cash, and what it's worth today" desc="Grey bars are each year's cash flow; orange bars beside them are the same cash discounted to today. The later the year, the more the orange bar shrinks.">
        <HLine y={0} color={INK.muted} dashed={false} />
        {flows.map((c, t) => <Bar key={`c${t}`} x0={t - 0.4} x1={t} y0={0} y1={c} fill="rgba(168,162,158,0.5)" />)}
        {pvs.map((c, t) => <Bar key={`p${t}`} x0={t} x1={t + 0.4} y0={0} y1={c} fill={c < 0 ? "rgba(225,29,72,0.55)" : "rgba(217,119,6,0.65)"} />)}
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key fill="rgba(217,119,6,0.65)">Years 1–10, discounted at {rate}%: worth <strong>{$0(value - pvs[0])}</strong> today.</Key>
        <Key fill="rgba(225,29,72,0.55)">Less the cost today: {$0(-flows[0])}.</Key>
        <Key color={value >= 0 ? INK.demand : INK.third}>NPV = <strong>{$0(value)}</strong>. {value >= 0 ? `Positive: it earns more than ${rate}%, so it adds value.` : `Negative: it earns less than ${rate}%.`}</Key>
      </ul>
      <details className="text-sm">
        <summary className="cursor-pointer font-semibold">Every year&apos;s cash flow</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[22rem]">
            <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Year</th><th className="py-1 pr-2 text-right">Cash</th><th className="py-1 pr-2 text-right">÷ (1 + r)ᵗ</th><th className="py-1 text-right">Worth today</th></tr></thead>
            <tbody>{flows.map((c, t) => <tr key={t} className="border-t border-stone-200"><td className="py-1 pr-2">{t}</td><td className="num py-1 pr-2 text-right">{$0(c)}</td><td className="num py-1 pr-2 text-right">{Math.pow(1 + r, t).toFixed(3)}</td><td className="num py-1 text-right">{$0(pvs[t])}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
      <p className="text-xs text-stone-500">Assumed forecasts: {pc(SITE.ratio, 0)} contribution margin, {$0(SITE.fixedCash)} a year of cash costs, tax at 28% after {$0(SITE.depreciation)} of depreciation, sales ramping up over two years, and {$0(SITE.workingCapital)} of stock and float returned in year 10.</p>
    </Box>
  );
}

/* ───────────── IRR and the NPV profile ───────────── */

export function IrrTool() {
  const [which, setWhich] = useState<"site" | "popup">("site");
  const flows = which === "site" ? siteCashFlows().flows : POPUP.flows;
  const roots = irrs(flows, -0.5, 5);
  const maxR = which === "site" ? 0.4 : 5;
  const f = (x: number) => npv(x, flows);
  const samples = Array.from({ length: 81 }, (_, i) => f((maxR * i) / 80));
  const Y = axis(Math.min(...samples), Math.max(...samples));
  const X = { min: 0, max: maxR, label: "Discount rate", ticks: which === "site" ? [0, 0.1, 0.2, 0.3, 0.4] : [0, 1, 2, 3, 4, 5], fmt: (n: number) => `${Math.round(n * 100)}%` };
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Project">
        <button type="button" aria-pressed={which === "site"} onClick={() => setWhich("site")} className={toggle(which === "site")}>The second site</button>
        <button type="button" aria-pressed={which === "popup"} onClick={() => setWhich("popup")} className={toggle(which === "popup")}>Festival pop-up</button>
      </div>
      <p className="text-sm text-stone-600">Cash flows: {flows.map((c) => $0(c)).join(", ")}.</p>
      <Graph x={X} y={{ ...Y, label: "NPV ($)", fmt: k$ }} title="NPV at each discount rate (the NPV profile)" desc="The NPV line falls as the discount rate rises. Where it crosses zero is the IRR.">
        <HLine y={0} color={INK.muted} dashed={false} />
        <Curve f={f} color={INK.demand} />
        {roots.filter((x) => x >= 0 && x <= maxR).map((x) => <g key={x}><Dot x={x} y={0} color={INK.supply} r={6} /><Tag x={x} y={0} dy={22} anchor="middle" color={INK.supply}>IRR {pc(x, 0)}</Tag></g>)}
        {which === "site" && <VLine x={OWNERS_RATE} color={INK.third} label={`Required ${pc(OWNERS_RATE, 0)}`} />}
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        {which === "site" ? <>
          <Key color={INK.supply}>IRR = <strong>{pc(irr(flows))}</strong>: at this rate the NPV is zero.</Key>
          <Key color={INK.third}>At the required {pc(OWNERS_RATE, 0)}, below the IRR, the NPV is positive ({$0(f(OWNERS_RATE))}). IRR and NPV agree: take it.</Key>
        </> : <>
          <Key color={INK.supply}>Two IRRs: <strong>{roots.map((x) => pc(x, 0)).join(" and ")}</strong>. The cash flows change sign twice (cost, cash, cost).</Key>
          <Key color={INK.third}>The NPV is positive only between them. At {pc(OWNERS_RATE, 0)} it&apos;s {$0(f(OWNERS_RATE))}: a loss. Use the NPV.</Key>
        </>}
      </ul>
      <p className="text-xs text-stone-500">All figures assumed.</p>
    </Box>
  );
}

/* ───────────── comparing two projects ───────────── */

export function CompareTool() {
  const [rate, setRate] = useState(OWNERS_RATE * 100);
  const site = siteCashFlows().flows, cat = CATERING.flows;
  const r = rate / 100;
  const fs = (x: number) => npv(x, site), fc = (x: number) => npv(x, cat);
  const cross = irrs(site.map((c, t) => c - (cat[t] ?? 0)), 0, 1)[0];
  const Y = axis(Math.min(fs(0.6), fc(0.6)), fs(0));
  const X = { min: 0, max: 0.6, label: "Discount rate", ticks: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6], fmt: (n: number) => `${Math.round(n * 100)}%` };
  const better = fs(r) > fc(r) ? "the second site" : "more catering";
  return (
    <Box>
      <Slider label="Required return" value={rate} min={0} max={60} step={1} onChange={setRate} fmt={(n) => `${n}%`} />
      <Graph x={X} y={{ ...Y, label: "NPV ($)", fmt: k$ }} title="Two projects' NPV profiles" desc="The second site's NPV starts much higher but falls steeply; catering's starts low and falls slowly. They cross at about 19%.">
        <HLine y={0} color={INK.muted} dashed={false} />
        <Curve f={fs} color={INK.demand} label="Second site" labelAt={0.05} />
        <Curve f={fc} color={INK.supply} label="Catering" labelAt={0.42} />
        {cross !== undefined && <><Dot x={cross} y={fs(cross)} color={INK.text} r={5} /><Tag x={cross} y={fs(cross)} dx={8} dy={-10} color={INK.text}>Cross {pc(cross, 0)}</Tag></>}
        <VLine x={r} color={INK.third} />
        <Dot x={r} y={fs(r)} color={INK.demand} r={6} />
        <Dot x={r} y={fc(r)} color={INK.supply} r={6} />
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Second site: NPV <strong>{$0(fs(r))}</strong>, IRR {pc(irr(site), 0)}, profitability index {profitabilityIndex(r, site).toFixed(2)}.</Key>
        <Key color={INK.supply}>More catering: NPV <strong>{$0(fc(r))}</strong>, IRR {pc(irr(cat), 0)}, profitability index {profitabilityIndex(r, cat).toFixed(2)}.</Key>
        <Key color={INK.third}>At {rate}%, if only one can be done, choose <strong>{better}</strong> (the higher NPV), even though catering always has the higher IRR. If both can be done and both NPVs are positive, do both.</Key>
      </ul>
      <p className="text-xs text-stone-500">Catering: {$0(CATERING.invest)} of equipment, {$0(CATERING.cash)} a year after tax for {CATERING.years} years (assumed, from Management&apos;s growth option).</p>
    </Box>
  );
}

/* ───────────── sensitivity (tornado) ───────────── */

export function TornadoTool() {
  const [range, setRange] = useState(20);
  const rows = tornado(range / 100);
  const base = npv(OWNERS_RATE, siteCashFlows().flows);
  const lo = Math.min(...rows.map((r) => Math.min(r.lowNpv, r.highNpv)), 0), hi = Math.max(...rows.map((r) => Math.max(r.lowNpv, r.highNpv)));
  const at = (v: number) => ((v - lo) / (hi - lo)) * 100;
  return (
    <Box>
      <Slider label="Sales range (low and high case)" value={range} min={5} max={40} step={5} onChange={setRange} fmt={(n) => `±${n}%`} />
      <div className="space-y-3" role="img" aria-label="Tornado chart: how far the NPV moves for each input">
        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] text-xs font-semibold text-stone-500 sm:grid-cols-[10rem_minmax(0,1fr)]">
          <span />
          <span className="relative h-4"><span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${at(base)}%` }}>Base {$0(base)}</span></span>
        </div>
        {rows.map((r) => {
          const a = Math.min(r.lowNpv, r.highNpv), b = Math.max(r.lowNpv, r.highNpv);
          return (
            <div key={r.key} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center text-sm sm:grid-cols-[10rem_minmax(0,1fr)]">
              <div className="pr-2 font-semibold leading-tight">{r.label}<span className="block text-xs font-normal text-stone-500">{r.low} to {r.high}</span></div>
              <div className="relative h-7">
                <div className="absolute inset-y-0 rounded-l bg-rose-300/80" style={{ left: `${at(a)}%`, width: `${at(base) - at(a)}%` }} />
                <div className="absolute inset-y-0 rounded-r bg-sky-400/70" style={{ left: `${at(base)}%`, width: `${at(b) - at(base)}%` }} />
                <div className="absolute -inset-y-1.5 border-l-2 border-dashed border-stone-500" style={{ left: `${at(base)}%` }} aria-hidden />
                {lo < 0 && <div className="absolute -inset-y-1.5 border-l border-rose-500" style={{ left: `${at(0)}%` }} aria-hidden />}
              </div>
            </div>
          );
        })}
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        {rows.map((r) => <li key={r.key} className="text-sm"><strong>{r.label}</strong>: {r.low} → <span className="num">{$0(r.lowNpv)}</span>; {r.high} → <span className="num">{$0(r.highNpv)}</span> (a swing of <span className="num">{$0(Math.abs(r.highNpv - r.lowNpv))}</span>)</li>)}
      </ul>
      <p className="text-xs text-stone-500">Each input is moved on its own; the others stay at the base case. Red: the bad case; blue: the good case. {lo < 0 ? "The thin red line is an NPV of zero." : ""} All forecasts and ranges assumed.</p>
    </Box>
  );
}
