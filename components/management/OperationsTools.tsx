"use client";

import { useState } from "react";
import { Curve, Dot, Graph, INK, Key, Slider, Tag, VLine, money } from "@/components/economics/graph";
import {
  AVG_ORDER, BEAN_WEEK, CUPS, CUPS_A_YEAR, EARLY_PAY, LOAN_RATE, LOST_PER_LITRE, MILK_RULES, MINUTES_PER_ORDER, MONTHS, PEAK, SALES_PER_PERSON_HOUR, STAFF_HOUR,
  milkRun, monthName, monthProfile, rosterHours, staffNeeded, type DayType,
} from "@/data/management/operations";
import { FLAT_WHITE } from "@/data/management/figures";
import { discountRate, eoq, littlesLaw, processTime, queueWait, stockCost, type StepKind } from "@/lib/management/operations";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
const $0 = (n: number) => money(n, 0);
const pc = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
const short = (ym: string) => new Date(`${ym}-01T00:00:00Z`).toLocaleString("en-NZ", { month: "short", timeZone: "UTC" });

function MonthPicker({ ym, setYm }: { ym: string; setYm: (s: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Month">
      {MONTHS.map((m) => <button key={m} type="button" aria-pressed={m === ym} onClick={() => setYm(m)} className={toggle(m === ym)}>{short(m)}</button>)}
    </div>
  );
}
function DayPicker({ day, setDay }: { day: DayType; setDay: (d: DayType) => void }) {
  return (
    <div className="flex gap-1.5" role="group" aria-label="Day">
      <button type="button" aria-pressed={day === "weekday"} onClick={() => setDay("weekday")} className={toggle(day === "weekday")}>Weekday</button>
      <button type="button" aria-pressed={day === "weekend"} onClick={() => setDay("weekend")} className={toggle(day === "weekend")}>Weekend day</button>
    </div>
  );
}

/* ───────────── demand by hour ───────────── */

export function DemandTool() {
  const [ym, setYm] = useState("2026-12");
  const [day, setDay] = useState<DayType>("weekday");
  const p = monthProfile(ym);
  const slots = p.slots(day);
  const max = Math.max(...MONTHS.flatMap((m) => [...monthProfile(m).slots("weekend"), ...monthProfile(m).slots("weekday")].map((s) => s.perHour)));
  const busiest = slots.reduce((a, b) => (b.perHour > a.perHour ? b : a));
  return (
    <Box>
      <MonthPicker ym={ym} setYm={setYm} />
      <DayPicker day={day} setDay={setDay} />
      <div>
        <div className="mb-1 text-sm font-semibold text-stone-600">Sales an hour on an average {day === "weekday" ? "weekday" : "weekend day"} in {monthName(ym)}</div>
        <ul className="space-y-1">
          {slots.map((s) => (
            <li key={s.label} className="grid grid-cols-[4.2rem_1fr_3.6rem] items-center gap-2 text-sm">
              <span className="text-stone-600">{s.label}</span>
              <span className="h-4 rounded bg-stone-200"><span className="block h-4 rounded" style={{ width: `${(s.perHour / max) * 100}%`, background: s === busiest ? INK.supply : INK.demand }} /></span>
              <span className="num text-right">{$0(s.perHour)}</span>
            </li>
          ))}
        </ul>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>{monthName(ym)}: <strong>{p.weekdays}</strong> weekdays × {$0(p.day.weekday)} + <strong>{p.weekends}</strong> weekend days × {$0(p.day.weekend)} = <strong>{$0(p.sales)}</strong>, the books&apos; sales for the month.</Key>
        <Key color={INK.supply}>The busiest hour is {busiest.label}: {$0(busiest.perHour)}, about {Math.round(busiest.perHour / AVG_ORDER)} orders at {money(AVG_ORDER)} each.</Key>
      </ul>
      <p className="text-xs text-stone-500">Monthly sales are Kōwhai&apos;s (ex GST). The opening hours (6.30am–5pm), the shape of the day and the weekend weighting are assumed. The 6.30–7 slot is half an hour, shown as a rate per hour.</p>
    </Box>
  );
}

/* ───────────── the roster ───────────── */

function RosterGrid({ ym, day }: { ym: string; day: DayType }) {
  const slots = monthProfile(ym).slots(day);
  const rule = slots.map((s) => staffNeeded(s.perHour));
  const [staff, setStaff] = useState(rule);
  const hours = rosterHours(staff);
  const sales = slots.reduce((s, x) => s + x.sales, 0);
  const cost = hours * STAFF_HOUR;
  const set = (i: number, d: number) => setStaff(staff.map((n, j) => (j === i ? Math.max(1, Math.min(4, n + d)) : n)));
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[20rem] text-[15px]">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Time</th><th className="py-1 pr-2 text-right">Sales an hour</th><th className="py-1 pr-2 text-center">Staff</th><th className="py-1 text-right">Per person</th></tr></thead>
          <tbody>
            {slots.map((s, i) => {
              const per = s.perHour / staff[i];
              return (
                <tr key={s.label} className="border-t border-stone-200">
                  <td className="whitespace-nowrap py-1 pr-2 text-sm text-stone-600">{s.label}</td>
                  <td className="num py-1 pr-2 text-right">{$0(s.perHour)}</td>
                  <td className="py-1 pr-2">
                    <span className="flex items-center justify-center gap-1.5">
                      <button type="button" onClick={() => set(i, -1)} aria-label={`One fewer at ${s.label}`} className="h-7 w-7 rounded-md bg-white ring-1 ring-stone-300 hover:bg-stone-100">−</button>
                      <span className="num w-4 text-center font-bold">{staff[i]}</span>
                      <button type="button" onClick={() => set(i, 1)} aria-label={`One more at ${s.label}`} className="h-7 w-7 rounded-md bg-white ring-1 ring-stone-300 hover:bg-stone-100">+</button>
                    </span>
                  </td>
                  <td className={cx("num py-1 text-right", per > SALES_PER_PERSON_HOUR * 1.15 ? "font-bold text-rose-700" : per < 50 ? "text-amber-700" : "")}>{$0(per)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="grid gap-2 text-[15px] sm:grid-cols-2">
        <div className="rounded-xl bg-white p-3 ring-1 ring-stone-200">Person-hours: <strong className="num">{hours}</strong> × {money(STAFF_HOUR)} = <strong className="num">{$0(cost)}</strong></div>
        <div className="rounded-xl bg-white p-3 ring-1 ring-stone-200">The day&apos;s sales: <strong className="num">{$0(sales)}</strong></div>
        <div className="rounded-xl bg-white p-3 ring-1 ring-stone-200">Wage cost %: <strong className="num">{pc(cost / sales)}</strong></div>
        <div className="rounded-xl bg-white p-3 ring-1 ring-stone-200">Sales per labour hour: <strong className="num">{$0(sales / hours)}</strong></div>
      </div>
      {staff.some((n, i) => n !== rule[i]) && <button type="button" onClick={() => setStaff(rule)} className={toggle(false)}>Back to the rule&apos;s roster</button>}
    </>
  );
}

export function RosterTool() {
  const [ym, setYm] = useState("2026-12");
  const [day, setDay] = useState<DayType>("weekday");
  return (
    <Box>
      <MonthPicker ym={ym} setYm={setYm} />
      <DayPicker day={day} setDay={setDay} />
      <RosterGrid key={`${ym}-${day}`} ym={ym} day={day} />
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>The roster starts from Kōwhai&apos;s rule: one person for each {$0(SALES_PER_PERSON_HOUR)} of sales an hour, never fewer than one. Change any hour with − and +.</Key>
        <Key color="#be123c">Red: each person is handling well over {$0(SALES_PER_PERSON_HOUR)} an hour, so expect a queue. Amber: under $50 a person, so quiet.</Key>
        <Key color={INK.muted}>Breaks: anyone working more than 6 and up to 8 hours gets two paid 10-minute rest breaks and a 30-minute meal break, so a long shift needs cover for them.</Key>
      </ul>
      <p className="text-xs text-stone-500">Every hour is priced at {money(STAFF_HOUR)}: Leo&apos;s rate plus KiwiSaver and holiday pay. The rule is assumed; it counts serving time only, not opening, closing and prep.</p>
    </Box>
  );
}

/* ───────────── queues ───────────── */

export function QueueTool() {
  const [arrivals, setArrivals] = useState(PEAK.perHour * PEAK.burst);
  const [mins, setMins] = useState(MINUTES_PER_ORDER);
  const [servers, setServers] = useState(1);
  const q = queueWait({ arrivalsPerHour: arrivals, minutesPerOrder: mins, servers });
  const cap = (60 / mins) * servers;
  const YMAX = 30;
  const wait = (a: number) => {
    const w = queueWait({ arrivalsPerHour: a, minutesPerOrder: mins, servers }).waitMinutes;
    return Math.min(w, YMAX);
  };
  const X = { min: 0, max: 90, label: "Orders arriving an hour", ticks: [0, 15, 30, 45, 60, 75, 90] };
  const Y = { min: 0, max: YMAX, label: "Average wait in the queue (minutes)", ticks: [0, 5, 10, 15, 20, 25, 30] };
  const inCafe = Number.isFinite(q.waitMinutes) ? littlesLaw(arrivals, q.waitMinutes + mins) : Infinity;
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Orders arriving an hour" value={arrivals} min={5} max={90} step={1} onChange={setArrivals} hint={`December's 8–9am averages ${PEAK.perHour}; the burst runs at about ${PEAK.perHour * PEAK.burst}`} />
        <Slider label="Minutes per order" value={mins} min={1} max={3} step={0.25} onChange={setMins} fmt={(n) => `${n} min`} />
      </div>
      <div className="flex gap-1.5" role="group" aria-label="Baristas">
        {[1, 2, 3].map((n) => <button key={n} type="button" aria-pressed={servers === n} onClick={() => setServers(n)} className={toggle(servers === n)}>{n} barista{n > 1 ? "s" : ""}</button>)}
      </div>
      <Graph x={X} y={Y} title="How the wait grows as orders arrive faster" desc="The wait stays short while the baristas have spare time, then rises steeply as they approach being busy all the time.">
        <Curve f={wait} from={0} to={Math.min(90, cap - 0.01)} color={INK.demand} label={`${servers} barista${servers > 1 ? "s" : ""}`} labelAt={Math.min(85, cap * 0.75)} />
        {cap <= 90 && <VLine x={cap} color={INK.muted} label="Capacity" />}
        {Number.isFinite(q.waitMinutes) && q.waitMinutes <= YMAX && <><Dot x={arrivals} y={q.waitMinutes} color={INK.supply} r={7} /><Tag x={arrivals} y={q.waitMinutes} dx={arrivals > cap * 0.6 ? -12 : 10} dy={q.waitMinutes > YMAX * 0.8 ? 18 : -10} anchor={arrivals > cap * 0.6 ? "end" : "start"}>{q.waitMinutes.toFixed(1)} min</Tag></>}
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Capacity: {servers} × 60 ÷ {mins} = <strong>{Math.round(cap)}</strong> orders an hour. Utilisation: {arrivals} ÷ {Math.round(cap)} = <strong>{pc(Math.min(q.utilisation, 9.99), 0)}</strong>.</Key>
        <Key color={INK.supply}>{Number.isFinite(q.waitMinutes) ? <>Average wait in the queue: <strong>{q.waitMinutes.toFixed(1)} minutes</strong>; {pc(q.probWait, 0)} of customers wait at all.</> : <>Orders arrive faster than the baristas can make them: <strong>the queue grows without limit</strong> until people give up and leave.</>}</Key>
        <Key color={INK.muted}>{Number.isFinite(inCafe) ? <>Little&apos;s law: {arrivals} an hour × {(q.waitMinutes + mins).toFixed(1)} minutes (waiting plus being served) ÷ 60 = <strong>{inCafe.toFixed(1)}</strong> customers at the counter on average.</> : <>Little&apos;s law needs a steady state; there isn&apos;t one here.</>}</Key>
      </ul>
      <p className="text-xs text-stone-500">Assumes customers arrive at random and order times vary at random (the standard M/M/c queue), and that nobody leaves the queue. Kōwhai&apos;s order time is assumed.</p>
    </Box>
  );
}

/* ───────────── stock ───────────── */

function MilkPanel() {
  const [par, setPar] = useState(100);
  const r = milkRun(par);
  const max = Math.max(...r.days.map((d) => d.opening), 160);
  const lost = r.short * LOST_PER_LITRE;
  const wasted = r.wasted * MILK_RULES.price;
  return (
    <>
      <Slider label="Milk par level" value={par} min={60} max={160} step={5} onChange={setPar} fmt={(n) => `${n} litres`} hint="Order up to this on Monday, Wednesday and Friday" />
      <div>
        <div className="mb-1 text-sm font-semibold text-stone-600">Four weeks of milk: stock at the start of each day</div>
        <div className="flex h-36 items-end gap-[2px]" role="img" aria-label={`Over 28 days: ${r.daysShort} days short, ${r.wasted.toFixed(0)} litres thrown out`}>
          {r.days.map((d) => (
            <div key={d.day} title={`Day ${d.day + 1}: ${d.opening.toFixed(0)} L on hand, ${d.used.toFixed(0)} L used${d.short ? `, ${d.short.toFixed(0)} L short` : ""}${d.wasted ? `, ${d.wasted.toFixed(0)} L thrown out` : ""}`}
              className="flex-1 rounded-t" style={{ height: `${(d.opening / max) * 100}%`, background: d.short > 0 ? "#e11d48" : d.wasted > 0 ? INK.supply : d.delivered > 0 ? INK.demand : "#7dd3fc" }} />
          ))}
        </div>
        <div className="mt-1 flex justify-between text-xs text-stone-500"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div>
      </div>
      <div className="grid gap-2 text-[15px] sm:grid-cols-2">
        <div className="rounded-xl bg-white p-3 ring-1 ring-stone-200">Ran short on <strong className="num">{r.daysShort}</strong> days: <strong className="num">{r.short.toFixed(0)} L</strong>, about <strong className="num">{$0(lost)}</strong> of contribution lost</div>
        <div className="rounded-xl bg-white p-3 ring-1 ring-stone-200">Past its use-by: <strong className="num">{r.wasted.toFixed(0)} L</strong> thrown out, <strong className="num">{$0(wasted)}</strong></div>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Dark blue: a delivery day. Light blue: no delivery. Amber: some milk passed its use-by that day. Red: ran out.</Key>
        <Key color={INK.muted}>A litre of milk makes about five flat whites. Running out is costly: if half those customers leave, each litre short loses about {money(LOST_PER_LITRE)}, against {money(MILK_RULES.price)} for a litre thrown out.</Key>
      </ul>
      <p className="text-xs text-stone-500">Daily use is from Kōwhai&apos;s menu (about {Math.round(r.bought / 28)} L a day bought), varied ±25% at random and higher at weekends. Delivery days and the 4 days&apos; use-by on arrival are assumed. The oldest milk is used first.</p>
    </>
  );
}

function CupsPanel() {
  const [orderCost, setOrderCost] = useState(CUPS.orderCost);
  const [holding, setHolding] = useState(CUPS.holdingRate * 100);
  const h = CUPS.price * (holding / 100);
  const q = eoq({ annualDemand: CUPS_A_YEAR, orderCost, holdingCostPerUnit: h });
  const total = (n: number) => { const c = stockCost({ annualDemand: CUPS_A_YEAR, orderCost, holdingCostPerUnit: h, orderSize: n * 1000 }); return c.ordering + c.holding; };
  const at = stockCost({ annualDemand: CUPS_A_YEAR, orderCost, holdingCostPerUnit: h, orderSize: q });
  const X = { min: 0, max: 16, label: "Cups per order (000s)", ticks: [0, 4, 8, 12, 16] };
  const Y = { min: 0, max: 500, label: "Cost a year ($)", ticks: [0, 100, 200, 300, 400, 500] };
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Cost of placing an order" value={orderCost} min={10} max={120} step={5} onChange={setOrderCost} fmt={(n) => $0(n)} hint="Delivery fee plus time to order and put away" />
        <Slider label="Holding cost a year" value={holding} min={5} max={50} step={1} onChange={setHolding} fmt={(n) => `${n}% of price`} hint="Cash tied up, space, damage" />
      </div>
      <Graph x={X} y={Y} title="The cost of ordering and holding cups, by order size" desc="Ordering costs fall as orders get bigger; holding costs rise. The total is lowest where they meet: the economic order quantity.">
        <Curve f={(n) => (CUPS_A_YEAR / (n * 1000)) * orderCost} from={0.6} to={16} color={INK.demand} label="Ordering" labelAt={12} />
        <Curve f={(n) => (n * 1000 / 2) * h} from={0} to={16} color={INK.supply} label="Holding" labelAt={14} />
        <Curve f={total} from={0.8} to={16} color={INK.text} label="Total" labelAt={10} />
        {q / 1000 <= 16 && <><Dot x={q / 1000} y={at.ordering + at.holding} color={INK.third} r={7} /><Tag x={q / 1000} y={at.ordering + at.holding} dy={-14} anchor="middle" color={INK.third}>EOQ</Tag></>}
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.third}>EOQ = √(2 × {Math.round(CUPS_A_YEAR).toLocaleString("en-NZ")} × {$0(orderCost)} ÷ ${h.toFixed(3)}) ≈ <strong>{Math.round(q).toLocaleString("en-NZ")} cups</strong>, about every {Math.round(q / CUPS.perDay)} days. Cost a year: {$0(at.ordering)} ordering + {$0(at.holding)} holding.</Key>
        <Key color={INK.muted}>Reorder point: {Math.round(CUPS.perDay)} cups a day × ({CUPS.leadDays} days&apos; delivery + {CUPS.safetyDays} days&apos; buffer) ≈ <strong>{Math.round(CUPS.perDay * (CUPS.leadDays + CUPS.safetyDays))} cups</strong>.</Key>
      </ul>
      <p className="text-xs text-stone-500">Cup use is from Kōwhai&apos;s menu ({Math.round(CUPS.perDay)} takeaway cups a day at {money(CUPS.price)}); the order and holding costs are assumed.</p>
    </>
  );
}

export function StockTool() {
  const [item, setItem] = useState<"milk" | "cups">("milk");
  return (
    <Box>
      <div className="flex gap-1.5" role="group" aria-label="Item">
        <button type="button" aria-pressed={item === "milk"} onClick={() => setItem("milk")} className={toggle(item === "milk")}>Milk: par level</button>
        <button type="button" aria-pressed={item === "cups"} onClick={() => setItem("cups")} className={toggle(item === "cups")}>Cups: EOQ</button>
      </div>
      {item === "milk" ? <MilkPanel /> : <CupsPanel />}
    </Box>
  );
}

/* ───────────── the stocktake ───────────── */

export function StocktakeTool() {
  const [closing, setClosing] = useState(BEAN_WEEK.closing);
  const [grams, setGrams] = useState(BEAN_WEEK.gramsPerDrink);
  const actual = BEAN_WEEK.opening + BEAN_WEEK.delivered - closing;
  const theory = (BEAN_WEEK.drinks * grams) / 1000;
  const v = actual - theory;
  const share = v / actual;
  const tone = share > 0.15 ? "text-rose-700" : share > 0.1 ? "text-amber-700" : share < 0 ? "text-sky-700" : "text-emerald-700";
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Sunday night's count" value={closing} min={6} max={18} step={0.5} onChange={setClosing} fmt={(n) => `${n} kg`} />
        <Slider label="Grams per coffee (the recipe)" value={grams} min={16} max={24} step={1} onChange={setGrams} fmt={(n) => `${n} g`} />
      </div>
      <table className="w-full max-w-xl text-[15px]">
        <tbody>
          <tr><td className="py-1 pr-2">Opening stock, Monday</td><td className="num py-1 text-right">{BEAN_WEEK.opening} kg</td></tr>
          <tr className="border-t border-stone-200"><td className="py-1 pr-2">+ Delivered</td><td className="num py-1 text-right">{BEAN_WEEK.delivered} kg</td></tr>
          <tr className="border-t border-stone-200"><td className="py-1 pr-2">− Counted on Sunday night</td><td className="num py-1 text-right">{closing} kg</td></tr>
          <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1 pr-2">Actual usage</td><td className="num py-1 text-right">{actual.toFixed(1)} kg</td></tr>
          <tr className="border-t border-stone-200"><td className="py-1 pr-2">Theoretical usage: {BEAN_WEEK.drinks} coffees × {grams} g</td><td className="num py-1 text-right">{theory.toFixed(2)} kg</td></tr>
          <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1 pr-2">Stocktake variance</td><td className={cx("num py-1 text-right", tone)}>{v.toFixed(2)} kg ({pc(share)})</td></tr>
        </tbody>
      </table>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>At {money(38)} a kilo, the variance is worth about <strong>{$0(v * 38)}</strong> this week; over a year, about {$0(v * 38 * 52)}.</Key>
        <Key color={INK.muted}>{share < 0 ? "Less used than the sales needed: a miscount, or coffees made light. Recount before celebrating." : share > 0.15 ? "Well above the 10% the recipe cards allow: worth checking portioning, the waste log and the till." : share > 0.1 ? "A little above the 10% allowance: watch next week's count." : "Within the 10% the recipe cards allow for test shots, spills and staff coffees."}</Key>
      </ul>
      <p className="text-xs text-stone-500">The week&apos;s figures are assumed; the coffees sold match Kōwhai&apos;s menu ({Math.round(BEAN_WEEK.drinks / 7)} a day).</p>
    </Box>
  );
}

/* ───────────── suppliers ───────────── */

export function SupplierTool() {
  const [d, setD] = useState(EARLY_PAY.discount * 100);
  const [days, setDays] = useState(EARLY_PAY.usualDay - EARLY_PAY.earlyDay);
  const [outHours, setOutHours] = useState(1);
  const [leave, setLeave] = useState(50);
  const rate = discountRate(d / 100, days);
  const drinksAnHour = PEAK.perHour * 1.6 * 0.8;
  const lostOut = outHours * drinksAnHour * (leave / 100) * FLAT_WHITE.contribution;
  return (
    <Box>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-500">An early-payment discount</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Discount for paying early" value={d} min={0.5} max={3} step={0.5} onChange={setD} fmt={(n) => `${n}%`} />
        <Slider label="Days earlier than usual" value={days} min={7} max={50} step={1} onChange={setDays} fmt={(n) => `${n} days`} />
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Yearly rate of turning it down: {d}% ÷ {(100 - d).toFixed(1)}% × 365 ÷ {days} = <strong>{pc(rate)}</strong>.</Key>
        <Key color={rate > LOAN_RATE ? "#059669" : "#be123c"}>Kōwhai&apos;s loan costs {pc(LOAN_RATE)}. {rate > LOAN_RATE ? <><strong>Take the discount</strong> (if the cash is there): not taking it is dearer borrowing.</> : <><strong>Keep the credit</strong>: the discount is worth less than what the cash costs.</>}</Key>
      </ul>
      <h3 className="pt-2 text-sm font-semibold uppercase tracking-wider text-stone-500">The cost of running out of milk</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Hours of the morning rush without milk" value={outHours} min={0.5} max={3} step={0.5} onChange={setOutHours} fmt={(n) => `${n} h`} />
        <Slider label="Customers who leave rather than order something else" value={leave} min={10} max={100} step={10} onChange={setLeave} fmt={(n) => `${n}%`} />
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.supply}>About {Math.round(drinksAnHour)} milk drinks an hour in a December rush × {outHours} h × {leave}% × {money(FLAT_WHITE.contribution)} contribution each = <strong>{$0(lostOut)}</strong> lost that morning, before counting customers who don&apos;t come back.</Key>
      </ul>
      <p className="text-xs text-stone-500">The discount offer is assumed: Kōwhai&apos;s suppliers are paid on the 20th of the next month. Milk drinks an hour: {PEAK.perHour} orders × 1.6 items × about 80% milk drinks (assumed).</p>
    </Box>
  );
}

