"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { TermEntry } from "@/lib/terms";
import type { Drill } from "@/data/study/core";
import type { MemoryAid } from "@/data/memoryAids";

/**
 * Everything the study tool needs from one course: its glossary, topics, Parts, drills, memory aids and save keys.
 * Study reads it from context, so the same flashcards, drills and progress work for every course
 * while each course keeps its own cards and its own saved progress.
 */
export interface DeckConfig {
  course: string;
  /** localStorage keys: accounting keeps its original ones so nobody's progress resets */
  storageKey: string;
  settingsKey: string;
  /** the exported progress file's name, before the date */
  fileName: string;
  glossary: TermEntry[];
  topics: Record<string, { icon: string; title: string; about: string }>;
  topicOrder: string[];
  parts: Record<number, string>;
  aids: MemoryAid[];
  aidGroups: Record<string, { title: string; blurb: string }>;
  aidPart: (a: MemoryAid) => number;
  aidsForTerm: (k: string) => MemoryAid[];
  drills: Drill[];
  drillGroups: Record<string, { title: string; blurb: string }>;
  mask: (e: TermEntry, text: string) => string;
  /** the label before a card's example, e.g. "☕ At Kōwhai: " */
  exampleLabel: string;
  /** "a Kōwhai example" in the Study tile's description */
  exampleWords: string;
  drillsIntro: string;
  /** bigger exercises linked above the drills */
  exercises: { href: string; title: string; blurb: string }[];
}

const LEVEL_RANK = { essential: 0, working: 1, reference: 2 } as const;

/** a course's deck, with the lookups the study tool uses built once */
export function makeDeck(c: DeckConfig) {
  const GLOSSARY_MAP: Record<string, TermEntry> = Object.fromEntries(c.glossary.map((e) => [e.key, e]));
  const AID_MAP: Record<string, MemoryAid> = Object.fromEntries(c.aids.map((a) => [a.key, a]));
  const ORDER = new Map(c.glossary.map((e, i) => [e.key, i]));
  const cardKey = (id: string) => id.slice(2);
  const partNums = Object.keys(c.parts).map(Number);
  return {
    ...c,
    GLOSSARY: c.glossary,
    GLOSSARY_MAP,
    AID_MAP,
    AID_GROUPS: c.aidGroups,
    MEMORY_AIDS: c.aids,
    aidPart: c.aidPart,
    aidsForTerm: c.aidsForTerm,
    DRILLS: c.drills,
    DRILL_MAP: Object.fromEntries(c.drills.map((d) => [d.key, d])) as Record<string, Drill>,
    DRILL_GROUPS: c.drillGroups,
    TOPICS: c.topics,
    TOPIC_ORDER: c.topicOrder,
    PARTS: c.parts,
    partNums,
    maskTerm: c.mask,
    /** the order new cards are introduced: by Part, essential first, then as the glossary lists them */
    byCurriculum: (a: TermEntry, b: TermEntry) => a.part - b.part || LEVEL_RANK[a.level] - LEVEL_RANK[b.level] || ORDER.get(a.key)! - ORDER.get(b.key)!,
    /** how a card is named in lists: the term, or the memory aid's topic */
    cardName: (id: string) => (id.startsWith("a:") ? `🧠 ${AID_MAP[cardKey(id)]?.topic}` : GLOSSARY_MAP[cardKey(id)]?.term) ?? id,
    GROUP_ORDER: [...c.topicOrder, "aids"],
    cardGroup: (id: string) => (id.startsWith("a:") ? "aids" : GLOSSARY_MAP[cardKey(id)]?.category ?? c.topicOrder[0]),
    groupLabel: (g: string) => (g === "aids" ? "🧠 Memory aids" : `${c.topics[g].icon} ${c.topics[g].title}`),
  };
}
export type StudyDeck = ReturnType<typeof makeDeck>;

const DeckCtx = createContext<StudyDeck | null>(null);
export function DeckProvider({ deck, children }: { deck: StudyDeck; children: ReactNode }) {
  return <DeckCtx.Provider value={deck}>{children}</DeckCtx.Provider>;
}
export function useDeck() {
  const d = useContext(DeckCtx);
  if (!d) throw new Error("useDeck needs a DeckProvider");
  return d;
}
