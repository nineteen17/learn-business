"use client";

import { useState } from "react";
import { INK, Key, Slider, money } from "@/components/economics/graph";
import { seeded } from "@/data/study/core";
import { acquisitionCost, adBreakEvenSales, daysToDetect, expectedYears, funnel, lifetimeValue, roas, stampCard, starValue } from "@/lib/management/customers";
import { BOOKS } from "@/data/management/kowhai";
import { AVG_ORDER } from "@/data/management/operations";
import {
  AUGUST, CARD, CATERING_YEAR, CUSTOMER_TYPES, DAILY_SD, DAY_ORDERS, DAY_SALES, DISCOUNT_RATE, FUNNELS, RATING, RATIO, SEGMENTS, STAR_LIFT, WINTER_AD,
} from "@/data/management/customers";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
const pc = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
const $0 = (n: number) => money(n, 0);
const r = (n: number) => Math.round(n).toLocaleString("en-NZ");
const Note = ({ children }: { children: React.ReactNode }) => <p className="text-xs text-stone-500">{children}</p>;

/* ───────────── segments ───────────── */

export function SegmentTool() {
  const [rows, setRows] = useState(SEGMENTS.map((s) => ({ ...s, orders: DAY_ORDERS * s.share })));
  const set = (i: number, k: "orders" | "spend") => (v: number) => setRows(rows.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const orders = rows.reduce((s, x) => s + x.orders, 0);
  const sales = rows.reduce((s, x) => s + x.orders * x.spend, 0);
  const changed = Math.abs(sales - DAY_SALES) > 1;
  return (
    <Box>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] text-[15px]">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Segment</th><th className="py-1 pr-2 text-right">Orders a day</th><th className="py-1 pr-2 text-right">Share of orders</th><th className="py-1 pr-2 text-right">Sales a day</th><th className="py-1 pr-2 text-right">Share of sales</th><th className="py-1 text-right">10 more orders a week</th></tr></thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.key} className="border-t border-stone-200">
                <td className="py-1 pr-2"><span className="font-semibold">{x.name}</span><span className="block text-xs text-stone-500">{x.when}</span></td>
                <td className="num py-1 pr-2 text-right">{x.orders.toFixed(1)}</td>
                <td className="num py-1 pr-2 text-right">{pc(x.orders / orders, 0)}</td>
                <td className="num py-1 pr-2 text-right">{$0(x.orders * x.spend)}</td>
                <td className="num py-1 pr-2 text-right">{pc((x.orders * x.spend) / sales, 0)}</td>
                <td className="num py-1 text-right">{$0(10 * x.spend * RATIO * 52)} a year</td>
              </tr>
            ))}
            <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1">All four</td><td className="num py-1 pr-2 text-right">{orders.toFixed(1)}</td><td /><td className="num py-1 pr-2 text-right">{$0(sales)}</td><td /><td /></tr>
          </tbody>
        </table>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {rows.map((x, i) => (
          <div key={x.key} className="space-y-2 rounded-xl border border-stone-200 bg-white p-3">
            <div className="text-sm font-bold">{x.name}</div>
            <Slider label="Orders a day" value={Math.round(x.orders * 10) / 10} min={0} max={80} step={0.5} onChange={set(i, "orders")} fmt={(n) => n.toFixed(1)} />
            <Slider label="Spend an order (ex GST)" value={x.spend} min={3} max={30} step={0.1} onChange={set(i, "spend")} fmt={(n) => money(n)} />
          </div>
        ))}
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Sales a day = Σ orders × spend for each segment. The books say <strong>{$0(DAY_SALES)}</strong> a day (year 1&apos;s {$0(BOOKS.cafeSales)} ÷ 365).{changed && <> Your split gives <strong>{$0(sales)}</strong>: {sales > DAY_SALES ? "more" : "less"} than Kōwhai really sold, so another segment would have to shrink.</>}</Key>
        <Key color={INK.supply}>The last column is 10 more orders a week × spend × the {pc(RATIO)} contribution margin × 52 weeks: what winning a little more of each segment is worth.</Key>
        <Key color={INK.third}>Catering is a fifth, business-to-business segment: {CATERING_YEAR.jobs} jobs and {$0(CATERING_YEAR.sales)} in year 1, sold by quote (next topic).</Key>
      </ul>
      <button type="button" className={toggle(false)} onClick={() => setRows(SEGMENTS.map((s) => ({ ...s, orders: DAY_ORDERS * s.share })))}>Back to Kōwhai&apos;s split</button>
      <Note>The totals are Kōwhai&apos;s year 1 books. The split into segments is assumed; passers-by&apos;s spend is worked out so the four add up to the books.</Note>
    </Box>
  );
}