/* ───────────── a process ───────────── */

const STEPS: { id: string; label: string; seconds: number; kind: StepKind; fix?: string }[] = [
  { id: "order", label: "Take the order and payment", seconds: 30, kind: "needed" },
  { id: "grinder", label: "Wait for the grinder", seconds: 25, kind: "waste", fix: "Pre-grind in the first quiet minute" },
  { id: "shot", label: "Grind, tamp and pull the shot", seconds: 30, kind: "value" },
  { id: "milk", label: "Steam the milk", seconds: 20, kind: "value" },
  { id: "pour", label: "Pour", seconds: 10, kind: "value" },
  { id: "lids", label: "Walk to the back for lids", seconds: 20, kind: "waste", fix: "Restock lids on the opening checklist" },
  { id: "hand", label: "Call the name and hand it over", seconds: 10, kind: "needed" },
  { id: "remake", label: "Remake a wrong-milk order (1 in 20, on average)", seconds: 3, kind: "waste", fix: "A milk-type sticker on every cup" },
];
const KIND = {
  value: { label: "Adds value", color: "#059669" },
  needed: { label: "Necessary", color: INK.demand },
  waste: { label: "Waste", color: "#e11d48" },
};

export function ProcessTool() {
  const [removed, setRemoved] = useState<string[]>([]);
  const kept = STEPS.filter((s) => !removed.includes(s.id));
  const t = processTime(kept);
  const before = processTime(STEPS);
  return (
    <Box>
      <div>
        <div className="mb-1 text-sm font-semibold text-stone-600">A takeaway flat white in the rush: {Math.floor(t.total / 60)} min {t.total % 60} s</div>
        <div className="flex h-8 overflow-hidden rounded-lg ring-1 ring-stone-300" role="img" aria-label={`${t.total} seconds, ${pc(t.valueShare, 0)} adding value`}>
          {kept.map((s) => <div key={s.id} title={`${s.label}: ${s.seconds} s`} style={{ width: `${(s.seconds / before.total) * 100}%`, background: KIND[s.kind].color }} className="border-r border-white/70" />)}
        </div>
      </div>
      <ul className="space-y-1.5">
        {STEPS.map((s) => {
          const off = removed.includes(s.id);
          return (
            <li key={s.id} className={cx("flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg bg-white px-3 py-2 ring-1 ring-stone-200", off && "opacity-60")}>
              <span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: KIND[s.kind].color }} aria-hidden />
              <span className={cx("min-w-0 flex-1", off && "line-through")}>{s.label}</span>
              <span className="num text-sm text-stone-600">{s.seconds} s</span>
              <span className="text-xs font-semibold" style={{ color: KIND[s.kind].color }}>{KIND[s.kind].label}</span>
              {s.fix && (
                <button type="button" aria-pressed={off} onClick={() => setRemoved(off ? removed.filter((x) => x !== s.id) : [...removed, s.id])} className={cx(toggle(off), "w-full sm:w-auto")}>
                  {off ? `Fixed: ${s.fix.toLowerCase()}` : s.fix}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color="#059669">Adding value: <strong>{t.value} s</strong> of {t.total} s, <strong>{pc(t.valueShare, 0)}</strong> of the customer&apos;s wait.</Key>
        <Key color={INK.muted}>{removed.length ? <>Saved {before.total - t.total} s an order. Across {PEAK.perHour} orders in the 8am hour, that&apos;s about {Math.round(((before.total - t.total) * PEAK.perHour) / 60)} minutes of barista time back in the rush.</> : <>Fix the waste steps one at a time to see the wait fall.</>}</Key>
      </ul>
      <p className="text-xs text-stone-500">Step times are assumed, for teaching.</p>
    </Box>
  );
}
