/**
 * The Economics course's drills: questions made fresh from a seed and marked straight away, with the working.
 * Same format as Accounting's (data/study/core.ts). Keys start "econ-" so they never clash with Accounting's.
 */
import { $, $$, int, mc, num, pick, r2, shuffle, type Drill, type Rng } from "@/data/study/core";
import { ALL_TOPICS, BADGES, topicHref, type Badge } from "./course";
import { bestResponse, competitive, dominant, groupPrice, lemonsRounds, monopoly, type Move, type Payoffs } from "@/lib/economics/strategy";
import { hiresAtWage, labourCompetitive, labourMonopsony, withCap, withPigouTax } from "@/lib/economics/labour";

export const ECON_DRILL_GROUPS = {
  calculate: { title: "Work it out", blurb: "Type the answer. The working is shown afterwards." },
  classify: { title: "Sort it", blurb: "Quick questions: which kind, which way, what happens next." },
};

const learn = (part: string, slug: string) => {
  const t = ALL_TOPICS.find((x) => x.part.slug === part && x.topic.slug === slug)!;
  return { href: topicHref(t.part, t.topic), label: t.topic.title };
};
/** a choice question from a bank of [prompt, right answer, why] */
const fromBank = (rng: Rng, bank: readonly (readonly [string, string, string])[], options: readonly string[], ask: (s: string) => string) => {
  const [s, right, why] = pick(rng, bank);
  return mc(rng, right, options.filter((o) => o !== right), ask(s), `**${right}.** ${why}`);
};

/* ───────────── Part 1 ───────────── */

const OPTIONS_SAT = [
  ["open the café as usual", 700, 1100],
  ["cater a wedding", 900, 1600],
  ["run a coffee-tasting class", 300, 700],
  ["take a market stall", 400, 900],
  ["close and do a stocktake", 0, 0],
] as const;

const opportunityCost: Drill = {
  key: "econ-opportunity-cost", title: "Opportunity cost", icon: "⚖️", part: 1, group: "calculate", learn: learn("thinking", "opportunity-cost"),
  blurb: "Find what a choice really costs: the best alternative given up.",
  make: (rng) => {
    const picks = shuffle(rng, OPTIONS_SAT.filter((o) => o[2] > 0)).slice(0, 3).map(([name, lo, hi]) => ({ name, value: int(rng, lo / 50, hi / 50) * 50 }));
    const chosen = picks[0];
    const others = picks.slice(1);
    const best = others.reduce((a, b) => (b.value > a.value ? b : a));
    return num(
      `On Saturday Aroha can do only one of these. Each would leave the café this much after its own costs:\n\n${picks.map((p) => `• ${p.name}: ${$$(p.value)}`).join("\n")}\n\nShe decides to **${chosen.name}**. What's the opportunity cost of that choice?`,
      best.value,
      `The opportunity cost is the **best alternative given up**: ${best.name}, worth **${$$(best.value)}**. Not the total of the alternatives (she could only have done one), and not ${$$(chosen.value)} (that's what she gets). ${chosen.value >= best.value ? "Her choice beats it, so it was the right call." : `Her choice earns ${$$(best.value - chosen.value)} less than that, so it was the wrong call on these numbers.`}`,
    );
  },
};

const margin: Drill = {
  key: "econ-margin", title: "One more hour?", icon: "➕", part: 1, group: "calculate", learn: learn("thinking", "the-margin"),
  blurb: "What does one more hour of opening add to profit?",
  make: (rng) => {
    const sales = int(rng, 4, 30) * 5;
    const cost = int(rng, 28, 40);
    const add = r2(sales * 0.7 - cost);
    return num(
      `Staying open one more hour would bring in **${$$(sales)}** of sales. Ingredients are 30% of sales, and the barista and power for the hour cost **${$$(cost)}**. What does the hour add to profit? (Type a negative number if it loses money.)`,
      add,
      `Sales after ingredients: ${$$(sales)} × 70% = ${$(r2(sales * 0.7))}. Less ${$$(cost)} for the barista and power: **${$(add)}**. ${add >= 0 ? "It adds profit: stay open." : "It loses money: close before this hour."} Rent isn't in the sum: it's the same either way.`,
      { tolerance: 0.01 },
    );
  },
};

const INCENTIVES = [
  ["Kōwhai pays baristas a bonus for every coffee over 100 a shift.", "Faster but sloppier coffees and rushed service", "A bonus per coffee rewards speed, not quality or friendliness. People respond to what you reward."],
  ["A council fines cafés for every complaint about noise.", "Cafés discourage neighbours from complaining, rather than only cutting noise", "The fine attaches to complaints, not noise, so cutting complaints is the cheapest response."],
  ["A café gives a free coffee for every 10 stamps, and staff stamp the cards.", "Staff give friends extra stamps", "Whoever controls the reward can game it. Good schemes check who gets what."],
  ["A day-care centre starts fining parents $5 for picking children up late.", "More late pick-ups, as lateness becomes a service you can buy", "The well-known Israeli study found exactly this: the fine replaced guilt with a price."],
  ["Kōwhai pays a bonus if food waste is under 2% of food bought.", "Staff under-order and sell out early", "The cheapest way to cut waste is to have less food, even if that loses sales."],
  ["A manager is judged only on this month's wage bill.", "Too few staff on, and longer queues", "If only costs are measured, sales and service get sacrificed."],
] as const;

const incentives: Drill = {
  key: "econ-incentives", title: "Incentives that backfire", icon: "🥕", part: 1, group: "classify", length: 6, learn: learn("thinking", "incentives"),
  blurb: "Spot what people will actually do.",
  make: (rng) => {
    const [s, right, why] = pick(rng, INCENTIVES);
    const wrong = shuffle(rng, INCENTIVES.filter((x) => x[0] !== s)).slice(0, 3).map((x) => x[1]);
    return mc(rng, right, wrong, `${s} What's the most likely **unintended** result?`, `**${right}.** ${why}`);
  },
};

const CAUSES = [
  ["Cafés that sell more cakes also sell more coffee.", "Busier cafés sell more of everything", "Cake doesn't cause coffee sales: the number of customers drives both."],
  ["Kōwhai's sales are higher on days it runs a special. Aroha runs specials on Saturdays.", "Saturdays are busy anyway", "The day of the week may drive both the special and the sales. Compare Saturdays with and without a special."],
  ["Towns with more cafés have higher house prices.", "Wealthier towns can support both", "Income may drive both; cafés probably aren't raising house prices."],
  ["Staff who take more sick days have lower sales per shift.", "They tend to work the quiet shifts", "If those staff mostly cover quiet shifts, shift timing explains the gap."],
  ["Ice-cream sales and sunburn rise together.", "Sunny weather", "The sun causes both."],
  ["Cafés with loyalty cards have more regulars.", "Cafés that care about regulars do both", "The kind of café may drive both; the card may help, but this doesn't show it."],
] as const;

const cause: Drill = {
  key: "econ-cause", title: "Correlation or cause?", icon: "🗺️", part: 1, group: "classify", length: 6, learn: learn("thinking", "models-and-evidence"),
  blurb: "Find the third thing that could explain it.",
  make: (rng) => {
    const [s, right, why] = pick(rng, CAUSES);
    const wrong = shuffle(rng, CAUSES.filter((x) => x[0] !== s)).slice(0, 3).map((x) => x[1]);
    return mc(rng, right, wrong, `${s} Which is the most likely other explanation?`, `**${right}.** ${why} Two things moving together doesn't show one causes the other.`);
  },
};

const STATEMENTS = [
  ["A 50c rise in the price of a flat white will lose Kōwhai about 5% of coffee customers.", "Positive", "It's a prediction you could test by trying it and counting."],
  ["Kōwhai should charge more for oat milk.", "Normative", "\"Should\": it depends on what Aroha values, not only on facts."],
  ["GST makes food dearer for low-income families.", "Positive", "It can be measured."],
  ["GST shouldn't apply to food.", "Normative", "A judgement about fairness and simplicity."],
  ["Raising the minimum wage increases the pay of workers who keep their jobs.", "Positive", "Testable with data."],
  ["The minimum wage is too low.", "Normative", "\"Too low\" is a value judgement."],
  ["Rent control reduces the number of rental homes over time.", "Positive", "A testable claim about effects (and the evidence mostly supports it)."],
  ["Landlords earn unfair profits.", "Normative", "\"Unfair\" rests on values."],
  ["Tariffs on steel raise the price of cars made with steel.", "Positive", "A testable claim about prices."],
  ["The government ought to protect local jobs from imports.", "Normative", "\"Ought to\" signals a value judgement."],
  ["Inflation was above 5% in New Zealand in 2022.", "Positive", "A fact you can check in the official statistics."],
  ["Cutting inflation matters more than cutting unemployment.", "Normative", "It weighs two goals: that's values."],
  ["The moon is made of cheese.", "Positive", "Testable, and false. Positive doesn't mean true."],
  ["A sugary-drinks tax would reduce how many sugary drinks are bought.", "Positive", "A prediction evidence can test."],
] as const;

const positiveNormative: Drill = {
  key: "econ-positive-normative", title: "Positive or normative?", icon: "🔍", part: 1, group: "classify", learn: learn("thinking", "positive-and-normative"),
  blurb: "\"What is\" or \"what should be\"?",
  make: (rng) => fromBank(rng, STATEMENTS, ["Positive", "Normative"], (s) => `"${s}"\n\nIs this statement positive or normative?`),
};

const CLAIMS = ALL_TOPICS.flatMap(({ part, topic }) => topic.claims.map((c) => ({ c, part, topic })));
const badgeName = (b: Badge) => `${BADGES[b].icon} ${BADGES[b].label}`;

const badge: Drill = {
  key: "econ-badge", title: "Settled or contested?", icon: "🟢", part: 1, group: "classify", learn: learn("thinking", "consensus-badges"),
  blurb: "How settled is each claim, according to the sources?",
  make: (rng) => {
    const { c, topic } = pick(rng, CLAIMS);
    const right = badgeName(c.badge);
    return mc(rng, right, (["settled", "mostly", "contested"] as Badge[]).map(badgeName), `"${c.claim}"\n\nHow settled is this among economists?`,
      `**${right}** (from "${topic.title}"). ${BADGES[c.badge].means}`);
  },
};

/* ───────────── Part 2 ───────────── */

const EVENTS = [
  ["The town's cafés raise the price of a flat white.", "A movement along demand", "The good's own price changed, so buyers move along the demand curve."],
  ["A 300-person office block opens on the main street.", "A shift of demand", "More buyers: people want more cups at every price."],
  ["A frost in Brazil makes coffee beans dearer.", "A shift of supply", "An input cost changed, so cafés offer fewer cups at every price."],
  ["A new, faster espresso machine halves the time per coffee.", "A shift of supply", "Better technology lowers the cost of each cup: supply shifts right."],
  ["The café next door cuts its prices.", "A shift of demand", "A substitute got cheaper, so demand for Kōwhai's coffee falls at every price."],
  ["Muffins (often bought with a coffee) get much dearer.", "A shift of demand", "A complement got dearer, so fewer coffee-and-muffin visits."],
  ["Demand rises, and cafés make more cups at the higher price.", "A movement along supply", "Sellers respond to the higher price by moving along their supply curve; supply didn't shift."],
  ["Two new cafés open in town.", "A shift of supply", "More sellers: more cups offered at every price."],
  ["A health study says coffee is good for you.", "A shift of demand", "Tastes changed, so people want more at every price."],
  ["The price of flat whites falls, and cafés make fewer.", "A movement along supply", "A lower price, so cafés move down their supply curve."],
] as const;

const shiftOrMove: Drill = {
  key: "econ-shift-or-move", title: "Shift or movement along?", icon: "↔️", part: 2, group: "classify", learn: learn("markets", "demand"),
  blurb: "The most common mix-up in economics.",
  make: (rng) => fromBank(rng, EVENTS, ["A movement along demand", "A shift of demand", "A movement along supply", "A shift of supply"], (s) => `In the market for flat whites: ${s} What is this?`),
};

