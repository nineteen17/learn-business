"use client";

import Link from "next/link";
import { useState } from "react";
import { Term } from "@/components/learn/Term";
import { RichText } from "@/components/learn/RichText";
import { cx } from "@/lib/ui";

const LEVEL = { essential: "Essential", working: "Working knowledge", reference: "Reference" };

interface Entry { key: string; term: string; short: string; category: string; level: keyof typeof LEVEL; href?: string }

/**
 * A course glossary (Economics, Management, Finance, Law): a search box, then a tab per topic so you can jump
 * straight to one topic's terms instead of scrolling. On phones the tabs are one row that scrolls sideways.
 */
export function TopicGlossary({ glossary, topics, placeholder }: { glossary: readonly Entry[]; topics: Record<string, { icon: string; title: string }>; placeholder: string }) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("all");
  const s = q.trim().toLowerCase();
  // searching looks across every topic; the tabs narrow the list when you're not searching
  const found = glossary.filter((e) => !s || e.term.toLowerCase().includes(s) || e.short.toLowerCase().includes(s));
  const shown = s || topic === "all" ? found : found.filter((e) => e.category === topic);
  const count = (k: string) => glossary.filter((e) => e.category === k).length;
  const tab = (on: boolean) => cx("shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold ring-1 transition", on ? "bg-ink text-white ring-ink" : "bg-white text-stone-700 ring-stone-200 hover:bg-stone-100");
  return (
    <div>
      <label className="block max-w-md">
        <span className="text-sm font-semibold">Find a term</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2" />
      </label>
      <div role="tablist" aria-label="Topics" className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        <button type="button" role="tab" aria-selected={!s && topic === "all"} onClick={() => { setTopic("all"); setQ(""); }} className={tab(!s && topic === "all")}>All</button>
        {Object.entries(topics).map(([k, t]) => (
          <button key={k} type="button" role="tab" aria-selected={!s && topic === k} onClick={() => { setTopic(k); setQ(""); }} className={tab(!s && topic === k)}>
            {t.icon} {t.title} <span className={cx("font-normal", !s && topic === k ? "text-stone-300" : "text-stone-400")}>{count(k)}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm text-stone-500">
        {s ? `${shown.length} terms match, across every topic.` : `${shown.length} of ${glossary.length} terms.`} Tap a term for the full explanation, an example and the common mistake.
      </p>
      <div className="mt-6 space-y-8">
        {Object.keys(topics).map((c) => {
          const xs = shown.filter((e) => e.category === c).sort((a, b) => a.term.localeCompare(b.term));
          if (!xs.length) return null;
          return (
            <section key={c}>
              <h2 className="text-lg font-bold">{topics[c].icon} {topics[c].title}</h2>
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
        {!shown.length && <p className="rounded-xl bg-white p-4 text-stone-600 ring-1 ring-stone-200">No terms match &ldquo;{q}&rdquo;.</p>}
      </div>
    </div>
  );
}
