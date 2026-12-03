import type { Topic } from "./course";

/** Part 5 · Contracts: terms, problems and remedies */
export const TOPICS_5: Topic[] = [
  {
    slug: "terms-interpretation", title: "Terms and how contracts are read", 
    blurb: "What's in a contract, and how a court decides what its words mean.",
    claims: [
      { badge: "facts", claim: "A contract is read objectively: for the meaning it would convey to a reasonable person with all the background knowledge reasonably available to the parties when they made it.", sources: ["firmPi"] },
      { badge: "plain", claim: "A clause saying nothing said in negotiations was relied on doesn't stop a court looking into it, unless the court finds it fair and reasonable that the clause be conclusive.", sources: ["cclaEntireAgreement"] },
      { badge: "plain", claim: "If the contract sets out its own remedy for misrepresentation or breach, the Act's remedies apply subject to it.", sources: ["cclaContractRemedy"] },
    ],
    idea: `A contract's [[contract-term|terms]] are the promises that make it up:

• **express terms**: what the parties actually said or wrote (price, delivery date, quantity);
• [[implied-term|implied terms]]: terms the law or the circumstances add without anyone saying them. Some come from Acts (the Consumer Guarantees Act's guarantees, Part 6); others are implied by a court because the contract can't work without them, or because the parties' past dealings or the trade's custom make them obvious.

**Reading the words.** When parties disagree about what a term means, the Supreme Court in *Firm PI 1 v Zurich* said the approach is **objective**: what would the document mean to a **reasonable person** who had all the background knowledge reasonably available to the parties when they made it? It's not what one side privately meant. The contract is read **as a whole**, in its context.

**Entire agreement clauses.** Many contracts have an [[entire-agreement-clause|entire agreement clause]] saying "this document is the whole agreement; neither party relied on anything said before signing". That's meant to shut out claims about sales talk. Under the Contract and Commercial Law Act 2017, s 50, a court can still look into what was said unless it decides it's **fair and reasonable** for the clause to be conclusive, considering things like the parties' bargaining power and whether they had legal advice.

**Agreed remedies.** A contract can set its own remedies (a late-delivery discount, a right to cancel on notice). The Act's remedies then apply **subject to** them (s 34).`,
    example: { cafe: true, title: "\"Weekly delivery\"", text: `Kōwhai's supply agreement with Southern Roasters says beans will be delivered "weekly". The roaster starts delivering every second Monday, saying "weekly" meant "on a week day".

Read objectively, with the background both sides knew (a café that roasts nothing itself and serves coffee every day), a reasonable person would read "weekly" as **once a week**. The roaster's private meaning doesn't count.

The agreement also has an entire agreement clause, but the roaster's salesperson had promised in writing to "match any lower price". Whether Kōwhai can rely on that promise depends on whether a court thinks the clause should be conclusive between them.` },
    cases: [
      { source: "firmPi", why: "The Supreme Court's statement of how New Zealand courts interpret contracts, which it has since said it won't revisit." },
    ],
    lawyer: "Get advice before signing a contract with clauses you don't understand, or when a dispute turns on what the words mean: small wording changes matter. If a salesperson's promise matters to you, get it written into the contract itself.",
    mistakes: [
      "Arguing about what you privately meant, rather than what the words mean in context.",
      "Relying on a sales promise that's not in the contract, when the contract has an entire agreement clause.",
      "Not reading the contract's own remedy and cancellation clauses before acting on a breach.",
    ],
    drills: ["law-cancel"],
  },
  {
    slug: "misrepresentation-mistake", title: "Misrepresentation and mistake", 
    blurb: "When you were misled into a contract, or both sides got the facts wrong.",
    claims: [
      { badge: "plain", claim: "A party induced into a contract by the other party's misrepresentation, innocent or fraudulent, can claim damages as if it were a breached term.", sources: ["cclaMisrepDamages"] },
      { badge: "plain", claim: "A misrepresentation justifies cancelling only if the parties agreed its truth was essential, or its effect is substantial.", sources: ["cclaCancel"] },
      { badge: "plain", claim: "A court may grant relief for a mistake known to the other side, or shared by both, that resulted in a substantially unequal exchange, but not a mistake about what the contract means.", sources: ["cclaMistake", "cclaMistakeInterpretation", "cclaMistakeRelief"] },
    ],
    idea: `[[misrepresentation|Misrepresentation]]: a false statement of fact, made by or for one party, that **induces** the other to enter the contract. It doesn't have to be deliberate: an **innocent** misstatement counts too.

The remedies, under the Contract and Commercial Law Act 2017:

• **damages** (s 35): as if the statement were a **term** of the contract that's been broken, so you're put where you'd be if it had been true;
• **cancellation** (s 37): only if the parties agreed its truth was **essential**, or its effect is **substantial** (it substantially reduces the benefit, increases the burden, or makes the deal substantially different from what was represented). The next topic's tool walks through it.

Opinions, sales puffery ("the best coffee machine on the market") and promises about the future aren't usually statements of fact, though a promise can be a term.

[[mistake|Mistake]] is different: no one misled anyone, but the contract was made on a wrong belief. A court can give relief (s 24) only if:

• the mistake was **known** to the other side, **shared** by both, or both made different mistakes about the same thing;
• it resulted in a **substantially unequal exchange** of values; and
• the contract didn't put the risk of that mistake on the party asking for relief.

A mistake about **what the contract means** doesn't count (s 25): that's a question of interpretation. Relief can be anything the court thinks just (s 28): upholding, varying or cancelling the contract, or ordering compensation.`,
    example: { cafe: true, title: "The machine that was too slow (assumed)", text: `Before Kōwhai bought its $16,000 espresso machine and grinder from Bean Machine Supplies, the salesperson said it would make "300 coffees an hour". It makes about 150. At the morning rush, the queue goes out the door.

That's a statement of fact, and it induced the purchase: a **misrepresentation**, whether or not the salesperson knew it was wrong.

• **Damages**: Kōwhai can claim what it lost compared with the machine being as described, such as the cost of a second grinder or upgrade to reach 300.
• **Cancel?** Only if the speed was agreed to be essential (Kōwhai told them it needed 300 an hour for its rush) or the effect is substantial. Halving capacity at a café's busiest time is a strong case for substantial.` },
    lawyer: "Get advice promptly if you think you were misled into a contract: carrying on with it may count as affirming it, and losing the right to cancel. Mistake claims are hard to win and fact-heavy, so get advice before refusing to perform.",
    mistakes: [
      "Thinking a misrepresentation must be deliberate: an innocent one gives remedies too.",
      "Treating sales talk (\"the best on the market\") as a statement of fact.",
      "Thinking a contract can be undone because you misunderstood its words: that isn't a mistake the Act relieves.",
    ],
    drills: ["law-cancel"],
  },
  {
    slug: "cancellation", title: "Cancelling a contract", 
    blurb: "When a breach or misrepresentation lets you end the contract, and how to do it.",
    claims: [
      { badge: "plain", claim: "A party may cancel if the other side makes clear it won't perform (repudiation).", sources: ["cclaRepudiation"] },
      { badge: "plain", claim: "For a breach or misrepresentation, a party may cancel only if the term or representation was agreed to be essential, or the effect is substantial.", sources: ["cclaCancel"] },
      { badge: "plain", claim: "A party who affirms the contract knowing of the breach can't cancel; cancellation takes effect when the other side is told.", sources: ["cclaAffirm", "cclaCancelNotice"] },
      { badge: "plain", claim: "After cancellation, neither side performs further, nobody loses what was already transferred just because of it, and damages can still be claimed.", sources: ["cclaCancelEffect", "cclaRelief"] },
    ],
    idea: `Not every breach lets you walk away. Under the Contract and Commercial Law Act 2017 (ss 36–43), you may [[cancellation|cancel]]:

• if the other side **repudiates**: makes clear by words or conduct it won't perform, or won't finish (s 36); or
• for a **misrepresentation**, a **breach**, or a breach that's **clearly coming** (s 37), but **only if** the parties agreed (expressly or impliedly) that the term or the truth of the statement was **essential** to you, or the effect is **substantial**: it substantially reduces your benefit, substantially increases your burden, or makes the contract substantially different from what was agreed or represented.

Three traps:

• **Affirming** (s 38): if, knowing of the breach, you carry on with the contract as though nothing happened, you lose the right to cancel.
• **Telling them** (s 41): cancellation only takes effect when it's **made known** to the other side. Send a clear written notice.
• **Wrongly cancelling**: if you cancel when the breach wasn't essential or substantial, **you** have now repudiated, and may owe them damages.

**After cancelling** (s 42): neither side performs any more; things already paid or handed over aren't automatically returned, but the court can order a payment or return of property where that's just (s 43). You can still claim **damages** for the breach.

If you can't cancel, the contract continues, and your remedy is damages.`,
    example: { cafe: true, title: "The late fit-out", text: `Totara Shopfitters contracted to finish Kōwhai's fit-out by 1 April so the café could open. On 20 March they admit it won't be done until mid-May.

The breach is **clearly coming** (s 37(1)(c)). Is it essential or substantial? If the contract said completion by 1 April was **essential** ("time is of the essence"), Kōwhai can cancel. Even if not, six extra weeks of rent with no takings for a café about to open is likely a **substantial** increase in its burden.

If Kōwhai cancels, it emails Totara a clear notice, hires another builder, and claims the extra cost as damages. If instead it lets Totara keep working for weeks after knowing, it may have **affirmed** and be left with damages only.` },
    interactive: "cancel",
    tryThis: [
      "Choose a plain breach, then tick neither essential nor substantial. What's left?",
      "Tick \"we carried on with the contract after finding out\". Why does that matter?",
    ],
    lawyer: "Get advice before cancelling any contract that matters: cancelling when you're not entitled to is itself a repudiation, and turns you into the party in breach.",
    mistakes: [
      "Cancelling for a minor breach that's neither essential nor substantial.",
      "Carrying on with the contract for weeks after finding out, then trying to cancel.",
      "Deciding to cancel but not clearly telling the other side.",
    ],
    drills: ["law-cancel"],
  },
  {
    slug: "remedies", title: "Damages and other remedies", 
    blurb: "What a court can order when a contract is broken.",
    claims: [
      { badge: "facts", claim: "Damages cover loss arising naturally from the breach, or loss both sides would reasonably have contemplated as likely when they made the contract.", sources: ["hadley"] },
      { badge: "plain", claim: "Damages for a misrepresentation are assessed as if it were a breached term.", sources: ["cclaMisrepDamages"] },
      { badge: "plain", claim: "After a cancellation, the court can order payments or the return of property where just and practicable.", sources: ["cclaRelief"] },
    ],
    idea: `The main remedy for breach of contract is [[damages]]: money to put you in the position you'd have been in if the contract had been performed (**expectation** damages). That includes lost profits, if they can be shown.

Limits on damages:

• [[remoteness|Remoteness]]: you recover loss that **arises naturally** from the breach, or that both sides would reasonably have **contemplated** as likely when they made the contract (*Hadley v Baxendale*). Unusual losses are recoverable only if the other side was told about the special circumstances.
• [[mitigation|Mitigation]]: you must take reasonable steps to reduce your loss (finding another supplier, re-letting); you can't recover loss you could reasonably have avoided.
• **Proof**: you must show the loss, with evidence.

Other remedies:

• **Agreed damages**: a contract can fix an amount payable on breach, if it's a genuine attempt to protect a legitimate interest rather than a penalty.
• [[specific-performance|Specific performance]]: an order to actually do what was promised, given only where damages wouldn't be enough (classically, land or a unique item).
• [[injunction|Injunction]]: an order **not** to do something, such as breaching a confidentiality clause.
• **Relief after cancellation** (Contract and Commercial Law Act 2017, s 43): orders to pay a sum or return property.
• **Limitation**: a money claim must be brought within 6 years of the breach (Part 1).`,
    example: { cafe: true, title: "The missing delivery before a wedding", text: `Kōwhai's catering for the Morgans' wedding needs 30 litres of cream, ordered from Valley Dairy for delivery on the morning. It doesn't arrive.

• Kōwhai buys cream at retail from a supermarket for $180 more: that loss **arises naturally** from a failed delivery, so it's recoverable.
• Kōwhai **mitigated** by buying elsewhere; if it had just cancelled the dessert course and lost the whole $2,000 dessert fee when cream was available down the road, that extra loss wouldn't be recoverable.
• If the Morgans had cancelled their whole $9,000 booking because of it, that's recoverable only if Valley Dairy knew, when it took the order, that a wedding depended on this delivery.` },
    cases: [
      { source: "hadley", why: "The classic rule on remoteness of damages, still applied by New Zealand courts." },
    ],
    lawyer: "Get advice before suing for a large loss: whether lost profits or knock-on losses are recoverable is often the main fight. Keep records of the loss and of what you did to reduce it from the start.",
    mistakes: [
      "Expecting to recover every knock-on loss, including ones the other side couldn't have foreseen.",
      "Doing nothing to reduce the loss, then claiming all of it.",
      "Putting a large fixed \"penalty\" in a contract that a court may refuse to enforce.",
    ],
    drills: ["law-remedy"],
  },
  {
    slug: "unfair-terms", title: "Unfair contract terms", 
    blurb: "Standard-form terms a court can declare unfair, in consumer and small business contracts.",
    claims: [
      { badge: "plain", claim: "Once a court declares a term in a standard form consumer contract or small trade contract unfair, a business mustn't include, apply or rely on it.", sources: ["ftaStandardConsumer", "ftaStandardTrade"] },
      { badge: "plain", claim: "Small trade contracts are standard form contracts between businesses in a trading relationship worth up to $250,000 a year (including GST), judged when the relationship begins.", sources: ["ftaSmallTrade", "ftaThreshold"] },
      { badge: "plain", claim: "A term is unfair if it causes a significant imbalance, isn't reasonably necessary to protect the legitimate interests of the party it favours, and would cause detriment; the Commerce Commission applies to a court for the declaration.", sources: ["ftaWhenUnfair", "ftaDeclareUnfair"] },
    ],
    idea: `Most standard-form contracts are "take it or leave it": the customer can't negotiate. The Fair Trading Act 1986 lets a court declare [[unfair-term|unfair terms]] in:

• **standard form consumer contracts** (s 26A); and
• **standard form small trade contracts** (s 26B): contracts between businesses in a trading relationship worth **up to $250,000 a year**, including GST, judged when the relationship first begins (ss 26C–26D). Many of a small business's own supply contracts are small trade contracts.

**When is a term unfair?** All three (s 46L):

• it causes a **significant imbalance** in the parties' rights and obligations;
• it's **not reasonably necessary** to protect the legitimate interests of the party it favours (the business has to prove it is); and
• it would cause **detriment** if relied on.

The court also considers how **transparent** the term is, and the contract as a whole. Typical suspects: one side can change the price or terms at will, cancel without reason, or claim penalties the other side can't.

**How it works:** the **Commerce Commission** applies to the court (s 46I). Once a term is declared unfair, using or relying on it is a breach of the Act. Individual businesses can't bring the claim themselves, but they can complain to the Commission.`,
    example: { cafe: true, title: "Kōwhai's catering terms, and its supplier's", text: `**As a supplier**: Kōwhai's online catering terms are a standard form consumer contract. A term saying "Kōwhai may change the menu or price at any time after the booking is confirmed" lets Kōwhai change the deal while the customer is bound: a significant imbalance. Kōwhai should limit it (substitutions of equal value, with notice and a right to cancel).

**As a customer**: Fibrelink's internet contract with Kōwhai is a small trade contract (a few hundred dollars a year, on standard terms). A clause letting Fibrelink raise the price whenever it likes, while Kōwhai is locked in for 3 years, is the kind of term the Commission could take to court.` },
    lawyer: "Have your standard terms reviewed by a lawyer when you set them up, and again if you change them. If a supplier's standard term seems unfair, you can complain to the Commerce Commission, and get advice before relying on that to refuse to pay.",
    mistakes: [
      "Assuming unfair terms law only protects consumers: small trade contracts up to $250,000 a year are covered too.",
      "Thinking you can sue to have a term declared unfair yourself: only the Commission can apply.",
      "Writing terms that let only your side change the deal.",
    ],
    drills: ["law-remedy"],
  },
  {
    slug: "third-parties", title: "Third parties and privity", 
    blurb: "When someone who isn't a party to a contract can enforce it.",
    claims: [
      { badge: "plain", claim: "A person who isn't a party can enforce a promise in a contract or deed that confers a benefit on them, named or described, unless the contract shows that wasn't intended.", sources: ["cclaThirdParty", "cclaThirdPartyIntent"] },
      { badge: "plain", claim: "Once the beneficiary has relied on the promise, it can't be varied or cancelled without their consent.", sources: ["cclaThirdPartyVary"] },
    ],
    idea: `The starting rule, [[privity]]: only the parties to a contract can enforce it or be bound by it.

The Contract and Commercial Law Act 2017 makes an exception (s 12): a person who **isn't a party** can enforce a promise in a contract or deed if the promise **confers a benefit** on them, and they're designated by **name, description or class** (for example, "the purchaser's subsidiaries" or "the head contractor's subcontractors").

It doesn't apply if, properly read, the contract **wasn't intended** to give them an enforceable right (s 13). Contracts often say so expressly: "nothing in this agreement confers a benefit on any third party".

Once the beneficiary has **relied** on the promise (or got judgment on it), the parties can't change or cancel the promise without the beneficiary's consent (s 14).

**Burdens don't pass**: a contract can't impose obligations on someone who isn't a party.`,
    example: { cafe: true, title: "The sponsored school lunch", text: `Kōwhai agrees with Tūī Consulting that, in return for Tūī's payment, Kōwhai will supply free lunches to Seaview Primary School's students every Friday for a term.

Seaview Primary isn't a party, but the promise **confers a benefit** on it and it's named. So, unless the contract says otherwise, the school can enforce Kōwhai's promise to supply the lunches. Once the school has relied on it (by cancelling its own lunch arrangements), Kōwhai and Tūī can't simply agree to end it without the school's consent.` },
    lawyer: "When a contract benefits someone else (a group company, a family member, subcontractors), decide deliberately whether they should be able to enforce it, and say so in the contract.",
    mistakes: [
      "Assuming no one outside the contract can ever enforce it.",
      "Trying to put obligations on someone who didn't sign.",
      "Leaving it unclear whether a named third party is meant to have enforceable rights.",
    ],
    drills: ["law-remedy"],
  },
];
