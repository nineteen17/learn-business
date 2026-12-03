"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CardBack } from "@/components/study/Card";
import { DeckProvider, useDeck, type StudyDeck } from "@/components/study/deck";
import { RichText } from "@/components/learn/RichText";
import { emptyStudy, gradeCard, isKnown, loadStudy, markStudied, todayLocal, type Grade, type StudyData } from "@/lib/study/srs";
import type { MapPart } from "@/lib/study/map";
import { cx } from "@/lib/ui";

/**
 * A course's mind map (docs/MIND-MAP.md), one Part at a time: the Part branches into its lessons,
 * and the chosen lesson into its terms. Two modes:
 * - Explore: tap a term for a small dialog with its one-line meaning. For seeing the shape and looking things up.
 * - Recall: a lesson's terms show as "?". Name them, then for each one say what it means, reveal the meaning
 *   and mark Forgot / Got it. That's a real flashcard review (term → meaning), so it counts in the scheduler.
 */
export function CourseMap({ deck, parts }: { deck: StudyDeck; parts: MapPart[] }) {
  return <DeckProvider deck={deck}><MapTool parts={parts} /></DeckProvider>;
}

type Mode = "explore" | "recall";
type State = "new" | "learning" | "known";
const STATE_LABEL: Record<State, string> = { new: "Not studied yet", learning: "Learning", known: "Known" };
const stateOf = (data: StudyData, key: string): State => {
  const c = data.cards[`f:${key}`];
  return !c ? "new" : isKnown(c) ? "known" : "learning";
};
const shortLabel = (label: string) => label.replace(/^\d+ · /, "");

function MapTool({ parts }: { parts: MapPart[] }) {
  const deck = useDeck();
  const [mode, setMode] = useState<Mode>("explore");
  const [data, setData] = useState<StudyData>(emptyStudy);
  const [pi, setPi] = useState(0);
  const [li, setLi] = useState(0);
  const [recall, setRecall] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [term, setTerm] = useState<string | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- saved progress is read after hydration
  useEffect(() => setData(loadStudy(localStorage.getItem(deck.storageKey))), [deck.storageKey]);

  const part = parts[pi];
  const lesson = part.lessons[li] ?? part.lessons[0];
  const resetRecall = () => { setRecall(false); setRevealed(false); };
  /** a meaning recalled from the map is a term → meaning card review, saved like any other */
  const grade = (k: string, g: Grade) => {
    const today = todayLocal();
    const next = markStudied(gradeCard(loadStudy(localStorage.getItem(deck.storageKey)), `f:${k}`, g, today), today);
    localStorage.setItem(deck.storageKey, JSON.stringify(next));
    setData(next);
  };
  const pickPart = (n: number) => { setPi(n); setLi(0); resetRecall(); };
  const pickLesson = (n: number) => { setLi(n); resetRecall(); };
  const switchMode = (m: Mode) => { setMode(m); resetRecall(); };
  const lessonName = (l: MapPart["lessons"][number]) => (l.label === "Overview" ? `${shortLabel(part.label)}: overview` : l.label);

  return (
    <div>
      <div className="relative mb-4 flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Mode" className="inline-flex rounded-xl bg-stone-100 p-1">
          {([["explore", "Explore"], ["recall", "Recall"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => switchMode(k)} aria-pressed={mode === k}
              className={cx("rounded-lg px-4 py-2 text-sm font-semibold", mode === k ? "bg-white shadow-sm" : "text-stone-600 hover:text-ink")}>{l}</button>
          ))}
        </div>
        <Help />
      </div>

      <div role="group" aria-label="Part" className="mb-4 flex flex-wrap gap-2">
        {parts.map((p, n) => (
          <button key={p.label} onClick={() => pickPart(n)} aria-pressed={pi === n}
            className={cx("rounded-full px-3 py-1.5 text-sm font-semibold ring-1", pi === n ? "bg-ink text-white ring-ink" : "bg-white ring-stone-300 hover:bg-stone-100")}>{p.label}</button>
        ))}
      </div>

      {mode === "recall" && !recall && (
        <div className="mb-3 flex flex-wrap gap-2">
          <button onClick={() => setRecall(true)} className="rounded-xl bg-ink px-4 py-2 text-sm font-bold text-white hover:bg-ink/85">Recall &ldquo;{lessonName(lesson)}&rdquo;</button>
          <span className="self-center text-sm text-stone-500">or pick another lesson in the map</span>
        </div>
      )}

      <Diagram
        root={shortLabel(part.label)}
        lessons={part.lessons.map((l) => ({ id: l.href + l.label, label: lessonName(l), count: l.terms.length }))}
        selected={li}
        onLesson={pickLesson}
        terms={lesson.terms.map((k) => {
          const hidden = mode === "recall" && !revealed;
          return { id: k, label: hidden ? "?" : deck.GLOSSARY_MAP[k]?.term ?? k, state: stateOf(data, k), hidden };
        })}
        onTerm={(k) => { if (mode === "explore") setTerm(k); }}
      />

      {mode === "explore" && (
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-500">
          <span><Dot state="new" /> not studied yet</span><span><Dot state="learning" /> learning</span><span><Dot state="known" /> known</span>
        </p>
      )}
      {mode === "explore" && lesson.blurb && (
        <div className="mt-4 rounded-xl bg-kowhai-50 p-4 text-[15px] ring-1 ring-kowhai-200">
          <div className="font-bold">{lessonName(lesson)}</div>
          <p className="mt-0.5 text-stone-700">{lesson.blurb}</p>
          {lesson.href && <Link href={lesson.href} className="mt-1 inline-block text-sm font-semibold text-kowhai-700 underline">Open the lesson →</Link>}
        </div>
      )}

      {recall && (
        <div className="mt-4 rounded-xl bg-stone-50 p-4 ring-1 ring-stone-200">
          <Recall key={`${pi}-${li}`} name={lessonName(lesson)} terms={lesson.terms} lessonHref={lesson.href || undefined}
            onShow={() => setRevealed(true)} onGrade={grade} onClose={resetRecall} />
        </div>
      )}

      {term && <TermDialog k={term} state={stateOf(data, term)} onClose={() => setTerm(null)} />}
    </div>
  );
}

