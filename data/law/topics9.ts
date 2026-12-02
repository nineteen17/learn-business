import type { Topic } from "./course";

/** Part 9 · Torts: civil wrongs */
export const TOPICS_9: Topic[] = [
  {
    slug: "negligence", title: "Negligence", icon: "⚠️",
    blurb: "Duty, breach, causation and damage, and what ACC leaves for the courts.",
    claims: [
      { badge: "facts", claim: "You must take reasonable care to avoid acts you can reasonably foresee would injure those closely and directly affected by them, even without a contract.", sources: ["donoghue"] },
      { badge: "facts", claim: "Whether a duty of care exists depends on foreseeability and proximity, including the parties' relationship, control, and whether the claimant was vulnerable or could protect itself.", sources: ["grange"] },
      { badge: "plain", claim: "No one can sue for damages for a personal injury that ACC covers, but property damage can be claimed.", sources: ["accBar"] },
    ],
    idea: `A [[tort]] is a civil wrong: a wrong done to someone, outside any contract, for which the law gives a remedy, usually money (damages). The most important tort is [[negligence]]: carelessness that causes harm.

To succeed in negligence, the claimant must prove four things:

• **a [[duty-of-care|duty of care]]**: the defendant owed them a duty to take care. The classic test comes from *Donoghue v Stevenson*: you must take reasonable care not to harm your "neighbour", those so closely and directly affected that you ought to have them in mind. NZ courts ask whether the harm was **reasonably foreseeable**, whether the parties were **close enough** (proximity: their relationship, control, and whether the claimant was **vulnerable** or could protect itself), and whether there are reasons of policy against a duty;
• **breach**: the defendant fell below the standard of a **reasonable person** in their position (a café is judged against a reasonably careful café);
• **causation**: the breach caused the harm, and the kind of harm was foreseeable, not too remote;
• **damage**: actual loss, such as damaged property or money lost.

**The NZ twist: ACC.** In most countries, the biggest negligence claims are for personal injury. In New Zealand, ACC covers personal injury and **bars suing** for it (Part 8). So negligence claims here are mostly about **property damage** and **money lost** (pure economic loss), such as leaky buildings and careless advice.

The claimant's own carelessness (**contributory negligence**) can reduce the damages.`,
    example: { cafe: true, title: "A wobbly shelf", text: `Kōwhai has a display shelf by the door. Leo noticed last week that a bracket was loose, but no one fixed it. On Saturday it falls, smashing a customer's laptop and grazing her arm.

• **Her arm**: a personal injury covered by ACC. She can't sue Kōwhai for it.
• **Her laptop**: Kōwhai owed her a duty (a customer in its café, foreseeably harmed by a falling shelf); it breached it (a reasonable café fixes a bracket it knows is loose); the breach caused the damage. She can claim the laptop's value, for example in the Disputes Tribunal.

If the bracket had failed without warning, after regular checks, there might be no breach: negligence isn't liability for every accident.` },
    cases: [
      { source: "donoghue", why: "The foundation of modern negligence: a manufacturer owed a duty to the consumer of its drink, even without a contract. It's a UK case, followed throughout the common law world, including NZ." },
      { source: "grange", why: "How the Supreme Court decides whether a duty exists: control, proximity, and whether the claimant could protect itself." },
    ],
    interactive: "negligence",
    tryThis: [
      "Choose a personal injury. Why can't the customer sue?",
      "Choose damage to property and untick breach. What happens to the claim?",
    ],
    lawyer: "Get advice if someone claims your business damaged their property or caused them a financial loss, before admitting fault, and tell your insurer straight away: most liability policies require it.",
    mistakes: [
      "Thinking ACC stops every claim: it covers personal injury, not property or money.",
      "Thinking negligence means liability for any accident: there must be a breach of reasonable care.",
      "Admitting liability before talking to the insurer.",
    ],
    drills: ["law-tort"],
  },
  {
    slug: "negligent-advice", title: "Negligent advice", icon: "🗣️",
    blurb: "When an adviser (or a business giving advice) is liable for careless words that cause financial loss.",
    claims: [
      { badge: "facts", claim: "A duty of care for advice or information arises where the adviser assumes responsibility to use reasonable care, and the person relies on it; without that, there's no duty for a careless statement.", sources: ["grange"] },
      { badge: "plain", claim: "A claim for money lost is subject to the 6-year limitation period, with a late knowledge period for loss that couldn't reasonably have been discovered.", sources: ["limMoney", "limLate"] },
    ],
    idea: `Careless **words** can cause loss as surely as careless acts. [[negligent-misstatement|Negligent misstatement]] is negligence applied to advice and information.

Because words can travel far and be relied on by anyone, the courts limit the duty. A duty of care for advice usually needs:

• the adviser **assumed responsibility** for the advice: they knew, or should have known, that this person would rely on it for this purpose;
• the person **reasonably relied** on it;
• the reliance **caused** their loss.

So an accountant preparing a valuation for a client owes the client a duty. A casual remark at a barbecue usually doesn't create one. A disclaimer ("no responsibility is accepted") can show that no responsibility was assumed.

**Who this affects:**

• **professional advisers**: accountants, lawyers, valuers, engineers and financial advisers, who also have contracts with their clients and professional rules;
• **businesses that give advice as part of what they sell**: a coffee machine supplier advising on which machine suits a café's volume;
• **the business itself**, when it relies on advice: Kōwhai can claim against an adviser whose careless advice cost it money.

Where there's also a contract (most professional advice), the client can usually sue in contract too; and misleading statements in trade can breach the Fair Trading Act (Part 6), which doesn't need carelessness.

A claim must be brought within the limitation period: generally **6 years** from the act or omission (Part 1).`,
    example: { cafe: true, title: "A valuation for the second site (assumed)", text: `In year 3, Kōwhai considers buying a second café. It pays a business valuer for a report, which values the café at $180,000 based on its sales. The valuer didn't check the sales figures against the GST returns, which would have shown sales were overstated by 30%. Kōwhai buys for $175,000. It's worth about $110,000.

The valuer was paid to advise Kōwhai for exactly this purpose: it **assumed responsibility**, Kōwhai **relied** on the report, and a reasonable valuer would have checked the figures. Kōwhai can claim its loss, in negligence and in contract.

The **seller's** broker, who gave Kōwhai a glossy summary marked "for information only, no liability accepted", likely owed no duty in negligence. The Fair Trading Act could still apply if the summary misled.` },
    cases: [
      { source: "grange", why: "The Supreme Court held the Building Industry Authority hadn't assumed responsibility to the council for the care taken in its report, so there was no duty for the alleged misstatement." },
    ],
    lawyer: "Get advice if you've lost money relying on professional advice, quickly, because time limits run. When giving advice yourself, make clear what it covers and who can rely on it.",
    mistakes: [
      "Relying on a seller's figures without your own adviser checking them.",
      "Giving casual advice to customers on things they'll rely on for big decisions.",
      "Waiting too long to claim.",
    ],
    drills: ["law-tort"],
  },
  {
    slug: "occupiers", title: "Occupiers' liability", icon: "🚪",
    blurb: "The duty a business owes visitors to its premises, and how warnings work.",
    claims: [
      { badge: "plain", claim: "An occupier owes all visitors the common duty of care: to take reasonable care that they will be reasonably safe using the premises for the purposes they're there for.", sources: ["olaRules", "olaDuty"] },
      { badge: "plain", claim: "A warning doesn't by itself discharge the duty, unless in all the circumstances it was enough to keep the visitor reasonably safe.", sources: ["olaDuty"] },
    ],
    idea: `The [[occupier]] of premises, whoever controls them (usually the tenant, for a café), owes duties to the people who come in. The **Occupiers' Liability Act 1962** sets them out.

**The common duty of care** (s 4). An occupier owes every **visitor** (customers, suppliers, contractors, anyone invited or permitted in) the same duty:

• to take such care as is **reasonable in all the circumstances**;
• to see that the visitor will be **reasonably safe**;
• in using the premises for the purposes they're **invited or permitted** to be there.

It's judged by what's reasonable: the occupier must deal with dangers it knows about or should find, but isn't an insurer against every accident.

**Warnings** (s 4(5)). A sign doesn't automatically let the occupier off: it works only if it was **enough to keep the visitor reasonably safe**. "Wet floor" next to a spill helps; a small sign at the back saying "enter at own risk" doesn't.

**Contractors' work** (s 4(6)). If a danger comes from work done by an independent contractor (an electrician's faulty wiring), the occupier isn't automatically liable, if it chose a competent contractor and reasonably checked the work.

**ACC.** Because of ACC, a visitor injured on the premises can't sue for the injury itself (Part 8). Occupiers' liability matters for **property damage** (a customer's coat, phone or car) and alongside the health and safety duty, which WorkSafe enforces.`,
    example: { cafe: true, title: "A spill by the counter", text: `At 8:15 am a customer spills a latte by the counter. Mia puts out a "wet floor" sign and mops it up within two minutes. Another customer, in a hurry, walks around the sign, slips, and his phone smashes on the tiles.

Kōwhai took **reasonable care**: it responded quickly and the sign was clear. It likely isn't liable for the phone.

If the spill had been left for 30 minutes during the morning rush, unmarked, Kōwhai would very likely be liable for the phone. The customer's own injury, either way, is ACC's.` },
    lawyer: "Get advice if a visitor claims for property damaged at your premises, or if you're unsure who is the \"occupier\" in a shared building (landlord, tenant or body corporate).",
    mistakes: [
      "Relying on an \"enter at your own risk\" sign instead of fixing a danger.",
      "Thinking the landlord, not the café, is the occupier of the leased shop.",
      "Forgetting that suppliers and contractors are visitors too.",
    ],
    drills: ["law-tort"],
  },
  {
    slug: "nuisance", title: "Nuisance and neighbours", icon: "🔊",
    blurb: "Noise, smells and overlooking: private and public nuisance, the noise duty, and Parliament's 2026 climate bar.",
    claims: [
      { badge: "facts", claim: "A private nuisance is a use of land that wrongfully interferes with the ordinary use and enjoyment of neighbouring land. The interference must be substantial, judged by the standards of an ordinary person.", sources: ["fearn"] },
      { badge: "plain", claim: "Every occupier of land, including premises, must adopt the best practicable option to keep noise from the land to a reasonable level.", sources: ["rmaNoise"] },
      { badge: "review", claim: "The Planning Act 2026, which is replacing the Resource Management Act, has its own duty to avoid unreasonable noise, which starts on a date the government sets.", sources: ["planningNoise"] },
      { badge: "plain", claim: "Parliament has barred tort liability for the effects of emissions-related climate change, after the Supreme Court let such claims go to trial.", sources: ["climateBar", "fonterra"] },
    ],
    idea: `[[nuisance|Private nuisance]] protects people's use and enjoyment of their land. It's an unreasonable interference with a neighbour's land, such as noise, smells, smoke, vibration, or (in a 2023 UK case) a viewing platform letting crowds look into flats.

The interference must be **substantial**, judged by an **ordinary person**, not someone unusually sensitive. Normal use of land is fine: a café that opens at 7 am and has the usual sounds of a café isn't a nuisance. The remedy is usually an **injunction** (an order to stop or reduce it) and damages.

**Public nuisance** is different: conduct that interferes with rights the **public** shares, such as blocking a footpath or polluting a river. An individual can sue only if they suffer **special damage**, more than the public generally.

**Noise and the planning laws.** Separately, the **Resource Management Act 1991** (s 16) requires every occupier of land to use the **best practicable option** to keep noise to a **reasonable level**. Councils enforce it, and their noise control officers can issue an excessive noise direction. The RMA is being replaced, in stages, by the **Planning Act 2026**, which has the same duty (s 31); it starts on a date the government sets. Until then, the RMA's duty applies. District plans also set noise limits and hours for businesses.

**Parliament can change the common law.** In *Smith v Fonterra* (2024), the Supreme Court let claims in public nuisance and negligence against large greenhouse gas emitters go to trial. Parliament responded with the **Climate Change Response (Tort Liability) Amendment Act 2026**: from 25 August 2026, no one has tort liability for emissions-related climate change effects.`,
    example: { cafe: true, title: "The extractor fan", text: `Kōwhai's new kitchen extractor fan vents into a courtyard, below a neighbour's bedroom window. It runs from 6 am, and the neighbour complains that it wakes them and that the kitchen smells come straight in.

• **Nuisance**: a fan droning under a bedroom window from 6 am is likely a **substantial** interference to an ordinary person; a café's normal daytime smells probably aren't.
• **The noise duty**: the **best practicable option** is probably a quieter fan, acoustic baffles, or venting elsewhere, at a reasonable cost.
• **The fix**: Aroha meets the neighbour, moves the vent, and starts the fan at 7 am. Talking first is cheaper than an injunction, or a council noise direction.` },
    cases: [
      { source: "fearn", why: "The UK Supreme Court restated private nuisance: substantial interference with the ordinary use of neighbouring land. NZ courts treat it as persuasive." },
      { source: "fonterra", why: "The Supreme Court refused to strike out claims against big emitters. Parliament then barred such claims: a clear example of an Act overriding where the common law was heading." },
    ],
    lawyer: "Get advice if a neighbour threatens an injunction or the council issues a noise direction, or before installing equipment (fans, refrigeration, speakers) that could affect neighbours.",
    mistakes: [
      "Ignoring a neighbour's complaint until it becomes a court case.",
      "Assuming a resource consent or council approval means you can't be a nuisance.",
      "Quoting the Planning Act's noise duty as in force: until the government sets its date, the RMA's applies.",
    ],
    drills: ["law-tort"],
  },
  {
    slug: "defamation", title: "Defamation and online reviews", icon: "💬",
    blurb: "When a statement harms reputation, the defences of truth and honest opinion, and what a business can do about a bad review.",
    claims: [
      { badge: "plain", claim: "A company's defamation claim fails unless it proves the publication has caused, or is likely to cause, it financial loss.", sources: ["defCompany"] },
      { badge: "plain", claim: "Truth is a defence if the statements were true, or not materially different from the truth; honest opinion is a defence if the opinion was the author's genuine opinion.", sources: ["defTruth", "defOpinion"] },
      { badge: "facts", claim: "Responsible communication on a matter of public interest is a defence, judged on all the circumstances of the publication.", sources: ["bain"] },
      { badge: "plain", claim: "A defamation claim must be brought within 2 years.", sources: ["limDefamation"] },
      { badge: "plain", claim: "A distributor or processor that didn't know, and had no reason to suspect, the material was defamatory has a defence of innocent dissemination.", sources: ["defDissemination"] },
    ],
    idea: `[[defamation|Defamation]] protects reputation. A statement is defamatory if it tends to lower someone in the estimation of ordinary, reasonable people. It must be **published** to someone other than the person defamed, which includes posting a review online. The Defamation Act 1992 sets out much of the law.

**A company can sue**, but only if the statement has caused or is likely to cause it **financial loss** (s 6). Kōwhai Café Ltd can sue; so can Aroha personally, if she's identifiable.

**The main defences:**

• **Truth** (s 8): what was said was true, or **not materially different** from the truth. Small errors don't matter if the sting is true.
• [[honest-opinion|Honest opinion]] (ss 9–10): it was clearly an **opinion**, based on facts that are true (or privileged), and it was the author's **genuine** opinion. "The coffee was bitter and overpriced" is opinion.
• **Responsible communication on a matter of public interest**: created by the Court of Appeal in *Durie v Gardiner* (2018), and applied by the Supreme Court in *Christian v Bain* (2024).
• **Innocent dissemination** (s 21): a distributor that didn't know it was carrying defamatory material.

**Online reviews.** Most bad reviews are honest opinion: "worst service I've had", "too slow", "overpriced". The line is crossed by **false statements of fact**: "they serve reheated food from the supermarket", "the kitchen has rats", "I got food poisoning there" when it isn't true. Those can be defamatory, and damaging.

**Time limit**: **2 years** (Limitation Act 2010, s 15), not 6.

For a business, suing over a review is usually a last resort: it's expensive, and it can draw more attention to the review. The better options are a calm, factual public reply, asking the platform to remove a review that breaches its policies, and a lawyer's letter for serious false claims.`,
    example: { cafe: true, title: "Two reviews of Kōwhai", text: `**Review 1**: "Flat white was lukewarm and $6.50 is a rip-off. Won't be back." This is **honest opinion** about Kōwhai's coffee and price, based on true facts (that's the price). Not actionable. Aroha replies politely and offers a remake next time.

**Review 2**: "Kōwhai got shut down by the council last year for rats in the kitchen. Avoid!" This is a **statement of fact**, and it's false: Kōwhai has never been closed and has an excellent food control plan verification. Its bookings drop. Kōwhai can show **financial loss** (s 6), and the reviewer can't prove **truth**. Kōwhai's options: report it to the platform, reply with the facts, and if it isn't removed, a lawyer's letter seeking a retraction; court is a last resort, and must start within 2 years.` },
    cases: [
      { source: "bain", why: "The Supreme Court declined to hear a further appeal where a man quoted in news articles made out the responsible-communication defence, confirming how the defence works." },
    ],
    lawyer: "Get advice before threatening to sue a reviewer, and before publishing anything critical of a competitor or a named person. Defamation claims are expensive and slow, and the 2-year time limit is short.",
    mistakes: [
      "Threatening to sue over a review that's honest opinion.",
      "Replying to a review angrily, or making claims about the reviewer.",
      "Leaving it too late: the time limit is 2 years, not 6.",
    ],
    drills: ["law-review"],
  },
  {
    slug: "vicarious-liability", title: "Vicarious liability", icon: "🧑‍🍳",
    blurb: "When a business is liable for wrongs its staff commit at work.",
    claims: [
      { badge: "facts", claim: "An employer is vicariously liable for a wrong its employee commits if it's sufficiently connected to the employee's job, the \"field of activities\" the employer gave them, even if the employer did nothing wrong.", sources: ["mohamud"] },
    ],
    idea: `[[vicarious-liability|Vicarious liability]] makes one person liable for a wrong committed by another, **without any fault** of their own. Most importantly, an **employer** is liable for torts its **employees** commit in the course of their employment.

The test (the UK Supreme Court's, in *Mohamud v WM Morrison Supermarkets*, which NZ courts treat as persuasive):

• **what was the employee's job?** The "field of activities" the employer gave them, viewed broadly;
• **was there a sufficient connection** between that job and the wrong, so that it's just to make the employer liable?

So an employer is liable for a waiter who carelessly spills hot soup on a customer's coat; probably for a doorman who assaults a patron; and not for an employee who, on a day off, damages a stranger's car.

**Why it exists:** the employer created the risk, profits from the work, can control it, and can insure against it (so check that the business's **public liability insurance** covers it).

**Contractors.** The rule usually applies to employees, not to independent contractors, which is another reason the employee/contractor line matters (Part 7). A business can still be liable for a contractor's work in its own right, for example as an occupier.

The employee is also personally liable, but in practice the claimant sues the employer.`,
    example: { cafe: true, title: "Leo and the delivery", text: `**At work.** Leo, clearing tables, knocks a full tray of drinks onto a customer's designer handbag. Kōwhai is **vicariously liable** for the handbag: clearing tables is exactly Leo's job, and the carelessness is closely connected to it.

**An argument.** A customer complains about his order and Leo, upset, follows him outside and shoves him, breaking his glasses. As in *Mohamud*, the confrontation grew out of Leo dealing with a customer at work, so Kōwhai may well be liable for the glasses. (The injury itself is ACC's.)

**Off duty.** On Sunday, Leo backs his own car into a parked car at the beach. Nothing to do with his job: Kōwhai isn't liable.` },
    cases: [
      { source: "mohamud", why: "A petrol-station attendant assaulted a customer who had asked him a question at the kiosk. The employer was liable: the attack was an unbroken sequence that started with the attendant doing his job of dealing with customers." },
    ],
    lawyer: "Get advice if a claim is made over something a staff member did, and check that your public liability insurance covers staff and any contractors.",
    mistakes: [
      "Thinking the business isn't liable because it told staff not to do it.",
      "Having no public liability insurance.",
      "Assuming the same rule applies to independent contractors.",
    ],
    drills: ["law-tort"],
  },
];
