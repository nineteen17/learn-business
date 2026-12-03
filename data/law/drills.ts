/**
 * The Business law course's drills: questions made fresh from a seed and marked straight away.
 * Same format as the other courses' (data/study/core.ts). Keys start "law-" so they never clash.
 * Every explanation names the section it comes from.
 */
import { $$, int, mc, num, pick, type Drill, type Rng } from "@/data/study/core";
import { ALL_TOPICS, topicHref } from "./course";
import { LIMITS, forum, type DisputeKind } from "./system";
import { EVENTS } from "./work";
import { REGISTRATIONS, whoGetsTheGoods } from "./civil";
import { mustNotify, type BreachFacts } from "./money";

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
  key: "law-which-source", title: "Act, regulation or case law?", part: 1, group: "classify", learn: learn("legal-system", "where-law-comes-from"),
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
  key: "law-forum", title: "Which court or tribunal?", part: 1, group: "classify", learn: learn("legal-system", "courts-tribunals"),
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
  key: "law-precedent", title: "Binding or persuasive?", part: 1, group: "classify", learn: learn("legal-system", "precedent"),
  blurb: "Does the High Court have to follow it?",
  make: (rng) => fromBank(rng, PRECEDENT_BANK, ["Binding", "Persuasive only"], (s) => `A High Court judge is deciding a case. Is ${s} on the same point binding on them, or only persuasive?`),
};

/** E7: why a decision binds a High Court judge or only persuades them: the reason, for each case in PRECEDENT_BANK */
const PRECEDENT_WHY = {
  higher: "It comes from a court above the High Court in New Zealand",
  same: "It comes from a court at the same level as the High Court",
  foreign: "It comes from a court outside New Zealand",
  lower: "It comes from a court below the High Court",
} as const;
const PRECEDENT_REASON: Record<string, keyof typeof PRECEDENT_WHY> = {
  "a decision of the Supreme Court": "higher", "a decision of the Court of Appeal": "higher", "a decision of another High Court judge": "same",
  "a decision of the UK Supreme Court": "foreign", "a decision of the High Court of Australia": "foreign", "a decision of the District Court": "lower",
};

const precedentWhyDrill: Drill = {
  key: "law-precedent-why", title: "Why binding or persuasive?", part: 1, group: "classify", learn: learn("legal-system", "precedent"),
  blurb: "The reason a High Court judge must follow a decision, or needn't.",
  make: (rng) => {
    const [s, right, why] = pick(rng, PRECEDENT_BANK);
    const reason = PRECEDENT_WHY[PRECEDENT_REASON[s]];
    return mc(rng, reason, Object.values(PRECEDENT_WHY).filter((r) => r !== reason),
      `A High Court judge is deciding a case. ${s[0].toUpperCase()}${s.slice(1)} on the same point is **${right.toLowerCase()}**. Why?`, `**${reason}.** ${why}`);
  },
};

const TREATY_BANK = [
  ["Inquires into Māori claims that the Crown has breached Treaty principles, and makes recommendations", "The Waitangi Tribunal", "Treaty of Waitangi Act 1975, ss 5 and 6."],
  ["Advises whether a trade mark derived from a Māori sign is likely to offend Māori", "The Māori advisory committee", "Trade Marks Act 2002, s 178."],
  ["Hears the final appeal on an important legal question, including one relating to the Treaty", "The Supreme Court", "Senior Courts Act 2016, s 66."],
  ["Hears a $5,000 contract claim between a café and a supplier", "The Disputes Tribunal", "Disputes Tribunal Act 1988, s 10. Treaty claims are against the Crown, not businesses."],
] as const;

const treatyDrill: Drill = {
  key: "law-treaty", title: "Which body?", part: 1, group: "classify", learn: learn("legal-system", "te-tiriti"),
  blurb: "Who does what, from the Waitangi Tribunal to trade marks.",
  make: (rng) => fromBank(rng, TREATY_BANK, TREATY_BANK.map((b) => b[1]), (s) => `Which body does this? **${s}**.`),
};

const deadlineDrill: Drill = {
  key: "law-deadline", title: "When does the claim run out?", part: 1, group: "calculate", learn: learn("legal-system", "limitation"),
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
  key: "law-structure", title: "Which structure?", part: 2, group: "classify", learn: learn("structures", "sole-trader-partnership-company"),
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
  key: "law-veil", title: "Who pays?", part: 2, group: "classify", learn: learn("structures", "separate-legal-personality"),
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
  key: "law-votes", title: "Can they pass it?", part: 2, group: "classify", learn: learn("structures", "constitution-shareholders"),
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
  key: "law-agreement", title: "Which clause?", part: 2, group: "classify", learn: learn("structures", "shareholder-agreements"),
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
  key: "law-records", title: "Which record?", part: 2, group: "classify", learn: learn("structures", "companies-office"),
  blurb: "What a company must keep, and where to find what.",
  make: (rng) => fromBank(rng, RECORDS_BANK, RECORDS_BANK.map((b) => b[1]), (s) => `Where would you find this? **${s}**.`),
};

/* ───────────── Part 3 ───────────── */