const DIRECTIONS = [
  ["A big office block opens nearby (demand rises).", "Price up, quantity up", "Demand shifts right: the new crossing is higher and further right."],
  ["A frost in Brazil makes beans dearer (supply falls).", "Price up, quantity down", "Supply shifts left: a higher price, and fewer cups sold."],
  ["Many people start making coffee at home (demand falls).", "Price down, quantity down", "Demand shifts left: lower price, fewer cups."],
  ["Cheaper milk lowers every café's costs (supply rises).", "Price down, quantity up", "Supply shifts right: lower price, more cups."],
  ["A popular new café opens (supply rises).", "Price down, quantity up", "More sellers shift supply right."],
  ["The council doubles cafés' rubbish charges per cup (supply falls).", "Price up, quantity down", "Higher costs shift supply left."],
  ["University students return for the year (demand rises).", "Price up, quantity up", "More buyers shift demand right."],
  ["A rival chain cuts its prices (demand for this café falls).", "Price down, quantity down", "A cheaper substitute shifts demand left."],
] as const;

const shiftDirection: Drill = {
  key: "econ-shift-direction", title: "What happens to the price?", icon: "🧭", part: 2, group: "classify", length: 8, learn: learn("markets", "equilibrium"),
  blurb: "Shift a curve and predict the new price and quantity.",
  make: (rng) => fromBank(rng, DIRECTIONS, ["Price up, quantity up", "Price up, quantity down", "Price down, quantity down", "Price down, quantity up"], (s) => `${s} What happens to the equilibrium price and quantity of flat whites?`),
};

const equilibriumDrill: Drill = {
  key: "econ-equilibrium", title: "Find the equilibrium", icon: "🎯", part: 2, group: "calculate", learn: learn("markets", "equilibrium"),
  blurb: "Solve demand and supply for the price and quantity.",
  make: (rng) => {
    // nice numbers: pick the answer, then build the curves around it
    const q = int(rng, 2, 16) * 50;
    const b = pick(rng, [0.01, 0.02, 0.005]);
    const d = pick(rng, [0.01, 0.005, 0.02]);
    const c = pick(rng, [0.5, 1, 1.5, 2]);
    const p = r2(c + d * q);
    const a = r2(p + b * q);
    const askPrice = rng() < 0.5;
    const working = `Set them equal: ${a} − ${b}Q = ${c} + ${d}Q, so ${r2(a - c)} = ${r2(b + d)}Q and Q = ${r2(a - c)} ÷ ${r2(b + d)} = **${q}** cups. Then P = ${c} + ${d} × ${q} = **${$(p)}**.`;
    const prompt = `Demand for flat whites: **P = ${a} − ${b}Q**. Supply: **P = ${c} + ${d}Q** (P in dollars, Q in cups a day). What is the equilibrium ${askPrice ? "price" : "quantity"}?`;
    return askPrice ? num(prompt, p, working) : num(prompt, q, working, { unit: "", tolerance: 0.5, hint: "Cups a day" });
  },
};

const elasticityDrill: Drill = {
  key: "econ-elasticity", title: "Price elasticity", icon: "📏", part: 2, group: "calculate", learn: learn("markets", "elasticity"),
  blurb: "Work out the elasticity between two prices (the midpoint method).",
  make: (rng) => {
    const p1 = pick(rng, [4, 5, 6, 8]);
    const p2 = p1 + pick(rng, [0.5, 1]);
    const q1 = int(rng, 10, 30) * 10;
    const q2 = q1 - int(rng, 1, Math.floor(q1 / 20)) * 10;
    const dq = r2((q2 - q1) / ((q1 + q2) / 2));
    const dp = r2((p2 - p1) / ((p1 + p2) / 2));
    const e = r2(Math.abs((q2 - q1) / ((q1 + q2) / 2) / ((p2 - p1) / ((p1 + p2) / 2))));
    return num(
      `Kōwhai raises a drink from **${$(p1)} to ${$(p2)}**, and daily sales fall from **${q1} to ${q2}**. Using the midpoint method, what's the price elasticity of demand? (As a positive number, to 2 decimal places.)`,
      e,
      `% change in quantity = (${q2} − ${q1}) ÷ the midpoint ${(q1 + q2) / 2} = ${(dq * 100).toFixed(1)}%. % change in price = (${p2} − ${p1}) ÷ the midpoint ${(p1 + p2) / 2} = ${(dp * 100).toFixed(1)}%. Elasticity = ${Math.abs(dq * 100).toFixed(1)} ÷ ${(dp * 100).toFixed(1)} = **${e.toFixed(2)}**: ${e > 1 ? "elastic, so the rise loses revenue" : e < 1 ? "inelastic, so the rise brings in more revenue" : "unit elastic"}.`,
      { unit: "", tolerance: 0.02, hint: "To 2 decimal places" },
    );
  },
};

const revenueDrill: Drill = {
  key: "econ-revenue", title: "Will a price rise bring in more?", icon: "💵", part: 2, group: "classify", learn: learn("markets", "elasticity"),
  blurb: "Elastic or inelastic: what happens to revenue?",
  make: (rng) => {
    const e = pick(rng, [0.3, 0.5, 0.8, 1.4, 2, 3]);
    const up = rng() < 0.5;
    const elastic = e > 1;
    const right = (up ? !elastic : elastic) ? "Revenue rises" : "Revenue falls";
    return mc(rng, right, ["Revenue rises", "Revenue falls", "Revenue doesn't change"],
      `Demand for a drink has a price elasticity of **${e}**. Kōwhai ${up ? "raises" : "cuts"} its price by 10%. What happens to the revenue from it?`,
      `**${right}.** An elasticity of ${e} is ${elastic ? "elastic (above 1)" : "inelastic (below 1)"}: a 10% price ${up ? "rise" : "cut"} changes sales by about ${Math.round(e * 10)}%, ${elastic ? "more" : "less"} than the price change. ${elastic ? `So the change in sales wins${up ? ", and revenue falls" : ", and revenue rises"}.` : `So the price change wins${up ? ", and revenue rises" : ", and revenue falls"}.`}`);
  },
};

const surplusDrill: Drill = {
  key: "econ-surplus", title: "Consumer and producer surplus", icon: "🎁", part: 2, group: "calculate", learn: learn("markets", "surplus"),
  blurb: "Work out the triangles, in dollars.",
  make: (rng) => {
    const a = int(rng, 7, 12);
    const c = int(rng, 0, 2);
    const p = int(rng, c + 2, a - 2) + pick(rng, [0, 0.5]);
    const q = int(rng, 2, 8) * 50;
    const consumer = rng() < 0.6;
    const v = r2(0.5 * (consumer ? a - p : p - c) * q);
    return num(
      `In a market for flat whites, demand starts at **${$$(a)}** (the most anyone would pay) and supply starts at **${$$(c)}** (the least any café would accept). The equilibrium is **${q} cups a day at ${$(p)}**. Both curves are straight lines. What is the ${consumer ? "consumer" : "producer"} surplus a day?`,
      v,
      consumer
        ? `Consumer surplus is the triangle under demand and above the price: ½ × (${$$(a)} − ${$(p)}) × ${q} = ½ × ${$(a - p)} × ${q} = **${$(v)}**.`
        : `Producer surplus is the triangle above supply and under the price: ½ × (${$(p)} − ${$$(c)}) × ${q} = ½ × ${$(p - c)} × ${q} = **${$(v)}**.`,
    );
  },
};

const incidenceDrill: Drill = {
  key: "econ-incidence", title: "Who pays the tax?", icon: "🧾", part: 2, group: "calculate", learn: learn("markets", "tax-incidence"),
  blurb: "Split a tax between buyers and sellers.",
  make: (rng) => {
    const b = pick(rng, [1, 2, 3, 4]);
    const d = pick(rng, [1, 2, 3, 4].filter((x) => x !== b));
    const t = pick(rng, [0.5, 1, 1.5, 2]);
    const share = r2((b / (b + d)) * 100);
    return num(
      `A tax of **${$(t)} a cup** is put on cafés. Demand is P = 10 − **${b}**Q and supply is P = 2 + **${d}**Q (Q in hundreds of cups). What percentage of the tax do **buyers** bear?`,
      share,
      `The buyers' share is the demand slope ÷ (demand slope + supply slope) = ${b} ÷ (${b} + ${d}) = **${share}%**. The steeper curve is the less price-sensitive side, and it bears more: ${b > d ? "here demand is steeper, so buyers pay most of it" : "here supply is steeper, so cafés absorb most of it"}. Buyers pay ${$(r2((t * b) / (b + d)))} more per cup; cafés keep ${$(r2((t * d) / (b + d)))} less.`,
      { unit: "%", tolerance: 0.5, hint: "A percentage" },
    );
  },
};

const priceControls: Drill = {
  key: "econ-price-controls", title: "Ceilings and floors", icon: "🚧", part: 2, group: "classify", learn: learn("markets", "price-controls"),
  blurb: "Does it bite, and what happens if it does?",
  make: (rng) => {
    const eq = pick(rng, [4, 4.5, 5, 5.5]);
    const kind = rng() < 0.5 ? "ceiling" : "floor";
    const gap = pick(rng, [-1, -0.5, 0.5, 1]);
    const limit = eq + gap;
    const binds = kind === "ceiling" ? limit < eq : limit > eq;
    const right = !binds ? "No effect: it doesn't bind" : kind === "ceiling" ? "A shortage" : "Excess supply";
    return mc(rng, right, ["A shortage", "Excess supply", "No effect: it doesn't bind"],
      `The equilibrium price of a flat white is **${$(eq)}**. The government sets a price **${kind}** of **${$(limit)}**. What happens?`,
      `**${right}.** A ${kind} is a ${kind === "ceiling" ? "maximum" : "minimum"}. ${binds ? `At ${$(limit)}, ${kind === "ceiling" ? "below" : "above"} the equilibrium, ${kind === "ceiling" ? "people want more cups than cafés will make" : "cafés offer more cups than people will buy"}. Less is traded than before, so there's a deadweight loss.` : `It's ${kind === "ceiling" ? "above" : "below"} the equilibrium price, so the market price is already allowed and nothing changes.`}`);
  },
};

const tariffDrill: Drill = {
  key: "econ-tariff", title: "A tariff", icon: "🚢", part: 2, group: "calculate", learn: learn("markets", "trade-and-tariffs"),
  blurb: "Imports, local output and the revenue a tariff raises.",
  make: (rng) => {
    const world = pick(rng, [20, 25, 30]);
    const t = pick(rng, [5, 10]);
    const dA = 100, dB = 1; // demand: Q = 100 − P (thousands)
    const sC = pick(rng, [0, 5, 10]); // supply: Q = P − sC
    const demanded = dA - (world + t) * dB;
    const made = Math.max(0, world + t - sC);
    const imports = demanded - made;
    const rev = imports * t;
    return num(
      `A country imports shoes at a world price of **${$$(world)}** a pair. Local demand is **Q = 100 − P** and local supply is **Q = P − ${sC}** (Q in thousands of pairs). It adds a tariff of **${$$(t)}** a pair. How much revenue does the tariff raise, in thousands of dollars?`,
      rev,
      `With the tariff the price here is ${$$(world)} + ${$$(t)} = ${$$(world + t)}. People buy 100 − ${world + t} = ${demanded} thousand; local firms make ${world + t} − ${sC} = ${made} thousand; so ${imports} thousand are imported. Revenue = ${$$(t)} × ${imports} thousand = **${$$(rev)}** thousand. Local buyers pay it, through the higher price.`,
      { unit: "$", tolerance: 0.5, hint: "In thousands of dollars" },
    );
  },
};

/* ───────────── Part 3 ───────────── */

const diminishing: Drill = {
  key: "econ-diminishing", title: "Marginal product", icon: "☕", part: 3, group: "calculate", learn: learn("firms", "production"),
  blurb: "What does one more barista add?",
  make: (rng) => {
    const first = int(rng, 30, 45);
    const steps = [first, first + int(rng, 5, 15), int(rng, 20, 30), int(rng, 8, 15), int(rng, 2, 6)];
    const totals = steps.reduce<number[]>((acc, s) => [...acc, (acc.at(-1) ?? 0) + s], []);
    const n = int(rng, 2, 5);
    const mp = totals[n - 1] - totals[n - 2];
    return num(
      `Coffees an hour on Kōwhai's one machine:\n\n${totals.map((t, i) => `• ${i + 1} barista${i ? "s" : ""}: ${t}`).join("\n")}\n\nWhat is the marginal product of barista number **${n}**?`,
      mp,
      `Marginal product = output with ${n} − output with ${n - 1} = ${totals[n - 1]} − ${totals[n - 2]} = **${mp}** coffees an hour. ${n >= 3 ? "It's less than the one before: diminishing returns, because they share one machine." : "The second adds more than the first: splitting the jobs helps, at first."}`,
      { unit: "", tolerance: 0, hint: "Coffees an hour" },
    );
  },
};

