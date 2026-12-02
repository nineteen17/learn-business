import type { Topic } from "./course";
import { DIVIDEND, solvencyAfter } from "./directors";

const $ = (n: number) => `$${n.toLocaleString("en-NZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const after = solvencyAfter(DIVIDEND.cash);
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-NZ", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });

/** Part 3 · Directors' duties */
export const TOPICS_3: Topic[] = [
  {
    slug: "who-is-a-director", title: "Who is a director, and what they owe", icon: "🧑‍⚖️",
    blurb: "Directors run the company and owe it duties set in the Companies Act, including people who act as directors without the title.",
    claims: [
      { badge: "plain", claim: "\"Director\" includes anyone occupying the position, whatever it's called, and, for the duties, a person whose instructions the directors are accustomed to follow.", sources: ["coDirector"] },
      { badge: "plain", claim: "A director must not act, or agree to the company acting, in breach of the Act or the constitution.", sources: ["coComply"] },
      { badge: "facts", claim: "Directors' duties can't be delegated, though record-keeping and filing tasks can be.", sources: ["coDirectorGuide"] },
      { badge: "plain", claim: "A court can disqualify a person from being a director.", sources: ["coDisqualify"] },
    ],
    idea: `The shareholders own a company; the [[accounting:director|directors]] run it. The board makes the decisions, and each director personally owes duties to the company under the Companies Act (ss 131–138, 145).

Who counts as a director? Anyone **occupying the position**, whatever it's called, and, for the duties, a [[shadow-director|shadow director]]: someone whose instructions the directors are accustomed to follow, even if they're not on the register. You can't escape the duties by running a company from behind someone else.

The main duties, each its own topic in this Part:

• **Good faith**: act in good faith in what you believe are the company's best interests (s 131), for proper purposes (s 133), and within the Act and the constitution (s 134).
• **Creditors' duties**: no [[reckless-trading|reckless trading]] (s 135), and no taking on obligations the company can't meet (s 136).
• **Care**: the care, diligence and skill of a reasonable director (s 137), relying on advice only where that's reasonable (s 138).
• **Conflicts and information**: disclose interests (s 140); don't use company information for yourself (s 145).

Directors can hand tasks to others (a bookkeeper files the annual return), but **not the duties**: those stay with each director. A court can **disqualify** someone from being a director for serious breaches.`,
    example: { cafe: true, title: "Aroha and Ben as directors", text: `Aroha and Ben are both directors of Kōwhai Café Ltd as well as its shareholders. The two roles are different: as **shareholders** they vote and receive dividends; as **directors** they make the decisions and owe the duties.

Ben does the books, but that doesn't make the duties his alone. If Kōwhai got into trouble, Aroha couldn't say "Ben handled the money": each director must keep themselves informed enough to meet their own duties. And if Aroha's father, who isn't a director, began telling them what to do and they habitually followed, he could count as a director for the purpose of the duties.` },
    lawyer: "Before you agree to become a director (of your own company, a friend's, or a charity), get advice on what you're taking on, and check the company's finances. Get advice straight away if you're worried the company can't pay its debts: that's when directors' duties bite hardest.",
    mistakes: [
      "Thinking a title-less adviser who effectively runs things owes no duties: a shadow director does.",
      "Thinking a director who leaves the finances to someone else is protected. Duties can't be delegated.",
      "Confusing the shareholder's role (owning, voting) with the director's (running the company, owing duties).",
    ],
    drills: ["law-duty"],
  },
  {
    slug: "good-faith-conflicts", title: "Good faith, proper purpose and conflicts of interest", icon: "🤝",
    blurb: "Acting in the company's best interests, and what to do when a deal benefits you personally.",
    claims: [
      { badge: "plain", claim: "A director must act in good faith and in what they believe to be the company's best interests, and use powers only for a proper purpose.", sources: ["coGoodFaith", "coProperPurpose"] },
      { badge: "plain", claim: "A director interested in a company transaction must enter it in the interests register and disclose it to the board; the company can avoid it unless it received fair value.", sources: ["coInterested", "coDisclose", "coAvoid"] },
      { badge: "plain", claim: "A director must not use or disclose company information for their own purposes.", sources: ["coInformation"] },
      { badge: "facts", claim: "When a company is insolvent or nearly so, acting in its best interests means considering the interests of all its creditors.", sources: ["debutHomes"] },
    ],
    idea: `The core duty (s 131): a director must act **in good faith and in what the director believes to be the best interests of the company**. It's partly subjective (what you honestly believe), but a belief no reasonable director could hold won't pass. Two related duties: use powers for a **proper purpose** (s 133), for example, don't issue shares just to dilute a shareholder you've fallen out with; and follow the Act and the constitution (s 134).

