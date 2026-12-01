"use client";

import { useState } from "react";
import { Curve, Dot, Graph, INK, Key, Slider, Tag, VLine, money } from "@/components/economics/graph";
import {
  DASHBOARD, HIRING_METHODS, KPIS, LEO_YEAR, REMAKE_COST, REPLACE, REPLACE_RATES, TRAINING, YEAR, type KpiKey,
} from "@/data/management/performance";
import { BOOKS, RATES, hourCost } from "@/data/management/kowhai";
import { STAFF_HOUR } from "@/data/management/operations";
import { nps, replacementCost, trainingPayback } from "@/lib/management/people";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
const $0 = (n: number) => money(n, 0);
const pc = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
const short = (ym: string) => new Date(`${ym}-01T00:00:00Z`).toLocaleString("en-NZ", { month: "short", timeZone: "UTC" });

/* ───────────── the dashboard ───────────── */

const fmtKpi = (fmt: "$" | "%" | "n", v: number) => (fmt === "$" ? (v < 100 ? money(v) : $0(v)) : fmt === "%" ? pc(v) : Math.round(v).toString());

function Spark({ k, at }: { k: KpiKey; at: number }) {
  const vals = DASHBOARD.map((d) => d.v[k]);
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const y = (v: number) => (hi === lo ? 12 : 22 - ((v - lo) / (hi - lo)) * 20);
  const x = (i: number) => 2 + (i / (vals.length - 1)) * 76;
  return (
    <svg viewBox="0 0 80 24" className="h-6 w-20" aria-hidden>
      <polyline points={vals.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={INK.muted} strokeWidth={1.5} />
      <circle cx={x(at)} cy={y(vals[at])} r={2.6} fill={INK.supply} />
    </svg>
  );
}

export function DashboardTool() {
  const [i, setI] = useState(DASHBOARD.findIndex((d) => d.ym === "2026-12"));
  const d = DASHBOARD[i], prev = DASHBOARD[i - 1];
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Month">
        {DASHBOARD.map((m, j) => <button key={m.ym} type="button" aria-pressed={j === i} onClick={() => setI(j)} className={toggle(j === i)}>{short(m.ym)}</button>)}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[21rem] text-[15px]">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">{d.name}: an average week</th><th className="py-1 pr-2 text-right">Value</th><th className="py-1 pr-2 text-right">vs last month</th><th className="py-1">Year</th></tr></thead>
          <tbody>
            {KPIS.map((k) => {
              const v = d.v[k.key];
              const change = prev ? v - prev.v[k.key] : 0;
              const good = k.better === "up" ? change > 0 : change < 0;
              const flat = !prev || Math.abs(change) < Math.abs(v) * 0.002;
              return (
                <tr key={k.key} className="border-t border-stone-200 align-top">
                  <td className="py-1.5 pr-2">
                    <span className="font-medium">{k.label}</span>{" "}
                    <span className={cx("rounded px-1.5 text-xs font-semibold", k.kind === "leading" ? "bg-sky-100 text-sky-800" : "bg-stone-200 text-stone-700")}>{k.kind}</span>
                    <span className="block text-xs text-stone-500">{k.about}</span>
                  </td>
                  <td className="num py-1.5 pr-2 text-right font-bold">{fmtKpi(k.fmt, v)}</td>
                  <td className={cx("num py-1.5 pr-2 text-right text-sm", flat ? "text-stone-400" : good ? "text-emerald-700" : "text-rose-700")}>
                    {flat ? "–" : `${change > 0 ? "▲" : "▼"} ${k.fmt === "%" ? `${(Math.abs(change) * 100).toFixed(1)} pts` : fmtKpi(k.fmt, Math.abs(change))}`}
                  </td>
                  <td className="py-1.5"><Spark k={k.key} at={i} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Leading measures (blue tags) move first: more customers a day shows up in the month&apos;s sales and wage % afterwards.</Key>
        <Key color={INK.muted}>Green: better than last month. Red: worse. The line on the right is the whole year, with this month marked.</Key>
      </ul>
      <p className="text-xs text-stone-500">From Kōwhai&apos;s year 1 books: monthly sales, purchases, Mia&apos;s and Leo&apos;s pay (averaged across pay runs), the owners&apos; salaries ({$0(BOOKS.shareholderSalaries / 12)} a month) and hours worked. Customers and average spend use the menu&apos;s assumed average order. April is left out: its sales were entered day by day.</p>
    </Box>
  );
}

/* ───────────── prime cost ───────────── */

export function PrimeCostTool() {
  const [food, setFood] = useState((YEAR.food / YEAR.sales) * 100);
  const [wage, setWage] = useState((YEAR.staff / YEAR.sales) * 100);
  const [owners, setOwners] = useState(true);
  const s = YEAR.sales;
  const f = (s * food) / 100, w = (s * wage) / 100, o = owners ? YEAR.owners : 0;
  const profit = s - f - w - o - YEAR.overheads + BOOKS.interestIncome;
  const prime = (f + w + o) / s;
  const breakEvenWage = (s - f - o - YEAR.overheads + BOOKS.interestIncome) / s;
  const parts = [
    { label: "Cost of sales", v: f, color: INK.supply },
    { label: "Staff", v: w, color: INK.demand },
    { label: "Owners' salaries", v: o, color: INK.third },
    { label: "Other costs", v: YEAR.overheads, color: INK.muted },
    { label: profit >= 0 ? "Profit" : "Loss", v: Math.abs(profit), color: profit >= 0 ? "#059669" : "#e11d48" },
  ];
  const total = parts.reduce((t, p) => t + p.v, 0);
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Food cost % (cost of sales ÷ sales)" value={food} min={24} max={40} step={0.1} onChange={setFood} fmt={(n) => `${n.toFixed(1)}%`} hint={`Year 1: ${pc(YEAR.food / s)}`} />
        <Slider label="Staff wage cost %" value={wage} min={12} max={32} step={0.1} onChange={setWage} fmt={(n) => `${n.toFixed(1)}%`} hint={`Year 1: ${pc(YEAR.staff / s)} (Mia and Leo)`} />
      </div>
      <div className="flex gap-1.5" role="group" aria-label="Owners' pay">
        <button type="button" aria-pressed={owners} onClick={() => setOwners(true)} className={toggle(owners)}>Owners paid salaries</button>
        <button type="button" aria-pressed={!owners} onClick={() => setOwners(false)} className={toggle(!owners)}>Owners take no salary</button>
      </div>
      <div>
        <div className="mb-1 text-sm font-semibold text-stone-600">Where each dollar of sales goes</div>
        <div className="flex h-8 overflow-hidden rounded-lg ring-1 ring-stone-300" role="img" aria-label={`Prime cost ${pc(prime)} of sales; ${profit >= 0 ? "profit" : "loss"} ${$0(Math.abs(profit))}`}>
          {parts.filter((p) => p.v > 0).map((p) => <div key={p.label} title={`${p.label}: ${$0(p.v)}`} style={{ width: `${(p.v / total) * 100}%`, background: p.color }} />)}
        </div>
        <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-3">
          {parts.map((p) => <li key={p.label} className="flex items-center gap-1.5"><span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: p.color }} aria-hidden /><span>{p.label}: <span className="num">{$0(p.v)}</span></span></li>)}
        </ul>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Prime cost: {$0(f)} + {$0(w)}{owners ? ` + ${$0(o)}` : ""} = <strong>{$0(f + w + o)}</strong>, <strong>{pc(prime)}</strong> of sales.</Key>
        <Key color={profit >= 0 ? "#059669" : "#be123c"}>Profit before tax: <strong>{profit < 0 ? `−${$0(-profit)}` : $0(profit)}</strong>. Each point of food or wage cost is worth {$0(s / 100)}.</Key>
        <Key color={INK.muted}>At this food cost, Kōwhai breaks even with staff at {pc(breakEvenWage)} of sales{owners ? "" : " (with no owners' salaries)"}.</Key>
      </ul>
      <p className="text-xs text-stone-500">Year 1&apos;s books: sales {$0(s)}; other costs {$0(YEAR.overheads)} (rent, power, insurance, card fees, ACC, depreciation, interest and the rest) held fixed; {$0(BOOKS.interestIncome)} of interest received is included in profit.</p>
    </Box>
  );
}

/* ───────────── Goodhart's law ───────────── */

const TARGETS = [
  { target: "Wage cost under 16%", honest: "Roster to the forecast; cut the quiet 4–5pm hour.", gamed: "Send the second barista home at 8am.", hides: "A half-hour queue at 8am, walk-outs, and regulars who stop coming.", pair: "The 8am wait, and the Google rating." },
  { target: "Food cost under 28%", honest: "Re-cost the menu; cut waste; renegotiate the milk price.", gamed: "Smaller portions and cheaper ingredients.", hides: "Customers notice; reviews mention 'stingy'.", pair: "Customer feedback and the recipe cards (are portions to spec?)." },
  { target: "No complaints this month", honest: "Fix what people complain about.", gamed: "Stop writing complaints down.", hides: "The same problems, now invisible.", pair: "Complaints from reviews and the website, not just the book." },
  { target: "Average spend over $11", honest: "A better pastry range next to the till.", gamed: "Push a muffin on every order.", hides: "Regulars feel pressured and visit less.", pair: "Visits per regular (from the loyalty app)." },
  { target: "Waste under $20 a week", honest: "Bake to the forecast; FIFO; sell day-old items cheaply.", gamed: "Make less, so the cabinet's empty by 11am.", hides: "Lost lunchtime sales: much more than the waste saved.", pair: "Stock-outs: what time each item sold out." },
];

export function GoodhartTool() {
  const [i, setI] = useState(0);
  const t = TARGETS[i];
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Target">
        {TARGETS.map((x, j) => <button key={x.target} type="button" aria-pressed={j === i} onClick={() => setI(j)} className={toggle(j === i)}>{x.target}</button>)}
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-200"><div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Hitting it honestly</div><p className="mt-1 text-[15px]">{t.honest}</p></div>
        <div className="rounded-xl bg-white p-3 ring-1 ring-rose-200"><div className="text-xs font-bold uppercase tracking-wider text-rose-700">Hitting the number</div><p className="mt-1 text-[15px]">{t.gamed}</p></div>
        <div className="rounded-xl bg-white p-3 ring-1 ring-stone-200"><div className="text-xs font-bold uppercase tracking-wider text-stone-500">What the number hides</div><p className="mt-1 text-[15px]">{t.hides}</p></div>
        <div className="rounded-xl bg-white p-3 ring-1 ring-sky-200"><div className="text-xs font-bold uppercase tracking-wider text-sky-700">Pair it with</div><p className="mt-1 text-[15px]">{t.pair}</p></div>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.muted}>Both ways hit the target. Only the paired measure shows which one happened.</Key>
      </ul>
    </Box>
  );
}