const costsDrill: Drill = {
  key: "econ-costs", title: "Cost per coffee", icon: "📊", part: 3, group: "calculate", learn: learn("firms", "costs"),
  blurb: "Average fixed, average total and marginal cost.",
  make: (rng) => {
    const fixed = int(rng, 10, 20) * 10;
    const q1 = int(rng, 8, 16) * 10;
    const vc1 = r2(q1 * pick(rng, [1.5, 2, 2.5]));
    const vc2 = r2(vc1 + 10 * pick(rng, [2.5, 3, 3.5, 4]));
    const which = pick(rng, ["afc", "atc", "mc"] as const);
    const afc = r2(fixed / q1), atc = r2((fixed + vc1) / q1), mcv = r2((vc2 - vc1) / 10);
    const ans = which === "afc" ? afc : which === "atc" ? atc : mcv;
    const ask = which === "afc" ? `average fixed cost at ${q1} coffees` : which === "atc" ? `average total cost at ${q1} coffees` : `marginal cost per coffee of going from ${q1} to ${q1 + 10} coffees`;
    const working = which === "afc"
      ? `Average fixed cost = fixed cost ÷ coffees = ${$$(fixed)} ÷ ${q1} = **${$(afc)}**.`
      : which === "atc"
        ? `Average total cost = (fixed + variable) ÷ coffees = (${$$(fixed)} + ${$(vc1)}) ÷ ${q1} = **${$(atc)}**.`
        : `Marginal cost = extra cost ÷ extra coffees = (${$(vc2)} − ${$(vc1)}) ÷ 10 = **${$(mcv)}**. Fixed costs don't change, so they don't enter it.`;
    return num(`A café's fixed costs are **${$$(fixed)} a day**. Its variable costs are **${$(vc1)}** for ${q1} coffees and **${$(vc2)}** for ${q1 + 10}. What is the ${ask}?`, ans, working);
  },
};

const profitMax: Drill = {
  key: "econ-profit-max", title: "MR = MC", icon: "🎯", part: 3, group: "calculate", learn: learn("firms", "mr-equals-mc"),
  blurb: "Find the most profitable output from a table.",
  make: (rng) => {
    const a = pick(rng, [7, 8, 9]);
    const b = pick(rng, [0.01, 0.0125, 0.015]);
    const v = pick(rng, [1, 1.5, 2]);
    const k = pick(rng, [0.004, 0.006, 0.008]);
    const fixed = pick(rng, [100, 140, 180]);
    const rows = [100, 120, 140, 160, 180, 200, 220, 240].map((q) => {
      const p = r2(a - b * q);
      return { q, p, tr: r2(p * q), tc: r2(fixed + v * q + k * q * q) };
    });
    const best = rows.reduce((x, y) => (y.tr - y.tc > x.tr - x.tc ? y : x));
    if (best.q === 100 || best.q === 240) return profitMax.make(rng); // keep the answer inside the table
    return num(
      `Kōwhai's coffee, a day:\n\n${rows.map((r) => `• ${r.q} coffees: revenue ${$(r.tr)}, total cost ${$(r.tc)}`).join("\n")}\n\nHow many coffees a day maximise profit?`,
      best.q,
      `Profit = revenue − cost at each row; it peaks at **${best.q}** coffees (${$(r2(best.tr - best.tc))}). Same answer by the margin: up to ${best.q}, each extra 20 coffees add more to revenue than to cost (MR > MC); after it, they add more to cost.`,
      { unit: "", tolerance: 0, hint: "Coffees a day" },
    );
  },
};

const economicProfit: Drill = {
  key: "econ-economic-profit", title: "Economic profit", icon: "💰", part: 3, group: "calculate", learn: learn("firms", "economic-profit"),
  blurb: "Take the hidden opportunity costs off the accounting profit.",
  make: (rng) => {
    const profit = int(rng, 30, 90) * 1000;
    const capital = int(rng, 5, 20) * 10_000;
    const rate = pick(rng, [4, 5, 6]);
    const gap = int(rng, 0, 4) * 5000;
    const ep = profit - (capital * rate) / 100 - gap;
    return num(
      `A café's accounting profit is **${$$(profit)}**, after paying its owner a salary. The owner put in **${$$(capital)}** that could earn **${rate}%** a year elsewhere, and could earn **${$$(gap)}** more a year in a job elsewhere than the salary they take. What's the economic profit?`,
      ep,
      `Economic profit = accounting profit − opportunity costs = ${$$(profit)} − ${$$((capital * rate) / 100)} (${rate}% of ${$$(capital)}) − ${$$(gap)} (the better-paid job) = **${$$(ep)}**. ${ep > 0 ? "Positive: the café beats the owner's alternatives." : ep < 0 ? "Negative: despite the accounting profit, the owner would be better off elsewhere." : "Zero: normal profit."}`,
    );
  },
};

const SUNK = [
  ["Kōwhai spent $30,000 on a fit-out it can't sell. Should it count in deciding whether to move?", "No: it's sunk", "It's spent whether Kōwhai moves or stays, so it can't change which is better."],
  ["Kōwhai bought a $4,000 oven last year that it could sell for $2,500. Deciding whether to stop baking: does the $2,500 count?", "Yes: it differs between the options", "Stopping baking lets Kōwhai sell the oven for $2,500. It's a future amount that depends on the choice. (The original $4,000 is sunk.)"],
  ["A non-refundable $500 deposit is paid on a market stall. On the day it rains hard. Deciding whether to go: does the $500 count?", "No: it's sunk", "The deposit is gone either way. Go only if the day's likely sales beat the day's costs."],
  ["Deciding whether to open on Sunday: does Sunday's wage bill count?", "Yes: it differs between the options", "Sunday's wages are only paid if Kōwhai opens, so they're part of the decision."],
  ["A $2,000 menu redesign was paid for but customers don't like it. Deciding whether to change back: does the $2,000 count?", "No: it's sunk", "It's spent whichever menu Kōwhai uses."],
  ["Deciding whether to renew a 3-year lease: does the rent for the next 3 years count?", "Yes: it differs between the options", "Future rent is only paid if Kōwhai renews."],
] as const;

const sunk: Drill = {
  key: "econ-sunk", title: "Sunk or not?", icon: "🕳️", part: 3, group: "classify", length: 6, learn: learn("firms", "sunk-costs"),
  blurb: "Which costs belong in the decision?",
  make: (rng) => fromBank(rng, SUNK, ["No: it's sunk", "Yes: it differs between the options"], (s) => s),
};

const makeOrBuy: Drill = {
  key: "econ-make-or-buy", title: "Make or buy?", icon: "🥐", part: 3, group: "calculate", learn: learn("firms", "make-or-buy"),
  blurb: "Compare the full cost of making it with buying it in.",
  make: (rng) => {
    const n = int(rng, 4, 10) * 10;
    const buy = pick(rng, [1.8, 2, 2.2, 2.5]);
    const ingredients = pick(rng, [0.6, 0.8, 1]);
    const hours = pick(rng, [1.5, 2, 2.5]);
    const wage = 29;
    const other = pick(rng, [10, 15, 20]);
    const make = r2(n * ingredients + hours * wage + other);
    const diff = r2(n * buy - make);
    return num(
      `Kōwhai sells **${n}** croissants a day. Buying them costs **${$(buy)}** each. Baking them costs **${$(ingredients)}** of ingredients each, **${hours} hours** of a baker at **${$$(wage)}** an hour, and **${$$(other)}** a day for the oven and power. How much a day does baking save compared with buying? (Negative if buying is cheaper.)`,
      diff,
      `Buying: ${n} × ${$(buy)} = ${$(r2(n * buy))}. Baking: ${n} × ${$(ingredients)} + ${hours} × ${$$(wage)} + ${$$(other)} = ${$(make)}. Saving from baking: **${$(diff)}** a day. ${diff > 0 ? "Baking is cheaper, before the management time and the risk of a sick baker." : "Buying is cheaper: leave it to the bakery."}`,
      { tolerance: 0.01 },
    );
  },
};

const SCALE = [
  ["A café chain buys beans by the tonne at a lower price per kilo.", "Economy of scale", "Bulk buying lowers average cost as the firm grows."],
  ["A huge chain takes months to approve a new menu item.", "Diseconomy of scale", "Coordination gets harder as firms grow, raising costs."],
  ["One app and one marketing budget serve 100 cafés.", "Economy of scale", "A big fixed cost spread over many sites."],
  ["Head office adds a fourth layer of managers to oversee the regions.", "Diseconomy of scale", "More layers of management add cost as the firm grows."],
  ["A large firm borrows at a lower interest rate than a small one.", "Economy of scale", "Lenders see big firms as safer, so finance is cheaper."],
  ["Staff at a giant chain feel their effort makes no difference.", "Diseconomy of scale", "Motivation can fall as firms grow, raising cost per unit."],
] as const;

const scale: Drill = {
  key: "econ-scale", title: "Economy or diseconomy of scale?", icon: "🏬", part: 3, group: "classify", length: 6, learn: learn("firms", "economies-of-scale"),
  blurb: "Does growing bigger lower or raise cost per unit?",
  make: (rng) => fromBank(rng, SCALE, ["Economy of scale", "Diseconomy of scale"], (s) => s),
};

const ENTRY = [
  ["Cafés in a suburb earn high economic profits, and opening a café is easy. What happens over time?", "New cafés open and profits fall towards normal", "Economic profit attracts entry until it's competed away."],
  ["Cafés in a town are making losses. What happens over time?", "Some cafés close and the survivors' profits recover", "Losses drive exit, which raises the survivors' sales."],
  ["A firm earns high profits for decades in a market that needs huge investment to enter. Why might they last?", "Barriers to entry keep rivals out", "Without easy entry, profits aren't competed away."],
  ["A café finds a cheaper way to roast its own beans and earns extra profit. What's likely next?", "Others copy it and the extra profit shrinks", "Competition as a process: innovations earn profit until imitated."],
] as const;

const entry: Drill = {
  key: "econ-entry", title: "Entry and exit", icon: "🚪", part: 3, group: "classify", length: 4, learn: learn("firms", "entry-and-exit"),
  blurb: "What happens to profits over time?",
  make: (rng) => {
    const [s, right, why] = pick(rng, ENTRY);
    return mc(rng, right, ENTRY.map((e) => e[1]), s, `**${right}.** ${why}`);
  },
};

/* ───────────── Part 4 ───────────── */

const BIASES = [
  ["A wine list puts a $120 bottle at the top, and the $55 bottle starts selling better.", "Anchoring", "The first, high number shifts what feels like a reasonable price."],
  ["Customers switch to keep-cups more when told they'll avoid a 50c charge than when told they'll save 50c.", "Loss aversion", "The same money feels bigger as a loss avoided than as a gain."],
  ["Most new staff stay on whatever KiwiSaver rate they were enrolled at.", "Default effect", "Whatever happens if you do nothing is what most people end up with."],
  ["A barista means to start saving for a holiday next month, every month.", "Present bias", "Rewards now outweigh the same rewards later, so saving keeps getting put off."],
  ["A customer pays with a gift voucher and adds a cake they'd never buy with their own cash.", "Mental accounting", "Voucher money sits in a different mental account from wages, so it's spent more freely."],
  ["A café adds a $6.30 medium next to a $6.50 large, hoping the large looks like a bargain.", "Decoy effect", "A slightly worse option is added to make another look better. (The evidence for it with real products is weak.)"],
  ["A $16 big breakfast at the top of the menu makes the $11 toast look cheap.", "Anchoring", "The high first price is the anchor that the others are judged against."],
  ["Gym members keep paying for memberships they rarely use, because cancelling takes a phone call.", "Default effect", "Doing nothing keeps the membership going, so many people do nothing."],
] as const;

