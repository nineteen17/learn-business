"use client";

import { useState } from "react";
import { Curve, Dot, Graph, HLine, INK, Key, Path, Slider, Tag, VLine } from "@/components/economics/graph";
import { EXAMPLE_BOND, TWO_ASSETS, bondPrice, minRiskWeight, twoAsset } from "@/data/finance/markets";
import { FIRST_YEAR, LAST_YEAR } from "@/data/finance/returns";
import { $0, Box, pc } from "./kit";

/* ───────────── bond prices ───────────── */

export function BondTool() {
  const [coupon, setCoupon] = useState(EXAMPLE_BOND.coupon * 100);
  const [years, setYears] = useState(EXAMPLE_BOND.years);
  const [yld, setYld] = useState(EXAMPLE_BOND.coupon * 100);
  const face = EXAMPLE_BOND.face;
  const c = coupon / 100, y = yld / 100;
  const price = bondPrice(face, c, years, y);
  const short = bondPrice(face, c, 2, y);
  const up = bondPrice(face, c, years, y + 0.01), shortUp = bondPrice(face, c, 2, y + 0.01);
  const X = { min: 0, max: 0.12, label: "Market yield", ticks: [0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12], fmt: (n: number) => `${Math.round(n * 100)}%` };
  const top = Math.max(1500, Math.ceil(bondPrice(face, c, Math.max(years, 2), 0.005) / 500) * 500);
  const Y = { min: 0, max: top, label: "Price of a $1,000 bond", ticks: Array.from({ length: top / 500 + 1 }, (_, i) => i * 500).filter((t, i, a) => a.length <= 7 || i % 2 === 0), fmt: (n: number) => `$${n.toLocaleString("en-NZ")}` };
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Coupon rate" value={coupon} min={0} max={10} step={0.25} onChange={setCoupon} fmt={(n) => `${n}%`} hint="Fixed when the bond is issued" />
        <Slider label="Years to maturity" value={years} min={1} max={30} step={1} onChange={setYears} fmt={(n) => `${n}`} />
        <Slider label="Market yield today" value={yld} min={0.5} max={12} step={0.25} onChange={setYld} fmt={(n) => `${n}%`} hint="What investors want now" />
      </div>
      <Graph x={X} y={Y} title="A bond's price falls as market yields rise" desc="Two falling curves: the price of the chosen bond and of a 2-year bond with the same coupon, against the market yield. The longer bond's curve is steeper. A dot marks today's yield.">
        <HLine y={face} color={INK.muted} label="Face value" />
        <Curve f={(r) => bondPrice(face, c, 2, r)} from={0.002} to={0.12} color={INK.supply} dashed label="2 years" labelAt={0.11} />
        <Curve f={(r) => bondPrice(face, c, years, r)} from={0.002} to={0.12} color={INK.demand} label={`${years} years`} labelAt={0.1} />
        <VLine x={y} color={INK.muted} />
        <Dot x={y} y={price} color={INK.demand} r={6} />
        <Tag x={y} y={price} color={INK.demand}>{$0(price)}</Tag>
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>The {years}-year bond pays {$0(face * c)} a year and {$0(face)} at the end. At a {yld}% yield it&apos;s worth <strong>{$0(price)}</strong>{Math.abs(price - face) < 0.5 ? ": its face value, because the coupon equals the yield" : price > face ? `, above face value: its coupon beats what new bonds pay` : `, below face value: its coupon is less than new bonds pay`}.</Key>
        <Key color={INK.supply}>If the yield rises 1%, it falls to <strong>{$0(up)}</strong> ({pc(up / price - 1).replace("-", "−")}). A 2-year bond falls only from {$0(short)} to {$0(shortUp)} ({pc(shortUp / short - 1).replace("-", "−")}).</Key>
      </ul>
      <p className="text-xs text-stone-500">Example bond, coupons paid once a year. Price = the coupons as an annuity plus the face value, both discounted at the market yield (Part 1).</p>
    </Box>
  );
}

/* ───────────── two assets and the efficient frontier ───────────── */

