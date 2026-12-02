import type { Topic } from "./course";

/** Part 2 · Business structures and companies */
export const TOPICS_2: Topic[] = [
  {
    slug: "sole-trader-partnership-company", title: "Sole trader, partnership or company", icon: "🧱",
    blurb: "The three common structures, who is liable for the debts, and why Kōwhai is a company.",
    claims: [
      { badge: "plain", claim: "A partnership is the relationship between people carrying on a business in common with a view to profit; each partner is liable for all the firm's debts.", sources: ["plaDefinition", "plaLiability"] },
      { badge: "plain", claim: "Sharing profits creates a presumption of partnership, though not by itself proof of one.", sources: ["plaProfits"] },
      { badge: "plain", claim: "A company needs a name, at least one share, one shareholder and one director living in NZ (or an enforcement country).", sources: ["coEssential"] },
      { badge: "facts", claim: "A sole trader is personally responsible for all the business's debts, and may find it harder to raise investment or sell the business.", sources: ["bizStructures"] },
    ],
    idea: `Most NZ businesses are one of three structures (Accounting covers how each is taxed):

• [[accounting:sole-trader|Sole trader]]: one person in business on their own account. No separate legal entity: the business's debts **are** the owner's debts, without limit. Simple and cheap to start.
• [[accounting:partnership|Partnership]]: two or more people "carrying on a business in common with a view to profit" (Partnership Law Act 2019, s 8). There's no form to file: if you act like partners, you can be partners. Each partner is liable for **all** the firm's debts, not just their share ([[joint-liability|jointly]] with the others), and each can bind the firm.
• [[accounting:company|Company]]: a separate legal person, registered with the Companies Office. Its debts are its own; its [[accounting:shareholder|shareholders]] risk only what they put in ([[accounting:limited-liability|limited liability]]). It needs at least one share, one shareholder and one [[accounting:director|director]] living in New Zealand (or an "enforcement country" such as Australia).

The trade-off: a company costs more to set up and run (records, an annual return, directors' duties, Part 3), but protects the owners' homes and savings from the business's debts, **unless they sign personal guarantees**, which banks and landlords usually ask for.

Others exist (limited partnerships, trusts, look-through companies), but these three cover most small businesses.`,
    example: { cafe: true, title: "Why Aroha and Ben chose a company", text: `Aroha and Ben could have run the café as a partnership: two people in business together for profit. But then each would be personally liable for **every** café debt, including the $50,000 Harbour Bank loan and the lease, and Ben, with a house and a day job, would be risking it all on a business Aroha runs day to day.

As **Kōwhai Café Ltd**, the debts are the company's. Aroha holds 60% of the shares and Ben 40%; if the café failed, each would lose what they invested, not their homes. That's the protection, with two catches covered later: the bank had them sign **personal guarantees** (Part 10), and as directors they owe duties that can make them personally liable if they break them (Part 3).` },
    lawyer: "When you choose or change structure, an accountant and a lawyer together can set it up so the tax and the liability both work: moving a running business into a company, bringing in a partner, or setting up a trust are worth paying for advice on. Read any personal guarantee before you sign it.",
    mistakes: [
      "Assuming you aren't partners because nothing was signed. A partnership exists if you carry on business together for profit.",
      "Thinking a company protects the owners from everything: personal guarantees, and breaches of directors' duties, still reach them personally.",
      "Thinking each partner is liable only for their share: each is liable for all the firm's debts.",
    ],
    drills: ["law-structure"],
  },
  {
    slug: "separate-legal-personality", title: "Separate legal personality, and its limits", icon: "🪪",
    blurb: "A company is a person in law, separate from its owners. When does that protection stop?",
    claims: [
      { badge: "plain", claim: "A company is a legal entity in its own right, separate from its shareholders; shareholders aren't liable for its obligations just because they're shareholders.", sources: ["coSeparate", "coShareholderLiability", "coCapacity"] },
      { badge: "facts", claim: "Courts set aside a company's separate personality only in very limited cases, such as using a company to deliberately evade an existing legal obligation.", sources: ["prest"] },
    ],
    idea: `The Companies Act says it in one line: a company is **a legal entity in its own right, separate from its shareholders** (s 15). This is [[separate-legal-personality|separate legal personality]], and it means the company:

• owns its own property (the espresso machine is Kōwhai's, not Aroha's);
• signs its own contracts, and can sue and be sued in its own name;
• owes its own debts. A shareholder isn't liable for them just by being a shareholder (s 97).

Two famous cases show how far this goes. In **Salomon** (1896), a company that one man controlled was still a separate person, so he wasn't liable for its debts. In **Lee v Lee's Air Farming** (1960), a New Zealand case, a man who owned almost all of his company could still be its **employee**, because the company was a different person able to contract with him.

The separation is sometimes called the [[corporate-veil|corporate veil]]. Courts very rarely "pierce" it. In practice, owners end up personally liable through other routes:

• **personal guarantees** they signed;
• **directors' duties** and the Acts that make directors liable (Part 3);
• their **own wrongs** (a director who personally misleads someone);
• the narrow case where someone uses a company to deliberately dodge an obligation they already had (the UK Supreme Court's test in *Prest*, followed as persuasive).`,
    example: { cafe: true, title: "Whose debt is it?", text: `Kōwhai Café Ltd owes a coffee roaster $3,200 and can't pay. The roaster can sue **Kōwhai Café Ltd**, but not Aroha or Ben: the debt is the company's, and they are only shareholders.

Harbour Bank is different. Its $50,000 loan is to the company, but Aroha and Ben **guaranteed** it personally. If Kōwhai defaulted, the bank could recover from them under the guarantee. That isn't the veil being pierced; it's a separate promise they made themselves.` },
    cases: [
      { source: "salomon", why: "The starting point: a properly formed company is separate from its owner, however few shareholders it has." },
      { source: "leeAirFarming", why: "A New Zealand appeal: an owner can also be an employee of their own company. It's why an owner can also be their own company's employee." },
      { source: "prest", why: "When the veil can be pierced: only to stop someone deliberately evading an obligation they already had. Persuasive in NZ, not binding." },
    ],
    lawyer: "Get advice if someone is trying to hold you personally liable for a company's debt, or before you sign a personal guarantee. And if your company is struggling, get advice early: that's when directors' personal liability (Part 3) starts to bite.",
    mistakes: [
      "Treating the company's money and property as the owners' own. It's the company's; taking it without recording a salary, dividend or loan causes problems (Accounting covers the shareholder current account).",
      "Thinking \"piercing the veil\" is a common way owners get sued. It's rare; guarantees and directors' duties are the usual routes.",
      "Signing a contract in your own name rather than the company's: then you, not the company, are bound.",
    ],
    drills: ["law-veil"],
  },
  {
    slug: "constitution-shareholders", title: "The constitution and shareholders' votes", icon: "🗳️",
    blurb: "What a share gives you, ordinary and special resolutions, and the protections for a minority shareholder.",
    claims: [
      { badge: "plain", claim: "A company doesn't need a constitution; without one, the Act's default rules apply.", sources: ["coNoConstitution", "coConstitutionEffect"] },
      { badge: "plain", claim: "By default each share carries one vote, an equal share of dividends and an equal share of any surplus on liquidation.", sources: ["coShareRights"] },
      { badge: "plain", claim: "Ordinary resolutions need a simple majority; special resolutions (changing the constitution, a major transaction, liquidation) need 75% of the votes cast.", sources: ["coOrdinary", "coSpecial", "coInterpretation", "coMajor", "coRemoveDirector"] },
      { badge: "plain", claim: "A shareholder who votes against certain special resolutions can require the company to buy their shares, and an unfairly prejudiced shareholder can apply to the court.", sources: ["coBuyout", "coPrejudiced"] },
    ],
    idea: `A company's rules come from the Companies Act, and from its [[constitution|constitution]] if it has one. A constitution is optional (s 26); where it's silent or there isn't one, the Act's defaults apply. A constitution binds the company and the shareholders, but can't override the Act.

By default each share gives its holder **one vote**, an **equal share of dividends** the board authorises, and an **equal share of what's left** if the company is wound up (s 36).

Shareholders decide by **resolution**:

• [[ordinary-resolution|Ordinary resolution]]: more than half of the votes cast. Used for most things, including appointing and removing directors.
• [[special-resolution|Special resolution]]: **75%** of the votes cast. Needed to adopt or change a constitution, approve a [[major-transaction|major transaction]] (buying or selling over half the value of the company's assets), approve an amalgamation, or put the company into liquidation (s 106).

The Act protects minority shareholders:

• [[minority-buyout|Buy-out rights]]: a shareholder who voted all their shares against some special resolutions (a major transaction, an amalgamation, or a change restricting what the company does) can require the company to **buy their shares** (s 110).
• [[prejudiced-shareholder|Prejudiced shareholders]]: if the company's affairs are run in a way that is oppressive, unfairly discriminatory or unfairly prejudicial to a shareholder, they can ask the court for any order it thinks just: a buy-out, compensation, a change to the constitution, even liquidation (s 174).`,
    example: { cafe: true, title: "Aroha's 60%, Ben's 40%", text: `Kōwhai has no constitution (assumed for this course), so the Act's defaults apply: Aroha's 60,000 shares carry 60% of the votes, Ben's 40,000 carry 40%.

• **Ordinary resolutions**: Aroha wins any vote on her own (60% is more than half). She could vote to remove Ben as a director.
• **Special resolutions**: 75% is needed, so Aroha **can't** pass one alone. Ben's 40% is a **blocking stake**: selling the café's business (a major transaction), adopting a constitution or winding the company up all need his vote.
• If Aroha used her majority to squeeze Ben out unfairly, for example, by paying herself a large salary while blocking dividends, Ben could apply to the court as a **prejudiced shareholder**.` },
    lawyer: "Get advice before adopting or changing a constitution, before a major transaction, or if you think a majority is treating you unfairly: s 174 claims turn on their facts, and the remedies are wide. A shareholder agreement (next topic) is usually the cheaper way to settle these questions in advance.",
    mistakes: [
      "Thinking 51% controls everything. It wins ordinary resolutions, but special resolutions need 75%.",
      "Thinking a company must have a constitution: it's optional, and without one the Act's defaults apply.",
      "Assuming a minority shareholder has no rights. Buy-out rights and the prejudiced-shareholder remedy protect them.",
    ],
    drills: ["law-votes"],
  },
  {
    slug: "shareholder-agreements", title: "Shareholder agreements", icon: "🤝",
    blurb: "What owners should agree before things go wrong: decisions, deadlock, leaving, death and selling.",
    claims: [
      { badge: "facts", claim: "Shareholders should set out how the company will be owned and run in a shareholder agreement, drawn up with an advisor.", sources: ["bizCompany"] },
      { badge: "plain", claim: "A constitution binds every shareholder and can't override the Act; without one, the Act's defaults decide votes, dividends and transfers.", sources: ["coConstitutionEffect", "coShareRights", "coTransfer"] },
    ],
    idea: `The Companies Act and a constitution set the **formal** rules. A [[shareholder-agreement|shareholder agreement]] is a private contract between the shareholders (often with the company) covering what the Act doesn't settle, or settles badly for a two-owner business:

• **Decisions**: which decisions need everyone's agreement (borrowing over a limit, hiring a family member, a second site).
• **Deadlock**: what happens when two 50/50 owners, or a majority and a blocking minority, can't agree: mediation, then a buy-sell mechanism.
• **Leaving**: if an owner wants out, must they offer their shares to the others first ([[pre-emption]]), and at what price (a formula, or a valuer)?
• **Death, illness, divorce**: who gets the shares, and can the others buy them? Often backed by insurance.
• **Work and pay**: who works in the business, for what salary, and what happens if one stops.
• **Drag-along and tag-along**: if most owners sell, can they make the rest sell too (drag), and can a minority insist on joining a sale at the same price (tag)?

Unlike a constitution, an agreement is **private** (it isn't filed with the Companies Office), and it binds only the people who sign it. Many businesses use both: a constitution for the company's rules, an agreement for the owners' deal.`,
    example: { cafe: true, title: "What Aroha and Ben should have agreed", text: `Kōwhai has no shareholder agreement (assumed). Things that could go wrong:

• Ben wants to sell his 40% to a friend. Without a constitution or agreement saying otherwise, shares can be transferred by registering the new holder (s 84), so Aroha could end up in business with a stranger. A **pre-emption** clause would make Ben offer the shares to her first.
• Aroha works 45 hours a week; Ben works weekends and does the books. An agreement would set their salaries and what happens if either stops working.
• If Ben died, his shares would pass under his will. An agreement could let Aroha buy them at a set price, funded by insurance.

The cheapest time to agree these things is at the start, while everyone is getting on.` },
    lawyer: "A shareholder agreement is worth paying a lawyer to draft, ideally when the company is set up or a new shareholder comes in. Templates miss the questions specific to your business, and an agreement that conflicts with the constitution or the Act causes exactly the disputes it was meant to prevent.",
    mistakes: [
      "Relying on a handshake between friends: the disputes these agreements prevent usually start between people who trusted each other.",
      "Assuming an agreement binds a new shareholder who never signed it: it binds only the parties, so new shareholders should sign a deed of accession.",
      "Leaving the share price on exit to be argued about later, instead of fixing a formula or a valuer in advance.",
    ],
    drills: ["law-agreement"],
  },
  {
    slug: "companies-office", title: "Keeping a company in good standing", icon: "🗂️",
    blurb: "The share register, the company's records, the annual return, and what happens if they're missed.",
    claims: [
      { badge: "plain", claim: "A company must keep a share register and its records (constitution, 7 years of minutes and resolutions, an interests register) at its registered office.", sources: ["coRegister", "coRecords", "coInspection"] },
      { badge: "plain", claim: "The board must file an annual return with the Registrar each year, in the month allocated to the company.", sources: ["coAnnualReturn"] },
      { badge: "facts", claim: "If the annual return isn't filed, the Registrar may remove the company from the register.", sources: ["coAnnualGuide"] },
      { badge: "plain", claim: "A removed company's remaining property passes to the Crown; court documents can be served by leaving them at the registered office.", sources: ["coRemoved", "coService"] },
    ],
    idea: `A company has to keep certain records and file an annual return. They're simple, but missing them has real consequences.

**Records** (s 189), kept at the company's **registered office**:

• the constitution, if there is one;
• minutes of shareholders' and directors' meetings and resolutions, for the last **7 years**;
• an **interests register** (directors' conflicts of interest, Part 3);
• the [[share-register|share register]] (s 87): who owns which shares;
• the accounting records (Accounting covers these).

Shareholders can inspect the shareholder minutes and some other records on written notice (s 216).

**The [[accounting:annual-return|annual return]]** (s 214): every year, in the company's **filing month**, the board confirms to the Companies Office that the company's details (address, directors, shareholders) are right. It isn't a tax return, and it has a small fee. If it isn't filed, the Registrar **may remove the company from the register**. A removed company stops existing as a legal person, and its property passes to the Crown, which is why this one small form matters.`,
    example: { cafe: true, title: "Kōwhai's filing month", text: `Kōwhai Café Ltd's annual return is due in its filing month each year. Ben, who does the books, files it online in a few minutes, confirming the registered office, Aroha and Ben as directors, and the 60,000 / 40,000 shareholding. (Accounting's year 2 records the fee.)

He also keeps the share register and the board minutes, including the minute recording the directors' solvency certificate for the $20,000 dividend (Part 3).` },
    lawyer: "Day-to-day filing doesn't need a lawyer; the Companies Office's online guides cover it. Get help if a company has been removed from the register (restoring it is a court or Registrar process), or if the records are missing and you need them for a sale, a loan or a dispute.",
    mistakes: [
      "Confusing the annual return with the tax return: it's a separate Companies Office filing.",
      "Letting the registered office or director details go stale: court documents left there count as served on the company.",
      "Ignoring a missed annual return: the Registrar can remove the company, and with it the protection it gave.",
    ],
    drills: ["law-records"],
  },
];