/* ───────────── funnel ───────────── */

export function FunnelTool() {
  const [k, setK] = useState(0);
  const f = FUNNELS[k];
  const [rates, setRates] = useState(FUNNELS.map((x) => x.steps.map((s) => s.rate)));
  const rs = rates[k];
  const counts = funnel(f.start, rs);
  const end = counts[counts.length - 1];
  const setRate = (i: number) => (v: number) => setRates(rates.map((row, j) => (j === k ? row.map((x, m) => (m === i ? v / 100 : x)) : row)));
  const gains = rs.map((_, i) => funnel(f.start, rs.map((x, m) => (m === i ? Math.min(1, x + 0.1) : x)))[rs.length] - end);
  const best = gains.indexOf(Math.max(...gains));
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Funnel">
        {FUNNELS.map((x, i) => <button key={x.key} type="button" className={toggle(i === k)} aria-pressed={i === k} onClick={() => setK(i)}>{x.name}</button>)}
      </div>
      <p className="text-[15px]">{f.story}</p>
      <div className="space-y-1.5" role="img" aria-label={`Funnel: ${counts.map((c) => Math.round(c)).join(", ")}`}>
        {[`Start: ${f.unit}`, ...f.steps.map((s) => s.name)].map((name, i) => (
          <div key={name} className="flex items-center gap-2 text-sm">
            <span className="w-40 shrink-0 sm:w-56">{name}</span>
            <div className="h-6 flex-1 rounded bg-white ring-1 ring-stone-200">
              <div className="h-6 rounded" style={{ width: `${(counts[i] / f.start) * 100}%`, background: i === 0 ? INK.muted : INK.demand }} />
            </div>
            <span className="num w-12 text-right font-semibold">{r(counts[i])}</span>
          </div>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {f.steps.map((s, i) => <Slider key={s.name} label={`${s.name}`} value={Math.round(rs[i] * 100)} min={0} max={100} step={5} onChange={setRate(i)} fmt={(n) => `${n}%`} hint={`Assumed: ${pc(f.steps[i].rate, 0)}`} />)}
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>{f.start} × {rs.map((x) => pc(x, 0)).join(" × ")} = <strong>{end.toFixed(1)}</strong> at the end, worth {money(f.valueEach, 0)} each ({f.valueLabel}): <strong>{$0(end * f.valueEach)}</strong>.</Key>
        <Key color={INK.supply}>Ten points more at each step, one at a time: {f.steps.map((s, i) => <span key={s.name} className={cx(i === best && "font-bold")}>{i > 0 && "; "}{s.name.toLowerCase()} +{gains[i].toFixed(1)}</span>)}. The biggest gain is at <strong>{f.steps[best].name.toLowerCase()}</strong>.</Key>
      </ul>
      <Note>The conversion rates are assumed. Catering&apos;s jobs and sales are year 1&apos;s books.</Note>
    </Box>
  );
}

/* ───────────── advertising ───────────── */

export function AdTestTool() {
  const [cost, setCost] = useState(WINTER_AD.cost);
  const [sd, setSd] = useState(DAILY_SD);
  const [lift, setLift] = useState(0);
  const [seed, setSeed] = useState(7);
  const sales = adBreakEvenSales(cost, RATIO);
  const ordersNeeded = sales / AVG_ORDER;
  const perDay = ordersNeeded / WINTER_AD.days;
  const days = daysToDetect(sd, perDay);
  const base = AUGUST.v.customers;
  /* four weeks without the ad and four with it, with ordinary day-to-day swings */
  const rng = seeded(seed);
  const normal = () => { let u = 0; for (let i = 0; i < 6; i++) u += rng(); return (u - 3) * Math.SQRT2; };
  const off = Array.from({ length: 28 }, () => base + sd * normal());
  const on = Array.from({ length: 28 }, () => base + lift + sd * normal());
  const avg = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
  const diff = avg(on) - avg(off);
  const max = Math.max(...off, ...on);
  const campaignSales = (base + lift) * AVG_ORDER * WINTER_AD.days;
  const extraProfit = lift * WINTER_AD.days * AVG_ORDER * RATIO - cost;
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Ad cost (ex GST)" value={cost} min={100} max={2000} step={50} onChange={setCost} fmt={(n) => money(n, 0)} hint="The Winter warmers ads: $400" />
        <Slider label="Normal day-to-day swing" value={sd} min={4} max={20} step={1} onChange={setSd} fmt={(n) => `±${n} orders`} hint="A standard deviation (assumed: 12)" />
        <Slider label="What the ad really adds" value={lift} min={0} max={10} step={0.5} onChange={setLift} fmt={(n) => `${n} orders a day`} hint="Unknown in real life: try a few" />
      </div>
      <p className="text-lg">To pay for itself the ad must bring <strong className="num">{r(ordersNeeded)}</strong> extra orders in a month: <strong className="num">{perDay.toFixed(1)} a day</strong>.</p>
      <div>
        <div className="flex h-28 items-end gap-px" role="img" aria-label={`28 days without the ad averaging ${avg(off).toFixed(1)} orders, then 28 days with it averaging ${avg(on).toFixed(1)}`}>
          {[...off, ...on].map((x, i) => <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${(x / max) * 100}%`, background: i < 28 ? INK.muted : INK.demand }} />)}
        </div>
        <div className="mt-1 flex justify-between text-xs text-stone-500"><span>4 weeks without the ad: average {avg(off).toFixed(1)} orders a day</span><span>4 weeks with it: {avg(on).toFixed(1)}</span></div>
      </div>
      <button type="button" className={toggle(false)} onClick={() => setSeed(seed + 1)}>New random weeks</button>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>This time the weeks with the ad averaged <strong>{diff >= 0 ? "+" : "−"}{Math.abs(diff).toFixed(1)}</strong> orders a day against the weeks without{lift === 0 ? ", though the ad added nothing" : `, though the ad really added ${lift}`}. Press &ldquo;New random weeks&rdquo; a few times: the gap jumps around.</Key>
        <Key color={INK.supply}>To tell {perDay.toFixed(1)} extra orders a day from swings of ±{sd} reliably (the usual 5% test with 80% power) takes about <strong>{r(days)} days</strong> with the ad and {r(days)} without.</Key>
        <Key color={INK.third}>Return on ad spend = sales during the month ÷ ad cost = {$0(campaignSales)} ÷ {money(cost, 0)} = <strong>{roas(campaignSales, cost).toFixed(0)}</strong>. Looks great; but the profit the ad itself made is {extraProfit < 0 ? "−" : ""}{$0(Math.abs(extraProfit))}.</Key>
      </ul>
      <Note>August&apos;s orders a day come from the books ({base.toFixed(0)} a day). The day-to-day swing is assumed, and the weeks are simulated.</Note>
    </Box>
  );
}

/* ───────────── reviews ───────────── */

export function StarValueTool() {
  const [liftPct, setLiftPct] = useState(7);
  const [stars, setStars] = useState(0.5);
  const [fix, setFix] = useState(8000);
  const value = starValue(BOOKS.cafeSales, liftPct / 100, stars, RATIO);
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="More sales per star" value={liftPct} min={STAR_LIFT.low * 100} max={STAR_LIFT.high * 100} step={1} onChange={setLiftPct} fmt={(n) => `${n}%`} hint="The study's range: 5–9%" />
        <Slider label="Stars gained" value={stars} min={0.1} max={1} step={0.1} onChange={setStars} fmt={(n) => `+${n.toFixed(1)} (to ${(RATING.stars + n).toFixed(1)})`} />
        <Slider label="What the fix costs a year" value={fix} min={0} max={30000} step={500} onChange={setFix} fmt={(n) => money(n, 0)} hint="A morning barista, training, a warmer cup" />
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Sales {$0(BOOKS.cafeSales)} × {liftPct}% × {stars.toFixed(1)} stars = {$0(BOOKS.cafeSales * (liftPct / 100) * stars)} more sales a year.</Key>
        <Key color={INK.supply}>× the {pc(RATIO)} contribution margin = <strong>{$0(value)}</strong> more contribution a year.</Key>
        <Key color={value >= fix ? "#059669" : "#e11d48"}>Against a fix costing {money(fix, 0)} a year: <strong>{value >= fix ? `worth it, by ${$0(value - fix)}` : `short by ${$0(fix - value)}`}</strong>, if the rating really rises and the study&apos;s effect holds here.</Key>
      </ul>
      <Note>Kōwhai&apos;s {RATING.stars}-star rating is assumed. The 5–9% per star is from one study of Seattle restaurants on Yelp; independents gained, chains didn&apos;t.</Note>
    </Box>
  );
}

/* ───────────── stamp card ───────────── */

export function StampCardTool() {
  const [c, setC] = useState(CARD);
  const set = (k: keyof typeof CARD) => (v: number) => setC({ ...c, [k]: v });
  const res = stampCard(c);
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Stamped coffees a week" value={c.coffees} min={50} max={600} step={10} onChange={set("coffees")} fmt={(n) => `${n}`} />
        <Slider label="A free coffee for every" value={c.every} min={5} max={15} step={1} onChange={set("every")} fmt={(n) => `${n} bought`} />
        <Slider label="Rewards never claimed" value={Math.round(c.unredeemed * 100)} min={0} max={60} step={5} onChange={(v) => set("unredeemed")(v / 100)} fmt={(n) => `${n}%`} />
        <Slider label="The app's cost a week" value={c.appFee} min={0} max={50} step={5} onChange={set("appFee")} fmt={(n) => money(n, 0)} />
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.muted}>Free coffees: {c.coffees} ÷ {c.every} × {pc(1 - c.unredeemed, 0)} claimed = <strong>{res.rewards.toFixed(1)}</strong> a week, an effective discount of {pc(res.discount)} on stamped coffees.</Key>
        <Key color="#e11d48">Each would have been paid for: {res.rewards.toFixed(1)} × {money(c.price)} + {money(c.appFee, 0)} for the app = <strong>{money(res.lost)} a week</strong> ({$0(res.lost * 52)} a year).</Key>
        <Key color={INK.demand}>Each extra paid coffee earns {money(c.price)} − {money(c.cost)} = {money(res.perExtra)}. Extra coffees needed to break even: <strong>{res.extraNeeded.toFixed(1)} a week</strong>, {pc(res.extraNeeded / c.coffees, 0)} more from card holders.</Key>
      </ul>
      <Note>A flat white&apos;s price (ex GST) and cost are from Part 2&apos;s recipe card. The coffees stamped, rewards never claimed and the app&apos;s cost are assumed.</Note>
    </Box>
  );
}

/* ───────────── lifetime value ───────────── */

export function LifetimeValueTool() {
  const [k, setK] = useState(0);
  const [types, setTypes] = useState(CUSTOMER_TYPES);
  const [winCost, setWinCost] = useState(Math.round(acquisitionCost(WINTER_AD.cost, 3)));
  const t = types[k];
  const set = (key: "visits" | "spend" | "retention") => (v: number) => setTypes(types.map((x, i) => (i === k ? { ...x, [key]: v } : x)));
  const yearly = t.visits * t.spend * RATIO;
  const value = lifetimeValue(yearly, t.retention, DISCOUNT_RATE);
  const at = (ret: number) => lifetimeValue(yearly, ret, DISCOUNT_RATE);
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Customer">
        {types.map((x, i) => <button key={x.key} type="button" className={toggle(i === k)} aria-pressed={i === k} onClick={() => setK(i)}>{x.name}</button>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Visits a year" value={t.visits} min={4} max={250} step={2} onChange={set("visits")} fmt={(n) => `${n}`} />
        <Slider label="Spend a visit (ex GST)" value={t.spend} min={3} max={40} step={0.1} onChange={set("spend")} fmt={(n) => money(n)} />
        <Slider label="Still coming a year later" value={Math.round(t.retention * 100)} min={0} max={95} step={5} onChange={(v) => set("retention")(v / 100)} fmt={(n) => `${n}%`} />
        <Slider label="Cost to win one" value={winCost} min={0} max={1000} step={10} onChange={setWinCost} fmt={(n) => money(n, 0)} hint="The $400 ad, if it won 3 regulars: $133" />
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.muted}>A year&apos;s contribution: {t.visits} × {money(t.spend)} × {pc(RATIO)} = <strong>{$0(yearly)}</strong>.</Key>
        <Key color={INK.supply}>They stay about 1 ÷ (1 − {pc(t.retention, 0)}) = <strong>{expectedYears(t.retention).toFixed(1)} years</strong> on average.</Key>
        <Key color={INK.demand}>Lifetime value = {$0(yearly)} × (1 + {pc(DISCOUNT_RATE, 0)}) ÷ (1 + {pc(DISCOUNT_RATE, 0)} − {pc(t.retention, 0)}) = <strong>{$0(value)}</strong>.</Key>
        <Key color={value >= winCost ? "#059669" : "#e11d48"}>Against {money(winCost, 0)} to win one: <strong>{value >= winCost ? `worth ${(value / Math.max(winCost, 1)).toFixed(1)} times what it costs` : "costs more to win than they're worth"}</strong>.</Key>
      </ul>
      <div className="overflow-x-auto">
        <table className="w-full max-w-md text-sm">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1">Still coming a year later</th><th className="py-1 text-right">Lifetime value</th></tr></thead>
          <tbody>{[0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map((x) => <tr key={x} className={cx("border-t border-stone-200", Math.abs(x - t.retention) < 0.001 && "font-bold")}><td className="py-1">{pc(x, 0)}</td><td className="num py-1 text-right">{$0(at(x))}</td></tr>)}</tbody>
        </table>
      </div>
      <Note>Visits, spend and retention are assumed for each kind of customer; the margin is year 1&apos;s books; later years are discounted at {pc(DISCOUNT_RATE, 0)} (assumed).</Note>
    </Box>
  );
}
