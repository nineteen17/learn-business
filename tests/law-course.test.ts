import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ALL_TOPICS, LATER_PARTS, PARTS, claimProblems, topicHref } from "@/data/law/course";
import { LAW_SOURCES, OFFICIAL_DOMAINS, type LawSource } from "@/data/law/sources";
import { LAW_GLOSSARY, LAW_TERM_MAP } from "@/data/law/glossary";
import { LAW_DRILLS, LAW_DRILL_MAP } from "@/data/law/drills";
import { LIMITS, deadline, forum } from "@/data/law/system";
import { DIVIDEND, LIABILITY, solvencyAfter } from "@/data/law/directors";
import { ELEMENTS, contractCheck, type Answers } from "@/data/law/contracts";
import { FAULTS, PROBLEMS, canCancel, cgaClaim } from "@/data/law/remedies";
import { HARMS, NEGLIGENCE, REGISTRATIONS, negligenceClaim, whoGetsTheGoods } from "@/data/law/civil";
import { POPUP, liquidation, mustNotify, type BreachFacts } from "@/data/law/money";
import { EVENTS, GATEWAY, STEPS, dismissalCheck, notifySteps, workerStatus, type Gateway } from "@/data/law/work";
import { ACTS } from "@/lib/nz/law";
import { GLOSSARY_MAP } from "@/data/glossary";
import { ECON_TERM_MAP } from "@/data/economics/glossary";
import { MGMT_TERM_MAP } from "@/data/management/glossary";
import { FIN_TERM_MAP } from "@/data/finance/glossary";
import { DRILL_MAP } from "@/data/study/drills";
import { ECON_DRILL_MAP } from "@/data/economics/drills";
import { MGMT_DRILL_MAP } from "@/data/management/drills";
import { FIN_DRILL_MAP } from "@/data/finance/drills";
import { SHAREHOLDERS } from "@/data/business";
import { $, $$, seeded } from "@/data/study/core";

