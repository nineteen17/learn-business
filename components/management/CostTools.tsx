"use client";

import { useState } from "react";
import { Curve, Dot, Graph, INK, Key, Slider, Tag, money } from "@/components/economics/graph";
import { BOOKS, CONTRIBUTION, FIXED_COSTS, HIGH_LOW, LEAST_SQUARES, REVENUE, STAFF_POINTS, VARIABLE_COSTS } from "@/data/management/figures";
import { hourCost, RATES } from "@/data/management/kowhai";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const $0 = (n: number) => money(n, 0);
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;

/* ───────────── sort Kōwhai's costs ───────────── */

type Behaviour = "Fixed" | "Variable" | "Mixed" | "Stepped";
const KINDS: Behaviour[] = ["Fixed", "Variable", "Mixed", "Stepped"];

export const KOWHAI_COSTS: { name: string; answer: Behaviour; why: string }[] = [
  { name: `Rent: ${$0(BOOKS.rent / 12)} a month`, answer: "Fixed", why: "The lease sets it, however many coffees are sold." },
  { name: "Coffee beans (20g a cup, $38 a kilo)", answer: "Variable", why: "Every extra coffee uses another 20g." },
  { name: "Card fees (0.9% of card sales)", answer: "Variable", why: "A percentage of each card sale, so the total rises with sales." },
  { name: "Power: a daily charge plus each unit used", answer: "Mixed", why: "April's bill: $80 of daily charges (fixed) plus $420 of usage (rises with the hours the machine and ovens run)." },
  { name: "Mia's wages (permanent, 80 hours a fortnight)", answer: "Fixed", why: "She's paid for her rostered hours whether it's busy or quiet." },
  { name: "Extra shifts for Leo in the busy months", answer: "Stepped", why: "Added a whole shift at a time once the café gets busy enough to need a second pair of hands." },
  { name: "Takeaway cups and lids", answer: "Variable", why: "One set per takeaway drink." },
  { name: `Insurance: ${$0(BOOKS.insurance)} a year`, answer: "Fixed", why: "The premium doesn't depend on sales." },
  { name: `Depreciation: ${$0(BOOKS.depreciation)} a year`, answer: "Fixed", why: "Worked out from the cost of the machine, fit-out and furniture, not from how much they're used." },
  { name: "A second espresso machine, if sales ever outgrow the first", answer: "Stepped", why: "Nothing extra until the first machine is at capacity, then a big jump." },
];

