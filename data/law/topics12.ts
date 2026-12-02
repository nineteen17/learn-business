import type { Topic } from "./course";

/** Part 12 · Insolvency, debt recovery and disputes */
export const TOPICS_12: Topic[] = [
  {
    slug: "getting-paid", title: "Getting paid", icon: "🧾",
    blurb: "Terms of trade, chasing an overdue invoice, the Disputes Tribunal, and the statutory demand.",
    claims: [
      { badge: "plain", claim: "The Disputes Tribunal hears contract claims of up to $60,000, informally and without lawyers; the District Court hears claims up to $350,000.", sources: ["dtJurisdiction", "dtGuide", "dcCivil"] },
      { badge: "plain", claim: "A creditor owed at least $1,000 by a company can serve a statutory demand requiring payment within 15 working days.", sources: ["coStatDemand", "liqAmount"] },
      { badge: "plain", claim: "A company that doesn't comply with a statutory demand is presumed unable to pay its debts, which is a ground for the court to put it into liquidation.", sources: ["coInability"] },
      { badge: "plain", claim: "A claim for money owed can be defended as too late once 6 years have passed.", sources: ["limMoney"] },
    ],
    idea: `Most unpaid invoices are paid after a reminder. The law matters for the ones that aren't, and good habits make it much easier to use.

**Before you supply**

• **Terms of trade** the customer agrees to in writing: when payment is due, interest on late payments, recovery costs, and (for goods) [[retention-of-title|retention of title]], registered on the PPSR (Part 10).
• A **credit check** and, for a company customer, a **personal guarantee** from its directors for large accounts.

**When it's overdue**

1. **Remind** them, then phone. Keep notes.
2. **A letter of demand**: the amount, a deadline (say 7 days), and what you'll do if it isn't paid.
3. **The Disputes Tribunal** for claims up to $60,000: a low fee, no lawyers, a referee decides. Good for small, disputed debts.
4. **The District Court** (up to $350,000) or the High Court for larger or more complex claims. If the debtor doesn't defend, you can get judgment by default.
5. **Enforcing a judgment or order**: if they still don't pay, the court can order deductions from wages, the sale of property, or a charge over land.

**The [[statutory-demand|statutory demand]]** (Companies Act 1993, s 289). Only against a **company**, for a debt that's **due, undisputed and at least $1,000**. It requires payment (or an arrangement) within **15 working days**. If the company doesn't comply, it's **presumed insolvent** (s 287), and the creditor can apply to the High Court to put it into liquidation.

It's powerful, but don't use it for a **genuinely disputed** debt: the company can apply to the court to set it aside, and the creditor may have to pay its costs.

**Time limits.** A money claim can be defended as too late after 6 years (Limitation Act 2010, s 11).`,
    example: { cafe: true, title: "Pop-Up Events' $920 invoice", text: `On 9 October 2026, Kōwhai invoiced **Pop-Up Events Ltd** $920 (including GST) for a two-day coffee cart and food boxes, due on the 20th of the next month.

• **December:** reminders and a phone call. Pop-Up's director says "next week".
• **January:** a letter of demand, giving 7 days.
• **A statutory demand?** Not available: the debt is **$920**, under the $1,000 minimum.
• **The Disputes Tribunal** is the right place for $920: a small fee, and Aroha can present Kōwhai's claim herself with the invoice and emails.

Before Kōwhai files, Pop-Up Events goes into liquidation (next topic). In Kōwhai's accounts the $920 is written off as a [[accounting:bad-debt|bad debt]], and Kōwhai claims back the GST in it.` },
    lawyer: "Use a lawyer or a debt collector for larger debts, or when a debtor disputes the amount; get advice before serving a statutory demand.",
    mistakes: [
      "No written terms of trade, so the due date and interest are unclear.",
      "Using a statutory demand to pressure a customer over a disputed debt.",
      "Waiting so long that the customer fails or the time limit runs.",
    ],
    drills: ["law-rank"],
  },
  {
    slug: "customer-fails", title: "When a customer or supplier fails", icon: "🏚️",
    blurb: "Liquidation and receivership, and where an unsecured creditor like Kōwhai ranks.",
    claims: [
      { badge: "plain", claim: "A company can be put into liquidation by a special resolution of its shareholders, or by the court on the application of a creditor, among others.", sources: ["coLiquidation"] },
      { badge: "plain", claim: "Once liquidation starts, the liquidator controls the company's assets, the directors lose their powers, and creditors can't sue the company or enforce against its property without permission.", sources: ["coLiqEffect"] },
      { badge: "plain", claim: "The liquidator pays the preferential claims in a fixed order: its own costs, then employees' wages and holiday pay, then taxes such as GST and PAYE; these come ahead of a general security over stock and debtors.", sources: ["coPreferential", "coSchedule7"] },
      { badge: "plain", claim: "Unsecured creditors share what's left, if anything, in proportion to what they're owed.", sources: ["coSchedule7"] },
    ],
    idea: `[[liquidation|Liquidation]] ends a company. A **liquidator** (an insolvency practitioner) takes control of its assets, sells them, pays the creditors in the order the law sets, and then the company is removed from the register.

It starts (s 241) by:

• a **special resolution** of the shareholders (a solvent wind-up, or giving up);
• the **board**, if the constitution allows; or
• the **court**, usually on a **creditor's** application after an unpaid statutory demand.

From then (s 248), the directors lose their powers, and creditors can't sue the company or seize its property; instead they file a **claim** with the liquidator.

**Receivership** is different: a **secured** creditor (usually the bank) appoints a **receiver** under its security to sell the secured assets and repay that one creditor. The company may continue, or go into liquidation afterwards.

**The order of payment.** Try it in the tool:

1. **Secured creditors** from the assets their security covers, such as the bank from equipment. A supplier with a registered [[retention-of-title|retention of title]] takes back its own goods (Part 10).
2. [[preferential-claims|Preferential claims]] (Schedule 7): the liquidator's costs; then **employees** (wages for the last 4 months, holiday pay, redundancy, KiwiSaver deductions); then some consumer prepayments; then **Inland Revenue** (GST, PAYE). These come **ahead of the bank** for stock and debtors (accounts receivable and inventory).
3. The bank, from stock and debtors.
4. [[unsecured-creditor|Unsecured creditors]]: trade suppliers, customers owed refunds, and the bank's shortfall, sharing what's left **in proportion** to their debts. Often a few cents in the dollar, or nothing.
5. **Shareholders** get anything left over, which is rare in an insolvent liquidation.

**For Kōwhai as a creditor:** file a claim, keep an eye on the liquidator's reports (they're public on the Companies Register), write off the debt in the accounts, and claim back the GST.`,
    example: { cafe: true, title: "Pop-Up Events goes into liquidation", text: `In February 2027, Pop-Up Events Ltd is put into liquidation by the court on a creditor's application. Kōwhai is owed **$920**, unsecured.

Kōwhai files a **creditor's claim** with the liquidator. The liquidator's first report says the company's bank holds a general security, and that the equipment and stock won't cover the bank, the liquidator's costs, the staff's unpaid wages and the GST owed to Inland Revenue.

So unsecured creditors, including Kōwhai, will get **nothing**. At 31 March 2027, Kōwhai writes off the $920 as a [[accounting:bad-debt|bad debt]] and claims back the GST in it.

In the tool, raise what the liquidator gets from the stock and debtors until Kōwhai gets something.` },
    interactive: "rank",
    tryThis: [
      "With the starting figures, who's paid in full and who gets nothing?",
      "Raise the stock and debtors. Who gets the next dollar: the bank or the employees?",
      "How much must the liquidator raise in total before Kōwhai gets anything?",
    ],
    lawyer: "Get advice if a large customer fails owing you money, or if you supplied goods on retention of title, before the liquidator sells them.",
    mistakes: [
      "Not filing a claim with the liquidator.",
      "Taking back goods without a registered retention of title.",
      "Continuing to supply on credit after warning signs, such as late payments and broken promises.",
    ],
    drills: ["law-rank"],
  },
  {
    slug: "voidable-transactions", title: "Voidable transactions", icon: "↩️",
    blurb: "Why a liquidator can claw back a payment a customer made to you before it failed.",
    claims: [
      { badge: "plain", claim: "A liquidator can set aside a payment made while the company couldn't pay its due debts, that let a creditor get more than it would in the liquidation, if made in the 6 months before liquidation (2 years for a related party).", sources: ["coVoidable"] },
      { badge: "plain", claim: "The creditor keeps the payment if it proves it acted in good faith, had no reasonable grounds to suspect insolvency, and gave value or changed its position.", sources: ["coVoidableDefence"] },
      { badge: "facts", claim: "A supplier who provided goods or services when the debt arose has given value, so a payment for past supplies can be kept if the creditor was in good faith and had no reason to suspect insolvency.", sources: ["alliedConcrete"] },
    ],
    idea: `When a company is insolvent, the law wants all its unsecured creditors treated **equally**. A creditor who gets paid in full just before liquidation has been **preferred** over the others. So a liquidator can claw it back.

[[voidable-transaction|An insolvent transaction]] (s 292) is one that:

• is made when the company is **unable to pay its due debts**; and
• lets the creditor get **more** than it would get in the liquidation.

If it's in the **restricted period**, the **6 months** before liquidation (2 years for a **related party**, such as a director's family company), the liquidator can set it aside. In those 6 months, the company is **presumed** to have been insolvent. (Before 16 May 2020, the period was 2 years for everyone.)

**Running accounts** (s 292(4B)). With a supplier on a running account, the liquidator looks at the **net** effect: if the balance owed went down overall in the period, that reduction can be clawed back.

**The defence** (s 296(3)). The creditor keeps the money if it proves all three:

1. it acted in **good faith**;
2. a reasonable person in its position would **not have suspected**, and it didn't suspect, that the company was or would become insolvent; and
3. it **gave value**, or changed its position believing the payment was valid.

In *Allied Concrete v Meltzer* the Supreme Court held that supplying the goods or services when the debt arose counts as **giving value**. So the fight is usually about the second point: **were there warning signs?** Months of late payment, bounced payments, or a payment plan can be enough to make a reasonable supplier suspicious.`,
    example: { cafe: true, title: "Southern Roasters and a failing café (assumed)", text: `Kōwhai's coffee supplier, **Southern Roasters**, also supplies another café, which owes it $6,000 and is months behind. In August, after many reminders, the café pays the $6,000 in full. In December it's put into liquidation, owing its other creditors $150,000.

The payment was in the **6 months** before liquidation, the café was insolvent, and Southern Roasters got 100 cents in the dollar when other creditors will get perhaps 5. The liquidator demands the $6,000 back.

**Southern Roasters' defence:** it gave value (the beans it supplied, *Allied Concrete*). But it had chased the café for months, so a reasonable supplier **would have suspected** insolvency. The defence probably fails, and Southern Roasters must repay the $6,000 and claim as an unsecured creditor.

If the café had always paid on time and the payment was routine, Southern Roasters would probably keep it.` },
    cases: [
      { source: "alliedConcrete", why: "The Supreme Court held that a supplier who provided goods or services on credit has \"given value\" for a later payment, which makes the good-faith defence available to ordinary trade creditors." },
    ],
    lawyer: "Get advice as soon as a liquidator asks for a payment back: there are strict time limits to object, and the defence depends on evidence of what you knew.",
    mistakes: [
      "Thinking a payment received is safe once it's in the bank.",
      "Pressing a struggling customer for full payment without keeping records of what you knew.",
      "Ignoring a liquidator's notice.",
    ],
    drills: ["law-rank"],
  },
  {
    slug: "cant-pay", title: "When Kōwhai can't pay", icon: "🆘",
    blurb: "Compromises, voluntary administration and liquidation, and when directors become personally liable.",
    claims: [
      { badge: "plain", claim: "A board that believes the company is or will be unable to pay its debts can propose a compromise to its creditors, and once the required majority approves it, it binds them all.", sources: ["coCompromise", "coCompromiseBinding"] },
      { badge: "plain", claim: "Voluntary administration aims to save the company or its business, or give creditors a better return than an immediate liquidation.", sources: ["coAdministration"] },
      { badge: "plain", claim: "Directors must not trade recklessly or take on obligations the company can't perform, and the court can order them to pay compensation in a liquidation.", sources: ["coReckless", "coObligations", "coCourtOrders"] },
      { badge: "facts", claim: "Continuing to trade while insolvent, hoping things will improve, can be reckless trading, with directors ordered to contribute to the company's losses.", sources: ["mainzeal"] },
    ],
    idea: `**The warning signs:** can't pay GST or PAYE on time; suppliers on stop-credit; the overdraft at its limit; paying old bills with new customers' money. When they appear, the directors must act, because **their duties shift** towards the creditors' interests (Part 3).

**The options, roughly from least to most drastic**

1. **Fix it informally**: cut costs, raise prices, sell assets, new money from the shareholders, a payment plan with Inland Revenue, or agreements with key creditors.
2. **A [[creditor-compromise|creditor compromise]]** (Part 14, ss 228–230). The board proposes that creditors accept less, or later. If the required majority (in number and value) votes for it, it **binds all of them** in that class.
3. [[voluntary-administration|Voluntary administration]] (Part 15A). The board appoints an **administrator**, which gives an immediate freeze on creditors. The administrator investigates and the creditors vote on a deed of arrangement to save the business, or liquidation.
4. **Receivership**: the bank appoints a receiver under its general security.
5. **Liquidation** (s 241): the shareholders resolve to appoint a liquidator.

**The directors' exposure** (Part 3). Directors don't usually owe the company's debts, but they can become personally liable if they:

• **trade recklessly**, in a way likely to create a substantial risk of serious loss to creditors (s 135), as in *Mainzeal*;
• agree to an obligation without believing on reasonable grounds the company can perform it (s 136);
• **personally guaranteed** the debts (Part 10).

The liquidator can ask the court to order them to **contribute** (s 301). Acting early, and taking advice, is the best protection.`,
    example: { cafe: true, title: "A bad year for Kōwhai (assumed)", text: `Imagine roadworks close the Esplanade for 6 months, and takings halve. By month 4, Kōwhai owes $25,000 in GST and PAYE, two suppliers are on stop-credit, and the Harbour Bank loan is behind.

**What Aroha and Ben should do**

• Get advice from an accountant and an insolvency practitioner **now**, and record each decision and why.
• Stop taking new credit they can't see how to repay (s 136).
• Ask Inland Revenue for an **instalment arrangement**, and talk to the landlord about rent relief while the road's closed.
• If that won't do it, propose a **compromise**: unsecured suppliers get 60 cents in the dollar over 12 months, rather than an estimated 5 cents in a liquidation.

**What they shouldn't do:** keep trading for months on unpaid GST, hoping the road reopens. That's the pattern the court found reckless in *Mainzeal*. And remember the **personal guarantees** they signed for the $50,000 Harbour Bank loan: if Kōwhai fails, the bank can come to them.` },
    cases: [
      { source: "mainzeal", why: "The leading case on reckless trading: the directors let an insolvent company keep trading on the hope of support from its parent, and were ordered to contribute to the losses." },
    ],
    lawyer: "See an accountant and an insolvency practitioner at the first warning signs, not when the bank calls; early advice gives more options and protects directors.",
    mistakes: [
      "Hoping things improve and carrying on trading while insolvent.",
      "Using unpaid GST and PAYE as the company's working capital.",
      "Paying creditors who are friends or family first.",
    ],
    drills: ["law-rank"],
  },
  {
    slug: "personal-insolvency", title: "Personal insolvency", icon: "🧍",
    blurb: "Bankruptcy and its alternatives: the no asset procedure and debt repayment orders.",
    claims: [
      { badge: "plain", claim: "A creditor owed $1,000 or more can apply to have a person made bankrupt, if they've committed an act of bankruptcy, such as ignoring a bankruptcy notice, in the last 3 months.", sources: ["insCreditor"] },
      { badge: "plain", claim: "A bankrupt is usually discharged automatically 3 years after filing a statement of their affairs.", sources: ["insDischarge"] },
      { badge: "plain", claim: "A person with no realisable assets, debts between $1,000 and $50,000 and no means of repaying them can enter the no asset procedure, once.", sources: ["insNap", "personalDebtGuide"] },
      { badge: "plain", claim: "A debt repayment order lets a person repay their debts in instalments, in full or as far as practicable.", sources: ["insDro", "personalDebtGuide"] },
    ],
    idea: `A sole trader or partner is **personally** liable for the business's debts (Part 2). A company's directors are liable through **personal guarantees** (Part 10). So a business failure can lead to **personal** insolvency, under the Insolvency Act 2006, run by the **Official Assignee** (the Insolvency and Trustee Service).

**The three formal options**

• **A [[debt-repayment-order|debt repayment order]]** (s 340): for unsecured debts under $50,000 when you can repay something. A supervised repayment plan, usually about 3 years.
• **The [[no-asset-procedure|no asset procedure]]** (s 363): for debts of $1,000 to $50,000, with no assets and no means to repay, and only once in a lifetime. It usually lasts 12 months, and then the debts are wiped.
• [[bankruptcy|Bankruptcy]]: for larger debts, or when the others don't fit. Usually 3 years (s 290).

**Bankruptcy** can be chosen (you apply yourself), or forced by a creditor owed **$1,000 or more** after an **act of bankruptcy**, such as not complying with a bankruptcy notice (s 13). While bankrupt:

• the Official Assignee takes most of your **property** (you keep some essential tools of trade, household items and a vehicle up to set values) to pay creditors;
• you **can't** be a company director, or be in business, without permission (s 149), and there are limits on travelling overseas and on borrowing;
• your name is on the public **insolvency register**.

At **discharge** (usually after 3 years) most debts are wiped, but not all: debts from fraud and some court-ordered payments, such as maintenance, stay (s 304).`,
    example: { cafe: true, title: "If Kōwhai failed (assumed)", text: `Suppose Kōwhai is liquidated owing Harbour Bank $40,000 on the loan Aroha and Ben **personally guaranteed**. The bank demands it from them.

• **Ben** has a salaried job and savings: he can pay his share, or negotiate a payment plan with the bank.
• **Aroha** has put everything into the café. If she can't pay and the bank serves a **bankruptcy notice**, she could be made bankrupt. With debts over $50,000, the no asset procedure and a debt repayment order aren't available.

As a bankrupt, Aroha couldn't be a director of a new café company without the court's permission until discharged, usually 3 years later.

This is why the **guarantee** is the most important document a small company's directors sign.` },
    lawyer: "Get advice (free from the Insolvency and Trustee Service, or from a budgeting service) before choosing an option, and before signing any personal guarantee.",
    mistakes: [
      "Thinking a company's failure can't touch the directors personally, when they've signed guarantees.",
      "Ignoring a bankruptcy notice.",
      "Not looking at the no asset procedure or a debt repayment order before bankruptcy.",
    ],
    drills: ["law-rank"],
  },
  {
    slug: "resolving-disputes", title: "Resolving disputes", icon: "🕊️",
    blurb: "Negotiation, mediation, the Disputes Tribunal and the courts: which to choose, and what each costs in time and money.",
    claims: [
      { badge: "plain", claim: "The Disputes Tribunal hears contract and property-damage claims up to $60,000; hearings are informal, and lawyers can't represent the parties.", sources: ["dtJurisdiction", "dtGuide"] },
      { badge: "plain", claim: "The District Court hears civil claims up to $350,000; the High Court can hear any claim, whatever the amount.", sources: ["dcCivil", "hcJurisdiction"] },
      { badge: "plain", claim: "A money claim can be defended as too late 6 years after the act or omission it's based on.", sources: ["limMoney"] },
    ],
    idea: `Most business disputes end in an agreement, not a judgment. The question is how to get there at the least cost.

**The ladder, from cheapest to most expensive**

1. **Negotiation.** Talk directly, then put your position in writing. A letter marked **"without prejudice"** (an offer to settle that can't later be shown to the court) lets both sides compromise safely.
2. **Mediation.** A neutral **mediator** helps the parties reach their own agreement; they don't decide. It's confidential, quick and much cheaper than court. Employment disputes have a free government mediation service (Part 7), and many contracts and leases require mediation first.
3. **Arbitration.** A private **arbitrator**, chosen by the parties, decides, and the decision is binding. Common in construction contracts and some leases. Private, but it can cost as much as court.
4. **The Disputes Tribunal** (up to $60,000). Informal, no lawyers, a referee tries to get agreement and otherwise decides. Low fee, a hearing within months.
5. **The courts.** The **District Court** (up to $350,000) and the **High Court** (any amount). Lawyers, formal procedures, and usually **a year or more** to a hearing. The loser usually pays part of the winner's legal costs, but not all.

**Choosing.** Compare the amount at stake with the cost and time. A $5,000 dispute isn't worth $30,000 of lawyers' fees. Think about the relationship too: will you trade with them again?

**Time limits** still run while you negotiate (6 years for most money claims; 90 days to raise an employment grievance, Part 7), so don't let talks run past them.`,
    example: { cafe: true, title: "Three disputes, three routes (assumed)", text: `• **A $3,200 espresso machine repair** that failed again within a week. Kōwhai complains to Bean Machine Supplies, then files in the **Disputes Tribunal**. The referee helps them agree a free second repair.
• **A $45,000 claim** against Totara Shopfitters over a leaking fit-out. The contract requires **mediation** first. After a day's mediation they settle at $28,000, saving the cost of court.
• **A dispute with the landlord** over the rent review. The lease says a rent review dispute goes to an **arbitrator** (or an expert valuer), who sets the market rent.

None of these went to court. That's typical.` },
    lawyer: "Get advice before rejecting a settlement offer, before any claim over the Disputes Tribunal's $60,000 limit, and on any contract's dispute clause.",
    mistakes: [
      "Going to court over an amount smaller than the legal fees.",
      "Letting a time limit pass while negotiating.",
      "Ignoring a contract's requirement to mediate or arbitrate first.",
    ],
    drills: ["law-rank"],
  },
];
