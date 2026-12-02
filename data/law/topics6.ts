import type { Topic } from "./course";

/** Part 6 · Consumer law */
export const TOPICS_6: Topic[] = [
  {
    slug: "misleading-conduct", title: "Misleading and deceptive conduct", icon: "📣",
    blurb: "The Fair Trading Act's core rule: in trade, don't mislead, by words, pictures or silence.",
    claims: [
      { badge: "plain", claim: "No person shall, in trade, engage in conduct that is misleading or deceptive or likely to mislead or deceive.", sources: ["ftaMisleading"] },
      { badge: "plain", claim: "No one may, in trade, mislead the public about goods' nature, manufacturing process, characteristics, suitability or quantity, or make false or misleading representations about goods or services, including their price.", sources: ["ftaGoods", "ftaFalse"] },
      { badge: "facts", claim: "It doesn't matter whether the business meant to mislead, and fine print can't correct a misleading overall impression.", sources: ["ftaGuide"] },
    ],
    idea: `The Fair Trading Act 1986 is the heart of NZ consumer law. Its central rule (s 9) is short: **no person shall, in trade, engage in conduct that is misleading or deceptive or likely to mislead or deceive**.

Key points:

• **"In trade"**: it applies to businesses dealing with customers, and with each other.
• **Conduct**, not just words: pictures, packaging, a menu, a website, and **silence** where it leaves a false impression.
• **Intention doesn't matter**: an honest mistake that misleads is still a breach.
• **The overall impression** counts: a headline that misleads isn't cured by fine print.
• It's judged by its likely effect on the **ordinary, reasonable** person in the audience.

More specific rules sit alongside s 9:

• s 10: misleading the public about goods' **nature, manufacturing process, characteristics**, suitability or quantity (for example, "handmade", "free range", "organic");
• s 13: **false or misleading representations** about goods or services, including their kind, quality, origin, endorsement, benefits, and **price**.

Breaching s 9 isn't itself an offence, but anyone who suffers loss can claim (s 43), including in the Disputes Tribunal. Breaching ss 10 and 13 is also an offence (Part 6's last topic covers enforcement).`,
    example: { cafe: true, title: "Kōwhai's menu claims", text: `Kōwhai's menu board says "free-range eggs", "locally roasted coffee" and "homemade cakes".

• **Free-range eggs**: fine if the eggs are free range. If the supplier switched to cage eggs and Kōwhai didn't update the menu, it's misleading, even though no one meant it.
• **Locally roasted**: Southern Roasters roasts in Lower Hutt, so for a Wellington café that's true. If the roaster started importing roasted beans, the claim would mislead about the goods' manufacturing process (s 10).
• **Homemade**: if some cakes are bought in from a wholesale bakery, "homemade" next to all of them misleads.

The fix is to keep claims accurate, and check them when suppliers change.` },
    lawyer: "Get advice before making claims that are central to your marketing (\"organic\", \"NZ made\", \"best price\"), or if the Commerce Commission contacts you about a claim.",
    mistakes: [
      "Thinking an honest mistake isn't a breach: intention doesn't matter.",
      "Relying on fine print or a footnote to correct a misleading headline.",
      "Leaving claims on the menu or website after a supplier changes.",
    ],
    drills: ["law-misleading"],
  },
  {
    slug: "unfair-practices", title: "Unsubstantiated claims, pricing and unfair practices", icon: "🏷️",
    blurb: "Having grounds for your claims, honest prices and specials, and unconscionable conduct.",
    claims: [
      { badge: "plain", claim: "A business must not make a claim it doesn't have reasonable grounds for when it makes it, even if the claim turns out to be true.", sources: ["ftaUnsubstantiated"] },
      { badge: "plain", claim: "False or misleading representations about price are banned.", sources: ["ftaFalse"] },
      { badge: "plain", claim: "A person must not, in trade, engage in unconscionable conduct.", sources: ["ftaUnconscionable"] },
      { badge: "facts", claim: "Incorrect prices, fake discounts and misleading \"was/now\" promotions, and leaving out costs or important information, can mislead consumers.", sources: ["ftaGuide"] },
    ],
    idea: `[[unsubstantiated-claim|Unsubstantiated claims]] (s 12A). A business must have **reasonable grounds** for a claim **when it makes it**: evidence, tests or expert advice. A claim with no grounds breaches the Act **even if it turns out to be true**. Claims a reasonable person wouldn't take seriously (obvious puffery like "the happiest coffee in town") aren't caught.

**Prices and specials** (s 13(g)). Misleading pricing is one of the Commerce Commission's main targets:

• the price charged must match the price shown;
• a "was $X, now $Y" special needs a genuine "was" price, charged for a real period;
• "from $X" must be available at $X;
• compulsory extra charges (a surcharge, a booking fee) mustn't be hidden: the price must give a true picture.

**Unconscionable conduct** (s 7). A business must not, in trade, act **unconscionably**: conduct so far below accepted business standards that it's against good conscience, such as exploiting a customer's vulnerability or using unfair pressure. It applies whether or not a contract results, and between businesses too.

Other parts of the Act regulate particular sales: layby sales, door-to-door sales and online auctions have their own rules.`,
    example: { cafe: true, title: "A public holiday surcharge and \"NZ's best flat white\"", text: `**Surcharge.** Kōwhai adds 15% on public holidays to cover penal rates. That's lawful if customers are told **before** they order: a clear sign at the door and on the menu. Adding it silently at the till misleads about price.

**Claims.** Kōwhai's new sign says "NZ's best flat white". As obvious puffery, that's probably fine. But "Wellington's only certified-organic café" is a factual claim: before putting it up, Kōwhai needs **reasonable grounds**: its certification, and a check that no other café is certified.` },
    lawyer: "Get advice on how to word surcharges, specials and comparative claims (\"cheapest\", \"only\", \"award-winning\") before running them, especially in a campaign.",
    mistakes: [
      "Making a claim first and finding evidence later: the grounds must exist when the claim is made.",
      "Running a \"was/now\" special with a \"was\" price that was never really charged.",
      "Adding surcharges at the till without telling customers first.",
    ],
    drills: ["law-misleading"],
  },
  {
    slug: "consumer-guarantees", title: "Consumer guarantees", icon: "🛡️",
    blurb: "The guarantees that come with goods and services sold to consumers, and what a customer can claim.",
    claims: [
      { badge: "plain", claim: "Goods supplied to a consumer are guaranteed to be of acceptable quality: fit for common purposes, acceptable in appearance and finish, free from minor defects, safe and durable, as a reasonable consumer would regard as acceptable.", sources: ["cgaQuality", "cgaQualityMeaning"] },
      { badge: "plain", claim: "Goods must also be fit for any particular purpose made known to the supplier and match their description; services must be done with reasonable care and skill.", sources: ["cgaPurpose", "cgaDescription", "cgaCare"] },
      { badge: "plain", claim: "If a fault can be fixed, the supplier must fix it within a reasonable time; if it can't, or it's substantial, the consumer can reject the goods or claim the drop in value.", sources: ["cgaGoodsRemedies", "cgaSubstantial", "cgaServiceRemedies"] },
      { badge: "facts", claim: "The guarantees don't cover a change of mind, misuse, or faults pointed out before the sale.", sources: ["cgaGuide"] },
    ],
    idea: `The Consumer Guarantees Act 1993 gives [[consumer-guarantee|guarantees]] that come automatically with goods and services sold to a **consumer**: someone buying goods or services **of a kind ordinarily acquired for personal, domestic or household use**, and not to resell them.

**For goods**, the main guarantees are:

• **acceptable quality** (ss 6–7): fit for the purposes such goods are commonly used for, acceptable in appearance and finish, free from minor defects, **safe** and **durable**, judged by what a reasonable consumer would expect at that price;
• **fit for a particular purpose** the customer told the seller about (s 8);
• **matching the description** (s 9).

**For services**: carried out with **reasonable care and skill** (s 28), fit for a stated purpose, done in a reasonable time and for a reasonable price if none was agreed.

**What the customer can claim** (s 18, goods; s 32, services):

• if the fault **can be fixed**: the supplier chooses to **repair, replace or refund**, within a reasonable time; if it doesn't, the customer can have it fixed elsewhere at the supplier's cost, or reject the goods;
• if the fault **can't be fixed** or is **of a substantial character** (s 21: a reasonable consumer wouldn't have bought it knowing, it's significantly different from the description, or it's **unsafe**): the customer chooses to reject the goods (refund or replacement) or keep them and claim the drop in value;
• plus **damages** for reasonably foreseeable loss.

It doesn't cover a change of mind, misuse, or a fault pointed out before the sale. A café's coffee and food are goods; its catering is a service.`,
    example: { cafe: true, title: "A cold coffee and a cracked reusable cup", text: `**Cold coffee.** A customer's flat white is lukewarm. It's not of acceptable quality, and it can be fixed: Kōwhai remakes it (or refunds it).

**Cracked cup.** Kōwhai sells branded reusable cups for $25. One cracks after two weeks of normal use: not **durable**. That's a fault that could be remedied by replacing it, so Kōwhai chooses replace or refund. If the cup leaked boiling coffee and burned someone, it would be unsafe, a **substantial** failure: the customer chooses, and can also claim reasonably foreseeable loss, such as medical costs not covered by ACC.

**Changed mind.** A customer returns an unused cup because they prefer another colour: the Act gives them nothing (Kōwhai can still offer an exchange as goodwill).` },
    interactive: "cga",
    tryThis: [
      "Choose a fault that can be fixed. Who chooses between repair, replacement and refund?",
      "Make the buyer a business that agreed in writing to exclude the Act. What protects them now?",
    ],
    lawyer: "Most consumer complaints can be settled by the business applying the Act fairly. Get advice if a claim involves injury, large consequential losses, or a dispute in the Disputes Tribunal you want to defend.",
    mistakes: [
      "Saying \"no refunds\" on a sign: the guarantees can't be signed away for consumers.",
      "Sending the customer to the manufacturer: the retailer is responsible.",
      "Refusing because the item is out of the shop's own warranty period: durability is judged by what's reasonable, not the warranty.",
    ],
    drills: ["law-cga"],
  },
  {
    slug: "business-buyers", title: "Contracting out between businesses", icon: "🤝",
    blurb: "When a supplier to a business can exclude the consumer guarantees and the misleading-conduct rules.",
    claims: [
      { badge: "plain", claim: "Businesses in trade can agree in writing that the Consumer Guarantees Act won't apply, if it's fair and reasonable.", sources: ["cgaContractOut"] },
      { badge: "plain", claim: "Businesses in trade can agree in writing to contract out of the Fair Trading Act's misleading conduct rules between themselves, if it's fair and reasonable.", sources: ["ftaContractOut"] },
      { badge: "facts", claim: "The CGA doesn't apply to business purchases where both sides agreed in writing that it wouldn't, or to goods bought for resale.", sources: ["cgaGuide"] },
    ],
    idea: `A business buying goods can be a **consumer** under the Consumer Guarantees Act: what matters is whether the goods are **of a kind ordinarily bought for personal, domestic or household use**, not who buys them. A laptop bought by a café is; a commercial espresso machine isn't.

So suppliers to businesses often **contract out**. Under CGA s 43(2), contracting out is allowed only if **all** of these are met:

• the agreement is **in writing**;
• the goods or services are supplied and acquired **in trade**;
• **all** parties are in trade, and agree to contract out; and
• it's **fair and reasonable** that they're bound, considering the subject matter, the value, the parties' bargaining power (could the buyer negotiate, or was it take it or leave it?) and whether they had advice.

The Fair Trading Act has a similar rule (s 5D): businesses in trade can agree in writing to exclude the misleading-conduct sections between themselves, on the same fair-and-reasonable test.

A consumer can **never** be contracted out of the guarantees.`,
    example: { cafe: true, title: "Kōwhai's laptop and espresso machine (supplier terms assumed)", text: `**Laptop** (from TillTech, $2,000 of POS terminal, laptop and printer). A laptop is the kind of thing people buy for personal use, so the CGA applies to Kōwhai's purchase, **unless** TillTech's written terms excluded it and that was fair and reasonable. TillTech's terms say "the CGA does not apply to business purchases". Kōwhai is in trade and accepted the terms, so the question is whether that's fair and reasonable: for a small café on take-it-or-leave-it terms, that's arguable.

**Espresso machine** ($16,000, from Bean Machine Supplies). A commercial machine isn't ordinarily bought for household use, so the CGA doesn't apply anyway. Kōwhai's protection is the contract's warranty, and the Contract and Commercial Law Act if it was misled.` },
    lawyer: "When buying significant equipment for the business, get advice on the warranty and whether the supplier's terms exclude the CGA, and negotiate if they do. When selling to businesses, get your contracting-out clause drafted properly: a poorly drafted one won't work.",
    mistakes: [
      "Assuming a business can never rely on the CGA.",
      "Thinking a contracting-out clause works just because it's in the terms: it must also be fair and reasonable.",
      "Trying to contract out with consumers.",
    ],
    drills: ["law-cga"],
  },
  {
    slug: "food-law", title: "Food law", icon: "🥪",
    blurb: "The Food Act 2014: why a café operates under a registered food control plan.",
    claims: [
      { badge: "plain", claim: "A person who trades in food in a sector to which a risk-based measure applies must operate under it.", sources: ["foodRiskMeasure"] },
      { badge: "plain", claim: "The food service sector, which includes cafés, is subject to food control plans.", sources: ["foodSectors"] },
      { badge: "plain", claim: "A food control plan is designed for a particular food business to identify and control hazards, to achieve safe and suitable food.", sources: ["foodControlPlan"] },
    ],
    idea: `The Food Act 2014 manages food safety by **risk**: the riskier the food a business makes, the stricter the measure it must operate under (s 28):

• a [[food-control-plan|food control plan]] for higher-risk businesses: those that prepare and cook food, including the **food service sector** (cafés, restaurants, takeaways, caterers) (Schedule 1);
• a **national programme** for lower-risk businesses (for example, selling pre-packaged food or making some lower-risk products) (Schedule 2);
• neither, for some very low-risk activities (Schedule 3).

A **food control plan** (s 36) is the business's own written system for identifying and controlling hazards: cleaning, temperature control, allergens, cooking and cooling, and keeping records. Most cafés use the Ministry for Primary Industries' **template** plan and **register** it, usually with the local council, which then sends a verifier to check it's being followed.

Food businesses must also comply with food standards (such as allergen labelling), and other laws apply too: the Fair Trading Act for food claims, and the Sale and Supply of Alcohol Act for any liquor.`,
    example: { cafe: true, title: "Kōwhai's food control plan", text: `Kōwhai makes cakes, sandwiches and hot food: food service, a Schedule 1 sector, so it operates under a **registered food control plan**.

Aroha registered the template plan with Seaview City Council before opening. Day to day, it means: fridge temperatures checked and recorded each morning; chicken cooked to a safe temperature and checked; allergens in each dish recorded for customers who ask; cleaning schedules signed off. A council verifier visits to check the records and practices.

If Kōwhai only sold pre-packaged snacks made elsewhere, a lower-risk national programme might apply instead.` },
    lawyer: "Before opening, check with your council which measure applies and register it. Get advice straight away if your plan's verification fails, or there's a food safety incident.",
    mistakes: [
      "Opening a café before the food control plan is registered.",
      "Having a plan on paper but not keeping the daily records it requires.",
      "Thinking food law is only about hygiene: allergen information and food claims matter too.",
    ],
    drills: ["law-misleading"],
  },
  {
    slug: "enforcement", title: "Enforcement: the Commerce Commission and penalties", icon: "⚖️",
    blurb: "Who enforces consumer law, what happens on a breach, and the larger penalties before Parliament.",
    claims: [
      { badge: "plain", claim: "Breaching most of the Fair Trading Act's rules (not s 9 itself) is an offence: up to $200,000 for an individual and $600,000 for a company.", sources: ["ftaOffence"] },
      { badge: "plain", claim: "A court can grant an injunction to stop a breach, and a court or the Disputes Tribunal can order compensation or change a contract for someone who suffered loss.", sources: ["ftaInjunction", "ftaOrders"] },
      { badge: "plain", claim: "The Commerce Commission may accept a written undertaking from a business.", sources: ["ftaUndertakings"] },
      { badge: "review", claim: "A bill before Parliament would raise the maximum company fine to the greatest of $5 million, 3 times the gain, or the transaction's value, and add civil penalties. It's been reported back from select committee, recommended to pass.", sources: ["ftaBill"] },
    ],
    idea: `The **Commerce Commission** enforces the Fair Trading Act and the Consumer Guarantees Act. Its tools, from mild to severe:

• **warnings** and compliance advice;
• **undertakings**: a written promise from the business to change what it does (s 46A);
• **injunctions** from a court to stop the conduct (s 41);
• **prosecution** (s 40): most of the Act's rules are offences (but not s 9's general rule), with fines currently up to **$200,000** for an individual and **$600,000** for a company, **per offence**.

**Customers and competitors** can act too. A court, or the **Disputes Tribunal** for claims up to $60,000, can order compensation or vary or cancel a contract for someone who has suffered loss (s 43). CGA claims usually go to the Disputes Tribunal.

**Under review.** The **Fair Trading Amendment Bill** would raise the maximum fine for a company to the **greatest of $5 million**, 3 times the gain made or loss avoided, or the value of the transaction (**$1 million** for an individual), and add a civil penalty regime. The Finance and Expenditure Committee has reported it back, recommending it pass. Until it's enacted and in force, the current maximums apply.`,
    example: { cafe: true, title: "A complaint about Kōwhai's \"organic\" claim (assumed)", text: `A competitor complains to the Commerce Commission that Kōwhai's "certified organic coffee" isn't certified. In fact Southern Roasters' certification lapsed six months ago and no one noticed.

Likely path: the Commission asks for Kōwhai's grounds; Kōwhai corrects the menu and website straight away, and may give a written undertaking. For a small, quickly corrected error, a warning is more likely than prosecution, but the exposure is real: up to $600,000 per offence now, and much more if the bill passes.` },
    lawyer: "Get advice as soon as the Commerce Commission contacts you, before replying in detail. Its letters often ask for information under legal powers, and how you respond matters.",
    mistakes: [
      "Ignoring a Commission letter, or replying casually.",
      "Assuming small businesses aren't prosecuted.",
      "Quoting the proposed $5 million penalty as current law: it's still a bill.",
    ],
    drills: ["law-misleading"],
  },
];