const bias: Drill = {
  key: "econ-bias", title: "Name the bias", icon: "🧩", part: 4, group: "classify", length: 6, learn: learn("behaviour", "how-people-decide"),
  blurb: "Which pattern of real decision-making is this?",
  make: (rng) => fromBank(rng, BIASES, ["Anchoring", "Loss aversion", "Default effect", "Present bias", "Mental accounting", "Decoy effect"], (s) => `${s} Which pattern is this?`),
};

const INFO = [
  ["Second-hand espresso machines on sale are mostly the ones with problems, because owners of good ones won't sell at an average price.", "Adverse selection", "A hidden quality before the deal drives the good items out."],
  ["After taking out full theft insurance, a café stops bothering to set its alarm.", "Moral hazard", "A hidden action after the deal: the insured takes less care."],
  ["A grinder maker offers a five-year warranty that an unreliable maker couldn't afford.", "Signalling", "The informed side shows quality with something costly to fake."],
  ["An insurer offers a cheap policy with a high excess and a dear one with a low excess, and careful drivers pick the high excess.", "Screening", "The uninformed side designs choices so types reveal themselves."],
  ["Shareholders can't see whether the manager is working hard or building an empire.", "Principal–agent problem", "Someone acting for others has different interests and can't be fully watched."],
  ["Only people who expect big dental bills buy dental insurance, so its price keeps rising.", "Adverse selection", "Buyers know their own risk; the low-risk ones drop out."],
  ["A worker paid a fixed wage with no supervision takes long breaks.", "Principal–agent problem", "Effort the employer can't see, from someone whose interests differ."],
  ["A job applicant lists a hard-won barista qualification.", "Signalling", "A qualification is believable because it's harder for weaker candidates to get."],
  ["Kōwhai offers new staff a paid trial shift before hiring.", "Screening", "Kōwhai (the uninformed side) sets up a test that good baristas are happy to take."],
  ["A delivery driver with full vehicle cover drives faster between orders.", "Moral hazard", "Insured against the cost of a crash, the driver takes more risk."],
] as const;

const infoProblem: Drill = {
  key: "econ-info-problem", title: "Which information problem?", icon: "🔍", part: 4, group: "classify", length: 6, learn: learn("behaviour", "adverse-selection"),
  blurb: "Adverse selection, moral hazard, signalling, screening, or principal and agent?",
  make: (rng) => fromBank(rng, INFO, ["Adverse selection", "Moral hazard", "Signalling", "Screening", "Principal–agent problem"], (s) => `${s} Which is this?`),
};

const lemons: Drill = {
  key: "econ-lemons", title: "The market for lemons", icon: "🍋", part: 4, group: "calculate", learn: learn("behaviour", "adverse-selection"),
  blurb: "Work out what buyers offer once the best machines leave.",
  make: (rng) => {
    const lo = pick(rng, [500, 1000, 2000]);
    const hi = pick(rng, [6000, 8000, 10000]);
    const k = pick(rng, [1.1, 1.2, 1.25]);
    const [r1, r2nd] = lemonsRounds(lo, hi, k, 2);
    return num(
      `Sellers of second-hand espresso machines value them anywhere from **${$$(lo)}** to **${$$(hi)}**, evenly spread. Only each seller knows their machine's value. Buyers would pay **${Math.round((k - 1) * 100)}% more** than a machine's value to its seller, but can't tell machines apart, so they offer ${Math.round((k - 1) * 100)}% more than the **average** value of the machines on sale.\n\nIn round 1 every machine is on sale. In round 2 only the sellers who'd accept round 1's offer are left. What do buyers offer in round 2?`,
      r2nd.price,
      `Round 1: the average value is (${$$(lo)} + ${$$(hi)}) ÷ 2 = ${$$(r1.avgValue)}, so buyers offer ${$$(r1.avgValue)} × ${k} = ${$(r1.price)}. Sellers whose machines are worth more than that keep them. Round 2: the machines left run from ${$$(lo)} to ${$(r1.price)}, an average of ${$(r2nd.avgValue)}, so buyers offer ${$(r2nd.avgValue)} × ${k} = **${$(r2nd.price)}**. Each round the best machines leave and the offer falls: adverse selection.`,
    );
  },
};

/* ───────────── Part 5 ───────────── */

const STRUCTURES = [
  ["Thousands of farms sell identical wheat at a price set on world markets.", "Perfect competition", "Many sellers, an identical product, and no control over price."],
  ["The only petrol station on a remote island.", "Monopoly", "One seller with no close substitutes nearby."],
  ["Dozens of cafés in a city, each with its own style, menu and location.", "Monopolistic competition", "Many sellers, differentiated products, easy entry."],
  ["Two supermarket groups sell most of a country's groceries.", "Oligopoly", "A few large sellers, each watching the others."],
  ["Three mobile phone networks serve the whole country.", "Oligopoly", "A few big firms whose pricing depends on each other's."],
  ["Hairdressers in a town: many of them, each a bit different, and anyone qualified can open one.", "Monopolistic competition", "Many sellers of differentiated services with easy entry."],
  ["The single company allowed to run the national power lines.", "Monopoly", "One seller, usually regulated because one network is cheaper than several (a natural monopoly)."],
  ["Thousands of sellers of identical government bonds, at prices set by the market.", "Perfect competition", "Identical products and many traders: each takes the price."],
] as const;

const structure: Drill = {
  key: "econ-structure", title: "Which market structure?", icon: "🏪", part: 5, group: "classify", length: 6, learn: learn("competition", "perfect-competition"),
  blurb: "Perfect competition, monopolistic competition, oligopoly or monopoly?",
  make: (rng) => fromBank(rng, STRUCTURES, ["Perfect competition", "Monopolistic competition", "Oligopoly", "Monopoly"], (s) => `${s} Which market structure is this closest to?`),
};

const monopolyDrill: Drill = {
  key: "econ-monopoly", title: "Monopoly price and deadweight loss", icon: "👑", part: 5, group: "calculate", learn: learn("competition", "monopoly"),
  blurb: "Find a monopoly's price, output or deadweight loss with straight-line demand.",
  make: (rng) => {
    const a = pick(rng, [8, 9, 10, 12]);
    const b = pick(rng, [0.01, 0.02, 0.04]);
    const c = pick(rng, [1, 2, 3, 4]);
    const m = monopoly({ a, b }, c);
    const comp = competitive({ a, b }, c);
    const ask = pick(rng, ["price", "quantity", "deadweight"] as const);
    const setup = `The only café at a ski field faces demand **P = ${a} − ${b}Q** (Q = coffees a day). Each coffee has a marginal cost of **${$$(c)}**. Its marginal revenue is MR = ${a} − ${2 * b}Q.`;
    const work = `MR = MC: ${a} − ${2 * b}Q = ${c}, so Q = ${a - c} ÷ ${2 * b} = ${m.q}. The price from the demand curve: ${a} − ${b} × ${m.q} = ${$(m.p)}.`;
    if (ask === "price") return num(`${setup} What price maximises its profit?`, m.p, `${work} So **${$(m.p)}**, well above the ${$$(c)} marginal cost.`);
    if (ask === "quantity") return num(`${setup} How many coffees a day maximise its profit?`, m.q, `${work} So **${m.q}** coffees a day. With competition the price would fall to ${$$(c)} and ${comp.q} would be sold.`, { unit: "" });
    return num(
      `${setup} How big is the deadweight loss a day, compared with competition (where price would equal marginal cost)?`,
      m.deadweight,
      `${work} With competition: ${a} − ${b}Q = ${c}, so Q = ${comp.q}. The deadweight loss is the triangle between ${m.q} and ${comp.q} coffees, from the price ${$(m.p)} down to MC ${$$(c)}: ½ × (${comp.q} − ${m.q}) × (${$(m.p)} − ${$$(c)}) = **${$(m.deadweight)}** a day.`,
    );
  },
};

const dominantDrill: Drill = {
  key: "econ-dominant", title: "Dominant strategy?", icon: "♟️", part: 5, group: "classify", length: 6, learn: learn("competition", "oligopoly-and-game-theory"),
  blurb: "Read a payoff matrix: is there a move that's best whatever the rival does?",
  make: (rng) => {
    // profit a day (you, rival) for each pair; symmetric game
    // no ties, so each best reply is clear-cut
    const ff = int(rng, 8, 12) * 50, dd = int(rng, 4, 8) * 50;
    const df = ff + pick(rng, [-2, -1, 1, 2, 3, 4]) * 50;
    const fd = dd + pick(rng, [-3, -2, -1, 1, 2]) * 50;
    const g: Payoffs = { full: { full: ff, discount: fd }, discount: { full: df, discount: dd } };
    const d = dominant(g);
    const right = d === "discount" ? "Discount: it's dominant" : d === "full" ? "Full price: it's dominant" : "Neither: the best move depends on the rival";
    const ans = (t: Move) => `${bestResponse(g, t) === "discount" ? "discount" : "full price"} (${$$(g[bestResponse(g, t)][t])} vs ${$$(g[bestResponse(g, t) === "full" ? "discount" : "full"][t])})`;
    return mc(
      rng, right,
      ["Discount: it's dominant", "Full price: it's dominant", "Neither: the best move depends on the rival"],
      `Two cafés choose full price or a discount. Your profit a day:\n\n• both full price: ${$$(ff)}\n• you discount, the rival keeps full price: ${$$(df)}\n• you keep full price, the rival discounts: ${$$(fd)}\n• both discount: ${$$(dd)}\n\nThe rival faces the same numbers. Do you have a dominant strategy?`,
      `**${right}.** If the rival keeps full price, your best reply is ${ans("full")}. If the rival discounts, it's ${ans("discount")}. ${d ? "The same move wins in both cases, so it's dominant." : "Different moves win, so there's no dominant strategy."}${d === "discount" && ff > dd ? ` Both discounting gives ${$$(dd)} each, less than ${$$(ff)} each at full price: a prisoner's dilemma.` : ""}`,
    );
  },
};

const REPEATED = [
  ["Two cafés on one street meet every day for years. One discounts for a week. What does the repeated-game model predict the other will do?", "Match the discount, to show undercutting doesn't pay", "In repeated games, rivals respond to price cuts; the threat of a price war is what keeps prices up."],
  ["Two cafés keep prices high for years without ever talking to each other. What is this?", "Tacit collusion: legal, as nothing is agreed", "High prices sustained by repeated play, without an agreement, aren't illegal."],
  ["Two café owners agree over a beer to both charge $5.80. What is this?", "A cartel: an illegal agreement to fix prices", "Agreeing prices with a rival is cartel conduct, even informally."],
  ["A food truck parks at a festival for one day only, next to another truck. What's most likely?", "Both undercut: with no tomorrow, the one-shot dilemma wins", "Without repeated play there's no future punishment, so the dominant move (discounting) takes over."],
  ["A rival announces it will match any price cut within a day. What does that do?", "Makes discounting less tempting, so prices tend to stay higher", "If a cut is matched at once, it wins no customers, so nobody cuts."],
] as const;

const repeated: Drill = {
  key: "econ-repeated", title: "Repeated games", icon: "🔁", part: 5, group: "classify", length: 5, learn: learn("competition", "oligopoly-and-game-theory"),
  blurb: "What happens when rivals meet again and again?",
  make: (rng) => {
    const [s, right, why] = pick(rng, REPEATED);
    return mc(rng, right, REPEATED.map((r) => r[1]).filter((x) => x !== right).slice(0, 3), s, `**${right}.** ${why}`);
  },
};

const priceDiscrimination: Drill = {
  key: "econ-price-discrimination", title: "Price discrimination", icon: "🎟️", part: 5, group: "calculate", learn: learn("competition", "price-discrimination"),
  blurb: "Set the best price for each group of customers.",
  make: (rng) => {
    const c = pick(rng, [1, 1.5, 2]);
    const office = { a: pick(rng, [8, 9, 10]), b: 0.05 };
    const students = { a: pick(rng, [4.5, 5, 5.5]), b: 0.05 };
    const who = pick(rng, ["students", "office workers"] as const);
    const d = who === "students" ? students : office;
    const g = groupPrice(d, c);
    return num(
      `Kōwhai can charge students (with ID) a different price from office workers. Each coffee costs **${$(c)}** at the margin. Demand a day:\n\n• office workers: P = ${office.a} − 0.05Q\n• students: P = ${students.a} − 0.05Q\n\nWhat price should it charge **${who}**? (For each group, MR = a − 0.1Q.)`,
      g.p,
      `For ${who}: MR = ${d.a} − 0.1Q = ${$(c)}, so Q = ${r2(d.a - c)} ÷ 0.1 = ${g.q}. Price: ${d.a} − 0.05 × ${g.q} = **${$(g.p)}**. Each group's price is halfway between its top price (${$$(d.a)}) and the marginal cost: the more price-sensitive group, students, gets the lower price.`,
    );
  },
};

