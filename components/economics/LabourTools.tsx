"use client";

import { useState } from "react";
import { STREET_FUND, labourCompetitive, labourMonopsony, playPublicGoods, withCap, withPigouTax, type LabourDemand, type LabourSupply, type Polluter } from "@/lib/economics/labour";
import { Area, Curve, Dot, FILL, Graph, Guides, HLine, INK, Key, Slider, money, whole } from "./graph";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const PANEL = "grid gap-5 rounded-2xl border border-stone-200 bg-stone-50 p-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] sm:p-5";

/* ───────────── a labour market for baristas ───────────── */

/** baristas in a town: what employers would pay for the L-th barista, and the wage needed to attract L of them */
export const TOWN_DEMAND: LabourDemand = { a: 40, b: 0.4 };
export const TOWN_SUPPLY: LabourSupply = { c: 16, d: 0.4 };

const LX = { min: 0, max: 50, label: "Baristas employed", ticks: [0, 10, 20, 30, 40, 50], fmt: whole };
const LY = { min: 0, max: 44, label: "Wage per hour", ticks: [0, 10, 20, 30, 40], fmt: (n: number) => `$${n}` };
const wageFmt = (n: number) => money(n);

export function LabourMarket() {
  const [demandShift, setDemandShift] = useState(0);
  const [supplyShift, setSupplyShift] = useState(0);
  const D = { ...TOWN_DEMAND, a: TOWN_DEMAND.a + demandShift };
  const S = { ...TOWN_SUPPLY, c: TOWN_SUPPLY.c - supplyShift };
  const base = labourCompetitive(TOWN_DEMAND, TOWN_SUPPLY);
  const o = labourCompetitive(D, S);
  return (
    <div className={PANEL}>
      <Graph x={LX} y={LY} title="The market for baristas in a town: the wage settles where demand meets supply">
        {(demandShift !== 0 || supplyShift !== 0) && <Curve f={(L) => TOWN_DEMAND.a - TOWN_DEMAND.b * L} color={INK.muted} dashed width={1.5} />}
        {(demandShift !== 0 || supplyShift !== 0) && <Curve f={(L) => TOWN_SUPPLY.c + TOWN_SUPPLY.d * L} color={INK.muted} dashed width={1.5} />}
        <Curve f={(L) => D.a - D.b * L} color={INK.demand} label="Demand" labelAt={8} />
        <Curve f={(L) => S.c + S.d * L} color={INK.supply} label="Supply" labelAt={44} />
        <Guides x={o.employed} y={o.wage} />
        <Dot x={o.employed} y={o.wage} label="E" />
      </Graph>
      <div className="space-y-4">
        <Slider label="Demand for baristas" value={demandShift} min={-8} max={8} step={1} onChange={setDemandShift} fmt={(n) => (n === 0 ? "as now" : n > 0 ? `+${money(n, 0)} a worker` : `−${money(-n, 0)} a worker`)} hint="Busier cafés, dearer coffee or faster machines make each barista's work worth more: demand shifts up." />
        <Slider label="People wanting barista work" value={supplyShift} min={-8} max={8} step={1} onChange={setSupplyShift} fmt={(n) => (n === 0 ? "as now" : n > 0 ? "more" : "fewer")} hint="Students arriving for the year, or a new job nearby paying more, shift supply." />
        <ul className="space-y-2 text-[15px] leading-snug">
          <Key color={INK.demand}><strong>Demand</strong> is what employers would pay for each extra barista: the value of the coffees that barista adds. It slopes down because each extra barista adds less (diminishing returns, Part 3).</Key>
          <Key color={INK.supply}><strong>Supply</strong> is the wage needed to attract each extra barista away from other jobs, study or time off.</Key>
          <Key color={INK.text}>They meet at <strong>{whole(o.employed)} baristas</strong> on <strong>{money(o.wage)}</strong> an hour{demandShift || supplyShift ? <> (it was {whole(base.employed)} on {money(base.wage)})</> : null}.</Key>
          <Key color={INK.muted}>Wages rise when demand rises or supply falls. That&apos;s why pay follows productivity over time: a barista&apos;s work is worth more where each one makes more.</Key>
        </ul>
        <p className="text-xs text-stone-500">A model with made-up numbers: demand w = 40 − 0.4L, supply w = 16 + 0.4L, with L the number of baristas.</p>
      </div>
    </div>
  );
}

/* ───────────── a minimum wage, with competition or monopsony ───────────── */

