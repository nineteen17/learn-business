"use client";

import { useState } from "react";
import { CAFE_GAME, STRATEGIES, bestResponse, competitive, dominant, lemonsRounds, lemonsSettle, monopoly, playRounds, type Move, type Strategy } from "@/lib/economics/strategy";
import type { Demand } from "@/lib/economics/market";
import { Area, Curve, Dot, FILL, Graph, HLine, INK, Key, Slider, money, whole } from "./graph";
import { cx } from "@/lib/ui";

const BOX = "space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5";
const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");

/* ───────────── the market for lemons: second-hand espresso machines ───────────── */

/** what sellers think their machines are worth: spread evenly from LO to HI */
export const MACHINE_LO = 1000;
export const MACHINE_HI = 9000;

export function LemonsMarket() {
  const [premium, setPremium] = useState(1.25);
  const [inspect, setInspect] = useState(false);
  const rounds = lemonsRounds(MACHINE_LO, MACHINE_HI, premium, 6);
  const settle = lemonsSettle(MACHINE_LO, MACHINE_HI, premium);
  const left = Math.min(1, Math.max(0, (settle - MACHINE_LO) / (MACHINE_HI - MACHINE_LO)));
  return (
    <div className={BOX}>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={toggle(!inspect)} onClick={() => setInspect(false)} aria-pressed={!inspect}>Buyers can&apos;t tell</button>
        <button type="button" className={toggle(inspect)} onClick={() => setInspect(true)} aria-pressed={inspect}>An independent inspection</button>
      </div>
      <Slider label="How much more a machine is worth to a buyer than to its seller" value={premium} min={1.05} max={1.6} step={0.05} onChange={setPremium} fmt={(n) => `${Math.round((n - 1) * 100)}% more`} hint="A café that needs a machine values one more than the café selling it. That gap is why trading helps both." />
      {inspect ? (
        <ul className="space-y-2 text-[15px] leading-snug">
          <Key color="#10b981">With an inspection, buyers know each machine&apos;s quality. A machine its seller values at $6,000 sells for somewhere between $6,000 and {money(6000 * premium, 0)}: both sides gain.</Key>
          <Key color="#10b981"><strong>Every machine sells</strong>, good and bad, each at a price that matches its quality. Nothing is lost.</Key>
          <Key color={INK.muted}>Inspections, warranties, reviews and dealers&apos; reputations all do this job: they make the hidden quality visible, or put someone on the hook for it.</Key>
        </ul>
      ) : (
        <>
          <ol className="space-y-1.5">
            {rounds.map((r) => (
              <li key={r.round} className="grid grid-cols-[4.5rem_minmax(0,1fr)_7.5rem] items-center gap-2 text-sm">
                <span className="text-stone-500">Round {r.round}</span>
                <span className="h-5 rounded bg-stone-200/70"><span className="block h-full rounded bg-sky-600" style={{ width: `${r.onSale * 100}%` }} /></span>
                <span className="num whitespace-nowrap text-right">{Math.round(r.onSale * 100)}% · {money(r.price, 0)}</span>
              </li>
            ))}
          </ol>
          <ul className="space-y-2 text-[15px] leading-snug">
            <Key color={INK.demand}>The bars are the share of machines still on sale; the price is what buyers offer for an <strong>average</strong> machine of those left, since they can&apos;t tell good from bad.</Key>
            <Key color={INK.text}>Round 1: buyers offer {money(rounds[0].price, 0)}. Owners of machines worth more than that keep them, so the best machines leave. Buyers know this, so next round they offer less, and more good machines leave.</Key>
            <Key color={INK.supply}>It settles at about <strong>{money(settle, 0)}</strong>, with only <strong>{Math.round(left * 100)}%</strong> of machines still for sale: the worst ones. Every machine is worth more to a buyer than to its seller, yet {Math.round((1 - left) * 100)}% never sell. That&apos;s <strong>adverse selection</strong>.</Key>
          </ul>
        </>
      )}
      <p className="text-xs text-stone-500">A model with made-up numbers: sellers value their machines anywhere from {money(MACHINE_LO, 0)} to {money(MACHINE_HI, 0)}, evenly spread.</p>
    </div>
  );
}

/* ───────────── monopoly vs competition: the only café at a ski field ───────────── */

/** coffees a day at a ski field: P = 10 − 0.02Q */
export const SKI_DEMAND: Demand = { a: 10, b: 0.02 };