const DUTY_BANK = [
  ["A director uses the board's power to issue shares mainly to dilute a shareholder she has fallen out with", "Proper purpose (s 133)", "Powers must be used for the purpose they were given, not to shift control."],
  ["A director signs the accounts without reading them, and misses that the bank balance has fallen for six months", "Care, diligence and skill (s 137)", "A reasonable director reads the figures and asks about warning signs."],
  ["The company keeps trading through a losing winter by using GST owed to Inland Revenue, with no plan to pay it", "Reckless trading (s 135)", "Trading in a way likely to create a substantial risk of serious loss to creditors."],
  ["A director orders $15,000 of equipment on credit knowing there's no realistic way to pay for it", "New obligations (s 136)", "No obligation without reasonable grounds to believe the company can perform it."],
  ["A director uses what he learned at a board meeting to buy the lease next door for himself", "Company information (s 145)", "Information held as a director is used only for the company's purposes."],
  ["A director agrees to the company doing something its constitution forbids", "Comply with the Act and constitution (s 134)", "Directors mustn't act, or let the company act, in breach of either."],
] as const;

const dutyDrill: Drill = {
  key: "law-duty", title: "Which duty?", part: 3, group: "classify", learn: learn("directors", "who-is-a-director"),
  blurb: "Match the conduct to the director's duty it breaches.",
  make: (rng) => fromBank(rng, DUTY_BANK, DUTY_BANK.map((b) => b[1]), (s) => `Which of the Companies Act 1993 duties does this breach? **${s}**.`),
};

const INTEREST_BANK = [
  ["Kōwhai buys its cakes from a bakery Aroha part-owns", "Interested: disclose it", "She may get a material financial benefit, and has an interest in the other party (Companies Act 1993, s 139). Record it in the [[interests-register]] and tell the board (s 140)."],
  ["Kōwhai leases a van from a company Ben is a director of", "Interested: disclose it", "Being a director of the other party makes him interested (s 139)."],
  ["Kōwhai buys milk from the supermarket where Aroha also shops", "No: no interest to disclose", "Being a customer of the other party gives her no material financial interest in the deal."],
  ["Kōwhai pays Ben's family trust to rent its storage shed", "Interested: disclose it", "As a trustee and beneficiary of the other party, he's interested (s 139)."],
  ["Kōwhai sets the same price for every catering customer, including Ben's neighbour", "No: no interest to disclose", "Ben gets no material financial benefit from a neighbour's ordinary booking."],
] as const;

const interestDrill: Drill = {
  key: "law-interested", title: "Interested or not?", part: 3, group: "classify", learn: learn("directors", "good-faith-conflicts"),
  blurb: "Must the director disclose an interest?",
  make: (rng) => fromBank(rng, INTEREST_BANK, ["Interested: disclose it", "No: no interest to disclose"], (s) => `Is the director [[interested-transaction|interested]] in this transaction? **${s}**.`),
};

const RECKLESS_BANK = [
  ["Debut Homes' director wound the company down knowing it would leave over $300,000 of GST unpaid", "Breached s 135", "Once it's clear continued trading will leave creditors short and the company can't be saved, carrying on breaches s 135 unless creditors are dealt with properly (Madsen-Ries v Cooper [2020] NZSC 100)."],
  ["Mainzeal's directors kept trading for years on a parent group's assurances of support that weren't legally binding", "Breached s 135", "Non-binding assurances didn't justify trading while insolvent: $39.8 million was ordered (Yan v Mainzeal [2023] NZSC 113)."],
  ["A solvent café with steady profits orders new chairs on 30-day credit, with cash in the bank to pay", "No breach", "There are reasonable grounds to believe the obligation will be met, and no substantial risk of serious loss to creditors."],
  ["A struggling company calls in an insolvency practitioner and proposes a compromise all its creditors vote on", "No breach", "Dealing with creditors through a formal process is what the Supreme Court said directors should do."],
] as const;

const recklessDrill: Drill = {
  key: "law-reckless", title: "Reckless or not?", part: 3, group: "classify", learn: learn("directors", "reckless-trading"),
  blurb: "Did the directors breach the duty against reckless trading?",
  make: (rng) => fromBank(rng, RECKLESS_BANK, ["Breached s 135", "No breach"], (s) => `[[reckless-trading|Reckless trading]]? **${s}**.`),
};

const solvencyDrill: Drill = {
  key: "law-solvency", title: "The solvency test", part: 3, group: "calculate", learn: learn("directors", "distributions"),
  blurb: "Work out the balance-sheet limb after a dividend.",
  make: (rng) => {
    const assets = int(rng, 30, 90) * 5_000, liabilities = int(rng, 10, Math.floor(assets / 5_000) - 2) * 5_000;
    const div = int(rng, 1, 8) * 5_000;
    const ans = assets - div - liabilities;
    return num(`A company has assets of **${$$(assets)}** and liabilities of **${$$(liabilities)}**. The board proposes a **${$$(div)}** dividend paid in cash. By how much will assets exceed liabilities straight after it (negative if they won't)?`, ans,
      `The [[distribution|dividend]] reduces assets: ${$$(assets)} − ${$$(div)} = ${$$(assets - div)}; less liabilities ${$$(liabilities)} = **${$$(ans)}**. ${ans > 0 ? "The balance-sheet limb passes; the board must also be satisfied the company can pay its debts as they fall due" : "The balance-sheet limb fails: the board can't sign the [[solvency-certificate|certificate]]"} (Companies Act 1993, ss 4 and 52).`);
  },
};

