import { describe, expect, it } from "vitest";
import { emptyStudy, gradeCard, pace, recordAnswer, rememberingRate, schedule, stillRemembered, type StudyData } from "@/lib/study/srs";
import { buildRound } from "@/lib/study/round";

const T = "2026-12-10";
const logOf = (days: Record<string, [number, number]>): StudyData => ({ ...emptyStudy(), log: days });

describe("remembering rate (L2)", () => {
  it("counts only reviews that were due, once a day, and keeps a quiet tally (L7)", () => {
    let d = gradeCard(emptyStudy(), "f:a", "good", "2026-12-01"); // new: not a review
    expect(d.log).toBeUndefined();
    expect(gradeCard(d, "f:a", "good", "2026-12-02").log).toBeUndefined(); // not due until the 4th
    d = gradeCard(d, "f:a", "again", "2026-12-04"); // due: forgotten
    d = gradeCard(d, "f:a", "good", "2026-12-04"); // again in the same round: not counted twice
    expect(d.log).toEqual({ "2026-12-04": [1, 0] });
    expect(d.cards["f:a"]).toMatchObject({ right: 2, wrong: 1, firstRight: "2026-12-01", seen: "2026-12-04", ok: true });
    expect(rememberingRate(d, "2026-12-04")).toEqual({ due: 1, right: 0, rate: 0 });
  });

  it("counts due missed questions too", () => {
    let d = recordAnswer(emptyStudy(), "x", 1, false, "2026-12-01");
    d = recordAnswer(d, "x", 1, true, "2026-12-02");
    expect(d.log).toEqual({ "2026-12-02": [1, 1] });
  });

  it("only counts the last 30 days", () => {
    const r = rememberingRate(logOf({ "2026-11-01": [10, 0], "2026-12-01": [10, 9], [T]: [10, 8] }), T);
    expect(r).toEqual({ due: 20, right: 17, rate: 0.85 });
  });
});

describe("it adjusts itself (L3)", () => {
  it("slower under 80% over two weeks, faster over 95% across four, otherwise normal", () => {
    expect(pace(logOf({ [T]: [30, 20] }), T)).toBe("slower");
    expect(pace(logOf({ [T]: [10, 5] }), T)).toBe("normal"); // too few to judge
    expect(pace(logOf({ "2026-11-20": [40, 40], [T]: [30, 29] }), T)).toBe("faster");
    expect(pace(logOf({ [T]: [30, 27] }), T)).toBe("normal");
  });
  it("a lower new-item cap leaves reviews alone and takes fewer new cards", () => {
    const ids = Array.from({ length: 20 }, (_, n) => `f:t${n}`);
    const r = buildRound({ cardIds: ids, data: emptyStudy(), today: T, ready: {}, newQuestions: [], drillExists: () => true, newCap: 2 });
    expect(r.items).toHaveLength(2);
  });
});

describe("still remembered after… (L4)", () => {
  it("counts cards first remembered long enough ago and asked again at least that long after", () => {
    const a = schedule(undefined, "good", "2026-10-01");
    const cards = {
      a: schedule(a, "good", "2026-11-15"), // 45 days later, right
      b: schedule(schedule(undefined, "good", "2026-10-01"), "again", "2026-10-20"), // 19 days later, forgot
      c: schedule(undefined, "good", "2026-12-08"), // too recent
    };
    expect(stillRemembered(cards, T, 7)).toEqual({ n: 2, ok: 1 });
    expect(stillRemembered(cards, T, 30)).toEqual({ n: 1, ok: 1 });
    expect(stillRemembered(cards, T, 90)).toEqual({ n: 0, ok: 0 });
  });
});
