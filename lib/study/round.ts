/**
 * Continue: one short round of study, chosen for you (docs/STUDY-GUIDE.md, F1–F5 and L1).
 *
 * A round is about 10 items. Reviews that are due come first, the ones most at risk of being forgotten first.
 * Any slots left go to new things: cards from lessons you've opened, then the next cards in course order,
 * mixed with questions from drills in the Parts you've started.
 * If more reviews are due than fit, the round is all reviews and new items wait until you've caught up.
 * The round is saved after every answer, so you can stop at any point and Continue picks up from the same question.
 */
import { MAX_BOX, addDays, type CardState, type StudyData } from "./srs";

/** one step of a round: a flashcard, or a drill question regenerated from its seed */
export type RoundItem =
  | { kind: "card"; id: string; review: boolean }
  | { kind: "q"; drill: string; seed: number; review: boolean };

export interface SavedRound {
  items: RoundItem[];
  /** the next item to show */
  i: number;
  /** reviews answered, and how many of those were remembered (for the end-of-round line) */
  reviewed: number;
  remembered: number;
  /** new items answered */
  learned: number;
  started: string;
}

/** about 5 minutes (a default, not a research result) */
export const ROUND_SIZE = 10;
/** L3: the round's size and its most new items, by pace (a design choice, not a research result) */
export const PACE_ROUND = {
  slower: { size: ROUND_SIZE, newCap: 2 },
  normal: { size: ROUND_SIZE, newCap: ROUND_SIZE },
  faster: { size: 12, newCap: 12 },
} as const;
/** a rough time per item, for "about 5 min" */
export const SECONDS_PER_ITEM = 30;

/** whole days from a to b (both yyyy-mm-dd) */
export function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

/**
 * How likely an item is to have been forgotten, for ordering reviews (a design choice serving personalised review):
 * a lower box (less well learned), more lapses and a longer overdue gap all raise it.
 */
export function risk(c: CardState, today: string) {
  return (MAX_BOX - c.box) * 10 + c.lapses * 5 + Math.min(Math.max(0, daysBetween(c.due, today)), 30);
}

export interface RoundInput {
  /** the cards in play, in course order (term cards and memory aids) */
  cardIds: string[];
  data: Pick<StudyData, "cards" | "missed">;
  today: string;
  /** cards and drills marked ready by opening their lesson ("f:key", "d:drill"), with the date */
  ready: Record<string, string>;
  /** new drill questions to offer, best first (made by the caller, who can generate questions) */
  newQuestions: { drill: string; seed: number }[];
  /** drills that still exist (missed questions from removed drills are skipped) */
  drillExists: (k: string) => boolean;
  size?: number;
  /** most new items in the round (L3 lowers it while the remembering rate recovers) */
  newCap?: number;
}

export interface Planned {
  items: RoundItem[];
  /** reviews due now in all: more than one round's worth means catching up */
  dueTotal: number;
  /** rounds needed to clear what's due */
  catchUpRounds: number;
}

/** build the next round */
export function buildRound({ cardIds, data, today, ready, newQuestions, drillExists, size = ROUND_SIZE, newCap = size }: RoundInput): Planned {
  const dueCards = cardIds.filter((id) => data.cards[id] && data.cards[id].due <= today)
    .map((id) => ({ item: { kind: "card", id, review: true } as RoundItem, r: risk(data.cards[id], today) }));
  const dueQs = Object.values(data.missed).filter((m) => m.state.due <= today && drillExists(m.drill))
    .map((m) => ({ item: { kind: "q", drill: m.drill, seed: m.seed, review: true } as RoundItem, r: risk(m.state, today) }));
  const reviews = [...dueCards, ...dueQs].sort((a, b) => b.r - a.r).map((x) => x.item);
  const items = reviews.slice(0, size);

  // new items fill what's left: cards from opened lessons first, then course order, mixed with drill questions
  const slots = Math.min(size - items.length, newCap);
  if (slots > 0) {
    const fresh = cardIds.filter((id) => !data.cards[id]);
    const newCards = [...fresh.filter((id) => ready[id]), ...fresh.filter((id) => !ready[id])];
    const qs = newQuestions.slice(0, newCards.length ? Math.floor(slots / 2) : slots);
    const cards = newCards.slice(0, slots - qs.length);
    // alternate, so a round isn't all cards then all questions
    for (let n = 0; n < Math.max(cards.length, qs.length); n++) {
      if (cards[n]) items.push({ kind: "card", id: cards[n], review: false });
      if (qs[n]) items.push({ kind: "q", ...qs[n], review: false });
    }
  }
  return { items, dueTotal: reviews.length, catchUpRounds: Math.ceil(reviews.length / size) };
}