const LIABLE_BANK = [
  ["Kōwhai defaults on the Harbour Bank loan that Aroha guaranteed", "Yes: personally liable", "Her guarantee is her own promise, in writing and signed (Property Law Act 2007, s 27)."],
  ["A supplier's invoice to Kōwhai goes unpaid; the directors traded carefully and gave no guarantee", "No: the company's debt", "Shareholders and directors aren't liable for the company's debts just by holding those roles (Companies Act 1993, s 97)."],
  ["A director signed a solvency certificate with no grounds, and the company paid a dividend it couldn't afford", "Yes: personally liable", "For whatever can't be recovered from the shareholders (Companies Act 1993, s 56)."],
  ["In a liquidation, the court finds a director traded recklessly for a year", "Yes: personally liable", "The court can order the director to contribute to the company's assets (Companies Act 1993, s 301)."],
] as const;

const liableDrill: Drill = {
  key: "law-liable", title: "Is the director liable?", part: 3, group: "classify", learn: learn("directors", "personal-liability"),
  blurb: "Limited liability, or personal exposure?",
  make: (rng) => fromBank(rng, LIABLE_BANK, ["Yes: personally liable", "No: the company's debt"], (s) => `Is the director personally liable? **${s}**.`),
};

/* ───────────── Part 4 ───────────── */

const CONTRACT_BANK = [
  ["A customer orders a flat white at the counter and pays", "A binding contract", "Offer, acceptance and consideration, with an intention to be bound: a contract, though nothing is signed."],
  ["An accountant offers to do a café's books free for two years, and the café says yes", "Not binding: no consideration", "Nothing is given in return (ABJ Ltd v ZYT Ltd [2012] NZDT 66). A deed would make it binding."],
  ["Two parties sign a \"heads of agreement\" saying it's not legally binding until a full contract is signed", "Not binding: no intention", "They've said they don't intend to be bound yet."],
  ["Kōwhai agrees to supply \"some cakes at a price to be agreed\" for an event", "Not binding: terms not certain", "Neither the quantity nor the price, nor a way to fix them, is agreed."],
  ["A landlord's promise to waive a month's rent, signed as a deed and witnessed", "A binding contract", "A deed binds without consideration (Property Law Act 2007, s 9)."],
] as const;

const contractDrill: Drill = {
  key: "law-contract", title: "Is it a contract?", part: 4, group: "classify", learn: learn("contracts", "what-is-a-contract"),
  blurb: "Every element there, or something missing?",
  make: (rng) => fromBank(rng, CONTRACT_BANK, ["A binding contract", "Not binding: no consideration", "Not binding: no intention", "Not binding: terms not certain"], (s) => `Is this a binding [[contract]]? **${s}**.`),
};

const OFFER_BANK = [
  ["Kōwhai's menu board, with prices", "An invitation to treat", "Displayed prices invite offers; the customer's order is the offer (Boots)."],
  ["A roaster's written quote for a year's supply at $38 a kilo", "An offer", "A definite proposal the café can accept to make a contract."],
  ["Ben replies to the quote: \"We'll take it at $35\"", "A counter-offer", "It changes the terms, so it rejects the original offer and makes a new one."],
  ["Ben replies to the quote: \"Accepted at $38\"", "An acceptance", "Unconditional agreement to the offer's terms; communicated when the roaster's system receives it (Contract and Commercial Law Act 2017, ss 214 and 217)."],
  ["A website listing a coffee machine for sale at $2,400", "An invitation to treat", "Like a shop display: the customer's order is the offer."],
  ["A customer clicks \"Place order\" on Kōwhai's catering form", "An offer", "The customer offers; Kōwhai's confirmation email accepts."],
] as const;

const offerDrill: Drill = {
  key: "law-offer", title: "Offer or not?", part: 4, group: "classify", learn: learn("contracts", "offer-acceptance"),
  blurb: "Invitation to treat, offer, counter-offer or acceptance?",
  make: (rng) => fromBank(rng, OFFER_BANK, ["An invitation to treat", "An offer", "A counter-offer", "An acceptance"], (s) => `What is this in law? **${s}**.`),
};

const FORMALITY_BANK = [
  ["Aroha's personal guarantee of Kōwhai's bank loan", "Writing, signed", "A guarantee must be in writing and signed by the guarantor (Property Law Act 2007, s 27)."],
  ["A contract to buy a building for a second café", "Writing, signed", "A contract to dispose of land isn't enforceable unless in writing and signed (Property Law Act 2007, s 24)."],
  ["Ordering 20 kg of coffee beans by phone", "No formality", "Most contracts can be oral."],
  ["A landlord's free promise to waive a month's rent, to be binding", "A deed", "A promise without consideration binds only as a deed: written, executed and delivered (Property Law Act 2007, s 9)."],
  ["A catering booking taken by email", "No formality", "Most contracts can be oral or in any form; the email is useful evidence of the terms."],
] as const;