export function MinimumWageGraph({ start = "monopsony" }: { start?: "competitive" | "monopsony" }) {
  const [model, setModel] = useState(start);
  const [min, setMin] = useState(0);
  const D = TOWN_DEMAND, S = TOWN_SUPPLY;
  const none = model === "competitive" ? labourCompetitive(D, S) : labourMonopsony(D, S);
  const o = model === "competitive" ? labourCompetitive(D, S, min) : labourMonopsony(D, S, min);
  const comp = labourCompetitive(D, S);
  const mono = model === "monopsony";
  const change = o.employed - none.employed;
  return (
    <div className={PANEL}>
      <Graph x={LX} y={LY} title={mono ? "One employer with power over wages, and a minimum wage" : "Many competing employers, and a minimum wage"}>
        <Curve f={(L) => D.a - D.b * L} color={INK.demand} label="Demand" labelAt={6} />
        <Curve f={(L) => S.c + S.d * L} color={INK.supply} label="Supply" labelAt={44} />
        {mono && <Curve f={(L) => S.c + 2 * S.d * L} to={35} color={INK.third} label="MCL" labelAt={30} dashed />}
        {min > 0 && <HLine y={min} color="#e11d48" label={`Minimum ${money(min)}`} />}
        {o.unemployed > 0 && <Area fill={FILL.loss} points={[[o.employed, min - 0.6], [o.employed + o.unemployed, min - 0.6], [o.employed + o.unemployed, min + 0.6], [o.employed, min + 0.6]]} />}
        <Guides x={o.employed} y={o.wage} />
        <Dot x={o.employed} y={o.wage} label={mono && !o.binds ? "M" : "E"} />
      </Graph>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button type="button" className={toggle(!mono)} onClick={() => setModel("competitive")} aria-pressed={!mono}>Many employers</button>
          <button type="button" className={toggle(mono)} onClick={() => setModel("monopsony")} aria-pressed={mono}>One big employer</button>
        </div>
        <Slider label="Minimum wage" value={min} min={0} max={36} step={1} onChange={setMin} fmt={(n) => (n === 0 ? "none" : `${money(n)} an hour`)} hint="Drag it up from none. Watch employment on the bottom axis." />
        <ul className="space-y-2 text-[15px] leading-snug">
          {mono && !o.binds && <Key color={INK.third}>The one big employer must raise the wage for <strong>every</strong> barista to attract one more, so one more costs more than its wage (the <strong>MCL</strong> line, the marginal cost of labour). It hires where MCL meets demand: <strong>{whole(none.employed)}</strong> baristas on <strong>{wageFmt(none.wage)}</strong>, fewer and cheaper than the {whole(comp.employed)} on {wageFmt(comp.wage)} that competing employers would hire.</Key>}
          {!mono && !o.binds && <Key color={INK.text}>With many employers competing for baristas, the wage settles where supply meets demand: <strong>{whole(none.employed)}</strong> baristas on <strong>{wageFmt(none.wage)}</strong>.</Key>}
          {min > 0 && !o.binds && <Key color="#e11d48">A minimum of {money(min)} is below the wage already paid, so it changes nothing.</Key>}
          {o.binds && <Key color="#e11d48">With a minimum of <strong>{money(min)}</strong>: <strong>{whole(o.employed)}</strong> baristas employed ({change >= 0 ? "+" : "−"}{whole(Math.abs(change))} compared with no minimum){o.unemployed > 0 ? <>, and <strong>{whole(o.unemployed)}</strong> more people who want work at that wage but can&apos;t find it (the shaded gap)</> : null}.</Key>}
          {o.binds && mono && change > 0 && <Key color={INK.third}>Employment <strong>rose</strong>. The employer can no longer hold wages down by hiring fewer, and at this wage hiring more is now cheaper for it. That&apos;s how a minimum wage can raise pay <strong>and</strong> jobs when employers have power over wages, up to the competitive wage of {wageFmt(comp.wage)}.</Key>}
          {o.binds && (change < 0 || (!mono && o.employed < comp.employed)) && <Key color={INK.muted}>Above {wageFmt(comp.wage)} (or above the wage already paid, with many employers), each extra dollar of minimum wage means fewer jobs: the textbook prediction. {mono ? "Even with one big employer, too high a minimum costs jobs." : ""}</Key>}
          <Key color={INK.muted}>Which picture fits real labour markets, and how high a minimum can go before jobs fall, is exactly what the minimum wage evidence argues about.</Key>
        </ul>
        <p className="text-xs text-stone-500">A model with made-up numbers: demand w = 40 − 0.4L, supply w = 16 + 0.4L. It shows the logic of each view, not real New Zealand figures.</p>
      </div>
    </div>
  );
}

/* ───────────── an externality: a dye works upstream of a swimming spot ───────────── */

