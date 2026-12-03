/**
 * Spaced repetition for the study tool: a simple Leitner-box scheduler.
 *
 * Each card sits in a box. Answering it well moves it up a box, and each box waits
 * longer before the card comes back: 0 (again this session), 1, 3, 7, 14, 30, then 60 days.
 * Forgetting it sends it back to box 0. Easy to explain, and it's what flashcard
 * systems are built on.
 */

export type Grade = "again" | "hard" | "good" | "easy";

export interface CardState {
  box: number;
  /** ISO date (yyyy-mm-dd) the card is next due */
  due: string;
  reps: number;
  lapses: number;
  /** separate days it was remembered since it was last forgotten, and the last of them (E2) */
  rightDays?: number;
  lastRight?: string;
  /** L7: a quiet tally of answers, never shown while studying */
  right?: number;
  wrong?: number;
  /** L4: the first day it was remembered, the last day it was answered, and whether that last answer was right */
  firstRight?: string;
  seen?: string;
  ok?: boolean;
}

/** days to wait before a card in each box comes back */
export const BOX_DAYS = [0, 1, 3, 7, 14, 30, 60];
export const MAX_BOX = BOX_DAYS.length - 1;
/** a card counts as "known" once it has reached this box (a week or more between reviews) */
export const KNOWN_BOX = 3;

