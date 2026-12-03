import type { Topic } from "./course";

/** Part 10 · Leases, property and security */
export const TOPICS_10: Topic[] = [
  {
    slug: "commercial-leases", title: "Commercial leases", 
    blurb: "What's in a café's lease: rent and reviews, outgoings, security, assignment and making good.",
    claims: [
      { badge: "plain", claim: "Every lease contains the covenants, conditions and powers implied by the Property Law Act, including the tenant's right to quiet enjoyment, unless the lease changes them.", sources: ["plaImplied"] },
      { badge: "plain", claim: "Where the landlord's consent is needed to assign, sublet or change use, it must not be unreasonably withheld, and must be given or refused in writing within a reasonable time.", sources: ["plaConsent"] },
      { badge: "plain", claim: "A tenant that assigns its lease remains liable for the rent and the tenant's obligations, though not for later variations it didn't agree to.", sources: ["plaAssignor"] },
      { badge: "facts", claim: "Most landlords want security, commonly a bank bond or personal guarantee, and lease terms can be negotiated.", sources: ["premisesGuide"] },
    ],
    idea: `A [[commercial-lease|commercial lease]] gives a business the right to occupy premises for a term, in return for rent. The Property Law Act 2007 supplies some rules, but most of what matters is in the **lease document** itself, usually a long standard form (most NZ commercial leases use the Auckland District Law Society form), which can be negotiated before signing.

**What to look for:**

• **Term and rights of renewal**: for example 6 years, with rights to renew for two more terms of 3 years (written "6 + 3 + 3").
• **Rent**, plus GST, usually monthly in advance.
• [[rent-review|Rent reviews]]: how the rent changes, for example to **market** rent every 3 years, or by CPI; a "ratchet" clause stops it ever going down.
• [[outgoings|Outgoings]]: the tenant's share of the building's rates, insurance, maintenance and management, on top of rent.
• **Security**: a **bond**, a **bank bond**, or **personal guarantees** from the directors.
• **Use**: what the premises may be used for (a café, not a bar).
• **Repairs and maintenance**: who fixes what.
• **Assignment**: selling the business usually means [[assignment-of-lease|assigning the lease]]. The landlord can't unreasonably refuse consent (s 226), but **the original tenant stays liable** for the rest of the term unless the landlord releases it (s 241), and guarantors usually too.
• [[make-good|Make good]]: at the end, the tenant must usually remove its fit-out and return the premises to their original state, which can cost tens of thousands of dollars.

**Implied terms** (s 218, Schedule 3). Every lease includes some terms automatically, such as the tenant's right to [[quiet-enjoyment|quiet enjoyment]] (to use the premises without interference from the landlord), unless the lease changes them.

The lease costs appear in Kōwhai's books: the bond is an asset, the rent an expense, and the [[accounting:prepayment|prepaid rent]] an asset at month end.`,
    example: { cafe: true, title: "Kōwhai's lease on the Esplanade (the negotiated terms are assumed)", text: `Kōwhai leases its shop from **Esplanade Properties** for **6 years**, at **$3,000 a month** plus GST. Before getting the keys it paid a **$6,000 bond** (two months' rent), which Kōwhai will get back at the end, less anything owing.

Things Aroha and Ben negotiated, or should have checked:

• **Rent review** at year 3 to market, with a cap so it can't rise more than 10%.
• **Outgoings**: Kōwhai pays its share of rates and building insurance, budgeted at about $400 a month.
• **Guarantees**: the landlord asked for personal guarantees; they offered the larger bond instead.
• **Make good**: the espresso bar and kitchen fit-out must be removed at the end unless the landlord agrees to keep them; that's a cost to plan for.
• **Assignment**: if they sell the café in year 4, Kōwhai Café Ltd stays liable for the last 2 years' rent if the buyer defaults, unless Esplanade releases it.` },
    lawyer: "Have a lawyer review any lease before you sign, especially the rent review, make-good, assignment and guarantee clauses. It's much easier to change them before signing than after.",
    mistakes: [
      "Signing the landlord's draft without negotiating.",
      "Forgetting that you stay liable after assigning the lease.",
      "Not budgeting for outgoings, rent increases and the make-good cost.",
    ],
    drills: ["law-property"],
  },
  {
    slug: "lease-problems", title: "When a lease goes wrong", 
    blurb: "Unpaid rent, cancellation notices, relief from the court, and damage when the landlord is insured.",
    claims: [
      { badge: "plain", claim: "A landlord can cancel a lease for unpaid rent only after it's been in arrears for at least 10 working days, and after serving a notice giving at least 10 working days to pay, which isn't met.", sources: ["plaCancelRent"] },
      { badge: "plain", claim: "For any other breach, the landlord must serve a notice describing the breach and allow a reasonable time to remedy it before cancelling.", sources: ["plaCancelOther"] },
      { badge: "plain", claim: "A tenant can apply to a court for relief against cancellation of its lease.", sources: ["plaRelief"] },
      { badge: "plain", claim: "If the premises are damaged by fire, flood, earthquake or another peril the landlord is insured (or agreed to insure) against, the landlord can't make the tenant pay for it, even if the tenant was negligent, unless it was intentional or an imprisonable offence.", sources: ["plaInsured"] },
    ],
    idea: `**Unpaid rent** (Property Law Act 2007, s 245). A landlord can't simply change the locks the day the rent is late. To cancel the lease for unpaid rent:

• the rent must have been **in arrears for at least 10 working days**;
• the landlord must **serve a notice** of intention to cancel, stating the breach, the amount to pay, and a period of **at least 10 working days** to pay;
• the tenant must **not have paid** by the end of that period.

Then the landlord can cancel, by court order or by **re-entering peaceably** (s 244).

**Other breaches** (s 246), such as using the premises for something not allowed or not repairing: the notice must describe the breach and how to fix it, and allow a **reasonable time** to remedy it.

[[relief-against-cancellation|Relief against cancellation]] (s 253). A tenant facing cancellation can ask the court for **relief**: to keep the lease, usually on terms such as paying the arrears and costs. Courts often grant it to a tenant that pays up, especially where it has a valuable business and fit-out at stake.

**Damage and insurance** (ss 268–269). If the premises are damaged by **fire, flood, explosion, storm, earthquake** or another peril the landlord is insured (or agreed to insure) against, the landlord **can't make the tenant pay** for it, even if the tenant's carelessness caused it. The exceptions: damage done **intentionally**, or by an **imprisonable offence**, or insurance money lost because of the tenant.

**Emergencies.** Most standard leases include a clause reducing the rent if the tenant can't get into the premises in an emergency (such as an earthquake cordon or a lockdown). It depends entirely on the lease wording, so check it.`,
    example: { cafe: true, title: "A bad winter (assumed)", text: `In a slow winter, Kōwhai falls behind and doesn't pay July's rent, due 1 July.

• On 3 July, Esplanade Properties can't cancel: the rent isn't yet 10 working days in arrears.
• On 20 July it serves a **notice** of intention to cancel: $3,450 (rent plus GST) owing, to be paid within 10 working days, or the lease may be cancelled.
• Kōwhai pays on day 8. The breach is remedied; the lease continues.

If Kōwhai hadn't paid and Esplanade re-entered, Kōwhai could still apply to the court for **relief**, offering to pay everything owing and the landlord's costs.

**The fire.** If a kitchen fire caused by Leo leaving the fryer on damages the building, and Esplanade is insured, Kōwhai can't be made to pay for the building damage (s 269). Kōwhai's own fit-out and stock need Kōwhai's own insurance.` },
    lawyer: "Get advice the moment you receive a notice of intention to cancel, or if a landlord re-enters. The time limits are short, and relief must be sought promptly.",
    mistakes: [
      "Ignoring a notice of intention to cancel.",
      "A landlord changing the locks without following the notice process.",
      "Assuming the landlord's insurance covers the tenant's own fit-out and stock.",
    ],
    drills: ["law-property"],
  },
  {
    slug: "security-interests", title: "Personal property securities", 
    blurb: "How lenders and suppliers take security over a business's equipment and stock, and why registering on the PPSR matters.",
    claims: [
      { badge: "plain", claim: "A security interest is any interest in personal property that in substance secures payment of a debt, whatever its form and whoever holds title, and includes a lease of goods for more than a year.", sources: ["ppsaInterest"] },
      { badge: "plain", claim: "A security interest attaches when value is given, the debtor has rights in the collateral, and there's a signed security agreement describing it, and is perfected when it has attached and a financing statement is registered.", sources: ["ppsaAgreement", "ppsaAttach", "ppsaPerfect"] },
      { badge: "plain", claim: "A perfected security interest beats an unperfected one, and between perfected ones, the first registered generally wins.", sources: ["ppsaPriority"] },
      { badge: "plain", claim: "A customer who buys goods in the ordinary course of the seller's business takes them free of the seller's lender's security interest.", sources: ["ppsaOrdinary"] },
    ],
    idea: `When a business borrows, the lender usually wants **security**: the right to take and sell the business's property if the loan isn't repaid. For land, that's a **mortgage**. For everything else (equipment, vehicles, stock, money owed by customers) it's a [[security-interest|security interest]] under the **Personal Property Securities Act 1999** (PPSA).

**What counts** (s 17). Any arrangement that **in substance** secures a debt, whatever it's called and whoever holds title: a [[finance:general-security-agreement|general security agreement]] (GSA) over everything, a charge over one machine, a hire purchase, a supplier's retention of title, and a lease of goods for more than a year.

**Three steps:**

• **Security agreement**: a written agreement, signed by the debtor, describing the collateral (or covering "all present and after-acquired property") (s 36).
• **Attachment**: the interest attaches when value is given, the debtor has rights in the collateral, and the agreement is enforceable (s 40).
• **Perfection**: by registering a [[financing-statement|financing statement]] on the [[finance:ppsr|Personal Property Securities Register]] (PPSR), online, for a small fee (s 41).

**Priority** (s 66). If the debtor fails, the secured creditors are paid from the collateral in priority order:

• a [[perfection|perfected]] (registered) interest beats an **unperfected** one;
• between registered interests, generally **first registered wins**.

An unregistered security interest is close to worthless if the debtor fails: a liquidator, or a registered creditor, takes priority.

**Customers are protected** (s 53). A café customer who buys a coffee, or a business that buys goods in the ordinary course, takes them **free** of the seller's lender's security interest.

Anyone can **search the PPSR** before lending to, or buying a business or vehicle from, someone, to see what's already secured.`,
    example: { cafe: true, title: "Harbour Bank's security", text: `When Harbour Bank lent Kōwhai **$50,000** in April 2026 for the espresso machine and fit-out, it took:

• a **general security agreement** over all of Kōwhai's present and after-acquired personal property, registered on the PPSR straight away. That's **attached** (the bank paid the money, Kōwhai owns the property, Kōwhai signed the GSA) and **perfected** (registered);
• **personal guarantees** from Aroha and Ben (the next topics).

If Kōwhai later buys a delivery van on finance, the finance company registers its own interest in the van. Because the GSA was registered first, the bank would ordinarily rank ahead of it, unless the van finance is a **purchase money security interest** with super-priority (next topic). That's why lenders search the PPSR first.` },
    lawyer: "Get advice before signing a general security agreement or guarantee, before buying a business or expensive equipment (search the PPSR first), and if you sell goods on credit (see retention of title).",
    mistakes: [
      "Taking security but not registering it on the PPSR.",
      "Buying second-hand equipment or a vehicle without searching the PPSR.",
      "Thinking \"we still own it\" in a contract protects you without registration.",
    ],
    drills: ["law-property"],
  },
  {
    slug: "retention-of-title", title: "Retention of title", 
    blurb: "Suppliers' \"we own it until you pay\" clauses, and the super-priority they get if registered in time.",
    claims: [
      { badge: "facts", claim: "Terms of trade, including retention of title, don't protect a supplier's rights to the goods if the customer defaults unless the interest is registered on the PPSR.", sources: ["ppsrGuide"] },
      { badge: "plain", claim: "A purchase money security interest in inventory beats an earlier general security if it's perfected before the debtor gets possession of the goods.", sources: ["ppsaPmsi"] },
    ],
    idea: `Suppliers who sell on credit often include a [[retention-of-title|retention of title]] clause (sometimes called a "Romalpa" clause, after an English case) in their terms of trade: "the goods remain our property until paid for".

Under the PPSA, that clause is a **security interest** (s 17): in substance, it secures the price. So it's subject to the PPSA's rules:

• **unregistered**, it's **unperfected**: if the customer fails, the bank with a registered GSA and the liquidator take priority, and the supplier usually ends up an **unsecured creditor**, getting cents in the dollar;
• **registered**, it's perfected, and ranks by registration date, which is usually after the customer's bank;
• **registered before the customer gets the goods**, it's a [[pmsi|purchase money security interest]] (PMSI) with **super-priority** (s 74): it beats the earlier bank GSA for those goods and their proceeds.

So a supplier selling on credit should **register a financing statement before the first delivery** to a new customer, and keep its terms of trade signed and up to date.

**For the customer** (like Kōwhai), it works the other way: goods on its shelves may belong, in effect, to its suppliers until paid, which its bank and any buyer of the business need to know.`,
    example: { cafe: true, title: "Southern Roasters' coffee beans", text: `Southern Roasters supplies Kōwhai's beans on 30-day credit, and its terms say it owns the beans until paid.

Suppose Kōwhai fails, owing Southern Roasters for **$4,000** of beans still in the storeroom. Harbour Bank's GSA was registered in April 2026. Who gets the beans?

• If Southern Roasters **never registered**: the bank. Southern Roasters is unsecured.
• If it registered **after** the first delivery: still the bank, which registered first.
• If it registered **before** the first delivery: **Southern Roasters**, with PMSI super-priority.

Customers who already bought a coffee are unaffected: they bought in the ordinary course of business (s 53).` },
    interactive: "priority",
    tryThis: [
      "Choose \"never registered\". What does the supplier become?",
      "Choose \"registered before\". Which section gives it priority over the bank?",
    ],
    lawyer: "If you supply goods on credit, have a lawyer review your terms of trade and set up PPSR registration before you deliver. If you're a customer in financial trouble, get advice before selling or using goods that suppliers may have security over.",
    mistakes: [
      "Relying on a retention of title clause without registering it.",
      "Registering after the first delivery and losing super-priority.",
      "A buyer of a business not searching the PPSR for suppliers' interests in the stock.",
    ],
    drills: ["law-priority", "law-property"],
  },
  {
    slug: "guarantees", title: "Guarantees", 
    blurb: "Personal guarantees for the company's lease and loan: what they mean, the writing rule, and when a guarantor is released.",
    claims: [
      { badge: "plain", claim: "A guarantee must be in writing and signed by the guarantor.", sources: ["plaGuarantee"] },
      { badge: "facts", claim: "The essential terms of the guarantee must be in writing: a signed document that merely describes someone as a guarantor isn't enough.", sources: ["brougham"] },
      { badge: "facts", claim: "Landlords commonly ask for a bank bond or personal guarantee as security.", sources: ["premisesGuide"] },
    ],
    idea: `A [[guarantor]] promises a creditor to pay another person's debt if that person doesn't. For a small company, the bank and the landlord almost always ask the **directors** for [[finance:personal-guarantee|personal guarantees]], so the company's limited liability doesn't protect them for those debts.

**The writing rule** (Property Law Act 2007, s 27). A guarantee must be **in writing** and **signed** by the guarantor (or someone authorised by them). In *Brougham v Regan* (2020), the Supreme Court held that a man who signed a loan document describing him as a "guarantor" wasn't liable: the **essential terms** of a guarantee weren't in writing.

**What a guarantee usually says:**

• **all obligations**: the guarantor is liable for everything the company owes the creditor, now and in the future, not just the original loan;
• **unlimited**, or **capped** at a stated amount (ask for a cap);
• **continuing**, until the guarantor is released in writing;
• the creditor can demand payment from the guarantor **without first suing the company**;
• **anti-discharge** clauses: the guarantor stays liable even if the creditor gives the company more time or changes the deal.

**When is a guarantor released?** The traditional rule is that a guarantor is released if the creditor **materially changes** the underlying deal without the guarantor's consent. But modern guarantees contain clauses that exclude this, and courts give them effect. In practice, a guarantor is released only when the creditor **agrees in writing**, or the debt is fully repaid.

**Leaving the business.** A director who sells their shares or resigns **stays liable** under their guarantees until released. Ask for a release as part of the exit.`,
    example: { cafe: true, title: "Aroha and Ben's guarantees (the overdraft and the lease details are assumed)", text: `Aroha and Ben each personally guaranteed Kōwhai's **$50,000** Harbour Bank loan. The guarantee is "all obligations": it also covers the overdraft Kōwhai later arranges with the bank.

**If Kōwhai fails** owing the bank $30,000, the bank can demand the $30,000 from Aroha or Ben, or both, **without first suing Kōwhai**. Their homes are at risk if they can't pay.

**If Ben sells his shares to Aroha in year 4**, he remains a guarantor unless the bank releases him **in writing**. His lawyer should make that release a condition of the sale.

**The lease.** Esplanade Properties asked for guarantees too; Aroha and Ben offered a larger bond instead, which caps their exposure at the bond.` },
    cases: [
      { source: "brougham", why: "The Supreme Court held the writing requirement means the guarantee's essential terms must be in writing; calling someone a guarantor in a signed loan document isn't enough." },
    ],
    lawyer: "Always get independent legal advice before signing a personal guarantee (many lenders require it), and again when leaving a business you guaranteed.",
    mistakes: [
      "Thinking limited liability protects you from debts you've personally guaranteed.",
      "Signing an unlimited, all-obligations guarantee without asking for a cap.",
      "Leaving a business without getting a written release from your guarantees.",
    ],
    drills: ["law-property"],
  },
];
