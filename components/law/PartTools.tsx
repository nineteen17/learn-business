"use client";

import { useState } from "react";
import { Slider } from "@/components/economics/graph";
import { Box } from "@/components/finance/kit";
import { ELEMENTS, contractCheck, type Answers } from "@/data/law/contracts";
import { DIVIDEND, LIABILITY, solvencyAfter, type LiabilityKey } from "@/data/law/directors";
import { cx } from "@/lib/ui";
import { SourceLine } from "./Badges";

const money = (n: number) => `${n < 0 ? "−" : ""}$${Math.abs(Math.round(n)).toLocaleString("en-NZ")}`;

/* ───────────── Part 3 · the solvency test ───────────── */

function Limb({ ok, title, detail }: { ok: boolean; title: string; detail: string }) {
  return (
    <div className={cx("rounded-xl p-3 text-sm ring-1", ok ? "bg-emerald-50 ring-emerald-200" : "bg-rose-50 ring-rose-200")}>
      <div className="font-bold">{ok ? "✓" : "✗"} {title}</div>
      <p className="mt-1 text-stone-700">{detail}</p>
    </div>
  );
}

export function SolvencyTool() {
  const [cash, setCash] = useState(DIVIDEND.cash);
  const s = solvencyAfter(cash);
  const passes = s.balanceSheet && s.liquidity;
  return (
    <Box>
      <p className="text-sm text-stone-600">Kōwhai&apos;s figures before the dividend, from the year 2 books: assets {money(DIVIDEND.assets)}, liabilities {money(DIVIDEND.liabilities)}, {money(DIVIDEND.bank)} in the bank, {money(DIVIDEND.current)} of debts due within a year.</p>
      <Slider label="Dividend the board proposes" value={cash} min={0} max={Math.ceil(DIVIDEND.bank / 5_000) * 5_000 + 20_000} step={1_000} onChange={setCash} fmt={money} />
      <div className="grid gap-2 sm:grid-cols-2">
        <Limb ok={s.liquidity} title="Liquidity: can it pay its debts as they fall due?"
          detail={`Bank after the dividend ${money(s.bankAfter)}, against ${money(s.current)} of debts due within a year.`} />
        <Limb ok={s.balanceSheet} title="Balance sheet: assets more than liabilities?"
          detail={`Assets after ${money(s.assets)}, liabilities ${money(s.liabilities)}: ${s.surplus >= 0 ? "a surplus" : "a shortfall"} of ${money(Math.abs(s.surplus))}.`} />
      </div>
      <div className="rounded-xl bg-white p-4 ring-1 ring-stone-200">
        <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">Can the board sign the certificate?</div>
        <div className="text-xl font-black">{passes ? "Yes, on these figures" : "No: the test fails"}</div>
        <p className="mt-1 text-[15px] text-stone-700">{passes
          ? "Both limbs pass straight after the dividend, so the directors who vote for it can certify, stating these figures and the cash forecast as their grounds."
          : "A director who signs anyway, without reasonable grounds, is personally liable for whatever of the dividend can't be recovered from the shareholders."}</p>
        <ul className="mt-2 space-y-1.5 text-sm">{(["coSolvencyTest", "coDistributions", "coRecover"] as const).map((id) => <SourceLine key={id} id={id} showSays={false} />)}</ul>
      </div>
      <p className="text-xs text-stone-500">Liquidity here is a simple check (cash covers the debts due within a year). Real directors look at a cash forecast: the test is whether the company can pay its debts as they fall due in the normal course of business, including debts coming later.</p>
    </Box>
  );
}

/* ───────────── Part 3 · what am I liable for? ───────────── */

export function LiabilityTool() {
  const [on, setOn] = useState<Set<LiabilityKey>>(new Set(["guarantee", "safety"]));
  const flip = (k: LiabilityKey) => setOn((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  const chosen = LIABILITY.filter((l) => on.has(l.k));
  return (
    <Box>
      <fieldset>
        <legend className="text-sm font-semibold">Tick what applies to you as a director</legend>
        <div className="mt-2 grid gap-2">
          {LIABILITY.map((l) => (
            <label key={l.k} className={cx("flex items-start gap-2 rounded-lg p-2 text-sm ring-1", on.has(l.k) ? "bg-kowhai-50 ring-kowhai-300" : "bg-white ring-stone-200")}>
              <input type="checkbox" className="mt-1" checked={on.has(l.k)} onChange={() => flip(l.k)} /> {l.ask}
            </label>
          ))}
        </div>
      </fieldset>
      {chosen.length ? (
        <ul className="space-y-2">
          {chosen.map((l) => (
            <li key={l.k} className="rounded-xl bg-white p-4 ring-1 ring-stone-200">
              <div className="font-bold">{l.ask}</div>
              <p className="mt-1 text-[15px] text-stone-700">{l.exposure}</p>
              <ul className="mt-2 space-y-1.5 text-sm">{l.sources.map((id) => <SourceLine key={id} id={id} showSays={false} />)}</ul>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl bg-white p-4 text-[15px] ring-1 ring-stone-200">
          Nothing ticked: as a shareholder you aren&apos;t liable for the company&apos;s debts, and as a director who keeps to the duties, the company&apos;s debts stay the company&apos;s.
          <ul className="mt-2 space-y-1.5 text-sm"><SourceLine id="coShareholderLiability" showSays={false} /></ul>
        </div>
      )}
      <p className="text-xs text-stone-500">A general guide to the main routes, not legal advice. If a claim or a demand under a guarantee arrives, get advice straight away.</p>
    </Box>
  );
}

/* ───────────── Part 4 · is it a contract? ───────────── */

export function ContractTool() {
  const [a, setA] = useState<Answers>(() => Object.fromEntries(ELEMENTS.map((e) => [e.k, true])) as Answers);
  const r = contractCheck(a);
  return (
    <Box>
      <fieldset>
        <legend className="text-sm font-semibold">Untick anything that&apos;s missing from the deal</legend>
        <div className="mt-2 grid gap-2">
          {ELEMENTS.map((e) => (
            <label key={e.k} className={cx("flex items-start gap-2 rounded-lg p-2 text-sm ring-1", a[e.k] ? "bg-white ring-stone-200" : "bg-rose-50 ring-rose-200")}>
              <input type="checkbox" className="mt-1" checked={a[e.k]} onChange={(ev) => setA({ ...a, [e.k]: ev.target.checked })} /> {e.ask}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="rounded-xl bg-white p-4 ring-1 ring-stone-200">
        <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">Is it a binding contract?</div>
        <div className="text-xl font-black">{r.binding ? "Yes: every element is there" : "Not yet, or not enforceable"}</div>
        {r.binding
          ? <p className="mt-1 text-[15px] text-stone-700">Offer, acceptance, consideration, intention, certainty and capacity, with any writing the law needs: the law will enforce it.</p>
          : (
            <ul className="mt-2 space-y-3">
              {r.missing.map((e) => (
                <li key={e.k}>
                  <p className="text-[15px] text-stone-700">{e.ifNot}</p>
                  <ul className="mt-1 space-y-1.5 text-sm">{e.sources.map((id) => <SourceLine key={id} id={id} showSays={false} />)}</ul>
                </li>
              ))}
            </ul>
          )}
      </div>
      <p className="text-xs text-stone-500">A teaching checklist, not legal advice: real disputes turn on the exact words and conduct.</p>
    </Box>
  );
}
