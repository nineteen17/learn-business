"use client";

import Link from "next/link";
import { useCallback, useRef } from "react";
import { FlashCard, useToTop } from "./Card";
import { QuestionCard } from "./DrillRun";
import { useDeck } from "./deck";
import { roundDone, roundLine, type SavedRound } from "@/lib/study/round";
import { isMastered, type Grade, type StudyData } from "@/lib/study/srs";

interface Props {
  round: SavedRound;
  data: StudyData;
  typed: boolean;
  /** the study page for this course, for the How to study link */
  howHref: string;
  onCard: (id: string, g: Grade) => void;
  onQuestion: (drill: string, seed: number, right: boolean) => void;
  /** move on: whether the item just answered was remembered */
  onNext: (right: boolean) => void;
  onAnother: () => void;
  onExit: () => void;
}

/**
 * Continue's round (docs/STUDY-GUIDE.md, F1–F3, L1): one item at a time, cards and questions mixed.
 * Every answer is saved as it's given, and so is the place in the round, so stopping costs nothing.
 */
export function Round({ round, data, typed, howHref, onCard, onQuestion, onNext, onAnother, onExit }: Props) {
  const { DRILL_MAP } = useDeck();
  const top = useToTop<HTMLDivElement>();
  const it = round.items[round.i];
  const toTop = useCallback(() => top.current?.scrollIntoView({ block: "start" }), [top]);

  if (roundDone(round)) {
    return (
      <div ref={top} className="mx-auto max-w-xl scroll-mt-20 rounded-2xl border border-stone-200 bg-white p-6 text-center sm:p-8">
        <h2 className="text-2xl font-bold">Round done</h2>
        <p role="status" className="mt-2 text-lg text-stone-700">{roundLine(round)}</p>
        <p className="mt-1 text-sm text-stone-500">Everything is saved. What you forgot comes back sooner; what you remembered comes back later.</p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <button onClick={onAnother} className="rounded-xl bg-kowhai-400 px-5 py-3 font-bold text-ink hover:bg-kowhai-300">Another round</button>
          <button onClick={onExit} className="rounded-xl px-5 py-3 font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Done for now</button>
        </div>
        <Link href={howHref} className="mt-4 inline-block text-sm font-semibold text-kowhai-700 underline">How this works</Link>
      </div>
    );
  }

  const n = round.items.length;
  return (
    <div ref={top} className="mx-auto max-w-3xl min-h-[100dvh] scroll-mt-20">
      <div className="mb-3 flex items-center justify-between gap-3 text-sm text-stone-500">
        <button onClick={onExit} className="shrink-0 underline">Stop for now</button>
        <span>{round.i + 1} / {n}{it.review ? " · review" : " · new"}</span>
      </div>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-stone-200"><div className="h-full bg-kowhai-400 transition-all" style={{ width: `${(round.i / n) * 100}%` }} /></div>
      {it.kind === "card" ? (
        <FlashCard key={`${round.i}-${it.id}`} id={it.id} prev={data.cards[it.id]} typed={typed}
          onGrade={(g) => { onCard(it.id, g); onNext(g !== "again"); toTop(); }} />
      ) : DRILL_MAP[it.drill] ? (
        <RoundQuestion key={`${round.i}-${it.seed}`} drill={it.drill} seed={it.seed} label={DRILL_MAP[it.drill].title} faded={isMastered(data, it.drill)} last={round.i + 1 >= n}
          onAnswer={(right) => onQuestion(it.drill, it.seed, right)} onNext={(right) => { onNext(right); toTop(); }} />
      ) : null}
      <p className="mt-3 text-center text-xs text-stone-500">Stop whenever you like: your place is saved, and Continue picks up from here.</p>
    </div>
  );
}

/** a question in a round: remembers whether it was right, for when you tap Next */
function RoundQuestion({ drill, seed, label, faded, last, onAnswer, onNext }: { drill: string; seed: number; label: string; faded: boolean; last: boolean; onAnswer: (right: boolean) => void; onNext: (right: boolean) => void }) {
  const right = useRef(false);
  return (
    <QuestionCard item={{ drill, seed }} label={label} hints={faded ? "faded" : "shown"} nextLabel={last ? "Finish the round →" : "Next →"}
      onAnswer={(r) => { right.current = r; onAnswer(r); }} onNext={() => onNext(right.current)} />
  );
}
