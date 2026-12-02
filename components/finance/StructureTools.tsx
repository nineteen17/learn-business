"use client";

import { useState } from "react";
import { Curve, Dot, Graph, HLine, INK, Key, Slider, VLine } from "@/components/economics/graph";
import { KOWHAI_CAPITAL as K, LEVERAGE, bestLeverage, distressCost, firmValue, wacc } from "@/data/finance/structure";
import { $0, Box, pc, toggle } from "./kit";

/* ───────────── Kōwhai's cost of capital ───────────── */

const kowhaiDebtShare = Math.round((K.debt / (K.debt + K.equity)) * 100);

export function WaccTool() {
  const [debtShare, setDebtShare] = useState(kowhaiDebtShare);
  const [rd, setRd] = useState(K.rd * 100);
  const [re, setRe] = useState(+(K.re * 100).toFixed(1));
  const [rising, setRising] = useState(false);
  const total = K.debt + K.equity;
  // the owners' return with Kōwhai's actual debt, unlevered (no-tax MM), then relevered at the chosen debt share
  const k0 = kowhaiDebtShare / 100;
  const ru = (1 - k0) * (K.re) + k0 * K.rd;
  const wd = debtShare / 100;
  const reUsed = rising ? (wd >= 0.99 ? ru : ru + (ru - rd / 100) * (wd / (1 - wd))) : re / 100;
  const w = wacc({ debt: total * wd, equity: total * (1 - wd), rd: rd / 100, re: reUsed, tax: K.tax });
  const reset = () => { setDebtShare(kowhaiDebtShare); setRd(K.rd * 100); setRe(+(K.re * 100).toFixed(1)); setRising(false); };
  const parts = [
    { k: "d", label: `Debt: ${pc(w.wd, 0)} × ${pc(w.afterTaxDebt, 2)} after tax`, v: w.debtPart, cls: "bg-amber-400/90" },
    { k: "e", label: `Equity: ${pc(w.we, 0)} × ${pc(reUsed, 2)}`, v: w.equityPart, cls: "bg-sky-400/90" },
  ];
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Debt share of the money" value={debtShare} min={0} max={80} step={1} onChange={setDebtShare} fmt={(n) => `${n}%`} hint={`Kōwhai: ${kowhaiDebtShare}%`} />
        <Slider label="Cost of debt (before tax)" value={rd} min={4} max={15} step={0.5} onChange={setRd} fmt={(n) => `${n}%`} />
        <Slider label="Owners' required return" value={rising ? Math.min(30, +(reUsed * 100).toFixed(1)) : re} min={8} max={30} step={0.1} onChange={(v) => { setRising(false); setRe(v); }} fmt={(n) => `${n.toFixed(1)}%`} hint={rising ? "Set by the debt (MM)" : "Part 3's build-up for Kōwhai"} />
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={toggle(rising)} aria-pressed={rising} onClick={() => setRising(!rising)}>Owners want more as debt rises (MM)</button>
        <button type="button" className={toggle(false)} onClick={reset}>Back to Kōwhai</button>
      </div>
      <div>
        <div className="flex h-8 overflow-hidden rounded-lg bg-stone-200" aria-hidden>
          {parts.map((x) => <div key={x.k} className={x.cls} style={{ width: `${(x.v / Math.max(w.wacc, 0.0001)) * 100}%` }} />)}
        </div>
        <ul className="mt-3 space-y-2 text-[15px] leading-snug">
          <Key fill="#fbbf24">{parts[0].label} = <strong>{pc(w.debtPart, 2)}</strong></Key>
          <Key fill="#38bdf8">{parts[1].label} = <strong>{pc(w.equityPart, 2)}</strong></Key>
          <Key color={INK.text}>WACC = <strong>{pc(w.wacc, 2)}</strong></Key>
        </ul>
      </div>
      <p className="text-sm text-stone-600">
        {rising
          ? `With the owners' return rising as debt is added, the WACC barely moves: only the tax saved on interest lowers it. That's Modigliani–Miller (next topic).`
          : debtShare > kowhaiDebtShare + 10
            ? `Holding the owners' return fixed while adding debt makes the WACC fall. That's the trap: more debt makes the shares riskier, so owners would want more. Switch on "Owners want more as debt rises".`
            : `Kōwhai's money is mostly its owners', so its WACC is close to their required return.`}
      </p>
      <p className="text-xs text-stone-500">Kōwhai at 31 March 2028: the loan ({$0(K.debt)}) and the shares valued as in Part 7 ({$0(K.equity)}). Company tax 28%. The owners&apos; required return is Part 3&apos;s estimate; the MM switch uses the no-tax formula.</p>
    </Box>
  );
}