const formalityDrill: Drill = {
  key: "law-formality", title: "What form must it take?", part: 4, group: "classify", learn: learn("contracts", "capacity-formality"),
  blurb: "Oral, in writing and signed, or a deed?",
  make: (rng) => fromBank(rng, FORMALITY_BANK, ["Writing, signed", "A deed", "No formality"], (s) => `What does the law require for this to be enforceable? **${s}**.`),
};

/* ───────────── Part 5 ───────────── */

const CANCEL_BANK = [
  ["The roaster emails halfway through a year's contract: \"We're not supplying you any more.\"", "Yes: Kōwhai can cancel", "That's repudiation (Contract and Commercial Law Act 2017, s 36)."],
  ["One delivery of beans out of fifty arrives a day late; the contract doesn't make timing essential", "No: damages only", "Neither essential nor substantial in its effect (s 37(2)), so the contract continues; Kōwhai can claim any loss."],
  ["The fit-out builder admits it'll finish six weeks after the agreed opening date", "Yes: Kōwhai can cancel", "A breach that's clearly coming, with a substantial effect on Kōwhai's burden (s 37(1)(c) and (2)(b))."],
  ["A machine sold as making 300 coffees an hour makes 150, but Kōwhai kept using it for a year after finding out", "No: damages only", "Carrying on knowing of the misrepresentation affirms the contract (s 38); damages remain (s 35)."],
  ["Kōwhai told the caterer that a gluten-free menu was essential; the caterer says it can't do gluten-free", "Yes: Kōwhai can cancel", "The parties agreed the term was essential (s 37(2)(a))."],
] as const;

const cancelDrill: Drill = {
  key: "law-cancel", title: "Can we cancel?", part: 5, group: "classify", learn: learn("contract-problems", "cancellation"),
  blurb: "Cancel, or damages only?",
  make: (rng) => fromBank(rng, CANCEL_BANK, ["Yes: Kōwhai can cancel", "No: damages only"], (s) => `Can Kōwhai [[cancellation|cancel]] the contract? **${s}**.`),
};

const REMEDY_BANK = [
  ["Kōwhai pays $180 more for cream from a supermarket when its supplier fails to deliver", "Damages", "Money to put Kōwhai where it would have been: loss arising naturally from the breach."],
  ["A seller refuses to complete the sale of the unique heritage building Kōwhai agreed to buy", "Specific performance", "An order to do what was promised, where money isn't enough, classically for land."],
  ["A departing manager is about to give Kōwhai's recipes to a competitor, in breach of a confidentiality clause", "An injunction", "An order not to do something."],
  ["A named school wants to enforce Kōwhai's promise, made to a sponsor, to supply its Friday lunches", "Enforcement by a third party", "A non-party can enforce a promise made for its benefit (Contract and Commercial Law Act 2017, s 12)."],
] as const;

const remedyDrill: Drill = {
  key: "law-remedy", title: "Which remedy?", part: 5, group: "classify", learn: learn("contract-problems", "remedies"),
  blurb: "Damages, specific performance, an injunction, or a third party's claim?",
  make: (rng) => fromBank(rng, REMEDY_BANK, REMEDY_BANK.map((b) => b[1]), (s) => `What's the fitting remedy? **${s}**.`),
};

/* ───────────── Part 6 ───────────── */

const MISLEADING_BANK = [
  ["The menu says \"free-range eggs\", but the supplier switched to cage eggs and no one updated it", "Breach", "Misleading conduct, even though no one meant it (Fair Trading Act 1986, ss 9 and 10)."],
  ["A sign says \"the happiest coffee in town\"", "No breach", "Obvious puffery no reasonable person takes as a factual claim."],
  ["A \"was $6.50, now $5\" special on a flat white that was never sold at $6.50", "Breach", "A false or misleading representation about price (s 13(g))."],
  ["A public holiday surcharge clearly shown on the door and the menu", "No breach", "Customers are told before they order, so the price isn't misleading."],
  ["\"Certified organic\" put on the menu before checking the roaster's certification, which turns out to be valid", "Breach", "An unsubstantiated claim: no reasonable grounds when it was made, even though it was true (s 12A)."],
] as const;

const misleadingDrill: Drill = {
  key: "law-misleading", title: "Misleading or not?", part: 6, group: "classify", learn: learn("consumer", "misleading-conduct"),
  blurb: "Does this breach the Fair Trading Act?",
  make: (rng) => fromBank(rng, MISLEADING_BANK, ["Breach", "No breach"], (s) => `Does this breach the Fair Trading Act? **${s}**.`),
};

const CGA_BANK = [
  ["A customer's flat white is lukewarm", "Kōwhai chooses: remake or refund", "A fault that can be fixed: the supplier chooses the remedy (Consumer Guarantees Act 1993, s 18(2))."],
  ["A reusable cup leaks boiling coffee and burns the customer", "The customer chooses: reject or keep with compensation", "Unsafe goods are a failure of substantial character (s 21(d)), so the customer chooses (s 18(3)), plus foreseeable loss."],
  ["A customer returns an unused cup because they prefer another colour", "No claim under the Act", "A change of mind isn't a failure of a guarantee."],
  ["Kōwhai's commercial espresso machine breaks down", "No claim under the Act", "A commercial machine isn't of a kind ordinarily bought for personal use, so Kōwhai isn't a consumer; the contract's warranty applies."],
] as const;