/** a small "How to use" link that opens a short note, so the help doesn't take over the page */
function Help() {
  return (
    // the note is placed against the whole row (not the link), so it stays on screen on a phone
    <details className="text-sm">
      <summary className="cursor-pointer list-none font-semibold text-stone-600 underline decoration-dotted underline-offset-2 hover:text-ink">How to use</summary>
      <div className="absolute left-0 top-full z-20 mt-2 w-full max-w-sm rounded-xl bg-white p-4 text-[14px] leading-relaxed text-stone-700 shadow-lg ring-1 ring-stone-200">
        <ul className="list-disc space-y-1.5 pl-4">
          <li>Pick a Part, then a lesson: its terms branch out.</li>
          <li>Tap a term to see what it means.</li>
          <li><strong>Recall:</strong> name a lesson&apos;s terms, then say what each one means before you show it, and mark Forgot or Got it. Each answer counts as a flashcard review.</li>
          <li>Best after you&apos;ve finished a lesson or Part, a day or more later.</li>
        </ul>
      </div>
    </details>
  );
}

function Dot({ state }: { state: State }) {
  return <span aria-hidden className={cx("inline-block h-2.5 w-2.5 shrink-0 rounded-full align-middle", state === "known" ? "bg-emerald-500" : state === "learning" ? "bg-amber-400" : "bg-stone-300")} />;
}

/* ───────────── the branch diagram ───────────── */

/** row pitch and node height, in px: fixed, so the layout needs no measuring */
const ROW = 52;
const NODE = 42;

function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const m = matchMedia("(min-width: 640px)");
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

interface DiagramProps {
  root: string;
  lessons: { id: string; label: string; count: number }[];
  selected: number;
  onLesson: (n: number) => void;
  terms: { id: string; label: string; state: State; hidden: boolean }[];
  onTerm: (k: string) => void;
}

/**
 * Part → lessons → the chosen lesson's terms, joined by curved lines. On a phone the Part name sits above
 * and the diagram is two columns wide; on wider screens the Part is the root node on the left.
 */
