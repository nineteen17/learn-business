"use client";

import { useState, type ReactNode } from "react";
import { Slider } from "@/components/economics/graph";
import { Box, toggle } from "@/components/finance/kit";
import { ELEMENTS, contractCheck, type Answers } from "@/data/law/contracts";
import { DIVIDEND, LIABILITY, solvencyAfter, type LiabilityKey } from "@/data/law/directors";
import { FAULTS, PROBLEMS, canCancel, cgaClaim, type CancelFacts, type ClaimFacts } from "@/data/law/remedies";
import { HARMS, NEGLIGENCE, REGISTRATIONS, negligenceClaim, whoGetsTheGoods, type NegligenceFacts, type Registration } from "@/data/law/civil";
import { BREACH_QUESTIONS, RECIPIENTS, POPUP, liquidation, mustNotify, type BreachFacts } from "@/data/law/money";
import { EVENTS, GATEWAY, STEPS, dismissalCheck, notifySteps, workerStatus, type DismissalFacts, type Gateway } from "@/data/law/work";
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

/* ───────────── Part 5 · can we cancel? ───────────── */

function Tick({ on, set, children }: { on: boolean; set: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className={cx("flex items-start gap-2 rounded-lg p-2 text-sm ring-1", on ? "bg-kowhai-50 ring-kowhai-300" : "bg-white ring-stone-200")}>
      <input type="checkbox" className="mt-1" checked={on} onChange={(e) => set(e.target.checked)} /> {children}
    </label>
  );
}

function Answer({ label, head, text, sources }: { label: string; head: string; text: string; sources: readonly Parameters<typeof SourceLine>[0]["id"][] }) {
  return (
    <div className="rounded-xl bg-white p-4 ring-1 ring-stone-200">
      <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">{label}</div>
      <div className="text-xl font-black">{head}</div>
      <p className="mt-1 text-[15px] text-stone-700">{text}</p>
      <ul className="mt-2 space-y-1.5 text-sm">{sources.map((id) => <SourceLine key={id} id={id} showSays={false} />)}</ul>
    </div>
  );
}

export function CancelTool() {
  const [f, setF] = useState<CancelFacts>({ problem: "breach", essential: false, substantial: true, affirmed: false });
  const r = canCancel(f);
  const p = PROBLEMS.find((x) => x.k === f.problem)!;
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="What went wrong">
        {PROBLEMS.map((x) => <button key={x.k} type="button" className={toggle(f.problem === x.k)} aria-pressed={f.problem === x.k} onClick={() => setF({ ...f, problem: x.k })}>{x.label}</button>)}
      </div>
      <p className="text-sm text-stone-600">For example: {p.example}</p>
      {f.problem !== "repudiation" && (
        <div className="grid gap-2">
          <Tick on={f.essential} set={(v) => setF({ ...f, essential: v })}>We agreed (in words or by the circumstances) that this was essential to us</Tick>
          <Tick on={f.substantial} set={(v) => setF({ ...f, substantial: v })}>Its effect is substantial: it substantially reduces what we get, increases what we must do, or makes the deal substantially different</Tick>
        </div>
      )}
      <Tick on={f.affirmed} set={(v) => setF({ ...f, affirmed: v })}>We carried on with the contract after finding out</Tick>
      <Answer label="Can we cancel?" head={r.cancel ? "Yes" : "No: the contract continues"} text={r.why} sources={r.sources} />
      <p className="text-xs text-stone-500">The Contract and Commercial Law Act 2017&apos;s test, simplified; the contract may set its own rules (s 34). Cancelling when you&apos;re not entitled to is itself a repudiation: get advice first.</p>
    </Box>
  );
}

/* ───────────── Part 6 · what can the customer claim? ───────────── */