const cgaDrill: Drill = {
  key: "law-cga", title: "What can they claim?", part: 6, group: "classify", learn: learn("consumer", "consumer-guarantees"),
  blurb: "Under the Consumer Guarantees Act.",
  make: (rng) => fromBank(rng, CGA_BANK, ["Kōwhai chooses: remake or refund", "The customer chooses: reject or keep with compensation", "No claim under the Act"], (s) => `What can be claimed under the [[consumer-guarantee|consumer guarantees]]? **${s}**.`),
};

/* ───────────── Part 7 ───────────── */

const WORKER_BANK = [
  ["A cake baker with a written contractor agreement, who bakes for four cafés when they choose, can turn down orders, and had a week to take advice", "Specified contractor", "Every gateway criterion is met (Employment Relations Act 2000, s 6)."],
  ["A \"contractor\" barista who must work every Saturday and Sunday, 7 am to 3 pm, in Kōwhai's apron under Aroha's direction", "Employee", "Set hours fail the gateway test, and on the real-nature test Kōwhai controls the work and the barista is part of its business."],
  ["A signwriter, with their own business and tools, who paints Kōwhai's window once, at a time they choose, for a quoted price", "Contractor", "On the real-nature test they're running their own business: their tools, their schedule, their risk and profit."],
  ["A delivery driver labelled a contractor, but the platform sets the fares and decides who gets each job", "Employee", "As in the Uber case ([2025] NZSC 162), control and integration point to employment, whatever the contract says."],
] as const;

const workerDrill: Drill = {
  key: "law-worker", title: "Employee or contractor?", part: 7, group: "classify", learn: learn("employment", "employee-or-contractor"),
  blurb: "The gateway test, then the real nature of the relationship.",
  make: (rng) => fromBank(rng, WORKER_BANK, ["Specified contractor", "Contractor", "Employee"], (s) => `Is this person an [[employee]] or a contractor? **${s}**.`),
};

const EMPLOYMENT_BANK = [
  ["Deducting a $20 till shortfall from Leo's pay without telling him, under a general deductions clause", "Not allowed", "A specific deduction under a general clause needs consultation first (Wages Protection Act 1983, s 5(1A))."],
  ["Giving a new employee a 90-day trial clause in the agreement they sign before their first shift", "Allowed", "A written trial of up to 90 days for a new employee (Employment Relations Act 2000, s 67A)."],
  ["A trial clause for a barista who worked at Kōwhai two years ago", "Not allowed", "A trial is only for an employee not previously employed by that employer (s 67A(1))."],
  ["Paying an employee $20 an hour because they agreed to it", "Not allowed", "The adult minimum wage applies whatever the agreement says (Minimum Wage Act 1983, s 6)."],
  ["Making a 7-hour shift have unpaid rest breaks", "Not allowed", "Rest breaks are paid (Employment Relations Act 2000, s 69ZD)."],
  ["Paying a casual with irregular hours 8% holiday pay with each pay, as their agreement says", "Allowed", "Pay-as-you-go holiday pay is allowed for casual or irregular work (Holidays Act 2003)."],
  ["Announcing a new roster that cuts an employee's hours, without first telling them or asking their views", "Not allowed", "Good faith requires being responsive and communicative, and a change to agreed hours needs agreement or a fair process (s 4)."],
] as const;

const employmentDrill: Drill = {
  key: "law-employment", title: "Allowed or not?", part: 7, group: "classify", learn: learn("employment", "employment-agreements"),
  blurb: "Trial periods, deductions, minimum wage, breaks, holiday pay and good faith.",
  make: (rng) => fromBank(rng, EMPLOYMENT_BANK, ["Allowed", "Not allowed"], (s) => `Is this allowed under employment law? **${s}**.`),
};

const breaksDrill: Drill = {
  key: "law-breaks", title: "Rest breaks", part: 7, group: "calculate", learn: learn("employment", "pay-breaks"),
  blurb: "How many paid rest breaks for a work period?",
  make: (rng) => {
    const h = pick(rng, [3, 4, 5, 6, 7, 8] as const);
    const ans = h <= 6 ? 1 : 2;
    const band = h <= 4 ? "2 to 4 hours: one 10-minute paid rest break" : h <= 6 ? "more than 4, up to 6 hours: one 10-minute paid rest break and one 30-minute meal break" : "more than 6, up to 8 hours: two 10-minute paid rest breaks and one 30-minute meal break";
    return num(`Mia's work period is **${h} hours**. How many 10-minute **paid rest breaks** is she entitled to?`, ans,
      `Employment Relations Act 2000, s 69ZD: ${band}. So **${ans}**.`, { unit: "", tolerance: 0, hint: "A whole number" });
  },
};

