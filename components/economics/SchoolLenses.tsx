"use client";

import Link from "next/link";
import { useState } from "react";
import { ALL_TOPICS, PARTS, topicHref } from "@/data/economics/course";
import { LENS_EVENTS, LENS_SCHOOLS, type SchoolKey } from "@/data/economics/lenses";
import { cx } from "@/lib/ui";

const toggle = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-semibold ring-1", on ? "bg-stone-800 text-white ring-stone-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100");

const SCHOOLS = PARTS.find((p) => p.n === 8)!;
const school = (k: SchoolKey) => {
  const t = SCHOOLS.topics.find((x) => x.slug === k)!;
  return { name: t.title.split(":")[0], icon: t.icon, href: topicHref(SCHOOLS, t) };
};

/** a fixed shuffle for guess mode, so the order doesn't give the answers away */
const GUESS_ORDER = [4, 7, 1, 5, 0, 8, 3, 6, 2].map((i) => LENS_SCHOOLS[i]);

/** one event, each school's explanation and remedy side by side, with a "guess the school" mode */
export function SchoolLenses() {
  const [ev, setEv] = useState(0);
  const [guess, setGuess] = useState(false);
  const [picks, setPicks] = useState<Record<string, SchoolKey | "">>({});
  const e = LENS_EVENTS[ev];
  const [p, t] = e.at.split("/");
  const evidence = ALL_TOPICS.find((x) => x.part.slug === p && x.topic.slug === t)!;
  const order = guess ? GUESS_ORDER : LENS_SCHOOLS;
  const right = order.filter((k) => picks[e.key + k] === k).length;
  const tried = order.filter((k) => picks[e.key + k]).length;

  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Event">
        {LENS_EVENTS.map((x, i) => (
          <button key={x.key} type="button" className={toggle(i === ev)} aria-pressed={i === ev} onClick={() => setEv(i)}>{x.icon} {x.title}</button>
        ))}
      </div>

      <p className="max-w-3xl text-[16px] leading-relaxed"><span className="font-semibold">What happened. </span>{e.what}</p>

      <div className="max-w-3xl rounded-xl border-l-4 border-emerald-300 bg-emerald-50 px-4 py-3 text-[15px] leading-relaxed">
        <span className="font-semibold">Where most of them agree. </span>{e.agreed}{" "}
        <Link href={topicHref(evidence.part, evidence.topic)} className="font-semibold text-kowhai-700 underline">The evidence: Part {evidence.part.n}, {evidence.topic.title} →</Link>
      </div>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Mode">
        <button type="button" className={toggle(!guess)} aria-pressed={!guess} onClick={() => setGuess(false)}>Show the schools</button>
        <button type="button" className={toggle(guess)} aria-pressed={guess} onClick={() => setGuess(true)}>Hide the names: guess the school</button>
        {guess && <span className="text-sm text-stone-600" aria-live="polite">{right} of {order.length} right{tried > right ? `, ${tried - right} wrong` : ""}</span>}
      </div>

      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {order.map((k, i) => {
          const s = school(k);
          const v = e.views[k];
          const pick = picks[e.key + k] ?? "";
          const id = `lens-${e.key}-${k}`;
          return (
            <li key={k} className="rounded-xl border border-stone-200 bg-white p-4 text-[15px] leading-relaxed">
              {guess ? (
                <div className="mb-2">
                  <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-stone-500">View {i + 1}: which school?</label>
                  <select id={id} value={pick} onChange={(x) => setPicks({ ...picks, [e.key + k]: x.target.value as SchoolKey })}
                    className="mt-1 block w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-sm">
                    <option value="">Choose…</option>
                    {LENS_SCHOOLS.map((o) => <option key={o} value={o}>{school(o).name}</option>)}
                  </select>
                  {pick && (
                    <p className={cx("mt-1 text-sm font-semibold", pick === k ? "text-emerald-700" : "text-rose-700")}>
                      {pick === k ? "✓ Right: " : "✗ No, it's "}<Link href={s.href} className="underline">{s.icon} {s.name}</Link>
                    </p>
                  )}
                </div>
              ) : (
                <Link href={s.href} className="mb-2 block font-bold text-kowhai-700 underline">{s.icon} {s.name}</Link>
              )}
              <p><span className="font-semibold">Why it happened: </span>{v.cause}</p>
              <p className="mt-2"><span className="font-semibold">What to do: </span>{v.fix}</p>
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-stone-600">Each card is the school&apos;s own case, put as its supporters would, not an agreed fact. The green box above is what&apos;s agreed; each school&apos;s page says what held up and what didn&apos;t.</p>
    </div>
  );
}
