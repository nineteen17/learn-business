"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { TermEntry } from "@/lib/terms";
import { useDeck } from "./deck";
import { intervalLabel, type CardState, type Grade } from "@/lib/study/srs";
import { checkRecall, type RecallResult } from "@/lib/study/recall";
import { RichText } from "@/components/learn/RichText";
import { MemoryAid } from "@/components/learn/MemoryAid";
import { cx, pageKey } from "@/lib/ui";

type Level = TermEntry["level"];
export const LEVELS: Record<Level, string> = { essential: "Essential", working: "Working knowledge", reference: "Reference" };
export const cardKey = (id: string) => id.slice(2);

/**
 * Two grades (docs/STUDY-GUIDE.md, K1): did you remember it or not. Half remembered counts as Forgot.
 * Forgot sends the card back to the start; Got it moves it up one box.
 */
export const GRADES: { g: Grade; label: string; cls: string }[] = [
  { g: "again", label: "Forgot", cls: "bg-rose-100 text-rose-800 hover:bg-rose-200" },
  { g: "good", label: "Got it", cls: "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" },
];

/** On phones, bring the study area to the top of the screen, just under the header (K4). */
export function useToTop<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "start", behavior: "auto" });
  }, []);
  return ref;
}

/** One flashcard to recall and mark. Space shows the answer; 1 or 2 marks it. */
export function FlashCard({ id, prev, typed, onGrade }: { id: string; prev: CardState | undefined; typed: boolean; onGrade: (g: Grade) => void }) {
  const { AID_MAP, GLOSSARY_MAP, AID_GROUPS, TOPICS, maskTerm } = useDeck();
  const aid = id.startsWith("a:") ? AID_MAP[cardKey(id)] : undefined;
  const e = !aid ? GLOSSARY_MAP[cardKey(id)] : undefined;
  const reverse = id.startsWith("r:");
  // "Type it": meaning → term cards ask you to type the term, and check it before you mark yourself
  const typing = typed && reverse && !!e;
  const [shown, setShown] = useState(false);
  const [answer, setAnswer] = useState("");
  const [recall, setRecall] = useState<RecallResult | null>(null);
  const suggested: Grade | null = recall === "wrong" ? "again" : recall ? "good" : null;
  const reveal = (text = answer) => {
    if (typing) setRecall(text.trim() ? checkRecall(e!.term, text) : "wrong");
    setShown(true);
  };
  const front = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  // focus follows the card: its question when it appears, the answer once shown
  useEffect(() => {
    if (!shown && typing) document.getElementById("typed-term")?.focus({ preventScroll: true });
    else (shown ? back : front).current?.focus({ preventScroll: true });
  }, [shown, typing]);

  const grade = useCallback((g: Grade) => { if (shown) onGrade(g); }, [shown, onGrade]);
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if ((ev.key === " " || ev.key === "Enter") && !shown && !typing && pageKey(ev, true)) { ev.preventDefault(); setShown(true); }
      const n = Number(ev.key);
      if (shown && n >= 1 && n <= GRADES.length && pageKey(ev)) grade(GRADES[n - 1].g);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shown, grade, typing]);

  if (!e && !aid) return null;
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="flex flex-wrap justify-end gap-2 text-xs font-semibold">
        <span className="rounded-full bg-stone-100 px-2 py-0.5 text-stone-500">{aid ? AID_GROUPS[aid.group].title : TOPICS[e!.category].title}</span>
        <span className={cx("rounded-full px-2 py-0.5", aid ? "bg-teal-100 text-teal-700" : "bg-kowhai-100 text-kowhai-700")}>{aid ? "Memory aid" : LEVELS[e!.level]}</span>
        {!prev && <span className="rounded-full bg-sky-100 px-2 py-0.5 text-sky-800">New</span>}
      </div>
      <div ref={front} tabIndex={-1}>
        {aid ? (
          <>
            <div className="mt-4 text-sm font-semibold uppercase tracking-wider text-stone-500">What does this help you remember, and how?</div>
            <div className="mt-2 text-3xl font-bold tracking-tight">{aid.hook}</div>
          </>
        ) : (
          <>
            <div className="mt-4 text-sm font-semibold uppercase tracking-wider text-stone-500">{reverse ? "Which term is this?" : "What does this mean?"}</div>
            {reverse
              ? <div className="mt-2 text-xl leading-snug"><RichText text={maskTerm(e!, e!.short)} inlineOnly /></div>
              : <div className="mt-2 text-3xl font-bold tracking-tight">{e!.term}</div>}
          </>
        )}
      </div>

      {!shown && typing ? (
        <form className="mt-6 flex flex-wrap gap-2" onSubmit={(ev) => { ev.preventDefault(); reveal(); }}>
          <input id="typed-term" value={answer} onChange={(ev) => setAnswer(ev.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false}
            placeholder="Type the term" aria-label="Type the term"
            className="min-w-0 flex-1 basis-56 rounded-xl bg-white px-4 py-3 text-lg outline-none ring-2 ring-stone-300 focus:ring-kowhai-500" />
          <button type="submit" className="rounded-xl bg-ink px-5 py-3 font-bold text-white hover:bg-ink/85">Check <span className="font-normal text-stone-400">(Enter)</span></button>
          <button type="button" onClick={() => reveal("")} className="rounded-xl px-4 py-3 font-semibold text-stone-600 ring-1 ring-stone-300 hover:bg-stone-100">I don&apos;t know</button>
        </form>
      ) : !shown ? (
        <button onClick={() => setShown(true)} className="mt-8 w-full rounded-xl bg-ink px-5 py-3 font-bold text-white hover:bg-ink/85">Show answer <span className="font-normal text-stone-400">(Space)</span></button>
      ) : (
        <div ref={back} tabIndex={-1} className="mt-6 border-t border-stone-200 pt-5">
          {recall && (
            <div role="status" className={cx("mb-4 rounded-lg px-4 py-2.5 text-[15px] font-semibold", recall === "wrong" ? "bg-rose-50 text-rose-800" : "bg-emerald-50 text-emerald-800")}>
              {recall === "right" ? "✓ Right" : recall === "close" ? <>✓ Close enough: you typed <span className="font-mono">{answer.trim()}</span>. Check the spelling below.</> : answer.trim() ? <>✗ You typed <span className="font-mono">{answer.trim()}</span>.</> : "The answer:"}
            </div>
          )}
          {aid ? <MemoryAid k={aid.key} className="my-0" /> : <CardBack e={e!} reverse={reverse} />}
          <div className="mt-6 text-sm font-semibold text-stone-600">Did you remember it?<span className="font-normal text-stone-500"> Half remembered counts as Forgot.</span></div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {GRADES.map(({ g, label, cls }, n) => (
              <button key={g} onClick={() => grade(g)} className={cx("rounded-xl px-3 py-3 text-center font-bold", cls, suggested === g && "ring-2 ring-ink")}>
                <span className="block">{n + 1} · {label}</span>
                <span className="block text-xs font-medium opacity-80">back {intervalLabel(prev, g) === "again now" ? "in this round" : `in ${intervalLabel(prev, g)}`}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function CardBack({ e, reverse }: { e: TermEntry; reverse?: boolean }) {
  const { exampleLabel, aidsForTerm } = useDeck();
  return (
    <>
      {reverse && <div className="text-3xl font-bold tracking-tight">{e.term}</div>}
      <div className={cx("rounded-lg bg-kowhai-50 px-4 py-3 text-lg leading-snug", reverse && "mt-3")}><RichText text={e.short} inlineOnly /></div>
      {e.example && <div className="mt-3 text-[15px] text-stone-700"><span className="font-semibold text-stone-500">{exampleLabel}</span><RichText text={e.example} inlineOnly /></div>}
      {e.mistake && <div className="mt-2 text-[15px] text-stone-700"><span className="font-semibold text-rose-700">Common mistake: </span><RichText text={e.mistake} inlineOnly /></div>}
      {aidsForTerm(e.key).slice(0, 1).map((a) => <MemoryAid key={a.key} k={a.key} compact link={false} />)}
      <details className="mt-3 text-[15px]">
        <summary className="cursor-pointer text-sm font-semibold text-stone-600 hover:underline">Full explanation</summary>
        <div className="prose-learn mt-2"><RichText text={e.body} /></div>
        {e.href && <Link href={e.href} className="mt-2 inline-block text-sm font-semibold text-kowhai-700 underline">Learn it in full →</Link>}
      </details>
    </>
  );
}