/** batches a week: demand P = 1000 − Q, the works' own cost P = 200 + Q, and harm downstream of $200 a batch */
export const DYE_WORKS: Polluter = { a: 1000, b: 1, c: 200, d: 1, harm: 200 };

const EX = { min: 0, max: 600, label: "Batches a week", ticks: [0, 100, 200, 300, 400, 500, 600], fmt: whole };
const EY = { min: 0, max: 1000, label: "$ per batch", ticks: [0, 200, 400, 600, 800, 1000], fmt: (n: number) => `$${n}` };

export function ExternalityGraph({ mode }: { mode: "problem" | "fix" }) {
  const [harm, setHarm] = useState(DYE_WORKS.harm);
  const [tool, setTool] = useState<"tax" | "cap">("tax");
  const [tax, setTax] = useState(0);
  const [cap, setCap] = useState(350);
  const m = { ...DYE_WORKS, harm: mode === "problem" ? harm : DYE_WORKS.harm };
  const capped = withCap(m, cap);
  const o = mode === "problem" ? withPigouTax(m, 0) : tool === "tax" ? withPigouTax(m, tax) : capped;
  const free = withPigouTax(m, 0);
  const demandAt = (q: number) => m.a - m.b * q;
  const socialAt = (q: number) => m.c + m.d * q + m.harm;
  return (
    <div className={PANEL}>
      <Graph x={EX} y={EY} title="A market whose output harms people downstream">
        {o.deadweight > 0 && <Area fill={FILL.loss} points={[[o.best, demandAt(o.best)], [o.q, socialAt(o.q)], [o.q, demandAt(o.q)]]} />}
        <Curve f={demandAt} color={INK.demand} label="Demand" labelAt={80} />
        <Curve f={(q) => m.c + m.d * q} color={INK.supply} label="Private cost" labelAt={560} />
        {m.harm > 0 && <Curve f={socialAt} to={800 - m.harm} color={INK.third} label="Full cost" labelAt={120} dashed />}
        {mode === "fix" && tool === "tax" && tax > 0 && <Curve f={(q) => m.c + m.d * q + tax} color={INK.muted} width={1.5} />}
        <Guides x={o.q} y={o.price} />
        <Dot x={o.q} y={o.price} label="Q" />
        {m.harm > 0 && <Dot x={o.best} y={demandAt(o.best)} color={INK.third} r={4.5} />}
      </Graph>
      <div className="space-y-4">
        {mode === "problem" ? (
          <Slider label="Harm downstream, per batch" value={harm} min={0} max={400} step={50} onChange={setHarm} fmt={(n) => money(n, 0)} hint="Dye in the river: a closed swimming spot, dead fish, a dearer water supply for the town." />
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={toggle(tool === "tax")} onClick={() => setTool("tax")} aria-pressed={tool === "tax"}>A tax per batch</button>
              <button type="button" className={toggle(tool === "cap")} onClick={() => setTool("cap")} aria-pressed={tool === "cap"}>A cap, with permits to trade</button>
            </div>
            {tool === "tax"
              ? <Slider label="Tax per batch" value={tax} min={0} max={400} step={25} onChange={setTax} fmt={(n) => money(n, 0)} hint={`The harm is ${money(m.harm, 0)} a batch. Try a tax equal to it.`} />
              : <Slider label="Cap: batches allowed a week" value={cap} min={150} max={450} step={25} onChange={setCap} fmt={whole} hint="The government issues this many permits; the works can buy and sell them." />}
          </>
        )}
        <ul className="space-y-2 text-[15px] leading-snug">
          <Key color={INK.supply}>The works decides on its <strong>private cost</strong>: dyes, power, wages. Left alone it makes <strong>{whole(free.q)}</strong> batches a week, where that meets demand.</Key>
          {m.harm > 0 && <Key color={INK.third}>The <strong>full cost</strong> adds the {money(m.harm, 0)} of harm each batch does downstream. Counting it, the best output is <strong>{whole(o.best)}</strong> batches (the small purple dot).</Key>}
          {mode === "fix" && tool === "tax" && <Key color={INK.muted}>A tax of {money(tax, 0)} a batch makes the works pay {tax === m.harm ? "exactly" : tax > m.harm ? "more than" : "part of"} the harm it causes: output {whole(o.q)}, raising {money(o.revenue, 0)} a week.</Key>}
          {mode === "fix" && tool === "cap" && <Key color={INK.muted}>With {whole(cap)} permits, a permit trades at about <strong>{money(capped.permit, 0)}</strong>: what a batch earns above its private cost at that output. {Math.abs(capped.permit - m.harm) < 1 ? "That equals the harm: the cap gives the same result as the right tax." : ""}</Key>}
          {m.harm > 0 && (o.deadweight > 0
            ? <Key fill={FILL.loss}><strong>Deadweight loss {money(o.deadweight, 0)} a week</strong>: {o.q > o.best ? <>batches whose full cost is more than they&apos;re worth to buyers.</> : <>batches worth more than their full cost that aren&apos;t made: the {mode === "fix" && tool === "tax" ? "tax" : "cap"} is too strict.</>}</Key>
            : <Key color="#10b981"><strong>No deadweight loss</strong>: output is where the value to buyers equals the full cost, harm included.</Key>)}
          {mode === "problem" && m.harm > 0 && <Key color={INK.muted}>Nobody is behaving badly: the works simply doesn&apos;t pay for the harm, so it doesn&apos;t count it. That&apos;s an <strong>externality</strong>.</Key>}
        </ul>
        <p className="text-xs text-stone-500">A model with made-up numbers: demand P = 1000 − Q, private cost P = 200 + Q, and a constant harm per batch.</p>
      </div>
    </div>
  );
}