**Whose interests?** The company's: usually that means the shareholders as a whole. But when a company is **insolvent or close to it**, its creditors' money is what's at risk, and the Supreme Court in *Debut Homes* held that a director who fails to consider the interests of all the creditors then breaches s 131.

[[interested-transaction|Conflicts of interest]]: a director is "interested" in a deal if they're a party to it, will benefit from it, or have an interest in the other party (s 139). They must:

• enter the interest in the [[interests-register|interests register]], and
• disclose it to the board (s 140).

The company can **avoid** (undo) the deal within 3 months of its disclosure to shareholders, unless it received **fair value** (s 141).

**Company information** (s 145): a director mustn't use or pass on information they have as a director, which they wouldn't otherwise have, for anything but the company's purposes.`,
    example: { cafe: true, title: "Buying cakes from Aroha's sister", text: `Aroha's sister starts a bakery, and Aroha proposes Kōwhai buy all its cakes from her. Is Aroha interested? Not as a party, but if she has a share in the bakery, or will benefit from it, she is (s 139).

So she should **enter it in the interests register** and **tell Ben**, ideally before the board decides. If the price is fair (what Kōwhai would pay any good baker), the deal stands. If it's a sweetheart deal at an inflated price, the company could avoid it, and Aroha would have breached her duties.

And if, as a director, Aroha learned that the café next door was about to close, she couldn't use that to buy its lease for herself rather than for Kōwhai (s 145).` },
    cases: [
      { source: "debutHomes", why: "Settled that, when a company is insolvent or near it, a director must consider the interests of all its creditors, and that a conflict of interest makes the breach worse." },
    ],
    lawyer: "Get advice before the company enters any significant deal you, your family or your trust benefit from, and before using any opportunity you came across as a director. If you're worried the company is near insolvency, get insolvency advice: what counts as \"the company's best interests\" changes.",
    mistakes: [
      "Deciding a deal is fine because you believe it's fair, without recording and disclosing the interest.",
      "Thinking \"best interests of the company\" always means the shareholders: near insolvency, the creditors' interests come in.",
      "Using a power for the wrong reason, such as issuing shares to shift control rather than to raise needed money.",
    ],
    drills: ["law-interested"],
  },
  {
    slug: "reckless-trading", title: "Reckless trading and new obligations", icon: "🚨",
    blurb: "The duties that protect creditors, and the two Supreme Court cases that made them bite.",
    claims: [
      { badge: "plain", claim: "A director must not agree to or allow trading likely to create a substantial risk of serious loss to creditors, nor agree to obligations the company can't reasonably be expected to meet.", sources: ["coReckless", "coObligations"] },
      { badge: "facts", claim: "Once it's clear continued trading will leave creditors short and the company can't be saved, carrying on breaches s 135 unless creditors are dealt with properly, even if some would end up better off.", sources: ["debutHomes"] },
      { badge: "facts", claim: "Relying on promises of support that aren't legally binding doesn't justify trading on while insolvent; directors of Mainzeal were ordered to contribute $39.8 million.", sources: ["mainzeal"] },
      { badge: "plain", claim: "In a liquidation, the court can order a director in breach to contribute to the company's assets.", sources: ["coCourtOrders"] },
    ],
    idea: `Limited liability puts the risk of a company's failure on its **creditors**. Two duties stop directors gambling with creditors' money:

• [[reckless-trading|Reckless trading]] (s 135): a director must not agree to, cause or allow the company's business to be carried on in a way **likely to create a substantial risk of serious loss to creditors**.
• **New obligations (s 136)**: a director must not agree to the company taking on an obligation unless they believe, **on reasonable grounds**, that it will be able to perform it when it's due.

For a long time these were thought to be hard to prove. Two Supreme Court decisions changed that:

• **Debut Homes (2020)**: a developer's sole director wound the company down knowing it would leave over $300,000 of GST unpaid. Once it's clear continued trading will leave creditors short and the company can't be saved, **carrying on breaches s 135** unless creditors are dealt with through a formal process (such as a compromise or liquidation) or an informal one they agree to. It doesn't help that some creditors end up better off.
• **Mainzeal (2023)**: a construction company, insolvent for years, kept trading on its parent group's promises of support, which **weren't legally binding**. The directors breached ss 135 and 136, and were ordered to contribute **$39.8 million**.

Liability is enforced through **s 301**: in a liquidation, the liquidator (or a creditor) applies to the court, which can order a director to pay compensation into the company's assets for creditors.

What should a director of a struggling company do? Get the true figures, take advice early, stop taking on debts that won't be paid, and use the Act's formal routes (Part 12) rather than trading on in hope.`,
    example: { cafe: true, title: "A bad winter at Kōwhai (assumed)", text: `Suppose the second site opens and loses money all winter. By August, Kōwhai is behind on rent and its suppliers, and is paying wages out of the GST it owes Inland Revenue.

Aroha and Ben believe summer will turn it around. Under s 135 the question is objective: is the way they're trading **likely to create a substantial risk of serious loss** to creditors? Using GST and PAYE to stay open, with no realistic plan, points strongly to yes. Ordering $15,000 of new equipment on credit, without reasonable grounds to think it can be paid for, would breach s 136.

What they should do: get an accountant's honest view of the figures and insolvency advice; talk to their biggest creditors; and, if the company can't be saved, use a formal process rather than letting the losses grow.` },
    cases: [
      { source: "debutHomes", why: "Trading on to finish projects, knowing creditors (here Inland Revenue) would be left short, breached s 135 even though the overall deficit might shrink." },
      { source: "mainzeal", why: "The largest award against NZ directors: relying on non-binding promises of support doesn't justify trading while insolvent." },
    ],
    lawyer: "If the company is struggling to pay its debts as they fall due, get insolvency advice (a lawyer, or an insolvency practitioner) now, before taking on new debt. It costs far less than defending a s 135 claim, and the formal options (Part 12) are only available while there's something left to save.",
    mistakes: [
      "Trading on in the hope things improve, using tax owed to Inland Revenue to stay open.",
      "Relying on a parent company's or investor's verbal assurances of support.",
      "Thinking a director is safe because the company, not the director, signed the debts: s 301 lets a court order the director to contribute.",
    ],
    drills: ["law-reckless"],
  },
  {
    slug: "care-diligence", title: "Care, diligence and skill; relying on others", icon: "🔍",
    blurb: "The standard of a reasonable director, and when you can rely on your accountant.",
    claims: [
      { badge: "plain", claim: "A director must exercise the care, diligence and skill a reasonable director would in the same circumstances, considering the company, the decision and their role.", sources: ["coCare"] },
      { badge: "plain", claim: "A director may rely on employees, professional advisers and other directors they reasonably believe competent, if they act in good faith and make proper inquiry where needed.", sources: ["coReliance"] },
      { badge: "facts", claim: "Each director must make sure the company can pay its debts; the duties can't be handed to someone else.", sources: ["coDirectorGuide"] },
    ],
    idea: `Section 137 sets an **objective** standard: the **care, diligence and skill a reasonable director would exercise in the same circumstances**, taking into account:

• the **nature of the company** (a café isn't a bank);
• the **nature of the decision** (buying milk isn't buying a second site); and
• the director's **position and responsibilities** (a full-time managing director is expected to know more than a weekend helper).

"Reasonable director" means you can't plead ignorance: a director is expected to read the financial statements, ask questions and understand the business's basic position.

**Relying on others** (s 138): a director can rely on reports, financial information and advice from employees, professional advisers (an accountant, a lawyer) and other directors, but only if:

• they believe **on reasonable grounds** the person is reliable and competent in that area;
• they act in **good faith**;
• they make **proper inquiry** where the need for it is indicated; and
• they have no knowledge that makes relying on it unwarranted.

So relying on your accountant's figures is fine; ignoring obvious warning signs because the accountant hasn't raised them isn't.`,
    example: { cafe: true, title: "Ben's spreadsheet and Aroha's duty", text: `Ben prepares the monthly figures; Aroha runs the café. Can Aroha simply rely on Ben?

She can rely on him (s 138) if she reasonably believes he's competent at it, which a director who does the books carefully can be. But she still has to **read** the figures and **ask** about anything odd: if the bank balance keeps falling while the reports say the café is profitable, s 138 doesn't protect her for not asking why.

When they decide whether to open the second site, a reasonable director would want a proper forecast (Finance Part 2) and advice on the lease, because it's a big decision for a small company.` },
    lawyer: "For big decisions (a major contract, a lease, borrowing, a second site), get professional advice and record that you did; reliance on proper advice is part of meeting the standard. If you don't understand the company's financial statements, get your accountant to take you through them.",
    mistakes: [
      "Signing what's put in front of you without reading it.",
      "Relying on an adviser outside their expertise, such as asking the bookkeeper about the lease.",
      "Ignoring warning signs because \"the accountant would have said something\".",
    ],
    drills: ["law-duty"],
  },
  {
    slug: "distributions", title: "Dividends and the solvency test", icon: "💸",
    blurb: "Before any dividend, the board must be satisfied the company stays solvent, and sign to say so.",
    claims: [
      { badge: "plain", claim: "A company passes the solvency test if it can pay its debts as they become due, and its assets exceed its liabilities.", sources: ["coSolvencyTest"] },
      { badge: "plain", claim: "The board can authorise a distribution only if satisfied on reasonable grounds the company will pass the solvency test straight afterwards; the directors who vote for it sign a certificate.", sources: ["coDistributions"] },
      { badge: "plain", claim: "A distribution made when the company fails the test can be recovered from shareholders, and a director who signed without reasonable grounds is personally liable for what can't be recovered.", sources: ["coRecover"] },
    ],
    idea: `A [[distribution|distribution]] is anything a company gives its shareholders because they're shareholders: a [[accounting:dividend|dividend]], a share buyback, or paying a shareholder's debts. The Companies Act protects creditors with the [[accounting:solvency-test|solvency test]] (s 4). A company passes only if, **straight after** the distribution:

• **Liquidity**: it can pay its debts as they become due in the normal course of business; and
• **Balance sheet**: the value of its assets is greater than its liabilities (including contingent ones).

The process (s 52):

• the board must be **satisfied on reasonable grounds** that the company will pass the test, using its latest financial statements, its accounting records and everything else the directors know about;
• the directors who vote for it sign a [[solvency-certificate|solvency certificate]], stating their opinion and **the grounds** for it;
• if the board stops being satisfied before the payment is made, it's treated as not authorised.

If it goes wrong (s 56): the company can **recover** the distribution from shareholders (unless one received it in good faith, relied on it and repayment would be unfair), and a director who signed the certificate without reasonable grounds, or let the procedure be skipped, is **personally liable** for whatever can't be recovered.`,
    example: { cafe: true, title: "Kōwhai's $20,000 dividend", text: `On ${day(DIVIDEND.date)}, Kōwhai's board (Aroha and Ben) decided to pay a ${$(DIVIDEND.cash)} dividend. From the year 2 books, before paying:

• assets ${$(DIVIDEND.assets)}, liabilities ${$(DIVIDEND.liabilities)};
• ${$(DIVIDEND.bank)} in the bank, against ${$(DIVIDEND.current)} of debts due within a year.

After the dividend, assets would be ${$(after.assets)}, still ${$(after.surplus)} more than liabilities (the **balance-sheet** limb), and the bank, ${$(after.bankAfter)}, would still cover the debts due within a year several times over (the **liquidity** limb). Both limbs pass easily.

So they both signed a certificate: "In our opinion, the company will, immediately after the distribution, satisfy the solvency test. Grounds: the balance sheet at …, the cash forecast for the next 12 months…" and minuted it. (Accounting covers the dividend's tax: imputation credits and RWT.)` },
    interactive: "solvency",
    tryThis: [
      "Raise the dividend until one limb fails. Which fails first for Kōwhai, and why?",
      "Kōwhai's balance sheet is strong. What could still make the liquidity limb fail for a company like it?",
    ],
    lawyer: "For a routine dividend from a clearly solvent company, your accountant can help prepare the certificate. Get advice before any distribution when the margins are thin, when big debts are coming (a lease, a loan repayment, a tax bill), or before a share buyback.",
    mistakes: [
      "Paying a dividend without the certificate, or with no stated grounds: it's the directors' protection.",
      "Checking only the balance sheet: a company with plenty of assets but no cash can fail the liquidity limb.",
      "Testing before the dividend rather than straight after it.",
    ],
    drills: ["law-solvency"],
  },
  {
    slug: "personal-liability", title: "When directors are personally liable", icon: "🧾",
    blurb: "Limited liability protects shareholders; these are the ways directors end up paying anyway.",
    claims: [
      { badge: "plain", claim: "A shareholder isn't liable for the company's debts just because they're a shareholder.", sources: ["coShareholderLiability"] },
      { badge: "plain", claim: "A guarantee must be in writing and signed; a guarantor is personally liable for the guaranteed debt.", sources: ["plaGuarantee"] },
      { badge: "plain", claim: "Directors are officers under health and safety law and must exercise due diligence.", sources: ["hswaOfficer", "hswaOfficerMeaning"] },
      { badge: "plain", claim: "PAYE deducted from wages is held in trust for the Crown, not the employer's money.", sources: ["taaPayeTrust"] },
    ],
    idea: `Limited liability (Part 2) means a **shareholder** isn't liable for the company's debts. But a **director** can be personally liable in several ways, and most small-business owners are both:

• [[finance:personal-guarantee|Personal guarantees]]: the most common. Banks and landlords ask the directors to guarantee the company's debts. A guarantee must be in writing and signed (Property Law Act, s 27), and once signed, it's your own debt if the company defaults.
• **Breaching directors' duties**: reckless trading (s 135), new obligations (s 136), good faith (s 131): in a liquidation, the court can order you to contribute (s 301).
• **Dividends**: signing a solvency certificate without reasonable grounds (s 56).
• **Tax**: PAYE and the ACC earners' levy deducted from wages are **held in trust for the Crown** (Tax Administration Act, s 167). Spending them on other bills is spending money that was never the company's.
• **Health and safety**: directors are [[officer|officers]] and must exercise **due diligence** to make sure the business meets its duties (Health and Safety at Work Act, s 44); Part 8 covers the penalties.
• **Your own wrongs**: misleading someone personally, or signing a contract in your own name.

The tool below lets you tick what applies and see the exposure, with the section for each.`,
    example: { cafe: true, title: "What Aroha and Ben are exposed to", text: `• **Guarantee**: both personally guaranteed the $50,000 Harbour Bank loan. If Kōwhai defaulted, the bank could recover the balance from them.
• **Duties**: as long as Kōwhai stays solvent and they act carefully, there's no exposure here; it only arises if things go wrong.
• **Health and safety**: as directors, both are officers, with their own duty of due diligence over the café's safety (hot equipment, knives, wet floors).
• **PAYE**: deductions from Mia and Leo's wages are held in trust for Inland Revenue until paid.

Their homes are safe from Kōwhai's suppliers. They aren't safe from what they personally guaranteed.` },
    interactive: "liability",
    tryThis: [
      "Tick only \"I signed a personal guarantee\". Does limited liability help?",
      "Tick the PAYE box. Whose money was it?",
    ],
    lawyer: "Read every guarantee before signing it, and ask whether it can be limited (a cap, a time limit, or released once the loan falls below a level). If you're served with a claim under s 301, or a demand under a guarantee, get advice straight away.",
    mistakes: [
      "Believing \"it's a company, so my house is safe\", after signing personal guarantees.",
      "Treating PAYE and GST as working capital while the company is struggling.",
      "Thinking health and safety is only the manager's job: directors have their own duty.",
    ],
    drills: ["law-liable"],
  },
];
