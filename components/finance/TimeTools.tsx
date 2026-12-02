"use client";

import { useState } from "react";
import { Area, Curve, Dot, Graph, INK, Key, Slider, Tag, money } from "@/components/economics/graph";
import { BORROWING, LOAN, LOAN_SCHEDULE, TERM_DEPOSIT } from "@/data/finance/kowhai";
import { annuityPV, effectiveRate, fv, irr, pv, ruleOf72, simpleInterest } from "@/lib/finance/tvm";
import { amortise } from "@/lib/nz/loan";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
const $0 = (n: number) => money(n, 0);
const pc = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
const k$ = (n: number) => (Math.abs(n) >= 1000 ? `${+(n / 1000).toFixed(1)}k` : `${Math.round(n)}`);
/** a tidy axis: ticks every `step`, covering lo..hi */
function axis(lo: number, hi: number, n = 5) {
  const raw = (hi - lo) / n || 1;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw)!;
  const min = Math.floor(lo / step) * step, max = Math.ceil(hi / step) * step;
  return { min, max, ticks: Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => min + i * step) };
}
const Bar = ({ x0, x1, y0, y1, fill }: { x0: number; x1: number; y0: number; y1: number; fill: string }) => <Area points={[[x0, y0], [x1, y0], [x1, y1], [x0, y1]]} fill={fill} />;

/* ───────────── compound against simple ───────────── */

export function CompoundTool() {
  const [amount, setAmount] = useState(TERM_DEPOSIT.amount);
  const [rate, setRate] = useState(TERM_DEPOSIT.rate * 100);
  const [years, setYears] = useState(30);
  const r = rate / 100;
  const comp = fv(amount, r, years), simple = amount + simpleInterest(amount, r, years);
  const Y = axis(0, Math.max(comp, amount * 2) * 1.05);
  const X = { min: 0, max: years, label: "Years", ticks: axis(0, years).ticks.filter((t) => t <= years) };
  const double = ruleOf72(r);
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Amount today" value={amount} min={1000} max={100_000} step={1000} onChange={setAmount} fmt={$0} />
        <Slider label="Interest rate a year" value={rate} min={0.5} max={15} step={0.5} onChange={setRate} fmt={(n) => `${n}%`} />
        <Slider label="Years" value={years} min={1} max={50} step={1} onChange={setYears} fmt={(n) => `${n}`} />
      </div>
      <Graph x={X} y={{ ...Y, label: "Balance ($)", fmt: k$ }} title="Compound against simple interest" desc="Two lines start at the same amount. The simple-interest line is straight; the compound line curves upwards and pulls away.">
        <Curve f={(t) => amount + simpleInterest(amount, r, t)} color={INK.supply} label="Simple" labelAt={years * 0.85} />
        <Curve f={(t) => fv(amount, r, t)} color={INK.demand} label="Compound" labelAt={years * 0.55} />
        {double <= years && <><Dot x={double} y={amount * 2} color={INK.third} r={6} /><Tag x={double} y={amount * 2} dx={-8} anchor="end" color={INK.third}>Doubled</Tag></>}
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Compound: {$0(amount)} × (1 + {rate}%)^{years} = <strong>{$0(comp)}</strong>.</Key>
        <Key color={INK.supply}>Simple: {$0(amount)} + {years} × {$0(amount * r)} = <strong>{$0(simple)}</strong>. Interest on interest adds <strong>{$0(comp - simple)}</strong>.</Key>
        <Key color={INK.third}>Rule of 72: doubles in about 72 ÷ {rate} = <strong>{double.toFixed(1)} years</strong> (exactly {(Math.log(2) / Math.log(1 + r)).toFixed(1)}).</Key>
      </ul>
      <p className="text-xs text-stone-500">Before tax and inflation. Kōwhai&apos;s term deposit was {$0(TERM_DEPOSIT.amount)} at {pc(TERM_DEPOSIT.rate)}.</p>
    </Box>
  );
}

/* ───────────── present and future value ───────────── */

