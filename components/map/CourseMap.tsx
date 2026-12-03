"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CardBack } from "@/components/study/Card";
import { DeckProvider, useDeck, type StudyDeck } from "@/components/study/deck";
import { emptyStudy, isKnown, loadStudy, type StudyData } from "@/lib/study/srs";
import type { MapLesson, MapPart } from "@/lib/study/map";
import { cx } from "@/lib/ui";

/**
 * A course's mind map (docs/MIND-MAP.md), two modes:
 * - Explore: open a Part and a lesson, tap a term to see its flashcard. For finding things, not for studying.
 * - Recall: a lesson's terms (or a Part's lessons) are hidden. Name them, then check each one;
 *   the terms you missed open as flashcards. Retrieval practice on how the course fits together.
 */
export function CourseMap({ deck, parts }: { deck: StudyDeck; parts: MapPart[] }) {
  return <DeckProvider deck={deck}><MapTool parts={parts} /></DeckProvider>;
}

type Mode = "explore" | "recall";

function MapTool({ parts }: { parts: MapPart[] }) {
  const deck = useDeck();
  const [mode, setMode] = useState<Mode>("explore");
  const [data, setData] = useState<StudyData>(emptyStudy);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- saved progress is read after hydration
  useEffect(() => setData(loadStudy(localStorage.getItem(deck.storageKey))), [deck.storageKey]);
  const termTotal = parts.reduce((n, p) => n + p.lessons.reduce((m, l) => m + l.terms.length, 0), 0);

  return (
    <div className="max-w-3xl">
      <div role="group" aria-label="Mode" className="mb-3 inline-flex rounded-xl bg-stone-100 p-1">
        {([["explore", "Explore"], ["recall", "Recall"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setMode(k)} aria-pressed={mode === k}
            className={cx("rounded-lg px-4 py-2 text-sm font-semibold", mode === k ? "bg-white shadow-sm" : "text-stone-600 hover:text-ink")}>{l}</button>
        ))}
      </div>
      <p className="mb-5 text-[15px] leading-relaxed text-stone-600">
        {mode === "explore"
          ? <>The whole course on one page: {parts.length} Parts, {termTotal} terms, each under the lesson that teaches it. Tap a term to see its flashcard. This is for finding things and seeing the big picture: looking alone doesn&apos;t make things stick, so study with <Link href={`/${deck.course}/study?go=1`} className="font-semibold text-kowhai-700 underline">Continue</Link>.</>
          : <>Test yourself on how the course fits together. Pick a lesson and name the terms it teaches, or a Part and name its lessons, in your head or on paper. Then check each one. The terms you missed open as flashcards. <span className="text-stone-500">(Recall from memory works; just looking doesn&apos;t. See <Link href={`/${deck.course}/study/how`} className="underline">How to study</Link>.)</span></>}
      </p>
      {mode === "explore" && (
        <p className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-500">
          <span><Dot state="new" /> not studied yet</span><span><Dot state="learning" /> learning</span><span><Dot state="known" /> known</span>
        </p>
      )}
      <ul className="space-y-2">
        {parts.map((p) => <PartNode key={p.label} part={p} mode={mode} data={data} />)}
      </ul>
    </div>
  );
}

type State = "new" | "learning" | "known";
function Dot({ state }: { state: State }) {
  return <span aria-hidden className={cx("inline-block h-2.5 w-2.5 shrink-0 rounded-full align-middle", state === "known" ? "bg-emerald-500" : state === "learning" ? "bg-amber-400" : "bg-stone-300")} />;
}
const stateOf = (data: StudyData, key: string): State => {
  const c = data.cards[`f:${key}`];
  return !c ? "new" : isKnown(c) ? "known" : "learning";
};
const STATE_LABEL: Record<State, string> = { new: "not studied yet", learning: "learning", known: "known" };