/* ───────────── NPS ───────────── */

const PRESETS = [
  { label: "Loved and hated", p: 50, m: 0, d: 50 },
  { label: "Fine, nobody excited", p: 0, m: 100, d: 0 },
  { label: "A typical good café", p: 55, m: 35, d: 10 },
];

export function NpsTool() {
  const [p, setP] = useState(55);
  const [m, setM] = useState(35);
  const [d, setD] = useState(10);
  const n = p + m + d;
  const score = nps(p, m, d);
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Examples">
        {PRESETS.map((x) => <button key={x.label} type="button" onClick={() => { setP(x.p); setM(x.m); setD(x.d); }} className={toggle(p === x.p && m === x.m && d === x.d)}>{x.label}</button>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Promoters (9–10)" value={p} min={0} max={100} step={5} onChange={setP} fmt={(x) => `${x} people`} />
        <Slider label="Passives (7–8)" value={m} min={0} max={100} step={5} onChange={setM} fmt={(x) => `${x} people`} />
        <Slider label="Detractors (0–6)" value={d} min={0} max={100} step={5} onChange={setD} fmt={(x) => `${x} people`} />
      </div>
      {n > 0 && (
        <div className="flex h-8 overflow-hidden rounded-lg ring-1 ring-stone-300" role="img" aria-label={`${p} promoters, ${m} passives, ${d} detractors`}>
          <div style={{ width: `${(p / n) * 100}%`, background: "#059669" }} />
          <div style={{ width: `${(m / n) * 100}%`, background: INK.muted }} />
          <div style={{ width: `${(d / n) * 100}%`, background: "#e11d48" }} />
        </div>
      )}
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color="#059669">{n ? <>Promoters {pc(p / n, 0)} − detractors {pc(d / n, 0)} = <strong>NPS {score}</strong> (on a scale from −100 to +100).</> : "Add some answers."}</Key>
        <Key color={INK.muted}>The passives count in the total but in neither group. Try the first two examples: both score 0, but one café is loved by half its customers and hated by the other half, and the other leaves everyone lukewarm. They need very different fixes.</Key>
      </ul>
      <p className="text-xs text-stone-500">Example answers are made up.</p>
    </Box>
  );
}

/* ───────────── turnover ───────────── */

export function TurnoverTool() {
  const [c, setC] = useState(REPLACE);
  const set = (k: keyof typeof REPLACE) => (v: number) => setC({ ...c, [k]: v });
  const r = replacementCost(c, REPLACE_RATES);
  const raise = LEO_YEAR.hours * hourCost(RATES.leo + 1) - LEO_YEAR.hours * hourCost(RATES.leo);
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Job ad" value={c.advert} min={0} max={600} step={50} onChange={set("advert")} fmt={$0} />
        <Slider label="Hiring hours (Aroha)" value={c.hiringHours} min={1} max={15} step={1} onChange={set("hiringHours")} fmt={(n) => `${n} h`} />
        <Slider label="Paid shadow shifts" value={c.shadowHours} min={0} max={30} step={2} onChange={set("shadowHours")} fmt={(n) => `${n} h`} />
        <Slider label="Trainer's hours (Mia)" value={c.trainerHours} min={0} max={20} step={1} onChange={set("trainerHours")} fmt={(n) => `${n} h`} />
        <Slider label="Weeks to full speed" value={c.rampWeeks} min={1} max={12} step={1} onChange={set("rampWeeks")} fmt={(n) => `${n} weeks`} />
        <Slider label="Speed while learning" value={c.rampSpeed * 100} min={40} max={95} step={5} onChange={(v) => set("rampSpeed")(v / 100)} fmt={(n) => `${n}%`} />
        <Slider label="Shifts the owners cover in the gap" value={c.vacancyHours} min={0} max={80} step={4} onChange={set("vacancyHours")} fmt={(n) => `${n} h`} />
      </div>
      <table className="w-full max-w-xl text-[15px]">
        <tbody>
          {r.lines.map((l) => <tr key={l.label} className="border-t border-stone-200"><td className="py-1 pr-2">{l.label}</td><td className="num py-1 text-right">{$0(l.value)}</td></tr>)}
          <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1 pr-2">Cost of replacing Leo</td><td className="num py-1 text-right">{$0(r.total)}</td></tr>
        </tbody>
      </table>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>That&apos;s <strong>{pc(r.total / LEO_YEAR.pay, 0)}</strong> of the {$0(LEO_YEAR.pay)} Leo earned in year 1 (about {Math.round(LEO_YEAR.hours)} hours). The review of case studies found about 16% typical for lower-paid jobs.</Key>
        <Key color={INK.supply}>For comparison, a $1 an hour pay rise for Leo costs about <strong>{$0(raise)}</strong> a year (with KiwiSaver and holiday pay). If it made him stay a year longer, it would be {raise < r.total ? "cheaper than replacing him" : "dearer than replacing him"}.</Key>
      </ul>
      <p className="text-xs text-stone-500">All the hiring and training figures are assumed. Hours are priced at Mia&apos;s cost ({money(REPLACE_RATES.manager)}) for Aroha and Mia, and at Leo&apos;s ({money(STAFF_HOUR)}) for the new person. Lost speed: weeks × {REPLACE.hoursAWeek} hours × the share of speed missing.</p>
    </Box>
  );
}

