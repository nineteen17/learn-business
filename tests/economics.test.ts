import { describe, expect, it } from "vitest";
import { arcElasticity, consumerSurplus, demandPrice, equilibrium, pointElasticity, producerSurplus, quantityDemanded, revenueMaxPrice, supplyPrice, withPriceControl, withTariff, withTax, type Demand, type Supply } from "@/lib/economics/market";
import { BARISTA_OUTPUT, bestByProfit, bestByRule, costTable, diminishingFrom, economicProfit, marginalProducts, profitTable } from "@/lib/economics/firm";
import { ALL_TOPICS, PARTS, claimProblems, topicHref } from "@/data/economics/course";
import { SOURCES } from "@/data/economics/sources";
import { ECON_GLOSSARY, ECON_TERM_MAP } from "@/data/economics/glossary";
import { ECON_DRILLS, ECON_DRILL_MAP } from "@/data/economics/drills";
import { BARISTA_HOUR, FIXED_PER_DAY, INGREDIENT_SHARE, KOWHAI_BOOKS } from "@/data/economics/kowhai";
import { COFFEE_DEMAND, COST_MODEL } from "@/components/economics/CostCurves";
import { BIKES_D, BIKES_S, LATE_HOURS, WORLD_PRICE, hourProfit } from "@/components/economics/SmallTools";
import { GLOSSARY_MAP } from "@/data/glossary";
import { DRILL_MAP } from "@/data/study/drills";
import { $, $$, seeded } from "@/data/study/core";
import { ADJUSTMENTS, DURING_YEAR } from "@/data/books";
import { balances } from "@/lib/engine/ledger";
import { profitAndLoss } from "@/lib/engine/statements";
import { EMPLOYEES, SHAREHOLDERS } from "@/data/business";

const D: Demand = { a: 9, b: 0.009 };
const S: Supply = { c: 1, d: 0.007 };

describe("economics: market maths", () => {
  it("equilibrium solves both curves", () => {
    const e = equilibrium(D, S);
    expect(e).toEqual({ q: 500, p: 4.5 });
    expect(demandPrice(D, e.q)).toBeCloseTo(supplyPrice(S, e.q), 6);
    for (const [d, s] of [[{ a: 12, b: 0.02 }, { c: 2, d: 0.01 }], [{ a: 7, b: 0.005 }, { c: 0.5, d: 0.02 }]] as [Demand, Supply][]) {
      const x = equilibrium(d, s);
      expect(demandPrice(d, x.q)).toBeCloseTo(supplyPrice(s, x.q), 3);
    }
  });

  it("surplus is the two triangles", () => {
    expect(consumerSurplus(D, 4.5, 500)).toBe(1125);
    expect(producerSurplus(S, 4.5, 500)).toBe(875);
  });

  it("a tax: the shares add to 100%, the steeper side pays more, and the areas add up", () => {
    for (const b of [0.003, 0.009, 0.02]) {
      const d = { a: 4.5 + b * 500, b };
      const t = withTax(d, S, 1);
      expect(t.buyerShare + t.sellerShare).toBeCloseTo(1, 6);
      expect(t.buyerShare).toBeCloseTo(b / (b + S.d), 3);
      expect(t.buyerPrice - t.sellerPrice).toBeCloseTo(1, 6);
      // what's lost from total surplus = tax revenue + deadweight loss
      const before = consumerSurplus(d, 4.5, 500) + producerSurplus(S, 4.5, 500);
      expect(before - t.cs - t.ps).toBeCloseTo(t.revenue + t.deadweight, 2);
    }
    expect(withTax({ a: 4.5 + 0.02 * 500, b: 0.02 }, S, 1).buyerShare).toBeGreaterThan(0.5); // inelastic buyers pay most
    expect(withTax({ a: 4.5 + 0.003 * 500, b: 0.003 }, S, 1).buyerShare).toBeLessThan(0.5);
  });

  it("price controls bind only on the right side of equilibrium", () => {
    expect(withPriceControl(D, S, 5, "ceiling").binds).toBe(false);
    expect(withPriceControl(D, S, 4, "floor").binds).toBe(false);
    const c = withPriceControl(D, S, 3.5, "ceiling");
    expect(c.binds).toBe(true);
    expect(c.shortage).toBeGreaterThan(0);
    expect(c.q).toBeCloseTo(c.supplied, 6);
    expect(c.deadweight).toBeGreaterThan(0);
    const f = withPriceControl(D, S, 5.5, "floor");
    expect(f.surplus).toBeGreaterThan(0);
    expect(f.q).toBeCloseTo(f.demanded, 6);
  });

  it("elasticity and revenue agree", () => {
    const d = { a: 14, b: 0.05 };
    for (const p of [2, 4, 6, 8, 10, 12]) {
      const e = pointElasticity(d, p);
      const rev = (x: number) => x * quantityDemanded(d, x);
      const up = rev(p * 1.01) - rev(p);
      if (e < 0.98) expect(up, `p=${p}`).toBeGreaterThan(0);
      if (e > 1.02) expect(up, `p=${p}`).toBeLessThan(0);
    }
    expect(pointElasticity(d, revenueMaxPrice(d))).toBeCloseTo(1, 6);
    expect(arcElasticity(4, 100, 5, 80)).toBeCloseTo(1, 6);
  });

  it("a tariff: buyers lose exactly what makers and the government gain, plus the deadweight loss", () => {
    for (const t of [0, 50, 100, 200]) {
      const r = withTariff(BIKES_D, BIKES_S, WORLD_PRICE, t);
      expect(r.buyersLose).toBeCloseTo(r.producersGain + r.revenue + r.deadweight, 2);
      expect(r.taxed.imports).toBeLessThanOrEqual(r.free.imports);
    }
    expect(withTariff(BIKES_D, BIKES_S, WORLD_PRICE, 100).revenue).toBeCloseTo(11_666.67, 1);
  });
});

