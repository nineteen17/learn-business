import type { Topic } from "./course";

/** Part 1 · The NZ legal system */
export const TOPICS_1: Topic[] = [
  {
    slug: "where-law-comes-from", title: "Where law comes from, and how to read a section", icon: "📜",
    blurb: "Acts, regulations and case law; and how to read a section the way a court does.",
    claims: [
      { badge: "plain", claim: "The meaning of an Act is worked out from its text, in the light of its purpose and its context.", sources: ["legislationMeaning"] },
      { badge: "plain", claim: "Kōwhai charges GST because section 8 of the GST Act says a registered person's supplies are taxed at 15%.", sources: ["gstImposed"] },
      { badge: "facts", claim: "Where an Act is unclear, or silent, courts' decisions fill the gap, and similar cases are generally decided the same way.", sources: ["courtsPrecedent"] },
    ],
    idea: `New Zealand law comes from three places:

• [[act-of-parliament|Acts of Parliament]] (statutes): passed by Parliament, such as the Companies Act 1993 or the Employment Relations Act 2000. They're the main source of business law, and they override everything else.
• [[regulation|Regulations]] (secondary legislation): detailed rules made under an Act by the government, such as the minimum wage order set each year under the Minimum Wage Act.
• [[case-law|Case law]]: what judges decide. Courts interpret Acts, and in areas no Act covers (much of contract and negligence law), the rules come from decided cases.

Every Act is published free on **legislation.govt.nz**, the official site. An Act is divided into Parts and numbered **sections**; a section has subsections, (1), (2), and paragraphs, (a), (b). This course cites every rule by its section and links to it, so you can always read the law itself.

How do courts read a section? The Legislation Act 2019 says the meaning comes from the **text, in the light of its purpose and its context** ([[statutory-interpretation|statutory interpretation]]). Headings, examples and the organisation of the Act all count as part of the text.`,
    example: { cafe: true, title: "Reading the section that makes Kōwhai charge GST", text: `Kōwhai adds GST to every flat white. Why? Open section 8 of the Goods and Services Tax Act 1985 (linked in the evidence panel above). It says GST is charged "on the supply… in New Zealand of goods and services… by a registered person in the course or furtherance of a taxable activity", at 15%.

Read it piece by piece: **supply** (selling a coffee), **in New Zealand** (yes), **registered person** (Kōwhai registered for GST), **taxable activity** (running the café). Every condition is met, so GST applies. That's how to read any section: break it into its conditions, and check each against the facts.` },
    lawyer: "You don't need a lawyer to read an Act: they're free and official. Get advice when a section's meaning is genuinely unclear on your facts, when a lot of money turns on it, or when there's a recent court decision on what it means.",
    mistakes: [
      "Relying on a summary, a blog or an overseas website instead of the section itself. Law differs between countries, and summaries go out of date.",
      "Reading an old version of an Act. legislation.govt.nz shows the version in force and when it was last changed; check the \"version as at\" date.",
      "Reading the words without the purpose: a court reads a section in the light of what it's for, not just its literal words.",
    ],
    drills: ["law-which-source"],
  },
  {
    slug: "courts-tribunals", title: "Courts and tribunals: who hears what", icon: "🏛️",
    blurb: "The Disputes Tribunal, the District and High Courts, the Employment Relations Authority, and why injuries go to ACC.",
    claims: [
      { badge: "plain", claim: "The Disputes Tribunal hears contract claims, and claims for damage to property, of up to $60,000.", sources: ["dtJurisdiction", "dtGuide"] },
      { badge: "plain", claim: "The Tribunal can order payment, return of property or work to be done, and can vary or set aside a harsh or unconscionable agreement.", sources: ["dtOrders"] },
      { badge: "plain", claim: "The District Court hears civil claims of up to $350,000; the High Court can hear any civil claim.", sources: ["dcCivil", "hcJurisdiction"] },
      { badge: "plain", claim: "Employment relationship problems go to the Employment Relations Authority, which has exclusive jurisdiction.", sources: ["eraJurisdiction"] },
      { badge: "plain", claim: "You can't sue for damages for a personal injury ACC covers.", sources: ["accBar"] },
    ],
    idea: `Where a dispute is heard depends on **what kind** it is and **how much** is at stake:

• [[disputes-tribunal|Disputes Tribunal]]: contract claims and damage to property up to **$60,000** (raised from $30,000 in January 2026). Informal and cheap: a referee, not a judge, and no lawyers representing either side.
• [[district-court|District Court]]: civil claims up to **$350,000**.
• [[high-court|High Court]]: any civil claim, and the big ones above $350,000. It also hears appeals from the District Court.
• [[employment-relations-authority|Employment Relations Authority]]: employment problems, whatever the amount, such as a [[personal-grievance|personal grievance]] or a dispute about an employment agreement. Appeals go to the Employment Court.
• **Court of Appeal** and **Supreme Court**: appeals. The Supreme Court is New Zealand's final court and hears only appeals it gives permission for (leave), on matters of general or public importance.

One big NZ difference: **personal injury doesn't go to court at all**. ACC covers accidents whoever caused them, and in return no one can sue for damages for an injury ACC covers. (In the US, a burn from a hot coffee can lead to a lawsuit; in New Zealand it leads to an ACC claim.)`,
    example: { cafe: true, title: "Four disputes at Kōwhai", text: `• A catering customer won't pay a **$4,800** invoice: a contract claim under $60,000, so the **Disputes Tribunal**.
• A builder's faulty fit-out work will cost **$85,000** to fix: over the Tribunal's limit, so the **District Court** (or Kōwhai could claim just $60,000, giving up the rest, to use the Tribunal).
• A former barista says she was unfairly dismissed: the **Employment Relations Authority**, whatever she claims.
• A customer burns their hand on a coffee: **ACC** covers the injury, and they can't sue Kōwhai for damages for it. Their ruined phone is property damage, which they could still claim.` },
    interactive: "forum",
    tryThis: [
      "Choose \"A contract\" and move the amount from $10,000 to $400,000. Where does it change forum, and why?",
      "Choose \"A personal injury\". What changes, whatever the amount?",
    ],
    lawyer: "The Disputes Tribunal is designed for you to run your own case: lawyers can't represent parties there. In the District or High Court, the rules and costs are higher, and the loser usually pays part of the winner's legal costs, so get advice before filing or defending a claim there. For an employment problem, advice early (before dismissing anyone) costs far less than a grievance.",
    mistakes: [
      "Using an old Disputes Tribunal limit: it's $60,000 now, not $30,000.",
      "Thinking an injured customer can sue the café, as in the US. ACC covers the injury; suing for damages for it is barred.",
      "Taking an employment dispute to the Disputes Tribunal or the District Court: it belongs to the Employment Relations Authority.",
    ],
    drills: ["law-forum"],
  },
  {
    slug: "precedent", title: "Precedent: how courts decide", icon: "🧭",
    blurb: "Why a higher court's decision binds lower ones, what's only persuasive, and how to read a judgment.",
    claims: [
      { badge: "plain", claim: "The Supreme Court is New Zealand's final court; it hears appeals only with leave, when that's in the interests of justice.", sources: ["scContinued", "scLeave"] },
      { badge: "facts", claim: "A higher court's decision binds the courts below it, and the Supreme Court's binds all of them; similar cases are generally decided the same way.", sources: ["courtsPrecedent"] },
    ],
    idea: `Courts decide like cases alike. That's the **rule of [[precedent|precedent]]**: a decision of a **higher court binds the courts below it**, and decisions of the Supreme Court bind every other court. It makes the law predictable: a business can tell how a dispute is likely to go before anyone goes to court.

The hierarchy, from the top: **Supreme Court → Court of Appeal → High Court → District Court** (with tribunals below). So:

• A **High Court** judge must follow the Court of Appeal and the Supreme Court.
• A decision of another High Court judge, or of a court overseas (the UK, Australia), is only [[persuasive-authority|persuasive]]: worth weighing, not binding.
• What binds is the **reason** for a decision (the legal principle it turned on), not every remark the judge made along the way.

Courts can **distinguish** a precedent, deciding the facts are different enough that it doesn't apply. And Parliament can change the law by passing an Act, which overrides any case.

Reading a judgment: find the **facts**, the **question** the court had to answer, the **answer**, and the **reasons**. The headnote or summary at the top is a guide, but it isn't the law; the reasons are.`,
    example: { title: "Why an English case can matter in Wellington", text: `In Part 2 you'll meet **Prest v Petrodel** (2013), a UK Supreme Court decision on when courts can ignore a company's separate personality. New Zealand courts aren't bound by it: it's a foreign court. But NZ company law shares its roots with English law, so a NZ judge facing the same question may find its reasoning **persuasive** and follow it, unless a NZ court above them has said something different.` },
    lawyer: "If your dispute turns on what a case decided, get advice: whether a precedent applies, or can be distinguished on your facts, is exactly what lawyers argue about. A recent appeal decision can also change the answer overnight.",
    mistakes: [
      "Treating every court decision as binding. Only higher courts' decisions bind; a decision of an equal or foreign court is persuasive.",
      "Quoting a judge's passing remark as the rule. What binds is the reasoning the decision turned on.",
      "Forgetting that an Act overrides a case: if Parliament has changed the rule since, the old case no longer states the law.",
    ],
    drills: ["law-precedent"],
  },
  {
    slug: "te-tiriti", title: "Te Tiriti o Waitangi and business law", icon: "🌿",
    blurb: "What the Waitangi Tribunal does, and where Te Tiriti appears in the law a business meets.",
    claims: [
      { badge: "plain", claim: "The Waitangi Tribunal inquires into Māori claims that the Crown has acted inconsistently with the principles of the Treaty, and makes recommendations.", sources: ["treatyFunctions", "treatyClaims", "waitangiTribunal"] },
      { badge: "plain", claim: "A trade mark won't be registered if it's likely to offend a significant section of the community, including Māori; a Māori advisory committee advises on marks derived from Māori signs.", sources: ["tmAbsolute", "tmAdvisory"] },
      { badge: "facts", claim: "Which Treaty principles apply is decided claim by claim; there's no single fixed list.", sources: ["waitangiPrinciples"] },
    ],
    idea: `Te Tiriti o Waitangi (1840) is an agreement between Māori and the Crown. Its obligations fall on **the Crown** (the government), so claims about it are claims against the Crown, not against private businesses.

• The [[waitangi-tribunal|Waitangi Tribunal]], set up by the Treaty of Waitangi Act 1975, hears Māori claims that legislation, a policy or an act of the Crown is inconsistent with **the principles of the Treaty**. It reports and **recommends**; it's a commission of inquiry rather than a court, and many of its recommendations have been carried out by governments.
• The **Supreme Court** is described in its Act as hearing important appeals "including matters relating to the Treaty of Waitangi".

For a business, Te Tiriti mostly appears **where an Act brings it in**. The clearest example for a small business is **trade marks**: the Commissioner of Trade Marks must refuse a mark likely to offend a significant section of the community, including Māori, and a Māori advisory committee advises on marks that use or appear to come from Māori text or imagery.

The Treaty's place in law is debated in politics, and Acts that refer to it can change. This topic sticks to what the current Acts say.`,
    example: { cafe: true, title: "Registering \"Kōwhai Café\"", text: `Kōwhai is the te reo Māori name of a native tree. If Aroha and Ben apply to register "Kōwhai Café" with its logo as a trade mark (Part 11), the application could be referred to the **Māori advisory committee**, because the name is a Māori word. A plain descriptive use of a tree's name is unlikely to offend, but the decision is the Commissioner's, on the committee's advice. A word or image with deeper cultural significance (a taonga, an ancestor's name) is where a refusal becomes more likely.` },
    lawyer: "If your brand uses Māori words or imagery, or your business needs a resource consent or deals with land or water where Treaty settlements apply, take advice early, and consider talking to the relevant iwi or hapū. An IP lawyer or trade mark attorney can say how a mark is likely to be treated.",
    mistakes: [
      "Thinking a business can be taken to the Waitangi Tribunal. Claims are about the Crown's actions, not a private business's.",
      "Assuming a Māori word is free to register as a trade mark: it can be referred to the Māori advisory committee and refused if likely to offend.",
    ],
    drills: ["law-treaty"],
  },
  {
    slug: "limitation", title: "How long you have: limitation periods", icon: "⏱️",
    blurb: "Six years for most money claims, 90 days for a personal grievance, and what happens if you learn of it late.",
    claims: [
      { badge: "plain", claim: "A money claim (such as a contract debt or a negligence claim for money) can be defended as too late if it's filed 6 years or more after the act or omission.", sources: ["limMoney"] },
      { badge: "plain", claim: "If you learn of the claim late, you have 3 years from the late knowledge date, but never 15 years or more after the act.", sources: ["limMoney", "limLate"] },
      { badge: "plain", claim: "A personal grievance must be raised with the employer within 90 days (12 months for sexual harassment).", sources: ["eraGrievance"] },
    ],
    idea: `Claims don't last for ever. A [[limitation-period|limitation period]] is the time you have to bring a claim; after it, the other side has a complete defence, however good your case.

Under the Limitation Act 2010:

• **Money claims** (an unpaid invoice, a breach of contract, a negligence claim for money): **6 years** from the act or omission the claim is based on. Note: from the act (the breach), not from when you noticed it.
• **Late knowledge**: if you only found out later (say, a hidden defect), you get **3 years from the [[late-knowledge-date|late knowledge date]]**, the day you knew (or reasonably should have known) what happened, who did it and that you'd lost out.
• **The longstop**: never **15 years** or more after the act, however late you learned of it.

Employment has a much shorter clock. An employee must raise a [[personal-grievance|personal grievance]] with the employer within **90 days** of the action (or of learning of it), or **12 months** for sexual harassment. After that, it needs the employer's consent or the Authority's leave, given only in exceptional circumstances.

The limitation period is a **defence**: the defendant has to raise it. But you shouldn't count on them forgetting.`,
    example: { cafe: true, title: "An invoice, a fit-out and a dismissal", text: `• A catering customer didn't pay a $4,800 invoice due on **20 June 2027**. Kōwhai can file until **19 June 2033**, the day before the 6th anniversary.
• The fit-out was done badly in **March 2026**, but the leak only showed in **August 2033**, over 7 years later. The 6 years ran out in March 2032, but Kōwhai learned of it late: it has 3 years from August 2033 (to August 2036), inside the 15-year longstop (March 2041).
• Kōwhai dismisses a barista on **1 May 2027**. She has until **29 July 2027** (90 days, counting 1 May as day 1) to raise a personal grievance.` },
    interactive: "deadline",
    tryThis: [
      "Choose a money claim and set a late knowledge date 10 years after the act. Which rule decides the last day?",
      "Choose a personal grievance. How many days after the dismissal is the last day?",
    ],
    lawyer: "If a deadline is close, act first and argue later: get advice straight away, because a missed limitation date usually can't be fixed. Some claims have different periods (for example, claims about land, or under Acts with their own deadlines), so check the period for your exact claim.",
    mistakes: [
      "Counting 6 years from when you noticed the problem, rather than from the act or omission. Late knowledge only helps if you truly couldn't have known.",
      "Waiting months to raise a personal grievance: the 90 days starts on the day of the action.",
      "Thinking a claim disappears automatically: it's a defence the other side raises. But don't rely on them missing it.",
    ],
    drills: ["law-deadline"],
  },
];
