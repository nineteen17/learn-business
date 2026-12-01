"use client";

import { useState } from "react";
import { INK, Key, Slider, money } from "@/components/economics/graph";
import { FLEXED, ROAST_MONTH, SALES, STATIC, WATERFALL, masterBudget } from "@/data/management/budgets";
import { isMaterial, variance } from "@/data/books/budget";
import { materialVariances } from "@/lib/management/decisions";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
const $0 = (n: number) => money(n, 0);
const signed = (n: number) => (n < 0 ? `−${$0(-n)}` : `+${$0(n)}`);

/* ───────────── the master budget ───────────── */

const STAFF = ["600", "601", "602", "605", "606"];

export function MasterBudgetTool() {
  const [g, setG] = useState(5);
  const b = masterBudget(g / 100);
  const sum = (f: (code: string) => boolean) => b.lines.filter((l) => f(l.code)).reduce((s, l) => s + l.budget, 0);
  const rows: { label: string; value: number; moves: boolean; step: string }[] = [
    { label: "Café sales", value: sum((c) => c === "400"), moves: true, step: "1 · Sales budget" },
    { label: "Catering sales", value: sum((c) => c === "410"), moves: false, step: "1 · Sales budget" },
    { label: "Cost of sales", value: -sum((c) => c === "cos"), moves: true, step: "2 · Purchases" },
    { label: "Card fees", value: -sum((c) => c === "622"), moves: true, step: "2 · Purchases" },
    { label: "Wages, KiwiSaver, holiday pay, ACC and salaries", value: -sum((c) => STAFF.includes(c)), moves: false, step: "3 · Labour" },
    { label: "Rent, power, insurance and other overheads", value: -sum((c) => !["400", "410", "cos", "622", "450", "460", ...STAFF].includes(c)), moves: false, step: "4 · Overheads" },
  ];
  return (
    <Box>
      <Slider label="Café sales growth on year 1" value={g} min={-5} max={12} step={1} onChange={setG} fmt={(n) => `${n > 0 ? "+" : ""}${n}%`} hint="Aroha and Ben budgeted +5%." />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[30rem] text-[15px]">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Step</th><th className="py-1 pr-2">Budget line</th><th className="py-1 text-right">Year 2 budget</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-stone-200">
                <td className="py-1 pr-2 text-sm text-stone-500">{r.step}</td>
                <td className="py-1 pr-2">{r.label}{r.moves && <span className="ml-1.5 rounded bg-sky-100 px-1.5 text-xs font-semibold text-sky-800">moves with sales</span>}</td>
                <td className="num py-1 text-right">{r.value < 0 ? `(${$0(-r.value)})` : $0(r.value)}</td>
              </tr>
            ))}
            <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1 pr-2 text-sm text-stone-500">5 · Profit and loss</td><td className="py-1 pr-2">Budgeted profit before tax</td><td className="num py-1 text-right">{$0(b.profitBeforeTax)}</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Sales: {$0(SALES.lastYear)} × {(1 + g / 100).toFixed(2)} = <strong>{$0(b.sales)}</strong>. Cost of sales and card fees keep year 1&apos;s share of sales; the rest stays as budgeted.</Key>
        <Key color={INK.supply}>Each 1% of growth adds about {$0((masterBudget(0.06).profitBeforeTax - masterBudget(0.05).profitBeforeTax))} of budgeted profit.</Key>
        <Key color={INK.muted}>6 · The cash budget comes next: GST, tax, loan repayments and dividends move cash without being in this profit (the Accounting course&apos;s cash flow forecast).</Key>
      </ul>
      <p className="text-xs text-stone-500">From Kōwhai&apos;s year 2 budget in the Accounting course. Wages are budgeted as fixed there, though they rise a little with sales (Part 1).</p>
    </Box>
  );
}

/* ───────────── static vs flexed ───────────── */