function Diagram({ root, lessons, selected, onLesson, terms, onTerm }: DiagramProps) {
  const wide = useWide();
  const col = wide ? { root: 160, lesson: 210, term: 210, gap: 44 } : { root: 0, lesson: 150, term: 156, gap: 26 };
  const xLesson = wide ? col.root + col.gap : 0;
  const xTerm = xLesson + col.lesson + col.gap;
  const width = xTerm + col.term;
  const height = Math.max(lessons.length, terms.length, 1) * ROW;
  const lessonY = (n: number) => (height - lessons.length * ROW) / 2 + n * ROW + ROW / 2;
  const sel = lessonY(selected);
  const termTop = Math.min(Math.max(sel - (terms.length * ROW) / 2, 0), height - terms.length * ROW);
  const termY = (n: number) => termTop + n * ROW + ROW / 2;
  const curve = (x1: number, y1: number, x2: number, y2: number) => `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`;
  const box = "absolute flex items-center rounded-xl px-2.5 text-left text-sm leading-tight";

  return (
    <div className="overflow-x-auto pb-1">
      {!wide && <div className="mb-2 text-sm font-bold text-stone-600">{root}</div>}
      <div className="relative" style={{ width, height }}>
        <svg aria-hidden className="absolute inset-0" width={width} height={height}>
          {wide && lessons.map((l, n) => <path key={l.id} d={curve(col.root, height / 2, xLesson, lessonY(n))} fill="none" className="stroke-stone-300" strokeWidth={2} />)}
          {terms.map((t, n) => <path key={t.id} d={curve(xLesson + col.lesson, sel, xTerm, termY(n))} fill="none" className="stroke-kowhai-300" strokeWidth={2} />)}
        </svg>
        {wide && (
          <div className={cx(box, "bg-ink font-bold text-white")} style={{ left: 0, top: height / 2 - NODE / 2 - 6, width: col.root, height: NODE + 12 }}>
            <span className="line-clamp-2">{root}</span>
          </div>
        )}
        {lessons.map((l, n) => (
          <button key={l.id} onClick={() => onLesson(n)} aria-pressed={n === selected}
            className={cx(box, "gap-2 ring-1", n === selected ? "bg-kowhai-100 font-semibold ring-kowhai-400" : "bg-white ring-stone-300 hover:bg-stone-50")}
            style={{ left: xLesson, top: lessonY(n) - NODE / 2, width: col.lesson, height: NODE }}>
            <span className="line-clamp-2 min-w-0 flex-1">{l.label}</span>
            <span className="shrink-0 text-xs font-normal text-stone-500">{l.count}</span>
          </button>
        ))}
        {terms.map((t, n) => (
          <button key={t.id} onClick={() => onTerm(t.id)} disabled={t.hidden}
            aria-label={t.hidden ? "Hidden term" : `${t.label}, ${STATE_LABEL[t.state].toLowerCase()}`}
            className={cx(box, "gap-2 bg-white", t.hidden ? "justify-center border-2 border-dashed border-stone-300 font-bold text-stone-400" : "ring-1 ring-stone-200 hover:bg-kowhai-50 hover:ring-kowhai-300")}
            style={{ left: xTerm, top: termY(n) - NODE / 2, width: col.term, height: NODE }}>
            {!t.hidden && <Dot state={t.state} />}
            <span className="line-clamp-2 min-w-0">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────────── the term dialog ───────────── */

function TermDialog({ k, state, onClose }: { k: string; state: State; onClose: () => void }) {
  const { GLOSSARY_MAP } = useDeck();
  const e = GLOSSARY_MAP[k];
  const ref = useRef<HTMLDialogElement>(null);
  const [full, setFull] = useState(false);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  if (!e) return null;
  return (
    <dialog ref={ref} onClose={onClose} onClick={(ev) => { if (ev.target === ref.current) onClose(); }} aria-labelledby="map-term"
      className="m-auto max-h-[85dvh] w-[min(28rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl bg-white p-0 shadow-xl backdrop:bg-ink/40">
      <div className="p-5">
        <div className="flex items-start gap-3">
          <h2 id="map-term" className="min-w-0 flex-1 text-xl font-bold">{e.term}</h2>
          <button onClick={onClose} aria-label="Close" className="-mr-1 -mt-1 rounded-lg px-2 py-1 text-stone-500 hover:bg-stone-100">✕</button>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-500"><Dot state={state} /> {STATE_LABEL[state]}</p>
        {!full ? (
          <>
            <div className="mt-3 rounded-lg bg-kowhai-50 px-4 py-3 text-[16px] leading-snug"><RichText text={e.short} inlineOnly /></div>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <button onClick={() => setFull(true)} className="rounded-lg px-3 py-1.5 font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Example and more</button>
              {e.href && <Link href={e.href} className="rounded-lg px-3 py-1.5 font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Open the lesson</Link>}
            </div>
          </>
        ) : <div className="mt-3"><CardBack e={e} /></div>}
      </div>
    </dialog>
  );
}

/* ───────────── recall ───────────── */

/**
 * Recall a lesson: name its terms, then for each one say what it means before revealing it.
 * Naming alone would be shallow; the meaning is what's marked, and it counts as a card review.
 */
function Recall({ name, terms, lessonHref, onShow, onGrade, onClose }: { name: string; terms: string[]; lessonHref?: string; onShow: () => void; onGrade: (k: string, g: Grade) => void; onClose: () => void }) {
  const { GLOSSARY_MAP } = useDeck();
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  const list = terms.filter((k) => GLOSSARY_MAP[k]);
  const done = list.every((k) => k in marks);
  const got = list.filter((k) => marks[k]).length;
  const mark = (k: string, right: boolean) => { if (k in marks) return; setMarks((m) => ({ ...m, [k]: right })); onGrade(k, right ? "good" : "again"); };
  if (!shown) {
    return (
      <div>
        <p className="text-[15px]"><strong>Step 1:</strong> name the {list.length} term{list.length === 1 ? "" : "s"} taught in &ldquo;{name}&rdquo;, in your head or on paper.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => { setShown(true); onShow(); }} className="rounded-xl bg-ink px-4 py-2 font-bold text-white hover:bg-ink/85">Show the terms</button>
          <button onClick={onClose} className="rounded-xl px-4 py-2 text-sm font-semibold text-stone-600 ring-1 ring-stone-300 hover:bg-white">Cancel</button>
        </div>
      </div>
    );
  }
  return (
    <div>
      <p className="text-[15px]"><strong>Step 2:</strong> for each term, say what it means, then show the meaning and mark yourself. Half remembered counts as Forgot.</p>
      <ul className="mt-3 space-y-2">
        {list.map((k) => {
          const e = GLOSSARY_MAP[k];
          return (
            <li key={k} className="rounded-xl bg-white p-3 ring-1 ring-stone-200">
              <div className="flex flex-wrap items-center gap-2">
                <span className="min-w-0 flex-1 font-semibold">{e.term}</span>
                {k in marks
                  ? <span className={cx("text-sm font-semibold", marks[k] ? "text-emerald-700" : "text-rose-700")}>{marks[k] ? "✓ Got it" : "✗ Forgot"}</span>
                  : !open[k] && <button onClick={() => setOpen((o) => ({ ...o, [k]: true }))} className="rounded-lg px-3 py-1 text-sm font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Show meaning</button>}
              </div>
              {open[k] && (
                <>
                  <div className="mt-2 rounded-lg bg-kowhai-50 px-3 py-2 text-[15px] leading-snug"><RichText text={e.short} inlineOnly /></div>
                  {!(k in marks) && (
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button onClick={() => mark(k, false)} className="rounded-lg bg-rose-100 px-3 py-2 text-sm font-bold text-rose-800 hover:bg-rose-200">Forgot</button>
                      <button onClick={() => mark(k, true)} className="rounded-lg bg-emerald-100 px-3 py-2 text-sm font-bold text-emerald-800 hover:bg-emerald-200">Got it</button>
                    </div>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ul>
      {done && (
        <div role="status" className="mt-3 rounded-xl bg-white p-3 ring-1 ring-stone-200">
          <p className="font-semibold">You knew the meaning of {got} of {list.length}.</p>
          <p className="mt-0.5 text-sm text-stone-600">Saved as flashcard reviews: {got < list.length ? "the ones you forgot come back sooner." : "they'll come back later."}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {lessonHref && <Link href={lessonHref} className="rounded-xl px-4 py-2 text-sm font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Open the lesson</Link>}
            <button onClick={onClose} className="rounded-xl px-4 py-2 text-sm font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Done</button>
          </div>
        </div>
      )}
    </div>
  );
}
