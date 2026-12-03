import { describe, expect, it } from "vitest";
import { addReady, advance, buildRound, checkDue, checkPlan, loadRound, mixAcrossParts, minutes, newRound, risk, roundDone, roundLine, type RoundInput } from "@/lib/study/round";
import { emptyStudy, type CardState } from "@/lib/study/srs";

const T = "2026-12-10";
const card = (box: number, due: string, lapses = 0): CardState => ({ box, due, reps: 1, lapses });
const ids = Array.from({ length: 30 }, (_, n) => `f:t${n}`);
const base = (over: Partial<RoundInput> = {}): RoundInput => ({
  cardIds: ids, data: emptyStudy(), today: T, ready: {}, newQuestions: [], drillExists: () => true, ...over,
});

describe("building a round", () => {
  it("a first round is 10 new cards in course order", () => {
    const r = buildRound(base());
    expect(r.items.map((x) => x.kind === "card" && x.id)).toEqual(ids.slice(0, 10));
    expect(r.items.every((x) => !x.review)).toBe(true);
    expect(r.dueTotal).toBe(0);
  });

  it("due reviews come first, most at risk first, then new items fill the rest", () => {
    const data = { ...emptyStudy(), cards: { "f:t5": card(4, T), "f:t6": card(1, "2026-12-01", 2), "f:t7": card(3, "2026-12-20") } };
    const r = buildRound(base({ data }));
    expect(r.items.slice(0, 2)).toEqual([{ kind: "card", id: "f:t6", review: true }, { kind: "card", id: "f:t5", review: true }]);
    expect(r.items).toHaveLength(10);
    expect(r.items.some((x) => x.kind === "card" && x.id === "f:t7")).toBe(false); // not due yet
  });

  it("missed drill questions that are due count as reviews; removed drills are skipped", () => {
    const data = { ...emptyStudy(), missed: { "d1:5": { drill: "d1", seed: 5, state: card(1, T) }, "gone:1": { drill: "gone", seed: 1, state: card(1, T) } } };
    const r = buildRound(base({ data, drillExists: (k) => k !== "gone" }));
    expect(r.items[0]).toEqual({ kind: "q", drill: "d1", seed: 5, review: true });
    expect(r.dueTotal).toBe(1);
  });

  it("catching up: a backlog fills the round with reviews and pauses new items", () => {
    const cards = Object.fromEntries(ids.slice(0, 25).map((id) => [id, card(2, "2026-12-01")]));
    const r = buildRound(base({ data: { ...emptyStudy(), cards } }));
    expect(r.items).toHaveLength(10);
    expect(r.items.every((x) => x.review)).toBe(true);
    expect(r.dueTotal).toBe(25);
    expect(r.catchUpRounds).toBe(3);
  });

  it("cards from opened lessons come before the rest of the new cards", () => {
    const r = buildRound(base({ ready: { "f:t20": T, "f:t21": T } }));
    expect(r.items.slice(0, 2).map((x) => x.kind === "card" && x.id)).toEqual(["f:t20", "f:t21"]);
  });

  it("new drill questions take up to half the new slots, alternating with cards", () => {
    const newQuestions = Array.from({ length: 8 }, (_, n) => ({ drill: `d${n}`, seed: n }));
    const r = buildRound(base({ newQuestions }));
    expect(r.items.filter((x) => x.kind === "q")).toHaveLength(5);
    expect(r.items.map((x) => x.kind)).toEqual(["card", "q", "card", "q", "card", "q", "card", "q", "card", "q"]);
  });

  it("with no new cards left, questions fill the slots", () => {
    const cards = Object.fromEntries(ids.map((id) => [id, card(3, "2027-01-01")]));
    const newQuestions = Array.from({ length: 12 }, (_, n) => ({ drill: `d${n}`, seed: n }));
    const r = buildRound(base({ data: { ...emptyStudy(), cards }, newQuestions }));
    expect(r.items).toHaveLength(10);
    expect(r.items.every((x) => x.kind === "q")).toBe(true);
  });

  it("risk: a lower box, more lapses and a longer overdue gap all rank higher", () => {
    expect(risk(card(1, T), T)).toBeGreaterThan(risk(card(4, T), T));
    expect(risk(card(2, T, 3), T)).toBeGreaterThan(risk(card(2, T), T));
    expect(risk(card(2, "2026-11-20"), T)).toBeGreaterThan(risk(card(2, T), T));
  });
});

