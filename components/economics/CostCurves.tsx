"use client";

import { useState } from "react";
import { bestByRule, profitTable, totalCost, type CostModel } from "@/lib/economics/firm";
import type { Demand } from "@/lib/economics/market";
import { FIXED_PER_DAY } from "@/data/economics/kowhai";
import { Area, Curve, Dot, FILL, Graph, Guides, HLine, Handle, INK, Key, Slider, money, whole } from "./graph";
import { cx } from "@/lib/ui";

/**
 * Kōwhai's cost curves for coffee, a day at a time.
 * Fixed costs come from the books (rent, insurance and depreciation ÷ 365). Variable costs are a model:
 * $1.50 of beans, milk and cup per coffee, plus barista time that climbs faster as the café gets busier.
 * In "profit" mode the café's demand is added, with marginal revenue, and the table shows the MR = MC rule.
 */
export const COST_MODEL: CostModel = { fixed: FIXED_PER_DAY, v: 1.5, k: 0.006 };
export const COFFEE_DEMAND: Demand = { a: 8, b: 0.0125 };
const STEP = 20;
const X = { min: 0, max: 400, label: "Coffees a day", ticks: [0, 100, 200, 300, 400], fmt: whole };
const Y = { min: 0, max: 8, label: "$ per coffee", ticks: [0, 2, 4, 6, 8], fmt: (n: number) => `$${n}` };

const atc = (q: number) => totalCost(COST_MODEL, q) / q;
const avc = (q: number) => (totalCost(COST_MODEL, q) - COST_MODEL.fixed) / q;
const afc = (q: number) => COST_MODEL.fixed / q;
const mc = (q: number) => COST_MODEL.v + 2 * COST_MODEL.k * q;
const price = (q: number) => COFFEE_DEMAND.a - COFFEE_DEMAND.b * q;
const mr = (q: number) => COFFEE_DEMAND.a - 2 * COFFEE_DEMAND.b * q;