export function CgaTool() {
  const [f, setF] = useState<ClaimFacts>({ consumer: true, contractedOut: false, fault: "minor" });
  const r = cgaClaim(f);
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Who bought it">
        <button type="button" className={toggle(f.consumer && !f.contractedOut)} aria-pressed={f.consumer && !f.contractedOut} onClick={() => setF({ ...f, consumer: true, contractedOut: false })}>A customer, for personal use</button>
        <button type="button" className={toggle(f.consumer && f.contractedOut)} aria-pressed={f.consumer && f.contractedOut} onClick={() => setF({ ...f, consumer: true, contractedOut: true })}>A business that agreed in writing to exclude the Act</button>
        <button type="button" className={toggle(!f.consumer)} aria-pressed={!f.consumer} onClick={() => setF({ ...f, consumer: false, contractedOut: false })}>Goods not for personal use, or for resale</button>
      </div>
      <fieldset>
        <legend className="text-sm font-semibold">What went wrong?</legend>
        <div className="mt-2 grid gap-2">
          {FAULTS.map((x) => (
            <label key={x.k} className={cx("flex items-start gap-2 rounded-lg p-2 text-sm ring-1", f.fault === x.k ? "bg-kowhai-50 ring-kowhai-300" : "bg-white ring-stone-200")}>
              <input type="radio" name="cga-fault" className="mt-1" checked={f.fault === x.k} onChange={() => setF({ ...f, fault: x.k })} /> {x.label}
            </label>
          ))}
        </div>
      </fieldset>
      <Answer label="What can they claim?" head={f.consumer && !f.contractedOut && (f.fault === "minor" || f.fault === "substantial") ? "A remedy under the Act" : "Not under the Act"} text={r.remedy} sources={r.sources} />
      <p className="text-xs text-stone-500">A guide to the Consumer Guarantees Act&apos;s main remedies for goods, not legal advice. Services have similar remedies (s 32).</p>
    </Box>
  );
}

/* ───────────── Part 7 · employee or contractor? ───────────── */

export function WorkerTool() {
  const [g, setG] = useState<Gateway>({ written: true, otherWork: true, noSetTimes: false, canDecline: true, advice: true });
  const r = workerStatus(g);
  return (
    <Box>
      <p className="text-sm font-semibold">The gateway test: tick each one that&apos;s true.</p>
      <div className="grid gap-2">
        {GATEWAY.map((c) => <Tick key={c.k} on={g[c.k]} set={(v) => setG({ ...g, [c.k]: v })}>{c.ask}</Tick>)}
      </div>
      <Answer label="Employee or contractor?" head={r.contractor ? "A specified contractor" : "Not settled by the gateway: the real nature decides"} text={r.why} sources={r.sources} />
      <p className="text-xs text-stone-500">The Employment Relations Act 2000, s 6, simplified. The gateway test applies from 21 February 2026 and isn&apos;t retrospective.</p>
    </Box>
  );
}

/* ───────────── Part 7 · was the dismissal fair? ───────────── */

export function DismissalTool() {
  const [f, setF] = useState<DismissalFacts>({ steps: { investigated: true, raised: true, respond: false, considered: false }, trial: false, highEarner: false });
  const r = dismissalCheck(f);
  const head = { barred: "No unjustified dismissal claim", low: "Low risk, if the reason was good", high: "High risk of an unjustified dismissal" }[r.risk];
  return (
    <Box>
      <p className="text-sm font-semibold">Before dismissing, the employer:</p>
      <div className="grid gap-2">
        {STEPS.map((s) => <Tick key={s.k} on={f.steps[s.k]} set={(v) => setF({ ...f, steps: { ...f.steps, [s.k]: v } })}>{s.label}</Tick>)}
      </div>
      <p className="text-sm font-semibold">And:</p>
      <div className="grid gap-2">
        <Tick on={f.trial} set={(v) => setF({ ...f, trial: v })}>A valid 90-day trial period, and notice was given before it ended</Tick>
        <Tick on={f.highEarner} set={(v) => setF({ ...f, highEarner: v })}>The employee earns $200,000 a year or more</Tick>
      </div>
      <Answer label="Was the dismissal fair?" head={head} text={r.why} sources={r.sources} />
      <p className="text-xs text-stone-500">The Employment Relations Act 2000&apos;s test (s 103A), simplified, not legal advice. The reason for dismissing must also be one a fair and reasonable employer could act on.</p>
    </Box>
  );
}

/* ───────────── Part 8 · is it notifiable? ───────────── */