/* ───────────── hiring ───────────── */

export function HiringTool() {
  const [revised, setRevised] = useState(true);
  const rows = [...HIRING_METHODS].sort((a, b) => (revised ? b.revised - a.revised : b.old - a.old));
  return (
    <Box>
      <div className="flex gap-1.5" role="group" aria-label="Estimates">
        <button type="button" aria-pressed={!revised} onClick={() => setRevised(false)} className={toggle(!revised)}>1998 estimates</button>
        <button type="button" aria-pressed={revised} onClick={() => setRevised(true)} className={toggle(revised)}>2022 revision</button>
      </div>
      <ul className="space-y-2">
        {rows.map((r) => {
          const v = revised ? r.revised : r.old;
          return (
            <li key={r.method}>
              <div className="flex items-baseline justify-between gap-2 text-[15px]"><span><strong>{r.method}</strong> <span className="text-sm text-stone-500">{r.note}</span></span><span className="num font-bold">{v.toFixed(2)}</span></div>
              <div className="mt-0.5 h-3 rounded bg-stone-200"><div className="h-3 rounded" style={{ width: `${(v / 0.6) * 100}%`, background: revised ? INK.demand : INK.muted }} /></div>
            </li>
          );
        })}
      </ul>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Each number is a correlation between the method&apos;s score and later job performance: 0 means no link, 1 a perfect one. Squaring it gives a rough share of the differences in performance it accounts for: .42 × .42 ≈ 18%.</Key>
        <Key color={INK.muted}>The 2022 re-analysis lowered every estimate. Work samples and ability tests dropped most; structured interviews moved to the top.</Key>
      </ul>
      <p className="text-xs text-stone-500">Schmidt &amp; Hunter (1998) and Sackett, Zhang, Berry &amp; Lievens (2022): averages across many jobs and studies, with a wide spread.</p>
    </Box>
  );
}