export function MonopolyGraph() {
  const [mc, setMc] = useState(2);
  const [one, setOne] = useState(true);
  const d = SKI_DEMAND;
  const c = competitive(d, mc);
  const m = monopoly(d, mc);
  const o = one ? m : c;
  const X = { min: 0, max: 500, label: "Coffees a day", ticks: [0, 100, 200, 300, 400, 500], fmt: whole };
  const Y = { min: 0, max: 10, label: "Price per coffee", ticks: [0, 2, 4, 6, 8, 10], fmt: (n: number) => `$${n}` };
  return (
    <div className="grid gap-5 rounded-2xl border border-stone-200 bg-stone-50 p-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] sm:p-5">
      <Graph x={X} y={Y} title={one ? "One café: price above marginal cost" : "Many cafés: price pushed down to marginal cost"}>
        <Area fill={FILL.consumer} points={[[0, d.a], [0, o.p], [o.q, o.p]]} />
        {one && <Area fill={FILL.profit} points={[[0, mc], [m.q, mc], [m.q, m.p], [0, m.p]]} />}
        {one && <Area fill={FILL.loss} points={[[m.q, mc], [c.q, mc], [m.q, m.p]]} />}
        <Curve f={(q) => d.a - d.b * q} color={INK.demand} label="Demand" labelAt={330} />
        {one && <Curve f={(q) => d.a - 2 * d.b * q} to={d.a / (2 * d.b)} color={INK.third} label="MR" labelAt={110} dashed />}
        <HLine y={mc} color={INK.supply} label="MC" dashed={false} />
        <Dot x={o.q} y={o.p} label={one ? "M" : "C"} />
      </Graph>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button type="button" className={toggle(one)} onClick={() => setOne(true)} aria-pressed={one}>One café (monopoly)</button>
          <button type="button" className={toggle(!one)} onClick={() => setOne(false)} aria-pressed={!one}>Many cafés</button>
        </div>
        <Slider label="Marginal cost of a coffee" value={mc} min={1} max={5} step={0.5} onChange={setMc} fmt={(n) => money(n)} hint="Beans, milk, cup and the barista's time for one more coffee." />
        <ul className="space-y-2 text-[15px] leading-snug">
          {one ? (
            <>
              <Key color={INK.third}>The only café picks the output where <strong>MR = MC</strong>: <strong>{whole(m.q)}</strong> coffees at <strong>{money(m.p)}</strong>. To sell more it would have to cut the price on every cup, so MR is below the price.</Key>
              <Key fill={FILL.profit}><strong>Profit {money(m.profit, 0)}</strong> a day above its costs.</Key>
              <Key fill={FILL.consumer}>Buyers&apos; surplus <strong>{money(m.cs, 0)}</strong>, down from {money(c.cs, 0)} with competition.</Key>
              <Key fill={FILL.loss}><strong>Deadweight loss {money(m.deadweight, 0)}</strong>: {whole(c.q - m.q)} coffees people would happily pay more than their cost for, that are never made.</Key>
            </>
          ) : (
            <>
              <Key color={INK.supply}>With many rival cafés, undercutting pushes the price down to marginal cost: <strong>{whole(c.q)}</strong> coffees at <strong>{money(c.p)}</strong>.</Key>
              <Key fill={FILL.consumer}>Buyers&apos; surplus <strong>{money(c.cs, 0)}</strong>. No profit above costs (a normal return is in the costs), and no deadweight loss.</Key>
              <Key color={INK.muted}>Switch to one café: price rises, output falls, and part of the buyers&apos; surplus becomes profit while part is simply lost.</Key>
            </>
          )}
        </ul>
        <p className="text-xs text-stone-500">A model with made-up numbers: demand P = 10 − 0.02Q, and a constant marginal cost.</p>
      </div>
    </div>
  );
}

/* ───────────── the café pricing game ───────────── */

const MOVE = { full: "Full price", discount: "Discount" } as const;
const WEEKS = 10;