/* ───────────── a public goods game: the street's shared fund ───────────── */

const PG_WEEKS = 8;

export function PublicGoodsGame() {
  const [give, setGive] = useState(10);
  const [mine, setMine] = useState<number[]>([]);
  const [punish, setPunish] = useState(false);
  const g = STREET_FUND;
  const rounds = playPublicGoods(g, mine, punish);
  const done = mine.length >= PG_WEEKS;
  const me = rounds.reduce((s, r) => s + r.payoffMe, 0);
  const them = rounds.reduce((s, r) => s + r.payoffOther, 0);
  const reset = (p: boolean) => { setPunish(p); setMine([]); };
  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={toggle(!punish)} onClick={() => reset(false)} aria-pressed={!punish}>Just the fund</button>
        <button type="button" className={toggle(punish)} onClick={() => reset(true)} aria-pressed={punish}>The others can fine free-riders</button>
      </div>
      <p className="text-[15px] leading-snug">Four cafés on a street each set aside <strong>{money(g.budget, 0)}</strong> a week. Whatever goes into the shared fund (planters, lights, a street clean) is worth <strong>double</strong> to the street, shared equally among all four cafés, whoever paid. Each $1 you put in comes back to you as 50c; the other 50c of value goes to everyone else.</p>
      <Slider label={`Week ${Math.min(mine.length + 1, PG_WEEKS)}: you put in`} value={give} min={0} max={g.budget} step={1} onChange={setGive} fmt={(n) => money(n, 0)} />
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled={done} className={cx(toggle(false), done && "opacity-40")} onClick={() => setMine([...mine, give])}>Put in {money(give, 0)}</button>
        <button type="button" className="text-sm font-semibold text-kowhai-700 underline" onClick={() => setMine([])}>Start again</button>
      </div>
      {rounds.length > 0 && (
        <ol className="space-y-1.5">
          {rounds.map((r, i) => (
            <li key={i} className="grid grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 text-sm">
              <span className="text-stone-500">W{i + 1}</span>
              <span className="num">You {money(r.mine, 0)} · others {money(r.others, 0)} each</span>
              <span className="num text-right">you earn {money(r.payoffMe)}{r.fine ? <span className="text-rose-700"> (fined {money(r.fine, 0)})</span> : null}</span>
            </li>
          ))}
        </ol>
      )}
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Whatever the others do, you keep more by putting in less: each $1 costs you $1 and returns 50c. That&apos;s the <strong>free-rider problem</strong>. But if all four put in everything, each earns {money(g.budget * g.multiplier, 0)} a week, double what each gets if nobody does.</Key>
        {rounds.length > 0 && <Key color={INK.text}>After {rounds.length} week{rounds.length === 1 ? "" : "s"}: you <strong>{money(me)}</strong>, each other café <strong>{money(them)}</strong>.</Key>}
        <Key color={INK.muted}>{punish
          ? "The other cafés fine anyone who puts in less than they do ($3 for each $1 short, which costs them too). In experiments, that willingness to punish keeps contributions high."
          : "The other cafés start generous, then match what the street gave last week, minus a little. Give little and watch them give less too: the pattern found in public goods experiments."}</Key>
        {done && <Key color={INK.third}>{punish ? "With fines possible, holding back stops paying, so the fund stays healthy without anyone forcing payment." : "Without a way to respond to free-riders, contributions tend to drift down. That's why public goods are usually paid for through rates and taxes, or kept up by norms and penalties."}</Key>}
      </ul>
      <p className="text-xs text-stone-500">A model: the other cafés follow a set rule, based on how people behave in public goods experiments (CORE Econ 4.8).</p>
    </div>
  );
}
