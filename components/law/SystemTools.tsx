"use client";

import { useState } from "react";
import { Slider } from "@/components/economics/graph";
import { Box, toggle } from "@/components/finance/kit";
import { DISPUTE_KINDS, LIMITS, deadline, forum, type ClaimKind, type DisputeKind } from "@/data/law/system";
import { cx } from "@/lib/ui";
import { SourceLine } from "./Badges";

const money = (n: number) => `$${n.toLocaleString("en-NZ")}`;
export const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-NZ", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });

/* ───────────── which forum? ───────────── */

const LADDER = [
  { name: "Disputes Tribunal", up: LIMITS.disputesTribunal },
  { name: "District Court", up: LIMITS.districtCourt },
  { name: "High Court", up: Infinity },
];

export function ForumTool() {
  const [kind, setKind] = useState<DisputeKind>("contract");
  const [amount, setAmount] = useState(4_800);
  const f = forum(kind, amount);
  const byAmount = kind === "contract" || kind === "property";
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="What the dispute is about">
        {DISPUTE_KINDS.map((d) => <button key={d.k} type="button" className={toggle(kind === d.k)} aria-pressed={kind === d.k} onClick={() => setKind(d.k)}>{d.label}</button>)}
      </div>
      <p className="text-sm text-stone-600">For example: {DISPUTE_KINDS.find((d) => d.k === kind)!.example}</p>
      <Slider label="Amount claimed" value={amount} min={1_000} max={600_000} step={1_000} onChange={setAmount} fmt={money} hint={byAmount ? "Contract and property claims go by size." : "For this kind of dispute, the amount doesn't change where it goes."} />
      {byAmount && (
        <ol className="grid gap-2 sm:grid-cols-3" aria-label="Courts by the size of claim">
          {LADDER.map((l, i) => {
            const from = i === 0 ? 0 : LADDER[i - 1].up;
            const on = f.forum === l.name;
            return (
              <li key={l.name} className={cx("rounded-xl p-3 text-sm ring-1", on ? "bg-kowhai-100 ring-kowhai-400" : "bg-white ring-stone-200 text-stone-500")}>
                <div className="font-bold text-stone-800">{l.name}</div>
                <div>{l.up === Infinity ? `Over ${money(from)}` : `${from ? `${money(from + 1)} to ` : "Up to "}${money(l.up)}`}</div>
              </li>
            );
          })}
        </ol>
      )}
      <div className="rounded-xl bg-white p-4 ring-1 ring-stone-200">
        <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">Starts in</div>
        <div className="text-xl font-black">{f.forum}</div>
        <p className="mt-1 text-[15px] text-stone-700">{f.why}{f.also ? ` ${f.also}` : ""}</p>
        <ul className="mt-2 space-y-1.5 text-sm">{f.sources.map((id) => <SourceLine key={id} id={id} showSays={false} />)}</ul>
      </div>
      <p className="text-xs text-stone-500">Limits as at 2 December 2026, read from the Acts. A general guide to where a claim starts, not legal advice: some claims have their own tribunals (tenancy, building, motor vehicle disputes).</p>
    </Box>
  );
}

/* ───────────── deadlines ───────────── */

const CLAIMS: { k: ClaimKind; label: string; eventLabel: string }[] = [
  { k: "money", label: "A money claim (debt, contract, negligence)", eventLabel: "Date of the act or omission (the breach, the faulty work)" },
  { k: "grievance", label: "A personal grievance", eventLabel: "Date of the action (the dismissal, the warning)" },
  { k: "harassment", label: "A sexual harassment grievance", eventLabel: "Date of the action" },
];

export function DeadlineTool() {
  const [kind, setKind] = useState<ClaimKind>("money");
  const [event, setEvent] = useState("2027-06-20");
  const [late, setLate] = useState(false);
  const [learned, setLearned] = useState("2033-08-01");
  const c = CLAIMS.find((x) => x.k === kind)!;
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(event) && (!late || /^\d{4}-\d{2}-\d{2}$/.test(learned));
  const d = valid ? deadline(kind, event, late ? learned : undefined) : null;
  return (
    <Box>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Kind of claim">
        {CLAIMS.map((x) => <button key={x.k} type="button" className={toggle(kind === x.k)} aria-pressed={kind === x.k} onClick={() => setKind(x.k)}>{x.label}</button>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold">{c.eventLabel}
          <input type="date" value={event} onChange={(e) => setEvent(e.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-normal" />
        </label>
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" checked={late} onChange={(e) => setLate(e.target.checked)} /> Only found out later
          </label>
          {late && (
            <label className="mt-2 block text-sm font-semibold">Date found out (or reasonably should have)
              <input type="date" value={learned} onChange={(e) => setLearned(e.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-normal" />
            </label>
          )}
        </div>
      </div>
      {d ? (
        <div className="rounded-xl bg-white p-4 ring-1 ring-stone-200">
          <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">{kind === "money" ? "Last day to file the claim" : "Last day to raise the grievance with the employer"}</div>
          <div className="text-xl font-black">{longDate(d.lastDay)}</div>
          <p className="mt-1 text-[15px] text-stone-700">{d.rule}</p>
          <ul className="mt-2 space-y-1.5 text-sm">{d.sources.map((id) => <SourceLine key={id} id={id} showSays={false} />)}</ul>
        </div>
      ) : <p className="text-sm text-rose-700">Enter a full date.</p>}
      <p className="text-xs text-stone-500">The last safe day: a money claim filed on the 6th anniversary can already be defended. Some claims (land, and Acts with their own deadlines) have different periods. A guide, not legal advice: if a deadline is close, get advice now.</p>
    </Box>
  );
}
