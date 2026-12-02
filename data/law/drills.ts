/**
 * The Business law course's drills: questions made fresh from a seed and marked straight away.
 * Same format as the other courses' (data/study/core.ts). Keys start "law-" so they never clash.
 * Every explanation names the section it comes from.
 */
import { $$, int, mc, num, pick, type Drill, type Rng } from "@/data/study/core";
import { ALL_TOPICS, topicHref } from "./course";
import { LIMITS, forum, type DisputeKind } from "./system";

export const LAW_DRILL_GROUPS = {
  calculate: { title: "Work it out", blurb: "Type the answer: a deadline or a vote. The section is shown afterwards." },
  classify: { title: "Sort it", blurb: "Quick questions: which source, which forum, which structure, which rule." },
};

const learn = (part: string, slug: string) => {
  const t = ALL_TOPICS.find((x) => x.part.slug === part && x.topic.slug === slug)!;
  return { href: topicHref(t.part, t.topic), label: t.topic.title };
};
const fromBank = (rng: Rng, bank: readonly (readonly [string, string, string])[], options: readonly string[], ask: (s: string) => string) => {
  const [s, right, why] = pick(rng, bank);
  return mc(rng, right, options.filter((o) => o !== right), ask(s), `**${right}.** ${why}`);
};

/* ───────────── Part 1 ───────────── */

const SOURCE_BANK = [
  ["The Companies Act 1993 says a company is a separate legal person", "An Act", "It's a statute passed by Parliament: [[act-of-parliament|an Act]], here s 15."],
  ["This year's adult minimum wage rate", "A regulation", "The rate is set each year by an order made under the Minimum Wage Act 1983: [[regulation|secondary legislation]]."],
  ["The Supreme Court decides what \"reasonable\" means in a section, and lower courts follow it", "Case law", "Judges' decisions interpreting the Act: [[case-law|case law]], binding through [[precedent]]."],
  ["GST is charged at 15% on a registered person's supplies", "An Act", "Goods and Services Tax Act 1985, s 8."],
  ["A rule on when a contract is formed that no Act sets out, worked out over many decided cases", "Case law", "Much of contract law comes from decided cases rather than an Act."],
  ["The detailed form of an annual return, prescribed under the Companies Act", "A regulation", "The Act requires an annual return \"in the prescribed form\" (s 214); the detail is set in regulations."],
] as const;

const sourceDrill: Drill = {
  key: "law-which-source", title: "Act, regulation or case law?", icon: "📜", part: 1, group: "classify", learn: learn("legal-system", "where-law-comes-from"),
  blurb: "Where does this rule come from?",
  make: (rng) => fromBank(rng, SOURCE_BANK, ["An Act", "A regulation", "Case law"], (s) => `Where does this rule come from? **${s}**.`),
};

const KINDS: { k: DisputeKind; say: (a: string) => string }[] = [
  { k: "contract", say: (a) => `A catering customer hasn't paid Kōwhai an invoice for **${a}**.` },
  { k: "contract", say: (a) => `A supplier didn't deliver equipment Kōwhai paid **${a}** for.` },
  { k: "property", say: (a) => `A delivery truck damaged Kōwhai's shopfront: repairs cost **${a}**.` },
  { k: "employment", say: (a) => `A former employee says she was unjustifiably dismissed and wants **${a}** in compensation.` },
  { k: "injury", say: (a) => `A customer slipped on a wet floor and was hurt; they want **${a}** in damages for the injury.` },
];
const FORUMS = ["Disputes Tribunal", "District Court", "High Court", "Employment Relations Authority", "ACC, not a court"];

const forumDrill: Drill = {
  key: "law-forum", title: "Which court or tribunal?", icon: "🏛️", part: 1, group: "classify", learn: learn("legal-system", "courts-tribunals"),
  blurb: "Where a dispute starts, by kind and size.",
  make: (rng) => {
    const kind = pick(rng, KINDS);
    const amount = pick(rng, [int(rng, 2, 59) * 1000, int(rng, 61, 349) * 1000, int(rng, 36, 120) * 10_000]);
    const f = forum(kind.k, amount);
    return mc(rng, f.forum, FORUMS.filter((x) => x !== f.forum), `${kind.say($$(amount))} Where does the claim start (the cheapest place that can hear it)?`,
      `**${f.forum}.** ${f.why}${f.also ? ` ${f.also}` : ""} (Disputes Tribunal Act s 10: up to ${$$(LIMITS.disputesTribunal)}; District Court Act s 74: up to ${$$(LIMITS.districtCourt)}; Employment Relations Act s 161; Accident Compensation Act s 317.)`);
  },
};

