"use client";

import { useState } from "react";
import { INK, Key, Slider, money } from "@/components/economics/graph";
import { bullwhip, landedCost, swing, totalCost } from "@/lib/management/supply";
import { GST, IMPORTS } from "@/lib/nz/rates";
import {
  CHAIN_DEFAULT, CHAIN_DEMAND, CHAIN_LINKS, CONTAINER, CUPS_A_YEAR, FX, GST_BACK_MONTHS, LOCAL_CUPS, MONEY_RATE, OVERSEAS_CUPS, ROASTER_GREEN_PER_KG, overseasAt,
} from "@/data/management/supply";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");
const Box = ({ children }: { children: React.ReactNode }) => <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">{children}</div>;
const pc = (n: number, dp = 1) => `${(n * 100).toFixed(dp)}%`;
const $0 = (n: number) => money(n, 0);
const Note = ({ children }: { children: React.ReactNode }) => <p className="text-xs text-stone-500">{children}</p>;

/* ───────────── landed cost ───────────── */

export function LandedCostTool() {
  const [fx, setFx] = useState(FX);
  const [kg, setKg] = useState(CONTAINER.kg);
  const [fob, setFob] = useState(CONTAINER.fobPerKg);
  const [freight, setFreight] = useState(CONTAINER.freightUsd);
  const [roasted, setRoasted] = useState(false);
  const c = landedCost({ ...CONTAINER, fx, kg, fobPerKg: fob, freightUsd: freight, duty: roasted ? IMPORTS.duty.roastedCoffee : IMPORTS.duty.greenCoffee }, GST.rate);
  const rows: [string, number, string][] = [
    ["The goods (FOB)", c.goods, `${kg.toLocaleString("en-NZ")}kg × US$${fob.toFixed(2)} ÷ ${fx.toFixed(2)}`],
    ["Sea freight", c.freight, `US$${freight.toLocaleString("en-NZ")} ÷ ${fx.toFixed(2)}`],
    ["Insurance", c.insurance, `${pc(CONTAINER.insuranceRate)} of goods and freight`],
    ["Duty", c.duty, roasted ? "5% of the Customs value (roasted coffee, normal tariff)" : "Green coffee: free"],
    ["Border levy (Customs and MPI)", c.levy, "High-value import by sea, from 1 April 2026"],
    ["Customs broker", c.broker, "Lodges the import entry (assumed)"],
    ["Cartage from the port", c.cartage, "Assumed"],
  ];
  return (
    <Box>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="What's imported">
        <button type="button" className={toggle(!roasted)} aria-pressed={!roasted} onClick={() => setRoasted(false)}>Green beans</button>
        <button type="button" className={toggle(roasted)} aria-pressed={roasted} onClick={() => setRoasted(true)}>Roasted beans (5% duty)</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Exchange rate (US$ for NZ$1)" value={fx} min={0.5} max={0.7} step={0.01} onChange={setFx} fmt={(n) => n.toFixed(2)} hint="Assumed: 0.58" />
        <Slider label="Price a kilo (US$, FOB)" value={fob} min={3} max={9} step={0.1} onChange={setFob} fmt={(n) => `US$${n.toFixed(2)}`} />
        <Slider label="Shipment size" value={kg} min={1200} max={19200} step={1200} onChange={setKg} fmt={(n) => `${n.toLocaleString("en-NZ")}kg`} hint="A full 20-foot container: 19,200kg" />
        <Slider label="Sea freight (US$)" value={freight} min={1000} max={15000} step={500} onChange={setFreight} fmt={(n) => `US$${n.toLocaleString("en-NZ")}`} hint="Assumed: US$3,000" />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[28rem] text-[15px]">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">Cost</th><th className="py-1 pr-2 text-right">NZ$ (excl GST)</th><th className="py-1 pr-2 text-right">A kilo</th><th className="py-1">How</th></tr></thead>
          <tbody>
            {rows.map(([l, v, how]) => (
              <tr key={l} className="border-t border-stone-200"><td className="py-1 pr-2">{l}</td><td className="num py-1 pr-2 text-right">{$0(v)}</td><td className="num py-1 pr-2 text-right">{money(v / kg)}</td><td className="py-1 text-xs text-stone-500">{how}</td></tr>
            ))}
            <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1">Landed cost</td><td className="num py-1 pr-2 text-right">{$0(c.total)}</td><td className="num py-1 pr-2 text-right">{money(c.perKg)}</td><td /></tr>
          </tbody>
        </table>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>Everything after the goods adds <strong>{pc(c.total / c.goods - 1)}</strong> to the invoice price. {!roasted && <>Part 2 assumed ${ROASTER_GREEN_PER_KG} a kilo for Southern Roasters&apos; green beans.</>}</Key>
        <Key color={INK.supply}>The fixed charges (levy, broker, cartage) come to {money((c.levy + c.broker + c.cartage) / kg)} a kilo on this shipment. Make it smaller and watch that grow.</Key>
        <Key color={INK.third}>GST at the border: 15% × (goods + duty + freight + insurance) = <strong>{$0(c.importGst)}</strong>, paid before release and claimed back about {GST_BACK_MONTHS} months later. Not a cost, but cash out for a while.</Key>
      </ul>
      <Note>The levy and duty rates are NZ Customs&apos; (checked 23 December 2026). The bean price, freight, insurance, broker, cartage and exchange rate are assumed; green coffee prices move a lot from year to year.</Note>
    </Box>
  );
}

