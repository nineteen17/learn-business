"use client";

import { useState } from "react";
import { BARISTA_OUTPUT, diminishingFrom, marginalProducts } from "@/lib/economics/firm";
import { demandPrice, supplyPrice, withTariff, type Demand, type Supply } from "@/lib/economics/market";
import { BARISTA_HOUR, INGREDIENT_SHARE } from "@/data/economics/kowhai";
import { Area, Curve, Dot, FILL, Graph, HLine, INK, Key, Slider, money, whole } from "./graph";
import { cx } from "@/lib/ui";

/* ───────────── one more hour: thinking at the margin ───────────── */

/** an assumed weekday afternoon: sales (GST-exclusive) in each hour after 2pm */
export const LATE_HOURS = [
  { label: "2–3pm", sales: 190 },
  { label: "3–4pm", sales: 120 },
  { label: "4–5pm", sales: 75 },
  { label: "5–6pm", sales: 45 },
  { label: "6–7pm", sales: 25 },
];
/** power, lights and the machine for an hour: an assumed figure */
export const POWER_HOUR = 4;
export const hourCost = () => BARISTA_HOUR + POWER_HOUR;
/** what an hour adds to profit: the sales left after ingredients, less the barista and the power */
export const hourProfit = (sales: number) => Math.round((sales * (1 - INGREDIENT_SHARE) - hourCost()) * 100) / 100;

export function MarginalHour() {
  const [open, setOpen] = useState(5); // hours past 2pm (5 = until 7pm)
  const total = LATE_HOURS.slice(0, open).reduce((s, h) => s + hourProfit(h.sales), 0);
  const best = LATE_HOURS.findIndex((h) => hourProfit(h.sales) < 0);
  const max = Math.max(...LATE_HOURS.map((h) => Math.abs(hourProfit(h.sales))));
  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
      <Slider label="Close at" value={open} min={0} max={5} step={1} onChange={setOpen} fmt={(n) => `${n + 2}pm`} hint="Each hour after 2pm costs a barista and power, and brings in that hour's sales." />
      <ul className="space-y-2">
        {LATE_HOURS.map((h, i) => {
          const pr = hourProfit(h.sales);
          const on = i < open;
          return (
            <li key={h.label} className={cx("grid grid-cols-[4.5rem_minmax(0,1fr)_5.5rem] items-center gap-3 text-sm", !on && "opacity-40")}>
              <span className="font-semibold">{h.label}</span>
              <span className="relative h-6 rounded bg-stone-200/70">
                <span className="absolute inset-y-0 left-1/2 w-px bg-stone-400" />
                <span className={cx("absolute inset-y-0.5 rounded", pr >= 0 ? "left-1/2 bg-emerald-500" : "right-1/2 bg-rose-500")} style={{ width: `${(Math.abs(pr) / max) * 50}%` }} />
              </span>
              <span className={cx("num text-right font-semibold", pr >= 0 ? "text-emerald-700" : "text-rose-700")}>{pr >= 0 ? "+" : "−"}{money(Math.abs(pr))}</span>
            </li>
          );
        })}
      </ul>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.muted}>Each bar is what <strong>that one hour</strong> adds to profit: its sales, less about {Math.round(INGREDIENT_SHARE * 100)}% for ingredients (Kōwhai&apos;s cost of sales ÷ sales), less a barista ({money(BARISTA_HOUR)} an hour: Mia&apos;s $26 plus KiwiSaver and holiday pay) and about {money(POWER_HOUR, 0)} of power.</Key>
        <Key color={INK.text}>Closing at <strong>{open + 2}pm</strong>, the late hours add <strong>{total >= 0 ? "" : "−"}{money(Math.abs(total))}</strong> a day.</Key>
        <Key color={INK.muted}>The best closing time is <strong>{best + 2}pm</strong>: the last hour that still adds more than it costs. The {LATE_HOURS[best].label} hour brings in sales, but less than it costs to stay open. Looking at the <em>average</em> hour (still profitable) would have hidden that.</Key>
      </ul>
      <p className="text-xs text-stone-500">The hourly sales and power are assumed figures; the barista&apos;s rate and the ingredient share are Kōwhai&apos;s.</p>
    </div>
  );
}

/* ───────────── baristas and diminishing returns ───────────── */

