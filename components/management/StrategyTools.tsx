"use client";

import { useState } from "react";
import { Curve, Dot, Graph, INK, Key, Slider, Tag, VLine, money } from "@/components/economics/graph";
import { FORCES, GROWTH, RISKS, SCENARIOS, SURVIVAL, Y2, growthResult, scenarioResult } from "@/data/management/strategy";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
const $0 = (n: number) => money(n, 0);
const pc = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
const signed = (n: number) => (n < 0 ? `a loss of ${$0(-n)}` : $0(n));
const k$ = (n: number) => `${Math.round(n / 1000)}k`;

/* ───────────── the five forces ───────────── */

const TOWN: Record<string, number> = { rivals: 1, entrants: 2, substitutes: 3, buyers: 2, suppliers: 2 };
const STRENGTH = ["", "weak", "mild", "moderate", "strong", "very strong"];

export function FiveForcesTool() {
  const [r, setR] = useState<Record<string, number>>(Object.fromEntries(FORCES.map((f) => [f.key, f.rating])));
  const street = FORCES.every((f) => r[f.key] === f.rating), town = FORCES.every((f) => r[f.key] === TOWN[f.key]);
  const avg = FORCES.reduce((s, f) => s + r[f.key], 0) / FORCES.length;
  const top = Math.max(...FORCES.map((f) => r[f.key]));
  const strongest = FORCES.filter((f) => r[f.key] === top).map((f) => f.name.toLowerCase());
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Setting">
        <button type="button" aria-pressed={street} onClick={() => setR(Object.fromEntries(FORCES.map((f) => [f.key, f.rating])))} className={toggle(street)}>Kōwhai&apos;s street</button>
        <button type="button" aria-pressed={town} onClick={() => setR({ ...TOWN })} className={toggle(town)}>The only café in a small town</button>
      </div>
      <div className="space-y-3">
        {FORCES.map((f) => (
          <div key={f.key}>
            <Slider label={f.name} value={r[f.key]} min={1} max={5} step={1} onChange={(v) => setR({ ...r, [f.key]: v })} fmt={(n) => `${n}/5 · ${STRENGTH[n]}`} />
            <div className="mt-1 h-2 rounded bg-stone-200" aria-hidden><div className="h-2 rounded" style={{ width: `${r[f.key] * 20}%`, background: r[f.key] >= 4 ? INK.third : r[f.key] >= 3 ? INK.supply : INK.demand }} /></div>
            <p className="mt-1 text-xs text-stone-500">{f.why}</p>
          </div>
        ))}
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.third}>Strongest: <strong>{strongest.join(" and ")}</strong> ({top}/5). Start there: what would weaken it?</Key>
        <Key color={INK.supply}>Average pressure: <strong>{avg.toFixed(1)}/5</strong>. {avg >= 3.5 ? "A tough market: profits above a normal return are hard to keep, so costs and loyalty matter." : avg >= 2.5 ? "A middling market: some room for a profit above normal, if the business has a real difference." : "A sheltered market: profits can stay above normal until something changes (a new entrant, a new substitute)."}</Key>
      </ul>
      <p className="text-xs text-stone-500">The ratings are judgements, assumed for teaching. The descriptions are for Kōwhai&apos;s street; move the sliders to try your own.</p>
    </Box>
  );
}

/* ───────────── growth options ───────────── */