/* ───────────── training ───────────── */

export function TrainingTool() {
  const [hours, setHours] = useState(TRAINING.hours);
  const [before, setBefore] = useState(TRAINING.remakeBefore * 100);
  const [after, setAfter] = useState(TRAINING.remakeAfter * 100);
  const [stay, setStay] = useState(26);
  const cost = hours * (STAFF_HOUR + hourCost(RATES.mia));
  const gain = TRAINING.drinksAWeek * Math.max(0, before - after) / 100 * REMAKE_COST;
  const r = trainingPayback({ cost, weeklyGain: gain, weeksStayed: stay });
  const lo = Math.min(-cost, -100), hi = Math.max(gain * 52 - cost, 100);
  const X = { min: 0, max: 52, label: "Weeks after the training", ticks: [0, 13, 26, 39, 52] };
  const step = hi - lo > 2000 ? 1000 : hi - lo > 800 ? 500 : 200;
  const yMin = Math.floor(lo / step) * step, yMax = Math.ceil(hi / step) * step;
  const ticks = Array.from({ length: Math.round((yMax - yMin) / step) + 1 }, (_, k) => yMin + k * step);
  const Y = { min: yMin, max: yMax, label: "Running gain less cost ($)", ticks };
  const net = (w: number) => gain * w - cost;
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Training hours (trainee and Mia both paid)" value={hours} min={1} max={16} step={1} onChange={setHours} fmt={(n) => `${n} h`} />
        <Slider label="Weeks the barista stays" value={stay} min={2} max={52} step={1} onChange={setStay} fmt={(n) => `${n} weeks`} />
        <Slider label="Drinks remade before training" value={before} min={1} max={12} step={0.5} onChange={setBefore} fmt={(n) => `${n}%`} />
        <Slider label="Drinks remade after training" value={after} min={0} max={12} step={0.5} onChange={setAfter} fmt={(n) => `${n}%`} />
      </div>
      <Graph x={X} y={Y} title="Training: what it costs up front, and what it earns back each week" desc="The line starts below zero (the cost of the training) and climbs by the weekly saving. Where it crosses zero, the training has paid for itself.">
        <Curve f={() => 0} color={INK.muted} />
        <Curve f={net} color={INK.demand} label="Running total" labelAt={44} />
        <VLine x={stay} color={INK.third} label="Leaves" />
        <Dot x={stay} y={net(stay)} color={INK.third} r={6} />
        {Number.isFinite(r.paybackWeeks) && r.paybackWeeks <= 52 && <><Dot x={r.paybackWeeks} y={0} color={INK.supply} r={6} /><Tag x={r.paybackWeeks} y={0} dy={18} anchor="middle" color={INK.supply}>Pays back</Tag></>}
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Cost: {hours} h × ({money(STAFF_HOUR)} + {money(hourCost(RATES.mia))}) = <strong>{$0(cost)}</strong>. Saving: {TRAINING.drinksAWeek} drinks × {(Math.max(0, before - after)).toFixed(1)}% × {money(REMAKE_COST)} = <strong>{money(gain)} a week</strong>.</Key>
        <Key color={INK.supply}>{Number.isFinite(r.paybackWeeks) ? <>Pays back in about <strong>{Math.ceil(r.paybackWeeks)} weeks</strong>.</> : <>With no fewer remakes, it never pays back on this measure.</>}</Key>
        <Key color={INK.third}>If the barista stays {stay} weeks: <strong>{r.net >= 0 ? `${$0(r.net)} ahead` : `${$0(-r.net)} behind`}</strong>, before counting faster service and a barista who stays longer.</Key>
      </ul>
      <p className="text-xs text-stone-500">All figures assumed. A remade drink costs about {money(REMAKE_COST)}: a flat white&apos;s ingredients and cup, plus a minute and a half of barista time.</p>
    </Box>
  );
}