const platform: Drill = {
  key: "econ-platform", title: "A delivery app's cut", icon: "📱", part: 5, group: "calculate", learn: learn("competition", "platforms"),
  blurb: "What's left of an order after the app's commission and the ingredients?",
  make: (rng) => {
    const order = int(rng, 5, 12) * 5;
    const com = pick(rng, [0.2, 0.25, 0.3, 0.35]);
    const ing = 0.3;
    const left = r2(order * (1 - com - ing));
    return num(
      `A delivery app takes **${Math.round(com * 100)}%** of each order as commission. Ingredients are **30%** of the menu price. On a **${$$(order)}** order, how much does Kōwhai have left to cover packaging, staff and its other costs?`,
      left,
      `Commission: ${$$(order)} × ${Math.round(com * 100)}% = ${$(r2(order * com))}. Ingredients: ${$$(order)} × 30% = ${$(r2(order * ing))}. Left: ${$$(order)} − ${$(r2(order * com))} − ${$(r2(order * ing))} = **${$(left)}**, against ${$(r2(order * (1 - ing)))} for the same food eaten in. Kōwhai pays that because the app has the customers: the network effect.`,
    );
  },
};

const LAW = [
  ["Two cafés agree to charge the same price for flat whites.", "Illegal: a cartel (price fixing)", "Agreeing prices with a rival is cartel conduct."],
  ["A café raises its prices after seeing a rival raise theirs, without any contact.", "Legal: deciding your own prices", "Following a rival's public prices isn't an agreement."],
  ["Two builders agree who will put in the lowest bid for each council job.", "Illegal: a cartel (bid rigging)", "Rigging bids is one of the core kinds of cartel conduct."],
  ["A firm becomes the biggest in its market by offering better products.", "Legal: being big isn't an offence", "The law targets conduct and mergers, not size or success."],
  ["Two bakeries agree that one supplies the north of the city and the other the south.", "Illegal: a cartel (market sharing)", "Sharing out customers or areas is cartel conduct."],
  ["A dominant supplier refuses to supply a small rival, to drive it out of business.", "Possibly illegal: misuse of market power", "A firm with substantial market power can't use it to harm competition."],
  ["One of three cafés on a strip buys out a second.", "Could be reviewed: a merger that may lessen competition", "Regulators can block mergers that substantially lessen competition."],
] as const;

const competitionLaw: Drill = {
  key: "econ-competition-law", title: "Legal or not?", icon: "🏛️", part: 5, group: "classify", length: 6, learn: learn("competition", "competition-policy"),
  blurb: "Spot cartels, mergers and legal competition.",
  make: (rng) => {
    const [s, right, why] = pick(rng, LAW);
    const wrong = shuffle(rng, [...new Set(LAW.map((l) => l[1]))].filter((x) => x !== right)).slice(0, 3);
    return mc(rng, right, wrong, `${s} Under competition law, which is it?`, `**${right}.** ${why}`);
  },
};

/* ───────────── Part 6 ───────────── */

const vmp: Drill = {
  key: "econ-vmp", title: "How many to hire?", icon: "👷", part: 6, group: "calculate", learn: learn("labour", "labour-markets"),
  blurb: "Hire while the next worker adds more than they cost.",
  make: (rng) => {
    const mps = [int(rng, 35, 45), int(rng, 46, 55), int(rng, 25, 34), int(rng, 12, 20), int(rng, 3, 8)];
    const output = mps.reduce((o, m) => [...o, o[o.length - 1] + m], [0]);
    const margin = pick(rng, [3, 3.5, 4]);
    const wage = pick(rng, [25, 28.99, 32, 45, 60]);
    const { hires, values } = hiresAtWage(output, margin, wage);
    return num(
      `In the morning rush a café makes this many coffees an hour with 1 to 5 baristas on its one machine: ${output.slice(1).join(", ")}. Each coffee leaves **${$(margin)}** after ingredients. A barista costs **${$(wage)}** an hour. How many baristas should it have on in the rush?`,
      hires,
      `What each extra barista adds: ${mps.map((m, i) => `${m} coffees × ${$(margin)} = ${$(values[i])}`).join("; ")}. Keep hiring while that's at least ${$(wage)}: **${hires}** barista${hires === 1 ? "" : "s"}. ${hires < 5 ? `Barista ${hires + 1} would add only ${$(values[hires])}.` : "Even the fifth adds more than they cost."}`,
      { unit: "" },
    );
  },
};

const LABOUR_SHIFTS = [
  ["A faster espresso machine lets each barista make more coffees an hour.", "Wage up, employment up", "Each barista adds more, so labour demand rises."],
  ["Café sales fall in a recession.", "Wage down, employment down", "Each barista's coffees are worth less in total, so labour demand falls."],
  ["Thousands of students arrive in town for the university year.", "Wage down, employment up", "More people want café work: labour supply rises."],
  ["A new factory nearby offers well-paid jobs, and many baristas leave for it.", "Wage up, employment down", "Fewer people want barista work at each wage: labour supply falls."],
  ["Flat whites become more fashionable and sell for more.", "Wage up, employment up", "What each barista makes is worth more, so labour demand rises."],
  ["A rule change lets more working-holiday visitors take café jobs.", "Wage down, employment up", "Labour supply rises."],
] as const;

const labourShift: Drill = {
  key: "econ-labour-shift", title: "What happens to wages?", icon: "📈", part: 6, group: "classify", length: 6, learn: learn("labour", "labour-markets"),
  blurb: "A change in labour demand or supply: which way do the wage and jobs move?",
  make: (rng) => fromBank(rng, LABOUR_SHIFTS, ["Wage up, employment up", "Wage down, employment down", "Wage down, employment up", "Wage up, employment down"], (s) => `${s} In a competitive market for baristas, what happens?`),
};

const TOWN = { a: 40, b: 0.4, c: 16, d: 0.4 };
const labourModel: Drill = {
  key: "econ-labour-model", title: "A minimum wage: two models", icon: "⚖️", part: 6, group: "classify", length: 6, learn: learn("labour", "monopsony"),
  blurb: "Does a minimum wage raise, lower or leave employment unchanged? It depends on the model.",
  make: (rng) => {
    const mono = rng() < 0.5;
    // values that give whole numbers of workers, and (for monopsony) stay at or below the competitive wage of $28
    const min = pick(rng, mono ? [22, 23, 26, 28] : [22, 26, 30, 32]);
    const D = { a: TOWN.a, b: TOWN.b }, S = { c: TOWN.c, d: TOWN.d };
    const before = mono ? labourMonopsony(D, S) : labourCompetitive(D, S);
    const after = mono ? labourMonopsony(D, S, min) : labourCompetitive(D, S, min);
    const right = after.employed > before.employed ? "Employment rises" : after.employed < before.employed ? "Employment falls" : "No change";
    const setup = mono
      ? `The only employer of baristas in a town pays **${$$(before.wage)}** and employs **${before.employed}**. With many competing employers the wage would be ${$$(28)} for 30 baristas.`
      : `Many cafés compete for baristas in a town. The wage is **${$$(before.wage)}**, with **${before.employed}** employed.`;
    const why = !after.binds
      ? `The minimum of ${$$(min)} is below the ${$$(before.wage)} already paid, so it changes nothing.`
      : mono && after.employed > before.employed
        ? `The employer can no longer hold the wage down by hiring fewer: at ${$$(min)} it hires up to the ${after.employed} people willing to work for that, more than ${before.employed}.`
        : `At ${$$(min)} each extra barista costs more than the value of what the last one adds, so employers hire only ${after.employed}, and ${after.unemployed} more people want work at that wage but can't find it.`;
    return mc(rng, right, ["Employment rises", "Employment falls", "No change"].filter((x) => x !== right), `${setup} A minimum wage of **${$$(min)}** is introduced. What happens to the number employed?`, `**${right}.** ${why}`);
  },
};

const monopsonyDrill: Drill = {
  key: "econ-monopsony", title: "Monopsony wage and jobs", icon: "🏔️", part: 6, group: "calculate", learn: learn("labour", "monopsony"),
  blurb: "Find a wage-setting employer's employment or wage.",
  make: (rng) => {
    const k = pick(rng, [0.2, 0.4]);
    const gap = pick(rng, [24, 36]);
    const c = pick(rng, [12, 16, 20]);
    const a = c + gap;
    const D = { a, b: k }, S = { c, d: k };
    const m = labourMonopsony(D, S);
    const comp = labourCompetitive(D, S);
    const ask = pick(rng, ["jobs", "wage"] as const);
    const setup = `The only big employer in a town faces labour supply **w = ${c} + ${k}L** (the wage needed to attract L workers). The value of the L-th worker is **w = ${a} − ${k}L**. To hire one more it must raise everyone's wage, so its marginal cost of labour is MCL = ${c} + ${2 * k}L.`;
    const work = `It hires where MCL equals the value of the next worker: ${c} + ${2 * k}L = ${a} − ${k}L, so L = ${gap} ÷ ${r2(3 * k)} = ${m.employed}. It pays the lowest wage that attracts them: ${c} + ${k} × ${m.employed} = ${$(m.wage)}.`;
    if (ask === "jobs") return num(`${setup} How many workers does it employ?`, m.employed, `${work} So **${m.employed}** workers, fewer than the ${comp.employed} that competing employers would hire.`, { unit: "" });
    return num(`${setup} What wage does it pay?`, m.wage, `${work} So **${$(m.wage)}**, below the ${$(comp.wage)} competing employers would pay.`);
  },
};

const minimumWageDrill: Drill = {
  key: "econ-minimum-wage", title: "A minimum wage above the market", icon: "🧮", part: 6, group: "calculate", learn: learn("labour", "minimum-wage"),
  blurb: "In the competitive model: how many people want work at the minimum but can't find it?",
  make: (rng) => {
    const a = pick(rng, [40, 44]), c = pick(rng, [16, 20]);
    const D = { a, b: 0.4 }, S = { c, d: 0.4 };
    const free = labourCompetitive(D, S);
    const min = free.wage + pick(rng, [2, 4, 6]);
    const o = labourCompetitive(D, S, min);
    const want = r2((min - c) / 0.4);
    return num(
      `In a competitive market for café workers, demand is **w = ${a} − 0.4L** and supply is **w = ${c} + 0.4L**. Without a minimum the wage is ${$$(free.wage)}. A minimum wage of **${$$(min)}** is set. How many people want work at that wage but can't find it?`,
      o.unemployed,
      `Employers hire where demand meets the minimum: ${a} − 0.4L = ${min}, so L = ${o.employed}. People wanting work at ${$$(min)}: ${c} + 0.4L = ${min}, so L = ${want}. The gap: ${want} − ${o.employed} = **${o.unemployed}**. That's the competitive model's prediction; with monopsony, or other adjustments, the real effect can be smaller.`,
      { unit: "" },
    );
  },
};

const PAY_GAPS = [
  ["A miner on a remote site earns more than a factory worker with the same skills in town.", "Compensating differential", "Extra pay makes up for isolation and danger."],
  ["A barista with five years' experience earns more than a new starter.", "Human capital", "Experience builds skills that make them more productive."],
  ["An employer hires the applicant with a degree for a job that doesn't use the degree's content.", "Signalling", "The degree shows ability and persistence the employer can't see directly."],
  ["A night-shift baker earns more per hour than the day shift.", "Compensating differential", "The extra pays for unsocial hours."],
  ["An engineer who trained for six years earns more than someone who left school at 16.", "Human capital", "Training made them more productive, so their work is worth more."],
  ["Two equally skilled baristas are paid differently only because of their ethnicity.", "Discrimination", "Different pay for the same work because of who someone is: unlawful in New Zealand."],
  ["A café prefers applicants who finished a hospitality certificate, even though it trains everyone itself.", "Signalling", "Finishing the certificate shows commitment, even if the café teaches the skills."],
] as const;

