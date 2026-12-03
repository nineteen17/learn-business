"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { TermEntry } from "@/lib/terms";
import { DrillRun, makeSet, type Hints, type RunItem } from "./DrillRun";
import { DeckProvider, useDeck, type StudyDeck } from "./deck";
import { CardBack, FlashCard, LEVELS, cardKey, useToTop } from "./Card";
import { Round } from "./Round";
import {
  KNOWN_BOX, MASTERED_SCORE, isMastered, emptyStudy, exportStudy, parseImport, isDue, isKnown, loadStudy, markStudied, recordAnswer, todayLocal, gradeCard, pace, rememberingRate, stillRemembered, RATE_LOW, RATE_HIGH, PACE_MIN,
  type Grade, type Pace, type StudyData,
} from "@/lib/study/srs";
import { CHECK_SIZE, PACE_ROUND, ROUND_SIZE, advance, buildRound, checkDue, checkPlan, checksKey, loadChecks, loadReady, loadRound, minutes, mixAcrossParts, newRound, readyKey, roundDone, roundKey, type CheckResult, type SavedRound } from "@/lib/study/round";
import { RichText } from "@/components/learn/RichText";
import { MemoryAid } from "@/components/learn/MemoryAid";
import { cx, pageKey } from "@/lib/ui";

type Level = TermEntry["level"];
type Topic = string;
type Dir = "forward" | "reverse" | "both";
interface Settings { parts: number[]; topics: Topic[]; levels: Level[]; dir: Dir; newCount: number; aids: boolean; typed: boolean }
const defaultSettings = (deck: StudyDeck): Settings => ({ parts: deck.partNums, topics: deck.TOPIC_ORDER, levels: ["essential"], dir: "forward", newCount: 10, aids: true, typed: false });

/** settings from an imported file: keep only the known fields with sensible values */
function cleanSettings(raw: Record<string, unknown> | undefined, base: Settings, deck: StudyDeck): Settings {
  if (!raw) return base;
  const parts = Array.isArray(raw.parts) ? raw.parts.filter((p): p is number => deck.partNums.includes(p as number)) : [];
  const topics = Array.isArray(raw.topics) ? raw.topics.filter((t): t is Topic => deck.TOPIC_ORDER.includes(t as Topic)) : base.topics;
  const levels = Array.isArray(raw.levels) ? raw.levels.filter((l): l is Level => ["essential", "working", "reference"].includes(l as string)) : [];
  return {
    parts: parts.length ? parts : base.parts,
    topics,
    levels: levels.length ? levels : base.levels,
    dir: raw.dir === "forward" || raw.dir === "reverse" || raw.dir === "both" ? raw.dir : base.dir,
    newCount: [5, 10, 20, 50].includes(raw.newCount as number) ? (raw.newCount as number) : base.newCount,
    aids: typeof raw.aids === "boolean" ? raw.aids : base.aids,
    typed: typeof raw.typed === "boolean" ? raw.typed : base.typed,
  };
}

const LEVEL_RANK: Record<Level, number> = { essential: 0, working: 1, reference: 2 };

/** a run of drill questions: one drill, or a mixed review */
interface Run {
  title: string;
  items: RunItem[];
  mixed?: boolean;
  drill?: string;
  learn?: { href: string; label: string };
  again?: { label: string; run: () => RunItem[] | void };
  /** a Part check (E5): no hints, and its score is saved for that Part */
  checkPart?: number;
}

/** a toggle button: aria-pressed tells screen readers whether it's on */
const chipProps = (on: boolean) => ({ "aria-pressed": on, className: chip(on) });
const chip = (on: boolean) => cx("rounded-lg px-3 py-1.5 text-sm font-medium transition", on ? "bg-ink text-white" : "bg-white ring-1 ring-stone-200 hover:bg-stone-100");

/** The study tool for one course: flashcards, drills and progress, from the course's deck. */
export function Study({ deck }: { deck: StudyDeck }) {
  return <DeckProvider deck={deck}><StudyTool /></DeckProvider>;
}