describe("economics: firms", () => {
  it("diminishing returns start at the third barista", () => {
    expect(marginalProducts()).toEqual([40, 50, 30, 15, 5, -2]);
    expect(diminishingFrom()).toBe(3);
    expect(BARISTA_OUTPUT[3]).toBe(120);
  });

  it("marginal cost crosses average total cost at its lowest point", () => {
    const rows = costTable(COST_MODEL, 10, 400).slice(1);
    const low = rows.reduce((a, b) => (b.atc < a.atc ? b : a));
    const i = rows.indexOf(low);
    expect(rows[i].mc).toBeLessThanOrEqual(rows[i + 1].atc + 0.05);
    expect(rows[i + 1].mc).toBeGreaterThanOrEqual(rows[i].atc - 0.05);
  });

  it("MR = MC gives the highest profit in the table", () => {
    const rows = profitTable(COST_MODEL, COFFEE_DEMAND, 20, 300);
    expect(bestByRule(rows).q).toBe(180);
    expect(bestByRule(rows)).toEqual(bestByProfit(rows));
    expect(bestByRule(rows).p).toBe(5.75);
    for (const a of [7, 8, 10]) for (const k of [0.004, 0.008]) {
      const r = profitTable({ fixed: 100, v: 1.5, k }, { a, b: 0.0125 }, 10, 500);
      expect(bestByRule(r).q, `a=${a} k=${k}`).toBe(bestByProfit(r).q);
    }
  });

  it("economic profit takes off the opportunity costs", () => {
    expect(economicProfit(63_331.33, [{ label: "capital", amount: 5000 }, { label: "time", amount: 10_000 }])).toBe(48_331.33);
  });

  it("the one-more-hour tool: the last profitable hour is 4–5pm", () => {
    const pr = LATE_HOURS.map((h) => hourProfit(h.sales));
    expect(pr.findIndex((x) => x < 0)).toBe(3);
    expect(pr[0]).toBeCloseTo(100, 0);
  });
});