export function CostCurves({ mode = "costs" }: { mode?: "costs" | "profit" }) {
  const [q, setQ] = useState(mode === "profit" ? 100 : 150);
  const profit = mode === "profit";
  const rows = profit ? profitTable(COST_MODEL, COFFEE_DEMAND, STEP, 300) : [];
  const best = profit ? bestByRule(rows) : null;
  const tc = totalCost(COST_MODEL, q);
  const p = price(q);
  const minAtcQ = Math.sqrt(COST_MODEL.fixed / COST_MODEL.k);

  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div>
          <Graph x={X} y={Y} title={profit ? "Kōwhai's demand, marginal revenue and costs" : "Kōwhai's cost curves"}>
            {profit && q > 0 && <Area fill={p >= atc(q) ? FILL.profit : FILL.loss} points={[[0, p], [q, p], [q, atc(q)], [0, atc(q)]]} />}
            {!profit && <Curve f={afc} from={12} to={400} color={INK.muted} dashed label="AFC" labelAt={330} />}
            {!profit && <Curve f={avc} from={1} to={400} color={INK.supply} dashed label="AVC" labelAt={360} />}
            <Curve f={atc} from={14} to={400} color={INK.supply} label="ATC" labelAt={profit ? 40 : 30} />
            <Curve f={mc} from={0} to={400} color={INK.third} label="MC" labelAt={profit ? 340 : 360} />
            {profit && <Curve f={price} from={0} to={400} color={INK.demand} label="Demand" labelAt={370} />}
            {profit && <Curve f={mr} from={0} to={320} color={INK.demand} dashed label="MR" labelAt={250} />}
            {!profit && <Dot x={minAtcQ} y={atc(minAtcQ)} label="lowest ATC" />}
            {profit && best && <Dot x={best.q} y={best.p} color={INK.text} label="best" />}
            {profit ? <Guides x={q} y={p} /> : <HLine y={mc(q)} color={INK.muted} />}
            <Handle x={q} y={profit ? p : mc(q)} axis="x" step={STEP / 2} color={profit ? INK.demand : INK.third} label="Coffees a day: drag left or right" onMove={(x) => setQ(Math.max(10, Math.round(x / 10) * 10))} />
          </Graph>
          <p className="mt-1 text-center text-xs text-stone-500">Drag the handle, or use the slider.</p>
        </div>
        <div className="space-y-4">
          <Slider label="Coffees a day" value={q} min={10} max={profit ? 300 : 400} step={10} onChange={setQ} fmt={whole} />
          <ul className="space-y-2 text-[15px] leading-snug">
            {!profit ? (
              <>
                <Key color={INK.muted}><strong>Fixed cost {money(COST_MODEL.fixed)} a day</strong> (from the books: rent, insurance and depreciation ÷ 365). Spread over {whole(q)} coffees, that&apos;s <strong>{money(afc(q))}</strong> each (AFC). The more coffees, the thinner it&apos;s spread.</Key>
                <Key color={INK.supply}><strong>Variable cost {money(tc - COST_MODEL.fixed)}</strong>: ingredients and barista time for {whole(q)} coffees, <strong>{money(avc(q))}</strong> each (AVC).</Key>
                <Key color={INK.supply}><strong>Average total cost {money(atc(q))}</strong> a coffee (ATC = AFC + AVC). It falls, then rises: lowest at about {whole(minAtcQ)} coffees.</Key>
                <Key color={INK.third}><strong>Marginal cost {money(mc(q))}</strong>: what one more coffee adds to the day&apos;s costs. It rises because the bench and machine get crowded: each extra coffee takes more barista time.</Key>
                <Key color={INK.muted}>{mc(q) < atc(q) ? "MC is below ATC, so the next coffee pulls the average down." : "MC is above ATC, so the next coffee pushes the average up."} That&apos;s why MC crosses ATC at ATC&apos;s lowest point.</Key>
              </>
            ) : (
              <>
                <Key color={INK.demand}>To sell {whole(q)} coffees a day, Kōwhai can charge <strong>{money(p)}</strong> (read off demand). Revenue {money(p * q, 0)}, costs {money(tc, 0)}.</Key>
                <Key fill={p >= atc(q) ? FILL.profit : FILL.loss}><strong>Profit {money(p * q - tc, 0)} a day</strong>: the box is (price − ATC) × coffees.</Key>
                <Key color={INK.demand}><strong>Marginal revenue {money(mr(q))}</strong>: what one more coffee adds to revenue. It&apos;s below the price, because selling one more means a lower price on <em>every</em> cup.</Key>
                <Key color={INK.third}><strong>Marginal cost {money(mc(q))}</strong>. {mr(q) > mc(q) + 0.02 ? "MR > MC: the next coffee adds more to revenue than to cost. Sell more." : mr(q) < mc(q) - 0.02 ? "MR < MC: the last coffees cost more than they brought in. Sell fewer." : "MR = MC: the best you can do."}</Key>
              </>
            )}
          </ul>
        </div>
      </div>
      {profit && best && (
        <div className="overflow-x-auto">
          <div className="mb-1 text-sm font-semibold">The table: each row adds {STEP} more coffees a day</div>
          <table className="w-full min-w-[34rem] text-sm">
            <thead><tr className="border-b border-stone-300 text-right text-xs uppercase tracking-wider text-stone-500"><th className="py-1 text-left">Coffees</th><th>Price</th><th>Revenue</th><th>Costs</th><th>Profit</th><th title="extra revenue per coffee, for this step">MR</th><th title="extra cost per coffee, for this step">MC</th></tr></thead>
            <tbody className="num">
              {rows.filter((r) => r.q >= 100 && r.q <= 260).map((r) => (
                <tr key={r.q} className={cx("border-b border-stone-100 text-right", r.q === best.q && "bg-emerald-50 font-bold")}>
                  <td className="py-1 text-left">{r.q}{r.q === best.q && " ← best"}</td>
                  <td>{money(r.p)}</td><td>{money(r.tr, 0)}</td><td>{money(r.tc, 0)}</td><td>{money(r.profit, 0)}</td>
                  <td className={r.mr >= r.mc ? "text-emerald-700" : "text-rose-700"}>{money(r.mr)}</td><td>{money(r.mc)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-sm text-stone-600">Read down the MR and MC columns. While MR is bigger (green), the extra {STEP} coffees add profit. The first row where MC overtakes MR (red) loses profit. So stop at <strong>{best.q} coffees, at {money(best.p)}</strong>: the highest profit in the table.</p>
        </div>
      )}
      <p className="text-xs text-stone-500">Fixed costs are Kōwhai&apos;s real figures; the coffee demand and variable costs are a simplified model to show the shapes.</p>
    </div>
  );
}