function PartNode({ part, mode, data }: { part: MapPart; mode: Mode; data: StudyData }) {
  const [open, setOpen] = useState(false);
  const [recall, setRecall] = useState(false);
  const terms = part.lessons.reduce((n, l) => n + l.terms.length, 0);
  return (
    <li className="rounded-2xl border border-stone-200 bg-white">
      <div className="flex items-center gap-2 p-3 sm:p-4">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex min-w-0 flex-1 items-baseline gap-2 text-left">
          <span aria-hidden className="w-3 shrink-0 text-stone-400">{open ? "▾" : "▸"}</span>
          <span className="min-w-0 flex-1"><span className="font-bold">{part.label}</span> <span className="whitespace-nowrap text-sm text-stone-500">{part.lessons.length} lesson{part.lessons.length === 1 ? "" : "s"} · {terms} terms</span></span>
        </button>
        {mode === "recall" && part.lessons.length > 1 && !recall && <button onClick={() => { setRecall(true); setOpen(false); }} className="shrink-0 rounded-lg px-3 py-1.5 text-sm font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Recall its lessons</button>}
      </div>
      {recall && (
        <div className="border-t border-stone-100 p-3 sm:p-4">
          <Recall what={`the ${part.lessons.length} lessons in ${part.label}`} items={part.lessons.map((l) => ({ id: l.href || l.label, label: l.label === "Overview" ? `${part.label} overview` : l.label, href: l.href }))} onClose={() => setRecall(false)} />
        </div>
      )}
      {open && !recall && (
        <ul className="ml-4 border-l-2 border-stone-200 pb-3 pl-3 sm:ml-6 sm:pl-4">
          {part.lessons.map((l) => <LessonNode key={l.href + l.label} lesson={l} partLabel={part.label} mode={mode} data={data} />)}
        </ul>
      )}
    </li>
  );
}

function LessonNode({ lesson, partLabel, mode, data }: { lesson: MapLesson; partLabel: string; mode: Mode; data: StudyData }) {
  const { GLOSSARY_MAP } = useDeck();
  const [open, setOpen] = useState(false);
  const [recall, setRecall] = useState(false);
  const [card, setCard] = useState<string | null>(null);
  const label = lesson.label === "Overview" ? `${partLabel.replace(/^\d+ · /, "")} overview` : lesson.label;
  return (
    <li className="relative py-1 before:absolute before:-left-3 before:top-4 before:h-0.5 before:w-2.5 before:bg-stone-200 sm:before:-left-4 sm:before:w-3.5">
      <div className="flex items-center gap-2">
        <button onClick={() => { setOpen(!open); setRecall(false); }} aria-expanded={open} className="flex min-w-0 flex-1 items-baseline gap-2 py-1 text-left">
          <span aria-hidden className="w-3 shrink-0 text-stone-400">{open ? "▾" : "▸"}</span>
          <span className="min-w-0 flex-1 text-[15px]"><span className="font-semibold">{label}</span> <span className="whitespace-nowrap text-xs text-stone-500">{lesson.terms.length} term{lesson.terms.length === 1 ? "" : "s"}</span></span>
        </button>
        {mode === "recall" && !recall && <button onClick={() => { setRecall(true); setOpen(false); }} className="shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Recall</button>}
      </div>
      {recall && (
        <div className="my-2 rounded-xl bg-stone-50 p-3">
          <Recall what={`the ${lesson.terms.length} term${lesson.terms.length === 1 ? "" : "s"} taught in "${label}"`} items={lesson.terms.map((k) => ({ id: k, label: GLOSSARY_MAP[k]?.term ?? k }))} cards onClose={() => setRecall(false)} lessonHref={lesson.href} />
        </div>
      )}
      {open && !recall && (
        <ul className="ml-1.5 border-l-2 border-stone-100 pl-3">
          {lesson.href && <li className="py-1 text-sm"><Link href={lesson.href} className="font-semibold text-kowhai-700 underline">Open the lesson →</Link></li>}
          {lesson.terms.map((k) => {
            const e = GLOSSARY_MAP[k];
            if (!e) return null;
            const st = stateOf(data, k);
            return (
              <li key={k} className="py-0.5">
                <button onClick={() => setCard(card === k ? null : k)} aria-expanded={card === k} className="flex w-full items-center gap-2 rounded-lg px-1 py-1 text-left text-[15px] hover:bg-stone-50">
                  <Dot state={st} /><span className="sr-only">{STATE_LABEL[st]}: </span>{e.term}
                </button>
                {card === k && <div className="my-2 rounded-xl border border-stone-200 bg-white p-4 shadow-sm"><CardBack e={e} /></div>}
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}

/** name the hidden items, then check each one: Had it or Missed it */
function Recall({ what, items, cards, lessonHref, onClose }: { what: string; items: { id: string; label: string; href?: string }[]; cards?: boolean; lessonHref?: string; onClose: () => void }) {
  const { course } = useDeck();
  const [shown, setShown] = useState(false);
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  const done = items.every((x) => x.id in marks);
  const missed = items.filter((x) => marks[x.id] === false);
  if (!shown) {
    return (
      <div>
        <p className="text-[15px]">Name {what}. Take your time: in your head, out loud or on paper.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => setShown(true)} className="rounded-xl bg-ink px-4 py-2 font-bold text-white hover:bg-ink/85">Show them</button>
          <button onClick={onClose} className="rounded-xl px-4 py-2 text-sm font-semibold text-stone-600 ring-1 ring-stone-300 hover:bg-stone-100">Cancel</button>
        </div>
      </div>
    );
  }
  return (
    <div>
      <p className="text-sm text-stone-600">Did you name each one?</p>
      <ul className="mt-2 space-y-1.5">
        {items.map((x) => (
          <li key={x.id} className="flex flex-wrap items-center gap-2">
            <span className="min-w-0 flex-1 text-[15px]">{x.label}</span>
            {(["Had it", "Missed it"] as const).map((l, n) => {
              const v = n === 0;
              return <button key={l} onClick={() => setMarks((m) => ({ ...m, [x.id]: v }))} aria-pressed={marks[x.id] === v}
                className={cx("rounded-lg px-2.5 py-1 text-xs font-semibold ring-1", marks[x.id] === v ? (v ? "bg-emerald-100 text-emerald-800 ring-emerald-300" : "bg-rose-100 text-rose-800 ring-rose-300") : "ring-stone-300 hover:bg-stone-100")}>{l}</button>;
            })}
          </li>
        ))}
      </ul>
      {done && (
        <div role="status" className="mt-3 rounded-xl bg-white p-3 ring-1 ring-stone-200">
          <p className="font-semibold">You named {items.length - missed.length} of {items.length}.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {cards && missed.length > 0 && <Link href={`/${course}/study?cards=${missed.map((x) => `f:${x.id}`).join(",")}`} className="rounded-xl bg-kowhai-400 px-4 py-2 font-bold text-ink hover:bg-kowhai-300">Study the {missed.length} you missed</Link>}
            {!cards && missed.length > 0 && missed.filter((x) => x.href).map((x) => <Link key={x.id} href={x.href!} className="rounded-lg px-3 py-1.5 text-sm font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Open: {x.label}</Link>)}
            {lessonHref && <Link href={lessonHref} className="rounded-xl px-4 py-2 text-sm font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Open the lesson</Link>}
            <button onClick={onClose} className="rounded-xl px-4 py-2 text-sm font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Done</button>
          </div>
        </div>
      )}
    </div>
  );
}
