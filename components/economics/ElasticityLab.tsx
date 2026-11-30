"use client";

import { useState } from "react";
import { demandPrice, elasticityWord, pointElasticity, quantityDemanded, revenueMaxPrice, type Demand } from "@/lib/economics/market";
import { Area, Curve, Dot, FILL, Graph, Guides, Handle, INK, Key, Slider, money, whole } from "./graph";
import { cx } from "@/lib/ui";

/**
 * Kōwhai's price-rise test: slide the price of a drink and watch how many sell and what comes in.
 * Two drinks with different demand: plain filter coffee (every café and petrol station sells it: elastic)
 * and Kōwhai's signature flat white (regulars come for it: less elastic). The numbers are a model.
 */
const DRINKS = {
  filter: { name: "Filter coffee", D: { a: 5, b: 0.025 } as Demand, start: 3.5, why: "Plain filter coffee is the same everywhere: the café down the road, the petrol station. Raise the price and people simply go there." },
  signature: { name: "Signature flat white", D: { a: 14, b: 0.05 } as Demand, start: 6, why: "Regulars come for Kōwhai's own flat white. There's no exact substitute nearby, so a small rise loses few of them." },
};
type DrinkKey = keyof typeof DRINKS;

export function ElasticityLab() {
  const [k, setK] = useState<DrinkKey>("filter");
  const drink = DRINKS[k];
  const [prices, setPrices] = useState<Record<DrinkKey, number>>({ filter: DRINKS.filter.start, signature: DRINKS.signature.start });
  const p = prices[k];
  const setP = (v: number) => setPrices((x) => ({ ...x, [k]: Math.round(Math.min(drink.D.a - 0.2, Math.max(0.5, v)) * 10) / 10 }));
  const q = quantityDemanded(drink.D, p);
  const rev = p * q;
  const e = pointElasticity(drink.D, p);
  // a 10% price rise from here
  const p2 = p * 1.1, q2 = quantityDemanded(drink.D, p2), rev2 = p2 * q2;
  const best = revenueMaxPrice(drink.D);
  const maxRev = best * quantityDemanded(drink.D, best);
  const X = { min: 0, max: Math.ceil(drink.D.a / drink.D.b / 50) * 50, label: "Cups a day", ticks: k === "filter" ? [0, 50, 100, 150, 200] : [0, 70, 140, 210, 280], fmt: whole };
  const Y = { min: 0, max: Math.ceil(drink.D.a), label: "Price", ticks: k === "filter" ? [0, 1, 2, 3, 4, 5] : [0, 2, 4, 6, 8, 10, 12, 14], fmt: (n: number) => `$${n}` };
  const RX = { min: 0, max: Math.ceil(drink.D.a), label: "Price", ticks: Y.ticks, fmt: Y.fmt };
  const RY = { min: 0, max: Math.ceil(maxRev / 100) * 100 + 100, label: "Revenue a day", ticks: k === "filter" ? [0, 100, 200, 300] : [0, 250, 500, 750, 1000], fmt: (n: number) => `$${n}` };

  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(DRINKS) as DrinkKey[]).map((d) => (
          <button key={d} onClick={() => setK(d)} aria-pressed={k === d} className={cx("rounded-lg px-3 py-1.5 text-sm font-semibold", k === d ? "bg-ink text-white" : "bg-white ring-1 ring-stone-200 hover:bg-stone-100")}>{DRINKS[d].name}</button>
        ))}
      </div>
      <p className="text-sm text-stone-600">{drink.why}</p>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <div className="mb-1 text-sm font-semibold">Demand: the shaded box is the revenue (price × cups)</div>
          <Graph x={X} y={Y} title={`Demand for ${drink.name}`}>
            <Area fill={FILL.profit} points={[[0, 0], [q, 0], [q, p], [0, p]]} />
            <Curve f={(x) => demandPrice(drink.D, x)} color={INK.demand} label="Demand" labelAt={X.max * 0.72} />
            <Guides x={q} y={p} />
            <Handle x={q} y={p} axis="y" step={0.1} color={INK.demand} label="Price: drag up or down" onMove={(_, y) => setP(y)} />
          </Graph>
        </div>
        <div>
          <div className="mb-1 text-sm font-semibold">Revenue at each price</div>
          <Graph x={RX} y={RY} title={`Revenue from ${drink.name} at each price`}>
            <Curve f={(x) => x * quantityDemanded(drink.D, x)} from={0} to={drink.D.a} color={INK.third} label="Revenue" labelAt={drink.D.a * 0.16} />
            <Guides x={p} y={rev} />
            <Dot x={p} y={rev} color={INK.third} />
            <Dot x={best} y={maxRev} color={INK.muted} r={4} label="most" />
          </Graph>
        </div>
      </div>
      <Slider label="Price of a cup" value={p} min={0.5} max={drink.D.a - 0.2} step={0.1} onChange={setP} fmt={(n) => money(n)} />
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key fill={FILL.profit}>At <strong>{money(p)}</strong>, Kōwhai sells <strong>{whole(q)} cups</strong> a day: revenue <strong>{money(rev, 0)}</strong>.</Key>
        <Key color={INK.demand}><strong>Price elasticity here: {Number.isFinite(e) ? e.toFixed(2) : "∞"}, {elasticityWord(e)}</strong>. A 1% price rise loses about {Number.isFinite(e) ? e.toFixed(1) : "all"}% of the cups. {e > 1 ? "Customers are price-sensitive at this price." : e < 1 ? "Customers barely react at this price." : "Exactly balanced."}</Key>
        <Key color={INK.third}>Raise the price 10% to {money(p2)}: {whole(q2)} cups, revenue <strong>{money(rev2, 0)}</strong>, {rev2 > rev + 0.5 ? <>up {money(rev2 - rev, 0)}. <strong>Inelastic: a price rise brings in more.</strong></> : rev2 < rev - 0.5 ? <>down {money(rev - rev2, 0)}. <strong>Elastic: a price rise brings in less.</strong></> : "about the same."}</Key>
        <Key color={INK.muted}>Revenue is highest at <strong>{money(best)}</strong>, where elasticity is exactly 1. On a straight demand line, elasticity <em>changes</em> as you move along it: the higher the price, the more elastic.</Key>
      </ul>
      <p className="text-xs text-stone-500">Revenue isn&apos;t profit: each extra cup also costs beans, milk and a cup to make. Part 3 adds the costs.</p>
    </div>
  );
}
