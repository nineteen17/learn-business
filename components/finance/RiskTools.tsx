"use client";

import { useState } from "react";
import { Curve, Dot, Graph, HLine, INK, Key, Slider, Tag, VLine } from "@/components/economics/graph";
import { BUILD_UP, ONE_SHARE, SERIES, diversificationFloor, growth, portfolioSd, slice, stats, type SeriesKey } from "@/data/finance/risk";
import { FIRST_YEAR, LAST_YEAR } from "@/data/finance/returns";
import { OWNERS_RATE, siteCashFlows } from "@/data/finance/kowhai";
import { irr, npv } from "@/lib/finance/tvm";
import { $0, Box, axis, pc } from "./kit";

const COLOURS: Record<SeriesKey, string> = { shares: INK.demand, bonds: INK.supply, cash: INK.third };

/* ───────────── a century of returns ───────────── */

/** log-scale ticks: 1, 2, 5, 10, 20, 50… within the range, thinned to about six */
function logTicks(lo: number, hi: number) {
  const out: number[] = [];
  for (let e = Math.floor(Math.log10(lo)) - 1; e <= Math.ceil(Math.log10(hi)) + 1; e++) for (const m of [1, 2, 5]) out.push(m * 10 ** e);
  const inside = out.filter((v) => v >= lo && v <= hi);
  const step = Math.ceil(inside.length / 6);
  return inside.filter((_, i) => i % step === 0);
}
const dollars = (v: number) => (v >= 1000 ? `$${Math.round(v / 1000)}k` : v >= 1 ? `$${+v.toFixed(v < 10 ? 1 : 0)}` : `${Math.round(v * 100)}c`);

export function HistoryTool() {
  const [from, setFrom] = useState(FIRST_YEAR);
  const [to, setTo] = useState(LAST_YEAR);
  const end = Math.max(to, from);
  const lines = (Object.keys(SERIES) as SeriesKey[]).map((k) => ({ k, g: growth(slice(k, from, end)), s: stats(slice(k, from, end), from) }));
  const all = lines.flatMap((l) => l.g);
  const lo = Math.min(...all) * 0.9, hi = Math.max(...all) * 1.6;
  const ticks = logTicks(lo, hi);
  const Y = { min: Math.log10(lo), max: Math.log10(hi), label: "What $1 grew to (log scale)", ticks: ticks.map(Math.log10), fmt: (n: number) => dollars(10 ** n) };
  const X = { min: from, max: end + 1, label: "Start of year", ticks: axis(from, end + 1, 5).ticks.filter((t) => Number.isInteger(t) && t >= from && t <= end + 1), fmt: (n: number) => `${n}` };
  const path = (g: number[]) => (t: number) => {
    const i = Math.min(Math.floor(t - from), g.length - 2);
    const a = Math.log10(g[i]), b = Math.log10(g[i + 1]);
    return a + (b - a) * (t - from - i);
  };
  const sh = lines[0].s;
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="From the start of" value={from} min={FIRST_YEAR} max={LAST_YEAR} step={1} onChange={(v) => { setFrom(v); if (to < v) setTo(v); }} fmt={(n) => `${n}`} />
        <Slider label="To the end of" value={end} min={from} max={LAST_YEAR} step={1} onChange={setTo} fmt={(n) => `${n}`} />
      </div>
      <Graph x={X} y={Y} title={`What $1 grew to, ${from}–${end}`} desc="Three lines start at $1. Shares climb highest but with deep falls; bonds and cash climb steadily and more slowly. The vertical scale is logarithmic: each step up multiplies the value.">
        <HLine y={0} color={INK.muted} dashed={false} />
        {lines.map((l) => <Curve key={l.k} f={path(l.g)} color={COLOURS[l.k]} />)}
        {lines.map((l) => <Tag key={`t${l.k}`} x={end + 1} y={Math.log10(l.g.at(-1)!)} anchor="end" dx={-4} color={COLOURS[l.k]}>{dollars(l.g.at(-1)!)}</Tag>)}
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        {lines.map((l) => (
          <Key key={l.k} color={COLOURS[l.k]}><strong>{SERIES[l.k].label}</strong> ({SERIES[l.k].note}): $1 → <strong>{dollars(l.g.at(-1)!)}</strong>; {pc(l.s.geometric)} a year compounded, average {pc(l.s.mean)}, standard deviation {pc(l.s.sd)}.</Key>
        ))}
      </ul>
      <p className="text-sm text-stone-600">Shares lost money in {sh.negative} of these {sh.years} years. Worst: {sh.worstYear} ({pc(sh.worst)}). Best: {sh.bestYear} ({pc(sh.best)}).</p>
      <p className="text-xs text-stone-500">US returns before inflation and tax, from Damodaran (NYU Stern), {FIRST_YEAR}–{LAST_YEAR}. Past returns don&apos;t predict future ones.</p>
    </Box>
  );
}

/* ───────────── diversification ───────────── */

