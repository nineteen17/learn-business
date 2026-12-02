"use client";

import { useState } from "react";
import { INK, Key, Slider } from "@/components/economics/graph";
import { LEASE_OR_BUY, leaseOrBuy, BUFFER, FREE_CASH, NEED, PLANS, planResult } from "@/data/finance/funding";
import { COVENANTS } from "@/data/finance/borrowing";
import { Y2_POSITION } from "@/data/finance/cash";
import { cx } from "@/lib/ui";
import { $0, Box, Gauge, pc, toggle } from "./kit";

/* ───────────── lease or buy ───────────── */

export function LeaseBuyTool() {
  const [monthly, setMonthly] = useState(LEASE_OR_BUY.leaseMonthly);
  const [resale, setResale] = useState(LEASE_OR_BUY.resale);
  const [rate, setRate] = useState(LEASE_OR_BUY.borrowRate * 100);
  const r = leaseOrBuy({ leaseMonthly: monthly, resale, borrowRate: rate / 100 });
  const rows = r.buy.map((b, y) => ({ y, b, l: r.lease[y] }));
  const max = Math.max(r.pvBuy, r.pvLease);
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Lease payment a month" value={monthly} min={250} max={450} step={10} onChange={setMonthly} fmt={$0} hint="Servicing included" />
        <Slider label="Resale after 5 years" value={resale} min={0} max={8_000} step={500} onChange={setResale} fmt={$0} />
        <Slider label="Borrowing rate" value={rate} min={5} max={15} step={0.5} onChange={setRate} fmt={(n) => `${n}%`} hint={`After tax: ${pc(r.rate, 2)}`} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[22rem] text-sm">
          <caption className="sr-only">After-tax cash flows of buying and leasing, by year</caption>
          <thead><tr className="text-left text-stone-500"><th className="py-1 pr-2 font-semibold">Year</th><th className="py-1 pr-2 text-right font-semibold">Buy</th><th className="py-1 text-right font-semibold">Lease</th></tr></thead>
          <tbody className="num">
            {rows.map((x) => (
              <tr key={x.y} className="border-t border-stone-200">
                <td className="py-1 pr-2">{x.y === 0 ? "Today" : x.y}</td>
                <td className="py-1 pr-2 text-right">{$0(x.b)}</td>
                <td className="py-1 text-right">{$0(x.l)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-2">
        {[{ k: "buy", label: "Buy, with a loan", v: r.pvBuy }, { k: "lease", label: "Lease", v: r.pvLease }].map((o) => (
          <div key={o.k}>
            <div className="flex justify-between text-[15px]"><span className="font-semibold">{o.label}</span><span className="num">present cost <strong>{$0(o.v)}</strong></span></div>
            <div className="mt-1 h-3 rounded bg-stone-200" aria-hidden>
              <div className={cx("h-full rounded", r.cheaper === o.k ? "bg-emerald-500/70" : "bg-stone-400/70")} style={{ width: `${(o.v / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.supply}><strong>{r.cheaper === "buy" ? "Buying" : "Leasing"}</strong> is cheaper by {$0(Math.abs(r.pvBuy - r.pvLease))} in today&apos;s dollars.</Key>
        <Key color={INK.demand}>The lease breaks even at <strong>{$0(r.breakEven)} a month</strong>: below that, lease; above it, buy.</Key>
      </ul>
      <p className="text-xs text-stone-500">Buying: {$0(LEASE_OR_BUY.cost)} today; tax saved on Investment Boost and {pc(LEASE_OR_BUY.dvRate, 0)} diminishing-value depreciation; {$0(LEASE_OR_BUY.servicing)} a year servicing; sold after 5 years with tax on depreciation recovered. Leasing: payments deductible, counted at each year end. Both discounted at the after-tax borrowing rate. Example figures.</p>
    </Box>
  );
}

/* ───────────── funding the second site ───────────── */

export function FundingTool() {
  const [key, setKey] = useState("mix");
  const [scale, setScale] = useState(100);
  const [drop, setDrop] = useState(0);
  const p = PLANS.find((x) => x.key === key)!;
  const r = planResult(p, { salesScale: scale / 100, drop: drop / 100 });
  const all = PLANS.map((x) => ({ x, r: planResult(x, { salesScale: scale / 100, drop: drop / 100 }) }));
  const parts = [
    { label: "Kōwhai's cash", v: p.cash, cls: "bg-sky-300" },
    { label: "Bank loan", v: p.bank, cls: "bg-amber-400" },
    { label: "Equipment finance", v: p.equipment, cls: "bg-orange-300" },
    { label: "New shareholder", v: p.investor, cls: "bg-violet-300" },
  ].filter((x) => x.v > 0);
  return (
    <Box>
      <div className="flex flex-wrap gap-2">
        {PLANS.map((x) => <button key={x.key} type="button" className={toggle(key === x.key)} aria-pressed={key === x.key} onClick={() => setKey(x.key)}>{x.name}</button>)}
      </div>
      <p className="text-sm text-stone-600">{p.blurb}</p>
      <div>
        <div className="flex h-8 overflow-hidden rounded-lg bg-stone-200 text-xs font-semibold" role="img" aria-label={`${$0(NEED)} from: ${parts.map((x) => `${x.label} ${$0(x.v)}`).join(", ")}`}>
          {parts.map((x) => <div key={x.label} className={`${x.cls} flex items-center justify-center overflow-hidden whitespace-nowrap`} style={{ width: `${(x.v / NEED) * 100}%` }}>{x.v / NEED > 0.15 ? $0(x.v) : ""}</div>)}
        </div>
        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-600">
          {parts.map((x) => <li key={x.label} className="flex items-center gap-1.5"><span className={`inline-block h-3 w-3 rounded ${x.cls}`} />{x.label} {$0(x.v)}</li>)}
        </ul>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="The site's sales, against forecast" value={scale} min={60} max={120} step={5} onChange={setScale} fmt={(n) => `${n}%`} />
        <Slider label="The first café's profit falls by" value={drop} min={0} max={60} step={5} onChange={setDrop} fmt={(n) => `${n}%`} hint="A bad year" />
      </div>
      <Gauge label="Cash left after paying in" value={r.cashLeft} max={FREE_CASH} limit={BUFFER} fmt={$0} ok={r.bufferOk}
        note={`${$0(FREE_CASH)} not already owed, less ${$0(p.cash)} into the site. Should stay above the ${$0(BUFFER)} buffer.`} />
      <Gauge label="Interest cover" value={r.cover} max={20} limit={COVENANTS.minCover} fmt={(n) => `${n.toFixed(1)}×`} ok={r.coverOk}
        note={`Year 2's profit before interest and tax${drop ? `, less ${drop}%` : ""}, ÷ next year's interest on old and new loans (${$0(r.newInterest)} new). At least ${COVENANTS.minCover}×.`} />
      <Gauge label="Debt-to-equity" value={r.gearing} max={2} limit={COVENANTS.maxDebtToEquity} fmt={(n) => n.toFixed(2)} ok={r.gearingOk}
        note={`${$0(r.debt)} owed ÷ ${$0(Y2_POSITION.equity)} of equity. No more than ${COVENANTS.maxDebtToEquity}.`} />
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Repayments on the new borrowing: <strong>{$0(r.repaymentsYear)}</strong> a year.</Key>
        <Key color={r.ownersNpv >= 0 ? INK.supply : "#e11d48"}>Value the site adds for Ben and Aroha (NPV at 12%): <strong>{$0(r.ownersNpv)}</strong>{p.investorShare ? `, after the investor's ${pc(p.investorShare, 0)} share (worth ${$0(r.investorGets)} for ${$0(p.investor)} paid)` : ""}.</Key>
      </ul>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[30rem] text-sm">
          <caption className="mb-1 text-left text-xs font-semibold text-stone-500">All four plans with these settings</caption>
          <thead><tr className="text-left text-stone-500"><th className="py-1 pr-2 font-semibold">Plan</th><th className="py-1 pr-2 text-right font-semibold">Buffer</th><th className="py-1 pr-2 text-right font-semibold">Cover</th><th className="py-1 pr-2 text-right font-semibold">D/E</th><th className="py-1 text-right font-semibold">Owners&apos; NPV</th></tr></thead>
          <tbody className="num">
            {all.map(({ x, r: q }) => (
              <tr key={x.key} className={cx("border-t border-stone-200", x.key === key && "bg-white font-semibold")}>
                <td className="py-1 pr-2">{x.name}</td>
                <td className="py-1 pr-2 text-right">{q.bufferOk ? "✓" : "✗"}</td>
                <td className="py-1 pr-2 text-right">{q.cover.toFixed(1)}× {q.coverOk ? "✓" : "✗"}</td>
                <td className="py-1 pr-2 text-right">{q.gearing.toFixed(2)} {q.gearingOk ? "✓" : "✗"}</td>
                <td className="py-1 text-right">{$0(q.ownersNpv)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-stone-500">Kōwhai at the end of year 2, from its books. Loans: bank {pc(p.bankRate)} over {p.bankYears} years, equipment finance {pc(p.equipmentRate)} over {p.equipmentYears} years. The investor&apos;s terms, the rates and the covenants are examples.</p>
    </Box>
  );
}