export function CafeGame() {
  const [mode, setMode] = useState<"once" | "repeat">("once");
  const [pick, setPick] = useState<Move | null>(null);
  const [rival, setRival] = useState<Strategy>("tit-for-tat");
  const [mine, setMine] = useState<Move[]>([]);
  const g = CAFE_GAME;
  const dom = dominant(g);
  const play = playRounds(g, rival, mine);
  const done = mine.length >= WEEKS;
  const cell = (m: Move, t: Move) => {
    const on = mode === "once" && pick === m && bestResponse(g, m) === t;
    return (
      <td key={t} className={cx("border border-stone-300 px-2 py-2 text-center", on && "bg-amber-100 ring-2 ring-amber-500", m === "discount" && t === "discount" && "font-semibold")}>
        <span className="text-sky-700">You {money(g[m][t], 0)}</span><br /><span className="text-amber-700">Rival {money(g[t][m], 0)}</span>
      </td>
    );
  };
  return (
    <div className={BOX}>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={toggle(mode === "once")} onClick={() => setMode("once")} aria-pressed={mode === "once"}>Play once</button>
        <button type="button" className={toggle(mode === "repeat")} onClick={() => setMode("repeat")} aria-pressed={mode === "repeat"}>Play {WEEKS} weeks</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[19rem] border-collapse text-sm">
          <caption className="mb-2 text-left text-sm text-stone-600">Profit a day for each pair of choices (you choose a row, the rival café a column)</caption>
          <thead>
            <tr><th className="p-1" /><th className="p-1 text-amber-800">Rival: full price</th><th className="p-1 text-amber-800">Rival: discount</th></tr>
          </thead>
          <tbody>
            {(["full", "discount"] as Move[]).map((m) => (
              <tr key={m}><th className="p-1 text-left text-sky-800">You: {MOVE[m].toLowerCase()}</th>{(["full", "discount"] as Move[]).map((t) => cell(m, t))}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {mode === "once" ? (
        <>
          <div className="flex flex-wrap gap-2">
            {(["full", "discount"] as Move[]).map((m) => <button key={m} type="button" className={toggle(pick === m)} onClick={() => setPick(m)} aria-pressed={pick === m}>I&apos;ll {MOVE[m].toLowerCase()}</button>)}
          </div>
          <ul className="space-y-2 text-[15px] leading-snug">
            {pick && (() => {
              const br = bestResponse(g, pick);
              const other: Move = br === "full" ? "discount" : "full";
              return <Key color={INK.supply}>If you {MOVE[pick].toLowerCase()}, the rival does best by choosing <strong>{MOVE[br].toLowerCase()}</strong> ({money(g[br][pick], 0)} a day, against {money(g[other][pick], 0)}). You get {money(g[pick][br], 0)}.</Key>;
            })()}
            <Key color={INK.text}>Check each column: whatever the rival does, discounting pays you more ({money(g.discount.full, 0)} &gt; {money(g.full.full, 0)}, and {money(g.discount.discount, 0)} &gt; {money(g.full.discount, 0)}). So {dom === "discount" ? "discounting" : "it"} is a <strong>dominant strategy</strong>, for both cafés.</Key>
            <Key color={INK.third}>Both discount and earn {money(g.discount.discount, 0)} each, though both keeping full price would earn {money(g.full.full, 0)} each. Each choice is sensible on its own; together they&apos;re worse. That&apos;s the <strong>prisoner&apos;s dilemma</strong>.</Key>
          </ul>
        </>
      ) : (
        <>
          <label className="block text-sm">
            <span className="font-semibold">The rival&apos;s plan</span>
            <select value={rival} onChange={(e) => { setRival(e.target.value as Strategy); setMine([]); }} className="mt-1 block w-full max-w-sm rounded-lg border border-stone-300 bg-white px-3 py-2">
              {(Object.keys(STRATEGIES) as Strategy[]).map((s) => <option key={s} value={s}>{STRATEGIES[s].name}</option>)}
            </select>
            <span className="mt-1 block text-stone-500">{STRATEGIES[rival].how} (In real life you wouldn&apos;t be told; try each one.)</span>
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {(["full", "discount"] as Move[]).map((m) => <button key={m} type="button" disabled={done} className={cx(toggle(false), done && "opacity-40")} onClick={() => setMine([...mine, m])}>Week {Math.min(mine.length + 1, WEEKS)}: {MOVE[m].toLowerCase()}</button>)}
            <button type="button" className="text-sm font-semibold text-kowhai-700 underline" onClick={() => setMine([])}>Start again</button>
          </div>
          {play.rounds.length > 0 && (
            <ol className="flex flex-wrap gap-1.5 text-xs">
              {play.rounds.map((r, i) => (
                <li key={i} className="rounded-md bg-white px-2 py-1 ring-1 ring-stone-200">
                  <span className="text-stone-500">W{i + 1}</span> <span className="text-sky-700">{r.mine === "full" ? "F" : "D"}</span>/<span className="text-amber-700">{r.theirs === "full" ? "F" : "D"}</span>
                </li>
              ))}
            </ol>
          )}
          <ul className="space-y-2 text-[15px] leading-snug">
            <Key color={INK.demand}>After {mine.length} week{mine.length === 1 ? "" : "s"}: you <strong>{money(play.me * 7, 0)}</strong>, the rival <strong>{money(play.them * 7, 0)}</strong> (7 days a week). F = full price, D = discount.</Key>
            <Key color={INK.muted}>Both at full price every week would give each {money(g.full.full * 7 * WEEKS, 0)} over {WEEKS} weeks; both discounting, {money(g.discount.discount * 7 * WEEKS, 0)}.</Key>
            {done && <Key color={INK.third}>{rival === "tit-for-tat" || rival === "grim" ? "Against a rival that punishes discounting, a one-week gain costs you later weeks. Repeated play is how rivals can keep prices high without ever agreeing to: that's tacit collusion." : rival === "always-full" ? "Against a rival that never responds, discounting pays every week. Real rivals usually respond." : "Against a rival that always discounts, full price only loses you money: discounting is your best reply."}</Key>}
          </ul>
        </>
      )}
      <p className="text-xs text-stone-500">A model with made-up profit figures for two cafés on the same street.</p>
    </div>
  );
}