const payGaps: Drill = {
  key: "econ-pay-gaps", title: "Why the pay gap?", icon: "🎓", part: 6, group: "classify", length: 6, learn: learn("labour", "human-capital"),
  blurb: "Human capital, a compensating differential, signalling or discrimination?",
  make: (rng) => fromBank(rng, PAY_GAPS, ["Human capital", "Compensating differential", "Signalling", "Discrimination"], (s) => `${s} Which explanation fits best?`),
};

const incomeShare: Drill = {
  key: "econ-income-share", title: "Income shares", icon: "📊", part: 6, group: "calculate", learn: learn("labour", "inequality"),
  blurb: "Work out what share of income goes to the top or bottom of a town.",
  make: (rng) => {
    const inc = [int(rng, 2, 4), int(rng, 4, 6), int(rng, 6, 8), int(rng, 8, 11), int(rng, 14, 30)].map((x) => x * 10_000);
    const total = inc.reduce((s, x) => s + x, 0);
    const top = rng() < 0.5;
    const part = top ? inc[4] : inc[0] + inc[1];
    const share = r2((part / total) * 100);
    return num(
      `A town has five households, each a fifth of the people, with incomes of ${inc.map((x) => $$(x)).join(", ")}. What percentage of all income goes to the ${top ? "**top fifth**" : "**bottom two-fifths**"}? (To 2 decimal places.)`,
      share,
      `Total income: ${inc.map((x) => $$(x)).join(" + ")} = ${$$(total)}. The ${top ? "top fifth" : "bottom two-fifths"} get${top ? "s" : ""} ${top ? $$(part) : `${$$(inc[0])} + ${$$(inc[1])} = ${$$(part)}`}, so ${$$(part)} ÷ ${$$(total)} = **${share}%**. ${top ? "With equal incomes it would be 20%." : "With equal incomes it would be 40%."} That's one point on the Lorenz curve.`,
      { unit: "%", tolerance: 0.01 },
    );
  },
};

const EXTERNALITIES = [
  ["A factory's smoke dirties washing hung out in nearby gardens.", "Negative externality", "A harm to others that the factory doesn't pay for."],
  ["A neighbour gets vaccinated against measles.", "Positive externality", "It also protects people around them, who don't pay for it."],
  ["A café buys beans from a roaster at an agreed price.", "No externality", "Both sides chose the deal and bear its costs and benefits."],
  ["Drivers in the rush hour slow each other down.", "Negative externality", "Each car adds to the delay for everyone else."],
  ["A firm's research is published and other firms build on it.", "Positive externality", "Others gain from the knowledge without paying for it."],
  ["A bar's late-night noise keeps the street awake.", "Negative externality", "Lost sleep is a cost the bar doesn't pay."],
  ["A homeowner restores a heritage villa that the whole street enjoys looking at.", "Positive externality", "Passers-by benefit without paying."],
  ["A customer pays more for a bigger coffee.", "No externality", "The cost and benefit stay with the buyer and the seller."],
] as const;

const externalityKind: Drill = {
  key: "econ-externality-kind", title: "Spot the externality", icon: "🏭", part: 6, group: "classify", length: 6, learn: learn("labour", "externalities"),
  blurb: "Negative, positive, or no externality at all?",
  make: (rng) => fromBank(rng, EXTERNALITIES, ["Negative externality", "Positive externality", "No externality"], (s) => `${s} Which is it?`),
};

const externalityLoss: Drill = {
  key: "econ-externality-loss", title: "The cost of an externality", icon: "🌊", part: 6, group: "calculate", learn: learn("labour", "externalities"),
  blurb: "Find the best output, and the deadweight loss when the harm is ignored.",
  make: (rng) => {
    const a = pick(rng, [800, 1000, 1200]), c = pick(rng, [100, 200]), harm = pick(rng, [100, 200, 300]);
    const m = { a, b: 1, c, d: 1, harm };
    const o = withPigouTax(m, 0);
    const ask = pick(rng, ["best", "loss"] as const);
    const setup = `A works upstream of a river faces demand **P = ${a} − Q** and its own cost of each batch is **P = ${c} + Q** (Q = batches a week). Each batch also does **${$$(harm)}** of harm downstream, which the works doesn't pay.`;
    const work = `Left alone: ${a} − Q = ${c} + Q, so Q = ${o.q}. Counting the harm, the full cost is ${c + harm} + Q, and the best output is where ${a} − Q = ${c + harm} + Q: Q = ${o.best}.`;
    if (ask === "best") return num(`${setup} What output is best for everyone, counting the harm?`, o.best, `${work} So **${o.best}** batches, ${o.q - o.best} fewer than the works makes.`, { unit: "" });
    return num(`${setup} What is the deadweight loss a week from ignoring the harm?`, o.deadweight, `${work} The extra ${o.q - o.best} batches each cost more than they're worth; the gap grows from $0 to ${$$(harm)}, a triangle: ½ × ${o.q - o.best} × ${$$(harm)} = **${$$(o.deadweight)}** a week.`);
  },
};

const pigou: Drill = {
  key: "econ-pigou", title: "A tax or a cap", icon: "🧰", part: 6, group: "calculate", learn: learn("labour", "fixing-externalities"),
  blurb: "Set the right pollution tax, or find the permit price under a cap.",
  make: (rng) => {
    const a = pick(rng, [800, 1000, 1200]), c = pick(rng, [100, 200]), harm = pick(rng, [100, 200, 300]);
    const m = { a, b: 1, c, d: 1, harm };
    const ask = pick(rng, ["tax", "permit"] as const);
    const setup = `A works faces demand **P = ${a} − Q**, its own cost per batch is **P = ${c} + Q**, and each batch does **${$$(harm)}** of harm downstream.`;
    if (ask === "tax") {
      const best = withPigouTax(m, harm);
      return num(`${setup} What tax per batch makes the works choose the best output?`, harm, `A Pigouvian tax equals the harm per unit: **${$$(harm)}**. Then the works' cost per batch is ${c + harm} + Q, and it chooses ${a} − Q = ${c + harm} + Q: Q = ${best.q}, the best output.`);
    }
    const cap = pick(rng, [200, 250, 300, 350].filter((q) => q < (a - c) / 2));
    const k = withCap(m, cap);
    return num(
      `${setup} Instead of a tax, the government issues permits for **${cap}** batches a week, which firms can trade. What will a permit sell for?`,
      k.permit,
      `At ${cap} batches, buyers pay ${a} − ${cap} = ${$$(a - cap)} a batch, and a batch costs ${c} + ${cap} = ${$$(c + cap)} to make. The gap is what a permit is worth: **${$$(k.permit)}**. ${Math.abs(k.permit - harm) < 0.01 ? "That equals the harm: this cap gives the same result as the right tax." : k.permit > harm ? `That's more than the ${$$(harm)} harm: the cap is tighter than the best output.` : `That's less than the ${$$(harm)} harm: the cap is looser than the best output.`}`,
    );
  },
};

const GOODS = [
  ["Streetlights on a public road.", "Public good", "Nobody can be kept from the light, and one person's use doesn't reduce another's."],
  ["A flat white.", "Private good", "If you drink it, I can't, and the café can refuse to serve you without payment."],
  ["Fish in the open ocean.", "Common resource", "Anyone can fish, but every fish caught is one fewer for others."],
  ["A streaming service.", "Club good", "Non-payers can be kept out, but one more viewer doesn't take anything from the others."],
  ["National defence.", "Public good", "It protects everyone at once, payers or not."],
  ["Milk in a shared office fridge.", "Common resource", "Anyone can take it, and what one person uses is gone for others."],
  ["A gym membership.", "Club good", "Excludable, and not rival until it's crowded."],
  ["A sandwich from Kōwhai's cabinet.", "Private good", "Rival and excludable."],
] as const;

const goodsType: Drill = {
  key: "econ-goods-type", title: "What kind of good?", icon: "🌳", part: 6, group: "classify", length: 6, learn: learn("labour", "public-goods"),
  blurb: "Private good, public good, common resource or club good?",
  make: (rng) => fromBank(rng, GOODS, ["Private good", "Public good", "Common resource", "Club good"], (s) => `${s} What kind of good is this?`),
};

const FAILURES = [
  ["A river is polluted by the farms and factories along it.", "Market failure: an externality", "The polluters don't pay for the harm downstream."],
  ["Nobody pays for a lighthouse, because every passing ship benefits anyway.", "Market failure: a public good", "Free-riding means too little is provided."],
  ["A regulator's top staff keep leaving for well-paid jobs at the firms they oversaw, and its rules favour those firms.", "Government failure: regulatory capture", "The regulator ends up serving the industry."],
  ["A cap on rents leads landlords to sell their flats as owner-occupied homes, shrinking the rental supply.", "Government failure: unintended consequences", "People respond to the incentive the rule actually creates."],
  ["A subsidy for one industry is passed because its workers vote in a marginal seat, though it costs taxpayers more than it saves.", "Government failure: political incentives", "Concentrated, visible benefits win over thinly spread costs."],
  ["Fishing boats over-fish a stock until it collapses.", "Market failure: a common resource", "Each boat gains from its catch but shares the cost of a smaller stock."],
] as const;

const failure: Drill = {
  key: "econ-failure", title: "Market or government failure?", icon: "🏛️", part: 6, group: "classify", length: 6, learn: learn("labour", "government-failure"),
  blurb: "Name the kind of failure.",
  make: (rng) => {
    const [s, right, why] = pick(rng, FAILURES);
    const wrong = shuffle(rng, [...new Set(FAILURES.map((f) => f[1]))].filter((x) => x !== right)).slice(0, 3);
    return mc(rng, right, wrong, `${s} What's going wrong?`, `**${right}.** ${why}`);
  },
};

/* ───────────── Part 7 ───────────── */

const r1 = (n: number) => Math.round(n * 10) / 10;

const IN_GDP = [
  ["Kōwhai sells a flat white to a customer.", "Counted in GDP", "It's a final good, produced and sold in New Zealand."],
  ["A roaster sells beans to Kōwhai, which uses them in its coffees.", "Not counted separately", "The beans are an intermediate good: their value is already inside the price of the coffee, so counting them again would count them twice."],
  ["Aroha cooks dinner for her family at home.", "Not counted", "Unpaid work at home isn't sold, so GDP leaves it out, though it's real production."],
  ["Kōwhai buys a new espresso machine made in Italy.", "Not counted", "Investment counts as spending, but an imported machine was produced in Italy, so it adds to Italy's GDP. The import is taken off."],
  ["A builder in Hamilton builds a new house.", "Counted in GDP", "A new house is new production (investment)."],
  ["Someone sells a 1990s house to a new owner.", "Not counted", "The house was counted when it was built; a resale is a swap of an existing asset. The agent's fee, a service produced now, is counted."],
  ["The government pays a pension to a retiree.", "Not counted", "It's a transfer: no good or service is produced in return. It's counted later if the retiree spends it on something produced."],
  ["A New Zealand farmer sells milk powder to China.", "Counted in GDP", "It's produced in New Zealand; exports count, wherever the buyer is."],
] as const;

const gdpCounted: Drill = {
  key: "econ-gdp-counted", title: "Is it in GDP?", icon: "📊", part: 7, group: "classify", length: 6, learn: learn("economy", "gdp"),
  blurb: "Decide whether each item adds to New Zealand's GDP.",
  make: (rng) => fromBank(rng, IN_GDP, ["Counted in GDP", "Not counted", "Not counted separately"], (s) => `${s} Does it add to New Zealand's GDP?`),
};

const realGrowth: Drill = {
  key: "econ-real-growth", title: "Real growth", icon: "📈", part: 7, group: "calculate", learn: learn("economy", "gdp"),
  blurb: "Take inflation out of nominal GDP growth.",
  make: (rng) => {
    const base = int(rng, 30, 45) * 10;
    const nominal = pick(rng, [3, 4, 5, 6, 7, 8]);
    const prices = pick(rng, [1, 2, 3, 4, 5]);
    const now = r2(base * (1 + nominal / 100));
    const real = r1(((1 + nominal / 100) / (1 + prices / 100) - 1) * 100);
    return num(
      `GDP rose from **$${base} billion** to **$${now} billion** in a year (in each year's own prices). Prices in general rose **${prices}%**. By how much did real GDP grow? (To one decimal place.)`,
      real,
      `Nominal growth: ${now} ÷ ${base} = ${nominal}%. Taking out prices: (1 + ${nominal / 100}) ÷ (1 + ${prices / 100}) − 1 = **${real}%** (close to the quick estimate ${nominal}% − ${prices}% = ${nominal - prices}%). The rest of the rise was just higher prices.`,
      { unit: "%", tolerance: 0.15 },
    );
  },
};

