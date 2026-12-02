"use client";

import { useState } from "react";
import { Curve, Dot, Graph, HLine, INK, Key, Path, Slider, VLine } from "@/components/economics/graph";
import { IMPORT, OPTION_EXAMPLE as OX, nzdCost, optionProfit, type OptionKind } from "@/data/finance/derivatives";
import { $0, Box, toggle } from "./kit";

/* ───────────── the forward contract ───────────── */

export function ForwardTool() {
  const [rate, setRate] = useState(IMPORT.spot * 1000);
  const [hedged, setHedged] = useState(100);
  const r = rate / 1000, h = hedged / 100;
  const fwd = nzdCost(IMPORT.usd, IMPORT.forward);
  const cost = (x: number) => h * fwd + (1 - h) * (IMPORT.usd / x);
  const unhedged = IMPORT.usd / r;
  const X = { min: 0.5, max: 0.7, label: "US$ per NZ$1 on the day Kōwhai pays", ticks: [0.5, 0.55, 0.6, 0.65, 0.7], fmt: (n: number) => n.toFixed(2) };
  const Y = { min: 16_000, max: 25_000, label: "Cost in NZ dollars", ticks: [16_000, 18_000, 20_000, 22_000, 24_000], fmt: (n: number) => `$${n / 1000}k` };
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Exchange rate when Kōwhai pays" value={rate} min={500} max={700} step={5} onChange={setRate} fmt={(n) => `US$${(n / 1000).toFixed(3)}`} hint={`Today: US$${IMPORT.spot.toFixed(2)}`} />
        <Slider label="Share covered by the forward" value={hedged} min={0} max={100} step={10} onChange={setHedged} fmt={(n) => `${n}%`} hint={`Forward rate US$${IMPORT.forward.toFixed(3)}`} />
      </div>
      <Graph x={X} y={Y} title="What the machine costs in NZ dollars" desc="A falling curve: the unhedged NZ-dollar cost, high when the NZ dollar is weak (left) and low when it's strong (right). A flat line: the cost fully hedged with a forward. A partial hedge sits between.">
        <HLine y={fwd} color={INK.supply} label="Fully hedged" />
        <Curve f={(x) => IMPORT.usd / x} color={INK.muted} dashed label="No hedge" labelAt={0.52} />
        {h > 0 && h < 1 && <Curve f={cost} color={INK.demand} />}
        <VLine x={r} color={INK.muted} />
        <Dot x={r} y={cost(r)} color={h === 1 ? INK.supply : INK.demand} r={7} />
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>With {hedged}% covered, the machine costs <strong>{$0(cost(r))}</strong> at US${r.toFixed(3)}.</Key>
        <Key color={INK.muted}>With no hedge: <strong>{$0(unhedged)}</strong>, {unhedged > fwd ? `${$0(unhedged - fwd)} more than` : `${$0(fwd - unhedged)} less than`} the fully hedged {$0(fwd)}.</Key>
      </ul>
      <p className="text-xs text-stone-500">Example: a US${IMPORT.usd.toLocaleString("en-NZ")} machine paid in 6 months; today&apos;s rate and the forward rate are assumed.</p>
    </Box>
  );
}

/* ───────────── option payoffs ───────────── */

type Mode = "buy-call" | "sell-call" | "buy-put" | "sell-put" | "protective";
const MODES: { k: Mode; label: string }[] = [
  { k: "buy-call", label: "Buy a call" },
  { k: "sell-call", label: "Write a call" },
  { k: "buy-put", label: "Buy a put" },
  { k: "sell-put", label: "Write a put" },
  { k: "protective", label: "Share + bought put" },
];

export function PayoffTool() {
  const [mode, setMode] = useState<Mode>("buy-call");
  const [strike, setStrike] = useState(OX.strike);
  const [premium, setPremium] = useState(OX.callPremium);
  const [price, setPrice] = useState(60);
  const kind: OptionKind = mode.includes("call") ? "call" : "put";
  const side = mode.startsWith("sell") ? "sell" : "buy";
  const bought = OX.price; // the share in the protective put was bought at $50
  const profit = (s: number) => (mode === "protective" ? s - bought + optionProfit("put", "buy", s, strike, premium) : optionProfit(kind, side, s, strike, premium));
  const pts: [number, number][] = [0, strike, 100].map((s) => [s, profit(s)]);
  const share: [number, number][] = [[0, -bought], [100, 100 - bought]];
  const X = { min: 0, max: 100, label: "Share price at expiry", ticks: [0, 20, 40, 60, 80, 100], fmt: (n: number) => `$${n}` };
  const Y = { min: -60, max: 60, label: "Profit at expiry", ticks: [-60, -40, -20, 0, 20, 40, 60], fmt: (n: number) => (n < 0 ? `−$${-n}` : `$${n}`) };
  const now = profit(price);
  const worst = Math.min(...[0, strike, 100].map(profit)), bestP = Math.max(...[0, strike, 100].map(profit));
  const money = (n: number) => (n < 0 ? `−$${(-n).toFixed(2)}` : `$${n.toFixed(2)}`);
  return (
    <Box>
      <div className="flex flex-wrap gap-2">
        {MODES.map((x) => <button key={x.k} type="button" className={toggle(mode === x.k)} aria-pressed={mode === x.k} onClick={() => setMode(x.k)}>{x.label}</button>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Strike price" value={strike} min={30} max={70} step={1} onChange={setStrike} fmt={(n) => `$${n}`} />
        <Slider label="Premium" value={premium} min={0} max={15} step={0.5} onChange={setPremium} fmt={(n) => `$${n.toFixed(2)}`} />
        <Slider label="Share price at expiry" value={price} min={0} max={100} step={1} onChange={setPrice} fmt={(n) => `$${n}`} />
      </div>
      <Graph x={X} y={Y} title="Profit at expiry against the share price" desc="A line with a kink at the strike price. A bought call is flat (losing the premium) below the strike and rises above it; a bought put falls to the strike and is flat above it. Writing reverses the line. The protective put follows the share above the strike and is flat below it.">
        <HLine y={0} color={INK.muted} dashed={false} />
        {mode === "protective" && <Path points={share} color={INK.muted} dashed width={1.5} />}
        <Path points={pts} color={INK.demand} width={3} />
        <VLine x={strike} color={INK.muted} label="Strike" />
        <Dot x={price} y={Math.max(-60, Math.min(60, now))} color={INK.demand} r={7} />
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>At ${price}, the profit is <strong>{money(now)}</strong>.</Key>
        <Key color={INK.third}>Worst case <strong>{money(worst)}</strong>{mode === "sell-call" ? " at $100, and with no limit above that: the share could keep rising" : ""}; best case <strong>{money(bestP)}</strong>{mode === "buy-call" || mode === "protective" ? " at $100, and more above" : ""}.</Key>
        {mode === "protective" && <Key color={INK.muted}>Dashed: the share alone, bought at ${bought}. The put sets a floor, like insurance: the most you can lose is ${bought} − ${strike} + the premium.</Key>}
      </ul>
      <p className="text-xs text-stone-500">Example options on a share now at ${OX.price}. Profit is the payoff at expiry less the premium (for the buyer), or the premium less the payoff (for the writer), ignoring interest on the premium.</p>
    </Box>
  );
}