const PRECEDENT_BANK = [
  ["a decision of the Supreme Court", "Binding", "The Supreme Court's decisions bind every other court."],
  ["a decision of the Court of Appeal", "Binding", "The Court of Appeal is above the High Court, so its decisions bind it."],
  ["a decision of another High Court judge", "Persuasive only", "A court of the same level isn't bound by it, though it will usually give it weight."],
  ["a decision of the UK Supreme Court", "Persuasive only", "A foreign court's decision can be persuasive, never binding, in New Zealand."],
  ["a decision of the High Court of Australia", "Persuasive only", "A foreign court's decision can be persuasive, never binding, in New Zealand."],
  ["a decision of the District Court", "Persuasive only", "A lower court's decision doesn't bind a higher one."],
] as const;

const precedentDrill: Drill = {
  key: "law-precedent", title: "Binding or persuasive?", icon: "🧭", part: 1, group: "classify", learn: learn("legal-system", "precedent"),
  blurb: "Does the High Court have to follow it?",
  make: (rng) => fromBank(rng, PRECEDENT_BANK, ["Binding", "Persuasive only"], (s) => `A High Court judge is deciding a case. Is ${s} on the same point binding on them, or only persuasive?`),
};

const TREATY_BANK = [
  ["Inquires into Māori claims that the Crown has breached Treaty principles, and makes recommendations", "The Waitangi Tribunal", "Treaty of Waitangi Act 1975, ss 5 and 6."],
  ["Advises whether a trade mark derived from a Māori sign is likely to offend Māori", "The Māori advisory committee", "Trade Marks Act 2002, s 178."],
  ["Hears the final appeal on an important legal question, including one relating to the Treaty", "The Supreme Court", "Senior Courts Act 2016, s 66."],
  ["Hears a $5,000 contract claim between a café and a supplier", "The Disputes Tribunal", "Disputes Tribunal Act 1988, s 10. Treaty claims are against the Crown, not businesses."],
] as const;

const treatyDrill: Drill = {
  key: "law-treaty", title: "Which body?", icon: "🌿", part: 1, group: "classify", learn: learn("legal-system", "te-tiriti"),
  blurb: "Who does what, from the Waitangi Tribunal to trade marks.",
  make: (rng) => fromBank(rng, TREATY_BANK, TREATY_BANK.map((b) => b[1]), (s) => `Which body does this? **${s}**.`),
};

const deadlineDrill: Drill = {
  key: "law-deadline", title: "When does the claim run out?", icon: "⏱️", part: 1, group: "calculate", learn: learn("legal-system", "limitation"),
  blurb: "Six years, late knowledge, and the 15-year longstop.",
  make: (rng) => {
    const event = int(rng, 2015, 2030);
    const late = rng() < 0.6;
    if (!late) {
      const ans = event + LIMITS.moneyYears;
      return num(`A supplier broke its contract with Kōwhai in **June ${event}**, and Kōwhai knew straight away. In what year does the 6-year limitation period end (the year of the 6th anniversary)?`, ans,
        `A money claim can be defended once it's filed **6 years** or more after the act or omission (Limitation Act 2010, s 11(1)): June ${event} + 6 years = June **${ans}**. File before the anniversary.`, { unit: "", tolerance: 0, hint: "A year" });
    }
    const gap = int(rng, 4, 14);
    const learned = event + gap;
    const primary = event + LIMITS.moneyYears, lateEnd = learned + LIMITS.lateKnowledgeYears, longstop = event + LIMITS.longstopYears;
    const ans = Math.max(primary, Math.min(lateEnd, longstop));
    const which = ans === primary ? `the 6 years from the act (to ${primary}) is still the longer period` : lateEnd <= longstop ? `3 years from the late knowledge date: ${learned} + 3 = ${lateEnd}, inside the 15-year longstop (${longstop})` : `3 years from learning would be ${lateEnd}, but the 15-year longstop stops it at ${event} + 15 = ${longstop}`;
    return num(`Faulty building work at Kōwhai was done in **March ${event}**, but the defect only showed (and couldn't reasonably have been found earlier) in **March ${learned}**. In what year does the time to claim end?`, ans,
      `With [[late-knowledge-date|late knowledge]], Limitation Act 2010 s 11(3): the claimant has 3 years from the late knowledge date, but never 15 years or more after the act. Here ${which}: **${ans}**.`, { unit: "", tolerance: 0, hint: "A year" });
  },
};