const DISMISSAL_BANK = [
  ["Leo is dismissed by text after money goes missing, with no meeting", "Likely unjustified", "No investigation, no chance to respond: not what a fair and reasonable employer could have done (Employment Relations Act 2000, s 103A)."],
  ["After a full investigation and a meeting with her support person, a barista caught on camera taking cash is dismissed", "Likely justified", "Serious misconduct with a fair process (s 103A); if she claimed, her contributing serious misconduct would bar any remedy (s 123B)."],
  ["A new cook with a valid 90-day trial is given notice in week 8", "No unjustified dismissal claim", "Notice within a valid trial period bars an unjustified dismissal grievance (s 67B)."],
  ["A manager earning $220,000 under an agreement signed in March 2026 is dismissed", "No unjustified dismissal claim", "At or over the $200,000 threshold, there's no unjustified dismissal grievance (ss 113A–113B), unless the agreement keeps it."],
] as const;

const dismissalDrill: Drill = {
  key: "law-dismissal", title: "Was the dismissal fair?", part: 7, group: "classify", learn: learn("employment", "dismissal"),
  blurb: "Unjustified, justified, or no claim at all?",
  make: (rng) => fromBank(rng, DISMISSAL_BANK, ["Likely unjustified", "Likely justified", "No unjustified dismissal claim"], (s) => `How does this dismissal stand? **${s}**.`),
};

/* ───────────── Part 8 ───────────── */

const SAFETY_BANK = [
  ...EVENTS.map((e) => [e.label, e.notifiable ? "Notifiable" : "Not notifiable", `${e.why} (Health and Safety at Work Act 2015, ss 23–25.)`] as const),
  ["A fire in the kitchen extractor is put out with an extinguisher; no one is hurt", "Notifiable", "A fire exposing people to a serious risk is a notifiable incident (s 24), even with no injury."],
] as const;

const safetyDrill: Drill = {
  key: "law-safety", title: "Notifiable or not?", part: 8, group: "classify", learn: learn("health-safety", "notifiable-events"),
  blurb: "Must WorkSafe be told?",
  make: (rng) => fromBank(rng, SAFETY_BANK, ["Notifiable", "Not notifiable"], (s) => `Is this a [[notifiable-event|notifiable event]]? **${s}**.`),
};

/* ───────────── Part 9 ───────────── */

const TORT_BANK = [
  ["A shelf Kōwhai knew was loose falls and smashes a customer's laptop", "Negligence", "A duty of care, a breach (not fixing a known danger) and damage caused by it."],
  ["Kōwhai's extractor fan drones under a neighbour's bedroom window from 6 am every day", "Nuisance", "A substantial interference with the neighbour's ordinary use and enjoyment of their land (Fearn v Tate Gallery [2023] UKSC 4)."],
  ["A reviewer falsely posts that Kōwhai was closed by the council for rats", "Defamation", "A false statement of fact that lowers Kōwhai's reputation and causes it financial loss (Defamation Act 1992, s 6)."],
  ["A valuer Kōwhai paid carelessly overstates a café's sales, and Kōwhai overpays for it", "Negligence", "Negligent misstatement: the valuer assumed responsibility for advice Kōwhai relied on (North Shore City Council v Attorney-General [2012] NZSC 49)."],
  ["Leo, clearing tables, spills a tray of drinks on a customer's handbag", "Negligence", "Leo's carelessness is negligence, and Kōwhai is vicariously liable for it because it's closely connected to his job (Mohamud [2016] UKSC 11)."],
] as const;

const tortDrill: Drill = {
  key: "law-tort", title: "Which tort?", part: 9, group: "classify", learn: learn("torts", "negligence"),
  blurb: "Negligence, nuisance or defamation?",
  make: (rng) => fromBank(rng, TORT_BANK, ["Negligence", "Nuisance", "Defamation"], (s) => `Which [[tort]] is this? **${s}**.`),
};

const REVIEW_BANK = [
  ["\"The flat white was lukewarm and $6.50 is a rip-off.\"", "Honest opinion", "A genuine opinion based on true facts (the price): a defence (Defamation Act 1992, ss 9–10)."],
  ["\"Kōwhai was shut down by the council last year for rats.\" (It never was.)", "Defamatory: no defence", "A false statement of fact: truth isn't available (s 8) and it isn't opinion."],
  ["\"Slowest service in Wellington, waited 25 minutes for a toastie.\" (They did wait 25 minutes.)", "Honest opinion", "\"Slowest in Wellington\" is opinion, based on a true fact (the 25-minute wait)."],
  ["\"The owner, Aroha, steals her staff's tips.\" (She doesn't.)", "Defamatory: no defence", "A false factual allegation of dishonesty about an identifiable person."],
  ["\"I got food poisoning at Kōwhai.\" (The reviewer did, and a doctor linked it to Kōwhai's chicken.)", "True: the defence of truth", "If the reviewer can prove it, truth is a complete defence (s 8)."],
] as const;

const reviewDrill: Drill = {
  key: "law-review", title: "Can Kōwhai sue over the review?", part: 9, group: "classify", learn: learn("torts", "defamation"),
  blurb: "Honest opinion, truth, or defamatory?",
  make: (rng) => fromBank(rng, REVIEW_BANK, ["Honest opinion", "True: the defence of truth", "Defamatory: no defence"], (s) => `How does this online review stand in [[defamation]] law? **${s}**`),
};