export function BaristaProduct() {
  const [n, setN] = useState(3);
  const mp = marginalProducts();
  const from = diminishingFrom();
  const maxOut = Math.max(...BARISTA_OUTPUT);
  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
      <Slider label="Baristas on the one machine" value={n} min={1} max={6} step={1} onChange={setN} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-2 text-sm font-semibold">Coffees an hour (total)</div>
          <ul className="space-y-1.5">
            {BARISTA_OUTPUT.slice(1).map((o, i) => (
              <li key={i} className={cx("grid grid-cols-[1.5rem_minmax(0,1fr)_2.5rem] items-center gap-2 text-sm", i >= n && "opacity-35")}>
                <span className="num text-stone-500">{i + 1}</span>
                <span className="h-5 rounded bg-stone-200/70"><span className="block h-full rounded bg-sky-600" style={{ width: `${(o / maxOut) * 100}%` }} /></span>
                <span className="num text-right">{o}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-2 text-sm font-semibold">What each extra barista adds</div>
          <ul className="space-y-1.5">
            {mp.map((m, i) => (
              <li key={i} className={cx("grid grid-cols-[1.5rem_minmax(0,1fr)_2.5rem] items-center gap-2 text-sm", i >= n && "opacity-35")}>
                <span className="num text-stone-500">{i + 1}</span>
                <span className="h-5 rounded bg-stone-200/70"><span className={cx("block h-full rounded", m < 0 ? "bg-rose-500" : i + 1 >= from ? "bg-amber-500" : "bg-emerald-500")} style={{ width: `${(Math.abs(m) / Math.max(...mp)) * 100}%` }} /></span>
                <span className={cx("num text-right", m < 0 && "text-rose-700")}>{m > 0 ? "+" : ""}{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>With <strong>{n}</strong> barista{n === 1 ? "" : "s"}: <strong>{BARISTA_OUTPUT[n]} coffees an hour</strong>, {(BARISTA_OUTPUT[n] / n).toFixed(1)} each on average.</Key>
        <Key color={n >= from ? INK.supply : "#10b981"}>Barista {n} added <strong>{mp[n - 1]}</strong>. {n < from ? "The second barista adds more than the first: one makes coffee while the other takes orders." : mp[n - 1] < 0 ? "Negative: they're in each other's way, and output falls." : "Less than the one before: diminishing returns. The machine and bench are fixed, so each extra person has less to work with."}</Key>
        <Key color={INK.muted}>Diminishing returns start at barista <strong>{from}</strong>. It&apos;s a short-run idea: in the long run Kōwhai could buy a second machine, and the table would change.</Key>
      </ul>
      <p className="text-xs text-stone-500">The coffees-an-hour figures are a model, not Kōwhai&apos;s books.</p>
    </div>
  );
}

/* ───────────── a tariff ───────────── */

/** bicycles in a country that imports most of them: price per bike, thousands of bikes a year */
export const BIKES_D: Demand = { a: 1000, b: 2 };
export const BIKES_S: Supply = { c: 100, d: 3 };
export const WORLD_PRICE = 400;

export function TariffGraph() {
  const [t, setT] = useState(100);
  const r = withTariff(BIKES_D, BIKES_S, WORLD_PRICE, t);
  const pw = WORLD_PRICE, pt = pw + t;
  const X = { min: 0, max: 400, label: "Bikes a year (thousands)", ticks: [0, 100, 200, 300, 400], fmt: whole };
  const Y = { min: 0, max: 1000, label: "Price per bike", ticks: [0, 200, 400, 600, 800, 1000], fmt: (n: number) => `$${n}` };
  const m = (thousands: number) => `$${(thousands / 1000).toFixed(1)}m`;
  return (
    <div className="grid gap-5 rounded-2xl border border-stone-200 bg-stone-50 p-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] sm:p-5">
      <Graph x={X} y={Y} title="A tariff on imported bikes">
        {t > 0 && (
          <>
            <Area fill={FILL.tax} points={[[r.taxed.made, pw], [r.taxed.demanded, pw], [r.taxed.demanded, pt], [r.taxed.made, pt]]} />
            <Area fill={FILL.loss} points={[[r.free.made, pw], [r.taxed.made, pw], [r.taxed.made, pt]]} />
            <Area fill={FILL.loss} points={[[r.taxed.demanded, pw], [r.free.demanded, pw], [r.taxed.demanded, pt]]} />
          </>
        )}
        <Curve f={(q) => demandPrice(BIKES_D, q)} color={INK.demand} label="Demand here" labelAt={330} />
        <Curve f={(q) => supplyPrice(BIKES_S, q)} color={INK.supply} label="Made here" labelAt={250} />
        <HLine y={pw} color={INK.muted} label="World price" />
        {t > 0 && <HLine y={pt} color={INK.third} label="+ tariff" />}
        <Dot x={r.taxed.made} y={pt} color={INK.supply} />
        <Dot x={r.taxed.demanded} y={pt} color={INK.demand} />
      </Graph>
      <div className="space-y-4">
        <Slider label="Tariff per imported bike" value={t} min={0} max={250} step={10} onChange={setT} fmt={(n) => money(n, 0)} />
        <ul className="space-y-2 text-[15px] leading-snug">
          <Key color={INK.muted}>With free trade, bikes sell at the <strong>world price, {money(pw, 0)}</strong>. People buy {whole(r.free.demanded)}k; local firms make {whole(r.free.made)}k; {whole(r.free.imports)}k are imported.</Key>
          <Key color={INK.third}>The tariff raises the price here to <strong>{money(pt, 0)}</strong>. People buy {whole(r.taxed.demanded)}k, local firms make {whole(r.taxed.made)}k, imports fall to {whole(r.taxed.imports)}k.</Key>
          <Key fill={FILL.tax}><strong>Tariff revenue {m(r.revenue)}</strong> a year: paid by local buyers, not by foreign firms.</Key>
          <Key color={INK.supply}>Local bike makers <strong>gain {m(r.producersGain)}</strong>. Buyers <strong>lose {m(r.buyersLose)}</strong>.</Key>
          <Key fill={FILL.loss}><strong>Deadweight loss {m(r.deadweight)}</strong>: bikes now made here at a higher cost than importing them (left triangle), and bikes no longer bought (right).</Key>
        </ul>
        <p className="text-xs text-stone-500">A model with made-up numbers. Buyers&apos; loss = makers&apos; gain + tariff revenue + deadweight loss, to the dollar.</p>
      </div>
    </div>
  );
}