describe("economics: Kōwhai's figures match its books", () => {
  const pl = profitAndLoss(balances([...DURING_YEAR, ...ADJUSTMENTS]));
  const line = (label: string) => pl.expenseGroups.flatMap((g) => g.lines).find((l) => l.label === label)?.amount;
  it("every figure the course quotes", () => {
    expect(pl.revenue.find((l) => l.label === "Café sales")?.amount).toBe(KOWHAI_BOOKS.cafeSales);
    expect(pl.cogs).toBe(KOWHAI_BOOKS.costOfSales);
    expect(line("Rent")).toBe(KOWHAI_BOOKS.rent);
    expect(line("Insurance")).toBe(KOWHAI_BOOKS.insurance);
    expect(line("Depreciation")).toBe(KOWHAI_BOOKS.depreciation);
    expect(line("Power & gas")).toBe(KOWHAI_BOOKS.power);
    expect(line("Shareholder salaries")).toBe(KOWHAI_BOOKS.shareholderSalaries);
    expect(pl.profitBeforeTax).toBeCloseTo(KOWHAI_BOOKS.profitBeforeTax, 2);
    expect(SHAREHOLDERS.reduce((s, x) => s + x.shares, 0)).toBe(KOWHAI_BOOKS.shareCapital);
    expect(SHAREHOLDERS.find((x) => x.id === "aroha")?.salary).toBe(KOWHAI_BOOKS.arohaSalary);
    expect(EMPLOYEES.find((e) => e.id === "mia")?.rate).toBe(KOWHAI_BOOKS.baristaRate);
    // the fit-out the sunk-costs topic quotes
    expect(balances(DURING_YEAR)["165"]).toBeGreaterThanOrEqual(30_000);
  });
  it("the derived figures", () => {
    expect(FIXED_PER_DAY).toBe(141.04);
    expect(BARISTA_HOUR).toBe(28.99);
    expect(INGREDIENT_SHARE).toBe(0.3);
  });
});