export function CostSorter() {
  const [picks, setPicks] = useState<Record<number, Behaviour>>({});
  const [checked, setChecked] = useState(false);
  const right = KOWHAI_COSTS.filter((c, i) => picks[i] === c.answer).length;
  return (
    <Box>
      <ul className="space-y-3">
        {KOWHAI_COSTS.map((c, i) => {
          const pick = picks[i];
          const ok = pick === c.answer;
          return (
            <li key={c.name} className="rounded-xl border border-stone-200 bg-white p-3">
              <div className="font-semibold">{c.name}</div>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`How does ${c.name} behave?`}>
                {KINDS.map((k) => (
                  <button key={k} type="button" className={toggle(pick === k)} aria-pressed={pick === k} onClick={() => { setPicks({ ...picks, [i]: k }); }}>{k}</button>
                ))}
              </div>
              {checked && pick && (
                <p className={cx("mt-2 text-sm", ok ? "text-emerald-800" : "text-rose-800")}>
                  <strong>{ok ? "✓ Right." : `✗ It's ${c.answer.toLowerCase()}.`}</strong> {c.why}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="rounded-xl bg-kowhai-400 px-4 py-2 font-bold hover:bg-kowhai-300" onClick={() => setChecked(true)}>Check my answers</button>
        <button type="button" className={toggle(false)} onClick={() => { setPicks({}); setChecked(false); }}>Start again</button>
        {checked && <span className="text-sm font-semibold" aria-live="polite">{right} of {KOWHAI_COSTS.length} right{Object.keys(picks).length < KOWHAI_COSTS.length ? ` (${KOWHAI_COSTS.length - Object.keys(picks).length} not answered)` : ""}</span>}
      </div>
    </Box>
  );
}

/* ───────────── the high-low method on Kōwhai's staff costs ───────────── */

export function HighLowTool() {
  const [sales, setSales] = useState(36_000);
  const [fit, setFit] = useState(false);
  const hl = HIGH_LOW, ls = LEAST_SQUARES;
  const X = { min: 28_000, max: 46_000, label: "Café sales in the month", ticks: [28_000, 32_000, 36_000, 40_000, 44_000], fmt: (n: number) => `$${n / 1000}k` };
  const Y = { min: 5_800, max: 7_600, label: "Staff cost ($000s)", ticks: [6_000, 6_400, 6_800, 7_200, 7_600], fmt: (n: number) => (n / 1000).toFixed(1) };
  const predict = hl.fixed + hl.variable * sales;
  return (
    <Box>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={toggle(fit)} aria-pressed={fit} onClick={() => setFit(!fit)}>{fit ? "Hide" : "Show"} the best-fit line</button>
      </div>
      <Graph x={X} y={Y} title="Kōwhai's monthly staff cost against sales, with the high-low line" desc="Eleven months of year 1. The high-low line passes through December (highest sales) and July (lowest).">
        <Curve f={(s) => hl.fixed + hl.variable * s} color={INK.supply} label="High-low line" labelAt={34_500} />
        {fit && <Curve f={(s) => ls.fixed + ls.variable * s} color={INK.third} dashed label="Best fit" labelAt={41_000} />}
        {STAFF_POINTS.map((p) => <Dot key={p.label} x={p.x} y={p.y} color={p === hl.high || p === hl.low ? INK.supply : INK.demand} r={p === hl.high || p === hl.low ? 7 : 5} />)}
        <Tag x={hl.high.x} y={hl.high.y} anchor="end" dx={-10} dy={-10}>High: Dec</Tag>
        <Tag x={hl.low.x} y={hl.low.y} dx={10} dy={22}>Low: Jul</Tag>
        <Dot x={sales} y={predict} color={INK.text} r={6} />
      </Graph>
      <Slider label="Predict a month with sales of" value={sales} min={28_000} max={46_000} step={500} onChange={setSales} fmt={(n) => $0(n)} />
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Each blue dot is one month of year 1: its café sales, and what Mia&apos;s and Leo&apos;s pay runs cost (wages plus employer KiwiSaver).</Key>
        <Key color={INK.supply}><strong>Variable rate</strong> = ({$0(hl.high.y)} − {$0(hl.low.y)}) ÷ ({$0(hl.high.x)} − {$0(hl.low.x)}) = <strong>{(hl.variable * 100).toFixed(1)}c per dollar of sales</strong>. <strong>Fixed</strong> = {$0(hl.high.y)} − {(hl.variable * 100).toFixed(1)}c × {$0(hl.high.x)} = <strong>{$0(hl.fixed)}</strong> a month.</Key>
        <Key color={INK.text}>A month with {$0(sales)} of sales: {$0(hl.fixed)} + {(hl.variable * 100).toFixed(1)}c × {$0(sales)} = <strong>{$0(predict)}</strong>.</Key>
        {fit && <Key color={INK.third}>The <strong>best-fit line</strong> uses all eleven months: {(ls.variable * 100).toFixed(1)}c per dollar plus {$0(ls.fixed)} fixed. Nearly the same, because Kōwhai&apos;s months sit close to a straight line. One odd month (a pay rise, a week of sick leave) would move high-low much more.</Key>}
      </ul>
      <p className="text-xs text-stone-500">From Kōwhai&apos;s year 1 pay runs: each month&apos;s average fortnight × 26 ÷ 12. April is left out because its sales were recorded day by day.</p>
    </Box>
  );
}

/* ───────────── the contribution format ───────────── */

function Row({ label, value, strong, sub }: { label: string; value: number; strong?: boolean; sub?: boolean }) {
  return (
    <tr className={cx(strong && "font-bold", strong && "border-t border-stone-300")}>
      <td className={cx("py-1 pr-3", sub && "pl-4 text-stone-600")}>{label}</td>
      <td className="num py-1 text-right">{value < 0 ? `(${$0(-value)})` : $0(value)}</td>
    </tr>
  );
}

export function ContributionTool() {
  const [layout, setLayout] = useState<"usual" | "contribution">("contribution");
  const [change, setChange] = useState(0);
  const k = 1 + change / 100;
  const sales = REVENUE * k, vc = VARIABLE_COSTS * k, cm = sales - vc;
  const profit = cm - FIXED_COSTS;
  const base = CONTRIBUTION.contribution - FIXED_COSTS;
  const staff = BOOKS.staffWages + BOOKS.staffKiwiSaver + BOOKS.staffHolidayPay + BOOKS.shareholderSalaries + BOOKS.accLevies;
  const other = FIXED_COSTS - staff;
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Layout">
        <button type="button" className={toggle(layout === "usual")} aria-pressed={layout === "usual"} onClick={() => setLayout("usual")}>The usual P&amp;L</button>
        <button type="button" className={toggle(layout === "contribution")} aria-pressed={layout === "contribution"} onClick={() => setLayout("contribution")}>Contribution format</button>
      </div>
      <Slider label="Change in sales" value={change} min={-30} max={30} step={5} onChange={setChange} fmt={(n) => `${n > 0 ? "+" : ""}${n}%`} hint="Variable costs move with sales; fixed costs stay put." />
      <table className="w-full max-w-lg text-[15px]">
        <tbody>
          {layout === "contribution" ? (
            <>
              <Row label="Sales" value={sales} />
              <Row label="Cost of sales" value={-BOOKS.costOfSales * k} sub />
              <Row label="Card fees" value={-BOOKS.merchantFees * k} sub />
              <Row label={`Contribution (${(CONTRIBUTION.ratio * 100).toFixed(1)}% of sales)`} value={cm} strong />
              <Row label="Staff and the owners' salaries" value={-staff} sub />
              <Row label="Rent, power, depreciation, interest and the rest" value={-other} sub />
              <Row label="Trading profit" value={profit} strong />
            </>
          ) : (
            <>
              <Row label="Sales" value={sales} />
              <Row label="Cost of sales" value={-BOOKS.costOfSales * k} sub />
              <Row label="Gross profit" value={sales - BOOKS.costOfSales * k} strong />
              <Row label="Staff and the owners' salaries" value={-staff} sub />
              <Row label="Rent, power, insurance and the rest (incl. card fees)" value={-(other - BOOKS.depreciation - BOOKS.interest + BOOKS.merchantFees * k)} sub />
              <Row label="Depreciation" value={-BOOKS.depreciation} sub />
              <Row label="Interest" value={-BOOKS.interest} sub />
              <Row label="Trading profit" value={profit} strong />
            </>
          )}
        </tbody>
      </table>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Both layouts give the same profit. The contribution format groups costs by <strong>behaviour</strong>, so it shows straight away that each dollar of sales adds about {(CONTRIBUTION.ratio * 100).toFixed(0)}c to profit.</Key>
        <Key color={change < 0 ? "#e11d48" : "#10b981"}>Sales {change >= 0 ? "up" : "down"} {Math.abs(change)}%: profit {profit >= base ? "up" : "down"} <strong>{base ? `${Math.abs(Math.round(((profit - base) / base) * 100))}%` : ""}</strong>, from {$0(base)} to {$0(profit)}. {change !== 0 && "Profit moves far more than sales, because most of Kōwhai's costs are fixed."}</Key>
      </ul>
      <p className="text-xs text-stone-500">Year 1 books, café and catering sales together. Trading profit leaves out {$0(BOOKS.interestIncome)} of term-deposit interest.</p>
    </Box>
  );
}

/* ───────────── which costs are relevant? ───────────── */

const SATURDAY: { cost: string; relevant: boolean; why: string }[] = [
  { cost: "Food and packaging for the lunch, about $480", relevant: true, why: "Only bought if Kōwhai takes the job." },
  { cost: `Leo's six extra hours at ${money(hourCost(RATES.leo))} (with KiwiSaver and holiday pay)`, relevant: true, why: "Extra wages, only paid for the job." },
  { cost: `Saturday's share of the rent, about ${money(BOOKS.rent / 365)}`, relevant: false, why: "Committed: paid whether or not the job goes ahead." },
  { cost: "Mia's rostered Saturday wages", relevant: false, why: "Committed: she's rostered either way." },
  { cost: "The platters and serving dishes, bought for last year's catering", relevant: false, why: "Sunk: already spent, and used either way." },
  { cost: "Petrol for the delivery", relevant: true, why: "Only spent for the job." },
  { cost: "Café sales lost while Aroha is away for four busy hours", relevant: true, why: "An opportunity cost: real, though it never appears in the books." },
  { cost: "A share of the accountant's annual fee", relevant: false, why: "The fee doesn't change with one job." },
];

export function RelevantCosts() {
  const [picks, setPicks] = useState<Record<number, boolean>>({});
  const [checked, setChecked] = useState(false);
  const right = SATURDAY.filter((c, i) => picks[i] === c.relevant).length;
  return (
    <Box>
      <p className="text-[15px]">A customer offers <strong>$1,400 + GST</strong> for a Saturday lunch. For each cost: does it change if Kōwhai says yes?</p>
      <ul className="space-y-3">
        {SATURDAY.map((c, i) => (
          <li key={c.cost} className="rounded-xl border border-stone-200 bg-white p-3">
            <div className="font-semibold">{c.cost}</div>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Is ${c.cost} relevant?`}>
              <button type="button" className={toggle(picks[i] === true)} aria-pressed={picks[i] === true} onClick={() => setPicks({ ...picks, [i]: true })}>Relevant</button>
              <button type="button" className={toggle(picks[i] === false)} aria-pressed={picks[i] === false} onClick={() => setPicks({ ...picks, [i]: false })}>Not relevant</button>
            </div>
            {checked && i in picks && (
              <p className={cx("mt-2 text-sm", picks[i] === c.relevant ? "text-emerald-800" : "text-rose-800")}>
                <strong>{picks[i] === c.relevant ? "✓ Right." : `✗ It's ${c.relevant ? "relevant" : "not relevant"}.`}</strong> {c.why}
              </p>
            )}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="rounded-xl bg-kowhai-400 px-4 py-2 font-bold hover:bg-kowhai-300" onClick={() => setChecked(true)}>Check my answers</button>
        <button type="button" className={toggle(false)} onClick={() => { setPicks({}); setChecked(false); }}>Start again</button>
        {checked && <span className="text-sm font-semibold" aria-live="polite">{right} of {SATURDAY.length} right</span>}
      </div>
      {checked && right === SATURDAY.length && <p className="text-[15px]">The relevant costs come to about $480 + {money(6 * hourCost(RATES.leo))} + petrol, against $1,400 of income. The job is worth taking only if the café sales lost without Aroha would earn less contribution than what&apos;s left.</p>}
    </Box>
  );
}