export function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** today's date in the learner's own time zone, as yyyy-mm-dd */
export function todayLocal(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function nextBox(box: number, grade: Grade) {
  if (grade === "again") return 0;
  if (grade === "hard") return Math.max(1, box);
  if (grade === "good") return Math.min(MAX_BOX, box + 1);
  return Math.min(MAX_BOX, box + 2);
}

/** a new card remembered the first time starts here (3 days), skipping tomorrow (E1: skip what you already know) */
export const SKIP_TO_BOX = 2;
/** remembered on this many separate days in a row of successes: it comes back rarely from then on (E2) */
export const RELEARN_DAYS = 3;
/** "rarely": the 30-day box, then 60 */
export const RARE_BOX = 5;

/**
 * The next state of a card after one answer.
 * - E1: a card you've never seen, remembered first time, skips the early steps.
 * - E2: once it's been remembered on 3 separate days (with no forgetting in between), it jumps to 30 days, then 60.
 *   That's successive relearning: right on three spaced days is the design those studies used.
 */
export function schedule(prev: CardState | undefined, grade: Grade, today: string): CardState {
  const remembered = grade !== "again";
  const rightDays = !remembered ? 0 : (prev?.rightDays ?? 0) + (prev?.lastRight === today ? 0 : 1);
  let box = !prev && grade === "good" ? SKIP_TO_BOX : nextBox(prev?.box ?? 0, grade);
  if (remembered && rightDays >= RELEARN_DAYS) box = Math.max(box, RARE_BOX);
  return {
    box,
    due: addDays(today, BOX_DAYS[box]),
    reps: (prev?.reps ?? 0) + 1,
    lapses: (prev?.lapses ?? 0) + (grade === "again" && prev && prev.box > 0 ? 1 : 0),
    rightDays,
    ...(remembered ? { lastRight: today } : {}),
    right: (prev?.right ?? 0) + (remembered ? 1 : 0),
    wrong: (prev?.wrong ?? 0) + (remembered ? 0 : 1),
    ...(prev?.firstRight || remembered ? { firstRight: prev?.firstRight ?? today } : {}),
    seen: today,
    ok: remembered,
  };
}

/** how long until the card comes back, for the grade buttons */
export function intervalLabel(prev: CardState | undefined, grade: Grade, today = "2026-01-01") {
  const d = BOX_DAYS[schedule(prev, grade, today).box];
  if (d === 0) return "again now";
  if (d === 1) return "1 day";
  if (d < 30) return `${d} days`;
  return d === 30 ? "1 month" : "2 months";
}

export const isDue = (c: CardState | undefined, today: string) => !!c && c.due <= today;
export const isKnown = (c: CardState | undefined) => !!c && c.box >= KNOWN_BOX;

/** a drill is mastered when its last full set scored this much or more */
export const MASTERED_SCORE = 0.8;

/**
 * Drills count separately from flashcards: "known" stays a flashcard idea (recalled well a week apart).
 * A drill is mastered when the last set scored 80% or more and none of its missed questions are still open.
 */
export function isMastered(d: Pick<StudyData, "drills" | "missed">, drill: string) {
  const st = d.drills[drill];
  if (!st || !st.total || st.last / st.total < MASTERED_SCORE) return false;
  return !Object.values(d.missed).some((m) => m.drill === drill);
}

/* ───────────── saved progress ───────────── */

export interface DrillStat { attempts: number; best: number; last: number; total: number; when: string }

/** a drill question the learner got wrong: its seed regenerates exactly the same question */
export interface MissedQ { drill: string; seed: number; state: CardState }

export interface StudyData {
  version: 1;
  cards: Record<string, CardState>;
  drills: Record<string, DrillStat>;
  /** missed drill questions, keyed "drill:seed", brought back by the same scheduler as the cards */
  missed: Record<string, MissedQ>;
  /** days (yyyy-mm-dd) the learner studied, for the streak */
  days: string[];
  /** L2: per day, [reviews that were due, how many of those were remembered] (last 120 days kept) */
  log?: Record<string, [number, number]>;
}

export const STORAGE_KEY = "study-v1";
export const emptyStudy = (): StudyData => ({ version: 1, cards: {}, drills: {}, missed: {}, days: [] });

export function loadStudy(raw: string | null): StudyData {
  if (!raw) return emptyStudy();
  try {
    const d = JSON.parse(raw) as StudyData;
    return d && d.version === 1 ? { ...emptyStudy(), ...d } : emptyStudy();
  } catch {
    return emptyStudy();
  }
}

export function markStudied(d: StudyData, today: string): StudyData {
  return d.days.includes(today) ? d : { ...d, days: [...d.days, today].slice(-400) };
}

/** consecutive days studied, ending today (or yesterday, if not yet today) */
export function streak(days: string[], today: string) {
  const set = new Set(days);
  let day = set.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (set.has(day)) { n++; day = addDays(day, -1); }
  return n;
}

/* ───────────── remembering rate (L2, L3) and still remembered (L4) ───────────── */

/** count one review that was due (its first answer of the day only, so a card repeated in a round counts once) */
export function logReview(d: StudyData, prev: CardState | undefined, right: boolean, today: string): StudyData {
  if (!prev || prev.due > today || prev.seen === today) return d;
  const [due, ok] = d.log?.[today] ?? [0, 0];
  const cutoff = addDays(today, -120);
  const log = Object.fromEntries(Object.entries(d.log ?? {}).filter(([day]) => day >= cutoff));
  return { ...d, log: { ...log, [today]: [due + 1, ok + (right ? 1 : 0)] } };
}

/** mark a card, and count it toward the remembering rate when it was a due review */
export function gradeCard(d: StudyData, id: string, g: Grade, today: string): StudyData {
  const prev = d.cards[id];
  return logReview({ ...d, cards: { ...d.cards, [id]: schedule(prev, g, today) } }, prev, g !== "again", today);
}

/** of the reviews that were due in the last `days` days, how many were remembered */
export function rememberingRate(d: Pick<StudyData, "log">, today: string, days = 30) {
  const from = addDays(today, -(days - 1));
  let due = 0, right = 0;
  for (const [day, [n, ok]] of Object.entries(d.log ?? {})) if (day >= from && day <= today) { due += n; right += ok; }
  return { due, right, rate: due ? right / due : null };
}

/** a healthy remembering rate: below it, fewer new items; well above it for weeks, more (a convention, not a research result) */
export const RATE_LOW = 0.8;
export const RATE_HIGH = 0.95;
/** enough reviews to judge by */
export const PACE_MIN = 20;

export type Pace = "slower" | "normal" | "faster";
/**
 * L3, it adjusts itself: under 80% over the last two weeks, Continue adds fewer new items until it recovers;
 * over 95% across four weeks, it adds more.
 */
export function pace(d: Pick<StudyData, "log">, today: string): Pace {
  const two = rememberingRate(d, today, 14);
  if (two.rate !== null && two.due >= PACE_MIN && two.rate < RATE_LOW) return "slower";
  const four = rememberingRate(d, today, 28);
  if (four.rate !== null && four.due >= PACE_MIN * 3 && four.rate > RATE_HIGH) return "faster";
  return "normal";
}

/**
 * L4: of the cards first remembered at least `days` ago, and answered again at least that long after,
 * how many were right the last time.
 */
export function stillRemembered(cards: Record<string, CardState>, today: string, days: number) {
  let n = 0, ok = 0;
  for (const c of Object.values(cards)) {
    if (!c.firstRight || !c.seen || addDays(c.firstRight, days) > today || c.seen < addDays(c.firstRight, days)) continue;
    n++;
    if (c.ok) ok++;
  }
  return { n, ok };
}

/* ───────────── missed drill questions ───────────── */

export const MAX_MISSED = 200;
export const missedKey = (drill: string, seed: number) => `${drill}:${seed}`;

/**
 * Record one drill answer.
 * - Wrong: the question is saved (or kept) and comes back tomorrow.
 * - Right on a saved question: it moves up a box; once it reaches "known"
 *   (right twice, a day and then three days after the miss) it's dropped.
 * - Right on a new question: nothing to save.
 */
export function recordAnswer(d: StudyData, drill: string, seed: number, right: boolean, today: string): StudyData {
  const k = missedKey(drill, seed);
  const prev = d.missed[k];
  if (right && !prev) return d;
  d = logReview(d, prev?.state, right, today);
  const missed = { ...d.missed };
  if (right) {
    const state = schedule(prev.state, "good", today);
    if (state.box >= KNOWN_BOX) delete missed[k];
    else missed[k] = { ...prev, state };
  } else {
    delete missed[k]; // re-insert so it counts as the newest
    missed[k] = { drill, seed, state: { box: 1, due: addDays(today, 1), reps: (prev?.state.reps ?? 0) + 1, lapses: (prev?.state.lapses ?? 0) + 1, seen: today } };
    const keys = Object.keys(missed);
    for (const old of keys.slice(0, Math.max(0, keys.length - MAX_MISSED))) delete missed[old];
  }
  return { ...d, missed };
}

export const dueMissed = (d: StudyData, today: string) => Object.values(d.missed).filter((m) => m.state.due <= today);

/* ───────────── export / import (progress lives in one browser) ───────────── */

export const EXPORT_APP = "kowhai-cafe-study";

export interface StudyExport {
  app: typeof EXPORT_APP;
  exported: string;
  /** which course's progress (missing in exports from before there were courses: accounting) */
  course?: string;
  study: StudyData;
  settings?: Record<string, unknown>;
}

export function exportStudy(study: StudyData, settings: object, course = "accounting", now = new Date()): string {
  const out: StudyExport = { app: EXPORT_APP, exported: now.toISOString(), course, study, settings: { ...settings } };
  return JSON.stringify(out, null, 2);
}

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);
const isDate = (x: unknown) => typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x);
const isCard = (c: unknown) => isObj(c) && Number.isInteger(c.box) && (c.box as number) >= 0 && (c.box as number) <= MAX_BOX && isDate(c.due) && typeof c.reps === "number" && typeof c.lapses === "number";

