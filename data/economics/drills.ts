/**
 * The Economics course's drills: questions made fresh from a seed and marked straight away, with the working.
 * Same format as Accounting's (data/study/core.ts). Keys start "econ-" so they never clash with Accounting's.
 */
import { $, $$, int, mc, num, pick, r2, shuffle, type Drill, type Rng } from "@/data/study/core";
import { ALL_TOPICS, BADGES, topicHref, type Badge } from "./course";
import { bestResponse, competitive, dominant, groupPrice, lemonsRounds, monopoly, type Move, type Payoffs } from "@/lib/economics/strategy";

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

export const ECON_DRILLS: Drill[] = [
  opportunityCost, margin, incentives, cause, positiveNormative, badge,
  shiftOrMove, shiftDirection, equilibriumDrill, elasticityDrill, revenueDrill, surplusDrill, incidenceDrill, priceControls, tariffDrill,
  diminishing, costsDrill, profitMax, economicProfit, sunk, makeOrBuy, scale, entry,
  bias, infoProblem, lemons,
  structure, monopolyDrill, dominantDrill, repeated, priceDiscrimination, platform, competitionLaw,
];
export const ECON_DRILL_MAP: Record<string, Drill> = Object.fromEntries(ECON_DRILLS.map((d) => [d.key, d]));