function StudyTool() {
  const deck = useDeck();
  const { GLOSSARY, GLOSSARY_MAP, AID_GROUPS, MEMORY_AIDS, aidPart, DRILLS, DRILL_MAP, DRILL_GROUPS, TOPICS, TOPIC_ORDER, PARTS, partNums, byCurriculum, storageKey: STORAGE_KEY, settingsKey: SETTINGS_KEY } = deck;
  const DEFAULT_SETTINGS = defaultSettings(deck);
  const allParts = partNums.length;
  const drillRun = (k: string) => makeDrillRun(DRILL_MAP, k);
  const [data, setData] = useState<StudyData>(emptyStudy);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [today, setToday] = useState("");
  const [tab, setTab] = useState<"cards" | "drills" | "progress">("cards");
  const [session, setSession] = useState<string[] | null>(null);
  const [browse, setBrowse] = useState<string[] | null>(null);
  const [run, setRun] = useState<Run | null>(null);
  // Continue: the round on screen, the saved one (to resume), and the cards and drills opened lessons marked ready
  const [round, setRound] = useState<SavedRound | null>(null);
  const [saved, setSaved] = useState<SavedRound | null>(null);
  const [ready, setReady] = useState<Record<string, string>>({});
  const [checks, setChecks] = useState<Record<string, CheckResult>>({});
  const [go, setGo] = useState(false);

  useEffect(() => {
    const saved = (() => { try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "{}") } as Settings; } catch { return DEFAULT_SETTINGS; } })();
    // ?part=2 (from a Part's page) studies just that Part, ?topic=gst just that topic; ?tab=drills opens the drills
    const q = new URLSearchParams(window.location.search);
    const part = Number(q.get("part"));
    /* eslint-disable react-hooks/set-state-in-effect -- restore saved progress after hydration */
    const topic = q.get("topic") as Topic | null;
    setSettings(partNums.includes(part) ? { ...saved, parts: [part] } : topic && TOPIC_ORDER.includes(topic) ? { ...saved, parts: partNums, topics: [topic], aids: false } : saved);
    if (q.get("tab") === "drills" || q.get("tab") === "progress") setTab(q.get("tab") as "drills" | "progress");
    setData(loadStudy(localStorage.getItem(STORAGE_KEY)));
    setSaved(loadRound(localStorage.getItem(roundKey(STORAGE_KEY))));
    setReady(loadReady(localStorage.getItem(readyKey(STORAGE_KEY))));
    setChecks(loadChecks(localStorage.getItem(checksKey(STORAGE_KEY))));
    setToday(todayLocal());
    // ?go=1 (the Continue button on the course home and the How to study page) starts the round straight away
    if (q.get("go")) setGo(true);
    // ?cards=f:a,f:b (from the mind map's Recall) studies just those flashcards
    const cards = (q.get("cards") ?? "").split(",").filter((id) => /^[fr]:/.test(id) && GLOSSARY_MAP[cardKey(id)]);
    if (cards.length) setSession(cards);
    // ?drill=key (a lesson's "Practise this" link) starts that drill straight away
    const k = q.get("drill");
    if (k && DRILL_MAP[k]) setRun(drillRun(k));
    // ?aids=nz (from the memory aids page) browses that group's memory aids as flashcards
    const g = q.get("aids");
    if (g && g in AID_GROUPS) setBrowse(MEMORY_AIDS.filter((a) => a.group === g).sort((a, b) => aidPart(a) - aidPart(b)).map((a) => `a:${a.key}`));
    /* eslint-enable react-hooks/set-state-in-effect */
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the deck is fixed for the page
  }, []);

  const update = useCallback((f: (d: StudyData) => StudyData) => {
    setData((prev) => {
      const next = f(prev);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, [STORAGE_KEY]);
  const onAnswer = useCallback((it: RunItem, right: boolean) => update((d) => markStudied(recordAnswer(d, it.drill, it.seed, right, todayLocal()), todayLocal())), [update]);
  const changeSettings = (s: Settings) => { setSettings(s); localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); };

  const scope = useMemo(
    () => GLOSSARY.filter((e) => settings.parts.includes(e.part) && settings.topics.includes(e.category) && settings.levels.includes(e.level)).sort(byCurriculum),
    [GLOSSARY, byCurriculum, settings.parts, settings.topics, settings.levels],
  );
  const ids = useMemo(() => {
    const dirs = settings.dir === "both" ? ["f", "r"] : [settings.dir === "forward" ? "f" : "r"];
    const terms = scope.flatMap((e) => dirs.map((d) => ({ id: `${d}:${e.key}`, part: e.part, rank: LEVEL_RANK[e.level] })));
    // memory aids join each Part's cards after its essential terms
    const aids = settings.aids ? MEMORY_AIDS.filter((a) => settings.parts.includes(aidPart(a))).map((a) => ({ id: `a:${a.key}`, part: aidPart(a), rank: 0.5 })) : [];
    return [...terms, ...aids].sort((a, b) => a.part - b.part || a.rank - b.rank).map((x) => x.id);
  }, [scope, settings.dir, settings.aids, settings.parts, MEMORY_AIDS, aidPart]);
  const due = ids.filter((id) => isDue(data.cards[id], today));
  const fresh = ids.filter((id) => !data.cards[id]);
  // known: each term (by its term → meaning card) and each memory aid in the chosen set
  const aidIds = ids.filter((id) => id.startsWith("a:"));
  const knownTotal = scope.length + aidIds.length;
  const known = scope.filter((e) => isKnown(data.cards[`f:${e.key}`])).length + aidIds.filter((id) => isKnown(data.cards[id])).length;

  /** drills to draw new questions from: those of opened lessons first, then the weakest, in Parts you've started */
  const drillPicks = useMemo(() => {
    const started = new Set<number>([
      ...Object.keys(data.cards).map((id) => (id.startsWith("a:") ? (deck.AID_MAP[cardKey(id)] ? aidPart(deck.AID_MAP[cardKey(id)]) : 0) : deck.GLOSSARY_MAP[cardKey(id)]?.part ?? 0)),
      ...Object.keys(data.drills).map((k) => DRILL_MAP[k]?.part ?? 0),
      ...Object.keys(ready).filter((id) => id.startsWith("d:")).map((id) => DRILL_MAP[id.slice(2)]?.part ?? 0),
    ]);
    const score = (k: string) => { const st = data.drills[k]; return st ? st.last / st.total : 0.6; };
    const picks = DRILLS.filter((d) => settings.parts.includes(d.part) && (started.has(d.part) || ready[`d:${d.key}`]) && !isMastered(data, d.key))
      // drills of opened lessons you haven't tried yet come first, then the weakest
      .sort((a, b) => Number(!ready[`d:${a.key}`] || !!data.drills[a.key]) - Number(!ready[`d:${b.key}`] || !!data.drills[b.key]) || score(a.key) - score(b.key) || a.key.localeCompare(b.key));
    // E4: with two or more Parts started, neighbouring questions come from different Parts
    return mixAcrossParts(picks).map((d) => d.key);
  }, [data, ready, DRILLS, DRILL_MAP, settings.parts, deck, aidPart]);
  // a lesson you've opened counts whatever its cards' level: they join the chosen cards for Continue
  const continueIds = useMemo(() => {
    const dirs = settings.dir === "both" ? ["f", "r"] : [settings.dir === "forward" ? "f" : "r"];
    const have = new Set(ids);
    const extra = Object.keys(ready).filter((id) => dirs.includes(id[0]) && id[1] === ":" && !have.has(id) && deck.GLOSSARY_MAP[cardKey(id)]);
    return [...ids, ...extra];
  }, [ids, ready, settings.dir, deck]);
  /** L3: fewer new items while the remembering rate is low, more when it's been very high */
  const speed: Pace = today ? pace(data, today) : "normal";
  const plan = (questions: { drill: string; seed: number }[]) =>
    buildRound({ cardIds: continueIds, data, today, ready, newQuestions: questions, drillExists: (k) => !!DRILL_MAP[k], ...PACE_ROUND[speed] });
  /** what Continue would do now (seeds don't matter for the counts) */
  const preview = today ? plan(drillPicks.map((k) => ({ drill: k, seed: 0 }))) : null;
  const inProgress = saved && !roundDone(saved) ? saved : null;
  const saveRound = useCallback((r: SavedRound) => { localStorage.setItem(roundKey(STORAGE_KEY), JSON.stringify(r)); setSaved(r); setRound(r); }, [STORAGE_KEY]);
  const startNew = () => saveRound(newRound(plan(drillPicks.map((k) => ({ drill: k, seed: makeSet(DRILL_MAP, k, 1)[0].seed }))).items, today));
  const startContinue = () => (inProgress ? setRound(inProgress) : startNew());
  /** hints fade once a drill is mastered (E6) */
  const hintsFor = useCallback((k: string): Hints => (isMastered(data, k) ? "faded" : "shown"), [data]);
  /** E5: the Part whose drills you've all opened or tried, with no passed check yet */
  const checkPart = today ? checkDue(
    partNums.filter((p) => settings.parts.includes(p)).map((p) => ({ part: p, drills: DRILLS.filter((d) => d.part === p).map((d) => d.key) })),
    (k) => !!ready[`d:${k}`] || !!data.drills[k], checks, today, MASTERED_SCORE) : null;
  const startCheck = (p: number) => {
    const plan = checkPlan(shuffled(DRILLS.filter((d) => d.part === p).map((d) => d.key)));
    const counts = plan.reduce<Record<string, number>>((m, k) => ({ ...m, [k]: (m[k] ?? 0) + 1 }), {});
    const items = shuffled(Object.entries(counts).flatMap(([k, n]) => makeSet(DRILL_MAP, k, n)));
    setRun({ title: `Part ${PARTS[p]} check`, items, mixed: true, checkPart: p });
  };
  useEffect(() => {
    if (!go || !today) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- ?go=1 starts once the saved progress has loaded
    setGo(false);
    startContinue();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once, when the page asks for it
  }, [go, today]);

  const retryRun = (): Run => ({
    title: "Missed questions", mixed: true,
    items: shuffled(Object.values(data.missed).filter((m) => DRILL_MAP[m.drill])).slice(0, 20).map((m) => ({ drill: m.drill, seed: m.seed })),
  });

  if (!today) return <div className="h-96 animate-pulse rounded-2xl bg-stone-100" />;

  if (round) {
    return (
      <Round
        round={round}
        data={data}
        typed={settings.typed}
        howHref={`/${deck.course}/study/how`}
        onCard={(id, g) => update((d) => markStudied(gradeCard(d, id, g, today), today))}
        onQuestion={(drill, seed, right) => update((d) => markStudied(recordAnswer(d, drill, seed, right, todayLocal()), todayLocal()))}
        onNext={(right) => saveRound(advance(round, right))}
        onAnother={startNew}
        onExit={() => setRound(null)}
      />
    );
  }
  if (session) {
    return (
      <CardSession
        queue={session}
        data={data}
        today={today}
        typed={settings.typed}
        onGrade={(id, g) => update((d) => markStudied(gradeCard(d, id, g, today), today))}
        onExit={() => setSession(null)}
      />
    );
  }
  if (browse) return <CardBrowser ids={browse} data={data} today={today} onExit={() => setBrowse(null)} />;
  if (run) {
    const k = run.drill;
    return (
      <DrillRun
        key={`${run.title}-${run.items[0]?.seed}`}
        {...run}
        hints={run.checkPart ? () => "off" : hintsFor}
        check={!!run.checkPart}
        onAnswer={onAnswer}
        onFinish={(score, total) => {
          if (run.checkPart) {
            const next = { ...checks, [run.checkPart]: { score, total, when: today } };
            localStorage.setItem(checksKey(STORAGE_KEY), JSON.stringify(next));
            setChecks(next);
          }
          if (!k) return;
          update((d) => {
            const prev = d.drills[k];
            return markStudied({ ...d, drills: { ...d.drills, [k]: { attempts: (prev?.attempts ?? 0) + 1, best: Math.max(prev?.best ?? 0, score), last: score, total, when: today } } }, today);
          });
        }}
        onExit={() => setRun(null)}
      />
    );
  }

  const start = () => setSession([...shuffled(due), ...fresh.slice(0, settings.newCount)]);
  const toggle = <T,>(xs: T[], x: T) => (xs.includes(x) ? (xs.length > 1 ? xs.filter((y) => y !== x) : xs) : [...xs, x]);

  return (
    <div>
      <ContinueBox
        inProgress={inProgress}
        speed={speed}
        due={preview?.dueTotal ?? 0}
        catchUp={preview?.catchUpRounds ?? 0}
        items={preview?.items.length ?? 0}
        fresh={preview?.items.filter((x) => !x.review).length ?? 0}
        howHref={`/${deck.course}/study/how`}
        onGo={startContinue}
      />
      {checkPart !== null && !inProgress && (
        <div className="-mt-3 mb-6 flex flex-col gap-3 rounded-2xl bg-white p-4 ring-1 ring-stone-200 sm:flex-row sm:items-center">
          <p className="min-w-0 flex-1 text-[15px] text-stone-700"><strong>Part {PARTS[checkPart]}: ready for a check?</strong> {CHECK_SIZE} mixed questions from its drills, no hints. {Math.round(MASTERED_SCORE * 100)}% or more means you&apos;re ready to move on.</p>
          <button onClick={() => startCheck(checkPart)} className="shrink-0 rounded-xl px-5 py-2.5 font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Take the check</button>
        </div>
      )}

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Stat label="Due for review" value={due.length} note="cards you've seen before, ready to recall again" />
        <Stat label="Seen" value={`${ids.length - fresh.length} / ${ids.length}`} note={`cards you've studied at least once. ${fresh.length} not seen yet: up to ${Math.min(settings.newCount, fresh.length)} join each session`} />
        <Stat label="Known" value={`${known} / ${knownTotal}`} note={aidIds.length ? "terms and memory aids you've recalled well over a week or more" : "terms you've recalled well over a week or more"} />
      </div>

      <div className="mb-6 flex flex-wrap gap-2 border-b border-stone-200 pb-3">
        {([["cards", "Flashcards"], ["drills", "Drills"], ["progress", "Progress"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={cx("rounded-lg px-4 py-2 text-sm font-semibold", tab === k ? "bg-ink text-white" : "bg-white ring-1 ring-stone-200 hover:bg-stone-100")}>{l}</button>
        ))}
      </div>

      {tab === "cards" && (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="space-y-5 rounded-2xl border border-stone-200 bg-white p-5">
            <div className="text-sm font-semibold uppercase tracking-wider text-stone-500">First choose what to cover</div>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="font-semibold">Which topics?</div>
                <span className="flex gap-3 text-sm">
                  <button onClick={() => changeSettings({ ...settings, topics: TOPIC_ORDER, aids: true })} className="font-semibold text-kowhai-700 hover:underline">Select all</button>
                  <button onClick={() => changeSettings({ ...settings, topics: [], aids: false })} className="font-semibold text-stone-500 hover:underline">Clear</button>
                </span>
              </div>
              <p className="text-sm text-stone-500">Tap a topic to add or remove it. The count is how many cards it has at the levels picked below.</p>
              {settings.parts.length < allParts && (
                <p className="mt-2 rounded-lg bg-sky-50 px-3 py-2 text-sm">
                  Only terms from {settings.parts.length === 1 ? `Part ${PARTS[settings.parts[0]]}` : `Parts ${settings.parts.join(", ")}`}.{" "}
                  <button onClick={() => changeSettings({ ...settings, parts: partNums })} className="font-semibold underline">Show every Part</button>
                </p>
              )}
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {TOPIC_ORDER.map((t) => {
                  const n = GLOSSARY.filter((e) => e.category === t && settings.parts.includes(e.part) && settings.levels.includes(e.level)).length;
                  const on = settings.topics.includes(t);
                  return (
                    <TopicTile key={t} on={on} title={TOPICS[t].title} about={TOPICS[t].about} count={n ? `${n} card${n === 1 ? "" : "s"}` : "none at these levels"}
                      onClick={() => changeSettings({ ...settings, topics: on ? settings.topics.filter((x) => x !== t) : TOPIC_ORDER.filter((x) => x === t || settings.topics.includes(x)) })} />
                  );
                })}
                {MEMORY_AIDS.length > 0 && <TopicTile on={settings.aids} title="Memory aids" about="The short memory hooks (like DEAD CLIC), each as a card of its own."
                  count={`${MEMORY_AIDS.filter((a) => settings.parts.includes(aidPart(a))).length} cards`} onClick={() => changeSettings({ ...settings, aids: !settings.aids })} />}
              </div>
            </div>
            <Field label="Which levels?" hint="Start with Essential: the terms to know cold.">
              {(Object.keys(LEVELS) as Level[]).map((l) => <button key={l} {...chipProps(settings.levels.includes(l))} onClick={() => changeSettings({ ...settings, levels: toggle(settings.levels, l) })}>{LEVELS[l]}</button>)}
            </Field>
            <Field label="Which way round?" hint="Meaning → term is harder: try it once a term is known.">
              {([["forward", "Term → meaning"], ["reverse", "Meaning → term"], ["both", "Both"]] as const).map(([d, l]) => <button key={d} {...chipProps(settings.dir === d)} onClick={() => changeSettings({ ...settings, dir: d })}>{l}</button>)}
            </Field>
          </div>
          <div className="space-y-4">
            <div className="text-sm font-semibold uppercase tracking-wider text-stone-500">Then choose: study or test?</div>
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="text-lg font-bold">Study</div>
              <p className="mt-1 text-sm text-stone-600">Read through the cards you picked, one at a time, topic by topic: the term, then flip for its meaning, {deck.exampleWords} and the common mistake. Nothing is marked. Good for a first look, or a refresher before a test.</p>
              <button onClick={() => setBrowse(ids)} disabled={!ids.length} className="mt-3 w-full rounded-xl bg-ink px-5 py-3 font-bold text-white hover:bg-ink/85 disabled:opacity-50">
                {ids.length ? `Study ${ids.length} card${ids.length === 1 ? "" : "s"} →` : "Pick a topic first"}
              </button>
            </div>
            <div className="rounded-2xl border border-kowhai-300 bg-kowhai-50 p-5">
              <div className="text-lg font-bold">Test yourself</div>
              <p className="mt-1 text-sm text-stone-600">Try to remember each answer before you look, then mark how well you did. Cards you know come back less often; ones you forget come back soon. This is what makes it stick.</p>
              <div className="mt-3 space-y-4">
                <Field label="Meaning → term: think it or type it?" hint={settings.dir === "forward" ? "Only for Meaning → term cards (choose that under \"Which way round?\")." : "Typing the term makes you produce it, not just recognise it. It's checked for you; small typos are fine."}>
                  {([[false, "Think it"], [true, "Type it"]] as const).map(([v, l]) => <button key={l} {...chipProps(settings.typed === v)} onClick={() => changeSettings({ ...settings, typed: v })}>{l}</button>)}
                </Field>
                <Field label="Not-seen cards per test" hint="How many cards you haven't seen before join each test, on top of the ones due for review.">
                  {[5, 10, 20, 50].map((n) => <button key={n} {...chipProps(settings.newCount === n)} onClick={() => changeSettings({ ...settings, newCount: n })}>{n}</button>)}
                </Field>
              </div>
              <button onClick={start} disabled={!due.length && !fresh.length} className="mt-4 w-full rounded-xl bg-kowhai-400 px-5 py-3 font-bold text-ink hover:bg-kowhai-300 disabled:opacity-50">
                {!ids.length ? "Pick a topic first" : due.length || fresh.length ? `Test: ${due.length} to review + ${Math.min(settings.newCount, fresh.length)} not seen yet →` : "All tested for today ✓"}
              </button>
            </div>
            <HowItWorks />
          </div>
        </div>
      )}

      {tab === "drills" && (
        <div className="space-y-8">
          <p className="max-w-3xl text-stone-600">{deck.drillsIntro}</p>
          <p className="text-sm text-stone-600"><strong className="num">{DRILLS.filter((d) => isMastered(data, d.key)).length} of {DRILLS.length}</strong> drills mastered: your last set scored {Math.round(MASTERED_SCORE * 100)}% or more, with no missed questions left to fix.</p>
          {deck.exercises.map((x) => (
            <Link key={x.href} href={x.href} className="block rounded-2xl bg-kowhai-50 p-4 ring-1 ring-kowhai-200 hover:ring-kowhai-500">
              <span className="font-bold">{x.title}</span>
              <span className="mt-0.5 block text-sm text-stone-600">{x.blurb}</span>
            </Link>
          ))}
          {Object.keys(DRILL_GROUPS).filter((g) => DRILLS.some((d) => d.group === g)).map((g) => (
            <section key={g}>
              <h3 className="text-lg font-bold">{DRILL_GROUPS[g].title}</h3>
              <p className="mb-3 text-sm text-stone-500">{DRILL_GROUPS[g].blurb}</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {DRILLS.filter((d) => d.group === g).map((d) => {
                  const st = data.drills[d.key];
                  return (
                    <button key={d.key} onClick={() => setRun(drillRun(d.key))} className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 text-left transition hover:border-kowhai-500 hover:shadow-lg">
                                            <span className="mt-2 text-lg font-bold group-hover:underline">{d.title}</span>
                      <span className="mt-1 flex-1 text-sm text-stone-600">{d.blurb}</span>
                      <span className="mt-3 flex items-center justify-between gap-2 text-xs">
                        <span className="rounded-full bg-stone-100 px-2 py-0.5 font-semibold text-stone-500">{PARTS[d.part]}</span>
                        {isMastered(data, d.key)
                          ? <span className="font-semibold text-emerald-700">✓ Mastered</span>
                          : <span className="font-semibold text-kowhai-700">{st ? `Best ${st.best}/${st.total}` : `${d.length ?? 10} questions`}</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === "progress" && (
        <Progress
          data={data}
          today={today}
          settings={settings}
          onImport={(d, raw) => { update(() => d); changeSettings(cleanSettings(raw, settings, deck)); }}
          onDrill={(k) => setRun(drillRun(k))}
          onRetry={() => setRun(retryRun())}
          onTopic={(t) => { changeSettings({ ...settings, parts: partNums, topics: [t], aids: false }); setTab("cards"); }}
          onReset={() => { if (confirm("Reset all study progress? This can't be undone.")) update(() => emptyStudy()); }}
        />
      )}
    </div>
  );
}

function makeDrillRun(DRILL_MAP: StudyDeck["DRILL_MAP"], k: string): Run {
  const d = DRILL_MAP[k];
  return { title: d.title, drill: k, learn: d.learn, items: makeSet(DRILL_MAP, k), again: { label: `New set of ${d.length ?? 10} →`, run: () => makeSet(DRILL_MAP, k) } };
}

function shuffled<T>(xs: T[]) {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function Stat({ label, value, note }: { label: string; value: string | number; note: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4">
      <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">{label}</div>
      <div className="num mt-1 text-2xl font-bold">{value}</div>
      <div className="mt-0.5 text-xs text-stone-500">{note}</div>
    </div>
  );
}

/** F1: one button that always does the right next thing */
function ContinueBox({ inProgress, speed, due, catchUp, items, fresh, howHref, onGo }: { inProgress: SavedRound | null; speed: Pace; due: number; catchUp: number; items: number; fresh: number; howHref: string; onGo: () => void }) {
  const left = inProgress ? inProgress.items.length - inProgress.i : items;
  const text = inProgress
    ? <>You stopped at <strong>{inProgress.i + 1} of {inProgress.items.length}</strong>. Continue picks up from there.</>
    : due > ROUND_SIZE
      ? <>Welcome back. <strong>{due}</strong> reviews are waiting: <strong>{catchUp}</strong> short rounds catch you up, most at risk first. New cards wait until then.</>
      : items === 0
        ? <>You&apos;re all caught up, and there&apos;s nothing new in the cards you&apos;ve chosen. Come back tomorrow, or choose more cards below.</>
        : <>{due > 0 ? <><strong>{due}</strong> review{due === 1 ? "" : "s"} due{fresh ? ", then " : "."}</> : null}{fresh ? <><strong>{fresh}</strong> new{due ? "" : " to learn"}.</> : null}</>;
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-kowhai-50 p-5 ring-1 ring-kowhai-200 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <div className="text-lg font-bold">Continue</div>
        <p className="text-[15px] text-stone-700">{text}{left > 0 && <> About {minutes(left)} min, and you can stop any time.</>}</p>
        {!inProgress && speed === "slower" && <p className="mt-1 text-sm text-stone-600">Fewer new items for now: you&apos;ve remembered under {Math.round(RATE_LOW * 100)}% of your reviews these last two weeks, so the time goes to keeping what you&apos;ve learned. New items pick up again once it recovers.</p>}
        {!inProgress && speed === "faster" && <p className="mt-1 text-sm text-stone-600">Slightly longer rounds with more new items: you&apos;ve remembered over {Math.round(RATE_HIGH * 100)}% of your reviews for four weeks, so you can take on more.</p>}
        <Link href={howHref} className="mt-1 inline-block text-sm font-semibold text-kowhai-700 underline">How to study</Link>
      </div>
      <button onClick={onGo} disabled={left === 0} className="shrink-0 rounded-xl bg-kowhai-400 px-6 py-3 text-lg font-bold text-ink hover:bg-kowhai-300 disabled:opacity-50">Continue →</button>
    </div>
  );
}

function TopicTile({ on, title, about, count, onClick }: { on: boolean; title: string; about: string; count: string; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-pressed={on}
      className={cx("flex flex-col rounded-xl border p-3 text-left transition", on ? "border-kowhai-500 bg-kowhai-50 ring-1 ring-kowhai-500" : "border-stone-200 bg-stone-50 text-stone-500 hover:border-kowhai-500")}>
      <span className="font-bold">{title}</span>
      <span className={cx("mt-1 text-xs leading-snug", on ? "text-stone-700" : "text-stone-500")}>{about}</span>
      <span className={cx("mt-auto pt-1.5 text-xs font-semibold", on ? "text-kowhai-700" : "text-stone-400")}>{on ? "✓ " : ""}{count}</span>
    </button>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="font-semibold">{label}</div>
      {hint && <div className="text-sm text-stone-500">{hint}</div>}
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function HowItWorks() {
  return (
    <div className="rounded-2xl bg-teal-50/70 p-5 text-[15px] leading-relaxed text-stone-700 ring-1 ring-teal-200">
      <div className="text-xs font-semibold uppercase tracking-wider text-teal-700">How testing works</div>
      <ol className="mt-2 list-decimal space-y-2 pl-5">
        <li><strong>Recall first.</strong> You see a term and try to remember what it means <em>before</em> you look. Pulling it out of memory is what makes it stick: much more than re-reading.</li>
        <li><strong>Then check, and be honest.</strong> Mark it <em>Got it</em> or <em>Forgot</em>. Half remembered counts as Forgot.</li>
        <li><strong>Spaced repetition.</strong> Cards you know come back less often (1 day, 3 days, a week, two weeks, a month…). A new card you remember first time skips tomorrow; one remembered on three separate days comes back only every month or two. Cards you forget come back straight away. A term is <strong>known</strong> once you&apos;ve recalled it well for a week or more.</li>
        <li><strong>A little often.</strong> Ten minutes a day beats an hour once a week. Your progress is saved in this browser.</li>
      </ol>
      <p className="mt-3 text-sm">Keys: <kbd className="rounded bg-white px-1.5 ring-1 ring-stone-300">Space</kbd> to show the answer, <kbd className="rounded bg-white px-1.5 ring-1 ring-stone-300">1</kbd> Forgot, <kbd className="rounded bg-white px-1.5 ring-1 ring-stone-300">2</kbd> Got it. With <em>Type it</em> on, type the term and press <kbd className="rounded bg-white px-1.5 ring-1 ring-stone-300">Enter</kbd>.</p>
    </div>
  );
}

/* ───────────── flashcard session ───────────── */

function CardSession({ queue: start, data, today, typed, onGrade, onExit }: { queue: string[]; data: StudyData; today: string; typed: boolean; onGrade: (id: string, g: Grade) => void; onExit: () => void }) {
  const [queue, setQueue] = useState(start);
  const [i, setI] = useState(0);
  const [tally, setTally] = useState({ got: 0, forgot: 0 });
  const top = useToTop<HTMLDivElement>();
  const id = queue[i];
  const grade = (g: Grade) => {
    onGrade(id, g);
    setTally((t) => (g === "again" ? { ...t, forgot: t.forgot + 1 } : { ...t, got: t.got + 1 }));
    if (g === "again") setQueue((q) => [...q, id]); // see it again before the session ends
    setI((n) => n + 1);
    top.current?.scrollIntoView({ block: "start" });
  };

  if (!id) {
    return (
      <div ref={top} className="mx-auto max-w-xl scroll-mt-20 rounded-2xl border border-stone-200 bg-white p-8 text-center">
        <h2 className="mt-2 text-2xl font-bold">Session done</h2>
        <p className="mt-2 text-stone-600">{tally.got + tally.forgot} answers: {tally.got} got, {tally.forgot} forgot.</p>
        <p className="mt-1 text-sm text-stone-500">The cards you forgot come back sooner.</p>
        <button onClick={onExit} className="mt-5 rounded-xl bg-kowhai-400 px-5 py-2.5 font-bold text-ink hover:bg-kowhai-300">Back to study</button>
      </div>
    );
  }

  return (
    <div ref={top} className="mx-auto max-w-3xl min-h-[100dvh] scroll-mt-20">
      <div className="mb-3 flex items-center justify-between text-sm text-stone-500">
        <button onClick={onExit} className="underline">← End session</button>
        <span>{Math.min(i + 1, queue.length)} / {queue.length}</span>
      </div>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-stone-200"><div className="h-full bg-kowhai-400 transition-all" style={{ width: `${(i / queue.length) * 100}%` }} /></div>
      <FlashCard key={`${i}-${id}`} id={id} prev={data.cards[id]} typed={typed} onGrade={grade} />
      <p className="mt-3 text-center text-xs text-stone-500">Due for review on {today} or earlier: {Object.values(data.cards).filter((c) => isDue(c, today)).length} cards in all</p>
    </div>
  );
}

/** every card in the chosen set, one at a time, topic by topic: flip, step back and forward, jump; no marking, so the schedule is untouched */
/** which sidebar group a card belongs to: its glossary topic, or the memory aids */
type CardGroup = Topic | "aids";

function CardBrowser({ ids: given, data, today, onExit }: { ids: string[]; data: StudyData; today: string; onExit: () => void }) {
  const { AID_MAP, GLOSSARY_MAP, AID_GROUPS, TOPICS, maskTerm, GROUP_ORDER, cardGroup, groupLabel, cardName } = useDeck();
  // topic by topic (course order within each), so Next follows the sidebar's groups
  const ids = useMemo(() => [...given].sort((a, b) => GROUP_ORDER.indexOf(cardGroup(a)) - GROUP_ORDER.indexOf(cardGroup(b))), [given, GROUP_ORDER, cardGroup]);
  const [i, setI] = useState(0);
  // groups: one per topic, unless there's only one (then one plain list)
  const groups = useMemo(() => {
    const out: { g: CardGroup; items: { x: string; n: number }[] }[] = [];
    ids.forEach((x, n) => {
      const g = cardGroup(x);
      if (out.at(-1)?.g !== g) out.push({ g, items: [] });
      out.at(-1)!.items.push({ x, n });
    });
    return out;
  }, [ids, cardGroup]);
  const grouped = groups.length > 1;
  const [open, setOpen] = useState<Set<CardGroup>>(new Set());
  const [shown, setShown] = useState(false);
  const id = ids[i];
  const aid = id.startsWith("a:") ? AID_MAP[cardKey(id)] : undefined;
  const e = !aid ? GLOSSARY_MAP[cardKey(id)] : undefined;
  const reverse = id.startsWith("r:");
  const go = useCallback((n: number) => { setI(Math.max(0, Math.min(ids.length - 1, n))); setShown(false); }, [ids.length]);
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if ((ev.key === " " || ev.key === "Enter") && pageKey(ev, true)) { ev.preventDefault(); setShown((v) => !v); }
      if (ev.key === "ArrowRight" && pageKey(ev)) go(i + 1);
      if (ev.key === "ArrowLeft" && pageKey(ev)) go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go]);
  // moving into a topic opens it and closes the rest (any can still be opened by hand)
  const g = cardGroup(id);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- follow the reader into the next group
  useEffect(() => { setOpen(new Set([g])); }, [g]);
  const toggleGroup = (k: CardGroup) => setOpen((o) => { const s2 = new Set(o); if (s2.has(k)) s2.delete(k); else s2.add(k); return s2; });
  const c = data.cards[id];
  // where this card stands in your reviews
  const status = !c ? "Not seen yet" : isKnown(c) ? "Seen · known" : isDue(c, today) ? "Seen · due for review" : "Seen · learning";
  // keep the current card visible in the sidebar list (scrolls the list only, not the page)
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ul = list.current, li = ul?.querySelector<HTMLElement>(`[data-n="${i}"]`);
    if (!ul || !li) return;
    if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop - 8;
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight + 8;
  }, [i, ids, open]);
  const dot = (x: string) => { const k = data.cards[x]; return !k ? "bg-stone-300" : isKnown(k) ? "bg-emerald-500" : "bg-kowhai-400"; };
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-stone-500">
        <button onClick={onExit} className="underline">← Back to study</button>
        <span className="flex flex-wrap items-center gap-3">
          <span className="hidden lg:inline">Card {i + 1} of {ids.length}</span>
          <label className="flex items-center gap-1 lg:hidden">Card
            <select aria-label="Jump to a card" value={i} onChange={(ev) => go(Number(ev.target.value))} className="max-w-48 rounded border border-stone-300 bg-white px-1 py-0.5">
              {grouped
                ? groups.map(({ g: k, items }) => <optgroup key={k} label={groupLabel(k)}>{items.map(({ x, n }) => <option key={x} value={n}>{n + 1}. {cardName(x)}{x.startsWith("r:") ? " (meaning → term)" : ""}</option>)}</optgroup>)
                : ids.map((x, n) => <option key={x} value={n}>{n + 1}. {cardName(x)}{x.startsWith("r:") ? " (meaning → term)" : ""}</option>)}
            </select>
            of {ids.length}
          </label>
        </span>
      </div>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-stone-200"><div className="h-full bg-teal-500 transition-all" style={{ width: `${((i + 1) / ids.length) * 100}%` }} /></div>

      <div className="lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start lg:gap-6">
      <nav aria-label="Cards" className="sticky top-4 hidden rounded-2xl border border-stone-200 bg-white lg:block">
        <div className="border-b border-stone-100 px-3 py-2 text-xs text-stone-500">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-stone-300" />not seen
          <span className="ml-3 mr-2 inline-block h-2 w-2 rounded-full bg-kowhai-400" />learning
          <span className="ml-3 mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500" />known
        </div>
        <ol ref={list} className="relative max-h-[calc(100vh-7rem)] overflow-y-auto p-1.5">
          {grouped
            ? groups.map(({ g: k, items }) => {
                const isOpen = open.has(k);
                const known = items.filter(({ x }) => isKnown(data.cards[x])).length;
                return (
                  <li key={k} className="mb-1">
                    <button onClick={() => toggleGroup(k)} aria-expanded={isOpen}
                      className={cx("flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-semibold hover:bg-stone-100", k === g && !isOpen && "bg-kowhai-50")}>
                      <span className={cx("w-3 shrink-0 text-xs text-stone-400 transition", isOpen && "rotate-90")}>▶</span>
                      <span className="min-w-0 flex-1 truncate">{groupLabel(k)}</span>
                      <span className="num shrink-0 text-xs font-normal text-stone-500">{known ? `${known}/` : ""}{items.length}</span>
                    </button>
                    {isOpen && <ol className="ml-3 border-l border-stone-100 pl-1">{items.map(({ x, n }) => <CardRow key={x} x={x} n={n} on={n === i} dot={dot(x)} go={go} />)}</ol>}
                  </li>
                );
              })
            : ids.map((x, n) => <CardRow key={x} x={x} n={n} on={n === i} dot={dot(x)} go={go} />)}
        </ol>
      </nav>
      <div className="w-full">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap justify-end gap-2 text-xs font-semibold">
          <span className="rounded-full bg-stone-100 px-2 py-0.5 text-stone-500">{aid ? AID_GROUPS[aid.group].title : `${TOPICS[e!.category].title}`}</span>
          <span className={cx("rounded-full px-2 py-0.5", aid ? "bg-teal-100 text-teal-700" : "bg-kowhai-100 text-kowhai-700")}>{aid ? "Memory aid" : LEVELS[e!.level]}</span>
          <span className="rounded-full bg-stone-100 px-2 py-0.5 text-stone-500">{status}</span>
        </div>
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
        {shown ? (
          <div className="mt-6 border-t border-stone-200 pt-5">
            {aid ? <MemoryAid k={aid.key} className="my-0" /> : <CardBack e={e!} reverse={reverse} />}
          </div>
        ) : (
          <button onClick={() => setShown(true)} className="mt-8 w-full rounded-xl bg-ink px-5 py-3 font-bold text-white hover:bg-ink/85">Show answer <span className="font-normal text-stone-400">(Space)</span></button>
        )}
      </div>
      <div className="mt-4 flex justify-between gap-3">
        <button onClick={() => go(i - 1)} disabled={i === 0} className="rounded-xl px-5 py-2.5 font-semibold ring-1 ring-stone-300 hover:bg-stone-100 disabled:opacity-40">← Previous</button>
        <button onClick={() => go(i + 1)} disabled={i === ids.length - 1} className="rounded-xl bg-kowhai-400 px-5 py-2.5 font-bold text-ink hover:bg-kowhai-300 disabled:opacity-40">Next →</button>
      </div>
      <p className="mt-3 text-center text-xs text-stone-500">Studying doesn&apos;t mark anything. To make cards stick, try to recall each one before you show the answer, then test yourself. Keys: Space to flip, ← → to move.</p>
      </div>
      </div>
    </div>
  );
}

function CardRow({ x, n, on, dot, go }: { x: string; n: number; on: boolean; dot: string; go: (n: number) => void }) {
  const { cardName } = useDeck();
  return (
    <li data-n={n}>
      <button onClick={() => go(n)} aria-current={on ? "true" : undefined}
        className={cx("flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm", on ? "bg-ink font-semibold text-white" : "text-stone-700 hover:bg-stone-100")}>
        <span className="num w-6 shrink-0 text-right text-xs text-stone-400">{n + 1}</span>
        <span className={cx("h-2 w-2 shrink-0 rounded-full", dot)} />
        <span className="min-w-0 truncate">{cardName(x)}{x.startsWith("r:") ? " ↩" : ""}</span>
      </button>
    </li>
  );
}

/* ───────────── progress ───────────── */

interface ProgressProps {
  data: StudyData;
  today: string;
  settings: Settings;
  onImport: (d: StudyData, settings?: Record<string, unknown>) => void;
  onDrill: (k: string) => void;
  onRetry: () => void;
  onTopic: (t: Topic) => void;
  onReset: () => void;
}

function Progress({ data, today, settings, onImport, onDrill, onRetry, onTopic, onReset }: ProgressProps) {
  const { AID_MAP, GLOSSARY_MAP, GLOSSARY, MEMORY_AIDS, DRILLS, DRILL_MAP, TOPICS, TOPIC_ORDER, cardName } = useDeck();
  const missed = Object.values(data.missed).filter((m) => DRILL_MAP[m.drill]);
  const missedBy = missed.reduce<Record<string, number>>((acc, m) => ({ ...acc, [m.drill]: (acc[m.drill] ?? 0) + 1 }), {});
  // weakest drills: the lowest last score, then the most questions still to fix
  const weakDrills = DRILLS.filter((d) => data.drills[d.key] || missedBy[d.key])
    .map((d) => { const st = data.drills[d.key]; return { d, pct: st ? st.last / st.total : 1, open: missedBy[d.key] ?? 0 }; })
    .filter((x) => x.pct < MASTERED_SCORE || x.open > 0)
    .sort((a, b) => a.pct - b.pct || b.open - a.open)
    .slice(0, 6);
  // weakest cards: forgotten most often, then still in the lowest box
  const weakCards = Object.entries(data.cards)
    .filter(([id, c]) => (c.lapses > 0 || (c.reps > 1 && c.box <= 1)) && (id.startsWith("a:") ? AID_MAP[cardKey(id)] : GLOSSARY_MAP[cardKey(id)]))
    .sort(([, a], [, b]) => b.lapses - a.lapses || a.box - b.box)
    .slice(0, 10);
  const aidsKnown = MEMORY_AIDS.filter((a) => isKnown(data.cards[`a:${a.key}`])).length;
  return (
    <div className="space-y-6">
      <Working data={data} today={today} />
      <div className="rounded-2xl border border-stone-200 bg-white p-5">
        <h3 className="font-bold">Your weakest topics</h3>
        <p className="text-sm text-stone-500">Where you slip most. You don&apos;t have to act on this: Continue already brings these back first.</p>
        {!weakDrills.length && !weakCards.length ? (
          <p className="mt-3 text-[15px] text-stone-600">Nothing yet. Try a few drills and flashcards, and the ones that trip you up will show here.</p>
        ) : (
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <div>
              <div className="text-sm font-semibold text-stone-600">Drills</div>
              {weakDrills.length ? (
                <ul className="mt-2 space-y-2">
                  {weakDrills.map(({ d, pct, open }) => (
                    <li key={d.key} className="flex items-center gap-3 text-sm">
                      <span className="min-w-0 flex-1">{d.title}<span className="block text-xs text-stone-500">{data.drills[d.key] ? `Last score ${Math.round(pct * 100)}%` : "Not finished yet"}{open ? ` · ${open} missed question${open === 1 ? "" : "s"} to fix` : ""}</span></span>
                      <button onClick={() => onDrill(d.key)} className="shrink-0 rounded-lg bg-white px-3 py-1.5 font-semibold ring-1 ring-stone-300 hover:bg-stone-100">Practise</button>
                    </li>
                  ))}
                </ul>
              ) : <p className="mt-2 text-sm text-stone-500">All your drill scores are 80% or more.</p>}
            </div>
            <div>
              <div className="text-sm font-semibold text-stone-600">Cards you keep forgetting</div>
              {weakCards.length ? (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {weakCards.map(([id, c]) => (
                    <li key={id} className="rounded-full bg-rose-50 px-3 py-1 text-sm text-rose-900 ring-1 ring-rose-200">{cardName(id)}{id.startsWith("r:") ? " (meaning → term)" : ""}{c.lapses ? <span className="text-rose-600"> · forgot {c.lapses}×</span> : null}</li>
                  ))}
                </ul>
              ) : <p className="mt-2 text-sm text-stone-500">None so far.</p>}
            </div>
          </div>
        )}
        {missed.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-4 text-sm">
            <span className="flex-1 text-stone-600"><strong>{missed.length}</strong> missed question{missed.length === 1 ? "" : "s"} saved, {missed.filter((m) => m.state.due <= today).length} due today. Each one comes back until you get it right twice.</span>
            <button onClick={onRetry} className="rounded-lg bg-kowhai-400 px-3 py-1.5 font-bold text-ink hover:bg-kowhai-300">Retry them now</button>
          </div>
        )}
      </div>
      <div className="rounded-2xl border border-stone-200 bg-white p-5">
        <h3 className="font-bold">Terms by topic</h3>
        <p className="text-sm text-stone-500"><span className="font-semibold text-emerald-700">Known</span>: recalled well for a week or more · <span className="font-semibold text-kowhai-700">Learning</span>: seen, not yet known · <span className="font-semibold text-stone-500">Not seen</span>: not studied yet (term → meaning cards)</p>
        <div className="mt-4 space-y-4">
          {TOPIC_ORDER.map((t) => (
            <div key={t}>
              <div className="mb-1 text-sm font-semibold">{TOPICS[t].title}</div>
              {(["essential", "working", "reference"] as Level[]).map((l) => {
                const terms = GLOSSARY.filter((e) => e.category === t && e.level === l);
                if (!terms.length) return null;
                const states = terms.map((e) => data.cards[`f:${e.key}`]);
                const kn = states.filter((c) => c && c.box >= KNOWN_BOX).length;
                const learning = states.filter((c) => c && c.box < KNOWN_BOX).length;
                return (
                  <div key={l} className="mb-1.5 grid grid-cols-[8.5rem_minmax(0,1fr)_4.5rem] items-center gap-3 text-sm">
                    <span className="text-stone-600">{LEVELS[l]}</span>
                    <span className="flex h-3 overflow-hidden rounded-full bg-stone-200">
                      <span className="bg-emerald-500" style={{ width: `${(kn / terms.length) * 100}%` }} />
                      <span className="bg-kowhai-400" style={{ width: `${(learning / terms.length) * 100}%` }} />
                    </span>
                    <span className="num text-right text-stone-600">{kn}/{terms.length}</span>
                  </div>
                );
              })}
              <button onClick={() => onTopic(t)} className="text-xs font-semibold text-kowhai-700 underline">Study just this topic</button>
            </div>
          ))}
          {MEMORY_AIDS.length > 0 && <div className="grid grid-cols-[8.5rem_minmax(0,1fr)_4.5rem] items-center gap-3 border-t border-stone-100 pt-3 text-sm">
            <span className="text-stone-600">Memory aids</span>
            <span className="flex h-3 overflow-hidden rounded-full bg-stone-200"><span className="bg-emerald-500" style={{ width: `${(aidsKnown / MEMORY_AIDS.length) * 100}%` }} /></span>
            <span className="num text-right text-stone-600">{aidsKnown}/{MEMORY_AIDS.length}</span>
          </div>}
        </div>
      </div>
      <div className="rounded-2xl border border-stone-200 bg-white p-5">
        <h3 className="font-bold">Drills</h3>
        <p className="text-sm text-stone-500"><strong className="num text-emerald-700">{DRILLS.filter((d) => isMastered(data, d.key)).length} of {DRILLS.length} mastered</strong>: last set {Math.round(MASTERED_SCORE * 100)}% or more and no missed questions left. Drills don&apos;t change the flashcard <em>Known</em> count, which is about recalling terms over time.</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[28rem] text-sm">
            <thead><tr className="border-b border-stone-200 text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1">Drill</th><th className="py-1 text-right">Tries</th><th className="py-1 text-right">Best</th><th className="py-1 text-right">Last</th></tr></thead>
            <tbody>
              {DRILLS.map((d) => {
                const st = data.drills[d.key];
                return (
                  <tr key={d.key} className="border-b border-stone-100">
                    <td className="py-1.5">{d.title}{isMastered(data, d.key) && <span className="ml-1.5 text-xs font-semibold text-emerald-700">✓ Mastered</span>}</td>
                    <td className="num py-1.5 text-right">{st?.attempts ?? 0}</td>
                    <td className="num py-1.5 text-right">{st ? `${st.best}/${st.total}` : "–"}</td>
                    <td className="num py-1.5 text-right">{st ? `${st.last}/${st.total}` : "–"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <SaveProgress data={data} today={today} settings={settings} onImport={onImport} onReset={onReset} />
    </div>
  );
}

/* ───────────── export / import ───────────── */

function SaveProgress({ data, today, settings, onImport, onReset }: { data: StudyData; today: string; settings: Settings; onImport: ProgressProps["onImport"]; onReset: () => void }) {
  const deck = useDeck();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const n = (x: object, one: string, many: string) => { const k = Object.keys(x).length; return `${k} ${k === 1 ? one : many}`; };
  const counts = (d: StudyData) => `${n(d.cards, "card", "cards")}, ${n(d.drills, "drill score", "drill scores")}, ${n(d.missed, "missed question", "missed questions")}`;

  const download = () => {
    const blob = new Blob([exportStudy(data, settings, deck.course)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${deck.fileName}-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg({ ok: true, text: `Saved ${counts(data)} to ${deck.fileName}-${today}.json.` });
  };

  const load = async (f: File | undefined) => {
    if (!f) return;
    const res = parseImport(await f.text(), deck.course);
    if (file.current) file.current.value = "";
    if ("error" in res) { setMsg({ ok: false, text: res.error }); return; }
    if (!confirm(`Replace the progress in this browser with the file's (${counts(res.study)})? Your current progress will be lost unless you've exported it.`)) return;
    onImport(res.study, res.settings);
    setMsg({ ok: true, text: `Imported ${counts(res.study)}.` });
  };

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="font-bold">Keep your progress</h3>
      <p className="mt-1 text-sm text-stone-500">Progress is saved in this browser only, and clearing your browser data clears it. Export it to a file to keep a copy or carry it to another device or browser, then import it there.</p>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <button onClick={download} className="rounded-lg bg-ink px-3 py-1.5 font-semibold text-white hover:bg-ink/85">⬇ Export progress</button>
        <button onClick={() => file.current?.click()} className="rounded-lg px-3 py-1.5 font-semibold ring-1 ring-stone-300 hover:bg-stone-100">⬆ Import progress…</button>
        <input ref={file} type="file" accept="application/json,.json" className="hidden" onChange={(e) => load(e.target.files?.[0])} aria-label="Progress file to import" />
        <button onClick={onReset} className="rounded-lg border border-rose-300 px-3 py-1.5 font-semibold text-rose-700 hover:bg-rose-50 sm:ml-auto">Reset progress</button>
      </div>
      {msg && <p role="status" className={cx("mt-3 text-sm font-medium", msg.ok ? "text-emerald-700" : "text-rose-700")}>{msg.ok ? "✓ " : "✗ "}{msg.text}</p>}
    </div>
  );
}

/**
 * Is it working? (docs/STUDY-GUIDE.md, L2, L4, L7): the remembering rate, what's still remembered after a week,
 * a month and three months, and a quiet right / wrong tally for every card.
 */
function Working({ data, today }: { data: StudyData; today: string }) {
  const { cardName, AID_MAP, GLOSSARY_MAP } = useDeck();
  const [sort, setSort] = useState<"wrong" | "name">("wrong");
  const r = rememberingRate(data, today);
  const later = ([[7, "1 week"], [30, "1 month"], [90, "3 months"]] as const).map(([days, label]) => ({ label, ...stillRemembered(data.cards, today, days) }));
  const tally = Object.entries(data.cards)
    .filter(([id, c]) => (c.right ?? 0) + (c.wrong ?? 0) > 0 && (id.startsWith("a:") ? AID_MAP[cardKey(id)] : GLOSSARY_MAP[cardKey(id)]))
    .map(([id, c]) => ({ id, name: `${cardName(id)}${id.startsWith("r:") ? " (meaning → term)" : ""}`, right: c.right ?? 0, wrong: c.wrong ?? 0 }))
    .sort((a, b) => (sort === "wrong" ? b.wrong - a.wrong || a.right - b.right : 0) || a.name.localeCompare(b.name));
  const enough = r.due >= PACE_MIN / 2;
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="font-bold">Is it working?</h3>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div>
          <div className="text-sm font-semibold text-stone-600">Your remembering rate (last 30 days)</div>
          <div className="num mt-1 text-3xl font-bold">{enough && r.rate !== null ? `${Math.round(r.rate * 100)}%` : "–"}</div>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">
            {enough
              ? <>Of the <strong>{r.due}</strong> reviews that were due, you remembered <strong>{r.right}</strong>. </>
              : <>Not enough reviews yet: it shows after {PACE_MIN / 2} (you&apos;ve done {r.due}). </>}
            This is the honest test of whether the method works: recall when it was due, not how familiar things feel. About {Math.round(RATE_LOW * 100)}–{Math.round(RATE_HIGH * 100)}% is healthy. Under 100% is the point: a little forgetting means the gaps are long enough to do their job. (Apps often aim for 90%; that&apos;s a convention, not a research result.)
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold text-stone-600">Still remembered after…</div>
          <ul className="mt-2 space-y-1.5 text-sm">
            {later.map((x) => (
              <li key={x.label} className="flex justify-between gap-3 border-b border-stone-100 pb-1.5">
                <span>{x.label}</span>
                <span className="num font-semibold">{x.n ? `${x.ok} of ${x.n} (${Math.round((x.ok / x.n) * 100)}%)` : <span className="font-normal text-stone-400">not yet</span>}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs leading-relaxed text-stone-500">Cards you first remembered that long ago, and were asked again at least that long after: how many you got right the last time. This is the proof that studying now still counts later.</p>
        </div>
      </div>
      <details className="mt-4 border-t border-stone-100 pt-3 text-sm">
        <summary className="cursor-pointer font-semibold text-stone-600 hover:underline">Every card: right and wrong ({tally.length})</summary>
        {tally.length ? (
          <>
            <div className="mt-2 flex gap-2 text-xs">
              <span className="text-stone-500">Sort:</span>
              {([["wrong", "Most wrong"], ["name", "A–Z"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => setSort(k)} aria-pressed={sort === k} className={cx("rounded px-2 py-0.5 font-semibold", sort === k ? "bg-ink text-white" : "ring-1 ring-stone-300")}>{l}</button>
              ))}
            </div>
            <table className="mt-2 w-full text-sm">
              <thead><tr className="text-left text-xs uppercase tracking-wider text-stone-500"><th className="py-1">Card</th><th className="py-1 text-right">Right</th><th className="py-1 text-right">Wrong</th></tr></thead>
              <tbody>{tally.map((t) => <tr key={t.id} className="border-t border-stone-100"><td className="py-1 pr-2">{t.name}</td><td className="num py-1 text-right text-emerald-700">{t.right}</td><td className="num py-1 text-right text-rose-700">{t.wrong}</td></tr>)}</tbody>
            </table>
          </>
        ) : <p className="mt-2 text-stone-500">No answers counted yet. Counting started on 3 December 2026.</p>}
      </details>
    </div>
  );
}