const unemploymentRate: Drill = {
  key: "econ-unemployment-rate", title: "The unemployment rate", icon: "🧑‍💼", part: 7, group: "calculate", learn: learn("economy", "unemployment"),
  blurb: "Work out the unemployment rate from a town's numbers.",
  make: (rng) => {
    const employed = int(rng, 50, 80) * 100;
    const unemployed = int(rng, 2, 7) * 100;
    const out = int(rng, 20, 40) * 100;
    const rate = r1((unemployed / (employed + unemployed)) * 100);
    return num(
      `A town has **${employed.toLocaleString("en-NZ")}** adults in work, **${unemployed}** without work who are available and looking, and **${out.toLocaleString("en-NZ")}** who are studying, retired or not looking. What is the unemployment rate? (To one decimal place.)`,
      rate,
      `The labour force is the employed plus the unemployed: ${employed.toLocaleString("en-NZ")} + ${unemployed} = ${(employed + unemployed).toLocaleString("en-NZ")}. The rate is ${unemployed} ÷ ${(employed + unemployed).toLocaleString("en-NZ")} = **${rate}%**. The ${out.toLocaleString("en-NZ")} not looking aren't in the labour force, so they don't count either way.`,
      { unit: "%", tolerance: 0.1 },
    );
  },
};

const KINDS = [
  ["A barista quits to look for a café closer to home, and takes three weeks to find one.", "Frictional", "Searching and moving between jobs takes time, even when jobs are there."],
  ["A recession cuts spending everywhere, and cafés across the country cut staff.", "Cyclical", "Too little spending in the whole economy: the kind that rises in a downturn."],
  ["A factory closes after automating, and its machine operators' skills don't fit the jobs in town.", "Structural", "A mismatch between skills (or places) and the jobs available, which lasts longer."],
  ["A graduate spends two months applying for jobs after finishing a degree.", "Frictional", "New entrants searching for their first job are part of normal job search."],
  ["Construction slows sharply when interest rates rise, and builders across the country lose work.", "Cyclical", "A fall in demand across the economy: when spending recovers, so do the jobs."],
  ["Online shopping closes many small shops in town centres, and shop staff lack the skills the new warehouse jobs need.", "Structural", "The economy's structure has changed; the old jobs won't come back."],
] as const;

const unemploymentKind: Drill = {
  key: "econ-unemployment-kind", title: "Which kind of unemployment?", icon: "🔎", part: 7, group: "classify", length: 6, learn: learn("economy", "unemployment"),
  blurb: "Frictional, structural or cyclical?",
  make: (rng) => fromBank(rng, KINDS, ["Frictional", "Structural", "Cyclical"], (s) => `${s} Which kind of unemployment is this?`),
};

const cpiDrill: Drill = {
  key: "econ-cpi", title: "Inflation from the CPI", icon: "🎈", part: 7, group: "calculate", learn: learn("economy", "inflation"),
  blurb: "Work out annual inflation from two CPI readings.",
  make: (rng) => {
    const start = int(rng, 1100, 1300);
    const rate = pick(rng, [1.5, 2, 2.5, 3, 3.7, 4.5, 6, 7.3]);
    const end = Math.round(start * (1 + rate / 100));
    const got = r1(((end - start) / start) * 100);
    return num(
      `The CPI was **${start}** a year ago and is **${end}** now. What is annual inflation? (To one decimal place.)`,
      got,
      `(${end} − ${start}) ÷ ${start} = ${end - start} ÷ ${start} = **${got}%**. The CPI's level means nothing on its own; only the change does.`,
      { unit: "%", tolerance: 0.1 },
    );
  },
};

const SHOCKS = [
  ["Oil prices double after a war in the Middle East.", "Prices up, output down", "A supply (cost) shock: dearer energy raises costs at every level of output. Stagflation."],
  ["Business and household confidence surges, and spending rises.", "Prices up, output up", "A demand shock: more spending raises output and prices together."],
  ["Overseas buyers cut their orders of New Zealand dairy and meat.", "Prices down, output down", "A fall in demand (exports): output and inflation both fall."],
  ["A new technology lets firms produce more with the same inputs.", "Prices down, output up", "A good supply shock: costs fall, so output rises and prices fall (or rise more slowly)."],
  ["A drought cuts farm output and pushes up food prices.", "Prices up, output down", "A bad supply shock: less is produced, at higher prices."],
  ["The government cuts income tax across the board in a slump.", "Prices up, output up", "More after-tax income means more spending: a demand shock, pushing output and prices up."],
  ["Interest rates rise sharply and households cut spending.", "Prices down, output down", "Less spending is a negative demand shock: output falls and inflation eases."],
  ["Shipping costs fall back to normal after a supply-chain jam clears.", "Prices down, output up", "Lower costs are a good supply shock."],
] as const;

const shockDrill: Drill = {
  key: "econ-shock", title: "Demand or supply shock?", icon: "⚡", part: 7, group: "classify", length: 8, learn: learn("economy", "ad-as"),
  blurb: "Predict what a shock does to output and prices in the short run.",
  make: (rng) => fromBank(rng, SHOCKS, ["Prices up, output up", "Prices up, output down", "Prices down, output down", "Prices down, output up"], (s) => `${s} In the short run, what happens to the price level and output?`),
};

const realRate: Drill = {
  key: "econ-real-rate", title: "The real interest rate", icon: "🎛️", part: 7, group: "calculate", learn: learn("economy", "three-equation-model"),
  blurb: "Interest rate minus inflation: is policy tight or loose?",
  make: (rng) => {
    const rate = pick(rng, [1, 2, 3, 3.5, 4.5, 5.5, 6, 7]);
    const infl = pick(rng, [1.5, 2, 3, 4, 5, 6, 7]);
    const real = r1(rate - infl);
    const neutral = 1;
    return num(
      `The policy rate is **${rate}%** and inflation is **${infl}%**. What is the real interest rate? (Type a negative number if it's below zero.)`,
      real,
      `Real rate = interest rate − inflation = ${rate} − ${infl} = **${real}%**. ${real > neutral ? `That's above a neutral rate of about ${neutral}%, so policy is slowing the economy.` : real < neutral ? `That's below a neutral rate of about ${neutral}%, so policy is still speeding the economy up, even if the rate sounds high.` : "That's about neutral."}`,
      { unit: "%", tolerance: 0.05 },
    );
  },
};

const policyRule: Drill = {
  key: "econ-policy-rule", title: "What would the rule say?", icon: "📐", part: 7, group: "calculate", learn: learn("economy", "three-equation-model"),
  blurb: "Set the policy rate with the simulator's rule.",
  make: (rng) => {
    const infl = pick(rng, [1, 1.5, 2.5, 3, 4, 5, 6, 7]);
    const rate = r2(infl + 1 + (infl - 2));
    return num(
      `In the central bank simulator the target is **2%**, the neutral real rate is **1%**, and the rule is: rate = inflation + neutral rate + (inflation − target). Inflation is **${infl}%**. What rate does the rule set?`,
      rate,
      `${infl} + 1 + (${infl} − 2) = **${rate}%**. The real rate is then ${rate} − ${infl} = ${r2(rate - infl)}%, ${infl > 2 ? "above neutral, to slow the economy and bring inflation down" : infl < 2 ? "below neutral, to speed the economy up and lift inflation" : "neutral, because inflation is on target"}.`,
      { unit: "%", tolerance: 0.05 },
    );
  },
};

const MONEY_Q = [
  ["A bank lends $20,000 to a business, crediting its account.", "Money created", "The loan (the bank's asset) and the new deposit (its liability) appear together: new bank money."],
  ["A business repays $5,000 of its loan from its bank account.", "Money destroyed", "The deposit and the loan both fall: repaying a loan cancels bank money."],
  ["Kōwhai pays a supplier who banks with a different bank.", "Money moves, total unchanged", "One deposit falls and another rises by the same amount; the banks settle with reserves."],
  ["A customer withdraws $200 in cash from an ATM.", "Money moves, total unchanged", "A deposit turns into notes: the form of money changes, not the total."],
  ["A homeowner takes out a $400,000 mortgage to buy a house.", "Money created", "The bank creates a new deposit when it lends, and it's paid to the seller: new bank money."],
  ["Kōwhai pays off its overdraft from its takings.", "Money destroyed", "Paying down an overdraft is repaying a loan: deposits and lending fall together."],
] as const;

const moneyCreation: Drill = {
  key: "econ-money-creation", title: "Created, moved or destroyed?", icon: "🏦", part: 7, group: "classify", length: 6, learn: learn("economy", "money-and-banks"),
  blurb: "What happens to the amount of money?",
  make: (rng) => fromBank(rng, MONEY_Q, ["Money created", "Money destroyed", "Money moves, total unchanged"], (s) => `${s} What happens to the total amount of money in the economy?`),
};

const OCR_Q = [
  ["The Reserve Bank raises the OCR. What happens to floating mortgage rates?", "They rise", "Banks' funding costs follow the OCR, and they pass it on to floating rates within days."],
  ["The Reserve Bank raises the OCR. What tends to happen to the NZ dollar?", "It rises", "Higher New Zealand interest rates attract overseas money, which pushes the dollar up."],
  ["The Reserve Bank raises the OCR. What happens to term deposit rates?", "They rise", "Banks pay more for deposits when their other funding costs rise."],
  ["The Reserve Bank cuts the OCR. What happens to the incentive to borrow for a new espresso machine?", "It rises", "Cheaper loans make investment more attractive."],
  ["The Reserve Bank cuts the OCR. What tends to happen to the NZ dollar?", "It falls", "Lower rates make New Zealand less attractive to overseas savers, so the dollar falls."],
  ["The Reserve Bank raises the OCR. What tends to happen to house prices?", "They fall", "Dearer mortgages mean buyers can borrow less, so prices fall or rise more slowly."],
] as const;

const ocrEffect: Drill = {
  key: "econ-ocr-effect", title: "An OCR change", icon: "🏛️", part: 7, group: "classify", length: 6, learn: learn("economy", "ocr"),
  blurb: "Follow an OCR change through the economy.",
  make: (rng) => {
    const [s, right, why] = pick(rng, OCR_Q);
    const opts = right.startsWith("They") ? ["They rise", "They fall", "They don't change"] : ["It rises", "It falls", "It doesn't change"];
    return mc(rng, right, opts.filter((o) => o !== right), s, `**${right}.** ${why}`);
  },
};

const multiplierDrill: Drill = {
  key: "econ-multiplier", title: "The multiplier", icon: "🏗️", part: 7, group: "calculate", learn: learn("economy", "fiscal-policy"),
  blurb: "How much does GDP rise, for a given multiplier?",
  make: (rng) => {
    const spend = pick(rng, [1, 2, 4, 5, 10]);
    const ask = pick(rng, ["estimate", "simple"] as const);
    if (ask === "simple") {
      const mpc = pick(rng, [0.5, 0.6, 0.75, 0.8]);
      const m = r2(1 / (1 - mpc));
      const total = r2(spend * m);
      return num(
        `In the simplest model, people spend **${mpc * 100}c** of each extra dollar they earn, so the multiplier is 1 ÷ (1 − ${mpc}). The government spends an extra **$${spend} billion**. By how many billion dollars does GDP rise, in this model?`,
        total,
        `1 ÷ (1 − ${mpc}) = ${m}, so ${spend} × ${m} = **${total}** billion. Real multipliers are much smaller, because some spending goes on imports, tax and saving, and the central bank may raise rates.`,
        { unit: "", tolerance: 0.05, hint: "Billions of dollars" },
      );
    }
    const m = pick(rng, [0.6, 0.8, 1, 1.5]);
    const total = r2(spend * m);
    return num(
      `The government spends an extra **$${spend} billion** on roads. If the multiplier is **${m}**, by how many billion dollars does GDP rise?`,
      total,
      `${spend} × ${m} = **${total}** billion. ${m < 1 ? "A multiplier below 1 means some private spending is crowded out." : m === 1 ? "Each dollar adds a dollar." : "Above 1, extra rounds of spending add more than the first dollar, which is more likely in a deep slump."} Most average estimates are 0.6–1.`,
      { unit: "", tolerance: 0.05, hint: "Billions of dollars" },
    );
  },
};

