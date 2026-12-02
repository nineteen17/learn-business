"use client";

import { LAW_GLOSSARY, type LawCategory } from "@/data/law/glossary";
import { LAW_DRILLS, LAW_DRILL_GROUPS } from "@/data/law/drills";
import { maskTerm } from "@/data/study/drills";
import { makeDeck } from "@/components/study/deck";
import { Study } from "@/components/study/Study";

export const LAW_TOPICS: Record<LawCategory, { icon: string; title: string; about: string }> = {
  system: { icon: "🏛️", title: "The NZ legal system", about: "Acts, regulations and case law, statutory interpretation, the Disputes Tribunal and the courts, the Employment Relations Authority, precedent, the Waitangi Tribunal, limitation periods and personal grievances." },
  structures: { icon: "🏢", title: "Business structures and companies", about: "Joint liability, separate legal personality, the corporate veil, constitutions, ordinary and special resolutions, major transactions, minority buy-outs, prejudiced shareholders, shareholder agreements, pre-emption and the share register." },
};

/** Law's deck: its own save keys, so its progress is separate from the other courses' */
export const LAW_DECK = makeDeck({
  course: "law",
  storageKey: "law-study-v1",
  settingsKey: "law-study-settings-v1",
  fileName: "kowhai-law-progress",
  glossary: LAW_GLOSSARY,
  topics: LAW_TOPICS,
  topicOrder: Object.keys(LAW_TOPICS),
  parts: { 1: "1 · Legal system", 2: "2 · Structures" },
  aids: [],
  aidGroups: {},
  aidPart: () => 1,
  aidsForTerm: () => [],
  drills: LAW_DRILLS,
  drillGroups: LAW_DRILL_GROUPS,
  mask: maskTerm,
  exampleLabel: "💡 Example: ",
  exampleWords: "an example",
  drillsIntro: "Questions marked straight away, each explained with the section it comes from. They're made fresh each time, so there's always a new set.",
  exercises: [],
});

export function LawStudy() {
  return <Study deck={LAW_DECK} />;
}