export function NotifiableTool() {
  const [k, setK] = useState(EVENTS[0].k);
  const [shown, setShown] = useState(false);
  const e = EVENTS.find((x) => x.k === k)!;
  return (
    <Box>
      <fieldset>
        <legend className="text-sm font-semibold">What happened at Kōwhai? Pick one, decide, then check.</legend>
        <div className="mt-2 grid gap-2">
          {EVENTS.map((x) => (
            <label key={x.k} className={cx("flex items-start gap-2 rounded-lg p-2 text-sm ring-1", k === x.k ? "bg-kowhai-50 ring-kowhai-300" : "bg-white ring-stone-200")}>
              <input type="radio" name="notifiable-event" className="mt-1" checked={k === x.k} onChange={() => { setK(x.k); setShown(false); }} /> {x.label}
            </label>
          ))}
        </div>
      </fieldset>
      {shown ? (
        <>
          <Answer label="Must WorkSafe be told?" head={e.notifiable ? "Yes: a notifiable event" : "No"} text={e.why} sources={e.sources} />
          {e.notifiable && (
            <div className="rounded-xl bg-white p-4 text-sm ring-1 ring-stone-200">
              <div className="font-semibold">What Kōwhai must do</div>
              <ul className="mt-2 space-y-1.5">{notifySteps.map((id) => <SourceLine key={id} id={id} />)}</ul>
            </div>
          )}
        </>
      ) : (
        <button type="button" className={toggle(false)} onClick={() => setShown(true)}>Check the answer</button>
      )}
      <p className="text-xs text-stone-500">The Health and Safety at Work Act 2015, ss 23–25, simplified. If in doubt, contact WorkSafe.</p>
    </Box>
  );
}

/* ───────────── Part 9 · can they claim in negligence? ───────────── */

export function NegligenceTool() {
  const [f, setF] = useState<NegligenceFacts>({ harm: "property", elements: { duty: true, breach: true, caused: false } });
  const r = negligenceClaim(f);
  const h = HARMS.find((x) => x.k === f.harm)!;
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="What harm was done">
        {HARMS.map((x) => <button key={x.k} type="button" className={toggle(f.harm === x.k)} aria-pressed={f.harm === x.k} onClick={() => setF({ ...f, harm: x.k })}>{x.label}</button>)}
      </div>
      <p className="text-sm text-stone-600">For example: {h.example}</p>
      {f.harm !== "injury" && (
        <div className="grid gap-2">
          {NEGLIGENCE.map((e) => <Tick key={e.k} on={f.elements[e.k]} set={(v) => setF({ ...f, elements: { ...f.elements, [e.k]: v } })}>{e.label}</Tick>)}
        </div>
      )}
      <Answer label="Can they claim in negligence?" head={r.claim ? "Yes" : "No"} text={r.why} sources={r.sources} />
      <p className="text-xs text-stone-500">The tort of negligence, simplified, not legal advice. Defences such as the claimant&apos;s own carelessness can reduce what&apos;s paid.</p>
    </Box>
  );
}

/* ───────────── Part 10 · who gets the goods? ───────────── */

export function PriorityTool() {
  const [r, setR] = useState<Registration>("none");
  const a = whoGetsTheGoods(r);
  return (
    <Box>
      <p className="text-sm text-stone-700">Kōwhai has failed. In the storeroom are $4,000 of coffee beans from Southern Roasters, not yet paid for; its terms say it owns them until paid (retention of title). Harbour Bank registered a general security agreement over all Kōwhai&apos;s property in April 2026. Southern Roasters:</p>
      <fieldset>
        <legend className="sr-only">What Southern Roasters registered</legend>
        <div className="grid gap-2">
          {REGISTRATIONS.map((x) => (
            <label key={x.k} className={cx("flex items-start gap-2 rounded-lg p-2 text-sm ring-1", r === x.k ? "bg-kowhai-50 ring-kowhai-300" : "bg-white ring-stone-200")}>
              <input type="radio" name="ppsr-registration" className="mt-1" checked={r === x.k} onChange={() => setR(x.k)} /> {x.label}
            </label>
          ))}
        </div>
      </fieldset>
      <Answer label="Who gets the beans?" head={a.winner === "supplier" ? "Southern Roasters" : "Harbour Bank"} text={a.why} sources={a.sources} />
      <p className="text-xs text-stone-500">The Personal Property Securities Act 1999&apos;s priority rules, simplified, for goods still in Kōwhai&apos;s hands. Customers who bought coffee in the ordinary course take it free of both (s 53).</p>
    </Box>
  );
}

