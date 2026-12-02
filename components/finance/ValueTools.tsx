"use client";

import { useState } from "react";
import { INK, Key, Slider } from "@/components/economics/graph";
import { LEASE_LEFT, MARKET_PAY, NET_CASH, VALUATION, shareValue, value } from "@/data/finance/valuation";
import { $0, Box, pc, toggle } from "./kit";

/* ───────────── what is Kōwhai worth? ───────────── */

export function ValuationTool() {
  const [aroha, setAroha] = useState(MARKET_PAY.aroha);
  const [multiple, setMultiple] = useState(VALUATION.multiple);
  const [rate, setRate] = useState(VALUATION.rate * 100);
  const [renewal, setRenewal] = useState(VALUATION.renewal);
  const [growth, setGrowth] = useState(0);
  const v = value({ aroha, multiple, rate: rate / 100, renewal, growth: growth / 100 });
  const rows = [
    { k: "assets", label: "Assets, sold one by one", v: v.assets, cls: "bg-stone-400/80", note: "The floor: what closing down would raise." },
    { k: "multiple", label: `${multiple}× normalised profit`, v: v.byMultiple, cls: "bg-amber-400/90", note: `A buyer earns ${pc(v.impliedReturn, 0)} a year after tax on this price.` },
    { k: "dcf", label: `Discounted cash flow at ${rate}%`, v: v.dcf, cls: "bg-sky-400/90", note: `${v.years} years of after-tax profit (${LEASE_LEFT} left on the lease${renewal ? ` + ${renewal} renewal` : ""}), then the assets.` },
  ];
  const max = Math.max(...rows.map((r) => r.v), 1);
  // the multiple that would match the DCF
  const matching = v.n.ebit > 0 ? v.dcf / v.n.ebit : 0;
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Market salary for Aroha's job" value={aroha} min={50_000} max={90_000} step={1_000} onChange={setAroha} fmt={$0} hint="What a café manager would cost" />
        <Slider label="Multiple of profit" value={multiple} min={1} max={6} step={0.25} onChange={setMultiple} fmt={(n) => `${n}×`} hint="Normalised profit before interest and tax" />
        <Slider label="Buyer's required return" value={rate} min={10} max={30} step={1} onChange={setRate} fmt={(n) => `${n}%`} />
        <Slider label="Profit growth a year" value={growth} min={-3} max={5} step={0.5} onChange={setGrowth} fmt={(n) => `${n}%`} />
      </div>
      <div>
        <p className="mb-1 text-sm font-semibold">Lease renewal after the {LEASE_LEFT} years left</p>
        <div className="flex flex-wrap gap-2">
          {[0, 3, 6].map((r) => <button key={r} type="button" className={toggle(renewal === r)} aria-pressed={renewal === r} onClick={() => setRenewal(r)}>{r ? `${r} more years` : "None"}</button>)}
        </div>
      </div>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.k}>
            <div className="flex flex-wrap justify-between gap-x-3 text-[15px]"><span className="font-semibold">{r.label}</span><span className="num"><strong>{$0(r.v)}</strong></span></div>
            <div className="mt-1 h-3 rounded bg-stone-200" aria-hidden><div className={`h-full rounded ${r.cls}`} style={{ width: `${(r.v / max) * 100}%` }} /></div>
            <p className="mt-1 text-xs text-stone-500">{r.note}</p>
          </div>
        ))}
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.supply}>Normalised profit before interest and tax: <strong>{$0(v.n.ebit)}</strong> ({$0(v.n.afterTax)} after tax), after paying {$0(v.n.market)} for the owners&apos; work at market rates.</Key>
        <Key color={INK.demand}>The multiple that matches the DCF: <strong>{matching.toFixed(1)}×</strong>.</Key>
        <Key color={INK.third}>Goodwill (value above the assets): <strong>{$0(v.goodwill.multiple)}</strong> by the multiple, <strong>{$0(v.goodwill.dcf)}</strong> by DCF.</Key>
        <Key color={INK.muted}>The shares: the café&apos;s value plus {$0(NET_CASH)} of cash after all debts. By the multiple, <strong>{$0(shareValue(v.byMultiple))}</strong>; by DCF, <strong>{$0(shareValue(v.dcf))}</strong>.</Key>
      </ul>
      <p className="text-xs text-stone-500">Kōwhai&apos;s year 2 accounts (to 31 March 2028). Assumed: Aroha&apos;s market salary, the resale values, the multiple, the required return, growth and the renewal. The DCF assumes spending on equipment about equals depreciation.</p>
    </Box>
  );
}
