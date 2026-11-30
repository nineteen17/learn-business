"use client";

import { useState } from "react";
import { consumerSurplus, demandPrice, equilibrium, producerSurplus, quantityDemanded, quantitySupplied, supplyPrice, withPriceControl, withTax, type Demand, type Supply } from "@/lib/economics/market";
import { Area, Curve, Dot, FILL, Graph, Guides, HLine, Handle, INK, Key, Slider, Tag, money, whole } from "./graph";
import { cx } from "@/lib/ui";

/**
 * The supply and demand sandbox: the market for flat whites in a small town, in cups a day.
 * Each mode switches on what one topic needs:
 * - demand / supply: one curve, a point to slide along it, and a shift
 * - equilibrium: both curves, shifts, and a price you can set to see a shortage or a surplus
 * - surplus: the shaded consumer and producer surplus
 * - tax: a tax per cup, who pays it, and the deadweight loss
 * - control: a price ceiling or floor
 */
export type SandboxMode = "demand" | "supply" | "equilibrium" | "surplus" | "tax" | "control";

const BASE_D: Demand = { a: 9, b: 0.009 };
const BASE_S: Supply = { c: 1, d: 0.007 };
const X = { min: 0, max: 1000, label: "Flat whites a day", ticks: [0, 200, 400, 600, 800, 1000], fmt: whole };
const Y = { min: 0, max: 10, label: "Price per cup", ticks: [0, 2, 4, 6, 8, 10], fmt: (n: number) => `$${n}` };
/** how price-sensitive buyers are, for the tax mode: each keeps the same starting point (500 cups at $4.50) */
const SENSITIVITY = { high: 0.003, normal: 0.009, low: 0.02 } as const;

const shiftD = (D: Demand, s: number): Demand => ({ a: D.a + D.b * s, b: D.b });
const shiftS = (S: Supply, s: number): Supply => ({ c: S.c - S.d * s, d: S.d });
const cups = (n: number) => `${whole(n)} cup${Math.round(n) === 1 ? "" : "s"}`;