export const newRound = (items: RoundItem[], today: string): SavedRound => ({ items, i: 0, reviewed: 0, remembered: 0, learned: 0, started: today });

/** record one answer and move on. A forgotten card comes back once more at the end of the round. */
export function advance(r: SavedRound, right: boolean): SavedRound {
  const it = r.items[r.i];
  if (!it) return r;
  const items = !right && it.kind === "card" && !r.items.slice(r.i + 1).some((x) => x.kind === "card" && x.id === it.id)
    ? [...r.items, { ...it, review: false }]
    : r.items;
  return {
    ...r,
    items,
    i: r.i + 1,
    reviewed: r.reviewed + (it.review ? 1 : 0),
    remembered: r.remembered + (it.review && right ? 1 : 0),
    learned: r.learned + (it.review ? 0 : 1),
  };
}

export const roundDone = (r: SavedRound) => r.i >= r.items.length;

/** "about 5 min" */
export function minutes(n: number) {
  return Math.max(1, Math.round((n * SECONDS_PER_ITEM) / 60));
}

/** the end-of-round line: facts, not praise */
export function roundLine(r: SavedRound) {
  const parts: string[] = [];
  if (r.reviewed) parts.push(`${r.reviewed} reviewed, ${r.remembered} remembered`);
  if (r.learned) parts.push(`${r.learned} new`);
  return parts.length ? `${parts.join(" · ")}.` : "Nothing answered.";
}

/* ───────────── saved round and the ready list (localStorage, per course) ───────────── */

export const roundKey = (storageKey: string) => `${storageKey}:round`;
export const readyKey = (storageKey: string) => `${storageKey}:ready`;

export function loadRound(raw: string | null): SavedRound | null {
  if (!raw) return null;
  try {
    const r = JSON.parse(raw) as SavedRound;
    return r && Array.isArray(r.items) && Number.isInteger(r.i) ? r : null;
  } catch {
    return null;
  }
}

export function loadReady(raw: string | null): Record<string, string> {
  try {
    const r = JSON.parse(raw ?? "{}");
    return r && typeof r === "object" && !Array.isArray(r) ? r : {};
  } catch {
    return {};
  }
}

/** mark a lesson's cards and drills ready; entries older than 60 days drop off */
export function addReady(ready: Record<string, string>, ids: string[], today: string): Record<string, string> {
  const cutoff = addDays(today, -60);
  const kept = Object.fromEntries(Object.entries(ready).filter(([, d]) => d >= cutoff));
  for (const id of ids) kept[id] ??= today;
  return kept;
}

/* ───────────── mixing across Parts (E4) ───────────── */

/** the drill groups worth mixing: problems that look alike, where you must pick the method (not new words) */
export const MIXABLE = new Set(["classify", "calculate"]);

/**
 * Once two or more Parts are in play, deal the "sort it" and "work it out" drills out one Part at a time,
 * so neighbouring questions come from different Parts. Each Part keeps its own order (best first); other drills follow.
 */
export function mixAcrossParts<T extends { part: number; group: string }>(drills: T[]): T[] {
  const mix = drills.filter((d) => MIXABLE.has(d.group));
  const parts = [...new Set(mix.map((d) => d.part))];
  if (parts.length < 2) return drills;
  const queues = parts.map((p) => mix.filter((d) => d.part === p));
  const out: T[] = [];
  for (let n = 0; out.length < mix.length; n++) for (const q of queues) if (q[n]) out.push(q[n]);
  return [...out, ...drills.filter((d) => !MIXABLE.has(d.group))];
}

/* ───────────── Part check (E5) ───────────── */

export const CHECK_SIZE = 10;
export interface CheckResult { score: number; total: number; when: string }
export const checksKey = (storageKey: string) => `${storageKey}:checks`;
export const loadChecks = (raw: string | null) => loadReady(raw) as unknown as Record<string, CheckResult>;

/** 10 questions spread across a Part's drills, in turn */
export function checkPlan(drills: string[], size = CHECK_SIZE): string[] {
  return drills.length ? Array.from({ length: size }, (_, n) => drills[n % drills.length]) : [];
}

/**
 * The Part Continue offers a check for: every drill in it has been opened in a lesson or tried,
 * and it hasn't been passed (80%). A check that fell short is offered again from the next day.
 */
export function checkDue(parts: { part: number; drills: string[] }[], done: (drill: string) => boolean, checks: Record<string, CheckResult>, today: string, pass: number): number | null {
  for (const { part, drills } of parts) {
    if (!drills.length || !drills.every(done)) continue;
    const c = checks[part];
    if (c && (c.score / c.total >= pass || c.when >= today)) continue;
    return part;
  }
  return null;
}