/* ───────────── Part 2 ───────────── */

const STRUCTURE_BANK = [
  ["Mere runs a food truck on her own; its debts are her debts", "Sole trader", "One person in business on their own account, with no separate entity."],
  ["Two friends run a catering business together and split the profits, without registering anything", "Partnership", "Carrying on a business in common with a view to profit is a partnership (Partnership Law Act 2019, s 8), registered or not."],
  ["The business is registered with the Companies Office and owns its own equipment", "Company", "A company is a separate legal person (Companies Act 1993, s 15) and owns its own property."],
  ["Each owner can be pursued for all of the business's debts", "Partnership", "Each partner is liable for all the firm's debts (Partnership Law Act 2019, s 22)."],
  ["The owners can lose only what they invested, unless they signed guarantees", "Company", "Shareholders aren't liable for the company's debts just by being shareholders (Companies Act 1993, s 97)."],
  ["It must have at least one director living in New Zealand or an enforcement country", "Company", "Companies Act 1993, s 10."],
] as const;

const structureDrill: Drill = {
  key: "law-structure", title: "Which structure?", icon: "🧱", part: 2, group: "classify", learn: learn("structures", "sole-trader-partnership-company"),
  blurb: "Sole trader, partnership or company?",
  make: (rng) => fromBank(rng, STRUCTURE_BANK, ["Sole trader", "Partnership", "Company"], (s) => `Which structure is this? **${s}**.`),
};

const VEIL_BANK = [
  ["Kōwhai Café Ltd can't pay a roaster's $3,200 invoice. Can the roaster recover it from Aroha and Ben personally?", "No: only from the company", "The debt is the company's (Companies Act 1993, s 15), and shareholders aren't liable just by being shareholders (s 97)."],
  ["Kōwhai defaults on its Harbour Bank loan, which Aroha and Ben personally guaranteed. Can the bank recover from them?", "Yes: they're personally liable", "Not because the veil is pierced, but because they made a separate promise of their own: the guarantee."],
  ["Two partners' catering firm can't pay a supplier. Can the supplier recover from either partner?", "Yes: they're personally liable", "Partners are liable for all the firm's debts (Partnership Law Act 2019, s 22)."],
  ["A director moves his own assets into a new company he controls to dodge a court order he already owes. Can a court reach them?", "Yes: they're personally liable", "Deliberately evading an existing obligation through a company is the narrow case where the veil can be pierced (Prest v Petrodel, persuasive in NZ)."],
  ["A shareholder fully paid for her shares, gave no guarantee and isn't a director. The company fails owing $90,000. Is she liable for it?", "No: only from the company", "Her liability is limited to anything unpaid on her shares (Companies Act 1993, s 97): nothing."],
] as const;

const veilDrill: Drill = {
  key: "law-veil", title: "Who pays?", icon: "🪪", part: 2, group: "classify", learn: learn("structures", "separate-legal-personality"),
  blurb: "The company, or its owners personally?",
  make: (rng) => fromBank(rng, VEIL_BANK, ["No: only from the company", "Yes: they're personally liable"], (s) => s),
};

const RESOLUTIONS = [
  { what: "remove a director", special: false },
  { what: "adopt a constitution", special: true },
  { what: "sell the whole business and its equipment (a major transaction)", special: true },
  { what: "put the company into liquidation", special: true },
  { what: "appoint a new director", special: false },
] as const;