const debtRatio: Drill = {
  key: "econ-debt-ratio", title: "Debt as a share of GDP", icon: "🧾", part: 7, group: "calculate", learn: learn("economy", "government-debt"),
  blurb: "Work out the debt ratio after a year of growth and a deficit.",
  make: (rng) => {
    const gdp = int(rng, 30, 50) * 10;
    const debt = r2(gdp * pick(rng, [0.3, 0.4, 0.5]));
    const growth = pick(rng, [3, 4, 5]);
    const deficit = pick(rng, [4, 6, 8, 10, 15]);
    const gdp2 = r2(gdp * (1 + growth / 100));
    const debt2 = r2(debt + deficit);
    const ratio = r1((debt2 / gdp2) * 100);
    return num(
      `GDP is **$${gdp} billion** and government debt **$${debt} billion**. Next year GDP grows **${growth}%** (in dollars) and the government runs a **$${deficit} billion** deficit. What is debt as a percentage of GDP next year? (To one decimal place.)`,
      ratio,
      `GDP: ${gdp} × ${1 + growth / 100} = $${gdp2} billion. Debt: ${debt} + ${deficit} = $${debt2} billion. Ratio: ${debt2} ÷ ${gdp2} = **${ratio}%** (it was ${r1((debt / gdp) * 100)}%). Growth shrinks the ratio; the deficit adds to it.`,
      { unit: "%", tolerance: 0.1 },
    );
  },
};

const leverageDrill: Drill = {
  key: "econ-leverage", title: "How big a loss can a bank take?", icon: "💥", part: 7, group: "calculate", learn: learn("economy", "financial-crises"),
  blurb: "Find the loss that wipes out a bank's capital.",
  make: (rng) => {
    const loans = pick(rng, [100, 200, 500, 1000]);
    const capPct = pick(rng, [4, 5, 8, 10, 12]);
    const capital = r2((loans * capPct) / 100);
    const lossPct = pick(rng, [2, 3, 6, 9, 15]);
    const loss = r2((loans * lossPct) / 100);
    const left = r2(capital - loss);
    return num(
      `A bank has **$${loans} million** of loans, funded by deposits and borrowing plus **$${capital} million** of its own capital. **${lossPct}%** of its loans go bad and are lost. How much capital (in $ millions) is left? (Type a negative number if it's wiped out.)`,
      left,
      `Loss: ${lossPct}% × ${loans} = $${loss} million. Capital left: ${capital} − ${loss} = **${left}** million. ${left < 0 ? "Negative: the bank is insolvent and can't repay all its depositors." : "Still solvent."} With capital of ${capPct}% of its loans, any loss above ${capPct}% wipes it out.`,
      { unit: "", tolerance: 0.05, hint: "$ millions" },
    );
  },
};

const exchangeDrill: Drill = {
  key: "econ-exchange-rate", title: "Imports and the dollar", icon: "💱", part: 7, group: "calculate", learn: learn("economy", "exchange-rates"),
  blurb: "Convert a US-dollar price into New Zealand dollars.",
  make: (rng) => {
    const usd = pick(rng, [6, 7, 8, 9, 12, 450, 2400]);
    const rate = pick(rng, [0.5, 0.55, 0.58, 0.6, 0.62, 0.65, 0.7]);
    const nzd = r2(usd / rate);
    const item = usd < 20 ? "a kilo of green coffee beans" : usd < 1000 ? "a coffee grinder" : "an espresso machine";
    return num(
      `${item[0].toUpperCase()}${item.slice(1)} costs **US$${usd}**. NZ$1 buys **US$${rate.toFixed(2)}**. What does it cost in New Zealand dollars? (To the cent.)`,
      nzd,
      `Divide by the rate: US$${usd} ÷ ${rate} = **${$(nzd)}**. When the NZ dollar falls (buys fewer US dollars), you divide by a smaller number, so imports cost more.`,
    );
  },
};

const doubling: Drill = {
  key: "econ-doubling", title: "The rule of 70", icon: "🌱", part: 7, group: "calculate", learn: learn("economy", "growth"),
  blurb: "How long does it take to double at a growth rate?",
  make: (rng) => {
    const g = pick(rng, [0.5, 1, 1.4, 2, 2.5, 3.5, 5, 7]);
    const years = r1(70 / g);
    return num(
      `Income per person grows **${g}%** a year. Using the rule of 70, about how many years until it doubles?`,
      years,
      `70 ÷ ${g} = **${years}** years. Small differences in growth rates add up: at 1% it takes 70 years, at 2% only 35.`,
      { unit: "", tolerance: 0.5, hint: "Years" },
    );
  },
};

/* ───────────── Part 8 ───────────── */

const SCHOOL_VIEWS = [
  ["\"In a slump, if everyone saves more at once, spending and incomes fall: the government should spend to fill the gap.\"", "Keynesian", "Demand drives output in the short run, and government can support it (the paradox of thrift)."],
  ["\"Inflation is always and everywhere a monetary phenomenon; the central bank should follow a steady rule.\"", "Monetarist", "Friedman's view: inflation comes from money growth, and rules beat discretion."],
  ["\"The future is fundamentally uncertain, banks create money when they lend, and stable times breed the next crisis.\"", "Post-Keynesian", "Radical uncertainty, endogenous money and Minsky's instability are post-Keynesian themes."],
  ["\"Interest rates held artificially low by the central bank cause a false boom; the bust is the correction, and should be allowed to happen.\"", "Austrian", "The Austrian business cycle theory, with its advice against stimulus."],
  ["\"A government that issues its own currency can't run out of it; the limit on its spending is inflation, not debt.\"", "MMT", "Modern Monetary Theory's central claim."],
  ["\"Profit is the unpaid labour of workers, and crises are built into capitalism.\"", "Marxian", "The labour theory of value and recurring crises are Marx's."],
  ["\"People use rules of thumb, losses loom larger than gains, and defaults stick, so policy should be designed for real people.\"", "Behavioural", "Bounded rationality, loss aversion and nudges are behavioural economics."],
  ["\"The rules of the game (property rights, laws and norms) explain why some countries are rich and others poor.\"", "Institutional", "Institutions as the cause of prosperity is the institutional view (North, Acemoglu)."],
  ["\"Prices carry knowledge scattered across millions of people, which no central planner could ever gather.\"", "Austrian", "Hayek's knowledge problem, now part of the mainstream."],
  ["\"Sticky prices make demand matter in the short run; an independent central bank sets interest rates to keep inflation on target.\"", "Mainstream (New Keynesian)", "This is the New Keynesian synthesis that central banks use."],
] as const;

const whichSchool: Drill = {
  key: "econ-which-school", title: "Which school said it?", icon: "📚", part: 8, group: "classify", length: 8, learn: learn("schools", "mainstream"),
  blurb: "Match the view to the school of thought.",
  make: (rng) => {
    const [s, right, why] = pick(rng, SCHOOL_VIEWS);
    const wrong = shuffle(rng, [...new Set(SCHOOL_VIEWS.map((v) => v[1]))].filter((x) => x !== right)).slice(0, 3);
    return mc(rng, right, wrong, `${s} Which school of thought is this?`, `**${right}.** ${why}`);
  },
};

const ABSORBED = [
  ["Keynesian", "Recessions can come from too little spending, because wages and prices are sticky", ["Deficits should be run in every year", "The economy always returns to full employment quickly", "Inflation can permanently lower unemployment"]],
  ["Monetarist", "There's no lasting trade-off between inflation and unemployment", ["Central banks should target the growth of the money supply", "Fiscal policy is the main tool against inflation", "Unemployment is always caused by too little demand"]],
  ["Post-Keynesian", "Banks create money when they lend", ["Interest rates don't affect inflation", "Wage and price controls are the best way to fight inflation", "The money multiplier explains how much banks lend"]],
  ["Austrian", "Prices carry information that no central planner has", ["Recessions should be left to clear without stimulus", "Low interest rates are the main cause of every business cycle", "Statistics can't test economic theories"]],
  ["MMT", "A country borrowing in its own currency can't be forced to default", ["Government deficits never need to worry a currency issuer", "Governments can fund unlimited spending by creating money", "Taxes are unnecessary"]],
  ["Behavioural", "Defaults, loss aversion and present bias change real choices", ["Every published bias replicates at full size", "People can't make sensible choices at all", "Markets always correct biases"]],
  ["Institutional", "Institutions and property rights shape growth", ["Geography has no effect on income", "Good rules can simply be copied from other countries", "Markets work the same without any laws"]],
] as const;

const schoolConsensus: Drill = {
  key: "econ-school-consensus", title: "What made it into the mainstream?", icon: "✅", part: 8, group: "classify", length: 6, learn: learn("schools", "mainstream"),
  blurb: "Pick the idea from each school that's now part of the consensus.",
  make: (rng) => {
    const [school, right, wrong] = pick(rng, ABSORBED);
    return mc(rng, right, [...wrong], `Which of these ideas from **${school}** economics is now part of the mainstream consensus?`, `**${right}.** That's taught in full in this course and credited to the ${school} school. The others are either minority views or misreadings of the school.`);
  },
};

const ARGUMENTS = [
  ["\"Countries with high government debt grow slowly, so debt causes slow growth.\"", "Correlation isn't cause", "Slow growth also raises debt; the claim needs to rule out cause running the other way."],
  ["\"The minimum wage should be raised, because it's only fair.\"", "It's a normative claim", "Fairness is a value judgement: evidence can tell you the effects, not whether they're worth it."],
  ["\"A new study shows nudges double saving, so the debate is over.\"", "One study isn't the weight of evidence", "Single studies can be wrong; reviews of many trials find much smaller effects."],
  ["\"Mainstream economists think people are perfectly rational robots and markets are always perfect.\"", "It's a strawman", "The mainstream has whole fields on behaviour and market failure."],
  ["\"Economists agree that raising the minimum wage destroys jobs.\"", "It overstates the consensus", "How much moderate rises cost in jobs is contested (🔴); only very high minimums are agreed to cost jobs."],
  ["\"This tax has costs, so it's a bad idea.\"", "Compared with what?", "Every policy has costs; the question is whether its benefits are bigger, and how it compares with the alternatives."],
] as const;

const readArgument: Drill = {
  key: "econ-read-argument", title: "Spot the problem", icon: "🔎", part: 8, group: "classify", length: 6, learn: learn("schools", "reading-arguments"),
  blurb: "What's wrong with this economics argument?",
  make: (rng) => {
    const [s, right, why] = pick(rng, ARGUMENTS);
    const wrong = shuffle(rng, ARGUMENTS.map((x) => x[1]).filter((x) => x !== right)).slice(0, 3);
    return mc(rng, right, wrong, `${s} What's the main problem with this argument?`, `**${right}.** ${why}`);
  },
};

export const ECON_DRILLS: Drill[] = [
  opportunityCost, margin, incentives, cause, positiveNormative, badge,
  shiftOrMove, shiftDirection, equilibriumDrill, elasticityDrill, revenueDrill, surplusDrill, incidenceDrill, priceControls, tariffDrill,
  diminishing, costsDrill, profitMax, economicProfit, sunk, makeOrBuy, scale, entry,
  bias, infoProblem, lemons,
  structure, monopolyDrill, dominantDrill, repeated, priceDiscrimination, platform, competitionLaw,
  vmp, labourShift, labourModel, monopsonyDrill, minimumWageDrill, payGaps, incomeShare, externalityKind, externalityLoss, pigou, goodsType, failure,
  gdpCounted, realGrowth, unemploymentRate, unemploymentKind, cpiDrill, shockDrill, realRate, policyRule, moneyCreation, ocrEffect, multiplierDrill, debtRatio, leverageDrill, exchangeDrill, doubling,
  whichSchool, schoolConsensus, readArgument,
];
export const ECON_DRILL_MAP: Record<string, Drill> = Object.fromEntries(ECON_DRILLS.map((d) => [d.key, d]));