export function MarketSandbox({ mode }: { mode: SandboxMode }) {
  const [dShift, setDShift] = useState(0);
  const [sShift, setSShift] = useState(0);
  const [price, setPrice] = useState(mode === "supply" ? 5 : 6);
  const [tryPrice, setTryPrice] = useState(false);
  const [tax, setTax] = useState(1);
  const [sens, setSens] = useState<keyof typeof SENSITIVITY>("normal");
  const [control, setControl] = useState<"ceiling" | "floor">("ceiling");
  const [limit, setLimit] = useState(3.5);

  const bD = mode === "tax" ? { a: 4.5 + SENSITIVITY[sens] * 500, b: SENSITIVITY[sens] } : BASE_D;
  const D = shiftD(bD, dShift);
  const S = shiftS(BASE_S, sShift);
  const showD = mode !== "supply";
  const showS = mode !== "demand";
  const e = equilibrium(D, S);
  const e0 = equilibrium(bD, BASE_S);

  // a handle on each curve, at a fixed price, slides the whole curve left or right
  const dHandleP = 7, sHandleP = 8;
  const dHandleQ = quantityDemanded(D, dHandleP);
  const sHandleQ = quantitySupplied(S, sHandleP);

  const qd = quantityDemanded(D, price), qs = quantitySupplied(S, price);
  const t = withTax(D, S, mode === "tax" ? tax : 0);
  const pc = withPriceControl(D, S, limit, control);

  const notes: React.ReactNode[] = [];
  const graph = (
    <Graph x={X} y={Y} title={`Supply and demand for flat whites: ${mode}`}>
      {mode === "surplus" && (
        <>
          <Area fill={FILL.consumer} points={[[0, D.a], [e.q, e.p], [0, e.p]]} />
          <Area fill={FILL.producer} points={[[0, e.p], [e.q, e.p], [0, S.c]]} />
        </>
      )}
      {mode === "tax" && tax > 0 && (
        <>
          <Area fill={FILL.consumer} points={[[0, D.a], [t.q, t.buyerPrice], [0, t.buyerPrice]]} />
          <Area fill={FILL.tax} points={[[0, t.buyerPrice], [t.q, t.buyerPrice], [t.q, t.sellerPrice], [0, t.sellerPrice]]} />
          <Area fill={FILL.producer} points={[[0, t.sellerPrice], [t.q, t.sellerPrice], [0, S.c]]} />
          <Area fill={FILL.loss} points={[[t.q, t.buyerPrice], [e.q, e.p], [t.q, t.sellerPrice]]} />
          <Curve f={(q) => supplyPrice(S, q) + tax} color={INK.supply} dashed label="S + tax" labelAt={720} />
        </>
      )}
      {mode === "control" && pc.binds && (
        <Area fill={FILL.loss} points={[[pc.q, demandPrice(D, pc.q)], [e.q, e.p], [pc.q, supplyPrice(S, pc.q)]]} />
      )}
      {(dShift !== 0 && showD) && <Curve f={(q) => demandPrice(bD, q)} color={INK.muted} dashed label="D before" labelAt={60} />}
      {(sShift !== 0 && showS) && <Curve f={(q) => supplyPrice(BASE_S, q)} color={INK.muted} dashed label="S before" labelAt={880} />}
      {showD && <Curve f={(q) => demandPrice(D, q)} color={INK.demand} label="Demand" labelAt={Math.min(900, Math.max(80, quantityDemanded(D, 1.2)))} />}
      {showS && <Curve f={(q) => supplyPrice(S, q)} color={INK.supply} label="Supply" labelAt={Math.min(900, Math.max(80, quantitySupplied(S, 8.8)))} />}

      {(mode === "demand" || mode === "supply") && (
        <>
          <Guides x={mode === "demand" ? qd : qs} y={price} />
          <Dot x={mode === "demand" ? qd : qs} y={price} color={mode === "demand" ? INK.demand : INK.supply} />
          <Handle x={mode === "demand" ? qd : qs} y={price} axis="y" step={0.1} color={mode === "demand" ? INK.demand : INK.supply}
            label="Price: drag up or down along the curve" onMove={(_, y) => setPrice(Math.round(y * 10) / 10)} />
        </>
      )}
      {mode === "equilibrium" && tryPrice && (
        <>
          <HLine y={price} color={INK.text} label={`$${price.toFixed(2)}`} />
          <Dot x={qd} y={price} color={INK.demand} />
          <Dot x={qs} y={price} color={INK.supply} />
        </>
      )}
      {mode === "control" && <HLine y={limit} color={INK.third} label={control === "ceiling" ? "Ceiling" : "Floor"} />}
      {mode === "control" && pc.binds && (<><Dot x={pc.demanded} y={limit} color={INK.demand} /><Dot x={pc.supplied} y={limit} color={INK.supply} /></>)}
      {mode === "tax" && tax > 0 && (<><Guides x={t.q} y={t.buyerPrice} /><Dot x={t.q} y={t.buyerPrice} /><Dot x={t.q} y={t.sellerPrice} /><Dot x={e.q} y={e.p} color={INK.muted} r={4} /></>)}
      {showD && showS && mode !== "tax" && (<><Guides x={e.q} y={e.p} /><Dot x={e.q} y={e.p} label={mode === "equilibrium" || mode === "surplus" ? "E" : undefined} /></>)}

      {(mode === "demand" || mode === "equilibrium" || mode === "surplus") && (
        <Handle x={dHandleQ} y={dHandleP} axis="x" step={10} color={INK.demand} label="Shift demand: drag left or right" onMove={(x) => setDShift(Math.round((dShift + (x - dHandleQ)) / 10) * 10)} />
      )}
      {(mode === "supply" || mode === "equilibrium" || mode === "surplus") && (
        <Handle x={sHandleQ} y={sHandleP} axis="x" step={10} color={INK.supply} label="Shift supply: drag left or right" onMove={(x) => setSShift(Math.round((sShift + (x - sHandleQ)) / 10) * 10)} />
      )}
      {mode === "equilibrium" && !tryPrice && e.q > 40 && <Tag x={e.q} y={0.2} dy={-4} anchor="middle">{whole(e.q)}</Tag>}
    </Graph>
  );

  // the words beside the graph: every line and number explained
  if (mode === "demand") {
    notes.push(
      <Key key="d" color={INK.demand}><strong>Demand</strong>: how many flat whites people in town would buy each day at each price.</Key>,
      <Key key="p" color={INK.muted}>At <strong>${price.toFixed(2)}</strong> they buy <strong>{cups(qd)}</strong> a day. Dragging the price along the line is a <strong>movement along</strong> demand: only the price changed.</Key>,
      <Key key="s" color={INK.muted}>{dShift === 0 ? "Drag the line's other handle (or use the slider) to shift the whole curve: something other than price changed, like a new office block opening nearby." : <>Demand has <strong>shifted {dShift > 0 ? "right" : "left"}</strong>: {cups(Math.abs(dShift))} {dShift > 0 ? "more" : "fewer"} at every price. That&apos;s a <strong>change in demand</strong>.</>}</Key>,
    );
  } else if (mode === "supply") {
    notes.push(
      <Key key="s" color={INK.supply}><strong>Supply</strong>: how many flat whites the town&apos;s cafés would make each day at each price. A higher price makes extra cups worth making.</Key>,
      <Key key="p" color={INK.muted}>At <strong>${price.toFixed(2)}</strong> cafés offer <strong>{cups(qs)}</strong>. Dragging the price is a <strong>movement along</strong> supply.</Key>,
      <Key key="sh" color={INK.muted}>{sShift === 0 ? "Shift the curve with its other handle: a frost in Brazil makes beans dearer (left), a cheaper new machine (right)." : <>Supply has <strong>shifted {sShift > 0 ? "right" : "left"}</strong>: {cups(Math.abs(sShift))} {sShift > 0 ? "more" : "fewer"} offered at every price. Each cup now costs ${Math.abs(S.c - BASE_S.c).toFixed(2)} {sShift > 0 ? "less" : "more"} to make.</>}</Key>,
    );
  } else if (mode === "equilibrium") {
    notes.push(
      <Key key="e" color={INK.text}><strong>E, the equilibrium</strong>: {cups(e.q)} a day at <strong>${e.p.toFixed(2)}</strong>. The only price where the cups people want to buy equal the cups cafés want to make.</Key>,
      dShift || sShift
        ? <Key key="c" color={INK.muted}>Before the shifts it was {cups(e0.q)} at ${e0.p.toFixed(2)}. {dShift > 0 ? "More demand pushes the price up. " : dShift < 0 ? "Less demand pulls the price down. " : ""}{sShift < 0 ? "Less supply pushes the price up. " : sShift > 0 ? "More supply pulls the price down. " : ""}</Key>
        : <Key key="c" color={INK.muted}>Drag either curve&apos;s handle and watch the price and quantity move to the new crossing.</Key>,
    );
    if (tryPrice) {
      const gap = qd - qs;
      notes.push(<Key key="t" color={INK.text}>At <strong>${price.toFixed(2)}</strong> people want {cups(qd)} and cafés make {cups(qs)}: {Math.abs(gap) < 5 ? "about balanced." : gap > 0 ? <>a <strong>shortage of {cups(gap)}</strong>. Queues form and cafés can raise prices, so the price rises toward E.</> : <>a <strong>surplus of {cups(-gap)}</strong>. Unsold milk and wasted coffee, so cafés cut prices toward E.</>}</Key>);
    }
  } else if (mode === "surplus") {
    const cs = consumerSurplus(D, e.p, e.q), ps = producerSurplus(S, e.p, e.q);
    notes.push(
      <Key key="cs" fill={FILL.consumer}><strong>Consumer surplus {money(cs, 0)} a day</strong>: what buyers would have paid above ${e.p.toFixed(2)}, added up. Someone who&apos;d happily pay $8 gets $3.50 of value they didn&apos;t pay for.</Key>,
      <Key key="ps" fill={FILL.producer}><strong>Producer surplus {money(ps, 0)} a day</strong>: what cafés receive above the least they&apos;d accept for each cup. (It isn&apos;t profit: fixed costs like rent still come out of it.)</Key>,
      <Key key="t" color={INK.text}><strong>Total {money(cs + ps, 0)}</strong>: the gains from trade. At E it&apos;s as big as it can be: every cup worth more to a buyer than it costs to make gets made.</Key>,
    );
  } else if (mode === "tax") {
    notes.push(
      <Key key="tx" color={INK.supply}><strong>S + tax</strong>: cafés pay {money(tax)} a cup to the government, so they need {money(tax)} more for each cup. Supply shifts up by the tax.</Key>,
      <Key key="p" color={INK.text}>Buyers now pay <strong>{money(t.buyerPrice)}</strong> (up {money(t.buyerPrice - e.p)}); cafés keep <strong>{money(t.sellerPrice)}</strong> (down {money(e.p - t.sellerPrice)}). Buyers pay <strong>{Math.round(t.buyerShare * 100)}%</strong> of the tax, cafés <strong>{Math.round(t.sellerShare * 100)}%</strong>, even though cafés hand over every cent.</Key>,
      <Key key="r" fill={FILL.tax}><strong>Tax collected {money(t.revenue, 0)} a day</strong>: {money(tax)} on each of {cups(t.q)}.</Key>,
      <Key key="dwl" fill={FILL.loss}><strong>Deadweight loss {money(t.deadweight, 0)} a day</strong>: {cups(e.q - t.q)} that were worth more to buyers than they cost to make, no longer bought. Nobody gets this: it&apos;s lost.</Key>,
    );
  } else if (mode === "control") {
    notes.push(
      <Key key="l" color={INK.third}><strong>A price {control} of {money(limit)}</strong>: the law says the price {control === "ceiling" ? "can't go above" : "can't go below"} this. The free-market price is {money(e.p)}.</Key>,
      !pc.binds
        ? <Key key="n" color={INK.muted}>It doesn&apos;t bite: the market price is already {control === "ceiling" ? "below" : "above"} it, so nothing changes. Move it {control === "ceiling" ? "below" : "above"} {money(e.p)}.</Key>
        : control === "ceiling"
          ? <Key key="s" color={INK.text}>People want {cups(pc.demanded)}, cafés make only {cups(pc.supplied)}: a <strong>shortage of {cups(pc.shortage)}</strong>. Who gets a cup is decided by queues, luck or who you know, not price.</Key>
          : <Key key="s" color={INK.text}>Cafés would make {cups(pc.supplied)}, people buy only {cups(pc.demanded)}: a <strong>surplus of {cups(pc.surplus)}</strong> that nobody buys.</Key>,
      pc.binds ? <Key key="dwl" fill={FILL.loss}><strong>Deadweight loss {money(pc.deadweight, 0)} a day</strong>: only {cups(pc.q)} are traded instead of {cups(e.q)}. That&apos;s the best case: if the cups don&apos;t go to the people who value them most, the loss is bigger.</Key> : null,
    );
  }

  return (
    <div className="grid gap-5 rounded-2xl border border-stone-200 bg-stone-50 p-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] sm:p-5">
      <div>
        {graph}
        <p className="mt-1 text-center text-xs text-stone-500">Drag the round handles, or tab to one and use the arrow keys.</p>
      </div>
      <div className="space-y-4">
        <div className="space-y-3">
          {(mode === "demand" || mode === "equilibrium" || mode === "surplus") && (
            <Slider label="Demand change (cups a day, at every price)" value={dShift} min={-300} max={300} step={10} onChange={setDShift} fmt={(n) => (n > 0 ? `+${n}` : String(n))} />
          )}
          {(mode === "supply" || mode === "equilibrium" || mode === "surplus") && (
            <Slider label="Supply change (cups a day, at every price)" value={sShift} min={-300} max={300} step={10} onChange={setSShift} fmt={(n) => (n > 0 ? `+${n}` : String(n))} />
          )}
          {(mode === "demand" || mode === "supply") && <Slider label="Price" value={price} min={1} max={9} step={0.1} onChange={setPrice} fmt={(n) => money(n)} />}
          {mode === "equilibrium" && (
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={tryPrice} onChange={(e) => setTryPrice(e.target.checked)} className="h-4 w-4 accent-kowhai-500" /> Set the price yourself</label>
              {tryPrice && <div className="mt-2"><Slider label="Price you set" value={price} min={1} max={9} step={0.1} onChange={setPrice} fmt={(n) => money(n)} /></div>}
            </div>
          )}
          {mode === "tax" && (
            <>
              <Slider label="Tax per cup" value={tax} min={0} max={3} step={0.1} onChange={setTax} fmt={(n) => money(n)} />
              <div>
                <div className="text-sm font-semibold">How price-sensitive are buyers?</div>
                <div className="mt-1 flex flex-wrap gap-2">
                  {([["high", "Very"], ["normal", "Normal"], ["low", "Hardly at all"]] as const).map(([k, l]) => (
                    <button key={k} onClick={() => setSens(k)} aria-pressed={sens === k} className={cx("rounded-lg px-3 py-1.5 text-sm font-medium", sens === k ? "bg-ink text-white" : "bg-white ring-1 ring-stone-200 hover:bg-stone-100")}>{l}</button>
                  ))}
                </div>
                <p className="mt-1 text-xs text-stone-500">Same starting point each time; only the slope of demand changes (flatter = more price-sensitive). Watch who pays.</p>
              </div>
            </>
          )}
          {mode === "control" && (
            <>
              <div className="flex flex-wrap gap-2">
                {(["ceiling", "floor"] as const).map((k) => (
                  <button key={k} onClick={() => { setControl(k); setLimit(k === "ceiling" ? 3.5 : 5.5); }} aria-pressed={control === k} className={cx("rounded-lg px-3 py-1.5 text-sm font-medium", control === k ? "bg-ink text-white" : "bg-white ring-1 ring-stone-200 hover:bg-stone-100")}>
                    Price {k} {k === "ceiling" ? "(a maximum)" : "(a minimum)"}
                  </button>
                ))}
              </div>
              <Slider label={`The ${control}`} value={limit} min={1.5} max={8} step={0.1} onChange={setLimit} fmt={(n) => money(n)} />
            </>
          )}
          {(dShift !== 0 || sShift !== 0) && (
            <button onClick={() => { setDShift(0); setSShift(0); }} className="text-sm font-semibold text-kowhai-700 underline">Put the curves back</button>
          )}
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">What you&apos;re seeing</div>
          <ul className="mt-2 space-y-2 text-[15px] leading-snug">{notes}</ul>
        </div>
      </div>
    </div>
  );
}