const votesDrill: Drill = {
  key: "law-votes", title: "Can they pass it?", icon: "🗳️", part: 2, group: "classify", learn: learn("structures", "constitution-shareholders"),
  blurb: "Ordinary or special resolution, and does the majority have enough votes?",
  make: (rng) => {
    const big = pick(rng, [51, 55, 60, 65, 70, 74, 75, 80, 85]);
    const r = pick(rng, RESOLUTIONS);
    const need = r.special ? 75 : 50;
    const yes = r.special ? big >= 75 : big > 50;
    const right = yes ? "Yes, on her own" : "No: she needs other votes";
    return mc(rng, right, ["Yes, on her own", "No: she needs other votes"].filter((x) => x !== right),
      `A company has no constitution and two shareholders. Hine holds **${big}%** of the shares; Sam holds **${100 - big}%**. Hine wants the shareholders to **${r.what}**. Can she pass the resolution with her votes alone (both vote)?`,
      `**${right}.** To ${r.what} needs ${r.special ? `a [[special-resolution|special resolution]]: **75%** of the votes cast (Companies Act 1993, ss 2 and 106${r.what.includes("major") ? "; s 129" : ""})` : `an [[ordinary-resolution|ordinary resolution]]: more than **50%** of the votes cast (ss 105${r.what.startsWith("remove") ? " and 156" : ""})`}. Hine has ${big}%, which is ${yes ? "enough" : `short of ${need}%${r.special ? `: Sam's ${100 - big}% is a blocking stake` : ""}`}.`);
  },
};

const AGREEMENT_BANK = [
  ["Ben must offer his shares to Aroha before selling to anyone else", "A pre-emption clause", "It gives existing shareholders first refusal: [[pre-emption]]."],
  ["If most owners accept an offer for the company, they can make the rest sell on the same terms", "A drag-along clause", "Drag-along lets the majority deliver 100% of the shares to a buyer."],
  ["A minority owner can insist on joining a sale of the majority's shares at the same price", "A tag-along clause", "Tag-along protects a minority from being left behind with a new owner."],
  ["If the two 50/50 owners can't agree, one can offer to buy the other out at a stated price, and the other must buy or sell at it", "A deadlock clause", "A buy-sell (\"shotgun\") mechanism breaks a deadlock."],
] as const;

const agreementDrill: Drill = {
  key: "law-agreement", title: "Which clause?", icon: "🤝", part: 2, group: "classify", learn: learn("structures", "shareholder-agreements"),
  blurb: "The common clauses in a shareholder agreement.",
  make: (rng) => fromBank(rng, AGREEMENT_BANK, AGREEMENT_BANK.map((b) => b[1]), (s) => `Which clause in a [[shareholder-agreement|shareholder agreement]] does this? **${s}**.`),
};

const RECORDS_BANK = [
  ["Who owns which shares", "The share register", "Companies Act 1993, s 87."],
  ["Confirming to the Companies Office each year that the company's directors, shareholders and address are right", "The annual return", "Companies Act 1993, s 214, filed in the company's filing month."],
  ["The decision of the board to pay a dividend, with the solvency certificate", "The directors' minutes", "Minutes of directors' meetings and resolutions are kept for 7 years (s 189)."],
  ["The company's own rules, if it has adopted any", "The constitution", "Optional (s 26), but if there is one it's kept at the registered office (s 189)."],
] as const;

const recordsDrill: Drill = {
  key: "law-records", title: "Which record?", icon: "🗂️", part: 2, group: "classify", learn: learn("structures", "companies-office"),
  blurb: "What a company must keep, and where to find what.",
  make: (rng) => fromBank(rng, RECORDS_BANK, RECORDS_BANK.map((b) => b[1]), (s) => `Where would you find this? **${s}**.`),
};

export const LAW_DRILLS: Drill[] = [sourceDrill, forumDrill, precedentDrill, treatyDrill, deadlineDrill, structureDrill, veilDrill, votesDrill, agreementDrill, recordsDrill];
export const LAW_DRILL_MAP = Object.fromEntries(LAW_DRILLS.map((d) => [d.key, d])) as Record<string, Drill>;