type Mode = "fv" | "pv" | "annuity";
export function TvmTool() {
  const [mode, setMode] = useState<Mode>("pv");
  const [amount, setAmount] = useState(10_000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(mode === "annuity" ? 10 : 3);
  const r = rate / 100;
  const flows = Array.from({ length: years + 1 }, (_, t) => {
    if (mode === "fv") return { t, cash: t === 0 ? amount : 0, today: t === 0 ? amount : 0, later: t === years ? fv(amount, r, years) : 0 };
    if (mode === "pv") return { t, cash: t === years ? amount : 0, today: t === years ? pv(amount, r, years) : 0, later: 0 };
    return { t, cash: t === 0 ? 0 : amount, today: t === 0 ? 0 : pv(amount, r, t), later: 0 };
  });
  const total = mode === "fv" ? fv(amount, r, years) : mode === "pv" ? pv(amount, r, years) : annuityPV(amount, r, years);
  const top = mode === "fv" ? total : amount;
  const Y = axis(0, top * 1.08);
  const X = { min: -0.6, max: years + 0.6, label: "Year", ticks: axis(0, years, Math.min(years, 10)).ticks.filter((t) => t <= years), fmt: (n: number) => `${n}` };
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="What to work out">
        {([["pv", "Later → today (present value)"], ["fv", "Today → later (future value)"], ["annuity", "A row of payments → today"]] as const).map(([k, l]) => (
          <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)} className={toggle(mode === k)}>{l}</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label={mode === "fv" ? "Amount today" : mode === "pv" ? "Amount later" : "Payment each year"} value={amount} min={500} max={50_000} step={500} onChange={setAmount} fmt={$0} />
        <Slider label="Rate a year" value={rate} min={0} max={20} step={0.5} onChange={setRate} fmt={(n) => `${n}%`} />
        <Slider label="Years" value={years} min={1} max={30} step={1} onChange={setYears} fmt={(n) => `${n}`} />
      </div>
      <Graph x={X} y={{ ...Y, label: "Dollars", fmt: k$ }} title="A cash-flow timeline" desc="Grey bars are the cash as it arrives; coloured bars are what it is worth at the other end of the timeline.">
        {flows.map((f) => f.cash > 0 && <Bar key={`c${f.t}`} x0={f.t - 0.38} x1={f.t + (mode === "fv" ? 0.38 : 0)} y0={0} y1={f.cash} fill="rgba(168,162,158,0.45)" />)}
        {mode === "fv" && <Bar x0={years - 0.38} x1={years + 0.38} y0={0} y1={total} fill="rgba(2,132,199,0.55)" />}
        {mode !== "fv" && flows.map((f) => f.today > 0 && <Bar key={`p${f.t}`} x0={f.t} x1={f.t + 0.38} y0={0} y1={f.today} fill="rgba(217,119,6,0.6)" />)}
        {mode === "pv" && <Bar x0={-0.38} x1={0.38} y0={0} y1={total} fill="rgba(2,132,199,0.55)" />}
        {mode === "annuity" && <Bar x0={-0.38} x1={0.38} y0={0} y1={Math.min(total, Y.max)} fill="rgba(2,132,199,0.55)" />}
        <Tag x={mode === "fv" ? years : 0} y={Math.min(total, Y.max)} anchor="middle" dx={0} color={INK.demand}>{$0(total)}</Tag>
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        {mode === "fv" && <Key fill="rgba(2,132,199,0.55)">{$0(amount)} today × (1 + {rate}%)^{years} = <strong>{$0(total)}</strong> in {years} years.</Key>}
        {mode === "pv" && <Key fill="rgba(2,132,199,0.55)">{$0(amount)} in {years} years ÷ (1 + {rate}%)^{years} = <strong>{$0(total)}</strong> today.</Key>}
        {mode === "annuity" && <Key fill="rgba(2,132,199,0.55)">{years} payments of {$0(amount)}, each discounted (orange): together worth <strong>{$0(total)}</strong> today, against {$0(amount * years)} added up.</Key>}
        <Key fill="rgba(168,162,158,0.45)">Grey: the cash as it arrives{mode !== "fv" ? "; orange: each payment's value today" : ""}.</Key>
      </ul>
    </Box>
  );
}

/* ───────────── Kōwhai's loan ───────────── */

export function LoanTool() {
  const [rate, setRate] = useState(LOAN.rate * 100);
  const [years, setYears] = useState(LOAN.months / 12);
  const s = amortise(LOAN.principal, rate / 100, years * 12);
  const byYear = Array.from({ length: years }, (_, y) => {
    const rows = s.rows.slice(y * 12, y * 12 + 12);
    return { y: y + 1, interest: rows.reduce((a, r) => a + r.interest, 0), principal: rows.reduce((a, r) => a + r.principal, 0), closing: rows.at(-1)!.closing };
  });
  const totalInterest = s.rows.reduce((a, r) => a + r.interest, 0);
  const crossover = s.rows.find((r) => r.principal > r.interest)?.n ?? 1;
  const isBooks = rate === LOAN.rate * 100 && years * 12 === LOAN.months;
  const Y = axis(0, Math.max(...byYear.map((b) => b.interest + b.principal)) * 1.08);
  const X = { min: 0.4, max: years + 0.6, label: "Year of the loan", ticks: Array.from({ length: years }, (_, i) => i + 1), fmt: (n: number) => `${n}` };
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Interest rate a year" value={rate} min={3} max={15} step={0.25} onChange={setRate} fmt={(n) => `${n}%`} />
        <Slider label="Term" value={years} min={1} max={10} step={1} onChange={setYears} fmt={(n) => `${n} year${n === 1 ? "" : "s"}`} />
      </div>
      <Graph x={X} y={{ ...Y, label: "Paid each year ($)", fmt: k$ }} title={`Kōwhai's ${$0(LOAN.principal)} loan, year by year`} desc="Each year's bar is the year's payments, split into interest (orange, on top) and repaying the loan (blue, underneath). The interest part shrinks each year.">
        {byYear.map((b) => (
          <g key={b.y}>
            <Bar x0={b.y - 0.35} x1={b.y + 0.35} y0={0} y1={b.principal} fill="rgba(2,132,199,0.6)" />
            <Bar x0={b.y - 0.35} x1={b.y + 0.35} y0={b.principal} y1={b.principal + b.interest} fill="rgba(217,119,6,0.65)" />
          </g>
        ))}
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key fill="rgba(217,119,6,0.65)">Monthly payment: <strong>{money(s.payment)}</strong>. Interest over the loan: <strong>{money(totalInterest)}</strong>{isBooks ? ", as in Kōwhai's books" : ""}.</Key>
        <Key fill="rgba(2,132,199,0.6)">First month: {money(s.rows[0].interest)} interest, {money(s.rows[0].principal)} off the loan. {crossover === 1 ? "From the first payment, more goes to repaying the loan than to interest, and that share grows every month." : `From month ${crossover}, more of each payment repays the loan than pays interest.`}</Key>
      </ul>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[20rem] text-sm">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Year</th><th className="py-1 pr-2 text-right">Interest</th><th className="py-1 pr-2 text-right">Repaid</th><th className="py-1 text-right">Still owing</th></tr></thead>
          <tbody>{byYear.map((b) => <tr key={b.y} className="border-t border-stone-200"><td className="py-1 pr-2">{b.y}</td><td className="num py-1 pr-2 text-right">{money(b.interest)}</td><td className="num py-1 pr-2 text-right">{money(b.principal)}</td><td className="num py-1 text-right">{money(b.closing)}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-xs text-stone-500">{isBooks ? `These are Kōwhai's actual figures: ${$0(LOAN.principal)} from ${LOAN.lender} at ${pc(LOAN.rate)} over ${LOAN.months} months, payment ${money(LOAN_SCHEDULE.payment)}.` : `Kōwhai's real loan is ${pc(LOAN.rate)} over ${LOAN.months / 12} years; reset the sliders to see it.`}</p>
    </Box>
  );
}

/* ───────────── effective rates ───────────── */

function effectiveCost(b: (typeof BORROWING)[number], m: number) {
  if (b.flat) {
    const pay = (10_000 * (1 + b.quoted)) / 12;
    const mr = irr([10_000, ...Array(12).fill(-pay)]);
    return Math.pow(1 + mr, 12) - 1;
  }
  return effectiveRate(b.quoted, m) + b.fee / 10_000;
}

export function EffectiveRateTool() {
  const [m, setM] = useState(12);
  const rows = BORROWING.map((b) => ({ ...b, eff: effectiveCost(b, b.flat ? 12 : m) })).sort((a, z) => a.eff - z.eff);
  const max = Math.max(...rows.map((r) => Math.max(r.eff, r.quoted)));
  return (
    <Box>
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="How often interest is charged">
        <span className="mr-1 text-sm font-semibold">Interest charged:</span>
        {([[1, "yearly"], [4, "quarterly"], [12, "monthly"], [365, "daily"]] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={m === k} onClick={() => setM(k)} className={toggle(m === k)}>{l}</button>)}
      </div>
      <ul className="space-y-3">
        {rows.map((b) => (
          <li key={b.key}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-[15px]">
              <span className="font-semibold">{b.name}</span>
              <span className="num">quoted {pc(b.quoted, 2)} → <strong>{pc(b.eff, 2)}</strong> a year</span>
            </div>
            <div className="relative mt-1 h-3 rounded bg-stone-200" aria-hidden>
              <div className="absolute inset-y-0 left-0 rounded bg-stone-400" style={{ width: `${(b.quoted / max) * 100}%` }} />
              <div className="absolute inset-y-0 left-0 rounded" style={{ width: `${(b.eff / max) * 100}%`, background: b.flat ? INK.third : INK.demand, opacity: 0.75 }} />
            </div>
            <p className="mt-1 text-xs text-stone-500">{b.note}</p>
          </li>
        ))}
      </ul>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Effective rate = (1 + quoted ÷ {m})^{m} − 1, plus any fee as a share of the $10,000.</Key>
        <Key color={INK.third}>The flat rate is worked out from its actual repayments: {money((10_000 * 1.06) / 12)} a month for a year on $10,000 borrowed. (The flat rate ignores the frequency buttons: its repayments are monthly.)</Key>
      </ul>
      <p className="text-xs text-stone-500">Example rates, not today&apos;s market. Assumes the full $10,000 is owed for the year (an overdraft costs only what you draw).</p>
    </Box>
  );
}