/* ───────────── Part 11 · must we notify a privacy breach? ───────────── */

export function BreachTool() {
  const [f, setF] = useState<BreachFacts>({ personal: true, sensitive: false, encrypted: false, recipient: "unknown", contained: false });
  const a = mustNotify(f);
  return (
    <Box>
      <p className="text-sm text-stone-700">Kōwhai&apos;s laptop, with its customer and staff records, is left on a bus; or an email goes to the wrong person. Tick what&apos;s true:</p>
      <div className="grid gap-2">
        {BREACH_QUESTIONS.filter((q) => q.k === "personal" || f.personal).map((q) => <Tick key={q.k} on={f[q.k]} set={(v) => setF({ ...f, [q.k]: v })}>{q.label}</Tick>)}
      </div>
      {f.personal && (
        <fieldset>
          <legend className="mb-1 text-sm font-semibold">Who has it now?</legend>
          <div className="grid gap-2">
            {RECIPIENTS.map((x) => (
              <label key={x.k} className={cx("flex items-start gap-2 rounded-lg p-2 text-sm ring-1", f.recipient === x.k ? "bg-kowhai-50 ring-kowhai-300" : "bg-white ring-stone-200")}>
                <input type="radio" name="breach-recipient" className="mt-1" checked={f.recipient === x.k} onChange={() => setF({ ...f, recipient: x.k })} /> {x.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <Answer label="Must Kōwhai notify?" head={a.head} text={a.why} sources={a.sources} />
      <p className="text-xs text-stone-500">The Privacy Act 2020&apos;s test, simplified, not legal advice. The Privacy Commissioner&apos;s online NotifyUs tool walks through the same factors.</p>
    </Box>
  );
}

/* ───────────── Part 12 · where does a creditor rank? ───────────── */

export function RankTool() {
  const [equipment, setEquipment] = useState(40_000);
  const [stock, setStock] = useState(45_000);
  const r = liquidation(equipment, stock);
  return (
    <Box>
      <p className="text-sm text-stone-700">Pop-Up Events Ltd owes Kōwhai {money(POPUP.kowhai)} for October&apos;s catering job, and goes into liquidation. Its bank holds a general security over everything. What does the liquidator raise?</p>
      <Slider label="From selling its equipment" value={equipment} min={0} max={120_000} step={5_000} onChange={setEquipment} fmt={money} />
      <Slider label="From its stock and debtors" value={stock} min={0} max={120_000} step={5_000} onChange={setStock} fmt={money} />
      <ol className="space-y-1.5 text-sm">
        {r.rows.map((x, i) => (
          <li key={x.k} className={cx("rounded-lg p-2 ring-1", x.paid >= x.claim ? "bg-emerald-50 ring-emerald-200" : x.paid > 0 ? "bg-amber-50 ring-amber-200" : "bg-rose-50 ring-rose-200")}>
            <div className="flex justify-between gap-3"><span><b>{i + 1}.</b> {x.label}</span><span className="num shrink-0">{money(x.paid)} of {money(x.claim)}</span></div>
          </li>
        ))}
      </ol>
      <Answer label="What Kōwhai gets back" head={`${money(r.kowhai)} of ${money(POPUP.kowhai)}`} text={`Unsecured creditors get ${Math.round(r.centsInDollar * 100)} cents in the dollar.${r.surplus ? ` Everyone is paid in full, and ${money(r.surplus)} goes back to the shareholders.` : ""} The order: the bank from its security over equipment; then the liquidator, the employees and Inland Revenue, who come ahead of the bank for stock and debtors; then the bank; then everyone else.`} sources={["coPreferential", "coSchedule7", "ppsaPriority"]} />
      <p className="text-xs text-stone-500">Pop-Up&apos;s figures, apart from Kōwhai&apos;s invoice, are assumed. The Companies Act 1993&apos;s order, simplified: interest and some smaller preferential claims are left out.</p>
    </Box>
  );
}
