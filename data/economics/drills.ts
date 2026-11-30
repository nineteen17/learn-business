/**
 * The Economics course's drills: questions made fresh from a seed and marked straight away, with the working.
 * Same format as Accounting's (data/study/core.ts). Keys start "econ-" so they never clash with Accounting's.
 */
import { $, $$, int, mc, num, pick, r2, shuffle, type Drill, type Rng } from "@/data/study/core";
import { ALL_TOPICS, BADGES, topicHref, type Badge } from "./course";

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

export const ECON_DRILLS: Drill[] = [
  opportunityCost, margin, incentives, cause, positiveNormative, badge,
  shiftOrMove, shiftDirection, equilibriumDrill, elasticityDrill, revenueDrill, surplusDrill, incidenceDrill, priceControls, tariffDrill,
  diminishing, costsDrill, profitMax, economicProfit, sunk, makeOrBuy, scale, entry,
];
export const ECON_DRILL_MAP: Record<string, Drill> = Object.fromEntries(ECON_DRILLS.map((d) => [d.key, d]));