/** every [[link]] in some text */
const links = (s: string) => [...s.matchAll(/\[\[([^\]|]+)/g)].map((m) => m[1]);
const resolves = (k: string) => (k.startsWith("accounting:") ? GLOSSARY_MAP[k.slice(11)] : ECON_TERM_MAP[k]);
const TOPIC_HREFS = new Set(ALL_TOPICS.map(({ part, topic }) => topicHref(part, topic)));

describe("economics: badges and sources", () => {
  it("every 🟡 and 🔴 claim cites a survey, review or study; every 🟢 a textbook", () => {
    for (const { topic } of ALL_TOPICS) for (const c of topic.claims) expect(claimProblems(c), `${topic.slug}: ${c.claim}`).toBeNull();
  });
  it("every topic makes at least one claim, except the page about badges", () => {
    for (const { topic } of ALL_TOPICS) if (topic.slug !== "consensus-badges") expect(topic.claims.length, topic.slug).toBeGreaterThan(0);
  });
  it("sources: links are https, surveys and studies state their finding", () => {
    for (const [id, s] of Object.entries(SOURCES)) {
      if ("url" in s && s.url) expect(s.url, id).toMatch(/^https:\/\//);
      if (s.kind === "survey" || s.kind === "study" || s.kind === "review") expect("finding" in s && s.finding, id).toBeTruthy();
    }
  });
});

describe("economics: content", () => {
  it("has Parts 1–3 with the planned number of topics", () => {
    expect(PARTS.map((p) => p.topics.length)).toEqual([6, 10, 8]);
    expect(new Set(ALL_TOPICS.map((x) => x.topic.slug)).size).toBe(ALL_TOPICS.length);
  });
  it("every topic has the full pattern, and every link and drill resolves", () => {
    for (const { topic } of ALL_TOPICS) {
      expect(topic.idea.length, topic.slug).toBeGreaterThan(200);
      expect(topic.breaks.length, topic.slug).toBeGreaterThan(100);
      expect(topic.mistakes.length, topic.slug).toBeGreaterThanOrEqual(2);
      expect(topic.drills.length, topic.slug).toBeGreaterThan(0);
      for (const k of topic.drills) expect(ECON_DRILL_MAP[k], `${topic.slug} → ${k}`).toBeDefined();
      const text = [topic.idea, topic.example.text, topic.breaks, ...topic.mistakes, ...(topic.tryThis ?? [])].join(" ");
      for (const k of links(text)) expect(resolves(k), `${topic.slug} → [[${k}]]`).toBeDefined();
      // Economics links to Accounting only through deliberate glossary links
      expect(text, topic.slug).not.toMatch(/\/accounting\//);
      // RichText can't read a link inside **bold**
      expect(text, topic.slug).not.toMatch(/\*\*\[\[/);
      // a • list must be a paragraph of its own, or it shows as plain text
      for (const para of [topic.idea, topic.example.text, topic.breaks].flatMap((f) => f.split(/\n\s*\n/))) {
        const lines = para.split("\n").filter((l) => l.trim());
        if (lines.some((l) => l.trim().startsWith("•"))) expect(lines.every((l) => l.trim().startsWith("•")), `${topic.slug}: ${para.slice(0, 60)}`).toBe(true);
      }
    }
  });
});

describe("economics: glossary", () => {
  it("has unique keys and terms", () => {
    expect(new Set(ECON_GLOSSARY.map((e) => e.key)).size).toBe(ECON_GLOSSARY.length);
    expect(new Set(ECON_GLOSSARY.map((e) => e.term.toLowerCase())).size).toBe(ECON_GLOSSARY.length);
  });
  it("is ready for study: every term links to its page, essential and working terms have an example, essential terms a common mistake", () => {
    for (const e of ECON_GLOSSARY) {
      expect(TOPIC_HREFS.has(e.href!), `${e.key} → ${e.href}`).toBe(true);
      if (e.level !== "reference") expect(e.example, `${e.key} has no example`).toBeTruthy();
      if (e.level === "essential") expect(e.mistake, `${e.key} has no common mistake`).toBeTruthy();
      for (const k of links(`${e.short} ${e.body} ${e.example ?? ""} ${e.mistake ?? ""}`)) expect(resolves(k), `${e.key} → [[${k}]]`).toBeDefined();
    }
  });
  it("every term is taught in the Part it says", () => {
    for (const e of ECON_GLOSSARY) {
      const t = ALL_TOPICS.find(({ part, topic }) => topicHref(part, topic) === e.href)!;
      expect(t.part.n, e.key).toBe(e.part);
    }
  });
});

describe("economics: drills", () => {
  it("keys are unique, start econ- and don't clash with Accounting's", () => {
    expect(new Set(ECON_DRILLS.map((d) => d.key)).size).toBe(ECON_DRILLS.length);
    for (const d of ECON_DRILLS) {
      expect(d.key).toMatch(/^econ-/);
      expect(DRILL_MAP[d.key]).toBeUndefined();
      expect(TOPIC_HREFS.has(d.learn.href), `${d.key} → ${d.learn.href}`).toBe(true);
    }
  });
  it("every drill makes valid questions, and the working arrives at the answer", () => {
    for (const d of ECON_DRILLS) {
      for (let seed = 1; seed <= 150; seed++) {
        const q = d.make(seeded(seed * 7919 + d.key.length));
        expect(q.explain.length, d.key).toBeGreaterThan(20);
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
  it("the equilibrium drill's answer solves its own curves", () => {
    for (let seed = 1; seed <= 100; seed++) {
      const q = ECON_DRILL_MAP["econ-equilibrium"].make(seeded(seed));
      if (q.kind !== "number") continue;
      const [, a, b] = q.prompt.match(/P = ([\d.]+) − ([\d.]+)Q/)!.map(Number);
      const [, c, d] = q.prompt.match(/P = ([\d.]+) \+ ([\d.]+)Q/)!.map(Number);
      const e = equilibrium({ a, b }, { c, d });
      expect(/price/.test(q.prompt) ? e.p : e.q).toBeCloseTo(q.answer, 1);
    }
  });
});