describe("playing a round", () => {
  const items = [
    { kind: "card" as const, id: "f:a", review: true },
    { kind: "q" as const, drill: "d", seed: 1, review: true },
    { kind: "card" as const, id: "f:b", review: false },
  ];

  it("counts reviews, remembered and new, and ends", () => {
    let r = newRound(items, T);
    r = advance(r, true);
    r = advance(r, false);
    r = advance(r, true);
    expect(roundDone(r)).toBe(true);
    expect([r.reviewed, r.remembered, r.learned]).toEqual([2, 1, 1]);
    expect(roundLine(r)).toBe("2 reviewed, 1 remembered · 1 new.");
  });

  it("a forgotten card comes back once at the end; a missed question doesn't", () => {
    let r = newRound(items, T);
    r = advance(r, false);
    expect(r.items).toHaveLength(4);
    expect(r.items[3]).toEqual({ kind: "card", id: "f:a", review: false });
    r = advance(r, false);
    expect(r.items).toHaveLength(4);
  });

  it("resumes from a saved round, and ignores a damaged one", () => {
    const r = advance(newRound(items, T), true);
    expect(loadRound(JSON.stringify(r))).toEqual(r);
    expect(loadRound("{oops")).toBeNull();
    expect(loadRound(JSON.stringify({ i: 1 }))).toBeNull();
  });

  it("shows about how long it takes", () => {
    expect(minutes(10)).toBe(5);
    expect(minutes(1)).toBe(1);
  });
});

describe("the ready list", () => {
  it("adds new ids, keeps the first date, and drops entries over 60 days old", () => {
    const r = addReady({ "f:old": "2026-09-01", "f:a": "2026-12-01" }, ["f:a", "f:b"], T);
    expect(r).toEqual({ "f:a": "2026-12-01", "f:b": T });
  });
});

describe("mixing and Part checks", () => {
  const d = (key: string, part: number, group = "classify") => ({ key, part, group });
  it("deals sort-it and work-it-out drills one Part at a time; other drills follow", () => {
    const out = mixAcrossParts([d("a1", 1), d("a2", 1), d("a3", 1, "record"), d("b1", 2, "calculate"), d("c1", 3)]);
    expect(out.map((x) => x.key)).toEqual(["a1", "b1", "c1", "a2", "a3"]);
  });
  it("with one Part, nothing changes", () => {
    const xs = [d("a2", 1), d("a1", 1)];
    expect(mixAcrossParts(xs)).toBe(xs);
  });
  it("a check spreads 10 questions over the Part's drills", () => {
    expect(checkPlan(["x", "y", "z"])).toEqual(["x", "y", "z", "x", "y", "z", "x", "y", "z", "x"]);
    expect(checkPlan([])).toEqual([]);
  });
  it("offers a check once a Part's drills are all opened, until it's passed", () => {
    const parts = [{ part: 1, drills: ["x", "y"] }, { part: 2, drills: ["z"] }];
    const done = (k: string) => k !== "y";
    expect(checkDue(parts, done, {}, T, 0.8)).toBe(2);
    expect(checkDue(parts, () => true, {}, T, 0.8)).toBe(1);
    expect(checkDue(parts, () => true, { 1: { score: 8, total: 10, when: "2026-12-01" } }, T, 0.8)).toBe(2);
    expect(checkDue(parts, () => true, { 1: { score: 5, total: 10, when: T } }, T, 0.8)).toBe(2);
    expect(checkDue(parts, () => true, { 1: { score: 5, total: 10, when: "2026-12-09" } }, T, 0.8)).toBe(1);
  });
});