export function GrowthTool() {
  const [key, setKey] = useState(GROWTH[0].key);
  const [sales, setSales] = useState<Record<string, number>>(Object.fromEntries(GROWTH.map((g) => [g.key, g.sales.start])));
  const o = GROWTH.find((g) => g.key === key)!;
  const s = sales[key];
  const r = growthResult(o, s);
  const profit = (x: number) => x * o.ratio - o.fixed;
  const lo = profit(o.sales.min), hi = profit(o.sales.max);
  const step = hi - lo > 150_000 ? 50_000 : hi - lo > 40_000 ? 10_000 : 5_000;
  const yMin = Math.floor(lo / step) * step, yMax = Math.ceil(hi / step) * step;
  const X = { min: o.sales.min, max: o.sales.max, label: "Extra sales a year ($)", ticks: Array.from({ length: 5 }, (_, i) => o.sales.min + ((o.sales.max - o.sales.min) * i) / 4), fmt: k$ };
  const Y = { min: yMin, max: yMax, label: "Extra profit a year ($)", ticks: Array.from({ length: Math.round((yMax - yMin) / step) + 1 }, (_, i) => yMin + i * step), fmt: k$ };
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Growth option">
        {GROWTH.map((g) => <button key={g.key} type="button" aria-pressed={g.key === key} onClick={() => setKey(g.key)} className={toggle(g.key === key)}>{g.name}</button>)}
      </div>
      <p className="text-sm text-stone-600">{o.note} <span className="font-semibold">Capacity:</span> {o.capacity}</p>
      <Slider label="Extra sales a year" value={s} min={o.sales.min} max={o.sales.max} step={o.sales.max > 200_000 ? 10_000 : 2_000} onChange={(v) => setSales({ ...sales, [key]: v })} fmt={$0} hint={`Forecast: ${$0(o.sales.start)}`} />
      <Graph x={X} y={Y} title={`${o.name}: extra profit at each level of extra sales`} desc="The line is extra contribution less the extra fixed costs. Below the break-even point it loses money.">
        <Curve f={() => 0} color={INK.muted} />
        <Curve f={profit} color={INK.demand} />
        {r.breakEven <= o.sales.max && r.breakEven >= o.sales.min && <><Dot x={r.breakEven} y={0} color={INK.supply} r={6} /><Tag x={r.breakEven} y={0} dy={20} anchor="middle" color={INK.supply}>Break-even</Tag></>}
        <VLine x={s} color={INK.third} />
        <Dot x={s} y={r.profit} color={INK.third} r={6} />
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Extra contribution: {$0(s)} × {pc(o.ratio)} = {$0(r.contribution)}; less extra fixed costs of {$0(o.fixed)} = <strong>{signed(r.profit)}</strong> a year.</Key>
        <Key color={INK.supply}>Break-even: {$0(o.fixed)} ÷ {pc(o.ratio)} = <strong>{$0(r.breakEven)}</strong> of extra sales{r.breakEven > o.sales.start ? ", more than the forecast" : ` (${pc(r.breakEven / o.sales.start, 0)} of the forecast)`}.</Key>
        <Key color={INK.third}>{Number.isFinite(r.payback) ? <>Pays back the {$0(o.invest)} up front in about <strong>{r.payback.toFixed(1)} years</strong>.</> : <>At these sales it never pays back the {$0(o.invest)} up front.</>}</Key>
      </ul>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[20rem] text-sm">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">If sales come in at…</th>{GROWTH.map((g) => <th key={g.key} className="py-1 pr-2 text-right">{g.name}</th>)}</tr></thead>
          <tbody>
            {[1, 0.5].map((f) => (
              <tr key={f} className="border-t border-stone-200">
                <td className="py-1 pr-2">{f === 1 ? "the forecast" : "half the forecast"}</td>
                {GROWTH.map((g) => { const p = growthResult(g, g.sales.start * f).profit; return <td key={g.key} className={cx("num py-1 pr-2 text-right font-semibold", p < 0 && "text-rose-700")}>{p < 0 ? `−${$0(-p)}` : $0(p)}</td>; })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-stone-500">All figures assumed. The fixed costs include depreciation on the money spent up front; payback is that money ÷ the extra profit a year, ignoring interest and the time value of money.</p>
    </Box>
  );
}

/* ───────────── scenarios and the risk register ───────────── */

export function ScenariosTool() {
  const [key, setKey] = useState("base");
  const sc = SCENARIOS.find((s) => s.key === key)!;
  const [salesPct, setSalesPct] = useState(sc.sales * 100);
  const [points, setPoints] = useState(sc.ratioPoints * 100);
  const pickScenario = (k: string) => { const s = SCENARIOS.find((x) => x.key === k)!; setKey(k); setSalesPct(s.sales * 100); setPoints(s.ratioPoints * 100); };
  const r = scenarioResult({ ...sc, sales: salesPct / 100, ratioPoints: points / 100 });
  const lossAt = (r.breakEven / Y2.sales - 1);
  const sorted = [...RISKS].sort((a, b) => b.likelihood * b.impact - a.likelihood * a.impact);
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Scenario">
        {SCENARIOS.map((s) => <button key={s.key} type="button" aria-pressed={s.key === key} onClick={() => pickScenario(s.key)} className={toggle(s.key === key)}>{s.name}</button>)}
      </div>
      <p className="text-sm text-stone-600">{sc.story}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Sales change on year 2" value={salesPct} min={-25} max={20} step={1} onChange={setSalesPct} fmt={(n) => `${n > 0 ? "+" : ""}${n}%`} />
        <Slider label="Change in contribution margin" value={points} min={-6} max={3} step={0.5} onChange={setPoints} fmt={(n) => `${n > 0 ? "+" : ""}${n} points`} />
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Sales {$0(r.sales)} × {pc(r.ratio)} = contribution {$0(r.contribution)}; less fixed costs {$0(r.fixed)}{sc.extraFixed ? ` (including ${$0(sc.extraFixed)} for the extra barista)` : ""} = profit <strong>{signed(r.profit)}</strong> (year 2: {$0(Y2.profit)}).</Key>
        <Key color={INK.supply}>Break-even: <strong>{$0(r.breakEven)}</strong>. Margin of safety: <strong>{pc(r.marginOfSafetyRatio)}</strong>.</Key>
        <Key color={INK.third}>With this margin and these fixed costs, Kōwhai makes a loss if sales fall more than <strong>{pc(-lossAt, 0)}</strong> below year 2&apos;s.</Key>
      </ul>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[18rem] text-sm">
          <caption className="pb-1 text-left text-sm font-semibold">The risk register, highest score first</caption>
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Risk</th><th className="py-1 pr-2 text-right">Likely</th><th className="py-1 pr-2 text-right">Impact</th><th className="py-1 text-right">Score</th></tr></thead>
          <tbody>
            {sorted.map((x) => {
              const score = x.likelihood * x.impact;
              return (
                <tr key={x.risk} className="border-t border-stone-200 align-top">
                  <td className="py-1.5 pr-2"><span className="font-medium">{x.risk}</span><span className="block text-xs text-stone-500">{x.response}</span></td>
                  <td className="num py-1.5 pr-2 text-right">{x.likelihood}</td>
                  <td className="num py-1.5 pr-2 text-right">{x.impact}</td>
                  <td className="num py-1.5 text-right"><span className={cx("rounded px-1.5 font-bold", score >= 10 ? "bg-rose-100 text-rose-800" : score >= 6 ? "bg-amber-100 text-amber-800" : "bg-stone-200 text-stone-700")}>{score}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-stone-500">Starting point: year 2&apos;s actual results from the books (sales {$0(Y2.sales)}, margin {pc(Y2.ratio)}, fixed costs {$0(Y2.fixed)}). Fixed costs rise 3% for inflation in every scenario. The scenarios and risk ratings (1 to 5) are assumed.</p>
    </Box>
  );
}

/* ───────────── business survival ───────────── */

const along = (vals: number[]) => (t: number) => {
  const pts = [100, ...vals];
  const i = Math.min(Math.floor(t), pts.length - 2);
  return pts[i] + (pts[i + 1] - pts[i]) * (t - i);
};

export function SurvivalTool() {
  const [year, setYear] = useState(5);
  const hosp = SURVIVAL.hospitality[year - 1], all = SURVIVAL.all[year - 1];
  const X = { min: 0, max: 10, label: "Years after starting", ticks: [0, 2, 4, 6, 8, 10] };
  const Y = { min: 0, max: 100, label: "Still operating (%)", ticks: [0, 25, 50, 75, 100] };
  return (
    <Box>
      <Slider label="Years after starting" value={year} min={1} max={10} step={1} onChange={setYear} fmt={(n) => `${n} year${n === 1 ? "" : "s"}`} />
      <Graph x={X} y={Y} title="How many NZ businesses born in 2015 were still operating" desc="Two lines falling from 100% at the start: all industries, and accommodation and food services. Hospitality starts slightly higher and ends lower.">
        <Curve f={along(SURVIVAL.all)} color={INK.demand} label="All industries" labelAt={7.2} />
        <Curve f={along(SURVIVAL.hospitality)} color={INK.supply} label="Hospitality" labelAt={2.6} />
        <VLine x={year} color={INK.muted} />
        <Dot x={year} y={all} color={INK.demand} r={6} />
        <Dot x={year} y={hosp} color={INK.supply} r={6} />
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.supply}>Accommodation and food services: <strong>{hosp}%</strong> still operating after {year} year{year === 1 ? "" : "s"}. Out of 100 new cafés, about {hosp} left, {100 - hosp} closed.</Key>
        <Key color={INK.demand}>All industries: <strong>{all}%</strong>.</Key>
        <Key color={INK.muted}>Closed isn&apos;t the same as failed: some owners sold, retired or moved on, and a sold business can count as a closure.</Key>
      </ul>
      <p className="text-xs text-stone-500">Source: Stats NZ, New Zealand business demography statistics: At February 2025, Table 11 (enterprises born in 2015, measured each February 2016–2025; provisional). The cohort lived through COVID-19.</p>
    </Box>
  );
}

/* ───────────── spotting a fad ───────────── */

const CHECKS = [
  { key: "evidence", q: "Is there evidence beyond success stories (a comparison or a test)?" },
  { key: "seller", q: "Is the evidence from someone who doesn't profit from selling it?" },
  { key: "setting", q: "Does it say where it works and where it doesn't?" },
  { key: "how", q: "Can you say how it would change what happens in your business?" },
  { key: "small", q: "Can you try it small, cheaply, and undo it?" },
  { key: "measure", q: "Have you decided how you'll know if it worked?" },
] as const;
type CheckKey = (typeof CHECKS)[number]["key"];
const IDEAS: { name: string; about: string; yes: CheckKey[] }[] = [
  { name: "The consultant's system", about: "A \"proven six-step Service Excellence System\" for $4,000, with testimonials from twelve cafés.", yes: [] },
  { name: "Stable rosters", about: "Give staff their shifts two weeks ahead, with a core set of the same shifts each week (Part 5).", yes: ["evidence", "seller", "setting", "how", "small", "measure"] },
  { name: "A balanced scorecard", about: "A four-perspective scorecard with targets for each, recommended in a business book.", yes: ["setting", "how", "small"] },
  { name: "A personality test for hiring", about: "An app that sorts candidates into 16 types and says which type makes the best barista.", yes: ["small"] },
];

export function FadCheckTool() {
  const [idea, setIdea] = useState(0);
  const [yes, setYes] = useState<Set<CheckKey>>(new Set(IDEAS[0].yes));
  const choose = (i: number) => { setIdea(i); setYes(new Set(IDEAS[i].yes)); };
  const flip = (k: CheckKey) => { const n = new Set(yes); if (n.has(k)) n.delete(k); else n.add(k); setYes(n); };
  const score = yes.size;
  const cheap = yes.has("small"), measured = yes.has("measure");
  const verdict = score >= 5 ? "Good grounds to adopt it, and still measure the result."
    : score >= 3 ? (cheap ? "Worth a small, time-limited trial, with the measure decided first." : "Promising but unproven, and costly to try: wait for better evidence or find a smaller way to test it.")
    : cheap ? "Weak grounds. If it's cheap and reversible, a small trial is all it deserves." : "Weak grounds and costly to try: don't bet the business on it.";
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Idea">
        {IDEAS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === idea} onClick={() => choose(i)} className={toggle(i === idea)}>{x.name}</button>)}
      </div>
      <p className="text-sm text-stone-600">{IDEAS[idea].about}</p>
      <ul className="space-y-2">
        {CHECKS.map((c) => (
          <li key={c.key}>
            <label className="flex cursor-pointer items-start gap-2 text-[15px] leading-snug">
              <input type="checkbox" checked={yes.has(c.key)} onChange={() => flip(c.key)} className="mt-1 h-4 w-4 accent-stone-800" />
              <span>{c.q}</span>
            </label>
          </li>
        ))}
      </ul>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={score >= 5 ? INK.demand : score >= 3 ? INK.supply : INK.third}>Passes <strong>{score} of 6</strong> checks. {verdict}</Key>
        {!measured && <Key color={INK.muted}>Whatever you decide, pick the measure before you start (Part 6), so you can tell whether it worked.</Key>}
      </ul>
      <p className="text-xs text-stone-500">The ticks for each example are a judgement based on this course&apos;s evidence; change them to try your own idea.</p>
    </Box>
  );
}