export function FlexTool() {
  const [flex, setFlex] = useState(true);
  const st = flex ? FLEXED : STATIC;
  const lines = st.lines.filter((l) => l.budget || l.actual);
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Which budget">
        <button type="button" className={toggle(!flex)} aria-pressed={!flex} onClick={() => setFlex(false)}>Static budget</button>
        <button type="button" className={toggle(flex)} aria-pressed={flex} onClick={() => setFlex(true)}>Flexed to actual sales</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] text-[15px]">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Year 2</th><th className="py-1 pr-2 text-right">{flex ? "Flexed budget" : "Budget"}</th><th className="py-1 pr-2 text-right">Actual</th><th className="py-1 text-right">Variance</th></tr></thead>
          <tbody>
            {lines.map((l) => {
              const v = variance(l, l.budget);
              const big = isMaterial(v.amount, l.budget);
              return (
                <tr key={l.code} className={cx("border-t border-stone-200", l.variable && flex && "bg-sky-50")}>
                  <td className="py-1 pr-2">{l.label}{l.variable && <span className="ml-1.5 rounded bg-sky-100 px-1.5 text-xs font-semibold text-sky-800">flexes</span>}</td>
                  <td className="num py-1 pr-2 text-right">{$0(l.budget)}</td>
                  <td className="num py-1 pr-2 text-right">{$0(l.actual)}</td>
                  <td className={cx("num py-1 text-right", big && (v.favourable ? "font-bold text-emerald-700" : "font-bold text-rose-700"))}>{v.nil ? "–" : `${$0(Math.abs(v.amount))} ${v.favourable ? "F" : "U"}`}</td>
                </tr>
              );
            })}
            <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1 pr-2">Profit before tax</td><td className="num py-1 pr-2 text-right">{$0(st.budget.profitBeforeTax)}</td><td className="num py-1 pr-2 text-right">{$0(st.actual.profitBeforeTax)}</td><td className="num py-1 text-right">{signed(st.actual.profitBeforeTax - st.budget.profitBeforeTax)}</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Café sales were {$0(SALES.actual)} against {$0(SALES.budget)}. Flexing multiplies the lines that move with sales by {$0(SALES.actual)} ÷ {$0(SALES.budget)} = {(SALES.actual / SALES.budget).toFixed(4)}.</Key>
        <Key color={INK.supply}>F = favourable (helps profit), U = unfavourable. Bold ones are big enough to explain ($500 or more, or 10% of the line).</Key>
        <Key color={INK.muted}>The sales line itself doesn&apos;t flex: its variance becomes the volume step in the next topic&apos;s waterfall.</Key>
      </ul>
    </Box>
  );
}

/* ───────────── the variance waterfall ───────────── */

function WaterBar({ from, to, lo, hi, color }: { from: number; to: number; lo: number; hi: number; color: string }) {
  const pos = (n: number) => ((n - lo) / (hi - lo)) * 100;
  return (
    <div className="relative h-5 w-full rounded bg-stone-100" aria-hidden>
      <div className="absolute top-0 h-full rounded" style={{ left: `${pos(Math.min(from, to))}%`, width: `${Math.max(0.6, Math.abs(pos(to) - pos(from)))}%`, background: color }} />
    </div>
  );
}

export function WaterfallTool() {
  const [sorted, setSorted] = useState(false);
  const steps = sorted ? [...WATERFALL.steps].sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount)) : WATERFALL.steps;
  const bars = steps.map((s, i) => {
    const from = WATERFALL.start + steps.slice(0, i).reduce((t, x) => t + x.amount, 0);
    return { ...s, from, to: from + s.amount };
  });
  const all = [WATERFALL.start, WATERFALL.end, ...bars.flatMap((b) => [b.from, b.to])];
  const lo = Math.floor((Math.min(...all) - 2000) / 1000) * 1000, hi = Math.ceil((Math.max(...all) + 2000) / 1000) * 1000;
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Order">
        <button type="button" className={toggle(!sorted)} aria-pressed={!sorted} onClick={() => setSorted(false)}>Volume first</button>
        <button type="button" className={toggle(sorted)} aria-pressed={sorted} onClick={() => setSorted(true)}>Biggest first</button>
      </div>
      <ol className="space-y-2 text-[15px]">
        <li className="grid grid-cols-[1fr_5.5rem] items-center gap-x-2 gap-y-0.5 sm:grid-cols-[16rem_1fr_6rem]"><strong className="col-span-2 sm:col-span-1">Budgeted profit</strong><WaterBar from={lo} to={WATERFALL.start} lo={lo} hi={hi} color={INK.text} /><span className="num text-right font-bold">{$0(WATERFALL.start)}</span></li>
        {bars.map((b) => (
          <li key={b.label} className="grid grid-cols-[1fr_5.5rem] items-center gap-x-2 gap-y-0.5 sm:grid-cols-[16rem_1fr_6rem]">
            <span className="col-span-2 leading-tight sm:col-span-1">{b.label}{b.flexing && <span className="ml-1 rounded bg-sky-100 px-1 text-xs font-semibold text-sky-800">volume</span>}</span>
            <WaterBar from={b.from} to={b.to} lo={lo} hi={hi} color={b.amount >= 0 ? "#10b981" : "#e11d48"} />
            <span className={cx("num text-right", b.amount >= 0 ? "text-emerald-700" : "text-rose-700")}>{signed(b.amount)}</span>
          </li>
        ))}
        <li className="grid grid-cols-[1fr_5.5rem] items-center gap-x-2 gap-y-0.5 border-t border-stone-300 pt-2 sm:grid-cols-[16rem_1fr_6rem]"><strong className="col-span-2 sm:col-span-1">Actual profit</strong><WaterBar from={lo} to={WATERFALL.end} lo={lo} hi={hi} color={INK.text} /><span className="num text-right font-bold">{$0(WATERFALL.end)}</span></li>
      </ol>
      <p className="text-xs text-stone-500">Bars start at {$0(lo)}, not zero, so the steps are visible.</p>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>The volume step: the extra café sales, less the extra cost of sales and card fees they&apos;d have needed at the budget&apos;s rates. Every other step compares actual with the <strong>flexed</strong> budget.</Key>
        <Key color={INK.text}>{$0(WATERFALL.start)} {WATERFALL.steps.map((s) => signed(s.amount)).join(" ")} = {$0(WATERFALL.end)}. Nothing is left unexplained.</Key>
      </ul>
      <p className="text-xs text-stone-500">From Kōwhai&apos;s year 2 books and budget (the Accounting course).</p>
    </Box>
  );
}

