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
import { CAFE_GAME, competitive, dominant, groupPrice, isDilemma, lemonsRounds, lemonsSettle, monopoly, nash, playRounds, rivalMove } from "@/lib/economics/strategy";
import { MACHINE_HI, MACHINE_LO, SKI_DEMAND } from "@/components/economics/StrategyTools";
import { STREET_FUND, hiresAtWage, labourCompetitive, labourMonopsony, payoff, playPublicGoods, withCap, withPigouTax } from "@/lib/economics/labour";
import { DYE_WORKS, TOWN_DEMAND, TOWN_SUPPLY } from "@/components/economics/LabourTools";
import { MINIMUM_WAGE } from "@/lib/nz/rates";
import { POTENTIAL, THREE_EQ, adas, beansPerCup, followRule, moneySteps, nzdCost, ruleRate, simulate, total } from "@/lib/economics/macro";
import { BASE_RATE, BEANS_USD_PER_KG, BEAN_GRAMS, MONEY_LOAN } from "@/components/economics/MacroTools";
import { amortise } from "@/lib/nz/loan";
import { LENS_EVENTS, LENS_SCHOOLS } from "@/data/economics/lenses";
import { GLOSSARY_MAP } from "@/data/glossary";
import { DRILL_MAP } from "@/data/study/drills";
import { $, $$, seeded } from "@/data/study/core";
import { ADJUSTMENTS, DURING_YEAR } from "@/data/books";
import { balances } from "@/lib/engine/ledger";
import { profitAndLoss } from "@/lib/engine/statements";
import { EMPLOYEES, LOAN, SHAREHOLDERS } from "@/data/business";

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
  it("has Parts 1–6 with the planned number of topics", () => {
    expect(PARTS.map((p) => p.topics.length)).toEqual([6, 10, 8, 6, 7, 9, 15, 11]);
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

describe("economics: behaviour, information and strategy (Parts 4–5)", () => {
  it("the lemons market unravels towards where the offer settles, and the good machines leave", () => {
    const r = lemonsRounds(MACHINE_LO, MACHINE_HI, 1.25, 30);
    expect(r[0].price).toBe(6250);
    expect(r[0].onSale).toBe(1);
    for (let i = 1; i < r.length; i++) {
      // strictly falling in the rounds the tool shows; later ones round to the same cent
      const fall = i < 6 ? "toBeLessThan" : "toBeLessThanOrEqual";
      expect(r[i].price)[fall](r[i - 1].price);
      expect(r[i].onSale)[fall](r[i - 1].onSale);
    }
    const settle = lemonsSettle(MACHINE_LO, MACHINE_HI, 1.25);
    expect(settle).toBeCloseTo(1666.67, 1);
    expect(r[29].price).toBeCloseTo(settle, 0);
    // a premium high enough that even the best seller takes the first offer: nothing unravels
    expect(lemonsSettle(1000, 9000, 1.8)).toBe(9000);
    expect(lemonsRounds(1000, 9000, 1.8, 3).every((x) => x.onSale === 1)).toBe(true);
  });

  it("monopoly: MR = MC, a higher price, fewer units, and the areas add up", () => {
    const c = competitive(SKI_DEMAND, 2), m = monopoly(SKI_DEMAND, 2);
    // the figures the ski-field example quotes
    expect([c.q, c.p, c.cs]).toEqual([400, 2, 1600]);
    expect([m.q, m.p, m.profit, m.cs, m.deadweight]).toEqual([200, 6, 800, 400, 400]);
    for (const mc of [1, 2.5, 4]) for (const d of [SKI_DEMAND, { a: 12, b: 0.04 }]) {
      const cc = competitive(d, mc), mm = monopoly(d, mc);
      expect(mm.p).toBeGreaterThan(cc.p);
      expect(mm.q).toBeLessThan(cc.q);
      expect(mm.cs + mm.profit + mm.deadweight).toBeCloseTo(cc.cs, 1);
      // MR at the monopoly output equals MC
      expect(d.a - 2 * d.b * mm.q).toBeCloseTo(mc, 6);
    }
    // with straight-line demand a monopoly passes on half of a cost rise
    expect(monopoly(SKI_DEMAND, 3).p - monopoly(SKI_DEMAND, 2).p).toBeCloseTo(0.5, 6);
  });

  it("price discrimination: the figures the student-price example quotes", () => {
    const office = groupPrice({ a: 9, b: 0.05 }, 1.5), students = groupPrice({ a: 5, b: 0.05 }, 1.5);
    expect([office.p, office.q, office.profit]).toEqual([5.25, 75, 281.25]);
    expect([students.p, students.q, students.profit]).toEqual([3.25, 35, 61.25]);
    // one price for both: Q = 280 − 40P below $5, so P = 7 − Q/40 and MR = 7 − Q/20
    const one = monopoly({ a: 7, b: 1 / 40 }, 1.5);
    expect([one.p, one.q, one.profit]).toEqual([4.25, 110, 302.5]);
    expect((9 - one.p) / 0.05).toBe(95);
    expect((5 - one.p) / 0.05).toBe(15);
    expect(office.profit + students.profit - one.profit).toBe(40);
  });

  it("the café game is a prisoner's dilemma with one Nash equilibrium", () => {
    expect(dominant(CAFE_GAME)).toBe("discount");
    expect(isDilemma(CAFE_GAME)).toBe(true);
    expect(nash(CAFE_GAME)).toEqual([["discount", "discount"]]);
  });

  it("the rival strategies behave as described, and repeated play rewards keeping full price against tit for tat", () => {
    expect(rivalMove("tit-for-tat", [])).toBe("full");
    expect(rivalMove("tit-for-tat", ["discount", "full"])).toBe("full");
    expect(rivalMove("grim", ["discount", "full", "full"])).toBe("discount");
    const ten = <T,>(x: T) => Array<T>(10).fill(x);
    expect(playRounds(CAFE_GAME, "tit-for-tat", ten("full")).me).toBe(5000);
    expect(playRounds(CAFE_GAME, "tit-for-tat", ten("discount")).me).toBe(650 + 9 * 350);
    expect(playRounds(CAFE_GAME, "grim", ["discount", ...Array(9).fill("full")]).me).toBeLessThan(5000);
    expect(playRounds(CAFE_GAME, "always-full", ten("discount")).me).toBe(6500);
  });
});

const r2c = (n: number) => Math.round(n * 100) / 100;

describe("economics: labour and market failure (Part 6)", () => {
  const D = TOWN_DEMAND, S = TOWN_SUPPLY;

  it("labour demand: Kōwhai's rush needs four baristas, with the values the example quotes", () => {
    const { hires, values } = hiresAtWage(BARISTA_OUTPUT, 3.5, BARISTA_HOUR);
    expect(hires).toBe(4);
    expect(values.slice(0, 5)).toEqual([140, 175, 105, 52.5, 17.5]);
    expect(r2c(5 * (1 - INGREDIENT_SHARE))).toBe(3.5);
  });

  it("the barista market: competitive 30 at $28, monopsony 20 at $24, as the pages say", () => {
    expect(labourCompetitive(D, S)).toEqual({ employed: 30, wage: 28, unemployed: 0, binds: false });
    expect(labourMonopsony(D, S)).toEqual({ employed: 20, wage: 24, unemployed: 0, binds: false });
  });

  it("a minimum wage: raises monopsony employment up to the competitive wage, then lowers it; under competition it only lowers it", () => {
    expect(labourMonopsony(D, S, 26).employed).toBe(25);
    let prev = 20;
    for (let m = 24.5; m <= 28; m += 0.5) {
      const e = labourMonopsony(D, S, m).employed;
      expect(e, `m=${m}`).toBeGreaterThan(prev);
      prev = e;
    }
    expect(labourMonopsony(D, S, 28).employed).toBe(30);
    expect(labourMonopsony(D, S, 30).employed).toBeLessThan(30);
    expect(labourMonopsony(D, S, 36).employed).toBeLessThan(20);
    expect(labourCompetitive(D, S, 26).binds).toBe(false);
    const c = labourCompetitive(D, S, 30);
    expect([c.employed, c.unemployed]).toEqual([25, 10]);
  });

  it("an externality: the tax equal to the harm, or the matching cap, removes the deadweight loss", () => {
    const free = withPigouTax(DYE_WORKS, 0);
    expect([free.q, free.best, free.deadweight]).toEqual([400, 300, 10_000]);
    expect(withPigouTax(DYE_WORKS, DYE_WORKS.harm).deadweight).toBe(0);
    expect(withPigouTax(DYE_WORKS, DYE_WORKS.harm).q).toBe(300);
    expect(withPigouTax(DYE_WORKS, 400).deadweight).toBeGreaterThan(0); // too high a tax
    expect(withCap(DYE_WORKS, 300).permit).toBe(DYE_WORKS.harm);
    expect(withCap(DYE_WORKS, 300).deadweight).toBe(0);
    // the deadweight loss is the triangle: check against a sum of each unit's net harm
    let sum = 0;
    for (let q = 300; q < 400; q += 0.01) sum += 0.01 * (DYE_WORKS.c + q + DYE_WORKS.harm - (DYE_WORKS.a - q));
    expect(sum).toBeCloseTo(free.deadweight, -1);
  });

  it("the public goods game: free-riding pays alone, contributions drift down without fines, and fines make it not pay", () => {
    const g = STREET_FUND;
    expect(payoff(g, 0, [0, 12, 12, 12])).toBe(38);
    expect(payoff(g, 20, [20, 20, 20, 20])).toBe(40);
    expect(payoff(g, 0, [0, 0, 0, 0])).toBe(20);
    const free = playPublicGoods(g, Array(8).fill(0), false);
    for (let i = 1; i < free.length; i++) expect(free[i].others).toBeLessThanOrEqual(free[i - 1].others);
    expect(free[free.length - 1].others).toBeLessThan(3);
    const fined = playPublicGoods(g, Array(8).fill(0), true);
    const giving = playPublicGoods(g, Array(8).fill(12), true);
    expect(fined.every((r) => r.others === 12)).toBe(true);
    expect(giving.reduce((s, r) => s + r.payoffMe, 0)).toBeGreaterThan(fined.reduce((s, r) => s + r.payoffMe, 0));
  });

  it("the NZ figures the pages quote match the rates file and the books", () => {
    const text = (slug: string) => { const t = ALL_TOPICS.find((x) => x.topic.slug === slug)!.topic; return [t.idea, t.example.text].join(" "); };
    expect(text("minimum-wage")).toContain(`$${MINIMUM_WAGE.adult}`);
    expect(text("minimum-wage")).toContain(`$${MINIMUM_WAGE.previousAdult.toFixed(2)}`);
    expect(text("minimum-wage")).toContain(`$${MINIMUM_WAGE.startingOut}`);
    expect(MINIMUM_WAGE.startingOut).toBe(r2c(MINIMUM_WAGE.adult * 0.8));
    expect(EMPLOYEES.find((e) => e.id === "leo")?.rate).toBe(24.5);
    expect(text("minimum-wage")).toContain("$24.50");
    expect(text("labour-markets")).toContain(`$${BARISTA_HOUR}`);
    // Leo's $1 rise with employer KiwiSaver and 8% holiday pay: about $1.12
    expect(r2c(1 + KOWHAI_BOOKS.employerKiwiSaver + 0.08)).toBeCloseTo(1.12, 1);
  });
});

describe("economics: the whole economy (Part 7)", () => {
  it("AD-AS: demand shocks move output and prices together, supply shocks apart, and the long run returns to potential", () => {
    expect(adas(0, 0)).toEqual({ y: 100, p: 100 });
    const up = adas(6, 0), cost = adas(0, 6);
    expect(up.y).toBeGreaterThan(100); expect(up.p).toBeGreaterThan(100);
    expect(cost.y).toBeLessThan(100); expect(cost.p).toBeGreaterThan(100);
    expect(adas(6, 6)).toEqual({ y: 100, p: 106 }); // the tryThis: they cancel on output and add on prices
    expect(adas(6, 0, true)).toEqual({ y: POTENTIAL, p: 106 });
    expect(adas(0, 6, true)).toEqual({ y: POTENTIAL, p: 100 });
    // both curves pass through the point found
    for (const [d, s] of [[3, -4.5], [-9, 1.5], [7.5, 9]]) { const o = adas(d, s); expect(o.p).toBeCloseTo(50 + 0.5 * o.y + s, 1); }
  });

  it("the central bank simulator: the rule brings 5% inflation back to 2% with a downturn, as the page describes", () => {
    const rows = followRule(THREE_EQ, 5, 8);
    expect(ruleRate(THREE_EQ, 5)).toBe(9);
    expect(rows[1]).toMatchObject({ gap: -3, inflation: 3.8 });
    expect(rows[2].rate).toBe(5.25);
    expect(rows[1].rate).toBe(6.5);
    expect(rows[5].inflation).toBeCloseTo(2.2, 1);
    expect(Math.abs(rows[7].inflation - 2)).toBeLessThan(0.05);
    expect(rows[7].rate).toBe(3);
    for (let i = 1; i < 8; i++) expect(rows[i].gap).toBeLessThanOrEqual(0.05);
    // holding the old rate with 5% inflation: a negative real rate, so inflation spirals
    const held = simulate(THREE_EQ, 5, Array(8).fill(3));
    for (let i = 1; i < held.length; i++) expect(held[i].inflation).toBeGreaterThan(held[i - 1].inflation);
  });

  it("money creation: every T-account balances at every step, and money is created then destroyed", () => {
    const steps = moneySteps(MONEY_LOAN);
    expect(MONEY_LOAN).toBe(LOAN.principal);
    for (const s of steps) {
      expect(total(s.bank.assets), s.title).toBe(total(s.bank.liabilities));
      expect(total(s.kowhai.assets), s.title).toBe(total(s.kowhai.liabilities));
    }
    expect(steps.map((s) => s.newMoney)).toEqual([0, LOAN.principal, LOAN.principal, 0]);
  });

  it("exchange rates: the bean figures the page quotes", () => {
    expect(nzdCost(BEANS_USD_PER_KG, 0.6)).toBe(11.67);
    expect(nzdCost(BEANS_USD_PER_KG, 0.5)).toBe(14);
    expect(beansPerCup(BEANS_USD_PER_KG, BASE_RATE, BEAN_GRAMS)).toBe(0.23);
    expect(beansPerCup(BEANS_USD_PER_KG, 0.5, BEAN_GRAMS)).toBe(0.28);
    expect(Math.round((BASE_RATE / 0.5 - 1) * 100)).toBe(20);
  });

  it("the NZ and worked figures the pages quote", () => {
    const text = (slug: string) => { const t = ALL_TOPICS.find((x) => x.part.slug === "economy" && x.topic.slug === slug)!.topic; return [t.idea, t.example.text].join(" "); };
    expect(text("inflation")).toContain("3.7%");
    expect(text("unemployment")).toContain("5.7%");
    expect(r2c((400 / 7000) * 100)).toBeCloseTo(5.71, 2);
    expect(r2c(5 * 1.04 * 1.037)).toBe(5.39);
    expect(r2c(0.2 + 0.15 + 0.4 + 3.9)).toBe(4.65);
    expect(r2c(168 / 416 * 100)).toBeCloseTo(40.38, 2);
    const pay = amortise(LOAN.principal, LOAN.rate, LOAN.months).payment;
    const up = amortise(LOAN.principal, LOAN.rate + 0.005, LOAN.months).payment;
    expect(text("ocr")).toContain(pay.toLocaleString("en-NZ", { minimumFractionDigits: 2 }));
    expect(up - pay).toBeGreaterThan(10);
    expect(up - pay).toBeLessThan(15);
  });
});

describe("economics: schools of thought (Part 8)", () => {
  const schools = PARTS.find((p) => p.slug === "schools")!;
  it("every school page credits what's in the consensus, and every link goes to a real topic in Parts 1–7", () => {
    for (const t of schools.topics) {
      expect(t.taughtIn?.length, t.slug).toBeGreaterThan(0);
      for (const c of t.taughtIn!) {
        const [p, s] = c.at.split("/");
        const found = ALL_TOPICS.find((x) => x.part.slug === p && x.topic.slug === s);
        expect(found, `${t.slug} → ${c.at}`).toBeDefined();
        expect(found!.part.n, c.at).toBeLessThan(8);
      }
    }
  });
  it("every idea the plan lists as absorbed is linked from its school's page", () => {
    const links = (slug: string) => schools.topics.find((t) => t.slug === slug)!.taughtIn!.map((c) => c.at);
    expect(links("keynesian")).toContain("economy/business-cycle");
    expect(links("monetarist")).toContain("economy/three-equation-model");
    expect(links("post-keynesian")).toEqual(expect.arrayContaining(["economy/money-and-banks", "economy/financial-crises"]));
    expect(links("austrian")).toContain("markets/prices-as-signals");
    expect(links("institutional")).toContain("economy/growth");
    expect(links("mmt")).toContain("economy/government-debt");
    expect(links("behavioural")).toContain("behaviour/how-people-decide");
  });
  it("one event, every lens: each event has every school's view, each school has a page, and the evidence link works", () => {
    expect(LENS_EVENTS.length).toBe(3);
    for (const k of LENS_SCHOOLS) expect(schools.topics.some((t) => t.slug === k), k).toBe(true);
    for (const e of LENS_EVENTS) {
      expect(Object.keys(e.views).sort(), e.key).toEqual([...LENS_SCHOOLS].sort());
      for (const k of LENS_SCHOOLS) {
        expect(e.views[k].cause.length, `${e.key} ${k}`).toBeGreaterThan(40);
        expect(e.views[k].fix.length, `${e.key} ${k}`).toBeGreaterThan(30);
      }
      const [p, t] = e.at.split("/");
      expect(ALL_TOPICS.find((x) => x.part.slug === p && x.topic.slug === t), e.at).toBeDefined();
    }
    expect(schools.topics.find((t) => t.slug === "reading-arguments")!.interactive).toBe("lenses");
  });
});