/* ───────────── total cost of ownership ───────────── */

export function TcoTool() {
  const [fx, setFx] = useState(FX);
  const [shipments, setShipments] = useState(2);
  const [defect, setDefect] = useState(OVERSEAS_CUPS.defectRate);
  const [storage, setStorage] = useState(OVERSEAS_CUPS.storagePerWeek);
  const over = { ...overseasAt(fx), orderSize: Math.round(CUPS_A_YEAR / shipments), defectRate: defect, storagePerWeek: storage };
  const L = totalCost(LOCAL_CUPS, CUPS_A_YEAR, MONEY_RATE);
  const O = totalCost(over, CUPS_A_YEAR, MONEY_RATE);
  const lines: [string, number, number][] = [
    ["Cups used × price", CUPS_A_YEAR * LOCAL_CUPS.unitPrice, CUPS_A_YEAR * over.unitPrice],
    ["Faulty cups (bought, not usable)", L.faults, O.faults],
    ["Ordering: freight, levy, broker, cartage", L.ordering, O.ordering],
    ["Cash tied up in stock", L.money, O.money],
    ["Storage", L.storage, O.storage],
  ];
  const better = O.total < L.total ? "overseas" : "local";
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Overseas shipments a year" value={shipments} min={1} max={12} step={1} onChange={setShipments} fmt={(n) => `${n} (${Math.round(CUPS_A_YEAR / n).toLocaleString("en-NZ")} cups each)`} />
        <Slider label="Exchange rate (US$ for NZ$1)" value={fx} min={0.5} max={0.7} step={0.01} onChange={setFx} fmt={(n) => n.toFixed(2)} hint={`US$${OVERSEAS_CUPS.usdPerCup} a cup = ${money(over.unitPrice, 3)}`} />
        <Slider label="Overseas faulty or crushed" value={Math.round(defect * 1000) / 10} min={0} max={8} step={0.5} onChange={(v) => setDefect(v / 100)} fmt={(n) => `${n}%`} />
        <Slider label="Storage a week" value={storage} min={0} max={40} step={5} onChange={setStorage} fmt={(n) => money(n, 0)} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[28rem] text-[15px]">
          <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1 pr-2">A year</th><th className="py-1 pr-2 text-right">{LOCAL_CUPS.name}</th><th className="py-1 text-right">{OVERSEAS_CUPS.name}</th></tr></thead>
          <tbody>
            {lines.map(([l, a, b]) => <tr key={l} className="border-t border-stone-200"><td className="py-1 pr-2">{l}</td><td className="num py-1 pr-2 text-right">{$0(a)}</td><td className="num py-1 text-right">{$0(b)}</td></tr>)}
            <tr className="border-t-2 border-stone-300 font-bold"><td className="py-1">Total</td><td className={cx("num py-1 pr-2 text-right", better === "local" && "text-emerald-700")}>{$0(L.total)}</td><td className={cx("num py-1 text-right", better === "overseas" && "text-emerald-700")}>{$0(O.total)}</td></tr>
            <tr className="text-sm text-stone-600"><td className="py-1">A cup used</td><td className="num py-1 pr-2 text-right">{money(L.perUnit, 3)}</td><td className="num py-1 text-right">{money(O.perUnit, 3)}</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>On the invoice the overseas cup is {pc(1 - over.unitPrice / LOCAL_CUPS.unitPrice, 0)} cheaper. In total it&apos;s <strong>{O.total > L.total ? `${pc(O.total / L.total - 1, 0)} dearer` : `${pc(1 - O.total / L.total, 0)} cheaper`}</strong>.</Key>
        <Key color={INK.supply}>Fewer, bigger shipments spread the fixed charges, but tie up more cash ({Math.round(O.averageStock).toLocaleString("en-NZ")} cups on the shelf on average) and need more room.</Key>
      </ul>
      <Note>Kōwhai&apos;s cups a year come from its menu. The suppliers&apos; prices, fault rates, freight, storage and the {pc(MONEY_RATE, 0)} cost of cash are assumed; the border levy is NZ Customs&apos;; paper cups are duty-free.</Note>
    </Box>
  );
}