export function FrontierTool() {
  const [rho, setRho] = useState(+TWO_ASSETS.rho.toFixed(2));
  const [w, setW] = useState(60);
  const A = TWO_ASSETS.shares, B = TWO_ASSETS.bonds;
  const ws = Array.from({ length: 101 }, (_, i) => i / 100);
  const pts = ws.map((k) => twoAsset(k, A, B, rho));
  const wMin = minRiskWeight(A, B, rho);
  const iMin = Math.round(wMin * 100);
  const lower: [number, number][] = pts.slice(0, iMin + 1).map((p) => [p.sd, p.mean]);
  const upper: [number, number][] = pts.slice(iMin).map((p) => [p.sd, p.mean]);
  const now = twoAsset(w / 100, A, B, rho), least = twoAsset(wMin, A, B, rho);
  const straight = twoAsset(w / 100, A, B, 1);
  const X = { min: 0, max: 0.22, label: "Risk (standard deviation)", ticks: [0, 0.05, 0.1, 0.15, 0.2], fmt: (n: number) => `${Math.round(n * 100)}%` };
  const Y = { min: 0.03, max: 0.13, label: "Average return a year", ticks: [0.04, 0.06, 0.08, 0.1, 0.12], fmt: (n: number) => `${Math.round(n * 100)}%` };
  return (
    <Box>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Share of the money in shares" value={w} min={0} max={100} step={5} onChange={setW} fmt={(n) => `${n}%`} hint="The rest in government bonds" />
        <Slider label="Correlation of shares and bonds" value={rho} min={-1} max={1} step={0.05} onChange={setRho} fmt={(n) => n.toFixed(2)} hint={`${TWO_ASSETS.rho.toFixed(2)} in ${FIRST_YEAR}–${LAST_YEAR}`} />
      </div>
      <Graph x={X} y={Y} title="Every mix of shares and bonds: the efficient frontier" desc="A curve of risk against return for every mix from all bonds to all shares. It bends left: some mixes are less risky than bonds alone. The upper part, from the least-risk mix to all shares, is the efficient frontier; the lower part is dashed. A dashed straight line shows what mixing would give if they moved in lockstep.">
        <Path points={[[B.sd, B.mean], [A.sd, A.mean]]} color={INK.muted} dashed width={1.5} />
        <Path points={lower} color={INK.demand} dashed />
        <Path points={upper} color={INK.demand} width={3.5} />
        <Dot x={B.sd} y={B.mean} color={INK.supply} />
        <Tag x={B.sd} y={B.mean} color={INK.supply} dy={22}>Bonds</Tag>
        <Dot x={A.sd} y={A.mean} color={INK.supply} />
        <Tag x={A.sd} y={A.mean} color={INK.supply} anchor="end" dx={-10}>Shares</Tag>
        <Dot x={least.sd} y={least.mean} color={INK.third} />
        <Dot x={now.sd} y={now.mean} color={INK.demand} r={7} />
        <Tag x={now.sd} y={now.mean} color={INK.demand} dx={10} dy={18}>{`${w}/${100 - w}`}</Tag>
      </Graph>
      <ul className="space-y-2 text-[15px] leading-snug">
        <Key color={INK.demand}>{w}% shares, {100 - w}% bonds: average return <strong>{pc(now.mean)}</strong>, risk <strong>{pc(now.sd)}</strong>. If they moved in lockstep (correlation 1), the risk would be {pc(straight.sd)}.</Key>
        <Key color={INK.third}>The least-risk mix: about <strong>{pc(wMin, 0)} shares</strong>, with risk {pc(least.sd)} and return {pc(least.mean)}{least.sd < B.sd - 0.0005 ? ": less risky than bonds alone, and earning more" : ""}.</Key>
        <Key color={INK.muted}>Solid: the efficient frontier, the most return for each level of risk. Dashed: mixes that another mix beats.</Key>
      </ul>
      <p className="text-xs text-stone-500">US shares (S&amp;P 500) and 10-year Treasury bonds, {FIRST_YEAR}–{LAST_YEAR}, from Damodaran: averages and standard deviations of yearly returns before inflation. The correlation slider shows what would change if they moved together more or less.</p>
    </Box>
  );
}
