"use client";

import Link from "next/link";
import { useState } from "react";
import { MGMT_GLOSSARY } from "@/data/management/glossary";
import { MGMT_TOPICS } from "./ManagementStudy";
import { Term } from "@/components/learn/Term";
import { RichText } from "@/components/learn/RichText";

const LEVEL = { essential: "Essential", working: "Working knowledge", reference: "Reference" };

/** the management glossary, by topic, with a filter */
export function MgmtGlossaryList() {
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase();
  const shown = MGMT_GLOSSARY.filter((e) => !s || e.term.toLowerCase().includes(s) || e.short.toLowerCase().includes(s));
  return (
    <div>
      <label className="block max-w-md">
        <span className="text-sm font-semibold">Find a term</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. contribution" className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2" />
      </label>
      <p className="mt-2 text-sm text-stone-500">{shown.length} of {MGMT_GLOSSARY.length} terms. Tap a term for the full explanation, an example and the common mistake.</p>
      <div className="mt-6 space-y-8">
        {(Object.keys(MGMT_TOPICS) as (keyof typeof MGMT_TOPICS)[]).map((c) => {
          const xs = shown.filter((e) => e.category === c).sort((a, b) => a.term.localeCompare(b.term));
          if (!xs.length) return null;
          return (
            <section key={c}>
              <h2 className="text-lg font-bold">{MGMT_TOPICS[c].icon} {MGMT_TOPICS[c].title}</h2>
              <dl className="mt-2 divide-y divide-stone-100 rounded-2xl border border-stone-200 bg-white">
                {xs.map((e) => (
                  <div key={e.key} className="grid gap-1 px-4 py-3 sm:grid-cols-[14rem_minmax(0,1fr)]">
                    <dt className="font-semibold"><Term k={e.key}>{e.term}</Term><span className="block text-xs font-normal text-stone-500">{LEVEL[e.level]}</span></dt>
                    <dd className="text-[15px] text-stone-700"><RichText text={e.short} inlineOnly />{e.href && <Link href={e.href} className="ml-2 text-sm font-semibold text-kowhai-700 underline">Learn it</Link>}</dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        })}
      </div>
    </div>
  );
}