/* ───────────── bullwhip ───────────── */

const LINE_COLORS = [INK.demand, INK.supply, INK.third];

export function BullwhipTool() {
  const [lookback, setLookback] = useState(CHAIN_DEFAULT.lookback);
  const [cover, setCover] = useState(CHAIN_DEFAULT.cover);
  const [share, setShare] = useState(false);
  const chain = bullwhip(CHAIN_DEMAND, CHAIN_LINKS.length, lookback, cover, share);
  const series = [CHAIN_DEMAND, ...chain];
  const max = Math.max(...series.flat()) * 1.05;
  const W = 520, H = 220, pad = 28;
  const x = (t: number) => pad + (t / (CHAIN_DEMAND.length - 1)) * (W - pad - 8);
  const y = (v: number) => H - pad - (v / max) * (H - pad - 8);
  const path = (xs: number[]) => xs.map((v, t) => `${t ? "L" : "M"}${x(t).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Forecast from the last" value={lookback} min={1} max={8} step={1} onChange={setLookback} fmt={(n) => `${n} week${n === 1 ? "" : "s"}`} />
        <Slider label="Stock kept" value={cover} min={1} max={5} step={1} onChange={setCover} fmt={(n) => `${n} weeks of forecast`} />
      </div>
      <button type="button" className={toggle(share)} aria-pressed={share} onClick={() => setShare(!share)}>{share ? "Sharing Kōwhai's real sales: on" : "Share Kōwhai's real sales up the chain"}</button>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-2xl" role="img" aria-label={`Weekly orders at each link: swings of ${series.map((s) => swing(s).toFixed(1)).join(", ")} kg`}>
        <line x1={pad} y1={H - pad} x2={W - 8} y2={H - pad} stroke={INK.muted} />
        <text x={pad} y={H - 8} fontSize="11" fill={INK.text}>Week 1</text>
        <text x={W - 8} y={H - 8} fontSize="11" fill={INK.text} textAnchor="end">Week {CHAIN_DEMAND.length}</text>
        <text x={pad} y={14} fontSize="11" fill={INK.text}>kg a week</text>
        <path d={path(CHAIN_DEMAND)} fill="none" stroke={INK.text} strokeWidth={2.5} strokeDasharray="4 3" />
        {chain.map((s, i) => <path key={i} d={path(s)} fill="none" stroke={LINE_COLORS[i]} strokeWidth={2} />)}
      </svg>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.text}>Coffee Kōwhai actually uses (dashed): swing <strong>{swing(CHAIN_DEMAND).toFixed(1)}kg</strong>.</Key>
        {chain.map((s, i) => <Key key={i} color={LINE_COLORS[i]}>{CHAIN_LINKS[i]}: swing <strong>{swing(s).toFixed(1)}kg</strong> ({(swing(s) / swing(CHAIN_DEMAND)).toFixed(1)} times the café&apos;s).</Key>)}
      </ul>
      <p className="text-[15px]">Each link orders what it received plus the change in its target stock ({cover} weeks × its forecast). {share ? "Every link now forecasts from the café's real use, so no one mistakes a stock top-up for new demand." : "Each link forecasts from the orders it receives, so every top-up looks like rising demand to the next link."}</p>
      <Note>Kōwhai&apos;s coffee a week comes from its books; the summer rise and the ordering rule are assumed. Swing = the highest week&apos;s orders minus the lowest.</Note>
    </Box>
  );
}
