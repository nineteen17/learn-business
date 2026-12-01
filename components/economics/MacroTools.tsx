"use client";

import { useState } from "react";
import { POTENTIAL, THREE_EQ, adas, beansPerCup, moneySteps, nzdCost, ruleRate, simulate, total, type Sheet } from "@/lib/economics/macro";
import { Area, Curve, Dot, Graph, Guides, HLine, INK, Key, Slider, money } from "./graph";
import { cx } from "@/lib/ui";
import { LOAN } from "@/data/business";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const PANEL = "grid gap-5 rounded-2xl border border-stone-200 bg-stone-50 p-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] sm:p-5";
const signed = (n: number, dp = 1) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(dp)}`;

/* ───────────── AD–AS: demand and supply shocks ───────────── */

export function AdAsGraph() {
  const [demand, setDemand] = useState(0);
  const [supply, setSupply] = useState(0);
  const [longRun, setLongRun] = useState(false);
  const short = adas(demand, supply);
  const o = adas(demand, supply, longRun);
  const sras = longRun ? demand : supply;
  const X = { min: 80, max: 120, label: "Real output (100 = normal)", ticks: [80, 90, 100, 110, 120] };
  const Y = { min: 80, max: 120, label: "Price level (100 = now)", ticks: [80, 90, 100, 110, 120] };
  const gap = o.y - POTENTIAL;
  return (
    <div className={PANEL}>
      <Graph x={X} y={Y} title="Aggregate demand and supply for the whole economy">
        <Area fill="rgba(168,162,158,0.5)" points={[[99.85, 80], [100.15, 80], [100.15, 120], [99.85, 120]]} />
        {(demand !== 0 || supply !== 0) && <Curve f={(y) => 200 - y} color={INK.muted} dashed width={1.5} />}
        {(demand !== 0 || supply !== 0 || longRun) && <Curve f={(y) => 50 + 0.5 * y} color={INK.muted} dashed width={1.5} />}
        <Curve f={(y) => 200 - y + demand} color={INK.demand} label="AD" labelAt={84} />
        <Curve f={(y) => 50 + 0.5 * y + sras} color={INK.supply} label="SRAS" labelAt={116} />
        <Guides x={o.y} y={o.p} />
        <Dot x={o.y} y={o.p} label="E" />
      </Graph>
      <div className="space-y-4">
        <Slider label="Demand shock" value={demand} min={-9} max={9} step={1.5} onChange={(v) => { setDemand(v); setLongRun(false); }} fmt={(n) => (n === 0 ? "none" : n > 0 ? "more spending" : "less spending")} hint="Households, firms, the government or overseas buyers spend more (or less) at every price level: confidence, interest rates, a tax cut, an export boom." />
        <Slider label="Supply shock" value={supply} min={-9} max={9} step={1.5} onChange={(v) => { setSupply(v); setLongRun(false); }} fmt={(n) => (n === 0 ? "none" : n > 0 ? "costs up" : "costs down")} hint="Something raises (or lowers) firms' costs at every level of output: oil prices, a drought, a supply-chain jam, a new technology." />
        <div className="flex flex-wrap gap-2">
          <button type="button" className={toggle(!longRun)} onClick={() => setLongRun(false)} aria-pressed={!longRun}>The short run</button>
          <button type="button" className={toggle(longRun)} onClick={() => setLongRun(true)} aria-pressed={longRun}>The long run</button>
        </div>
        <ul className="space-y-2 text-[15px] leading-snug">
          <Key color={INK.demand}><strong>AD</strong> (aggregate demand): the total spending in the economy at each price level.</Key>
          <Key color={INK.supply}><strong>SRAS</strong> (short-run aggregate supply): what firms produce at each price level while wages and contracts are still fixed.</Key>
          <Key color={INK.muted}>The grey upright line is <strong>potential output</strong>: what the economy makes with normal unemployment. In the long run output returns there.</Key>
          <Key color={INK.text}>Output <strong>{o.y.toFixed(1)}</strong> ({gap === 0 ? "at potential" : `${signed(gap)} against normal`}), price level <strong>{o.p.toFixed(1)}</strong> ({signed(o.p - 100)}%).</Key>
          {!longRun && demand !== 0 && supply === 0 && <Key color={INK.demand}>A demand shock moves output and prices <strong>the same way</strong>: a boom with rising prices, or a slump with falling inflation. A central bank can offset it with interest rates.</Key>}
          {!longRun && supply > 0 && demand === 0 && <Key color={INK.supply}>A cost shock moves them <strong>opposite ways</strong>: higher prices <strong>and</strong> lower output (stagflation). That&apos;s the hard case for a central bank: fighting the inflation deepens the slump.</Key>}
          {longRun && <Key color={INK.muted}>Over time wages and prices adjust (SRAS shifts) until output is back at potential. {demand !== 0 ? `The demand shock leaves only a different price level (${o.p.toFixed(1)}).` : "With no lasting demand shock, prices return too."} In the short run it was {short.y.toFixed(1)}.</Key>}
        </ul>
        <p className="text-xs text-stone-500">A model with index numbers: AD P = 200 − Y, SRAS P = 50 + 0.5Y, each moved by its shock.</p>
      </div>
    </div>
  );
}

/* ───────────── a central bank simulator: the three-equation model ───────────── */

const YEARS = 8;
const START = 5;

/** a piecewise-straight line through the points, for drawing a time series with Curve */
const through = (xs: number[], ys: number[]) => (x: number) => {
  const i = Math.min(xs.length - 2, Math.max(0, Math.floor(x)));
  const t = x - xs[i];
  return ys[i] + (ys[i + 1] - ys[i]) * t;
};

export function CentralBankSim() {
  const m = THREE_EQ;
  const [rates, setRates] = useState<number[]>([]);
  const rows = simulate(m, START, rates);
  const now = rows[rows.length - 1];
  const [rate, setRate] = useState(ruleRate(m, START));
  const done = rates.length >= YEARS;
  const rule = ruleRate(m, now.inflation);
  const set = () => { const next = [...rates, rate]; setRates(next); const r = simulate(m, START, next); setRate(ruleRate(m, r[r.length - 1].inflation)); };
  const xs = rows.map((r) => r.year);
  const X = { min: 0, max: YEARS, label: "Year", ticks: Array.from({ length: YEARS + 1 }, (_, i) => i) };
  const Y = { min: -6, max: 10, label: "% (inflation, output gap)", ticks: [-6, -4, -2, 0, 2, 4, 6, 8, 10] };
  const real = rate - now.inflation;
  return (
    <div className={PANEL}>
      <div className="space-y-3">
        <Graph x={X} y={Y} title="Inflation and the output gap, year by year">
          <HLine y={m.target} color="#10b981" label="2% target" />
          <HLine y={0} color={INK.muted} dashed={false} />
          {rows.length > 1 && <Curve f={through(xs, rows.map((r) => r.inflation))} from={0} to={rows.length - 1} color="#e11d48" label="Inflation" labelAt={Math.min(rows.length - 1, 0.6)} />}
          {rows.length > 1 && <Curve f={through(xs, rows.map((r) => r.gap))} from={0} to={rows.length - 1} color={INK.demand} label="Output gap" labelAt={Math.min(rows.length - 1, 1.2)} dashed />}
          {rows.map((r) => <Dot key={r.year} x={r.year} y={Math.max(-6, Math.min(10, r.inflation))} color="#e11d48" r={4} />)}
        </Graph>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[18rem] text-sm">
            <thead><tr className="text-left text-stone-500"><th className="py-1 pr-2 font-semibold">Year</th><th className="pr-2 font-semibold">Policy rate</th><th className="pr-2 font-semibold">Output gap</th><th className="font-semibold">Inflation</th></tr></thead>
            <tbody className="num">
              {rows.map((r) => (
                <tr key={r.year} className="border-t border-stone-200">
                  <td className="py-1 pr-2">{r.year}</td>
                  <td className="pr-2">{Number.isNaN(r.rate) ? "…" : `${r.rate.toFixed(2)}%`}</td>
                  <td className="pr-2">{signed(r.gap)}%</td>
                  <td className={cx(Math.abs(r.inflation - m.target) <= 1 ? "text-emerald-700" : "text-rose-700")}>{r.inflation.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="space-y-4">
        <p className="text-[15px] leading-snug">A rise in oil and shipping costs has pushed inflation to <strong>{START}%</strong>. Your target is <strong>2%</strong>. Each year you set the policy rate (like the OCR); it affects spending <strong>next</strong> year, and inflation moves with spending.</p>
        <Slider label={done ? "All 8 years set" : `Year ${rates.length}: set the policy rate`} value={rate} min={0} max={14} step={0.25} onChange={setRate} fmt={(n) => `${n.toFixed(2)}%`} hint={`Real rate (the rate minus inflation): ${signed(real, 2)}%. Neutral is +${m.neutral}%: above that slows the economy, below speeds it up.`} />
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" disabled={done} className={cx(toggle(false), done && "opacity-40")} onClick={set}>Set {rate.toFixed(2)}%</button>
          <button type="button" disabled={done} className={cx("text-sm font-semibold text-kowhai-700 underline", done && "opacity-40")} onClick={() => setRate(rule)}>What would the rule say? ({rule.toFixed(2)}%)</button>
          <button type="button" className="text-sm font-semibold text-kowhai-700 underline" onClick={() => { setRates([]); setRate(ruleRate(m, START)); }}>Start again</button>
        </div>
        <ul className="space-y-2 text-[15px] leading-snug">
          <Key color="#e11d48"><strong>Inflation</strong> this year: {now.inflation.toFixed(1)}%. It rises when output is above normal (a positive gap) and falls when it&apos;s below.</Key>
          <Key color={INK.demand}><strong>Output gap</strong>: how far output is above (+) or below (−) normal. A negative gap means lost output and higher unemployment: the cost of bringing inflation down.</Key>
          <Key color={INK.muted}>The <strong>rule</strong> sets the rate to inflation + the neutral {m.neutral}% + the gap between inflation and target, so the real rate rises when inflation is above target. It brings inflation back over a few years with a modest downturn.</Key>
          {done && <Key color={INK.third}>{Math.abs(now.inflation - m.target) <= 0.5 ? "Inflation is back near target." : now.inflation > m.target ? "Inflation is still above target: the real rate wasn't high enough for long enough." : "Inflation is below target: policy was tighter than it needed to be."} Try leaving the rate at 3% (the old normal) and watch inflation spiral: with 5% inflation, 3% is a <em>negative</em> real rate, which speeds the economy up.</Key>}
        </ul>
        <p className="text-xs text-stone-500">A model (the three-equation model, simplified, with yearly steps and made-up numbers): next year&apos;s gap = −1 × (rate − inflation − 1); inflation = last year&apos;s + 0.4 × gap.</p>
      </div>
    </div>
  );
}

/* ───────────── money creation: bank balance sheets as T-accounts ───────────── */

export const MONEY_LOAN = LOAN.principal;

function TSheet({ title, sheet, right }: { title: string; sheet: Sheet; right: string }) {
  const nz = (n: number) => `${n < 0 ? "−" : ""}$${Math.abs(n).toLocaleString("en-NZ")}`;
  const rows = (ls: Sheet["assets"]) => ls.length ? ls.map((l) => <li key={l.label} className="flex justify-between gap-2"><span>{l.label}</span><span className="num shrink-0">{nz(l.amount)}</span></li>) : <li className="text-stone-400">nothing yet</li>;
  return (
    <figure className="rounded-xl bg-white p-3 ring-1 ring-stone-200">
      <figcaption className="mb-2 text-center text-sm font-bold">{title}</figcaption>
      <div className="grid grid-cols-2 text-sm">
        <div className="border-r-2 border-t-2 border-stone-700 pr-2 pt-1">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-stone-500">Assets</p>
          <ul className="space-y-1">{rows(sheet.assets)}</ul>
          <p className="mt-2 flex justify-between border-t border-stone-200 pt-1 font-semibold"><span>Total</span><span className="num">{nz(total(sheet.assets))}</span></p>
        </div>
        <div className="border-t-2 border-stone-700 pl-2 pt-1">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-stone-500">{right}</p>
          <ul className="space-y-1">{rows(sheet.liabilities)}</ul>
          <p className="mt-2 flex justify-between border-t border-stone-200 pt-1 font-semibold"><span>Total</span><span className="num">{nz(total(sheet.liabilities))}</span></p>
        </div>
      </div>
    </figure>
  );
}

export function MoneyCreation() {
  const steps = moneySteps(MONEY_LOAN);
  const [i, setI] = useState(1);
  const s = steps[i];
  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
      <div className="flex flex-wrap gap-2">
        {steps.map((st, k) => <button key={st.title} type="button" className={toggle(i === k)} onClick={() => setI(k)} aria-pressed={i === k}>{k}. {st.title}</button>)}
      </div>
      <p className="text-[15px] leading-snug">{s.text}</p>
      <div className="grid gap-3 md:grid-cols-2">
        <TSheet title={`${LOAN.lender} (only what this loan changes)`} sheet={s.bank} right="Liabilities" />
        <TSheet title="Kōwhai (only what this loan changes)" sheet={s.kowhai} right="Liabilities and equity" />
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>New money in the economy from this loan: <strong>{money(s.newMoney, 0)}</strong>. Money here means bank deposits, which is most of the money people use.</Key>
        <Key color={INK.muted}>Each side of each T-account adds up to the same total: lending creates an asset and a liability at once, just like double-entry bookkeeping.</Key>
        <Key color={INK.text}>What limits lending isn&apos;t a pile of savers&apos; deposits: it&apos;s whether the bank expects to be repaid and profit, the capital rules it must meet, and the interest rate set by the Reserve Bank.</Key>
      </ul>
      <p className="text-xs text-stone-500">Simplified: only the changes from this one loan are shown; interest, the deposits Kōwhai earns from customers and depreciation are left out. The amount matches Kōwhai&apos;s real loan from {LOAN.lender}.</p>
    </div>
  );
}

/* ───────────── exchange rates and imported beans ───────────── */

/** assumed figures: green coffee beans priced in US dollars, and the green beans in one coffee */
export const BEANS_USD_PER_KG = 7;
export const BEAN_GRAMS = 20;
export const BASE_RATE = 0.6;

export function ExchangeRateTool() {
  const [rate, setRate] = useState(BASE_RATE);
  const kg = nzdCost(BEANS_USD_PER_KG, rate);
  const cup = beansPerCup(BEANS_USD_PER_KG, rate, BEAN_GRAMS);
  const base = beansPerCup(BEANS_USD_PER_KG, BASE_RATE, BEAN_GRAMS);
  const tonne = nzdCost(BEANS_USD_PER_KG * 1000, rate);
  const change = Math.round((BASE_RATE / rate - 1) * 1000) / 10;
  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
      <Slider label="The NZ dollar buys" value={rate} min={0.45} max={0.75} step={0.01} onChange={setRate} fmt={(n) => `US$${n.toFixed(2)}`} hint="Drag left: the NZ dollar falls (buys fewer US dollars). Drag right: it rises." />
      <div className="grid gap-3 sm:grid-cols-3">
        {[["A kilo of green beans", money(kg)], ["A tonne for the roaster", money(tonne, 0)], ["The beans in one coffee", money(cup)]].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-white p-3 text-center ring-1 ring-stone-200"><p className="text-xs text-stone-500">{k}</p><p className="num text-xl font-bold">{v}</p></div>
        ))}
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.supply}>Coffee is traded in US dollars. At US${BEANS_USD_PER_KG} a kilo, a New Zealand roaster pays US${BEANS_USD_PER_KG} ÷ {rate.toFixed(2)} = <strong>{money(kg)}</strong> a kilo.</Key>
        <Key color={INK.text}>Against a dollar at US${BASE_RATE.toFixed(2)}, the beans in each coffee cost <strong>{change === 0 ? "the same" : `${change > 0 ? change : -change}% ${change > 0 ? "more" : "less"}`}</strong> ({money(cup)} against {money(base)}). A falling dollar makes every import dearer: beans, milk powder for some, cups, machines, fuel.</Key>
        <Key color={INK.muted}>The same fall helps exporters: a farmer paid in US dollars gets more NZ dollars for the same milk powder. And dearer imports feed into the CPI, which the Reserve Bank watches.</Key>
      </ul>
      <p className="text-xs text-stone-500">Assumed figures: US${BEANS_USD_PER_KG} a kilo for green beans and {BEAN_GRAMS} g of green beans a coffee. The roaster&apos;s other costs (roasting, freight, wages) are in NZ dollars, so Kōwhai&apos;s price per kilo rises by less than the beans&apos; share.</p>
    </div>
  );
}

