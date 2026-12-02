# Plan: ⚖️ Business law (course 5)

Status: **built** 2026-12-03: all 6 phases, the framework and Parts 1–13.

## Why

Accounting records what happened, Management runs the business, and Finance pays for it. Law answers the last question: **what are we required, and allowed, to do?**

- Kōwhai is a company. What does that protect Ben and Aroha from, and what can still make them personally liable?
- What must the directors check before paying a dividend, or while the company is struggling?
- When is a deal with a supplier a binding contract, and what happens if it's broken?
- A customer says their coffee machine purchase was faulty, or a review calls the café's food unsafe. What does the law say?
- Mia wants more hours; Leo's trial period is ending; a staff member is injured. What are Kōwhai's duties?
- What does the premises lease actually commit Kōwhai to, and what did the bank's security give it?
- Can Kōwhai play music, use a logo, film the counter, or agree prices with the café next door?
- What happens if a customer, a supplier or Kōwhai itself can't pay?

The aim is **the commercial law papers of a business degree**, taught through one NZ café and the leading NZ cases.

## Principles (decided 2026-12-02)

1. **Full commercial law.** The legal system, companies and directors, contract law in depth, consumer law, employment, health and safety, torts, property, leases and security, intellectual property, competition, privacy, insolvency and disputes. Twelve Parts that apply to every business, plus an optional 🏢 Part 13 on the law that only applies to large and listed companies (decided 2026-12-02: law doesn't split into small and corporate halves the way finance does, because contracts, employment, directors' duties and the rest apply the same to a café and a listed company).
2. **Every law has a link, so it can be checked** (the user's rule, 2026-12-02). Every rule the course states cites its source, and every source carries a link to the official text:
   - **Acts and regulations**: the section on legislation.govt.nz (the section's own address, not just the Act), with the section number and heading recorded alongside.
   - **Cases**: the judgment on an official site (Courts of New Zealand, the Employment Court, the Employment Relations Authority, the Disputes Tribunal, the Privy Council or UK courts for older cases), with the full citation.
   - **Guidance**: the regulator's own page (Employment New Zealand, WorkSafe, the Commerce Commission, the Privacy Commissioner, the Companies Office, MBIE, IPONZ).
   - **Changes**: the bill's page on the Parliament or legislation website, or the minister's announcement.

   Enforced two ways:
   - **A test** (runs with every build): every claim has at least one source; every source has an https link on an allowed official domain; every law source has a section number and heading; every case has a citation. Nothing without a link can be added.
   - **A link checker** (`npm run law-links`, needs the internet): fetches every link, confirms it resolves, and confirms the section heading (or the case name) appears on the page, with the "version as at" date. Run before every commit that adds law, and its result recorded in the CHANGELOG.
3. **A certainty badge on every topic** (tested like the other courses' badges):
   - 🟢 **The Act says it plainly**: the rule is in the words of an Act or regulation. Cites the section.
   - 🟡 **Depends on the facts or on case law**: the Act sets a test (reasonable, fair, in good faith) and courts decide how it applies. Cites the section and the leading case.
   - 🔴 **Under review**: a bill is before Parliament, or a new Act has passed but isn't in force yet. Cites the bill, or the Act's section with the date it starts (`inForce` on the source), and says what applies until it changes.

   Every topic also has a **"When to get a lawyer"** box, and the course says clearly that it is general information, not legal advice.
4. **Kōwhai plus real NZ cases.** Kōwhai's own situations come first: its company and constitution, the Harbour Bank loan and guarantees, the premises lease, Mia and Leo's employment agreements, the dividend and solvency certificate, the year-3 second site. Leading NZ decisions are summarised where they set the rule (for example *Lee v Lee's Air Farming* on separate legal personality, and the Supreme Court's director-liability decisions in *Debut Homes* and *Mainzeal*). Every case is checked against the judgment before it's cited. Assumed facts are labelled.
5. **NZ law, with the differences flagged.** The user learned the basics from US sources, so where NZ differs it says so: ACC instead of suing for personal injury, the Contract and Commercial Law Act instead of separate statutes, personal grievances instead of at-will employment, and the Consumer Guarantees Act's automatic guarantees.
6. **Built for a beginner.** Every legal term explained, every section quoted or paraphrased with its number, a guide on every tool, and common mistakes called out.
7. **One question.** "How much holiday pay?" stays in Accounting (calculating it) and Law (the entitlement); "is it worth it?" stays in Finance; "why do firms compete?" stays in Economics. Each is linked, not repeated.

## What it shares with the other courses

| Topic | Already taught | What Law adds |
|---|---|---|
| Business structures | Accounting (structures and tax) | Separate legal personality, liability, partnerships, shareholders' rights |
| The solvency test and dividends | Accounting, Finance Part 10 | Directors' duties and personal liability |
| Holidays Act, minimum wage, payroll | Accounting (calculating and paying) | Entitlements, employment agreements, personal grievances |
| The lease | Accounting (recording rent), Finance Part 6 (the commitment) | What the lease says and the Property Law Act's rules |
| Security and guarantees, the PPSR | Finance Part 4 | How security interests work, priority, retention of title |
| Raising money from investors | Finance Parts 6 and 9 (the FMC Act) | Only what the earlier Parts need; linked |
| Market power, competition | Economics | The Commerce Act |
| Moral hazard, insurance | Economics, Finance Part 11 | Insurance law only where the business needs it |

## The course

Twelve Parts, plus the optional 🏢 Part 13. Each topic page follows the pattern of the other courses: the badge, the rule (with its section and link), a Kōwhai example, a case where one sets the rule, a tool where one helps, "When to get a lawyer", and common mistakes. The badges below are **expected**, to be confirmed against the sources while building. Cases marked "to verify" are candidates, checked against the judgment before use.

#### Part 1 · The NZ legal system

| Topic | Badge | Example / tool |
|---|---|---|
| Where law comes from | 🟢 | Acts, regulations, case law; how to read a section (Kōwhai's GST section as the example) |
| Courts and tribunals | 🟢 | Disputes Tribunal, District Court, High Court, Employment Relations Authority: a **"which forum?" tool** |
| Precedent and how courts decide | 🟡 | Binding and persuasive decisions; reading a judgment |
| Te Tiriti o Waitangi and the law | 🟡 | Where it appears in business-relevant law |
| Limitation periods | 🟢 | How long a claim can be brought (Limitation Act 2010): a **deadline tool** |

#### Part 2 · Business structures and companies

| Topic | Badge | Example / tool |
|---|---|---|
| Sole trader, partnership, company | 🟢 | The Partnership Law Act 2019; why Kōwhai is a company |
| Separate legal personality | 🟢 / 🟡 | *Salomon*, *Lee v Lee's Air Farming*; when the "veil" doesn't protect |
| The constitution and shareholders' rights | 🟢 | Kōwhai's shares 60/40; voting, minority buy-out rights |
| Shareholder agreements | 🟡 | What Ben and Aroha should have agreed: deadlock, exit, death |
| Running a company: the Companies Office | 🟢 | Annual returns, registers, records |

#### Part 3 · Directors' duties

| Topic | Badge | Example / tool |
|---|---|---|
| Who is a director, and the duties | 🟢 | Companies Act ss 131–138 |
| Good faith and proper purpose | 🟡 | Conflicts of interest and interested transactions |
| Reckless trading and new obligations | 🟡 | ss 135–136; *Debut Homes* and *Mainzeal* (to verify) |
| Care, diligence and skill; relying on others | 🟡 | s 137–138 |
| Distributions and the solvency test | 🟢 | Kōwhai's dividend and certificate; recovering distributions |
| When directors are personally liable | 🟡 | Guarantees, tax, health and safety officers, liquidators' claims: a **"what am I liable for?" tool** |

#### Part 4 · Contracts: making them

| Topic | Badge | Example / tool |
|---|---|---|
| What a contract is | 🟢 | Agreement, consideration, intention, certainty: an **"is it a contract?" tool** |
| Offer and acceptance | 🟡 | Quotes, menus and online orders; when acceptance happens |
| Consideration and promises without it | 🟡 | Deeds; promissory estoppel |
| Capacity and formality | 🟢 | Minors, companies; what must be in writing (guarantees, land) |
| Electronic contracts | 🟢 | Contract and Commercial Law Act Part 4: emails, clicks, signatures |

#### Part 5 · Contracts: terms, problems and remedies

| Topic | Badge | Example / tool |
|---|---|---|
| Terms and interpretation | 🟡 | Express and implied terms; how courts read a contract |
| Misrepresentation | 🟡 | CCLA Part 2: the supplier who overstated a machine's output |
| Mistake | 🟡 | CCLA Part 2 subpart 2 |
| Cancelling a contract | 🟡 | CCLA s 37: when a breach justifies cancellation |
| Damages and other remedies | 🟡 | Expectation damages, specific performance |
| Unfair contract terms | 🟢 / 🟡 | Fair Trading Act, standard-form consumer and small trade contracts |
| Privity and third parties | 🟢 | CCLA Part 2 subpart 1 |

#### Part 6 · Consumer law

| Topic | Badge | Example / tool |
|---|---|---|
| Misleading and deceptive conduct | 🟡 | Fair Trading Act s 9; menu claims ("organic", "locally roasted") |
| Unsubstantiated claims and unfair practices | 🟢 | Pricing, specials, layby, pressure selling |
| Consumer guarantees | 🟢 | Consumer Guarantees Act: acceptable quality, fit for purpose: a **"what can the customer claim?" tool** |
| Contracting out between businesses | 🟢 | When a supplier to Kōwhai can exclude the CGA |
| Food law | 🟢 | Food Act 2014: Kōwhai's food control plan or national programme |
| Enforcement: the Commerce Commission | 🟢 | Warnings, prosecutions and fines |

#### Part 7 · Employment law

| Topic | Badge | Example / tool |
|---|---|---|
| Employee or contractor? | 🟡 / 🔴 | The tests; *Rasier v E Tū* (Uber, to verify); any announced change |
| Employment agreements | 🟢 | What must be in writing; Mia and Leo's agreements |
| Good faith | 🟡 | ERA s 4 |
| Trial and probationary periods | 🟢 / 🔴 | Leo's 90-day trial; check for changes |
| Hours, wages and deductions | 🟢 | Minimum Wage Act, Wages Protection Act, rest breaks |
| Holidays and leave | 🟢 / 🔴 | Holidays Act entitlements (linked to Accounting); the announced replacement |
| Personal grievances and dismissal | 🟡 | Justification (s 103A), fair process, the 90-day time limit: a **process tool** |
| Restraints and confidentiality | 🟡 | What a café can stop a leaving barista doing |

#### Part 8 · Health, safety and accidents

| Topic | Badge | Example / tool |
|---|---|---|
| The PCBU's duty | 🟢 | Health and Safety at Work Act 2015: Kōwhai's duty to workers and customers |
| Officers' due diligence | 🟡 | Ben and Aroha as officers (s 44) |
| Notifiable events and WorkSafe | 🟢 | What must be reported: a **"notifiable?" tool** |
| ACC and why you can't sue for injury | 🟢 | The no-fault bar; the differences from US law |
| Penalties and prosecutions | 🟡 | Sentencing bands; what's been fined |

#### Part 9 · Torts: civil wrongs

| Topic | Badge | Example / tool |
|---|---|---|
| Negligence | 🟡 | Duty, breach, damage; what ACC leaves for the courts |
| Negligent advice | 🟡 | Accountants, valuers, the café's own advice |
| Occupiers' liability | 🟢 / 🟡 | Occupiers' Liability Act 1962: property damage on the premises |
| Nuisance | 🟡 | Noise, smells, neighbours |
| Defamation and online reviews | 🟡 | Defamation Act 1992: a review calling the food unsafe |
| Vicarious liability | 🟡 | When Kōwhai answers for its staff |

#### Part 10 · Leases, property and security

| Topic | Badge | Example / tool |
|---|---|---|
| Commercial leases | 🟢 / 🟡 | Property Law Act rules; Kōwhai's lease: rent reviews, outgoings, make good, assignment |
| When a lease goes wrong | 🟢 | Cancellation, relief, no access in an emergency clause |
| Personal property security | 🟢 | PPSA: attachment, perfection, priority; what Harbour Bank registered |
| Retention of title | 🟡 | Suppliers' "Romalpa" clauses |
| Guarantees | 🟢 / 🟡 | Ben and Aroha's personal guarantees; when guarantors are released |

#### Part 11 · Intellectual property, competition and privacy

| Topic | Badge | Example / tool |
|---|---|---|
| Trade marks and passing off | 🟢 / 🟡 | Registering "Kōwhai Café"; a copycat name |
| Copyright | 🟢 | Music licences, photos and menus |
| Competition law | 🟢 / 🟡 | Commerce Act: cartels (criminal), misuse of market power; agreeing prices with the café next door |
| Privacy | 🟢 | Privacy Act 2020 principles: customer lists, CCTV, staff records |
| Privacy breaches | 🟢 | Notifiable breaches: a **"must we notify?" tool** |

#### Part 12 · Insolvency, debt recovery and disputes

| Topic | Badge | Example / tool |
|---|---|---|
| Getting paid | 🟢 | Invoices, statutory demands, the Disputes Tribunal |
| When a customer or supplier fails | 🟢 / 🟡 | Liquidation and receivership; where an unsecured creditor ranks |
| Voidable transactions | 🟡 | Why a liquidator can claw back payments (s 292) |
| When Kōwhai can't pay | 🟢 | Compromises, voluntary administration, liquidation; directors' exposure |
| Personal insolvency | 🟢 | Insolvency Act 2006: bankruptcy and its alternatives |
| Resolving disputes | 🟢 | Negotiation, mediation, the Disputes Tribunal, courts: costs and time |

#### Part 13 · 🏢 Companies and markets law (optional)

For large and listed companies only. Linked to Finance Parts 8–10, not repeated.

| Topic | Badge | Example / tool |
|---|---|---|
| Raising money from the public | 🟢 | Financial Markets Conduct Act: regulated offers, product disclosure statements, and the exclusions a small company uses (wholesale investors, small offers, crowdfunding) |
| Continuous disclosure and listing rules | 🟢 / 🟡 | The NZX Listing Rules; what a listed company must announce |
| Insider trading and market manipulation | 🟡 | FMC Act Part 5; the FMA's cases |
| Takeovers | 🟢 | The Takeovers Code: the 20% threshold and the ways past it |
| Mergers and the Commerce Commission | 🟡 | Commerce Act s 47 and clearance |
| Overseas investment | 🟢 / 🔴 | Overseas Investment Act consent; announced changes |
| Large companies: reporting and audit | 🟢 | Who must file audited financial statements (links Accounting) |

## Tools

Law suits **decision tools**: questions that walk through the Act's test and end at the section that applies, with its link. Each is tested: every path ends at a cited section.

1. **Which forum?** (Part 1)
2. **Deadline calculator**: limitation periods and the 90-day grievance limit (Parts 1 and 7)
3. **What am I liable for?** for directors (Part 3)
4. **Is it a contract?** (Part 4)
5. **What can the customer claim?** under the CGA (Part 6)
6. **Employee or contractor?** (Part 7)
7. **Dismissal process checklist** (Part 7)
8. **Notifiable event?** (Part 8)
9. **Must we notify a privacy breach?** (Part 11)
10. **Where does a creditor rank?** in a liquidation (Part 12)

## Sources

- **Acts and regulations**: legislation.govt.nz, read with curl (the web-fetch tool gets 403; docs/LAW-LOOKUP.md). Every section cited by its own address.
- **Cases**: official judgment sites (Courts of New Zealand for the Supreme Court, Court of Appeal and High Court; the Employment Court and ERA; the Disputes Tribunal; BAILII or the UK National Archives for older Privy Council and English cases). NZLII blocks automated access, so it's used only as a second link, not as the checked one.
- **Guidance**: Employment New Zealand, WorkSafe, the Commerce Commission, the Privacy Commissioner, the Companies Office, MBIE, IPONZ, MPI (food).
- **Textbook framing**: OpenStax *Business Law I Essentials* for the general concepts (contract, tort, agency), with its US focus flagged; NZ law always from the Acts and cases.

## Study

Its own deck (`law-study-v1`), like the other courses: every glossary term, plus drills ("which section?", "is it a contract?", "which remedy?", "employee or contractor?", "notifiable?"). Drills cite and link the section in their explanation.

## Built in phase 1 (2026-12-02)

- The course: `data/law/` (course.ts, sources.ts, topics1.ts, topics2.ts, glossary.ts, drills.ts, system.ts), `components/law/`, `app/law/`. Its own study deck (`law-study-v1`): 26 terms, 10 drills.
- **The link rule.** `data/law/sources.ts` holds every source. An Act source records the Act (from `lib/nz/law.ts` ACTS, which now also lists the Legislation, Disputes Tribunal, District Court, Senior Courts, Limitation, Treaty of Waitangi and Trade Marks Acts), section, heading and anchor, and links to the section. Other sources carry `check`, text that must appear on the page. Checked three ways: `tests/law-course.test.ts` (every build), `npm run law` (every section exists with its recorded heading and hasn't been amended since it was read) and `npm run law-links` (every case and guidance link loads and shows its text).
- **Sites that block automated access.** BAILII (older UK and Privy Council cases) and NZLII refuse automated requests, and that is respected: the checker never fetches them. A BAILII case is marked `robots: false` and listed to check by hand, and the page tells the reader. Newer UK cases link to the UK Supreme Court's own site, which can be checked.
- Changes from the plan:
  - The Disputes Tribunal limit is $60,000 (the Disputes Tribunal Amendment Act 2025), not the $30,000 often quoted.
  - "Te Tiriti o Waitangi and the law" sticks to what current Acts say (the Waitangi Tribunal's role, trade marks), because the Treaty's wider legal place is politically contested and changing.
  - Kōwhai is assumed to have no constitution and no shareholder agreement, so the Act's defaults apply; both are labelled as assumed.
  - Part 1's precedent rule cites the Courts of New Zealand's own explanation (🟡), since no Act states it.

## Built in phase 2 (2026-12-02)

- **Part 3 · Directors' duties** (6 topics, `data/law/topics3.ts`): who is a director (shadow directors); good faith, proper purpose and conflicts (ss 131–145); reckless trading and new obligations, with the Supreme Court's Debut Homes [2020] NZSC 100 and Mainzeal [2023] NZSC 113, both read from the Court's press summaries; care and reliance (ss 137–138); dividends and the solvency test (ss 4, 52, 56), using Kōwhai's real $20,000 dividend from the year 2 books; and personal liability (guarantees, s 301, the PAYE trust in the Tax Administration Act s 167, officers under the Health and Safety at Work Act ss 18 and 44).
- **Part 4 · Contracts: making them** (5 topics, `data/law/topics4.ts`): what makes a contract; offer and acceptance (Boots; Ngoi v Wen [2017] NZCA 519); consideration and deeds (a Disputes Tribunal decision on a free promise; Property Law Act s 9); minors and formality (Contract and Commercial Law Act ss 86–92; Property Law Act ss 24 and 27; Companies Act s 180); electronic contracts (CCLA ss 214, 217, 222, 226).
- Three tools (`components/law/PartTools.tsx`): the solvency test for any dividend, "What am I liable for?", and "Is it a contract?". Their rules are in `data/law/directors.ts` and `contracts.ts`, and tested.
- `lib/nz/law.ts` ACTS adds the Health and Safety at Work Act 2015, the Property Law Act 2007 and the Contract and Commercial Law Act 2017: `npm run law` now checks 201 sections. `npm run law-links` reads PDF judgments with pdftotext (Git for Windows includes it): 14 links pass, 3 BAILII cases to check by hand.
- The deck: 41 terms, 18 drills.
- Changes from the plan: where no Act states a contract rule (offer, acceptance, consideration), the 🟡 claim cites MBIE's Consumer Protection guidance and a NZ decision rather than a textbook.

## Built in phase 3 (2026-12-02)

- **Part 5 · Contracts: terms, problems and remedies** (6 topics, `data/law/topics5.ts`): terms and interpretation (Firm PI 1 v Zurich [2014] NZSC 147, read in the judgment; CCLA ss 34 and 50); misrepresentation and mistake (CCLA ss 24–28, 35, 37); cancellation (ss 36–43), with a **"Can we cancel?" tool**; damages and other remedies (Hadley v Baxendale, BAILII); unfair contract terms (Fair Trading Act ss 26A–26D, 46I, 46L, including the $250,000 small trade contract threshold read from s 26D); third parties (CCLA ss 12–14).
- **Part 6 · Consumer law** (6 topics, `data/law/topics6.ts`): misleading conduct (FTA ss 9, 10, 13); unsubstantiated claims, pricing and unconscionable conduct (ss 12A, 13(g), 7); consumer guarantees (CGA ss 6–9, 18, 21, 28, 32), with a **"What can the customer claim?" tool**; contracting out between businesses (CGA s 43, FTA s 5D); food law (Food Act 2014 s 28, s 36, Schedule 1); enforcement (FTA ss 40, 41, 43, 46A).
- **The first 🔴 claim**: the Fair Trading Amendment Bill (Government Bill 299-2, reported back from the Finance and Expenditure Committee) would raise the maximum company fine from $600,000 to the greatest of $5 million, 3 times the gain, or the transaction's value. Read from the bill on legislation.govt.nz; the page states the current maximums apply until it's in force.
- ACTS adds the Fair Trading Act 1986, the Consumer Guarantees Act 1993 and the Food Act 2014. The rules for both tools are in `data/law/remedies.ts`, and tested.
- Sites that refuse automated requests, respected and not used as checked sources: the Commerce Commission (403), MBIE's main site and MPI (bot-check pages). Consumer law guidance comes from MBIE's consumerprotection.govt.nz, which can be checked.
- The deck: 54 terms, 22 drills.

## Built in phase 4 (2026-12-03)

- **Part 7 · Employment law** (7 topics, `data/law/topics7.ts`): employee or contractor, with the 2026 gateway test (ERA s 6, in force 21 February 2026), the real-nature test and the Supreme Court's Uber decision (Rasier Operations BV v E Tū [2025] NZSC 162, read from the Court's press summary), and an **"Employee or contractor?" tool**; employment agreements and trial periods (ss 64, 65, 67A, 67B); good faith (s 4); wages, deductions and breaks (Minimum Wage Act s 6, Wages Protection Act ss 4–5, ERA s 69ZD); holidays and leave (Holidays Act ss 16, 63); personal grievances and dismissal (ss 103, 103A, the $200,000 high-earner threshold in ss 113A–113B, remedies in ss 123, 123B, 124), with a **"Was the dismissal fair?" tool**; restraints and confidential information.
- **Part 8 · Health, safety and accidents** (5 topics, `data/law/topics8.ts`): the PCBU's duty (HSWA ss 17, 22, 36, 45, 46); officers' due diligence (ss 18, 44); notifiable events (ss 23–25, 55–57), with an **"Is it notifiable?" tool**; ACC and the bar on suing (Accident Compensation Act ss 317, 319); offences and penalties (ss 47–49).
- **🔴 for an Act that has passed but isn't in force.** Two Acts passed in 2026 start later: the Employment Leave Act 2026 (replaces the Holidays Act on 6 August 2028) and the Health and Safety at Work Amendment Act 2026 (in force 1 April 2027; officers' due diligence, critical risks, notifiable injury examples, codes of practice as a safe harbour). A source can now carry `inForce`: it's shown as "not in force until …", it can support a 🔴 claim, and it can't support a 🟢 one. The badge test enforces both.
- ACTS adds the Wages Protection Act 1983, the Employment Leave Act 2026 and the Health and Safety at Work Amendment Act 2026. The tools' rules are in `data/law/work.ts`, and tested.
- WorkSafe's site returns a bot-check page, so it isn't used as a checked source; penalties cite the Act's maximums rather than the sentencing-band cases. Employment guidance comes from employment.govt.nz, which can be checked.
- The deck: 67 terms, 27 drills.

## Built in phase 5 (2026-12-03)

- **Part 9 · Torts: civil wrongs** (6 topics, `data/law/topics9.ts`): negligence (Donoghue v Stevenson, BAILII; North Shore City Council v Attorney-General [2012] NZSC 49, read in the Court's press summary), with a **"Can they claim in negligence?" tool**; negligent advice (the same case on assumption of responsibility; Limitation Act ss 11, 14); occupiers' liability (Occupiers' Liability Act 1962 ss 3–4); nuisance and noise (Fearn v Tate Gallery [2023] UKSC 4, from the National Archives' press summary; RMA s 16; Planning Act 2026 s 31 🔴; Smith v Fonterra [2024] NZSC 5 and the Climate Change Response Act s 271 bar); defamation and online reviews (Defamation Act ss 6, 8, 10, 21; Christian v Bain [2024] NZSC 35; Limitation Act s 15); vicarious liability (Mohamud v WM Morrison [2016] UKSC 11, read in the judgment).
- **Part 10 · Leases, property and security** (5 topics, `data/law/topics10.ts`): commercial leases (Property Law Act ss 218, 226, 241; business.govt.nz), with Kōwhai's lease from the books; when a lease goes wrong (ss 245, 246, 253, 268–269); personal property securities (PPSA ss 17, 36, 40, 41, 53, 66); retention of title (s 74; the Companies Office's PPSR help centre), with a **"Who gets the goods?" tool**; guarantees (s 27; Brougham v Regan [2020] NZSC 118, read in the judgment).
- ACTS adds the Occupiers' Liability Act 1962, the Defamation Act 1992, the Resource Management Act 1991, the Planning Act 2026, the Climate Change Response Act 2002 and the Personal Property Securities Act 1999. The tools' rules are in `data/law/civil.ts`, and tested.
- `scripts/law-check.mjs` reads an Act's version from its PDF download label when the page has no "Version as at" line (very old or brand-new Acts), so those are checked too.
- Changes from the plan: "When a lease goes wrong" doesn't cite a clause of the standard ADLS lease (no official source); it says emergency rent-abatement clauses depend on the lease's wording. Vicarious liability and nuisance cite UK Supreme Court decisions (from the National Archives, which can be checked), as NZ courts treat them as persuasive.
- The deck: 85 terms, 31 drills.

## Built in phase 6 (2026-12-03)

- **Part 11 · IP, competition and privacy** (5 topics, `data/law/topics11.ts`): trade marks and passing off (Trade Marks Act ss 10, 17, 58, 89; IPONZ; Starbucks (HK) v BSkyB [2015] UKSC 31 on passing off's three elements, from the National Archives); copyright (Copyright Act ss 14, 16, 21, 22, 32; IPONZ), with music licences, commissioned photos and contractors' work; competition law (Commerce Act ss 27, 30, 30A, 36, 82B; the Commerce (Promoting Competition and Other Matters) Amendment Bill 🔴); privacy (Privacy Act ss 22, 44, 201, including IPP 3A from 1 May 2026; the Privacy Commissioner); privacy breaches (ss 112–115, 118), with a **"Must we notify?" tool**.
- **Part 12 · Insolvency, debt recovery and disputes** (6 topics, `data/law/topics12.ts`): getting paid (the statutory demand, Companies Act ss 287, 289, and the $1,000 minimum in the Liquidation Regulations, reg 5), using Kōwhai's real $920 Pop-Up Events debt from the books; when a customer fails (ss 241, 248, 312 and Schedule 7), with a **"Where does a creditor rank?" tool** whose starting figures match the Accounting course's write-off; voidable transactions (ss 292, 296; Allied Concrete v Meltzer [2015] NZSC 7, from the Court's press summary); when Kōwhai can't pay (ss 228, 230, 239A, 135, 136, 301; Mainzeal); personal insolvency (Insolvency Act ss 13, 290, 340, 363; the Insolvency and Trustee Service); resolving disputes.
- **Part 13 · 🏢 Companies and markets law** (7 topics, `data/law/topics13.ts`): raising money from the public (FMC Act ss 39, 48; Schedule 1 clauses 3 and 12), linked to Finance's $70,000 investor; continuous disclosure (ss 231, 270); insider trading and market manipulation (ss 241, 244, 262, 265; the FMA's 2025 information sheet); takeovers (Takeovers Act s 2A; the Takeovers Code's rule 6; the Takeovers Panel); mergers (Commerce Act ss 47, 66; the bill 🔴); overseas investment (Overseas Investment Act ss 10, 13); large companies' reporting and audit (Financial Reporting Act s 45; Companies Act ss 200, 201, 207, 207E).
- ACTS adds the Copyright Act 1994, the Commerce Act 1986, the Privacy Act 2020, the Insolvency Act 2006, the Financial Markets Conduct Act 2013, the Overseas Investment Act 2005, the Takeovers Act 1993, the Companies Act 1993 Liquidation Regulations 1994 and the Takeovers Regulations 2000 (the Takeovers Code is their Schedule). The tools' rules are in `data/law/money.ts`, and tested.
- `scripts/law-check.mjs` checks provisions inside a schedule: "Schedule 1, clause 12" is matched to clause 12, and a provision the page's side menu leaves out (the Takeovers Code's rules) is read from the provision's own heading.
- Changes from the plan: competition law is 🟢 / 🔴 rather than 🟢 / 🟡, because the Commerce Commission's site refuses automated requests, so no Commission guidance is cited; the 🔴 is the Commerce bill (reported back 4 June 2026, not yet passed). Overseas investment is 🟢 only: the 2025 amendments have been in force since 6 March 2026, and the Overseas Investment Office's site (LINZ) also refuses automated requests. The Takeovers Panel's guidance still gives the old "$20 million of assets" test for a code company; the course uses the Act's current test ($30 million of assets or $15 million of revenue).
- The deck: 110 terms, 35 drills.

## Build phases

1. **Framework, plus Parts 1–2** ✅ Built: the course pages, the certainty badges and their test, the link rule and its test, the `law-links` checker, the study deck; the legal system and business structures.
2. **Parts 3–4**: directors' duties; making contracts. ✅ Built.
3. **Parts 5–6**: contract problems and remedies; consumer law. ✅ Built.
4. **Parts 7–8**: employment; health, safety and ACC. ✅ Built.
5. **Parts 9–10**: torts; leases, property and security. ✅ Built.
6. **Parts 11–13**: intellectual property, competition and privacy; insolvency and disputes; companies and markets law. ✅ Built.

Each phase: verify every section and case, build, run the tests and `law-links`, check on a phone and a desktop, update the docs and CHANGELOG, commit and push.