/* ───────────── standard costing ───────────── */

export function StandardCostTool() {
  const [price, setPrice] = useState(ROAST_MONTH.actualPrice);
  const [qty, setQty] = useState(ROAST_MONTH.actualQty);
  const v = materialVariances({ ...ROAST_MONTH, actualPrice: price, actualQty: qty });
  const label = (n: number) => (Math.abs(n) < 0.5 ? "none" : n > 0 ? "unfavourable" : "favourable");
  const loss = 1 - ROAST_MONTH.units / qty;
  return (
    <Box>
      <p className="text-[15px]">Standard: <strong>{ROAST_MONTH.stdQtyPerUnit.toFixed(3)} kg</strong> of green beans per roasted kg at <strong>{money(ROAST_MONTH.stdPrice)}/kg</strong>. This month: <strong>{ROAST_MONTH.units.toLocaleString("en-NZ")} kg</strong> of house blend roasted.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Price paid for green beans" value={price} min={8} max={10.5} step={0.05} onChange={setPrice} fmt={(n) => `${money(n)}/kg`} />
        <Slider label="Green beans used" value={qty} min={3_800} max={4_400} step={10} onChange={setQty} fmt={(n) => `${n.toLocaleString("en-NZ")} kg`} hint={`A roasting loss of ${(loss * 100).toFixed(1)}% (standard 15%)`} />
      </div>
      <table className="w-full max-w-xl text-[15px]">
        <tbody>
          <tr><td className="py-1 pr-2">Standard cost of what was made: {v.standardQty.toLocaleString("en-NZ")} kg × {money(ROAST_MONTH.stdPrice)}</td><td className="num py-1 text-right">{$0(v.standardCost)}</td></tr>
          <tr className="border-t border-stone-200"><td className="py-1 pr-2">Actual cost: {qty.toLocaleString("en-NZ")} kg × {money(price)}</td><td className="num py-1 text-right">{$0(v.actualCost)}</td></tr>
          <tr className="border-t border-stone-200"><td className="py-1 pr-2"><strong>Price variance</strong>: ({money(price)} − {money(ROAST_MONTH.stdPrice)}) × {qty.toLocaleString("en-NZ")}</td><td className={cx("num py-1 text-right font-bold", v.price > 0.5 ? "text-rose-700" : v.price < -0.5 ? "text-emerald-700" : "")}>{$0(Math.abs(v.price))} {label(v.price)}</td></tr>
          <tr className="border-t border-stone-200"><td className="py-1 pr-2"><strong>Usage variance</strong>: ({qty.toLocaleString("en-NZ")} − {v.standardQty.toLocaleString("en-NZ")}) × {money(ROAST_MONTH.stdPrice)}</td><td className={cx("num py-1 text-right font-bold", v.usage > 0.5 ? "text-rose-700" : v.usage < -0.5 ? "text-emerald-700" : "")}>{$0(Math.abs(v.usage))} {label(v.usage)}</td></tr>
          <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1 pr-2">Total: actual − standard</td><td className="num py-1 text-right">{$0(Math.abs(v.total))} {label(v.total)}</td></tr>
        </tbody>
      </table>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.supply}>Price variance: a question for whoever buys the beans. Usage variance: a question for the roaster (yield, waste, a bad batch).</Key>
        <Key color={INK.muted}>The usage variance is priced at the standard {money(ROAST_MONTH.stdPrice)}, so a price rise doesn&apos;t leak into it.</Key>
      </ul>
      <p className="text-xs text-stone-500">Southern Roasters&apos; month is assumed for teaching.</p>
    </Box>
  );
}