/* ───────────── Part 10 ───────────── */

const PROPERTY_BANK = [
  ["The rent is 3 working days late, and the landlord changes the locks", "Not allowed", "Rent must be 10 working days in arrears, and a notice giving at least 10 working days to pay must be served first (Property Law Act 2007, s 245)."],
  ["The landlord refuses consent to assign the lease to a buyer with a strong record, only to get a higher rent", "Not allowed", "Consent must not be unreasonably withheld (s 226)."],
  ["Kōwhai assigns its lease to a buyer, who stops paying rent; the landlord claims the rent from Kōwhai", "Allowed", "The original tenant remains liable after assigning (s 241), unless released."],
  ["A tenant's careless kitchen fire damages the insured building, and the landlord sues the tenant for the repairs", "Not allowed", "If the landlord is insured against fire, it can't make the tenant pay, even for negligence (ss 268–269)."],
  ["The bank demands payment from a guarantor without first suing the company", "Allowed", "A typical guarantee lets the creditor go straight to the guarantor, and it's binding if in writing and signed (s 27)."],
  ["A supplier relies on an unregistered retention of title clause to take back stock ahead of the bank's registered GSA", "Not allowed", "An unperfected security interest loses to a perfected one (Personal Property Securities Act 1999, s 66)."],
] as const;

const propertyDrill: Drill = {
  key: "law-property", title: "Allowed or not?", part: 10, group: "classify", learn: learn("property", "commercial-leases"),
  blurb: "Leases, guarantees and security.",
  make: (rng) => fromBank(rng, PROPERTY_BANK, ["Allowed", "Not allowed"], (s) => `Is this allowed? **${s}**.`),
};

const priorityDrill: Drill = {
  key: "law-priority", title: "Who gets the goods?", part: 10, group: "classify", learn: learn("property", "retention-of-title"),
  blurb: "A supplier's retention of title against the bank's general security.",
  make: (rng) => {
    const r = pick(rng, REGISTRATIONS);
    const a = whoGetsTheGoods(r.k);
    const right = a.winner === "supplier" ? "The supplier" : "The bank";
    return mc(rng, right, [a.winner === "supplier" ? "The bank" : "The supplier"],
      `Kōwhai fails with unpaid beans from Southern Roasters (retention of title) in the storeroom. Harbour Bank registered a GSA in April 2026. Southern Roasters **${r.label.toLowerCase()}**. Who gets the beans?`,
      `**${right}.** ${a.why}`);
  },
};

/* ───────────── Part 11 ───────────── */

const IP_BANK = [
  ["Kōwhai plays music from a staff member's personal streaming account through the café's speakers, with no music licence", "Not allowed", "Playing sound recordings in public needs a licence (Copyright Act 1994, s 32); personal accounts are for personal use."],
  ["Kōwhai raises its flat white to $6 after seeing that the café next door charges $6", "Allowed", "Setting your own price after watching rivals is competition; only agreeing prices with them is a cartel (Commerce Act 1986, s 30)."],
  ["Two neighbouring cafés agree to stop giving loyalty-card discounts", "Not allowed", "Agreeing on discounts is price fixing, a cartel provision (Commerce Act 1986, s 30A)."],
  ["Kōwhai puts on its menu the photos it commissioned and paid a photographer for", "Allowed", "Whoever commissions and pays for a photograph owns its copyright, unless agreed otherwise (Copyright Act 1994, s 21(3))."],
  ["A new café uses a name and logo confusingly similar to Kōwhai's registered trade mark", "Not allowed", "Using a similar sign for the same services, likely to confuse, infringes a registered trade mark (Trade Marks Act 2002, s 89)."],
  ["Kōwhai copies a food photo from another café's website for its own Instagram", "Not allowed", "Copying a work and communicating it to the public needs the owner's permission (Copyright Act 1994, s 16)."],
  ["Kōwhai and the café next door agree that Kōwhai won't cater for offices and the other café won't cater for schools", "Not allowed", "Sharing out customers is market allocating, a cartel provision (Commerce Act 1986, s 30A)."],
] as const;

const ipDrill: Drill = {
  key: "law-ip", title: "Allowed or not? (IP and competition)", part: 11, group: "classify", learn: learn("ip-privacy", "competition"),
  blurb: "Trade marks, copyright and cartels.",
  make: (rng) => fromBank(rng, IP_BANK, ["Allowed", "Not allowed"], (s) => `Is this allowed? **${s}**.`),
};

const BREACH_BANK: { s: string; f: BreachFacts }[] = [
  { s: "An unencrypted laptop with staff IRD and bank numbers is stolen from Ben's car", f: { personal: true, sensitive: true, encrypted: false, recipient: "unknown", contained: false } },
  { s: "The same laptop is stolen, but it's encrypted with a strong password that wasn't stolen with it", f: { personal: true, sensitive: true, encrypted: true, recipient: "unknown", contained: false } },
  { s: "An email with the loyalty list's names and birthdays goes to the wrong supplier, who confirms they've deleted it the same hour", f: { personal: true, sensitive: false, encrypted: false, recipient: "trusted", contained: true } },
  { s: "Kōwhai's booking system is hacked and customers' names and phone numbers are taken", f: { personal: true, sensitive: false, encrypted: false, recipient: "unknown", contained: false } },
  { s: "A printout of the week's café sales figures is left on the bus", f: { personal: false, sensitive: false, encrypted: false, recipient: "unknown", contained: false } },
  { s: "Mia's medical certificate is emailed to the wrong staff member, who reads it but deletes it when asked", f: { personal: true, sensitive: true, encrypted: false, recipient: "trusted", contained: true } },
];