/**
 * Read an exported file. Returns null (with the reason) if it isn't a study export,
 * so a wrong or damaged file never replaces real progress.
 * Unknown or broken entries inside a good file are dropped rather than failing the whole import.
 */
export function parseImport(text: string, course = "accounting"): { study: StudyData; settings?: Record<string, unknown> } | { error: string } {
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return { error: "That file isn't a progress export (it's not JSON)." }; }
  if (!isObj(raw) || raw.app !== EXPORT_APP || !isObj(raw.study)) return { error: "That file isn't a Kōwhai Café study export." };
  const from = typeof raw.course === "string" ? raw.course : "accounting";
  if (from !== course) return { error: `That file is progress from the ${from} course. Import it on that course's Study page.` };
  const s = raw.study;
  if (s.version !== 1) return { error: "That export is from a different version of the study tool." };
  const cards = Object.fromEntries(Object.entries(isObj(s.cards) ? s.cards : {}).filter(([k, c]) => /^[fra]:/.test(k) && isCard(c))) as Record<string, CardState>;
  const drills = Object.fromEntries(Object.entries(isObj(s.drills) ? s.drills : {}).filter(([, d]) =>
    isObj(d) && [d.attempts, d.best, d.last, d.total].every((n) => typeof n === "number") && isDate(d.when))) as Record<string, DrillStat>;
  const missed = Object.fromEntries(Object.entries(isObj(s.missed) ? s.missed : {}).filter(([k, m]) =>
    isObj(m) && typeof m.drill === "string" && Number.isInteger(m.seed) && k === missedKey(m.drill, m.seed as number) && isCard(m.state))) as Record<string, MissedQ>;
  const days = (Array.isArray(s.days) ? s.days : []).filter(isDate).slice(-400) as string[];
  return { study: { version: 1, cards, drills, missed, days }, settings: isObj(raw.settings) ? raw.settings : undefined };
}
