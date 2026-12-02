import { describe, expect, it } from "vitest";
import { ALL_TOPICS, LATER_PARTS, PARTS, claimProblems, topicHref } from "@/data/finance/course";
import { SOURCES } from "@/data/finance/sources";
import { FIN_GLOSSARY, FIN_TERM_MAP } from "@/data/finance/glossary";
import { FIN_DRILLS, FIN_DRILL_MAP } from "@/data/finance/drills";
import * as K from "@/data/finance/kowhai";
import { WAIT, tornado } from "@/data/finance/investment";
import * as R from "@/data/finance/risk";
import * as Bw from "@/data/finance/borrowing";
import { BONDS, CASH, FIRST_YEAR, LAST_YEAR, SHARES } from "@/data/finance/returns";
import * as T from "@/lib/finance/tvm";
import { GLOSSARY_MAP } from "@/data/glossary";
import { ECON_TERM_MAP } from "@/data/economics/glossary";
import { MGMT_TERM_MAP } from "@/data/management/glossary";
import { DRILL_MAP } from "@/data/study/drills";
import { ECON_DRILL_MAP } from "@/data/economics/drills";
import { MGMT_DRILL_MAP } from "@/data/management/drills";
import { $, $$, seeded } from "@/data/study/core";
import { ADJUSTMENTS, DURING_YEAR } from "@/data/books";
import { balances } from "@/lib/engine/ledger";
import { profitAndLoss } from "@/lib/engine/statements";
import { STATIC } from "@/data/management/budgets";

