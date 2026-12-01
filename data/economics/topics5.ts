import type { Topic } from "./course";

/** Part 5 · Market structures and strategy */
export const TOPICS_5: Topic[] = [
  {
    slug: "perfect-competition",
    title: "Perfect competition (the benchmark)",
    icon: "🌾",
    blurb: "Many sellers, identical products, no power over price, and why it's a yardstick rather than a description.",
    claims: [
      { badge: "settled", claim: "In a perfectly competitive market each firm is a price-taker, produces where price equals marginal cost, and in the long run entry and exit push economic profit to zero; the outcome maximises total surplus.", sources: ["corePriceTaking", "mankiwCompetitive"] },
    ],
    idea: `Economists sort markets by how much power sellers have over price. At one end is [[perfect-competition|perfect competition]], which needs:

• **many sellers**, each tiny compared with the market;
• an **identical product**, so buyers don't care whose they buy;
• **easy entry and exit**;
• **full information**: everyone knows the prices.

Then each firm is a [[price-taker|price-taker]]: if it charged a cent more than the market price, it would sell nothing; it can sell all it wants at the market price, so there's no reason to charge less. Its only decision is how much to make, and (by Part 3's rule, with marginal revenue equal to the price) it makes the amount where **price = marginal cost**.

In the long run, any [[economic-profit|economic profit]] draws in new firms and any loss drives some out (Part 3's entry and exit), until each firm just covers all its costs, including a normal return.

Why it matters: the result is efficient. Everything worth making (where a buyer values it at more than it costs) gets made, and nothing else. No [[deadweight-loss|deadweight loss]]. It's the yardstick the other market structures in this Part are measured against.`,
    example: {
      title: "Wholesale milk powder, roughly",
      text: `Few markets meet every condition. The nearest are farm commodities. A dairy farmer can't set the world price of milk powder: it's set in global auctions, by buyers and sellers in many countries, and one farm is tiny compared with the market. A farmer who asked for more would just be outbid.

So the farmer is close to a price-taker, and the only decisions are how much to produce and whether to stay in farming. When prices are high, farms expand and land converts to dairy; when they're low, some exit. That's the competitive model working.

A café is **not** like this: Kōwhai's flat white isn't identical to the one down the road, and it does set its own price. That's monopolistic competition, two topics on.`,
    },
    breaks: `This is the most important "Where this model breaks" box in the course, because the perfect-competition model is used everywhere, often where its conditions don't hold.

• **Few markets have identical products.** Brands, location, service and habit all make products different, giving firms some power over price.
• **Entry is rarely free.** Licences, start-up costs, the best sites and economies of scale (Part 3) all hold rivals back.
• **Information isn't perfect.** Buyers don't know every price, and quality is often hidden (Part 4).
• **It describes an end state, not a process.** Austrian economists (Hayek among them) argued that competition is the process of rivals trying new things, which this static model leaves out. That idea is now part of the mainstream view.
• **"Efficient" isn't "fair".** The model says nothing about whether the outcome is just; that's a normative question (Part 1).

The yardstick is still useful: it tells you what market power costs. But "the market is competitive, so the price must be fair" is a claim to check, not assume.`,
    mistakes: [
      "Thinking any market with lots of firms is perfectly competitive. Cafés are many, but each has a slightly different product and some power over price.",
      "Thinking zero economic profit means firms make no money. It means they earn a normal return: enough to stay, no more.",
    ],
    drills: ["econ-structure"],
  },
  {
    slug: "monopoly",
    title: "Monopoly and market power",
    icon: "👑",
    blurb: "The only café at a ski field: higher prices, fewer coffees, and a deadweight loss.",
    claims: [
      { badge: "settled", claim: "A firm with market power sets marginal revenue equal to marginal cost, which gives a higher price and lower output than competition; the coffees not made are a deadweight loss.", sources: ["coreSurplus", "mankiwMonopoly"] },
    ],
    interactive: "monopoly",
    tryThis: [
      "Switch between one café and many: watch the price, the number of coffees and the shaded areas.",
      "Raise the marginal cost: the monopoly passes on only half of each rise (with this straight-line demand).",
    ],
    idea: `A [[monopoly|monopoly]] is a market with a single seller of something with no close substitutes. It's the opposite end from perfect competition.

A monopoly faces the whole market's demand curve. To sell one more unit it must lower its price, and the lower price applies to **every** unit, so its [[marginal-revenue|marginal revenue]] is below the price. Following [[mr-equals-mc|MR = MC]], it stops before price falls to marginal cost.

The result, compared with competition:

• a **higher price**;
• **fewer units** sold;
• part of the buyers' [[consumer-surplus|consumer surplus]] becomes the firm's profit;
• and part is simply lost: units that buyers valued at more than they cost to make, but that are never made. That's the [[deadweight-loss|deadweight loss]] of monopoly.

The deadweight loss is the economic case against monopoly. The higher price on its own is a transfer from buyers to the firm; the lost trades are a loss to everyone.

Monopolies last only if there are [[barriers-to-entry|barriers to entry]]: control of a key resource or site, a legal right (a patent or licence), large economies of scale, or network effects (later in this Part). Without barriers, the profit attracts rivals.`,
    example: {
      cafe: true,
      title: "The only café at a ski field",
      text: `Picture Aroha running the only café at a ski field. Skiers can't pop next door, so she faces the whole demand curve: in the model, P = 10 − 0.02Q coffees a day, with a marginal cost of $2 a coffee.

• **With competition** (if there were many cafés on the mountain), the price would be pushed down to $2: 400 coffees a day.
• **As the only café**, the most profitable choice is 200 coffees at **$6**. Profit is $4 × 200 = $800 a day.

Buyers' surplus falls from $1,600 to $400. Of the $1,200 they lose, $800 becomes her profit and **$400 is the deadweight loss**: 200 coffees a day that skiers would have paid more than $2 for, which are never made.

Note what doesn't happen: she doesn't charge $9.99. Higher prices lose too many customers. Even a monopoly is limited by demand. (A model with made-up numbers.)`,
    },
    breaks: `Pure monopoly is rare: most firms with power still face some substitutes (skiers can bring a thermos). The model also leaves out reasons a big firm might be good for buyers: economies of scale can make one large firm cheaper than many small ones (a "natural monopoly", like power lines, which is why those are regulated rather than broken up). Monopoly profits can also fund research and innovation, which is the point of patents. And Schumpeter argued temporary monopolies, won by innovating, are how capitalism progresses; the question is whether they stay temporary.`,
    mistakes: [
      "Thinking a monopoly charges the highest possible price. It picks the most profitable price; much higher would lose too many sales.",
      "Thinking the higher price is the whole cost of monopoly. The price rise is partly a transfer; the deadweight loss is the trades that never happen.",
    ],
    drills: ["econ-monopoly", "econ-structure"],
  },
  {
    slug: "monopolistic-competition",
    title: "Monopolistic competition",
    icon: "☕",
    blurb: "Cafés themselves: many sellers, each with a slightly different product.",
    claims: [
      { badge: "settled", claim: "In monopolistic competition many firms sell differentiated products, so each has a little market power and sets a price above marginal cost; free entry still pushes long-run economic profit towards zero.", sources: ["coreDifferentiate", "mankiwMonopolistic"] },
    ],
    idea: `Most businesses you know are neither perfect competitors nor monopolies. [[monopolistic-competition|Monopolistic competition]] is the middle ground:

• **many sellers**;
• **differentiated products**: similar, but not identical;
• **easy entry and exit**.

[[product-differentiation|Product differentiation]] can be real or perceived: location, taste, service, atmosphere, opening hours, a brand. Because each firm's product is a bit different, each has a little [[market-power|market power]]: its demand curve slopes down. It can raise its price a little without losing every customer, so it sets price above marginal cost, like a mini monopoly.

But entry is easy. If cafés in a suburb make good profits, new ones open, each taking some customers. Each café's demand shrinks until economic profit is about zero, just as in perfect competition.

Two results that differ from perfect competition:

• **Price is above marginal cost**, so there's a small deadweight loss.
• **Firms run below their lowest-cost size**: there are more cafés, each less busy than would minimise cost per coffee.

Is that waste? Partly, but it's also the price of **variety**: people value having a café on their street, a choice of styles, and the one they like.`,
    example: {
      cafe: true,
      title: "Kōwhai and the cafés along the beach road",
      text: `There are several cafés within a walk of Kōwhai. Each sells flat whites, but they aren't the same: Kōwhai has its own roast, the sea view, Aroha's baking and a regular crowd. The one next door is cheaper and quicker. Another is bigger, with a kids' corner.

So Kōwhai can charge 30c more than the cheapest café without losing everyone: its regulars value what's different. That's its bit of market power, and it's why Part 2's elasticity topic found its specialty drinks less price-sensitive than plain filter coffee.

But if Kōwhai started earning big profits, someone would open another café on the strip, and Kōwhai's queue would shorten. That's why most cafés make an ordinary living rather than a fortune.`,
    },
    breaks: `The model takes the differences between products as given. Real firms choose them, and spend on advertising and branding, which economists argue about: some of it informs buyers, some just shifts customers between rivals. "Easy entry" is relative: a great site may be the real scarce thing, and its owner (the landlord) may capture the profits through rent. And the model doesn't say how many cafés are "right": more cafés means more variety and shorter walks, but each runs further below capacity.`,
    mistakes: [
      "Thinking a small firm has no market power. Any firm with loyal customers or a different product has a little.",
      "Thinking zero long-run profit means cafés are badly run. It's what free entry does: good profits attract competitors.",
    ],
    drills: ["econ-structure"],
  },
  {
    slug: "oligopoly-and-game-theory",
    title: "Oligopoly and game theory",
    icon: "♟️",
    blurb: "Two cafés deciding whether to discount: the prisoner's dilemma, and keeping prices high without agreeing to.",
    claims: [
      { badge: "settled", claim: "In an oligopoly each firm's best choice depends on its rivals'; in a one-off pricing game this can be a prisoner's dilemma, where both cut prices though both would gain from not doing so, while repeated interaction can sustain higher prices without any agreement.", sources: ["coreDominant", "coreCompetition", "mankiwOligopoly"] },
    ],
    interactive: "game",
    tryThis: [
      "Play once: pick full price, then discount, and check the rival's best reply each time.",
      "Play 10 weeks against tit for tat: discount once early and see what it costs over the weeks that follow.",
      "Try \"Always full price\" as the rival: why does that make discounting so tempting?",
    ],
    idea: `An [[oligopoly|oligopoly]] is a market with a **few** big sellers: supermarkets, fuel, banks, airlines, telecoms. With only a few, each firm's best move depends on what its rivals do, and they know it.

[[game-theory|Game theory]] is the tool for that. A **game** has players, the moves they can make, and a **payoff** for each combination of moves, often shown as a [[payoff-matrix|payoff matrix]].

Two key ideas:

• A [[dominant-strategy|dominant strategy]] is a move that's best **whatever** the other player does.
• A [[nash-equilibrium|Nash equilibrium]] is a pair of moves where neither player can do better by changing their own move alone. It's where a game settles.

In the pricing game in the tool, discounting is dominant for both cafés. So both discount and each earns $350 a day, though both keeping full price would earn $500 each. That's the [[prisoners-dilemma|prisoner's dilemma]]: each choice is sensible alone; together they're worse. (For buyers, it's good news: competition at work.)

But real rivals don't meet once; they face each other every week. In a **repeated game**, a café that discounts today can expect the rival to discount back next week. If both see that, both may keep prices high, without ever talking. That's [[tacit-collusion|tacit collusion]]: legal, because nothing is agreed, but it can keep prices above the competitive level. Explicitly agreeing prices is a [[cartel|cartel]], and that's illegal (the competition policy topic).`,
    example: {
      title: "New Zealand's supermarkets and fuel",
      text: `The Commerce Commission's market studies looked at two NZ oligopolies.

**Groceries (2022).** Two major retailers, Foodstuffs and Woolworths NZ, dominate. The Commission found competition was "not working well for consumers": the two compete with each other in a muted way, new rivals face big barriers (including restrictions on land for new supermarkets), and prices and profits looked high by international standards. It didn't find a price-fixing agreement. Muted competition among a few firms is exactly what the repeated-game model predicts can happen without one.

**Fuel (2019).** The Commission found fuel companies had earned persistently higher profits over the previous decade than it would expect in a workably competitive market, with the wholesale market the main problem.

Both led to new rules aimed at making entry and switching easier, rather than at punishing anyone for colluding: the problem was the market's structure.`,
    },
    breaks: `Game theory predicts well in simple, well-defined games; real markets have many moves (price, quality, location, advertising), uncertainty about rivals' costs, and firms that aren't sure which game they're in. Laboratory and real-world studies find people cooperate more than the one-shot prisoner's dilemma predicts, out of fairness, reputation and habit (CORE's Unit 4 covers this). And in a repeated game, almost any outcome from fierce price wars to near-monopoly prices can be an equilibrium: the theory says what's possible, not which one happens.`,
    mistakes: [
      "Thinking a Nash equilibrium is the best outcome. It's where no one can gain by changing alone; in the prisoner's dilemma both would be better off elsewhere.",
      "Thinking high prices in an oligopoly prove an illegal agreement. Tacit collusion needs no agreement and isn't illegal; a cartel is.",
    ],
    drills: ["econ-dominant", "econ-repeated"],
  },
  {
    slug: "price-discrimination",
    title: "Price discrimination",
    icon: "🎟️",
    blurb: "Student discounts, happy hours and early-bird prices: charging different buyers different prices.",
    claims: [
      { badge: "settled", claim: "A firm with market power can raise its profit by charging different prices to groups with different willingness to pay, if it can tell them apart and stop resale; this can raise output and help lower-paying groups.", sources: ["coreSurplus", "mankiwMonopoly"] },
    ],
    idea: `[[price-discrimination|Price discrimination]] means charging different prices for the same thing, where the difference isn't explained by a difference in cost.

It needs three things:

• **market power**: a price-taker can't charge anyone more than the market price;
• a way to **tell buyers apart** by how much they'd pay;
• a way to **stop resale**: otherwise the people who get the low price sell to the others.

Each group gets a price set by its own demand: higher for the group that's less price-sensitive ([[inelastic|inelastic]] demand), lower for the group that's more price-sensitive ([[elastic|elastic]]).

Common forms:

• **By group:** student, senior and child prices.
• **By time:** happy hours, early-bird menus, off-peak prices. People who can come at quiet times are usually the more price-sensitive ones.
• **By quantity:** loyalty cards, "two for $8".
• **By version:** a basic and a premium product, where people sort themselves (Part 4's screening).

Is it bad? Not necessarily. It moves surplus from buyers to the firm, but it often **raises** output: people who'd be priced out at a single price can now buy. Students who wouldn't pay $5.25 might pay $3.25.`,
    example: {
      cafe: true,
      title: "A student price at Kōwhai",
      text: `Say Kōwhai's coffees cost $1.50 each at the margin, and it has two groups of customers (a model):

• **Office workers:** P = 9 − 0.05Q. Less price-sensitive.
• **Students:** P = 5 − 0.05Q. More price-sensitive.

**One price for everyone.** The best single price is $4.25: 110 coffees a day (95 to office workers, 15 to students), and $302.50 a day over marginal cost.

**Two prices** (MR = MC for each group). Office workers pay **$5.25** and buy 75. Students pay **$3.25** with ID and buy 35. Profit over marginal cost: $281.25 + $61.25 = **$342.50** a day, $40 more.

Students are better off: 35 buy instead of 15, at a lower price. Office workers pay more, and 75 buy instead of 95. The total stays at 110: with straight-line demands like these it always does, and Kōwhai's gain comes from matching each price to each group. (With other shapes of demand, or when a group would buy nothing at one price, the total rises.) The student ID is how Kōwhai tells the groups apart; a coffee is hard to resell, so resale isn't a problem.`,
    },
    breaks: `Telling buyers apart is getting easier online, where firms can see your location, device and history: that's where worries about personalised pricing come from, and it's not settled whether it helps or harms buyers overall. Price discrimination can also feel unfair, and that matters: customers who discover they paid more can leave. Some forms are illegal when the groups are defined by protected characteristics (charging by race or sex). And the model assumes the firm knows each group's demand, which in practice it learns by trial and error.`,
    mistakes: [
      "Calling any price difference discrimination. A delivery fee that covers a real delivery cost isn't price discrimination; a student discount is.",
      "Thinking price discrimination always harms buyers. It often lets lower-paying groups buy who otherwise wouldn't.",
    ],
    drills: ["econ-price-discrimination"],
  },
  {
    slug: "platforms",
    title: "Platforms and network effects",
    icon: "📱",
    blurb: "Delivery apps taking a cut from cafés, and why one platform often wins.",
    claims: [
      { badge: "settled", claim: "With network effects a product is worth more to each user the more others use it, so markets can tip towards one or two large firms (winner-takes-all competition).", sources: ["coreDecreasing", "mankiwMonopoly"] },
      { badge: "mostly", claim: "Platforms serve two groups and price differently from ordinary firms; whether a dominant platform's position lasts, and whether it harms users, depends on how easily users can switch or use rivals, and economists disagree about how strict regulation should be.", sources: ["rysmanPlatforms", "syversonPower"] },
    ],
    idea: `A [[network-effects|network effect]] is when a product is worth more to each user the more people use it. A phone network with one user is useless; one with everyone is essential.

A [[platform|platform]] (a two-sided market) brings two groups together, and each side values the other: diners and restaurants on a delivery app, buyers and sellers on a marketplace, drivers and riders on a ride app. More restaurants attract more diners, which attracts more restaurants.

What that does:

• **Markets tip.** Once one platform is ahead, it's more attractive to both sides, so it pulls further ahead. This is "winner takes all", or most.
• **Odd pricing.** Platforms often charge one side little or nothing (diners pay small fees) and the other side a lot (restaurants pay a commission), because what matters is getting both sides on board.
• **Big costs, then tiny ones.** Building the app is a large fixed cost; each extra user costs almost nothing, so big platforms have huge economies of scale (Part 3).

What limits it: [[multi-homing|multi-homing]]. If restaurants and diners can easily use two or three apps at once, no single app can lock them in, and competition survives.`,
    example: {
      cafe: true,
      title: "Should Kōwhai join a delivery app?",
      text: `A delivery app offers to list Kōwhai. Say it charges a 30% commission on each order (commissions vary; this is a model).

On a $40 order: the app keeps $12. Ingredients are about 30% of sales, so $12. That leaves Kōwhai $16 to cover packaging, staff time and its share of the rent, against $28 for the same order eaten in.

So why would Kōwhai join? Because the app has the customers. Diners are on the app because restaurants are, and restaurants are because diners are: the network effect. If almost everyone orders through one app, a café that stays off it loses those customers entirely.

What gives Kōwhai some bargaining power: being on two apps at once (multi-homing), raising delivery prices a little to cover the commission, and its own phone orders for regulars.`,
    },
    breaks: `Network effects aren't always decisive: many cafés and diners use several delivery apps, and markets that seemed locked up (social networks, search) have shifted before. Some platforms' advantages come from data and scale rather than network effects, and those can be copied with enough money. Whether big platforms should be regulated more is genuinely debated: they can bring buyers real benefits (convenience, low prices on one side), while their power over the other side (commissions, rules, rankings) raises competition worries. Competition authorities in many countries, including NZ's, are still working out how to apply old rules to them.`,
    mistakes: [
      "Thinking the biggest platform must be the best one. Network effects mean an early lead can win even against a better product.",
      "Thinking a platform's low prices to users prove it has no market power. It may be charging the other side heavily.",
    ],
    drills: ["econ-platform"],
  },
  {
    slug: "competition-policy",
    title: "Competition policy",
    icon: "🏛️",
    blurb: "What regulators look for: cartels, misuse of market power, and mergers.",
    claims: [
      { badge: "settled", claim: "Cartels (agreements between rivals to fix prices, share markets or rig bids) raise prices and harm buyers, which is why they're banned in most countries.", sources: ["coreCompetition", "mankiwOligopoly"] },
      { badge: "mostly", claim: "Economists broadly support merger control and enforcement against harmful conduct, but disagree on how strict it should be, especially for large digital platforms and where concentration has risen.", sources: ["shapiroAntitrust", "syversonPower", "comcomGrocery"] },
    ],
    idea: `[[competition-policy|Competition policy]] is the set of laws and regulators that try to keep markets competitive. Its economic basis is this Part: market power raises prices, cuts output and causes deadweight losses, so where it comes from avoidable conduct, the law steps in.

What regulators look for, in most countries:

• **Cartels:** rivals agreeing on prices, sharing out customers or areas, or rigging tenders. A [[cartel|cartel]] turns an oligopoly into a monopoly by agreement. It's the most serious breach.
• **Misuse of market power:** a dominant firm acting to harm competition, such as cutting off a rival's supply or pricing to drive a rival out.
• **Anti-competitive agreements:** other deals that substantially lessen competition.
• **Mergers:** a [[merger|merger]] that would substantially lessen competition can be blocked. The question is what the market looks like after: two of three rivals merging is very different from a small firm buying a supplier.

What isn't illegal: being big, being successful, or charging high prices on your own. Tacit collusion (the oligopoly topic) isn't illegal either, which is why regulators often focus on market structure, making entry and switching easier.

In New Zealand the law is the Commerce Act 1986, enforced by the **Commerce Commission**. Since 8 April 2021, intentional cartel conduct has been a crime, with up to seven years in prison. The legal detail belongs to the planned Business law course; this topic covers the economics.`,
    example: {
      cafe: true,
      title: "A coffee at the business association meeting",
      text: `At the local business association, the owner of the café next door says to Aroha: "We're both underpricing. Why don't we both go to $5.80 for a flat white from next month?"

That's a proposal to fix prices: a cartel, even between two small cafés, and even if it's only a chat. Aroha's right answer is a clear no, and to leave the conversation.

What she **can** do: set her own prices, watch what rivals charge (prices are public), and raise hers if she thinks her customers will pay. The line is between deciding alone, which is legal, and agreeing with rivals, which isn't.`,
    },
    breaks: `Competition law needs judgements that are hard to make: which "market" a firm competes in (just cafés, or all places to buy a hot drink?), whether a merger's cost savings outweigh the lost competition, and whether a dominant firm's low prices are competition or an attempt to drive rivals out. Economists broadly agree on the goal, but disagree on how strictly to enforce, especially for digital platforms and in markets that have become more concentrated. Some argue enforcement should be much tougher; others that big firms are often big because they're efficient. The NZ grocery study shows the middle path many regulators take: new rules to help entry and switching, rather than breaking firms up.`,
    mistakes: [
      "Thinking being big or having high prices is illegal on its own. The law targets conduct (agreements, misuse of power) and mergers that lessen competition.",
      "Thinking an informal chat about prices with a rival is fine. An understanding to fix prices can be a cartel even without a written agreement.",
    ],
    drills: ["econ-competition-law"],
  },
];