const breachDrill: Drill = {
  key: "law-breach", title: "Must Kōwhai notify?", part: 11, group: "classify", learn: learn("ip-privacy", "privacy-breaches"),
  blurb: "Is it a notifiable privacy breach?",
  make: (rng) => {
    const { s, f } = pick(rng, BREACH_BANK);
    const a = mustNotify(f);
    const right = !f.personal ? "Not a privacy breach" : a.notify ? "Must notify" : "Probably not notifiable";
    return mc(rng, right, ["Must notify", "Probably not notifiable", "Not a privacy breach"].filter((o) => o !== right),
      `${s}. Must Kōwhai notify the Privacy Commissioner?`, `**${right}.** ${a.why}`);
  },
};

/* ───────────── Part 12 ───────────── */

const RANK_ORDER = [
  "The liquidator's fees and costs",
  "Employees' unpaid wages and holiday pay",
  "Inland Revenue, for unpaid GST and PAYE",
  "The bank, from stock and debtors under its general security",
  "Unsecured trade suppliers, like Kōwhai",
  "The shareholders",
] as const;

const rankDrill: Drill = {
  key: "law-rank", title: "Who's paid first?", part: 12, group: "classify", learn: learn("insolvency", "customer-fails"),
  blurb: "The order of payment in a liquidation.",
  make: (rng) => {
    const i = int(rng, 0, RANK_ORDER.length - 2), j = int(rng, i + 1, RANK_ORDER.length - 1);
    const right = RANK_ORDER[i];
    return mc(rng, right, [RANK_ORDER[j]],
      "A customer company goes into [[liquidation]] with too little to pay everyone. Out of its stock and debtors, who's paid first?",
      `**${right}.** The order (Companies Act 1993, s 312 and Schedule 7): ${RANK_ORDER.map((x, n) => `${n + 1}. ${x}`).join("; ")}. The [[preferential-claims|preferential claims]] (1–3) come ahead of a general security over stock and debtors.`);
  },
};

/* ───────────── Part 13 ───────────── */

const MARKETS_BANK = [
  ["An investor with 15% of a listed roaster wants to buy another 10% on the market", "The Takeovers Code", "Going from under 20% to over 20% is barred by the fundamental rule except in ways the Code allows (rule 6)."],
  ["A company advertises its shares to the public on social media", "The Financial Markets Conduct Act", "An offer to the public needs a product disclosure statement unless an exclusion applies; advertising rules out the small-offers exclusion (s 48, Schedule 1)."],
  ["A listed roaster plans to buy its only big rival", "The Commerce Act", "An acquisition likely to substantially lessen competition is banned; the buyer can seek clearance (ss 47 and 66)."],
  ["A Singaporean company buys 40% of a $150 million NZ food business", "The Overseas Investment Act", "More than 25% of business assets worth over $100 million is an overseas investment in significant business assets, which needs consent (ss 10 and 13)."],
  ["A sales manager sells his shares before his listed employer announces a lost contract", "The Financial Markets Conduct Act", "Trading on material information that isn't public is insider trading (s 241)."],
  ["A listed company delays announcing a profit downgrade until its next scheduled report", "The Financial Markets Conduct Act", "Material information must be announced as the continuous disclosure rules require (s 270)."],
  ["An overseas buyer wants to buy a block of coastal farmland", "The Overseas Investment Act", "Sensitive land, such as rural and coastal land, needs consent (s 10)."],
] as const;

const marketsDrill: Drill = {
  key: "law-markets", title: "Which law applies?", part: 13, group: "classify", learn: learn("markets", "raising-money"),
  blurb: "Markets, takeovers, mergers or overseas investment?",
  make: (rng) => fromBank(rng, MARKETS_BANK, ["The Financial Markets Conduct Act", "The Takeovers Code", "The Commerce Act", "The Overseas Investment Act"], (s) => `Which law is the main one here? **${s}**.`),
};

export const LAW_DRILLS: Drill[] = [sourceDrill, forumDrill, precedentDrill, precedentWhyDrill, treatyDrill, deadlineDrill, structureDrill, veilDrill, votesDrill, agreementDrill, recordsDrill,
  dutyDrill, interestDrill, recklessDrill, solvencyDrill, liableDrill, contractDrill, offerDrill, formalityDrill,
  cancelDrill, remedyDrill, misleadingDrill, cgaDrill, workerDrill, employmentDrill, breaksDrill, dismissalDrill, safetyDrill, tortDrill, reviewDrill, propertyDrill, priorityDrill,
  ipDrill, breachDrill, rankDrill, marketsDrill];
export const LAW_DRILL_MAP = Object.fromEntries(LAW_DRILLS.map((d) => [d.key, d])) as Record<string, Drill>;