const links = (s: string) => [...s.matchAll(/\[\[([^\]|]+)/g)].map((m) => m[1]);
const OTHER: Record<string, Record<string, unknown>> = { accounting: GLOSSARY_MAP, economics: ECON_TERM_MAP, management: MGMT_TERM_MAP };
const resolves = (k: string) => {
  const i = k.indexOf(":");
  return i > 0 ? OTHER[k.slice(0, i)]?.[k.slice(i + 1)] : FIN_TERM_MAP[k];
};
const TOPIC_HREFS = new Set(ALL_TOPICS.map(({ part, topic }) => topicHref(part, topic)));

describe("finance: the maths", () => {
  it("future and present value, annuities and perpetuities", () => {
    expect(T.fv(20_000, 0.045, 10)).toBeCloseTo(31_059.39, 1);
    expect(T.pv(10_000, 0.08, 3)).toBeCloseTo(7_938.32, 1);
    expect(T.annuityPV(1_000, 0.08, 10)).toBeCloseTo(6_710.08, 1);
    expect(T.perpetuityPV(50_000, 0.12)).toBeCloseTo(416_666.67, 1);
    expect(T.annuityPV(100, 0, 5)).toBe(500);
  });
  it("effective and real rates", () => {
    expect(T.effectiveRate(0.12, 12)).toBeCloseTo(0.126825, 5);
    expect(T.realRate(0.045, 0.03)).toBeCloseTo(0.014563, 5);
  });
  it("NPV, IRR (including two of them), payback and the profitability index", () => {
    const flows = [-1000, 500, 500, 500];
    expect(T.npv(0, flows)).toBe(500);
    expect(T.npv(T.irr(flows), flows)).toBeCloseTo(0, 6);
    expect(T.irr(flows)).toBeCloseTo(0.23375, 4);
    expect(T.irrs([-16_000, 100_000, -100_000]).map((x) => Math.round(x * 100))).toEqual([25, 400]);
    expect(T.payback(flows)).toBe(2);
    expect(T.payback([-100, 10, 10])).toBe(Infinity);
    expect(T.profitabilityIndex(0.1, flows)).toBeCloseTo((T.npv(0.1, flows) + 1000) / 1000, 9);
  });
});

describe("finance: Kōwhai's figures match its books", () => {
  const pl = profitAndLoss(balances([...DURING_YEAR, ...ADJUSTMENTS]));
  it("the loan: payment, and years 1 and 2 interest as in the books and the year 2 budget", () => {
    expect(K.LOAN_SCHEDULE.payment).toBe(1025.83);
    const interest = pl.expenseGroups.flatMap((g) => g.lines).find((l) => l.label === "Interest expense")!.amount;
    expect(K.LOAN_YEARS[0].interest).toBeCloseTo(interest, 2);
    expect(K.LOAN_YEARS[1].interest).toBeCloseTo(STATIC.lines.find((l) => l.code === "630")!.actual, 2);
    expect(K.LOAN_YEARS.at(-1)!.closing).toBe(0);
    expect(K.LOAN_YEARS.reduce((s, y) => s + y.principal, 0)).toBeCloseTo(K.LOAN.principal, 2);
    expect(T.annuityPayment(K.LOAN.principal, K.LOAN.rate / 12, K.LOAN.months)).toBeCloseTo(K.LOAN_SCHEDULE.payment, 2);
  });
  it("the term deposit's interest is the books' interest income", () => {
    expect(pl.otherIncome.find((l) => l.label === "Interest income")!.amount).toBe(K.TERM_DEPOSIT_INTEREST);
  });
  it("the second site: built from Management's growth option, NPV and IRR agree", () => {
    const y = K.siteCashFlows().years;
    expect(K.SITE_FLOWS[0]).toBe(-(K.SITE.invest + K.SITE.workingCapital));
    expect(y[2].cash).toBeCloseTo(y[2].contribution - y[2].fixedCash - y[2].tax, 6);
    expect(y[2].tax).toBeCloseTo((y[2].contribution - y[2].fixedCash - K.SITE.depreciation) * K.COMPANY_TAX_RATE, 6);
    const npv = T.npv(K.OWNERS_RATE, K.SITE_FLOWS), irr = T.irr(K.SITE_FLOWS);
    expect(npv).toBeGreaterThan(0);
    expect(irr).toBeGreaterThan(K.OWNERS_RATE);
    expect(Math.round(npv)).toBe(75_650);
    expect(irr).toBeCloseTo(0.2153, 3);
  });
  it("the comparisons the pages describe", () => {
    // catering has the higher IRR, the second site the higher NPV, and their profiles cross between 12% and 30%
    expect(T.irr(K.CATERING.flows)).toBeGreaterThan(T.irr(K.SITE_FLOWS));
    expect(T.npv(K.OWNERS_RATE, K.SITE_FLOWS)).toBeGreaterThan(T.npv(K.OWNERS_RATE, K.CATERING.flows));
    expect(T.npv(0.3, K.SITE_FLOWS)).toBeLessThan(T.npv(0.3, K.CATERING.flows));
    // machine B costs less per year despite costing more up front
    const eac = K.MACHINES.map((m) => -T.equivalentAnnual(K.OWNERS_RATE, [-m.cost, ...Array(m.years).fill(-m.running)]));
    expect(eac[1]).toBeLessThan(eac[0]);
    // waiting a year is worth more than building now in the uncertain case
    expect(WAIT.wait).toBeGreaterThan(WAIT.buildNow);
    expect(WAIT.bad).toBeLessThan(0);
    // sales or margin swing the NPV most; the break-even is below the forecast
    expect(["sales", "margin"]).toContain(tornado()[0].key);
    expect(WAIT.breakEvenScale).toBeGreaterThan(0.5);
    expect(WAIT.breakEvenScale).toBeLessThan(1);
  });
});

describe("finance: risk and return (Part 3)", () => {
  it("the returns data covers every year, and its averages are the ones the pages quote", () => {
    for (const xs of [SHARES, BONDS, CASH]) expect(xs.length).toBe(LAST_YEAR - FIRST_YEAR + 1);
    expect([FIRST_YEAR, LAST_YEAR]).toEqual([1928, 2025]);
    // checked against Damodaran's table: 1928 shares +43.81%, 1931 −43.84%, 2025 +17.78%
    expect([SHARES[0], SHARES[3], SHARES.at(-1)]).toEqual([43.81, -43.84, 17.78]);
    expect(R.LONG_RUN.shares.mean).toBeCloseTo(0.1186, 4);
    expect(R.LONG_RUN.shares.sd).toBeCloseTo(0.194, 3);
    expect(R.LONG_RUN.cash.negative).toBe(0);
    expect(R.LONG_RUN.shares.mean).toBeGreaterThan(R.LONG_RUN.bonds.mean);
    expect(R.LONG_RUN.bonds.mean).toBeGreaterThan(R.LONG_RUN.cash.mean);
    expect(R.LONG_RUN.shares.geometric).toBeLessThan(R.LONG_RUN.shares.mean);
  });
  it("stats and diversification maths", () => {
    const s = R.stats([10, -5, 16]);
    expect(s.mean).toBeCloseTo(0.07, 9);
    expect(s.sd).toBeCloseTo(Math.sqrt((0.03 ** 2 + 0.12 ** 2 + 0.09 ** 2) / 2), 9);
    expect(R.portfolioSd(0.4, 0.25, 1)).toBeCloseTo(0.4, 9);
    expect(R.portfolioSd(0.4, 1, 30)).toBeCloseTo(0.4, 9);
    expect(R.portfolioSd(0.4, 0.25, 10_000)).toBeCloseTo(R.diversificationFloor(0.4, 0.25), 3);
    expect(R.buildUpRate()).toBeGreaterThan(K.OWNERS_RATE);
  });
});

describe("finance: borrowing (Part 4)", () => {
  const pl = profitAndLoss(balances([...DURING_YEAR, ...ADJUSTMENTS]));
  it("year 1's figures come from the books", () => {
    expect(Bw.Y1.profitBeforeTax).toBe(pl.profitBeforeTax);
    expect(Bw.Y1.interest).toBeCloseTo(K.LOAN_YEARS[0].interest, 2);
    expect(Bw.Y1.debt).toBeCloseTo(K.LOAN_YEARS[0].closing, 2);
    expect(Bw.interestCover(Bw.Y1.ebit, Bw.Y1.interest)).toBeCloseTo(17.12, 2);
    expect(Bw.debtToEquity(Bw.Y1.debt, Bw.Y1.equity)).toBeCloseTo(0.284, 3);
  });
  it("the offers rank as the page says, and a fixed fee costs more the faster it's repaid", () => {
    const cost = Object.fromEntries(Bw.OFFERS.map((o) => [o.key, Bw.offerCost(o).effective]));
    expect(Math.min(...Object.values(cost))).toBe(cost.term);
    expect(Math.max(...Object.values(cost))).toBe(cost.mca);
    const mca = Bw.OFFERS.find((o) => o.key === "mca")!;
    expect(Bw.offerCost(mca, 6).effective).toBeGreaterThan(Bw.offerCost(mca, 12).effective);
  });
  it("the second-site example: interest cover passes, gearing fails", () => {
    const a = Bw.afterBorrowing(150_000, 0.095);
    expect(a.coverOk).toBe(true);
    expect(a.gearingOk).toBe(false);
    expect(Bw.LOAN_AFTER_TAX).toBeCloseTo(0.0612, 6);
  });
});

describe("finance: badges and sources", () => {
  it("every 🟡 and 🔴 claim cites a review, survey or study; every 🟢 a textbook", () => {
    for (const { topic } of ALL_TOPICS) for (const c of topic.claims) expect(claimProblems(c), `${topic.slug}: ${c.claim}`).toBeNull();
  });
  it("every topic makes at least one claim", () => {
    for (const { topic } of ALL_TOPICS) expect(topic.claims.length, topic.slug).toBeGreaterThan(0);
  });
  it("sources: links are https, and studies state their finding", () => {
    for (const [id, s] of Object.entries(SOURCES)) {
      if ("url" in s && s.url) expect(s.url, id).toMatch(/^https:\/\//);
      if (s.kind === "survey" || s.kind === "study" || s.kind === "review") expect("finding" in s && s.finding, id).toBeTruthy();
    }
  });
});

describe("finance: content", () => {
  it("has Parts 1–9 built and Parts 10–11 on the way, in three groups", () => {
    expect(PARTS.map((p) => p.topics.length)).toEqual([7, 8, 4, 6, 6, 5, 6, 6, 7]);
    expect(LATER_PARTS.map((p) => p.n)).toEqual([10, 11]);
    expect([...PARTS, ...LATER_PARTS].sort((a, b) => a.n - b.n).map((p) => p.half)).toEqual(["both", "both", "both", "small", "small", "small", "small", "markets", "markets", "markets", "markets"]);
    expect(new Set(ALL_TOPICS.map((x) => x.topic.slug)).size).toBe(ALL_TOPICS.length);
  });
  it("every topic has the full pattern, and every link and drill resolves", () => {
    for (const { topic } of ALL_TOPICS) {
      expect(topic.idea.length, topic.slug).toBeGreaterThan(200);
      expect(topic.breaks.length, topic.slug).toBeGreaterThan(100);
      expect(topic.mistakes.length, topic.slug).toBeGreaterThanOrEqual(2);
      expect(topic.drills.length, topic.slug).toBeGreaterThan(0);
      for (const k of topic.drills) expect(FIN_DRILL_MAP[k], `${topic.slug} → ${k}`).toBeDefined();
      const text = [topic.idea, topic.example.text, topic.breaks, ...topic.mistakes, ...(topic.tryThis ?? [])].join(" ");
      for (const k of links(text)) expect(resolves(k), `${topic.slug} → [[${k}]]`).toBeDefined();
      expect(text, topic.slug).not.toMatch(/\/(accounting|economics|management)\//);
      expect(text, topic.slug).not.toMatch(/\*\*\[\[/);
      expect(text, topic.slug).not.toMatch(/NaN|undefined|Infinity/);
      for (const para of [topic.idea, topic.example.text, topic.breaks].flatMap((f) => f.split(/\n\s*\n/))) {
        const lines = para.split("\n").filter((l) => l.trim());
        if (lines.some((l) => l.trim().startsWith("•"))) expect(lines.every((l) => l.trim().startsWith("•")), `${topic.slug}: ${para.slice(0, 60)}`).toBe(true);
      }
    }
  });
});

describe("finance: glossary", () => {
  it("has unique keys and terms, none clashing with the other courses' keys", () => {
    expect(new Set(FIN_GLOSSARY.map((e) => e.key)).size).toBe(FIN_GLOSSARY.length);
    expect(new Set(FIN_GLOSSARY.map((e) => e.term.toLowerCase())).size).toBe(FIN_GLOSSARY.length);
    for (const e of FIN_GLOSSARY) for (const [c, map] of Object.entries(OTHER)) expect(map[e.key], `${e.key} is already a ${c} term: link it instead`).toBeUndefined();
  });
  it("is ready for study: every term links to its page, essential and working terms have an example, essential terms a common mistake", () => {
    for (const e of FIN_GLOSSARY) {
      expect(TOPIC_HREFS.has(e.href!), `${e.key} → ${e.href}`).toBe(true);
      if (e.level !== "reference") expect(e.example, `${e.key} has no example`).toBeTruthy();
      if (e.level === "essential") expect(e.mistake, `${e.key} has no common mistake`).toBeTruthy();
      for (const k of links(`${e.short} ${e.body} ${e.example ?? ""} ${e.mistake ?? ""}`)) expect(resolves(k), `${e.key} → [[${k}]]`).toBeDefined();
    }
  });
  it("every term is taught in the Part it says", () => {
    for (const e of FIN_GLOSSARY) {
      const t = ALL_TOPICS.find(({ part, topic }) => topicHref(part, topic) === e.href)!;
      expect(t.part.n, e.key).toBe(e.part);
    }
  });
});

describe("finance: drills", () => {
  it("keys are unique, start fin- and don't clash with the other courses'", () => {
    expect(new Set(FIN_DRILLS.map((d) => d.key)).size).toBe(FIN_DRILLS.length);
    for (const d of FIN_DRILLS) {
      expect(d.key).toMatch(/^fin-/);
      expect(DRILL_MAP[d.key]).toBeUndefined();
      expect(ECON_DRILL_MAP[d.key]).toBeUndefined();
      expect(MGMT_DRILL_MAP[d.key]).toBeUndefined();
      expect(TOPIC_HREFS.has(d.learn.href), `${d.key} → ${d.learn.href}`).toBe(true);
    }
  });
  it("every drill makes valid questions, and the working arrives at the answer", () => {
    for (const d of FIN_DRILLS) {
      for (let seed = 1; seed <= 150; seed++) {
        const q = d.make(seeded(seed * 7919 + d.key.length));
        expect(q.explain.length, d.key).toBeGreaterThan(20);
        expect(`${q.prompt} ${q.explain}`, d.key).not.toMatch(/NaN|undefined|Infinity/);
        for (const k of links(`${q.prompt} ${q.explain}`)) expect(resolves(k), `${d.key} → [[${k}]]`).toBeDefined();
        if (q.kind === "choice") {
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(q.options.length);
          expect(new Set(q.options).size, `${d.key}: ${q.prompt}`).toBe(q.options.length);
          expect(q.explain, d.key).toContain(q.options[q.answer]);
        } else if (q.kind === "number") {
          expect(Number.isFinite(q.answer), q.prompt).toBe(true);
          const shown = q.unit === "$" ? [$(q.answer), $$(q.answer)] : [`${q.answer}`, q.answer.toFixed(2), q.answer.toFixed(1)];
          expect(shown.some((x) => q.explain.includes(x)), `${q.prompt}\n→ ${q.answer} not in: ${q.explain}`).toBe(true);
        }
      }
    }
  });
});
