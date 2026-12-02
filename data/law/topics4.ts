import type { Topic } from "./course";

/** Part 4 · Contracts: making them */
export const TOPICS_4: Topic[] = [
  {
    slug: "what-is-a-contract", title: "What makes a contract", icon: "✍️",
    blurb: "The elements every binding contract needs, and why most of a business's contracts are never signed.",
    claims: [
      { badge: "facts", claim: "A contract is made by an offer, an acceptance and consideration, with both sides intending to be legally bound and agreeing on what's in it.", sources: ["contractsGuide"] },
      { badge: "facts", claim: "A contract can be verbal, written or electronic.", sources: ["contractsGuide"] },
      { badge: "plain", claim: "A few contracts must be in writing and signed to be enforced, such as guarantees and contracts to sell land.", sources: ["plaGuarantee", "plaLand"] },
    ],
    idea: `A [[contract]] is an agreement the law will enforce. Most of New Zealand's contract law was made by judges rather than an Act (the Contract and Commercial Law Act 2017 fills in particular rules), so these elements come from case law. A binding contract needs:

• an [[offer]]: a definite proposal, made to be accepted;
• an [[acceptance]] of that offer, unconditional and communicated;
• [[consideration]]: each side gives something in return (or the promise is made by [[deed]]);
• an **intention to be legally bound** (assumed for business deals, not for social or family promises);
• **certainty**: the essential terms are agreed, or there's a way to work them out; and
• **capacity**: both sides can make contracts.

Most contracts need **no paperwork**: buying a coffee, ordering stock by phone or taking a catering booking by email are all contracts. Writing matters for two reasons: a few kinds of contract **must** be in writing (guarantees, contracts to sell land), and for all the rest, writing is the **evidence** of what was agreed if there's a dispute.

The tool below runs through the elements one by one.`,
    example: { cafe: true, title: "Three contracts before 8 am", text: `On an ordinary morning, Kōwhai makes contracts without anyone signing anything:

• A customer orders a flat white and taps their card: a contract of sale.
• Ben phones the roaster and orders 20 kg of beans at the usual price: a contract to supply.
• Aroha replies "Confirmed, see you on the 14th" to an email booking catering for 40: a contract for services.

Each has an offer, an acceptance, something given on both sides, and an intention to be bound. None needs to be written down, but the email gives Kōwhai evidence of what was agreed if the customer later disputes the price.` },
    interactive: "contract",
    tryThis: [
      "Untick consideration only. Why isn't a free promise a contract, and what would make it binding?",
      "Untick formality. Which contracts does that matter for, and which not at all?",
    ],
    lawyer: "For a contract that matters (a lease, a big supply deal, buying or selling a business, anything with a guarantee), have a lawyer check it before you sign: after that, the terms are hard to change. For everyday orders, standard terms of trade drafted once by a lawyer save problems later.",
    mistakes: [
      "Thinking there's no contract because nothing was signed.",
      "Thinking anything written down is a contract: a letter of intent or \"heads of agreement\" may show the parties didn't yet intend to be bound.",
      "Leaving essential terms (such as price) to be \"agreed later\".",
    ],
    drills: ["law-contract"],
  },
  {
    slug: "offer-acceptance", title: "Offer and acceptance", icon: "🤝",
    blurb: "When an offer is really an offer, and exactly when a contract is made.",
    claims: [
      { badge: "facts", claim: "Goods displayed with prices are an invitation to treat: the customer makes the offer, and the shop accepts it.", sources: ["boots"] },
      { badge: "facts", claim: "A binding contract is normally formed when acceptance of an offer is communicated to the person who made it, or to their agent authorised to receive it.", sources: ["ngoiWen"] },
      { badge: "facts", claim: "A contract is formed when you tell the seller you accept the offer.", sources: ["contractsGuide"] },
      { badge: "plain", claim: "An acceptance sent electronically is communicated when it's received.", sources: ["cclaAcceptance", "cclaReceipt"] },
    ],
    idea: `**Offer or invitation?** An offer is a definite proposal that the other side can accept and so create a contract. Many things that look like offers aren't:

• a menu, price tag, catalogue, website listing or advert is usually an [[invitation-to-treat|invitation to treat]]: an invitation to make an offer. The customer offers to buy, and the business accepts (or doesn't);
• a request for quotes is an invitation; the quote that comes back is the offer.

So a café isn't bound to sell at a wrongly printed menu price: the customer's order is the offer, and the café can decline it (consumer law, Part 6, still forbids misleading pricing).

**Acceptance** must match the offer exactly and be **communicated**:

• a reply that changes the terms ("yes, but at $10 less") is a [[counter-offer]]: it rejects the original offer and makes a new one;
• the contract is formed when the acceptance reaches the person who made the offer (or their agent authorised to receive it);
• an offer can be withdrawn at any time **before** it's accepted, unless something was paid to keep it open.

The Court of Appeal applied this in *Ngoi v Wen*: a buyer's acceptance by phone, communicated to the seller's real estate agent, formed a binding contract to buy a house.`,
    example: { cafe: true, title: "The roaster's quote", text: `Kōwhai asks two roasters for quotes for a year's supply. Roaster A quotes $38 a kilo. That quote is an **offer**.

Ben emails back: "We'll take it at $35." That's a **counter-offer**: it rejects A's offer. If A says no, Ben can't then accept the original $38 offer, because it's gone; he can only make a new offer at $38.

If instead Ben had emailed "Accepted at $38", the contract would be made when A's system received the email.` },
    cases: [
      { source: "boots", why: "The classic statement that a self-service shop's displayed goods are an invitation to treat, not offers." },
      { source: "ngoiWen", why: "A New Zealand Court of Appeal decision applying the rule that a contract forms when acceptance is communicated, including to an authorised agent." },
    ],
    lawyer: "If you're unsure whether a contract has been made (for example, emails went back and forth with changing terms), or you want to withdraw from a deal you may have agreed, get advice before acting: it can depend on the exact words and timing.",
    mistakes: [
      "Treating a price list, menu or advert as an offer that binds the business.",
      "Replying \"yes, but…\" and thinking that's an acceptance: it's a counter-offer.",
      "Thinking a contract is made when you decide to accept, rather than when the acceptance is communicated.",
    ],
    drills: ["law-offer"],
  },
  {
    slug: "consideration-deeds", title: "Consideration, intention and deeds", icon: "⚖️",
    blurb: "Why a free promise usually isn't binding, and how a deed makes it so.",
    claims: [
      { badge: "facts", claim: "Both sides must exchange something of value, called consideration.", sources: ["contractsGuide"] },
      { badge: "facts", claim: "A promise given for nothing in return isn't a binding contract and can't be enforced.", sources: ["abjZyt"] },
      { badge: "plain", claim: "A deed must be in writing, executed (an individual's signature witnessed) and delivered.", sources: ["plaDeed"] },
      { badge: "plain", claim: "A company enters an obligation that would need a deed by signatures of two directors (or one, witnessed, if it has only one).", sources: ["coContracting"] },
    ],
    idea: `[[consideration|Consideration]] is what each side gives in exchange: a price, goods, work, or a promise to do one of those. It needn't be a fair price (the law doesn't check the bargain), but there must be **something** given in return. A promise of a gift, or of free work, isn't a contract.

**Intention to be legally bound.** In business dealings it's assumed; it can be excluded by saying so (for example, "subject to contract" or "not legally binding"). In family and social arrangements, the starting assumption is the opposite.

[[deed|Deeds]]. A promise without consideration can still be binding if it's made by deed. Under the Property Law Act 2007, s 9, a deed must be:

• **in writing**;
• **executed**: an individual signs and the signature is witnessed; a company signs through two directors, or one witnessed director if it has only one; and
• **delivered**: given, or intended to take effect.

Deeds are used for guarantees, releases and settlements, and anything where one side gives nothing in return.`,
    example: { cafe: true, title: "Free accounting for two years", text: `A real Disputes Tribunal case shows the rule. When a gym was sold, an accountant offered to do the buyers' accounts **free for two years**, and later confirmed it by email. Months later, he declined to take them on. The buyers claimed nearly $14,000 of fees.

The Tribunal found there **was** an agreement, but not a contract: the buyers gave **nothing in return**, so there was no consideration, and the claim was dismissed.

If Kōwhai's landlord promised to waive a month's rent as a goodwill gesture, the same problem would arise. To make such a promise binding, record it as a **deed**, or give something in exchange (such as agreeing to extend the lease).` },
    cases: [
      { source: "abjZyt", why: "A clear, real example: an accepted offer of free services wasn't enforceable because nothing was given in return." },
    ],
    lawyer: "Use a lawyer for deeds: they have strict execution rules, and a mistake can make the document unenforceable. Get advice too before relying on a promise you're giving nothing for, such as a rent waiver or a release from a debt.",
    mistakes: [
      "Relying on a promise of something for nothing without a deed.",
      "Thinking consideration must be a fair price: any real value will do.",
      "Signing a deed without a witness, or a company signing with only one director when it has two.",
    ],
    drills: ["law-contract"],
  },
  {
    slug: "capacity-formality", title: "Who can contract, and when writing is needed", icon: "🖊️",
    blurb: "Minors, companies acting through people, and the contracts that must be in writing and signed.",
    claims: [
      { badge: "plain", claim: "A minor (under 18) is someone whose contracts can't be enforced against them, though they otherwise have effect; the court can look into whether one was fair and reasonable.", sources: ["cclaMinors", "cclaMinorsFair"] },
      { badge: "plain", claim: "A minor's contract of service (employment) has effect as if they were an adult.", sources: ["cclaMinorsService"] },
      { badge: "plain", claim: "A contract to dispose of land can't be enforced unless it's in writing and signed by the party it's enforced against; a guarantee must be in writing and signed by the guarantor.", sources: ["plaLand", "plaGuarantee"] },
      { badge: "plain", claim: "A company contracts through people acting with its authority, in writing where the law requires writing and otherwise orally or in writing.", sources: ["coContracting"] },
    ],
    idea: `[[capacity|Capacity]]: who can make a binding contract.

• **Minors** (under 18): the Contract and Commercial Law Act 2017 says a minor's contract **can't be enforced against the minor**, but otherwise has effect (s 86). A court can look at whether it was fair and reasonable and, if it was, enforce it (ss 87–88). An **employment contract** with a minor has effect as if they were an adult (s 92): so a 16-year-old barista's employment agreement is binding.
• **Companies**: a company can't sign anything itself. It contracts through **people acting with its authority**, usually its directors and employees (Companies Act, s 180). Who has authority, and what happens when someone exceeds it, is Part 5's subject.

**Formality**: most contracts can be oral. The main exceptions:

• **land**: a contract to sell, lease (other than short-term) or otherwise dispose of land must be in writing (or recorded in writing) and **signed** by the party it's enforced against (Property Law Act, s 24);
• **guarantees**: must be in writing and **signed by the guarantor** (s 27);
• **deeds**: written, executed and delivered (s 9);
• some others set by particular Acts, such as consumer credit contracts' disclosure rules (Part 6).`,
    example: { cafe: true, title: "Signing Kōwhai's contracts", text: `**The lease.** Kōwhai's lease of its premises is a disposition of land, so it must be in writing and signed. Aroha and Ben sign on Kōwhai's behalf.

**The loan.** Harbour Bank lent Kōwhai $50,000, but required a **personal guarantee** from both directors. Because it's a guarantee, it had to be in writing and signed by each of them personally, not just for the company.

**A 17-year-old's order.** A 17-year-old books catering for a party and doesn't pay the deposit. Kōwhai can't simply enforce the contract against them: it would need a court to find it fair and reasonable. Taking payment up front avoids the problem. But Kōwhai's employment agreement with a 17-year-old weekend barista binds both sides.` },
    lawyer: "Get a lawyer for anything involving land (a lease, buying premises) and before anyone in the business signs a guarantee. If your staff sign contracts for the business, get advice on setting clear limits of authority.",
    mistakes: [
      "Agreeing a lease or a sale of land by email exchange without a signed written record.",
      "Thinking a minor can never be held to a contract: their employment agreement binds them.",
      "A director signing a guarantee without realising it's a personal promise, outside the company.",
    ],
    drills: ["law-formality"],
  },
  {
    slug: "electronic-contracts", title: "Electronic contracts and signatures", icon: "📧",
    blurb: "Click-to-accept, emails and e-signatures: when they count as writing and signing.",
    claims: [
      { badge: "facts", claim: "Clicking \"I agree\" or \"I accept\" online makes a contract, just as a written or verbal agreement does.", sources: ["contractsGuide"] },
      { badge: "plain", claim: "An electronic communication is received when it enters the system the addressee has designated for receiving them, or otherwise when it comes to their attention; an acceptance sent electronically is communicated then.", sources: ["cclaReceipt", "cclaAcceptance"] },
      { badge: "plain", claim: "A legal requirement for writing is met electronically if the information is readily accessible for later reference.", sources: ["cclaWriting"] },
      { badge: "plain", claim: "A legal requirement for a signature is met by an electronic signature that adequately identifies the signer and their approval, and is as reliable as is appropriate.", sources: ["cclaSignature"] },
    ],
    idea: `The Contract and Commercial Law Act 2017, Part 4, makes electronic dealings work like paper ones.

**Making the contract.** Clicking "I accept", replying to an email, or filling in an online form can all make a contract. When an acceptance is sent electronically, it's **communicated when it's received** (s 217), and it's received:

• when it **enters the information system** the other side has designated for receiving messages (such as the email address on their quote); or
• otherwise, when it **comes to their attention** (s 214).

**Writing.** Where the law requires writing, electronic information counts if it's **readily accessible for later reference** (s 222): a saved email or PDF will do.

**Signature.** Where the law requires a signature, an [[electronic-signature|electronic signature]] counts if it (s 226):

• **adequately identifies** the signer and shows they **approve** the document; and
• is **as reliable as is appropriate** for the purpose.

A typed name at the foot of an email, a scanned signature or an e-signing platform can all qualify; for important documents, a platform that records who signed and when is more reliable. A **witness's** signature isn't covered by s 226, so documents needing a witness (such as a deed signed by an individual) need more care.`,
    example: { cafe: true, title: "Online catering orders", text: `Kōwhai adds online catering orders to its website. The customer fills in the form and clicks "Place order": that's the customer's **offer**. Kōwhai's confirmation email is the **acceptance**, and the contract is made when it reaches the customer's inbox.

Kōwhai's terms (deposit, cancellation fee) bind the customer only if they were part of the contract: so the website shows them, with a tick-box saying the customer has read them, **before** "Place order".

When Kōwhai later renews its supplier agreement, both sides sign through an e-signing service: that meets the writing and signature requirements.` },
    lawyer: "Get advice when setting up online terms of trade (to make sure they're part of the contract), and before signing anything that needs a witness or must be a deed electronically.",
    mistakes: [
      "Putting terms and conditions where the customer only sees them after ordering: too late to be part of the contract.",
      "Assuming an e-signature can stand in for a witnessed signature.",
      "Arguing an emailed acceptance doesn't count because the other side hadn't read it yet, when it had reached their designated inbox.",
    ],
    drills: ["law-offer", "law-formality"],
  },
];