/* ───────────── value and debt ───────────── */

const ADVANTAGES = [
  { k: "us", a: 0.28, label: "Company tax counts in full", note: "No imputation, no personal taxes: the US textbook case." },
  { k: "half", a: 0.14, label: "Half the owners can't use credits", note: "For example, foreign shareholders, who generally can't use NZ imputation credits." },
  { k: "nz", a: 0, label: "NZ owners using imputation", note: "Company tax is credited against the owners' own tax, so debt saves almost nothing overall." },
] as const;

export function LeverageTool() {
  const [adv, setAdv] = useState<(typeof ADVANTAGES)[number]["k"]>("us");
  const [debt, setDebt] = useState(30);
  const a = ADVANTAGES.find((x) => x.k === adv)!;
  const l = debt / 100;
  const v = firmValue(l, a.a);
  const shield = a.a * l * v, distress = distressCost(l) * LEVERAGE.unlevered;
  const best = bestLeverage(a.a);
  const m = (n: number) => n / 1_000_000;
  const X = { min: 0, max: 0.9, label: "Debt as a share of the company's value", ticks: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9], fmt: (n: number) => `${Math.round(n * 100)}%` };
  const Y = { min: 7, max: 12, label: "Company value ($ million)", ticks: [7, 8, 9, 10, 11, 12], fmt: (n: number) => `$${n}m` };
  return (
    <Box>
      <div className="flex flex-wrap gap-2">
        {ADVANTAGES.map((x) => <button key={x.k} type="button" className={toggle(adv === x.k)} aria-pressed={adv === x.k} onClick={() => setAdv(x.k)}>{x.label}</button>)}
      </div>
      <Slider label="Debt as a share of value" value={debt} min={0} max={90} step={1} onChange={setDebt} fmt={(n) => `${n}%`} />
      <Graph x={X} y={Y} title="Company value against debt" desc="A flat dashed line at $10 million: Modigliani–Miller's value with no tax and no distress. The value curve rises with the tax saved on interest, then falls as the expected costs of financial distress grow. With NZ imputation it never rises.">
        <HLine y={10} color={INK.muted} label="MM: no tax, no distress" />
        <Curve f={(x) => m(firmValue(x, a.a))} from={0} to={0.9} color={INK.demand} />
        <VLine x={best.l} color={INK.third} label={best.l > 0 ? "Best" : undefined} />
        <Dot x={l} y={m(v)} color={INK.demand} r={7} />
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>At {debt}% debt the company is worth <strong>${m(v).toFixed(2)} million</strong>: $10.00 million with no debt, plus <strong>${m(shield).toFixed(2)}m</strong> of tax saved on interest, less <strong>${m(distress).toFixed(2)}m</strong> of expected distress costs.</Key>
        <Key color={INK.third}>The best level of debt here: <strong>{pc(best.l, 0)}</strong>{best.l > 0 ? `, worth $${m(best.v).toFixed(2)} million` : ": with no tax advantage, debt adds nothing and only distress costs remain"}.</Key>
        <Key color={INK.muted}>{a.note}</Key>
      </ul>
      <p className="text-xs text-stone-500">An example company, worth $10 million with no debt (assumed). Tax saved = the advantage × debt, for debt kept up for good. Expected distress costs are assumed to start once debt passes a quarter of value and grow faster after that; real firms differ widely.</p>
    </Box>
  );
}
