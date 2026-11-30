import type { Topic } from "./course";

/** Part 2 · Markets: supply and demand */
export const TOPICS_2: Topic[] = [
  {
    slug: "demand",
    title: "Demand: movements along vs shifts",
    icon: "📉",
    blurb: "Why a price change and a new office block do different things to the graph.",
    claims: [{ badge: "settled", claim: "Other things equal, people buy less of most things when the price rises (the law of demand).", sources: ["coreMarket"] }],
    interactive: "sandbox-demand",
    tryThis: ["Drag the price handle up and down: the point moves **along** the curve.", "Now drag the curve's other handle (or the slider) right: the **whole curve** moves. That's a new office block nearby."],
    idea: `A [[market]] is wherever buyers and sellers trade: here, the market for flat whites in a small town.

[[demand|Demand]] is the whole relationship between price and how many people would buy: at $3 they'd buy this many, at $5 this many, and so on. Drawn as a graph, it slopes **down**: the higher the price, the fewer cups bought. Some people switch to tea, make coffee at home, or have one a day instead of two.

Two different things can happen, and economists are strict about the words:

• **A movement along the curve.** The price changes, so the [[quantity-demanded|quantity demanded]] changes. Same curve.
• **A shift of the curve.** Something **other than the price** changes, so people want more (or fewer) cups **at every price**. This is a [[change-in-demand|change in demand]].

What shifts demand:

• Income: people earning more buy more of most things ([[normal-good|normal goods]]), but less of some ([[inferior-good|inferior goods]], like instant coffee).
• Prices of related goods: a dearer [[substitute]] (the café next door) raises demand; a dearer [[complement]] (the muffin people have with it) lowers it.
• Tastes, the number of buyers, and what people expect to happen to prices.`,
    example: {
      title: "Two Mondays",
      text: `Monday one: the town's cafés raise flat whites from $5 to $5.50. People buy fewer: a **movement along** demand.

Monday two: a 300-person office block opens on the main street, and the price stays at $5. Cafés sell many more cups at the same price, and would at any price. Demand has **shifted right**.

On the graph the first is the point sliding along the line; the second is the whole line moving.`,
    },
    breaks: `The demand curve is a snapshot: other things equal, at one moment. In real data, prices and everything else change together, so you can't just plot sales against price and call it the demand curve: the office block and the price rise might happen in the same month. Economists need careful methods to pull the curve out of real data. Some goods even sell more when they're dearer because the price signals quality or status: rare, but real.`,
    mistakes: [
      "Saying \"demand fell\" when the price rose. The **quantity demanded** fell; demand (the curve) didn't move.",
      "Shifting the curve for a price change of the good itself. A change in its own price is always a movement along.",
    ],
    drills: ["econ-shift-or-move"],
  },
  {
    slug: "supply",
    title: "Supply",
    icon: "📈",
    blurb: "A frost in Brazil, a new machine: what moves supply.",
    claims: [{ badge: "settled", claim: "Other things equal, sellers offer more when the price rises; changes in costs shift supply.", sources: ["coreMarket", "coreEquilibrium"] }],
    interactive: "sandbox-supply",
    tryThis: ["Drag the price: at higher prices cafés offer more cups (a movement along).", "Shift supply left: beans got dearer, so each cup costs more to make."],
    idea: `[[supply|Supply]] is the relationship between the price and how many cups sellers would offer. It slopes **up**: a higher price makes it worth making extra cups (paying for another barista hour, opening longer), and draws in sellers who couldn't cover their costs before.

As with demand: a change in the price is a **movement along** supply (the [[quantity-supplied|quantity supplied]] changes). Anything else that changes how much sellers offer **at every price** is a [[change-in-supply|change in supply]], a shift.

What shifts supply:

• **Input costs**: beans, milk, wages, rent. Dearer inputs shift supply left.
• **Technology**: a faster machine shifts it right.
• **The number of sellers**: a new café opening shifts it right.
• Taxes per unit, the weather (for crops), and what sellers expect.`,
    example: {
      title: "A frost in Brazil",
      text: `Brazil grows more than a third of the world's coffee. A hard frost there cuts the harvest, so green beans cost more everywhere, roasters charge cafés more, and each flat white costs more to make. At every price, cafés would offer fewer cups (or need a higher price for the same number): supply shifts **left**.

Nobody had to order the town's cafés to raise prices. The higher cost does it.`,
    },
    breaks: `The supply curve assumes sellers take the price as given and simply choose how much to make. Firms with market power (Part 5) set their prices instead, and then there's no supply curve in this simple sense. Café prices are also "sticky": cafés don't reprint menus every week, so prices move in steps, not smoothly.`,
    mistakes: [
      "Thinking higher demand shifts supply. When more people want coffee, cafés move **along** their supply curve to a higher price and quantity. Supply itself hasn't changed.",
      "Shifting supply the wrong way. Higher costs shift supply **left** (up), not right.",
    ],
    drills: ["econ-shift-or-move", "econ-shift-direction"],
  },
  {
    slug: "equilibrium",
    title: "Equilibrium, shortages and surpluses",
    icon: "🎯",
    blurb: "Where the curves cross, and how a market gets there.",
    claims: [{ badge: "settled", claim: "In a competitive market the price tends towards the level where the quantity demanded equals the quantity supplied; shifts in demand or supply move that price in predictable directions.", sources: ["coreEquilibrium", "coreChanges"] }],
    interactive: "sandbox-equilibrium",
    tryThis: ["Shift demand right: the price and quantity both rise.", "Shift supply left: the price rises but the quantity falls.", "Tick **Set the price yourself**, then try a price below E: see the shortage."],
    idea: `Put demand and supply on one graph. Where they cross is the [[equilibrium]]: the one price at which the number of cups people want to buy equals the number cafés want to make. Economists also call it the market-clearing price.

Why does the price head there?

• **Price too low**: people want more than cafés make. A [[shortage]]: queues, sold-out muffins, cafés that can charge more. The price rises.
• **Price too high**: cafés make more than people buy. [[excess-supply|Excess supply]]: unsold food, quiet tables, cafés cutting prices or running specials. The price falls.

When a curve shifts, there's a new crossing:

• Demand up → price up, quantity up.
• Supply down → price up, quantity down.
• Both shifting at once: one of price or quantity is certain, the other depends on which shift is bigger.`,
    example: {
      title: "The office block and the frost, together",
      text: `The office block raises demand for flat whites (shift right) in the same month the Brazil frost lowers supply (shift left). The price **definitely** rises: both shifts push it up. The number of cups sold might rise or fall: the office block pushes it up, the frost down. Which wins depends on the size of each. Try it with both sliders.`,
    },
    breaks: `Equilibrium is where the market heads, not where it always is. Markets can take a long time to get there (housing takes years to build), and some prices barely move (wages are slow to fall). And the model assumes many small buyers and sellers who all know the prices. When one firm can set the price, or buyers can't easily compare, the result is different (Parts 4 and 5). CORE's own verdict: a good model for many markets, a poor one for some.`,
    mistakes: [
      "Saying \"demand rose, so supply rose\". Supply didn't move: the quantity supplied rose, along the supply curve.",
      "Assuming a shortage means \"not enough is made\". It means the price is below equilibrium. Let the price rise and the shortage goes.",
    ],
    drills: ["econ-equilibrium", "econ-shift-direction"],
  },
  {
    slug: "prices-as-signals",
    title: "Prices as signals",
    icon: "📡",
    blurb: "How a price tells millions of people what to do, with nobody in charge.",
    claims: [{ badge: "settled", claim: "Market prices pass on information about scarcity that no single person or planner has, and give people a reason to act on it (Hayek).", sources: ["coreGoodModel", "hayek1945"] }],
    interactive: "sandbox-equilibrium",
    tryThis: ["Shift supply left (a frost): the higher price tells buyers to cut back and other growers to plant more."],
    idea: `A price does two jobs at once. It carries **information**: a rising price says "this has become scarcer". And it gives an **incentive** to act on it: buyers use less, sellers make more.

The economist Friedrich Hayek (from the Austrian school) made this point in a famous 1945 essay, "The Use of Knowledge in Society". The knowledge an economy runs on is spread across millions of people: a farmer's knowledge of her soil, a café owner's sense of what sells on rainy days. No planner could ever gather it all. Prices summarise what matters about it in a single number that everyone can act on.

This idea is now part of the mainstream, and it's one of the strongest arguments for markets: a [[price-signal|price signal]] coordinates people who never meet. It's also why price controls (later in this Part) cause problems beyond the shortage: they jam the signal.`,
    example: {
      title: "Tin, in Hayek's words",
      text: `Hayek's own example: suppose a new use for tin is found, or a tin mine closes. Tin becomes scarcer. Users of tin don't need to know **why**. All they need to know is that tin now costs more, so it's worth using less of it, finding substitutes, and recycling. Within weeks millions of decisions change, and nobody gave an order.

The coffee version: after the Brazil frost, a café in Wellington pays more for beans. It doesn't need to know about the frost. Growers in Colombia and Vietnam see the higher price and plant more. The price did the coordinating.`,
    },
    breaks: `Prices only carry information about what's traded and priced. Pollution, for example, has no price unless a government gives it one, so the signal misses it (Part 6). Prices can also carry wrong information for a while, as in a bubble when prices rise because people expect them to rise (Part 7). And the signal assumes competition: a firm with market power can set a price that says more about its power than about scarcity.`,
    mistakes: [
      "Thinking a high price just means greedy sellers. Usually it's a signal of scarcity, and the high price is what draws in more supply.",
      "Thinking you need to know why a price changed to respond sensibly. That's the point: you don't.",
    ],
    drills: ["econ-shift-direction"],
  },
  {
    slug: "elasticity",
    title: "Elasticity of demand",
    icon: "📏",
    blurb: "Kōwhai's price-rise test: when does a price rise bring in more?",
    claims: [{ badge: "settled", claim: "Price elasticity of demand measures how strongly buyers respond to a price change; when demand is inelastic a price rise increases revenue, and when it's elastic revenue falls.", sources: ["coreElasticity"] }],
    interactive: "elasticity",
    tryThis: ["Pick **Filter coffee** and raise the price: revenue falls. Elastic.", "Pick **Signature flat white** and raise the price from $6: revenue rises. Inelastic.", "Find the price where revenue is highest. What's the elasticity there?"],
    idea: `Demand slopes down, but how steeply? [[price-elasticity|Price elasticity of demand]] measures how strongly buyers react to a price change:

**elasticity = % change in quantity ÷ % change in price**

(It comes out negative, because they move in opposite directions; by convention it's quoted as a positive number.)

• Above 1: [[elastic]]. A 10% price rise loses more than 10% of sales.
• Below 1: [[inelastic]]. A 10% rise loses less than 10%.

This is the business question: **will a price rise bring in more revenue or less?** Revenue is price × quantity. If demand is inelastic, the higher price wins and revenue rises. If it's elastic, the lost sales win and revenue falls.

What makes demand inelastic:

• Few close **substitutes** (the most important).
• A small share of the budget.
• A necessity rather than a luxury.
• A short time to respond (people adjust more over months than days).

Two related measures: [[income-elasticity|income elasticity]] (how sales respond to income) and [[cross-elasticity|cross-price elasticity]] (how they respond to another good's price: positive for substitutes, negative for complements).`,
    example: {
      cafe: true,
      title: "Kōwhai's price-rise test",
      text: `Aroha wants to raise prices by 10%. Should she raise them on everything?

**Filter coffee** at $3.50: every café and petrol station sells one. In the model, a 10% rise cuts filter sales from 60 to about 46 cups a day, and revenue falls from $210 to $177. Elastic: don't raise it.

**Kōwhai's signature flat white** at $6: regulars come for it. A 10% rise to $6.60 cuts sales from 160 to 148, and revenue **rises**, from $960 to $977. Inelastic: raise it.

The numbers are a model, but the lesson is real: raise prices where you're hardest to replace. (Revenue isn't profit, but here fewer cups also means lower costs, so the case is even stronger.)`,
    },
    breaks: `On a straight demand line the elasticity **changes** as you move along it: elastic at high prices, inelastic at low ones. So "the elasticity of coffee" depends on where you are. Real businesses rarely know their demand curve; they test it (raise a price for a month and watch). And customers' long-run response is often bigger than the first month's: regulars may grumble and stay, then drift away.`,
    mistakes: [
      "Confusing **steep** with **inelastic**. The slope depends on the units; elasticity is about percentages. A straight line has many elasticities.",
      "Thinking a price rise always brings in more money. Only when demand is inelastic.",
      "Using a different base for the up and down change. Use the midpoint between the two prices and quantities, so you get the same answer either way.",
    ],
    drills: ["econ-elasticity", "econ-revenue"],
  },
  {
    slug: "elasticity-of-supply",
    title: "Elasticity of supply",
    icon: "🏗️",
    blurb: "Why rents jump when a city grows.",
    claims: [
      { badge: "settled", claim: "Supply is less elastic in the short run than the long run; when supply is inelastic, a rise in demand mostly raises the price rather than the quantity.", sources: ["mankiwElasticity", "coreLongRun"] },
    ],
    interactive: "sandbox-equilibrium",
    tryThis: ["Shift demand right and notice how much of the change goes into price versus quantity. With a steeper (less elastic) supply curve, more of it would go into price."],
    idea: `[[supply-elasticity|Elasticity of supply]] measures how strongly sellers respond to a price change: the % change in quantity supplied ÷ the % change in price.

Supply is **elastic** when it's easy to make more: hire another barista, buy more milk. It's **inelastic** when it's hard: land, buildings, skilled people who take years to train, anything that takes time to grow.

The key point is **time**. In the short run, supply is often fixed or nearly so. Over years, new buildings go up and new firms arrive, and supply becomes much more elastic.

Why it matters: when demand rises and supply is **inelastic**, almost all the change goes into the **price**. When supply is elastic, it mostly goes into the **quantity**.`,
    example: {
      title: "Why rents jump when a city grows",
      text: `A city's population grows quickly. More people want to rent (demand shifts right). But the number of homes can't rise quickly: building takes years, and planning rules and land limit where you can build. Supply is **inelastic**, so the rise in demand goes mostly into **rents**.

Compare flat whites: when the office block opens, cafés just make more cups. Supply is elastic, so the price barely moves.

Over a decade, housing supply becomes more elastic as new homes get built, if the rules allow it. That's why economists who want lower rents usually focus on making it easier to build.`,
    },
    breaks: `The simple measure treats supply as a single number. Real supply can be elastic up to a point and then hit a wall (a café is elastic up to its seating and machine capacity, then very inelastic until it expands). And in housing, supply depends heavily on rules, which is politics as much as economics.`,
    mistakes: [
      "Forgetting time. The same market can have inelastic supply this month and elastic supply over five years.",
      "Blaming high prices entirely on demand. With inelastic supply, modest demand growth causes big price rises.",
    ],
    drills: ["econ-shift-direction"],
  },
  {
    slug: "surplus",
    title: "Consumer and producer surplus",
    icon: "🎁",
    blurb: "The gains from trade, as shaded areas in dollars.",
    claims: [{ badge: "settled", claim: "Consumer and producer surplus measure the gains from trade; in a competitive market without external effects, their total is as large as it can be at the equilibrium.", sources: ["coreSurplus", "coreGains"] }],
    interactive: "sandbox-surplus",
    tryThis: ["Shift demand right: consumer and producer surplus both grow.", "Shift supply left: the total shrinks."],
    idea: `When you buy a flat white for $4.50 that you'd happily have paid $7 for, you're $2.50 better off. Add that up over every buyer and you get [[consumer-surplus|consumer surplus]]: on the graph, the area under demand and above the price.

The same works for sellers. A café that would have sold a cup for $2 and gets $4.50 gains $2.50 on it. Added up: [[producer-surplus|producer surplus]], the area above supply and under the price. (It isn't profit: fixed costs like rent still have to come out of it.)

Together they're the **total surplus**, or [[gains-from-trade|gains from trade]]: how much better off everyone is because the trades happened.

At the competitive equilibrium, the total is as big as it can be: every cup worth more to a buyer than it costs to make gets made, and none that's worth less. Anything that stops trades that would have made both sides better off (a tax, a price control) loses some of it. That loss is the [[deadweight-loss|deadweight loss]].`,
    example: {
      title: "In dollars",
      text: `In the sandbox's flat white market, 500 cups a day sell at $4.50. Consumer surplus is the triangle from $9 down to $4.50 across 500 cups: ½ × $4.50 × 500 = **$1,125 a day**. Producer surplus is the triangle from $4.50 down to $1: ½ × $3.50 × 500 = **$875 a day**. Gains from trade: **$2,000 a day**.

Buyers paid $2,250 for those 500 cups. The $2,000 is on top of that: value created because the trades happened, which shows up in nobody's sales figures.`,
    },
    breaks: `"Total surplus is biggest at equilibrium" says nothing about **who** gets it, or whether that's fair. A dollar of surplus counts the same whether it goes to a struggling student or a millionaire. It also assumes no **external effects**: if making the good pollutes, the true cost is higher than the supply curve shows, and the market makes too much (Part 6). Efficient isn't the same as good; it's one thing to weigh.`,
    mistakes: [
      "Treating producer surplus as profit. It's before fixed costs.",
      "Thinking \"efficient\" means \"fair\". Surplus is about the size of the pie, not how it's shared.",
    ],
    drills: ["econ-surplus"],
  },
  {
    slug: "tax-incidence",
    title: "Who really pays a tax",
    icon: "🧾",
    blurb: "It depends on elasticities, not on who hands over the money.",
    claims: [{ badge: "settled", claim: "Who bears a tax depends on the elasticities of demand and supply, not on who legally pays it; the less elastic side bears more. A tax also causes a deadweight loss.", sources: ["coreTax"] }],
    interactive: "sandbox-tax",
    tryThis: ["Set a $1 tax. Who pays more of it: buyers or cafés?", "Change buyers to **Hardly at all** price-sensitive: buyers now pay most of it.", "Change them to **Very**: cafés pay most of it. And the deadweight loss grows."],
    idea: `Suppose the government taxes cafés $1 for every cup they sell. Cafés hand the money over. But who really **bears** the tax? That's [[tax-incidence|tax incidence]].

The tax shifts supply up by $1: cafés now need $1 more per cup. The new crossing has:

• a higher price for **buyers** (but usually less than $1 higher);
• a lower price kept by **cafés** after tax (but usually less than $1 lower).

How it splits depends on **elasticity**: **the side that can't easily walk away pays more.** If buyers will pay almost anything (inelastic demand), the price rises almost the full $1. If buyers will switch at the slightest rise (elastic demand), the price barely moves and cafés absorb it.

It makes **no difference** whether the law puts the tax on buyers or sellers: the split comes out the same.

A tax also has a **deadweight loss**: cups that were worth more to buyers than they cost to make, no longer sold. Nobody collects that; it's simply lost. The more elastic the market, the bigger it is.`,
    example: {
      title: "GST, and a sugary-drinks tax",
      text: `[[accounting:gst|GST]] is collected by businesses, but on most goods it's largely passed on in prices, because buyers can't avoid it by switching: it's on nearly everything.

A **sugary-drinks tax** is collected from manufacturers or sellers. Studies of these taxes overseas generally find much of it is passed through to shelf prices, so drinkers bear a large share. The deadweight loss is the drinks no longer bought, which is also the **point** of the tax: the aim is fewer sugary drinks, not just revenue.

(That last point is normative: whether it's a good aim depends on values. The incidence is positive.)`,
    },
    breaks: `This is the simple model: a competitive market and a small tax. With market power (one big seller), pass-through can be different, sometimes even more than 100%. And taxes can have effects across markets: a tax on one drink shifts demand to others. The core lesson survives: look at elasticities, not at who signs the cheque.`,
    mistakes: [
      "Assuming whoever pays the tax to the government bears it.",
      "Assuming the price rises by the full tax. Only if demand is perfectly inelastic (or supply perfectly elastic).",
    ],
    drills: ["econ-incidence"],
  },
  {
    slug: "price-controls",
    title: "Price ceilings and floors",
    icon: "🚧",
    blurb: "Rent control, price-gouging laws and minimum prices.",
    claims: [
      { badge: "settled", claim: "A price ceiling set below the equilibrium price causes a shortage; a floor set above it causes excess supply. Both cut the quantity traded and cause a deadweight loss.", sources: ["corePriceControls"] },
      { badge: "mostly", claim: "Rent control helps the tenants who have it, but reduces the amount and quality of rental housing over time.", sources: ["clarkRent", "diamondRent"] },
      { badge: "mostly", claim: "Laws against \"price gouging\" in emergencies do more harm than good, mostly by slowing extra supply.", sources: ["clarkGouging"] },
    ],
    interactive: "sandbox-control",
    tryThis: ["Set a ceiling of $3.50: see the shortage and the deadweight loss.", "Raise the ceiling above $4.50: it stops biting.", "Switch to a floor of $5.50: unsold cups."],
    idea: `Governments sometimes set prices by law:

• A [[price-ceiling|price ceiling]]: a maximum. Rent control, limits on prices in an emergency.
• A [[price-floor|price floor]]: a minimum. Minimum prices for alcohol, guaranteed prices for farmers. (The minimum wage is a price floor for labour: Part 6 covers it, because the evidence there is genuinely contested.)

A ceiling **below** equilibrium, or a floor **above** it, "binds". A binding ceiling causes a **shortage**: at the low price, people want more than sellers will offer. Then who gets the scarce supply is decided by queues, luck, connections or under-the-counter payments, not price. Sellers may also cut quality, since they can't raise prices.

A binding floor causes **excess supply**: more offered than bought.

Both cut the quantity traded, so both cause a **deadweight loss**.

These controls usually have a fair aim: keeping rent affordable, stopping profiteering in a disaster. The economist's question is whether they achieve it better than the alternatives, such as giving people money directly or making it easier to build.`,
    example: {
      title: "Rent control and the evidence",
      text: `In 2012 the Clark Center asked leading US economists whether rent limits in New York and San Francisco had improved the amount and quality of affordable housing. **95% disagreed** (weighted by confidence).

The best-known recent study (Diamond, McQuade and Qian, 2019) followed San Francisco's 1994 expansion of rent control. Tenants who got it were more likely to stay in their homes: a real benefit to them. But landlords covered by it cut the rental housing they supplied by **15%**, converting buildings to condos or redeveloping, which pushed up rents for everyone else.

That's why the badge is 🟡 rather than 🟢: the benefit to sitting tenants is real, and economists argue about how to weigh it. But on supply and quality over time, the agreement is strong.`,
    },
    breaks: `The graph assumes the cups (or flats) go to the people who value them most. In a real shortage they usually don't, so the true loss is **bigger** than the triangle. On the other side, rent control in practice is rarely a hard ceiling: modern "second generation" versions limit rises for sitting tenants and exempt new buildings, which softens the effect on supply. And where one landlord or employer has market power, a ceiling can raise the quantity traded (the minimum wage argument in Part 6).`,
    mistakes: [
      "Thinking any ceiling causes a shortage. Only a ceiling **below** the equilibrium price binds.",
      "Thinking a shortage means sellers are hoarding. At the controlled price, it's simply not worth supplying more.",
    ],
    drills: ["econ-price-controls"],
  },
  {
    slug: "trade-and-tariffs",
    title: "Trade and tariffs",
    icon: "🚢",
    blurb: "Gains from trade are settled; who loses, and how to help them, is not.",
    claims: [
      { badge: "settled", claim: "Countries gain from trade by specialising in what they do at a lower opportunity cost (comparative advantage); freer trade's long-run gains are much larger than its effects on jobs.", sources: ["coreComparative", "clarkFreeTrade"] },
      { badge: "settled", claim: "A tariff raises prices for local buyers; in the standard model the country loses more than local producers and the government gain.", sources: ["mankiwTrade", "clarkSteel"] },
      { badge: "mostly", claim: "The losses from trade fall on particular workers and places, and they can last a decade or more; how best to help them is debated.", sources: ["chinaShock"] },
    ],
    interactive: "tariff",
    tryThis: ["Raise the tariff: imports fall, local makers gain, buyers lose more than everyone else gains.", "Compare the buyers' loss with the makers' gain plus the revenue: the gap is the deadweight loss."],
    idea: `**Why trade?** Because people and countries are better at different things. What matters isn't being the best at something; it's the **opportunity cost**. Even if one country is better at everything, both gain if each specialises in what it gives up least to make, and trades. That's [[comparative-advantage|comparative advantage]], one of economics' oldest and most solid results.

NZ is an example: it exports dairy, meat and fruit, where its land and climate give it a low opportunity cost, and imports cars, phones and machinery it would make only at a high cost.

**A [[tariff]]** is a tax on imports. It raises the price of the imported good, and so of local versions too. Local producers gain (higher price, more sales) and the government collects revenue. But **buyers pay**, and they lose more than the other two gain together. The difference is the deadweight loss: things now made at home at a higher cost than importing them, and things no longer bought.

**Who loses from trade?** The gains are spread widely (cheaper goods for everyone). The losses are concentrated: workers in industries facing new import competition, in particular towns. Research on the "China shock" in the US found that in the most exposed places, jobs and wages stayed down for a decade or more. That's why economists who support trade increasingly stress helping those who lose: retraining, support to move, a strong safety net. How best to do it is still argued.`,
    example: {
      title: "A tariff on bikes",
      text: `In the tool below, a country imports most of its bikes at a world price of $400. A $100 tariff raises the price to $500. Local bike makers make more and earn more; the government collects $11.7m; buyers lose $27.5m. Makers' gain plus revenue is less than buyers' loss: the country as a whole is worse off by the deadweight loss.

When the US put tariffs on steel and aluminium in 2018, the Clark Center asked its panel whether they'd improve Americans' welfare. **Every economist who answered disagreed.**`,
    },
    breaks: `The standard model leaves out some real arguments. A large country's tariff can push down the world price it pays (so it gains at others' expense). Some argue for protecting young industries until they can compete, or for keeping vital industries (food, medicines, defence) at home for security. The evidence for these is mixed and they're easily abused, but they aren't nonsense. The biggest gap in the simple model is the one in the 🟡 claim: it counts gains and losses in total, while the losses land on particular people.`,
    mistakes: [
      "Thinking a tariff is paid by foreign firms. Local buyers pay it, in higher prices.",
      "Confusing **absolute** advantage (being better at it) with **comparative** advantage (giving up less to do it). Trade follows comparative advantage.",
      "Thinking trade is a contest one country wins. Both sides gain; within each country, some people lose.",
    ],
    drills: ["econ-tariff"],
  },
];