export function DiversifyTool() {
  const [sd, setSd] = useState(ONE_SHARE.sd * 100);
  const [rho, setRho] = useState(ONE_SHARE.rho);
  const [n, setN] = useState(10);
  const [crash, setCrash] = useState(false);
  const s = sd / 100, r = crash ? Math.max(rho, ONE_SHARE.crashRho) : rho;
  const X = { min: 1, max: 50, label: "Number of holdings (equal amounts in each)", ticks: [1, 10, 20, 30, 40, 50] };
  const Y = { min: 0, max: Math.ceil(sd / 10) * 0.1, label: "Risk (standard deviation)", ticks: Array.from({ length: Math.ceil(sd / 10) + 1 }, (_, i) => i / 10), fmt: (v: number) => `${Math.round(v * 100)}%` };
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Risk of one holding" value={sd} min={10} max={60} step={5} onChange={setSd} fmt={(v) => `${v}%`} />
        <Slider label="Correlation between them" value={rho} min={0} max={1} step={0.05} onChange={setRho} fmt={(v) => v.toFixed(2)} />
        <Slider label="Holdings" value={n} min={1} max={50} step={1} onChange={setN} fmt={(v) => `${v}`} />
      </div>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={crash} onChange={(e) => setCrash(e.target.checked)} className="h-4 w-4 accent-stone-800" />
        In a crash (correlation rises to at least {ONE_SHARE.crashRho})
      </label>
      <Graph x={X} y={Y} title="Risk falls as holdings are added, towards a floor" desc="A curve falls steeply from the risk of one holding, then flattens towards a horizontal floor line: the market risk that can't be diversified away.">
        <HLine y={diversificationFloor(s, r)} color={INK.third} label="Market risk: the floor" />
        {crash && <Curve f={(k) => portfolioSd(s, rho, k)} from={1} to={50} color={INK.muted} dashed />}
        <Curve f={(k) => portfolioSd(s, r, k)} from={1} to={50} color={INK.demand} />
        <VLine x={n} color={INK.muted} />
        <Dot x={n} y={portfolioSd(s, r, n)} color={INK.demand} r={6} />
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>With {n} holding{n === 1 ? "" : "s"}: risk <strong>{pc(portfolioSd(s, r, n))}</strong>, against {pc(s, 0)} for one.</Key>
        <Key color={INK.third}>The floor, √correlation × one holding&apos;s risk = <strong>{pc(diversificationFloor(s, r))}</strong>: no number of holdings gets below it.</Key>
        {crash && <Key color={INK.muted}>Dashed: the same holdings in normal times ({pc(portfolioSd(s, rho, n))} at {n}). In a crash, more of the risk is shared, so spreading helps less.</Key>}
      </ul>
      <p className="text-xs text-stone-500">Assumes every holding has the same risk and the same correlation with every other: a simplification that shows the shape. Example figures.</p>
    </Box>
  );
}

/* ───────────── what return should the owners want? ───────────── */

export function RequiredTool() {
  const [safe, setSafe] = useState(BUILD_UP.safe * 100);
  const [share, setShare] = useState(+(BUILD_UP.sharePremium * 100).toFixed(1));
  const [small, setSmall] = useState(BUILD_UP.smallPremium * 100);
  const total = (safe + share + small) / 100;
  const flows = siteCashFlows().flows;
  const value = npv(total, flows), siteIrr = irr(flows);
  const parts = [
    { label: "Safe rate", v: safe, cls: "bg-sky-300" },
    { label: "Share premium", v: share, cls: "bg-amber-400" },
    { label: "Small & hard to sell", v: small, cls: "bg-rose-400" },
  ];
  const scale = 25;
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Safe rate (term deposit)" value={safe} min={0} max={8} step={0.25} onChange={setSafe} fmt={(v) => `${v}%`} />
        <Slider label="Premium for share-market risk" value={share} min={0} max={10} step={0.1} onChange={setShare} fmt={(v) => `${v.toFixed(1)}%`} />
        <Slider label="Premium for small and hard to sell" value={small} min={0} max={10} step={0.5} onChange={setSmall} fmt={(v) => `${v}%`} />
      </div>
      <div>
        <div className="relative flex h-9 overflow-hidden rounded-lg bg-stone-200 text-xs font-semibold" role="img" aria-label={`Required return ${pc(total)}, built from ${parts.map((p) => `${p.label} ${p.v}%`).join(", ")}`}>
          {parts.map((p) => <div key={p.label} className={`${p.cls} flex items-center justify-center overflow-hidden whitespace-nowrap`} style={{ width: `${(p.v / scale) * 100}%` }}>{p.v >= 2 ? `${+p.v.toFixed(2)}%` : ""}</div>)}
          <div className="absolute inset-y-0 border-l-2 border-dashed border-stone-800" style={{ left: `${(OWNERS_RATE * 100 / scale) * 100}%` }} />
          <div className="absolute inset-y-0 border-l-2 border-stone-800" style={{ left: `${Math.min(siteIrr * 100 / scale, 1) * 100}%` }} />
        </div>
        <div className="mt-1 flex justify-between text-xs text-stone-500"><span>0%</span><span>{scale}%</span></div>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-600">
          {parts.map((p) => <li key={p.label} className="flex items-center gap-1.5"><span className={`inline-block h-3 w-3 rounded ${p.cls}`} />{p.label}</li>)}
          <li>┆ the {pc(OWNERS_RATE, 0)} used in Part 2</li>
          <li>│ the second site&apos;s IRR, {pc(siteIrr)}</li>
        </ul>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Required return: {safe}% + {share.toFixed(1)}% + {small}% = <strong>{pc(total)}</strong>.</Key>
        <Key color={value >= 0 ? INK.supply : INK.third}>The second site&apos;s NPV at {pc(total)}: <strong>{$0(value)}</strong>. {value >= 0 ? "Still worth doing." : "No longer worth doing at this rate."}</Key>
      </ul>
      <p className="text-xs text-stone-500">The share premium starts at the long-run US figure (shares over cash, compounded, 1928–2025). The small-business premium is a judgement: valuers&apos; figures vary widely.</p>
    </Box>
  );
}
