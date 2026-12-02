"use client";

import { useState } from "react";
import { INK, Key, Slider, money } from "@/components/economics/graph";
import { BORROW, COVENANTS, OFFERS, Y1, afterBorrowing, offerCost } from "@/data/finance/borrowing";
import { $0, Box, Gauge, pc } from "./kit";

/* ───────────── what each kind of borrowing really costs ───────────── */

export function LendersTool() {
  const [months, setMonths] = useState(9);
  const rows = OFFERS.map((o) => ({ ...o, ...offerCost(o, o.key === "mca" ? months : undefined) })).sort((a, z) => a.effective - z.effective);
  const max = Math.max(...rows.map((r) => r.effective));
  return (
    <Box>
      <Slider label="Months to repay the cash advance" value={months} min={4} max={18} step={1} onChange={setMonths} fmt={(n) => `${n} months`} hint="Busier trading repays it faster" />
      <ul className="space-y-3">
        {rows.map((o) => (
          <li key={o.key}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-[15px]">
              <span className="font-semibold">{o.name}</span>
              <span className="num"><strong>{pc(o.effective)}</strong> a year · {$0(o.dollars)}</span>
            </div>
            <div className="relative mt-1 h-3 rounded bg-stone-200" aria-hidden>
              <div className="absolute inset-y-0 left-0 rounded" style={{ width: `${(o.effective / max) * 100}%`, background: o.key === "mca" ? INK.third : INK.demand, opacity: 0.75 }} />
            </div>
            <p className="mt-1 text-xs text-stone-500">{o.how}. {o.note}</p>
          </li>
        ))}
      </ul>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Each yearly cost is worked out from the offer&apos;s actual monthly cash flows, fees included (the rate that makes the money received equal to the payments, compounded over a year).</Key>
        <Key color={INK.third}>The cash advance&apos;s fee is fixed at {$0(BORROW * 0.18)}: repaid over {months} months, it costs {pc(offerCost(OFFERS.find((o) => o.key === "mca")!, months).effective)} a year.</Key>
      </ul>
      <p className="text-xs text-stone-500">Borrowing {$0(BORROW)}. Example offers, not today&apos;s market. Dollar costs are interest and fees over each offer&apos;s term.</p>
    </Box>
  );
}

/* ───────────── what the bank tests ───────────── */

export function CovenantTool() {
  const [extra, setExtra] = useState(100_000);
  const [rate, setRate] = useState(9.5);
  const [drop, setDrop] = useState(0);
  const a = afterBorrowing(extra, rate / 100, drop / 100);
  const maxByGearing = Math.max(0, Y1.equity * COVENANTS.maxDebtToEquity - Y1.debt);
  const maxByCover = Math.max(0, (a.ebit / COVENANTS.minCover - Y1.interest) / (rate / 100));
  const maxBoth = Math.min(maxByGearing, maxByCover);
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Extra borrowing" value={extra} min={0} max={250_000} step={10_000} onChange={setExtra} fmt={$0} />
        <Slider label="Interest rate on it" value={rate} min={5} max={15} step={0.5} onChange={setRate} fmt={(n) => `${n}%`} />
        <Slider label="Profit falls by" value={drop} min={0} max={80} step={5} onChange={setDrop} fmt={(n) => `${n}%`} hint="A bad year" />
      </div>
      <Gauge label="Interest cover" value={a.cover} max={Math.max(20, COVENANTS.minCover * 2)} limit={COVENANTS.minCover} fmt={(n) => `${n.toFixed(1)}×`} ok={a.coverOk}
        note={`${$0(a.ebit)} profit before interest and tax ÷ ${$0(a.interest)} interest. Must be at least ${COVENANTS.minCover}×.`} />
      <Gauge label="Debt-to-equity" value={a.gearing} max={2} limit={COVENANTS.maxDebtToEquity} fmt={(n) => n.toFixed(2)} ok={a.gearingOk}
        note={`${$0(a.debt)} owed ÷ ${$0(Y1.equity)} of equity. Must be no more than ${COVENANTS.maxDebtToEquity}.`} />
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Most Kōwhai could borrow and pass both tests{drop ? ` after a ${drop}% fall in profit` : ""}: <strong>{$0(maxBoth)}</strong> (gearing allows {$0(maxByGearing)}; interest cover {$0(maxByCover)}).</Key>
        <Key color={INK.supply}>With {$0(extra)} borrowed, profit could fall {a.headroom > 0 ? <strong>{pc(a.headroom, 0)}</strong> : <strong>not at all</strong>} from year 1&apos;s before interest cover breaks {COVENANTS.minCover}×.</Key>
      </ul>
      <p className="text-xs text-stone-500">Starting point: Kōwhai&apos;s year 1 accounts ({money(Y1.ebit)} profit before interest and tax, {money(Y1.interest)} interest, {money(Y1.debt)} owed, {money(Y1.equity)} equity). New borrowing is counted at a full year&apos;s interest, before the second site earns anything. The covenants are examples.</p>
    </Box>
  );
}