const links = (s: string) => [...s.matchAll(/\[\[([^\]|]+)/g)].map((m) => m[1]);
const OTHER: Record<string, Record<string, unknown>> = { accounting: GLOSSARY_MAP, economics: ECON_TERM_MAP, management: MGMT_TERM_MAP, finance: FIN_TERM_MAP };
const resolves = (k: string) => {
  const i = k.indexOf(":");
  return i > 0 ? OTHER[k.slice(0, i)]?.[k.slice(i + 1)] : LAW_TERM_MAP[k];
};
const TOPIC_HREFS = new Set(ALL_TOPICS.map(({ part, topic }) => topicHref(part, topic)));
const host = (u: string) => new URL(u).hostname.replace(/^www\./, "");

describe("law: every law has a link to its official source (the link rule)", () => {
  const all = Object.entries(LAW_SOURCES) as [string, LawSource][];
  it("every source links over https to an official site", () => {
    for (const [id, s] of all) {
      expect(s.url, id).toMatch(/^https:\/\//);
      expect(OFFICIAL_DOMAINS.some((d) => host(s.url) === d || host(s.url).endsWith(`.${d}`)), `${id}: ${s.url} isn't on an official site`).toBe(true);
      expect(s.says.length, id).toBeGreaterThan(30);
    }
  });
  it("every Act source names a real Act, its section, heading and anchor, and links to that section", () => {
    for (const [id, s] of all.filter(([, s]) => s.kind === "act")) {
      expect(s.ref, id).toBeDefined();
      expect(ACTS[s.ref!.act], id).toBeDefined();
      expect(s.ref!.section, id).toBeTruthy();
      expect(s.ref!.heading.length, id).toBeGreaterThan(3);
      expect(s.ref!.anchor, id).toMatch(/^(DLM|LMS)\d+$/);
      expect(s.url, id).toMatch(new RegExp(`^https://www\\.legislation\\.govt\\.nz/(act/public|secondary-legislation/pco-drafted)/\\d{4}/\\d+/en/latest/#${s.ref!.anchor}$`));
      expect(s.title, id).toContain(ACTS[s.ref!.act].name);
    }
  });
  it("every other source has text the link checker looks for, or is marked as checked by hand", () => {
    for (const [id, s] of all.filter(([, s]) => s.kind !== "act")) {
      if (s.robots === false) expect(host(s.url), `${id}: only BAILII is excused from automated checks`).toBe("bailii.org");
      else expect(s.check?.length ?? 0, `${id} needs check text`).toBeGreaterThan(2);
    }
  });
  it("the link checkers can read every source (scripts/law-check.mjs and law-links.mjs parse the file as text)", () => {
    const file = readFileSync("data/law/sources.ts", "utf8");
    const acts = [...file.matchAll(/\{ act: "(\w+)", section: "([^"]+)", heading: "([^"]+)", anchor: "([^"]+)"/g)];
    const others = [...file.matchAll(/^\s+(\w+): \{ kind: "(case|guidance|bill|textbook)", title: "((?:[^"\\]|\\.)*)", url: "([^"]+)"(?:, (check: "((?:[^"\\]|\\.)*)"|robots: false))/gm)];
    expect(acts.length).toBe(all.filter(([, s]) => s.kind === "act").length);
    expect(others.map((m) => m[1]).sort()).toEqual(all.filter(([, s]) => s.kind !== "act").map(([id]) => id).sort());
  });
  it("cases cite their citation in the title", () => {
    for (const [id, s] of all.filter(([, s]) => s.kind === "case")) expect(s.title, id).toMatch(/\[\d{4}\]/);
  });
  it("every source is cited somewhere, and no section is entered twice", () => {
    const used = new Set(ALL_TOPICS.flatMap(({ topic }) => [...topic.claims.flatMap((c) => c.sources), ...(topic.cases ?? []).map((c) => c.source)]));
    for (const [id] of all) expect(used.has(id as never), `${id} is never cited`).toBe(true);
    const sections = all.filter(([, s]) => s.ref).map(([, s]) => `${s.ref!.act} ${s.ref!.section}`);
    expect(new Set(sections).size).toBe(sections.length);
  });
  it("the badge rule: 🟢 cites an Act, 🟡 a case or guidance, 🔴 a bill", () => {
    for (const { topic } of ALL_TOPICS) {
      expect(topic.claims.length, topic.slug).toBeGreaterThan(0);
      for (const c of topic.claims) expect(claimProblems(c), `${topic.slug}: ${c.claim}`).toBeNull();
    }
  });
});

describe("law: the rules as functions", () => {
  it("forum: by kind and amount, at the limits in the Acts", () => {
    expect([LIMITS.disputesTribunal, LIMITS.districtCourt]).toEqual([60_000, 350_000]);
    expect(forum("contract", 60_000).forum).toBe("Disputes Tribunal");
    expect(forum("contract", 60_001).forum).toBe("District Court");
    expect(forum("property", 350_000).forum).toBe("District Court");
    expect(forum("contract", 350_001).forum).toBe("High Court");
    expect(forum("employment", 5_000).forum).toBe("Employment Relations Authority");
    expect(forum("injury", 500_000).forum).toBe("ACC, not a court");
  });
  it("deadlines: the examples on the page", () => {
    expect(deadline("money", "2027-06-20").lastDay).toBe("2033-06-19");
    expect(deadline("money", "2026-03-15", "2033-08-01").lastDay).toBe("2036-07-31");
    expect(deadline("money", "2026-03-15", "2040-01-01").lastDay).toBe("2041-03-14"); // the 15-year longstop
    expect(deadline("money", "2026-03-15", "2027-01-01").lastDay).toBe("2032-03-14"); // 6 years still longer
    expect(deadline("grievance", "2027-05-01").lastDay).toBe("2027-07-29");
    expect(deadline("harassment", "2027-05-01").lastDay).toBe("2028-04-30");
  });
  it("Kōwhai's shareholding is the books' (60/40), as the votes example says", () => {
    expect(SHAREHOLDERS.map((s) => [s.shares, s.pct])).toEqual([[60_000, 0.6], [40_000, 0.4]]);
  });
  it("the solvency tool: Kōwhai's $20,000 dividend passes both limbs, and a big enough one fails", () => {
    expect(DIVIDEND.cash).toBe(20_000);
    const ok = solvencyAfter(DIVIDEND.cash);
    expect([ok.balanceSheet, ok.liquidity]).toEqual([true, true]);
    expect(ok.surplus).toBeCloseTo(DIVIDEND.assets - DIVIDEND.cash - DIVIDEND.liabilities, 2);
    const huge = solvencyAfter(DIVIDEND.assets);
    expect([huge.balanceSheet, huge.liquidity]).toEqual([false, false]);
    expect(solvencyAfter(DIVIDEND.bank - DIVIDEND.current + 1).liquidity).toBe(false);
  });
  it("can we cancel? follows ss 36–38", () => {
    const base = { essential: false, substantial: false, affirmed: false };
    expect(canCancel({ ...base, problem: "repudiation" }).cancel).toBe(true);
    expect(canCancel({ ...base, problem: "breach" }).cancel).toBe(false);
    expect(canCancel({ ...base, problem: "breach", substantial: true }).cancel).toBe(true);
    expect(canCancel({ ...base, problem: "coming", essential: true }).cancel).toBe(true);
    expect(canCancel({ ...base, problem: "misrepresentation", essential: true, affirmed: true }).cancel).toBe(false);
    expect(canCancel({ ...base, problem: "misrepresentation" }).sources).toContain("cclaMisrepDamages");
  });
  it("what can the customer claim? every path cites a real source", () => {
    expect(cgaClaim({ consumer: true, contractedOut: false, fault: "minor" }).sources).toContain("cgaGoodsRemedies");
    expect(cgaClaim({ consumer: true, contractedOut: false, fault: "substantial" }).sources).toContain("cgaSubstantial");
    expect(cgaClaim({ consumer: true, contractedOut: true, fault: "substantial" }).sources).toEqual(["cgaContractOut"]);
    for (const consumer of [true, false]) for (const contractedOut of [true, false]) for (const f of FAULTS)
      for (const id of cgaClaim({ consumer, contractedOut, fault: f.k }).sources) expect(LAW_SOURCES[id]).toBeDefined();
    for (const p of PROBLEMS) for (const essential of [true, false]) for (const substantial of [true, false]) for (const affirmed of [true, false])
      for (const id of canCancel({ problem: p.k, essential, substantial, affirmed }).sources) expect(LAW_SOURCES[id]).toBeDefined();
  });
  it("employee or contractor? the gateway needs every criterion", () => {
    const all = Object.fromEntries(GATEWAY.map((c) => [c.k, true])) as Gateway;
    expect(workerStatus(all).contractor).toBe(true);
    for (const c of GATEWAY) {
      const r = workerStatus({ ...all, [c.k]: false });
      expect(r.contractor).toBeNull();
      expect(r.sources).toContain("uber");
    }
  });
  it("was the dismissal fair? trial and threshold bar the claim; missing steps raise the risk", () => {
    const steps = Object.fromEntries(STEPS.map((s) => [s.k, true])) as Parameters<typeof dismissalCheck>[0]["steps"];
    expect(dismissalCheck({ steps, trial: false, highEarner: false }).risk).toBe("low");
    expect(dismissalCheck({ steps: { ...steps, respond: false }, trial: false, highEarner: false }).risk).toBe("high");
    expect(dismissalCheck({ steps: { ...steps, respond: false }, trial: true, highEarner: false }).sources).toContain("eraTrialEffect");
    expect(dismissalCheck({ steps, trial: false, highEarner: true }).sources).toContain("eraHighEarners");
  });
  it("is it notifiable? every event cites real sections", () => {
    expect(EVENTS.some((e) => e.notifiable) && EVENTS.some((e) => !e.notifiable)).toBe(true);
    for (const id of [...EVENTS.flatMap((e) => e.sources), ...notifySteps]) expect(LAW_SOURCES[id]).toBeDefined();
  });
  it("negligence: ACC bars injury claims; property and money need all three elements", () => {
    const all = Object.fromEntries(NEGLIGENCE.map((e) => [e.k, true])) as Parameters<typeof negligenceClaim>[0]["elements"];
    expect(negligenceClaim({ harm: "injury", elements: all }).claim).toBe(false);
    expect(negligenceClaim({ harm: "injury", elements: all }).sources).toContain("accBar");
    expect(negligenceClaim({ harm: "property", elements: all }).claim).toBe(true);
    expect(negligenceClaim({ harm: "economic", elements: { ...all, duty: false } }).claim).toBe(false);
    for (const h of HARMS) for (const e of NEGLIGENCE) for (const id of negligenceClaim({ harm: h.k, elements: { ...all, [e.k]: false } }).sources) expect(LAW_SOURCES[id]).toBeDefined();
  });
  it("who gets the goods? only a PMSI registered before delivery beats the bank", () => {
    expect(REGISTRATIONS.map((r) => whoGetsTheGoods(r.k).winner)).toEqual(["bank", "bank", "supplier"]);
    expect(whoGetsTheGoods("before").sources).toContain("ppsaPmsi");
  });
  it("must we notify? only a likely-serious-harm breach of personal information is notifiable", () => {
    const base: BreachFacts = { personal: true, sensitive: true, encrypted: false, recipient: "unknown", contained: false };
    expect(mustNotify(base).notify).toBe(true);
    expect(mustNotify(base).sources).toEqual(expect.arrayContaining(["privNotifyComm", "privNotifyPeople"]));
    expect(mustNotify({ ...base, encrypted: true }).notify).toBe(false);
    expect(mustNotify({ ...base, recipient: "trusted", contained: true }).notify).toBe(false);
    expect(mustNotify({ ...base, personal: false }).head).toBe("Not a privacy breach");
    expect(mustNotify({ ...base, sensitive: false }).notify).toBe(true);
    expect(mustNotify({ ...base, sensitive: false, recipient: "trusted" }).notify).toBe(false);
  });
  it("where does a creditor rank? the liquidation pays out in Schedule 7's order and never more than it raised", () => {
    // the starting figures match the Accounting course: unsecured creditors get nothing, and Kōwhai writes off its $920
    expect(liquidation(40_000, 45_000).kowhai).toBe(0);
    expect(POPUP.kowhai).toBe(920);
    for (const [e, k] of [[0, 0], [40_000, 45_000], [70_000, 20_000], [120_000, 120_000], [200_000, 200_000]]) {
      const r = liquidation(e, k);
      const paid = r.rows.reduce((t, x) => t + x.paid, 0);
      expect(paid + r.surplus, `${e}/${k}`).toBeCloseTo(e + k);
      for (const x of r.rows) expect(x.paid).toBeLessThanOrEqual(x.claim);
      // a class is paid only once every class it ranks after (from stock and debtors) is paid in full
      const pref = r.rows.filter((x) => ["liquidator", "employees", "tax"].includes(x.k));
      for (let i = 1; i < pref.length; i++) if (pref[i].paid > 0) expect(pref[i - 1].paid).toBe(pref[i - 1].claim);
      for (const x of r.rows) for (const id of x.sources) expect(LAW_SOURCES[id]).toBeDefined();
    }
    // employees come ahead of the bank for stock and debtors
    const r = liquidation(0, 30_000);
    expect(r.rows.find((x) => x.k === "employees")!.paid).toBe(POPUP.employees);
    expect(r.rows.find((x) => x.k === "bank-stock")!.paid).toBe(0);
    // with plenty raised, everyone is paid and Kōwhai gets its $920
    expect(liquidation(200_000, 200_000).kowhai).toBe(920);
  });
  it("the contract and liability tools: every element and route cites a real source", () => {
    const all = Object.fromEntries(ELEMENTS.map((e) => [e.k, true])) as Answers;
    expect(contractCheck(all).binding).toBe(true);
    const r = contractCheck({ ...all, consideration: false });
    expect([r.binding, r.missing.map((e) => e.k)]).toEqual([false, ["consideration"]]);
    for (const x of [...ELEMENTS, ...LIABILITY]) for (const id of x.sources) expect(LAW_SOURCES[id], `${x.k} → ${id}`).toBeDefined();
  });
});

describe("law: content", () => {
  it("has all 13 Parts built", () => {
    expect(PARTS.map((p) => p.topics.length)).toEqual([5, 5, 6, 5, 6, 6, 7, 5, 6, 5, 5, 6, 7]);
    expect(LATER_PARTS).toEqual([]);
    expect([...PARTS, ...LATER_PARTS].map((p) => p.n).sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
    expect(PARTS.find((p) => p.n === 13)!.group).toBe("markets");
    expect(new Set(ALL_TOPICS.map((x) => x.topic.slug)).size).toBe(ALL_TOPICS.length);
  });
  it("every topic has the full pattern, and every link and drill resolves", () => {
    for (const { topic } of ALL_TOPICS) {
      expect(topic.idea.length, topic.slug).toBeGreaterThan(200);
      expect(topic.lawyer.length, topic.slug).toBeGreaterThan(100);
      expect(topic.mistakes.length, topic.slug).toBeGreaterThanOrEqual(2);
      expect(topic.drills.length, topic.slug).toBeGreaterThan(0);
      for (const k of topic.drills) expect(LAW_DRILL_MAP[k], `${topic.slug} → ${k}`).toBeDefined();
      for (const c of topic.cases ?? []) expect(LAW_SOURCES[c.source].kind, `${topic.slug} → ${c.source}`).toBe("case");
      const text = [topic.idea, topic.example.text, topic.lawyer, ...topic.mistakes, ...(topic.tryThis ?? []), ...(topic.cases ?? []).map((c) => c.why)].join(" ");
      for (const k of links(text)) expect(resolves(k), `${topic.slug} → [[${k}]]`).toBeDefined();
      expect(text, topic.slug).not.toMatch(/\*\*\[\[/);
      expect(text, topic.slug).not.toMatch(/NaN|undefined|Infinity/);
      for (const para of [topic.idea, topic.example.text].flatMap((f) => f.split(/\n\s*\n/))) {
        const lines = para.split("\n").filter((l) => l.trim());
        if (lines.some((l) => l.trim().startsWith("•"))) expect(lines.every((l) => l.trim().startsWith("•")), `${topic.slug}: ${para.slice(0, 60)}`).toBe(true);
      }
    }
  });
});

describe("law: glossary", () => {
  it("has unique keys and terms, none clashing with the other courses' keys", () => {
    expect(new Set(LAW_GLOSSARY.map((e) => e.key)).size).toBe(LAW_GLOSSARY.length);
    expect(new Set(LAW_GLOSSARY.map((e) => e.term.toLowerCase())).size).toBe(LAW_GLOSSARY.length);
    for (const e of LAW_GLOSSARY) for (const [c, map] of Object.entries(OTHER)) expect(map[e.key], `${e.key} is already a ${c} term: link it instead`).toBeUndefined();
  });
  it("is ready for study: every term links to its page in its Part, with examples and mistakes where needed", () => {
    for (const e of LAW_GLOSSARY) {
      expect(e.short, `${e.key}: the short definition is shown as plain text, so no [[links]]`).not.toContain("[[");
      expect(TOPIC_HREFS.has(e.href!), `${e.key} → ${e.href}`).toBe(true);
      expect(ALL_TOPICS.find(({ part, topic }) => topicHref(part, topic) === e.href)!.part.n, e.key).toBe(e.part);
      if (e.level !== "reference") expect(e.example, `${e.key} has no example`).toBeTruthy();
      if (e.level === "essential") expect(e.mistake, `${e.key} has no common mistake`).toBeTruthy();
      for (const k of links(`${e.short} ${e.body} ${e.example ?? ""} ${e.mistake ?? ""}`)) expect(resolves(k), `${e.key} → [[${k}]]`).toBeDefined();
    }
  });
});

describe("law: drills", () => {
  it("keys are unique, start law- and don't clash with the other courses'", () => {
    expect(new Set(LAW_DRILLS.map((d) => d.key)).size).toBe(LAW_DRILLS.length);
    for (const d of LAW_DRILLS) {
      expect(d.key).toMatch(/^law-/);
      for (const m of [DRILL_MAP, ECON_DRILL_MAP, MGMT_DRILL_MAP, FIN_DRILL_MAP]) expect(m[d.key]).toBeUndefined();
      expect(TOPIC_HREFS.has(d.learn.href), `${d.key} → ${d.learn.href}`).toBe(true);
    }
  });
  it("every drill makes valid questions, and the explanation contains the answer", () => {
    for (const d of LAW_DRILLS) {
      for (let seed = 1; seed <= 150; seed++) {
        const q = d.make(seeded(seed * 7919 + d.key.length));
        expect(q.explain.length, d.key).toBeGreaterThan(20);
        expect(`${q.prompt} ${q.explain}`, d.key).not.toMatch(/NaN|undefined|Infinity/);
        for (const k of links(`${q.prompt} ${q.explain}`)) expect(resolves(k), `${d.key} → [[${k}]]`).toBeDefined();
        if (q.kind === "choice") {
          expect(new Set(q.options).size, `${d.key}: ${q.prompt}`).toBe(q.options.length);
          expect(q.explain, d.key).toContain(q.options[q.answer]);
        } else if (q.kind === "number") {
          const shown = q.unit === "$" ? [$(q.answer), $$(q.answer)] : [`${q.answer}`];
          expect(shown.some((x) => q.explain.includes(x)), `${q.prompt}\n→ ${q.answer} not in: ${q.explain}`).toBe(true);
        }
      }
    }
  });
});
