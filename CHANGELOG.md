# Changelog

A record of what's in the Kōwhai Café accounting learning tool and what has changed. Newest first.
Dates are when the change was made. Rates and rules are for the 2026–27 NZ income year unless stated.

---

## Proposed / not yet done

- **Mind map per course (pilot in Accounting, 2026-12-03; roll out to the other courses only if it proves useful).** Plan, verdict and the questions to decide it in `docs/MIND-MAP.md`.

- **📖 How to study (built 2026-12-03, all four phases).** Plan in `docs/STUDY-GUIDE.md`: the research on what makes study stick, with the user's ideas checked against it. Every feature names its evidence (🟢 proven, 🟡 supported, ⚪ design choice serving a proven technique). Phases: deck quality (a card writing standard enforced by a test, and a two-way coverage audit, Law first); a frictionless core (one Continue button, 5-minute rounds, exact resume, gentle catch-up, two grades, no emojis on cards); efficiency (riskiest first, skip what you know, the three-days rule); and proof (remembering rate, still-remembered after 1 week, 1 month and 3 months, a quiet per-card tally). Memory aids and full exercises for the other courses are future updates.

- **More courses (direction agreed 2026-12-01).** The app grows from one course to five: 📒 Accounting → 🔬 Economics for business → 🧭 Management → 💰 Business finance → ⚖️ Business law. The overview and the shared principles are in `docs/COURSES.md`. Step 1, the course framework, is built (below).

- **🧭 Management (5 phases).** Plan in `docs/MANAGEMENT.md` (agreed 2026-12-01): numbers-led (costing, pricing, break-even, budgets, variances, rosters, stock, KPIs) plus people and strategy Parts, an evidence badge on every topic, and Kōwhai as the running case with its real figures. All five phases are built (Parts 1–8, below).

- **💰 Business finance (6 phases).** Plan in `docs/FINANCE.md` (agreed 2026-12-02): the full corporate finance of a degree in two labelled halves, 🏪 finance for a small business (Parts 4–7) and 🏢 companies and markets (Parts 8–11), on shared foundations (Parts 1–3: money over time, investment decisions, risk and return). An evidence badge on every topic; Kōwhai's real books plus a year-3 story about funding the second site, ending with what Kōwhai is worth. All six phases are built (below): 11 Parts, 69 topics. The course is complete.

- **⚖️ Business law (6 phases).** Plan in `docs/LAW.md` (decided 2026-12-02): full commercial law in 12 Parts for every business, plus an optional 🏢 Part 13 on companies and markets law; a certainty badge on every rule (🟢 the Act says it plainly, 🟡 depends on the facts, 🔴 under review) and "When to get a lawyer" on every topic; Kōwhai's situations plus the leading NZ cases. **Every law links to its official source** (the user's rule): a test enforces it on every build, and `npm run law-links` checks every link. All 6 phases are built (below): the framework and Parts 1–13. Done 2026-12-03.

- **IR4 2027 form (around March 2027)**: when IRD publishes it, re-check `ir4Boxes()` in `lib/engine/ir4.ts` against it (box numbers and wording), and update `IR4_SOURCE` to the new form and guide.

- **2027–28 rates (on or after 1 April 2027)**. Follow README "Updating the rates" (`npm run rates` lists what to check). In short: when IRD, ACC and MBIE announce them, fill in `PAYROLL_2027_28` in `lib/nz/rates.ts` and clear its `toConfirm` list (tax brackets, IETC, student loan threshold and ESCT bands are carried forward for now); update `MINIMUM_WAGE`; then on 1 April 2027 point `CURRENT_PAYROLL` at 2027–28. Year 1's books keep the 2026–27 rates. Also update `ACC_CAFE_LEVIES` (the café work levy and working safer levy) from ACC's 2027/28 Levy Guidebook and clear its `toConfirm`.

---

## 2026-12-23

### Management: supply chain lessons in Part 5

Part 5 is now **Operations: rosters, queues, stock and supply**, with three new lessons between Suppliers and lean (URLs unchanged; Part 5 has 11 topics):

- **Buying from overseas: the landed cost.** Southern Roasters' container of Colombian green beans, from US$5.00 a kilo FOB to $8.98 a kilo landed, which matches the $9 a kilo Part 2 assumed. Covers freight and insurance, duty (green coffee and paper cups are free; roasted coffee 5% at the normal tariff), the High-Value Goods Levy ($118.44 + GST by sea from 1 April 2026), Incoterms (FOB and CIF), GST at the border (claimed back, but it ties up cash), the exchange rate and lead time. Tool: a landed cost builder.
- **Choosing suppliers on total cost, not price.** Kōwhai's 28,507 takeaway cups a year: overseas cups are 39% cheaper on the invoice but about 8% dearer in total, once shipments, faults, cash tied up in stock and storage are counted. Tool: a total cost comparison.
- **Supply chain risk and the bullwhip effect.** A 15% summer rise in Kōwhai's coffee becomes a swing about 7 times as big at the importer; sharing real sales shrinks it. 🟡 claims for how common it is (Cachon, Randall & Schmidt 2007: wholesale yes, most retail and manufacturing no) and for what disruptions cost (Hendricks & Singhal 2005). Tool: a bullwhip simulator.

Rates checked on 23 December 2026 against NZ Customs (goods levies, import payments, the Working Tariff) and IRD ("Claiming GST"); they're in `lib/nz/rates.ts` as `IMPORTS`. 10 glossary terms in a new study topic (supply chain); 5 drills (landed cost a kilo, GST at the border, total cost of two suppliers, why the orders swing, an order up the chain). Plan and notes: `docs/SUPPLY-CHAIN.md`.

### Management: new Part 7, Customers and sales

Six lessons on the step between costing a coffee and measuring the result: how customers find Kōwhai, why they come back, and what it's worth spending to win one. Each has evidence badges, a tool using Kōwhai's figures, "Where this technique breaks", common mistakes and drills.

- **Who the customers are.** Four segments that add up to the books' $1,196 a day: weekday coffee, weekday lunch, weekend brunch and passers-by, plus catering. Ten more orders a week from lunch or brunch is worth about 2.5 times as much as from morning coffee.
- **How customers find you, and how a business sells.** The funnel from noticing Kōwhai to becoming a regular, and catering's enquiry → quote → booking. The tool shows which step is worth fixing.
- **Does advertising pay? (🟢 maths, 🔴 measuring it)**
  - The $400 Winter warmers ad had to bring about 59 extra orders, under 2 a day.
  - Telling that apart from normal day-to-day swings would take about 620 days with the ad and 620 without.
  - The evidence on measuring ads is in the lesson: Lewis & Rao's 25 experiments, and eBay's search ads.
  - Return on ad spend counts sales, not profit, so a high figure can still be a loss.
- **Reviews and word of mouth (🟡).**
  - One more star meant 5–9% more revenue for independent restaurants; half a star is worth $7,600–$13,600 a year to Kōwhai.
  - Replying to reviews helped hotels a little.
  - Fake or rewarded reviews break the Fair Trading Act.
- **Loyalty schemes and repeat customers.**
  - The stamp card must bring about 34 extra coffees a week to pay for itself.
  - Loyalty programs raise how often people buy (🟡).
  - The "5% more retention = 25–95% more profit" claim gets 🔴.
  - Double jeopardy gets 🟡.
  - The anti-spam law (Unsolicited Electronic Messages Act 2007) needs consent and a working unsubscribe for email and text offers.
- **What a customer is worth.**
  - A weekday coffee regular is worth about $2,100 against $133 to win one, if the ad won three.
  - The answer hangs on the retention guess.

People is now Part 8 and Planning and strategy Part 9; lesson addresses haven't changed. Customer lifetime value moved from Part 6's glossary to Part 7. 13 new terms and 8 new drills. Plan, sources and build notes are in `docs/CUSTOMERS-SALES.md`.

## 2026-12-04

### Mind map: lighter help, no Continue
- The help is a small **How to use** link beside Explore / Recall that opens a short note, in place of the full guide box, which was too much. The "study with Continue" line is gone from the map too.

### Fixed: every term tooltip popping up at once
- On the Explore tools (and anywhere a term sat inside a "How to use this" box), hovering the box opened the tooltip of every term in it at once. Now each term's tooltip opens only when you hover that term. The cause: the box and the term tooltips shared the same hover "group"; each tooltip now has its own.
- The month tooltips on the year charts got the same fix. `tests/tooltips.test.ts` stops it coming back.

### Header: Continue is out of the menu
- The ▶ Continue menu item is gone from every course's header: it crowded it. **Study** opens on the Continue box, and each course home still has its Continue button.

## 2026-12-03

### Mind map: four Parts, and Recall tests meanings
- Only the four teaching Parts now. The tool and reference pages that explain terms (Ratios, Tax losses, Deferred tax, US GAAP vs NZ and others) sit as lessons inside the Part their terms belong to, instead of as Parts of their own.
- Recall now tests what each term means, not just its name. Name the lesson's terms, then for each one say the meaning, show it, and mark Forgot or Got it. Each answer is saved as a flashcard review, so forgotten ones come back in Continue. Recalling a Part's lesson names is gone.

### Mind map: now a real map, with a dialog per term
- Rebuilt after the first look ("more like a simple list"). One Part at a time, chosen with chips: the Part branches into its lessons, and the chosen lesson into its terms, joined by curved lines. On a phone it's two columns.
- Tap a term: a small dialog with its one-line meaning and whether you've studied it, plus "Example and more" and "Open the lesson".
- Each lesson's one-line description shows under the map.
- Recall shows hidden items as "?" boxes until you reveal them.

### Mind map: a pilot in Accounting
- **`/accounting/map`** (menu: Mind map): every one of the 210 terms, under the lesson that teaches it, Part by Part. It's generated from the lessons and glossary, so it stays in sync by itself.
- **Explore:** open a Part, then a lesson, then tap a term to see its flashcard. A dot shows each term's state: not studied, learning or known. The page says plainly that looking isn't studying.
- **Recall:** pick a lesson and name its terms (or a Part and name its lessons) in your head. Then reveal them and mark each one Had it or Missed it. "Study the N you missed" opens those flashcards straight away.
- It's a test. Whether it goes to the other courses depends on whether Recall turns out useful (`docs/MIND-MAP.md`, section 6). The research verdict: just looking at a map is a weak way to study, and recalling from it is real retrieval practice but no better than flashcards. Its one extra is testing what belongs together.
- The Study page now accepts `?cards=` to study a chosen set of cards.

### Is it working? (study plan phase 3)
From `docs/STUDY-GUIDE.md` (L2–L4, L6, L7), in all five courses. Counting starts now, so the figures fill in as you study.
- **Your remembering rate:** Progress shows the share of due reviews you remembered over the last 30 days, with what it means. About 80–95% is healthy; the page says the usual 90% target is a convention, not a research result. Each review counts once a day, so a card repeated in a round isn't counted twice. Due missed drill questions count too.
- **It adjusts itself:** under 80% over two weeks, Continue takes at most 2 new items a round until it recovers. Over 95% for four weeks, rounds grow to 12 with more new items. The Continue box says when either happens, and why.
- **Still remembered after 1 week, 1 month and 3 months:** of the cards you first remembered that long ago, and were asked again at least that long after, how many were right the last time.
- **Weak spots fix themselves:** the weakest-topics list stays, and now says Continue already brings these back first.
- **A quiet tally per card:** under Progress, "Every card: right and wrong", sortable by most wrong or A–Z. It's never shown while you study.

### Study time goes further (study plan phase 2)
From `docs/STUDY-GUIDE.md` (E1–E7), in all five courses.
- **Skip what you know:** a new card you remember the first time comes back in 3 days, not tomorrow.
- **Three days right, then rarely:** a card remembered on three separate days, with no forgetting in between, jumps to 30 days, then 60. "Known" works as before.
- **Most at risk first** (from phase 1): reviews you've forgotten before, or that are long overdue, come first.
- **Mixed only where it helps:** once two or more Parts are started, Continue's sort-it and work-it-out questions come from a different Part each time. New terms aren't mixed.
- **Part check:** when you've opened every drill in a Part, the Study page offers 10 mixed questions from it, with no hints. 80% or more means ready to move on. Below that, it's offered again the next day.
- **Hints fade:** once a drill is mastered, its hints (typed-answer hints, and the amounts in a journal entry) sit behind a Hint button.
- **Why? questions:** two new drills ask for the reason, with the reasons as options: *Why debit or credit?* (Accounting) and *Why binding or persuasive?* (Law).
- How to study explains each of these.

### ▶ Continue: one button to study (study plan phase 1)
From `docs/STUDY-GUIDE.md` (F1–F5, L1, G1, K1, K4), in all five courses.
- **Continue** on the Study page, each course home and the menu (▶ Continue). One tap starts a round of about 10 items (about 5 minutes), chosen for you: reviews that are due first, the ones you're most likely to have forgotten first; then new cards, mixed with questions from drills in the Parts you've started. It replaces "Today's review".
- **Stop any time.** Every answer is saved as you give it, and so is your place in the round: Continue picks up from the same question, even after closing the tab.
- **Coming back after a break:** Continue never shows the whole pile. It says how many short rounds catch you up, takes the riskiest first, and holds back new cards until then.
- **Lessons feed the queue:** opening a lesson queues its cards (whatever their level) and its drills, so the next round starts with them.
- **End of a round:** one line of facts, such as "8 reviewed, 7 remembered · 2 new", then Another round or Done for now.
- **Two grades:** cards are marked **Forgot** or **Got it** (keys 1 and 2), instead of four. Half remembered counts as Forgot. Saved progress loads as before.
- **On phones**, a round, a card session or a drill brings the card to the top of the screen, under the header.
- **How to study** (`/<course>/study/how`): the study loop, four rules, and the research behind each part with an evidence badge and its sources.
- The streak counter is gone: the plan leaves out streak pressure, which has no learning evidence behind it.

### Flashcards: shorter, and the missing ones added (study plan phase 0)
From `docs/STUDY-GUIDE.md` (W1, W2, C1).
- **The card writing standard is now a test** (`tests/cards.test.ts`): a card's answer is at most 20 words, its example 25 and its common mistake 20. It covers every course, so new cards must pass too.
- **96 cards rewritten to fit** (Accounting 37, Finance 21, Law 17, Economics 14, Management 7). Nothing was lost: any detail cut from the front of a card moved into its **Full explanation**.
- **19 missing cards added**, each linked from the lesson that teaches it. Law: receivership, mediation, arbitration, "without prejudice", implied term, entire agreement clause, remoteness, mitigation, specific performance, injunction, intention to be legally bound, unconscionable conduct, contributory negligence, rent review, outgoings, make good, assignment of a lease, and perfected and unperfected security interests. Management: direct materials. Law now has 128 cards.
- **The other courses checked:** a scan of every bolded term in the Economics, Finance and Management lessons found no other real gaps.

### 🧹 Decorative emojis removed
The UI fix's second half (`docs/UI-FIX.md`, audit in `docs/EMOJI-AUDIT.md`, approved by the user).
- **Icons gone:** the icon on every Part, topic, tool, drill, glossary topic, menu section and course (about 700) is deleted from the data, so it can't creep back. Part numbers and titles do the job.
- **Labels cleaned:** "☕ At Kōwhai", "💡 Example", "🧠 Remember it", "⚠️ Common mistakes", "🎯 Practise this", the Accounting home's section badges, 🏪/🏢 on Finance's halves and ⚖️/🏢 on Law's groups (the words "Small business", "Markets" and "Every business" stay), and the 🎉/🏆 end-of-round faces. Flashcards no longer show emojis (study plan item K2).
- **Changed:** cycle step 11 marks an item that doesn't match with ✗ (was ⚑), the same mark used for wrong everywhere else. On the year-end checklist, "☕" and "⚖️" became the words "Kōwhai:" and "The law:".
- **Kept, because they mean something:** ✓ ✗, the 🟢🟡🔴 badge dots, the ☕ logo, controls (☰ ✕ ▶ ⏸ ⏩ ⬇ ⬆), ↩ on reverse cards, ★ Featured, ☐ checklist boxes, ™ and ® in the trade-marks lesson, and ⚠ on a ratio to watch.
- **Guard:** `tests/emoji.test.ts` fails if any other emoji appears in `app/`, `components/`, `data/` or `lib/`.

### 📐 Pages no longer jump in width

- **One page frame, like the one header.** Pages used four different widths (the glossaries, the exercises, course homes and Part pages were narrower than lessons), so the left edge moved as you went from page to page, and narrower pages didn't line up under the header. Every page now uses the same frame as the header (`PAGE` / `FRAME` in `lib/ui.ts`): the same width, side padding and top padding.
- **The scrollbar no longer shifts the page.** Its space is always reserved (`scrollbar-gutter: stable`), so short pages (no scrollbar) and long ones line up.
- **Checked:** the page heading's left edge measured on 20 pages of every kind is identical on all of them (desktop and phone), and nothing is wider than the screen. `tests/layout.test.ts` fails if a page sets its own width.

### 🧭 Navigation: section dropdowns, a course picker, and glossary topic tabs

- **One header for every course** (`components/CourseNav.tsx`, menus in `lib/courseMenus.ts`, built from each course's data so new topics appear by themselves). On wide screens, each section is a dropdown listing its Parts and their topics: Finance has 🧱 Foundations, 🏪 Small business and 🏢 Markets; Law has ⚖️ Every business and 🏢 Markets; Accounting has its Parts and 🔍 Explore the books; Economics and Management have their Parts. A ▾ beside the course name switches course. The old flat row of Part links (`components/NavLinks.tsx`) is gone.
- **On phones and tablets** the ☰ Menu opens full height below the header (the page behind stops scrolling): the courses as a row of chips, the course home, Study and Glossary, then each section with its Parts. Tap a Part to open its topics; the Part you're in starts open. Menu rows are about 48px tall, easy to tap. Menus close on Escape, on a tap outside, and when you go to another page.
- **Glossary topic tabs**: Economics, Management, Finance and Law listed every topic on one long page. They now share one component (`components/learn/TopicGlossary.tsx`) with a tab per topic under the search box, showing how many terms each has; searching still looks across every topic. Accounting's existing topic buttons got the same style. On phones the tabs are one row that scrolls sideways.
- **Count fix**: the Law deck has 110 terms (85 after phase 5), one more than the phase 5 and 6 notes said.

### ⚖️ Business law, phase 6: Parts 11–13 (IP, competition and privacy; insolvency and disputes; companies and markets law). The course is complete.

- **Part 11 · IP, competition and privacy** (5 topics): trade marks and passing off (registering "Kōwhai Café"; a copycat); copyright (music licences, commissioned menu photos, a contractor's website); competition law (why agreeing a $6 flat white with the café next door is a cartel, and a crime); the Privacy Act's principles (the loyalty list, CCTV, staff files; IPP 3A from 1 May 2026); and privacy breaches, with a **"Must we notify?" tool**.
- **Part 12 · Insolvency, debt recovery and disputes** (6 topics): getting paid and the statutory demand, using Kōwhai's real $920 debt from Pop-Up Events (under the $1,000 minimum); when a customer fails, with a **"Where does a creditor rank?" tool** whose starting figures give Kōwhai nothing, matching the Accounting course's write-off; voidable transactions (Allied Concrete v Meltzer); when Kōwhai can't pay (compromises, voluntary administration, directors' exposure); bankruptcy, the no asset procedure and debt repayment orders; and resolving disputes.
- **Part 13 · 🏢 Companies and markets law** (7 topics, optional): raising money from the public (PDS, the small-offer and wholesale exclusions, linked to Finance's $70,000 investor); continuous disclosure; insider trading and market manipulation; the Takeovers Code's 20% rule; mergers and clearance; overseas investment consent; large companies' reporting and audit.
- **Found while researching**: the Commerce Act's merger and market-power reform bill was reported back on 4 June 2026 but hasn't passed, so it's shown 🔴. The Takeovers Panel's own guidance still gives an old test for which companies the Code covers; the course follows the Act's current one (50+ shareholders and $30 million of assets or $15 million of revenue). The voidable-transaction period has been 6 months (2 years for related parties) since 16 May 2020.
- **The section checker reads schedules better**: a citation like "Schedule 1, clause 12" is matched to its clause, and provisions the legislation site's side menu leaves out (the Takeovers Code's rules) are checked from their own headings.
- **Sources**: 58 new section citations from 12 Acts and regulations, 2 cases, 7 guidance pages and the Commerce bill. `npm run law` checks 355 sections, all unchanged; `npm run law-links` passes 41 links, with the same 5 BAILII cases to check by hand.
- The deck: 110 terms, 35 drills. 463 tests.

### ⚖️ Business law, phase 5: Parts 9–10 (torts; leases, property and security)

- **Part 9 · Torts** (6 topics): negligence and what ACC leaves for the courts, with a **"Can they claim in negligence?" tool** (Donoghue v Stevenson; the Supreme Court's Grange decision); negligent advice; occupiers' liability (Occupiers' Liability Act 1962); nuisance and noise (Fearn v Tate Gallery; the RMA's noise duty); defamation and online reviews (truth, honest opinion, responsible communication from Christian v Bain, and the 2-year time limit); vicarious liability (Mohamud v Morrison).
- **Part 10 · Leases, property and security** (5 topics): commercial leases, using Kōwhai's real lease (Esplanade Properties, $3,000 a month, $6,000 bond, 6 years); unpaid rent, cancellation notices, relief and insured damage (Property Law Act ss 218–269); personal property securities and the PPSR (Harbour Bank's general security agreement); suppliers' retention of title, with a **"Who gets the goods?" tool** on PMSI super-priority; personal guarantees (the Supreme Court's Brougham v Regan on the writing rule).
- **Two 2026 changes found while researching**: Parliament barred tort claims for emissions-related climate change effects from 25 August 2026 (the Climate Change Response Act's new s 271), after the Supreme Court let Smith v Fonterra go to trial; it's used as an example of an Act overriding the common law. And the Planning Act 2026, replacing the RMA, has a noise duty (s 31) that isn't in force yet: shown 🔴, with the RMA's duty taught as current.
- **The section checker reads more versions.** An Act never reprinted online (the Occupiers' Liability Act 1962) or brand new shows no "Version as at" line; `npm run law` now reads the version from its PDF download label instead of skipping the check. That exposed exact version dates for two Acts added in phase 4, now recorded.
- **Sources**: 24 new sections from the Occupiers' Liability Act, the Defamation Act, the Limitation Act, the RMA, the Planning Act, the Climate Change Response Act, the Property Law Act and the Personal Property Securities Act; 7 cases; 2 guidance pages (the Companies Office's PPSR help centre and business.govt.nz). `npm run law` checks 300 sections, all unchanged; `npm run law-links` passes 31 links with 5 BAILII cases to check by hand.
- **Topic page footer**: it said every section was read on 2 December; it now shows `LAW_CHECKED`, the date `npm run law` last confirmed every section unchanged (3 December 2026).
- **Count fix**: the Law deck has had one more term than the docs said since phase 3 (54, not 53; 67, not 66).
- The deck: 85 terms, 31 drills. 461 tests.

### ⚖️ Business law, phase 4: Parts 7–8 (employment law; health, safety and accidents)

- **Part 7 · Employment law** (7 topics): employee or contractor, with the **2026 gateway test** and an **"Employee or contractor?" tool**, and the Supreme Court's Uber drivers decision ([2025] NZSC 162); employment agreements and 90-day trial periods; good faith; the minimum wage, deductions and rest breaks; holidays and leave; personal grievances and dismissal, with a **"Was the dismissal fair?" tool** covering the fair-process steps, trial periods and the new **$200,000** high-earner threshold; restraints and confidential information.
- **Part 8 · Health, safety and accidents** (5 topics): the PCBU's duty and "reasonably practicable"; officers' due diligence; notifiable events, with an **"Is it notifiable?" tool** using six café events; ACC and the bar on suing (and exemplary damages); offences and maximum fines.
- **Two Acts that have passed but aren't in force yet** are shown 🔴, with the date they start: the **Employment Leave Act 2026** (replaces the Holidays Act on 6 August 2028) and the **Health and Safety at Work Amendment Act 2026** (1 April 2027). Both were read on legislation.govt.nz. A source can now record `inForce`; the badge test lets it support a 🔴 claim and stops it supporting a 🟢 one.
- **The Employment Relations Amendment Act 2026** (in force 21 February 2026) is taught as current law: the gateway test, the high-earner threshold, and no remedies where the employee's contributing behaviour was serious misconduct.
- **Sources**: 37 new sections from the Employment Relations Act, the Wages Protection Act, the Minimum Wage Act, the Holidays Act, the Health and Safety at Work Act and its 2026 amendment, the Employment Leave Act and the Accident Compensation Act, plus four employment.govt.nz pages. `npm run law` checks 276 sections, all unchanged; `npm run law-links` passes 23 links with 4 BAILII cases to check by hand. WorkSafe's site returns a bot-check page, so it isn't used as a checked source.
- The deck: 67 terms, 27 drills. 459 tests.

## 2026-12-02

### ⚖️ Business law, phase 3: Parts 5–6 (contract problems and remedies; consumer law)

- **Part 5 · Contracts: terms, problems and remedies** (6 topics): how contracts are read (the Supreme Court's Firm PI 1 v Zurich, checked in the judgment) and entire agreement clauses; misrepresentation and mistake; cancelling a contract, with a **"Can we cancel?" tool** that follows the Contract and Commercial Law Act's test; damages and other remedies (Hadley v Baxendale); unfair contract terms, including small trade contracts up to $250,000 a year; and third parties.
- **Part 6 · Consumer law** (6 topics): misleading conduct (Kōwhai's menu claims); unsubstantiated claims, pricing, surcharges and unconscionable conduct; the consumer guarantees, with a **"What can the customer claim?" tool**; contracting out between businesses (Kōwhai's laptop versus its espresso machine); food law and Kōwhai's food control plan; and Commerce Commission enforcement.
- **The course's first 🔴 "under review" rule**: the Fair Trading Amendment Bill, reported back from select committee, would raise the maximum company fine from $600,000 to the greatest of $5 million, 3 times the gain, or the transaction's value. Read from the bill itself; the page says the current maximums apply until it's law.
- **Sources**: 43 new sections from the Contract and Commercial Law Act, the Fair Trading Act, the Consumer Guarantees Act and the Food Act; `npm run law` checks 244 sections, all unchanged, and `npm run law-links` passes 18 links with 4 BAILII cases to check by hand. The Commerce Commission, MBIE's main site and MPI block automated requests, so they aren't used as checked sources.
- **Study**: 13 new terms and 4 new drills (54 terms, 22 drills). 456 tests pass.
- **Fix**: two glossary definitions (contract, cancellation) showed raw `[[links]]` in the tool guides' "Words you'll meet" box. Fixed, and a test now stops links in short definitions.

### ⚖️ Business law, phase 2: Parts 3–4 (directors' duties; making contracts)

- **Part 3 · Directors' duties** (6 topics): who counts as a director, including shadow directors; good faith, proper purpose and conflicts of interest; reckless trading and new obligations, with the Supreme Court's **Debut Homes** (2020) and **Mainzeal** (2023, $39.8 million) decisions, each checked against the Court's own press summary; care, diligence and relying on advice; **dividends and the solvency test**, using Kōwhai's real $20,000 dividend from the year 2 books; and when directors are personally liable (guarantees, s 301 orders, the PAYE trust, health and safety officers).
- **Part 4 · Contracts: making them** (5 topics): what makes a contract; offer and acceptance (Boots; the Court of Appeal's Ngoi v Wen); consideration, intention and deeds (a Disputes Tribunal decision where a free promise of accounting work wasn't binding); minors, companies and the contracts that must be in writing; electronic contracts and signatures.
- **Three tools**: the solvency test for any size of dividend; "What am I liable for?"; and "Is it a contract?", each showing the sections behind its answer.
- **Sources**: 31 new sections from the Companies Act, the Health and Safety at Work Act, the Property Law Act, the Contract and Commercial Law Act and the Tax Administration Act, all read on legislation.govt.nz; `npm run law` now checks 201 sections, all unchanged. `npm run law-links` now reads PDF judgments (with pdftotext, which Git for Windows includes) and reports PDFs it couldn't read rather than passing them: 14 links pass, 3 BAILII cases to check by hand.
- **Study**: 15 new terms and 8 new drills (41 terms, 18 drills). 454 tests pass.

### ⚖️ Business law, phase 1: the course, plus Parts 1–2

The fifth course opens, with a rule of its own: **every law it states links to its official source**, so it can be checked.

- **The link rule, enforced.** Every rule cites its source: an Act's section on legislation.govt.nz (with its number, heading and anchor), a judgment, or a regulator's guidance. `tests/law-course.test.ts` fails the build if a source has no https link on an official site, an Act source lacks its section and heading, or a case or guidance page lacks the text the checker looks for. `npm run law` now checks the Law course's sections too (174 sections in 19 Acts, all unchanged and with the headings recorded), and the new `npm run law-links` loads every case and guidance link and confirms its text is there (8 of 8 pass). BAILII, which blocks automated access, isn't fetched: its two older cases (Salomon; Lee v Lee's Air Farming) are listed to check by hand, and the page says so.
- **Certainty badges.** 🟢 the Act says it plainly (must cite a section), 🟡 depends on the facts (must cite a case or official guidance), 🔴 under review (must cite a bill or announcement). Every topic has "When to get a lawyer", and the course says it's general information, not legal advice.
- **Part 1, The NZ legal system (5 topics):** where law comes from and how to read a section (Kōwhai's GST, s 8); courts and tribunals (the Disputes Tribunal's limit is now **$60,000**, raised from $30,000 in January 2026; District Court $350,000; the Employment Relations Authority; why an injured customer can't sue, ACC s 317); precedent; Te Tiriti o Waitangi (the Waitangi Tribunal, and trade marks derived from Māori signs); and limitation periods (6 years, late knowledge, the 15-year longstop, 90 days for a personal grievance).
- **Part 2, Business structures and companies (5 topics):** sole trader, partnership or company; separate legal personality and its limits (Salomon, Lee v Lee's Air Farming, Prest v Petrodel); the constitution and shareholders' votes (Aroha's 60% passes ordinary resolutions but not special ones: Ben's 40% blocks); shareholder agreements; and keeping a company in good standing.
- **Tools:** "Which court or tribunal?" and a deadline calculator, each ending at the sections that apply, with links.
- **Study:** its own deck (`law-study-v1`): 26 glossary terms and 10 drills, each explanation naming its section.
- Sources: 41 sections of 12 Acts (Legislation, GST, Disputes Tribunal, District Court, Senior Courts, Employment Relations, Accident Compensation, Limitation, Treaty of Waitangi, Trade Marks, Partnership Law and Companies Acts), each read on legislation.govt.nz on 2 December 2026; Courts of New Zealand, Disputes Tribunal, Waitangi Tribunal, business.govt.nz and Companies Register guidance; and three cases. Plan: Part 13 (companies and markets law) added. 452 tests.

### 💰 Business finance, phase 6: Parts 10–11 (capital structure and payout; risk management and derivatives)

14 more topics, so Finance now has 69 in eleven Parts, and the course is complete.

- **Part 10, Capital structure and payout (7 topics):** the cost of capital (Kōwhai's WACC is 12.56%, almost all its owners' required return); whether borrowing changes a firm's value (Modigliani–Miller); debt, tax and imputation (why NZ's imputation system removes most of the textbook tax advantage of debt for NZ shareholders: $1,000 of profit leaves an investor on 33% $670 whether paid as interest or as a fully imputed dividend); trade-off and pecking order; dividends and buybacks; Kōwhai's $20,000 dividend under the solvency test and imputation rules; and agency costs.
- **Part 11, Risk management and derivatives (7 topics):** the risks a business faces (hedging against speculating); forwards and futures (fixing the NZ-dollar cost of a US-dollar espresso machine); swaps; options and put–call parity; pricing options (a one-step binomial call worth $5.95, and Black–Scholes in words); whether hedging adds value; and insurance as a put option on disaster.
- **Tools:** Kōwhai's WACC (with a switch that makes owners want more as debt rises); company value against debt, with the tax advantage set for a US-style system or NZ imputation; the forward hedge on the machine; and option payoffs, including a protective put.
- **Study:** 22 more glossary terms (131 in all) in 2 new study topics, and 16 more drills (73 in all).
- Sources: OpenStax *Principles of Finance* (2.4, 17.1–17.5, 20.1–20.4), *Principles of Accounting* 14.2 and *Principles of Economics* 16.2; MIT OpenCourseWare 15.401 (Lo) on forwards, futures and options; the Income Tax Act 2007 ss OA 18, LE 1 and LE 3 and the Companies Act 1993 ss 4, 52 and 58–59; and, for the 🟡 and 🔴 claims, Graham & Harvey (2002), Krüger, Landier & Thesmar (2015), Myers (2001), Frank & Goyal (2009), Fama & French (2002), Twite (2001), Graham (2000), Brav, Graham, Harvey & Michaely (2005), Shleifer & Vishny (1997), Allayannis & Weston (2001), Jin & Jorion (2006) and Guay & Kothari (2003), each DOI checked on Crossref and its finding taken from the abstract or the authors' summary. 436 tests.

### 💰 Business finance, phase 5: Parts 8–9 (bonds and shares; portfolios, prices and market efficiency)

13 more topics, so Finance now has 55 in nine Parts; the 🏢 companies-and-markets half has begun.

- **Part 8, Bonds and shares (6 topics):** how financial markets work (primary and secondary, debt and equity, the NZX and KiwiSaver); bonds, price and yield; the yield curve and what an inverted one has signalled; default risk, credit ratings and spreads (Kōwhai's own spread over the term deposit); valuing shares (the Gordon growth model and P/E); and IPOs (underpricing and long-run underperformance).
- **Part 9, Portfolios, prices and market efficiency (7 topics):** portfolio theory and the efficient frontier; CAPM and beta, and the evidence that it predicts returns poorly; factor models (size, value, momentum); efficient markets; active or passive investing and what fees cost; behavioural finance (overconfidence, the disposition effect, herding); and how to judge an investment pitch, from the FMA's scam guidance.
- **Tools:** a bond's price at every market yield, for any coupon and maturity, against a 2-year bond; and every mix of US shares and bonds from their 1928–2025 record, with the efficient frontier. Their correlation over the period was only 0.02, so the least-risk mix (about 14% shares) was less risky than bonds alone.
- **Study:** 28 more glossary terms (109 in all) in 2 new study topics, and 13 more drills (57 in all).
- Sources: OpenStax *Principles of Finance* (1.5, 1.7, 10.1–10.4, 11.2, 11.5, 15.2–15.4) and *Introduction to Business* 16.6; Markowitz (1952); the FMA's scam basics and the Financial Markets Conduct Act; and, for the 🟡 and 🔴 claims, Estrella & Mishkin (1998), Ritter (1991), Ritter & Welch (2002), Fama & French (1992, 2004, 2010), Jegadeesh & Titman (1993), Lakonishok, Shleifer & Vishny (1994), McLean & Pontiff (2016), Malkiel (2003), Shiller (2003), Carhart (1997), Barber & Odean (2000) and Odean (1998), each DOI checked on Crossref and its finding taken from the abstract. 436 tests.

### 💰 Business finance, phase 4: Part 7 (valuing, buying and selling a small business)

6 more topics, so Finance now has 42 in seven Parts, and the 🏪 small-business half is complete.

- **Part 7 (6 topics):** three ways to value a business (assets, a multiple of profit, discounted cash flow); normalising profit (Ben and Aroha's work at market pay, one-offs and interest out); what Kōwhai is worth; goodwill and what a buyer really pays for; due diligence and deal terms (earn-outs, vendor finance, restraints of trade); and selling, tax and succession (share sale against asset sale).
- **Tool:** Kōwhai valued three ways, with the market salary, multiple, required return, growth and lease renewal on sliders. At the end of year 2 the café is worth about $223,000 by a 3× multiple and $244,000 by DCF if the lease is renewed ($155,000 if not), against $21,000 for its assets; the shares, with the cash, about $354,000.
- **Figures:** from the year 2 books; market pay, resale values, the multiple, the required return and the renewal are assumed and labelled.
- **NZ tax on a sale**, from the Income Tax Act and IRD's guidance: depreciation recovered on equipment (including Investment Boost), goodwill not depreciable and generally not taxed (except goodwill tied to a lease, which usually is), restrictive covenant payments, the purchase price allocation rules, and GST zero-rated on a going concern.
- **Study:** 13 more glossary terms (81 in all) and 7 more drills (44 in all).
- Sources: OpenStax *Principles of Finance*, *Principles of Accounting* and *Introduction to Business*; the Income Tax Act 2007 and GST Act 1985; Inland Revenue; and Koeplin, Sarin & Shapiro (2000) for the 🟡 claim on private company multiples. 436 tests.

### 💰 Business finance, phase 3: Parts 5–6 (cash; lease or buy and raising money)

11 more topics, so Finance now has 36 in six Parts; 4 more have a tool. The small-business half now runs from borrowing through to the year-3 decision on funding the second site.

- **Part 5, Cash and working capital (6 topics):** why profit isn't cash (Kōwhai's year 2: $51,213 of profit, the bank up $68,999, reconciled line by line); the cash conversion cycle (Kōwhai's is about −20 days: suppliers fund it); trade credit and what skipping an early-payment discount really costs (2/10 net 30 is about 37% a year); how growth eats cash (the second site's first year, month by month); tax and GST timing (every payment to IRD in year 2, with its date); and what to do with surplus cash.
- **Part 6, Lease or buy, and raising money (5 topics):** lease or buy for the next espresso machine (after tax, discounted at the cost of borrowing); the premises lease as a commitment ($216,000 of rent, about $153,000 in today's dollars); owners' money, debt or a new shareholder; angels, venture capital and crowdfunding, with the NZ rules on offering shares; and funding the second site: four plans tested against a cash buffer, the bank's covenants and what Ben and Aroha keep.
- **4 tools:** the cash conversion cycle (Kōwhai against a catering business); the second site's first-year cash against an overdraft limit; lease or buy; and the four funding plans, with a bad year and lower sales.
- **Figures:** year 2's from the books; the lease, investor and plan terms are assumed and labelled. The planned "government support" topic was left out: the schemes change too often to keep checked.
- **Study:** 18 more glossary terms (68 in all) and 12 more drills (37 in all).
- Sources: OpenStax *Principles of Finance*, *Introduction to Business* and *Entrepreneurship*; the GST Act 1985, Income Tax Act 2007 (RC 9, FA 6), Companies Act 1993 (ss 4, 52) and Financial Markets Conduct Act 2013 Schedule 1; and three studies for the 🟡 claims (Berger & Udell 1998; Kerr, Lerner & Schoar 2014; Mollick 2014). 436 tests.

### 💰 Business finance, phase 2: Parts 3–4 (risk and return; borrowing)

10 more topics, so Finance now has 25 in four Parts; 5 more have a tool.

- **Part 3, Risk and return (4 topics):** measuring return and risk (average, standard deviation, compound average); a century of US returns from shares, bonds and cash, 1928–2025; diversification (specific against market risk, and why it helps less in a crash); and what return Ben and Aroha should want from Kōwhai, built up from the term deposit rate plus premiums for risk.
- **Part 4, Borrowing (6 topics):** how banks decide (the five Cs, applied to Harbour Bank's loan); security, personal guarantees and the PPSR (what Ben and Aroha signed); six kinds of business borrowing and what each really costs; fixed or floating; covenants, interest cover and gearing; and the after-tax cost of interest.
- **5 tools:** what $1 grew to over any run of years; risk against the number of holdings; the owners' required return and the second site's NPV at it; six ways to borrow $20,000 compared on their true yearly cost; and Kōwhai's covenant tests as it borrows more or has a bad year.
- **Figures:** US yearly returns from Damodaran's NYU table (shares averaged 11.9% a year with a standard deviation of 19.4%; cash 3.4%). Kōwhai's year 1 interest cover is 17.1× and its debt-to-equity 0.28, from the books (tested). Borrowing $150,000 more for the second site would pass an example interest-cover test but fail a debt-to-equity limit, which sets up Part 6. Offers and covenants are assumed and labelled.
- **Study:** 23 more glossary terms (50 in all) and 11 more drills (25 in all).
- Sources: OpenStax *Principles of Finance* and *Introduction to Business*; the Personal Property Securities Act 1999, Property Law Act 2007 s 27 and Income Tax Act 2007 s DB 7; and five studies for the 🟡 claims (Fama & French 2002; Statman 1987; Longin & Solnik 2001; Moskowitz & Vissing-Jørgensen 2002; Campbell & Cocco 2003). 436 tests.

### 💰 Business finance, phase 1: the course, plus Parts 1–2

The fourth course opens at `/finance`. Its home groups the Parts into 🧱 Foundations, 🏪 finance for a small business and 🏢 companies and markets, and says that a small-business owner needs Parts 1–7. Parts 3–11 are listed as on the way.

- **Part 1, Money over time (7 topics):** why a dollar today beats a dollar later, simple and compound interest, present and future value, annuities and perpetuities, Kōwhai's loan payment by payment, stated and effective rates (and why a "flat" rate misleads), inflation and real rates.
- **Part 2, Is it worth it? (8 topics):** payback, NPV, IRR (and when it has two answers), choosing between projects (different sizes, different lives, limited money), which cash flows count, sensitivity and break-even, real options (the value of waiting), and how firms really decide (Graham & Harvey's survey).
- **9 tools:** compound against simple interest, a time-value timeline, Kōwhai's loan year by year, four ways to borrow $10,000 compared, payback (plain and discounted), NPV with each year discounted, the NPV profile and IRR, two projects' profiles crossing, and a tornado chart.
- **Kōwhai's figures:** the loan schedule matches the books (payment $1,025.83; interest $3,928.47 in year 1 and $3,187.60 in year 2) and the term deposit's interest is the books' $369.86, all tested. The second site, from Management's growth option, is worked through as yearly cash flows after tax: NPV $75,650 at a 12% required return (assumed forecasts, labelled).
- **Study:** a finance glossary of 27 terms (linking to Accounting, Economics and Management terms instead of repeating them) and 14 drills with worked answers, saved separately (`fin-study-v1`).
- Every claim has a badge: 🟢 from OpenStax *Principles of Finance* and *Managerial Accounting* (or Brealey, Myers & Allen for real options), 🟡 from Graham & Harvey (2001). 431 tests.

### 🐛 Management header fixed

- Adding "8 · Strategy" made the Management nav wrap onto a second line on wide screens. Part 6's nav label is now "6 · KPIs", and nav links in every course have slightly less padding and never break mid-label, so the row fits on one line from 1280px up (checked at 1280 and 1536px, Management and Economics).

### 🧭 Management, phase 5: Part 8 (planning and strategy). The course is complete

9 more topics, so Management now has 57 in eight Parts; 5 have a tool.

- **Mission, goals and plans** (🟢 / 🟡): how a mission, goals, plans and measures connect, with Kōwhai's plan for year 3. A meta-analysis (Brinckmann et al., 2010) finds business planning helps small firms, but modestly, and less for brand-new ones.
- **The business model** (🟢): Kōwhai on one page, and the two weak points it shows (the lease, and Mia's skill on the machine).
- **Competitive strategy** (🟢 / 🔴): Porter's cost, difference and focus. His claim that firms "stuck in the middle" do worse wasn't supported when the studies were combined (Campbell-Hunt, 2000).
- **The five forces** (🟢): a tool rates Kōwhai's street on each force, against the only café in a small town; links to Economics' market structures.
- **SWOT and other frameworks** (🔴): a study of company SWOTs found long, vague lists nobody used (Hill & Westbrook, 1997). Shows how to do a short one with actions, owners and dates.
- **Growth** (🟢): a tool for more catering, wholesale baking and a second site, each with its break-even, payback and result at half the forecast. Catering pays back in about 1.4 years; wholesale baking loses money at its forecast; the second site needs 78% of its hoped-for sales just to break even.
- **Risk and scenarios** (🟢): three year-3 scenarios from year 2's actual books (sales $470,400, a 68.7% margin, $251,386 of fixed costs, profit $72,111), and a risk register sorted by score. The busy year earns slightly less than the steady one, because the extra sales need another barista.
- **Why small businesses fail (and survive)** (🟡): Stats NZ's survival rates (business demography at February 2025, Table 11). Of NZ businesses born in 2015, 44% were operating after five years and 27% after ten; hospitality 40% and 23%. And closing isn't always failing (Headd, 2003).
- **How to spot a management fad** (🟡): six checks for any new idea, tried in a tool on four examples. Firms associated with popular techniques were more admired and paid their bosses more, but didn't perform better (Staw & Epstein, 2000).
- 11 glossary terms (106 in all, in a new "Planning and strategy" study topic) and 8 drills (52 in all): mission, goal, plan or measure; which box of the business model; cost, difference or focus; which force; which check fails; a scenario's profit; a growth option; and survival rates.
- Every DOI was checked to resolve, and the Stats NZ figures were read from Stats NZ's own workbook. 414 tests.

### 🧭 Management, phase 4: Parts 6–7 (measuring performance; people)

13 more topics, each with an evidence badge, "Where this technique breaks", common mistakes and drills; 7 with a tool.

- **Part 6 · Measuring performance** (6 topics):
  - **Choosing KPIs:** a weekly dashboard from Kōwhai's books, month by month, with leading measures (customers a day, average spend, sales per labour hour) and lagging ones (sales, purchases %, wage %, prime cost).
  - **The café KPIs:** prime cost is 68.6% of sales with the owners' salaries and 48.2% without. A tool moves food and wage cost and shows the profit; at the books' figures it adds back to year 1's $63,331 exactly.
  - **Benchmarking:** against your past, the budget and other cafés, and why definitions matter.
  - **Goodhart's law:** five targets, each hit honestly and by gaming, and the paired measure that catches it. One lost regular (about $975 of contribution a year) costs more than five weeks of the wages saved by cutting the 8am barista.
  - **Balanced scorecard** (🟡: the bank branch study, the abandoned scorecard, the 20-year review).
  - **Customer measures:** reviews (🟡, Luca's Yelp study) and NPS (🔴: the "one number" claim didn't replicate).
- **Part 7 · People** (7 topics):
  - **The cost of turnover:** replacing Leo costs about $2,760, 14% of his year's pay, close to the 16% the review found for lower-paid jobs; a $1 an hour rise would cost about $920 a year.
  - **Hiring:** five methods' predictive validity, 1998 against the 2022 revision (structured interviews top at .42; unstructured chats .19).
  - **Training:** six hours on milk pays back in about 15 weeks; less if the barista leaves early.
  - **Pay and incentives** (Safelite's piece rates, the day-care fine, tips), **goals and feedback** (feedback made performance worse in over a third of studies), **what managers actually do** (the World Management Survey and the Indian textile experiment), and **popular theories with weak evidence** (🔴 Maslow, Herzberg and personality type tests).
- 20 glossary terms and 9 drills; the study deck now covers Parts 1–7.

### 🧭 Management, phase 3: Part 5 (operations: rosters, queues and stock)

8 more topics, each with an evidence badge, a tool, "Where this technique breaks", common mistakes and drills.

- **Forecasting demand:** Kōwhai's sales hour by hour on an average weekday or weekend day of any month. The shape of the day is assumed, but every month adds up exactly to the books (December: 23 weekdays × $1,264 + 8 weekend days × $1,867 = $44,000).
- **Rosters and labour cost:** a roster builder. Add or remove a person in any hour and watch the wage cost % and sales per labour hour. A December weekday needs 15 person-hours (about 32% of sales); in July the rule asks for about 16 fewer hours a week than the books show, because Mia's 40 hours are fixed. NZ rest and meal breaks and public holiday pay are stated briefly, checked against the Employment Relations Act (s 69ZD) and the Holidays Act (ss 50 and 56).
- **Stable schedules** (🟡): the randomised Gap experiment, where more stable shifts raised sales 7% and productivity 5%.
- **Capacity and queues:** wait against arrivals for one, two or three baristas, and Little's law. At December's 8am burst, one barista means a 28-minute average wait; two bring it under half a minute.
- **Stock:** four weeks of milk at any par level (par 90 runs short; par 100 never does and wastes 7 litres; par 120 wastes 71), and the EOQ for takeaway cups (about 6,000 an order).
- **Waste and stock control:** year 1's beans from the books: $37,935 used against $34,398 the drinks needed, a 9.3% gap, close to the 10% the recipe cards allow. Plus a week's count to try.
- **Suppliers:** turning down 2% for paying 28 days early is borrowing at 26.6% a year, against the loan's rate; and the cost of running out of milk in the rush.
- **Lean** (🟡): the order-to-cup process (41% of the wait adds value), with the Indian textile experiment, the lean-in-healthcare review, and the two surgical checklist studies that disagree.
- 18 glossary terms and 9 drills; the study deck's Part filter now covers Parts 1–5. Sources can now be an Act (a new `law` kind) for 🟢 legal rules.

## 2026-12-01

### 🧭 Management, phase 2: Parts 3–4 (decisions, budgets and variances)

14 more topics, each with an evidence badge, a tool, "Where this technique breaks", common mistakes and drills.

- **Part 3 · Break-even and short-term decisions** (7 topics):
  - **Cost–volume–profit:** Kōwhai's year 1 break-even is $352,034 (fixed costs ÷ its 69.4% margin). A CVP chart lets you change the fixed costs, the margin and the sales.
  - **The sales mix:** drinks, food and catering margins, weighted; more food raises break-even.
  - **Margin of safety (20.5%) and operating leverage (4.88):** Kōwhai's profit against a coffee stall's as sales rise and fall.
  - **A special order:** 200 flat whites for a conference "lose" $1.24 a cup at full cost but add $317 counting only what changes.
  - **Make or buy:** baking the banana bread saves $80 a week if Mia's hours are spare, but costs more if they're paid extra.
  - **Keep or drop:** a product report says the pies lose $8.53 a day, but dropping them would cut profit by about $50 a day.
  - **The bottleneck:** per minute of espresso machine time, the long black earns most and the mocha least.
- **Part 4 · Budgets and control** (7 topics):
  - **The master budget,** from Kōwhai's real year 2 budget, with a sales growth slider.
  - **Incremental, zero-based and rolling budgets** (🟡 for the survey evidence).
  - **Flexible budgets:** year 2 static against flexed.
  - **A variance waterfall** from year 2's budgeted profit ($80,021) to actual ($72,111): volume +$3,106, shareholder salaries −$10,000 and the rest. The steps add up exactly.
  - **Standard costing:** Southern Roasters' price and usage variances on green beans.
  - **The human side of budgets:** slack, gaming, participation and goal-setting, with 🟡 badges citing a meta-analysis and a review.
  - **Beyond Budgeting (🔴):** surveys find most firms keep their budgets.
- **Glossary and study:** 22 new terms (57 in all), linking to Accounting's break-even, budget, variance and flexible budget terms rather than repeating them. 12 new drills (26 in all), and the study deck's Part filter covers Parts 1–4.
- **Sources:** new OpenStax sections (3.2–3.5, 7.1–7.5, 8.1–8.5, 10.2–10.6), Drury, Libby & Lindsay (2010), Derfuss (2016), Locke & Latham (2002), plus Ordóñez et al. (2009), Jensen (2003) and Hope & Fraser (2003) as originals. All were checked on 1 December 2026.

**Checks:** 401 tests (new: CVP, the sales mix reconciling to the books, each decision's answer, the waterfall adding up to actual profit, flexing only variable lines, and the variances). The build checked 6,891 links in 256 pages, none broken; no page scrolls sideways at 390px.

### 🧭 Management, phase 1: the course opens with Parts 1–2

The third course, **Management** (*How do we run it well, day to day?*), is live with its first two Parts, 13 topics in all. Every topic has the idea, a Kōwhai example, a "Try it" tool, a **Where this technique breaks** box, common mistakes and drills, plus an **evidence badge**: 🟢 standard technique (a textbook), 🟡 works with caveats or 🔴 contested (each citing a study or review).

- **Part 1 · The manager's numbers** (6 topics): management vs financial accounting, how costs behave, the high-low method, contribution, direct and indirect costs, relevant costs. Tools: sort Kōwhai's ten costs by behaviour; split its monthly staff cost with the high-low line (and the best-fit line); its year 1 P&L in the usual and contribution layouts; mark the relevant costs of a Saturday catering job.
- **Part 2 · Costing and pricing** (7 topics): recipe costing, overheads and activity-based costing, job and process costing, pricing methods, menu engineering, discounts, delivery app commissions. Tools: a recipe card for every menu item; Southern Roasters' coffees costed with one overhead rate vs ABC (single origin turns from profit to a $1.46/kg loss); a job cost sheet for the Tūī Consulting breakfast; three ways to price a new iced latte; Kōwhai's menu matrix; the extra sales a discount needs; a sandwich at the counter vs through an app.
- **Kōwhai's real figures:** the P&L, monthly staff cost (from the year 1 pay runs), supplier prices (from the April invoices) and pay rates all come from the books, and tests check each one. The 13-item menu is assumed, set so an average day adds up to the year's sales and cost of sales.
- A Management glossary (35 terms, linking to Accounting and Economics terms rather than repeating them) and its own study deck: flashcards and 14 drills, saved separately (`mgmt-study-v1`).
- Parts 3–8 are listed on the home page as "On the way".

**Checks:** 391 tests (new: every quoted figure against the books, the costing maths, the badge rule, glossary and drill rules). The build checked 6,348 links in 240 pages, none broken; no page scrolls sideways at 390px.

### 🔬 Economics: "one event, every lens"

The plan's optional extra, now on **How to read an economics argument online** (Part 8) as its "Try it" tool.
- Pick an event (**the 2008 financial crisis**, **the 2021–23 inflation**, or **a 10% rise in the minimum wage**) and see all nine schools side by side: why it happened, and what to do, each put as its supporters would. Each card links to that school's page.
- A green box above the cards says what most of them (and the evidence) agree on, linking to the Part 6 or 7 topic that teaches it.
- **Hide the names: guess the school** shuffles the cards and hides who said what; match each view to its school and see your score.
- The views are each school's own case, not agreed facts, so they carry no badges; the page says so under the cards. Data in `data/economics/lenses.ts`.

**Checks:** 369 tests (new: every event has all nine schools' views, each school has a page, and the evidence link works). The build checked 5,854 links in 222 pages, none broken.

### 🔬 Economics for business: Part 8 (schools of thought), so the course is complete

Phase 5 of `docs/ECONOMICS.md`: 11 more pages, so the course now has 72 in eight Parts.
- **Part 8 · Schools of thought**: a short, fair page each for the mainstream (and how it came together), Keynesian, monetarist, post-Keynesian, Austrian, MMT, Marxian, behavioural and institutional economics, plus the classical economists (Smith, Ricardo, Mill) as history and **how to read an economics argument online** (six checks, and the common strawmen in both directions).
- Every school page follows one shape: core ideas, key thinkers and texts, how it sees markets, money, the cycle and government; one event through its lens (2008, the 1970s, 2020–23, a minimum wage rise, North and South Korea); **what's now in the consensus**, in a green box linking to the topic that teaches it in full; and what held up, what didn't, and its strongest critics.
- The course home no longer has an "On the way" box.

**Badges and sources (checked 1 December 2026).** The claims on each page are about what's agreed: the ideas each school gave the mainstream (🟢, textbook sources), and 🟡 for Blanchard (2018) on the post-2008 critique of mainstream macro, Friedman & Kuttner (1992) on why money-supply targets were dropped, Karabarbounis & Neiman (2014) on labour's falling share of income, Gordon & Dahl (2013) on economists agreeing far more than headlines suggest (with no liberal and conservative camps), and the earlier surveys and studies on credit booms, MMT, stimulus, nudges and institutions. The schools' own distinctive claims are set out in their own terms and judged in the "what held up" box, rather than each given a badge.

**Study:** 22 new glossary terms (188 in all, in a new study topic) and 3 new drills (63 in all): which school said it, what made it into the mainstream, and spot the problem in an economics argument. The header now links Part 8.

**Checks:** 368 tests (new: every school page credits at least one consensus idea, every link goes to a real Part 1–7 topic, and every absorbed idea in the plan's table is linked from its school's page); the build checks 5,844 internal links in 222 pages with none broken; no sideways scrolling at phone width on the 15 new or changed pages (the check caught the consensus box's links, now allowed to wrap).

### 🔬 Economics for business: Part 7 (the whole economy)

Phase 4 of `docs/ECONOMICS.md`: 15 more topics, so the course now has 61 in seven Parts.
- **Part 7 · The whole economy**: GDP (what's counted and what isn't), unemployment and its kinds, inflation and the CPI, the business cycle, aggregate demand and supply, **the three-equation model** (how central banks think), **money and banks** (banks create money when they lend), the Reserve Bank and the OCR, central bank independence and credibility, government spending and the multiplier, government debt (with MMT and its critics), what caused the 2021–23 inflation, financial crises (Minsky and 2008), exchange rates, and growth (capital, technology, institutions). The ideas other schools contributed to the consensus are credited where they're taught.

**Four new interactives:**
- *Demand and supply shocks*: shift aggregate demand or supply and see output and prices, in the short run and the long run;
- *Run the central bank*: inflation has jumped to 5%; set the policy rate each year and bring it back to 2% (or hold the old rate and watch it spiral);
- *Kōwhai's loan as T-accounts*: the bank's and the café's balance sheets as the loan is made, spent and repaid (money created, moved, destroyed), with "Where this model breaks" on the money multiplier;
- *Imported beans and the dollar*: move the NZ dollar and see what green beans cost a roaster, and the beans in each cup.

**Badges and sources (checked 1 December 2026).** 🔴 the size of the fiscal multiplier (Ramey 2019: most averages 0.6–1), whether high debt slows growth (Reinhart & Rogoff 2010, and the 2014 critique by Herndon, Ash & Pollin), how cheap debt is when rates are low (Blanchard 2019), and how much profits drove inflation (an IMF study attributing about 45% of euro area inflation in 2022–23 to profits, and its critics). 🟡 a flat Phillips curve (Hazell et al. 2022), the money multiplier's backwards causation (Bank of England 2014), policy lags of about two years (Havránek & Rusnák 2013), central bank independence (Alesina & Summers 1993), stimulus in a slump (the Clark Center's 2014 survey: 97% agreed), MMT (the 2019 survey: 100% rejected "should not worry about deficits", with MMT economists' reply), the causes of the 2021–23 inflation (Bernanke & Blanchard), credit booms and crises (Schularick & Taylor 2012), slow purchasing-power parity (Rogoff 1996) and institutions (Acemoglu, Johnson & Robinson 2001). NZ facts: the Reserve Bank's price-stability objective from the Reserve Bank of New Zealand Act 2021 (read on legislation.govt.nz), the 1–3% target, Stats NZ's 3.7% inflation and 5.7% unemployment for the September 2026 quarter, and 7.3% inflation in the year to June 2022. No current OCR is quoted, because the Reserve Bank's site can't be read automatically to check it: the OCR example uses an assumed 0.5-point rise on Kōwhai's real $50,000 loan at 8.5%.

**Study:** 45 new glossary terms (166 in all, in 3 new study topics) and 15 new drills (60 in all), including real growth, the unemployment rate, inflation from the CPI, the real interest rate, money created or destroyed, the multiplier, debt as a share of GDP, a bank's leverage and the rule of 70. The header now links Part 7.

**Checks:** 366 tests (new: the AD–AS shocks move output and prices as described, the simulator's rule brings 5% inflation back to 2% and holding 3% makes it spiral, every T-account balances at every step of the loan, the bean prices, and the worked and NZ figures the pages quote, including Kōwhai's loan repayment); the build checks 5,230 internal links in 210 pages with none broken; no sideways scrolling at phone width on the 19 new or changed pages.

### 🔬 Economics for business: Part 6 (labour, inequality and market failure)

Phase 3 of `docs/ECONOMICS.md`: 9 more topics, so the course now has 46 in six Parts.
- **Part 6 · Labour, inequality and market failure**: labour demand and supply (hiring for Kōwhai's morning rush by the value of each extra barista), employers with power over wages (monopsony), **the minimum wage** (🔴: each view with its evidence, and New Zealand's own), human capital and education, inequality (how it's measured, and why it rose), externalities (and Kōwhai's late-night neighbour), fixing them with a tax, a cap or rules (with New Zealand's emissions trading scheme), public goods and the commons, and government failure.

**Four new interactives:**
- *The market for baristas*: shift labour demand and supply and watch the wage;
- *A minimum wage, two ways*: many employers or one big one; drag the minimum up and see employment fall, or rise and then fall;
- *A dye works upstream*: the harm it ignores and the deadweight loss, then a tax per batch or a cap with permits (the right tax and the matching cap give the same result);
- *The street's shared fund*: a four-café public goods game, with or without fines for free-riders.

**Badges and sources (checked 1 December 2026).** 🔴 how much moderate minimum wage rises cost in jobs: Neumark & Shirley (2022) find mostly negative estimates, Card & Krueger (1994) and Cengiz et al. (2019) little or none, and the Clark Center's panel split (2015: 34% agreed a $15 US minimum would substantially lower low-wage employment, 37% uncertain, 29% disagreed; 2021: 50% agreed a $15 federal minimum would lower employment in many states, 16% disagreed). 🟡 employers' wage-setting power (Manning 2021), New Zealand's 2001 youth minimum wage reform (Hyslop & Stillman 2007), the causes of rising inequality (the Clark Center's 2012 survey, 88% agreeing technology is a leading cause; Hoffmann, Lee & Lemieux 2020), the right carbon price (the 2017 Stern–Stiglitz commission), and government failure (Dal Bó 2006). A carbon price as the efficient tool is 🟢, with the Clark Center's 2012 carbon tax survey (98% agreeing). NZ facts: the minimum wage ($23.95 from 1 April 2026, from the rates file) and the NZ ETS (about 40% of emissions priced, agriculture excluded, one NZU per tonne, per the Climate Change Commission). MBIE's minimum wage reviews are mentioned but not quoted, as its site couldn't be read to check their estimates.

**Study:** 29 new glossary terms (121 in all, in 3 new study topics) and 12 new drills (45 in all), including how many baristas to hire, a minimum wage under each model, a monopsony's wage and jobs, income shares, the deadweight loss of an externality, and a permit's price under a cap. The header now links Part 6.

**Checks:** 361 tests (new: Kōwhai's rush needs four baristas, the barista market's figures under each model, a minimum wage raises monopsony employment up to the competitive wage and lowers it after, the right tax or matching cap removes the deadweight loss, the public goods game behaves as described, and the NZ figures the pages quote match the rates file and the books); the build checks 4,427 internal links in 194 pages with none broken; no sideways scrolling at phone width on the 13 new or changed pages.

### 🔬 Economics for business: Parts 4–5 (behaviour, information, market structures and strategy)

Phase 2 of `docs/ECONOMICS.md`: 13 more topics, so the course now has 37 in five Parts.
- **Part 4 · Behaviour and information** (6 topics): how real people decide (anchoring, loss aversion, defaults, present bias, mental accounting, and which effects hold up), choice architecture and nudges (with KiwiSaver's automatic enrolment), adverse selection, moral hazard, signalling and screening, principal and agent.
- **Part 5 · Market structures and strategy** (7): perfect competition (with a long "Where this model breaks"), monopoly, monopolistic competition (cafés themselves), oligopoly and game theory (with the Commerce Commission's grocery and fuel studies), price discrimination, platforms and network effects, competition policy.

**Three new interactives:**
- *The market for lemons*: second-hand espresso machines, round by round, as the good ones leave, and then with an independent inspection;
- *The only café at a ski field*: monopoly vs many cafés on one graph, with buyers' surplus, profit and the deadweight loss shaded;
- *The café pricing game*: a payoff matrix played once (find the dominant strategy) or for 10 weeks against a rival's strategy (tit for tat, grim trigger, always full price, always discount).

**Badges and sources (checked 1 December 2026).** The 🟡 claims: how reliable some behavioural findings are (Ruggeri et al. 2020 found the prospect-theory results replicate across 19 countries; Frederick, Lee & Baskin 2014 found the decoy effect mostly vanishes with real products), how big nudges are at scale (DellaVigna & Linos 2022: 1.4 percentage points across 126 nudge-unit trials), whether platform dominance lasts (Rysman 2009), and how strict competition enforcement should be (Shapiro 2018, Syverson 2019, the Commerce Commission's grocery study). Defaults are 🟢, with Madrian & Shea (2001): automatic enrolment took retirement-plan membership of new staff from about 37% to 86%. NZ facts: KiwiSaver's opt-out window (day 14 to day 56, per IRD) and the criminal cartel offence (from 8 April 2021).

**Study:** 33 new glossary terms (92 in all, in 4 new study topics) and 10 new drills (33 in all), including monopoly price and deadweight loss, a dominant-strategy question built from a fresh payoff matrix each time, and setting a student price. The header now links Parts 4 and 5.

**Checks:** 355 tests (new: the lemons market unravels to where it settles, monopoly's areas add up and MR = MC, the student-price example's figures, the café game is a prisoner's dilemma with one Nash equilibrium, and the rival strategies behave as described); the build checks 3,989 internal links with none broken; no sideways scrolling at phone width on the 18 new or changed pages.

### 🔬 Economics for business: Parts 1–3 are live

The second course is open at `/economics`, chosen from the home page. Phase 1 of `docs/ECONOMICS.md`: the core of microeconomics, 24 topics in three Parts.
- **Part 1 · Thinking like an economist** (6 topics): opportunity cost, the margin, incentives, models and evidence, positive vs normative, and how the consensus badges work.
- **Part 2 · Markets** (10): demand, supply, equilibrium, prices as signals, elasticity of demand and of supply, surplus, who pays a tax, price ceilings and floors, trade and tariffs.
- **Part 3 · Firms** (8): production and diminishing returns, costs, economies of scale, accounting vs economic profit, MR = MC, sunk costs, make or buy, entry and exit.

Every topic page has the same shape: the consensus badges, the idea, a worked example, an interactive (with a "New here?" guide), "Where this model breaks", common mistakes, and drills to practise.

**Consensus badges with sources.** Each claim carries 🟢 settled, 🟡 mostly agreed or 🔴 contested, and every badge cites its source; a test enforces the rule (🟢 needs a textbook, 🟡/🔴 an economist survey, review or study). Checked 1 December 2026:
- textbook sections against CORE Econ's *The Economy 2.0: Microeconomics* contents (plus Mankiw for a few standard points);
- the Clark Center Forum surveys from each survey's own page (rent control 2012, price gouging 2012, free trade 2012, steel and aluminium tariffs 2018), quoting the confidence-weighted results;
- Diamond, McQuade & Qian (2019) on San Francisco rent control; Autor, Dorn & Hanson (2016) on the China shock; Syverson (2019) on market power; Gneezy & Rustichini (2000) on a fine that backfired.

Phase 1's claims are 🟢 and 🟡; the genuinely contested topics (the minimum wage, the multiplier, government debt) come in Parts 6 and 7.

**The graph engine and interactives.** A shared SVG graph engine (axes, curves, shaded areas, draggable handles that also work with the arrow keys and on a phone, colour-blind-checked colours, and every line named in words) drives:
- the supply and demand sandbox (demand, supply, equilibrium with a price you set, surplus, a tax with buyer sensitivity, price ceilings and floors);
- the elasticity lab (two Kōwhai drinks, revenue box and revenue curve);
- cost curves and MR = MC, with a table;
- one more hour of opening, baristas and diminishing returns, and a tariff graph.

The model maths (equilibrium, surplus, tax incidence, price controls, elasticity, tariffs, cost and profit tables) are pure functions in `lib/economics/`, with tests: for example, the tariff's losses and gains add up to the dollar, and the MR = MC rule always lands on the highest profit in the table.

**Kōwhai where it helps.** The café is the example for opportunity cost, the margin, elasticity, costs, economic profit, sunk costs and make-or-buy, using its real books: rent, insurance and depreciation ($141 a day of fixed costs), Mia's wage, the $30,000 fit-out, the $63,331 profit. A test checks every quoted figure against the accounting engine. Elsewhere (rent control, tariffs, Hayek's tin) a better example is used.

**Its own glossary, flashcards and drills.** 59 economics terms (with the same rules as Accounting's), linking to Accounting's glossary for shared terms like depreciation and GST. 23 self-marking drills, including shift or movement along, find the equilibrium, elasticity, who pays the tax, MR = MC, sunk or not, and settled or contested. Economics progress is saved under its own keys (`econ-study-v1`), separate from Accounting's.

### Shared pieces are now course-aware

So each course has its own glossary pop-up, nav and study tool without repeating code:
- The glossary pop-up, term links and "New here?" guides look terms up in the course they're in. Links like `[[accounting:gst]]` reach another course's glossary.
- The nav takes its links from each course's layout.
- The Study tool takes a **deck** (glossary, topics, Parts, drills, memory aids, save keys). Accounting's deck keeps its original keys, so nobody's progress changes. An exported progress file now records its course, and importing it into the wrong course is refused with a clear message.

### The repo is now `learn-business`

The GitHub repo was renamed from `nz-accounting-visualiser` to **`learn-business`**, so the site is now at **https://nineteen17.github.io/learn-business/**. The deploy takes its base path from the repo name, so no code changed; a manual deploy rebuilt the site at the new address.
- The old Pages address no longer works: GitHub redirects the repo, but not its Pages site.
- Progress saved in a browser belongs to the old address. Re-import it with the Study page's Export / Import buttons, or start fresh.
- The local git remote points at the new repo.

### A way back to all courses from the header

The accounting header now reads **☕ Kōwhai › 📒 Accounting**. "Kōwhai" goes to the all-courses home page, and "Accounting" to the course's home. Before, the only ways back were the phone menu and the footer.

### Companies Act: new version checked

`npm run law` flagged a new version of the Companies Act 1993 (as at 18 November 2026). All nine sections the app cites are word for word the same as in the version checked before (1 July 2025): ss 4 (the solvency test), 52 (distributions), 135, 136 (reckless trading, obligations), 194, 196, 200, 201 (records and financial statements) and 214 (the annual return). So nothing the app says changes; `versionAsAt` and `LAW_CHECKED` are updated.

### The course framework: room for more courses

The first step towards five courses (`docs/COURSES.md`, `docs/COURSE-FRAMEWORK.md`). There's no new content, and Accounting works as before.

- **A new home page, "What do you want to learn?"** A tile for each built course (just Accounting for now) offers *Start* or *Continue*. The planned courses are listed under "On the way", with the question each one answers. The courses list is `lib/courses.ts`.
- **Accounting moved under `/accounting/`.** For example, `/nz/gst` is now `/accounting/nz/gst` and Study is `/accounting/study`.
  - Its header, nav, rates notice, glossary pop-up and footer are now the course's own layout (`app/accounting/layout.tsx`).
  - The menu has "← All courses" and "Accounting home", and the footer links to all courses.
- **Old addresses still work.** `scripts/build-redirects.mjs` runs after each build and writes a small page at every old address. That page sends the browser to the new address, keeping any `?tab=…` and `#section`. There are 67 of them, and they work under GitHub Pages' `/<repo-name>/` too.
- **A link check after every build.** `scripts/check-links.mjs` reads every built page and fails the build on any broken internal link: 2,386 links in 139 pages, none broken.
- **Saved progress is unchanged:** flashcards, drills, exercises and checklists all keep their keys. A new `last-course-v1` remembers the course for "Continue".
- **The site is now "Kōwhai – Learn Business"** (page title and the installed app's name). The accounting course keeps "Kōwhai Café · Learn Accounting" in its header.
- **Tests (`tests/courses.test.ts`):**
  - every page lives in a course folder;
  - the courses list is consistent;
  - redirect pages keep the query and hash;
  - the link check strips the base path.
- 326 tests.

## 2026-11-29

### Study mode: the sidebar groups cards by topic

- When more than one topic is chosen, the **📖 Study** sidebar has a collapsible section per topic (and one for memory aids). Each section shows its card count and how many are known.
- Moving into a topic opens its section and closes the others, and any section can still be opened by hand. A single topic is a plain list.
- Cards now run topic by topic (course order within each), so **Next** follows the sidebar. On phones, the jump selector has the same topic headings.
- **Shuffle is removed** from Study: it's for reading in order, and testing is where cards get mixed.

### Study mode: card list sidebar, wider page

- In **📖 Study**, on a laptop or desktop, the cards are listed in a sidebar to click through. The current card is highlighted and kept in view, and each card has a dot for not seen, learning or known. Phones keep the jump-to-card selector.
- The tags on each card (topic, level, seen) sit on the right, in study and in test.
- The Study page is wider (`max-w-7xl`), so it lines up with the site header instead of sitting in a narrow column.

### Flashcards: pick by topic, then choose study or test

The Flashcards tab used to ask "Which Parts?" (1–4), which didn't say what the cards were about. Now:
- **First choose what to cover.**
  - **Topics** are tiles, each saying what it covers and how many cards it has at the chosen levels: The basics, Business structures, Recording transactions, Accruals & adjustments, Statements & the year end, GST, Payroll, Income tax & shareholders, US → NZ terms, and Memory aids. Memory aids replace the old "Memory aids too?" setting.
  - Select all / Clear links.
  - Then levels and direction, as before.
  - The topics are the glossary's categories (`data/studyTopics.ts`).
- **Then choose: study or test?**
  - **📖 Study** flips through the chosen cards with nothing marked.
  - **📝 Test yourself** is the spaced-repetition session, with its own settings (think or type it, not-seen cards per test).
- **Progress** shows terms by topic, not by Part, with a "Study just this topic" button. `?topic=gst` opens the tab with just that topic.
- The Parts filter still works from a Part page's link (`?part=2`), and shows a note with a "Show every Part" button.
- Cards show their topic (or memory-aid group) instead of their Part.

### Memory aids count as known, and can be studied from their page

- **Known** on the Study page now counts the memory-aid cards as well as the terms, so it's out of the same total as Seen (for example 0 / 91, not 0 / 73).
- Each group on the Memory aids page has a **Flip through these as flashcards →** link. It opens that group's aids in the flashcard browser (`/study?aids=nz`). The aids were already cards of their own in the deck; now they can be reached as cards from both places.

### Flashcards: "seen / not seen" instead of "new"

The **New cards** count is now **Seen** (for example 12 / 91), which counts the cards studied at least once, with the number not seen yet beside it. The same wording is used everywhere else:
- the Start button: "+ 10 not seen yet";
- the "Not-seen cards per session" setting;
- a session's "not seen before" tag;
- the browse badges: not seen yet, or seen · learning / due / known;
- the Progress legend.

### Browse all flashcards

The flashcards tab could only run review sessions: the cards due today, plus a few new ones. Nothing let you look through the whole deck. A **Browse all N cards** button under Start now opens every card in the chosen Parts, levels, direction and memory aids, in course order. It shows one card at a time, with:
- a flip;
- previous / next (and the ← → keys);
- a jump-to-card list;
- shuffle;
- a badge for where each card stands (not studied yet, studying, due, known).

Browsing marks nothing, so the review schedule doesn't change. (`CardBrowser` in `components/study/Study.tsx`.)

### Long pages split into tabs

The same fix as the memory aids page, on the other pages that rendered everything at once. A shared `QueryTabs` component (`components/learn/QueryTabs.tsx`) shows one section at a time, keeps the choice in the address so it can be linked to, and has previous / next links at the bottom.
- **US GAAP vs NZ** (`/us-vs-nz`): its 15 sections and the quiz are now tabs (`?section=gst`), instead of one very long page with a contents list.
- **The second year, with comparatives** (`/on-the-job/year-2-statements`): the seven statements and schedules (profit & loss, balance sheet, changes in equity, cash flows, tax reconciliation, imputation credits, selling an asset) are tabs (`?view=ica`). The headline figures and "What's new" stay at the top.
- **Glossary:** browsing all 210 terms now goes one letter at a time (A–Z, then # for terms starting with a number). Searching or picking a category still shows every match.

### Memory aids: one group at a time

The memory aids page listed all 18 aids on one long page. It now has a tab for each group (debits and credits, the statements, the process, NZ numbers and dates), and only the chosen group is rendered (`components/learn/MemoryAidGroups.tsx`). Each group has its own address (`?group=nz`), so links can open the right one: the "When is it due?" drill's link now opens the NZ dates group. Test added (322 in all).

### GST on mixed use

A new Explore tool, `/explore/gst-mixed-use`: how much GST can be claimed on something used partly for the business. Plan: `docs/GST-MIXED-USE.md`.
- **Which rule applies?** Pick the buyer, the other use and the cost: a company's staff private use is a fringe benefit (full GST claim, then FBT; GST Act s 21I); exempt supplies under the lesser of $90,000 and 5% need no apportioning (s 20(3D)); items of $10,000 or less are all or nothing on their principal purpose (s 20(3CB)–(3CD), since April 2023); otherwise apportion.
- **The car:** Aroha as a sole trader (the Which structure? "what if") buys a $28,000 + GST car for 60% business use and claims $2,520. Sliders set each of the 5 years' use; the page works out the time-weighted actual use, what it's compared with, the 10-point / $1,000 rule, and each adjustment. Selling it for $15,000: $1,956.52 GST on the whole price, $782.61 back.
- **The laptop:** $2,400 + GST, all $360 or nothing at the 50% line.
- **Back at Kōwhai:** why the company hardly ever apportions: a van through FBT, its bank interest ($369.86 in year 1) far under the de minimis, and the entertainment GST adjustment already in its books.
- The rules reproduce IRD's own change-in-use example. A US note (no VAT; sales tax isn't claimed back; listed property's 50% business-use test).
- A "GST on mixed use: claim how much?" drill; four glossary terms; 8 GST Act sections in the law references (138 checked); `GST_APPORTIONMENT` in `rates.ts`. Linked from the GST page and Which structure?.
- Tests: 13 new (321 in all).

### Tax losses

A new Explore tool, `/explore/tax-losses`: a "what if" in which roadworks close Kōwhai's street in year 3 (2028–29). Built from year 2's books; Kōwhai's real books don't change. Plan: `docs/TAX-LOSSES.md`.
- **A bad year:** a slider for the months closed. At 6 months, café sales fall $138,900 and the company has a net loss of $24,150.75 (s BC 4): no tax, and no refund.
- **Carrying it forward:** years 3 to 5, with the loss coming off year 4's net income first (s IA 4) and any rest carried on with no time limit. It saves $6,762.21 of tax.
- **Provisional tax:** a nil RIT means no year 4 instalments under the standard method; why Kōwhai would switch to estimation in the bad year.
- **Change the owners:** who sells (nobody, half of Ben's shares, all of Ben's, all of Aroha's, both) and what the new owner does. The 49% loss test (s IA 5), the business continuity test (ss IB 3, IB 4) and the 66% imputation credit test (ss OA 8, OB 41) side by side. Ben selling keeps the loss but loses $10,364.14 of credits.
- A link to deferred tax (a loss as a deferred tax asset) and a US note (NOLs, the 80% limit, § 382).
- A "Tax losses: does it survive?" drill; five glossary terms; 11 Income Tax Act sections in the law references (131 checked); `LOSS_CONTINUITY` in `rates.ts`. Linked from the income tax page and the deferred tax tool.
- Tests: 14 new (308 in all).

### Tax: accounts vs return (deferred tax)

A new Explore tool, `/explore/deferred-tax`, answers "why isn't Kōwhai's tax 28% of its profit?". Plan: `docs/DEFERRED-TAX.md`.
- **The gap:** year 1's tax expense is $16,845.64, 26.6% of profit; year 2's is $20,898.08, 29.0%.
- **Sort the differences:** each line of both years' tax reconciliations, tagged temporary (depreciation, Investment Boost, holiday pay, ACC levies, the gain on sale and depreciation recovery) or permanent (half of entertainment), with why.
- **The balance sheet view:** each asset and accrual in the accounts against its tax base. Year 1: a net deferred tax liability of $989.40 ($2,403.52 on the assets, less $1,194.75 on holiday pay and $219.37 on ACC levies). Year 2: $387.70.
- **Two methods side by side:** Kōwhai's taxes payable method against NZ IAS 12's deferred tax method ($17,835.04, 28.2%, in year 1), with the entry deferred tax would add. Kōwhai's books don't change.
- **Why Kōwhai doesn't:** only "large" companies (Financial Reporting Act 2013 s 45: over $66 million of assets or $33 million of revenue) must follow NZ GAAP (Companies Act ss 200–201); the rest prepare accounts for IRD, and CA ANZ's framework defaults to the taxes payable method. US note: ASC 740 requires deferred tax under US GAAP.
- A "Deferred tax: temporary or permanent?" drill; six glossary terms; the Financial Reporting Act added to the law references (120 sections checked); `LARGE_COMPANY` in `rates.ts`. Year 2's closing asset values are exported from the books.
- Tests: 11 new (294 in all).

### ACC levies and the Companies Office fee in the books

Kōwhai's books now have the ACC levies and the Companies Office fee a real café pays, done the way ACC actually invoices a new company. Plan: `docs/ACC-LEVIES-IN-THE-BOOKS.md`.
- **Year 1:** no invoice (a new business is first invoiced after its first year), so a new year-end adjustment (`ADJ-ACC`) accrues the 2026/27 work and working safer levies: $351.46 on the staff's earnings and $432.00 on the shareholder salaries, $783.46 in all, to a new account **606 ACC levies**. Under Income Tax Act s EF 3 a levy is deductible when it's due and payable, so the whole accrual is added back: year 1's taxable income, tax and terminal tax ($13,742.08) don't change, nor do year 2's provisional instalments. Profit before tax is now $63,331.33.
- **Year 2:** the first annual return on 14 April 2027 ($57.20, GST claimed). ACC's first invoice on 16 July 2027 (final 2026/27 levy $351.46, clearing the accrual, plus a provisional 2027/28 levy of $358.78, plus GST), paid 20 August. At year end (`Y2-ADJ-ACC`) the staff wash-up and the shareholders' 2027/28 levy are accrued ($518.13). The tax reconciliation gains an add-back and a deduction, like holiday pay. Year 2's taxable income is now $74,636.41, tax $20,898.08 and terminal tax $3,318.90.
- **Aroha's and Ben's own earners' levy** is never a company expense (Accident Compensation Act s 219): it'll be charged to their current accounts when ACC invoices it, after the IR4.
- **Rates:** the 2027/28 café work levy, $0.41 per $100, from the Accident Compensation (Work Account Levies) Regulations 2025, schedule 3. Pay yourself and Which structure? now use the levy rates for the year they model.
- **Pages:** the ACC page's work levy section is rewritten (it wrongly said a first invoice is usually provisional) with Kōwhai's own timeline and the s EF 3 rule. The year-end checklist's "not in Kōwhai's books" notes are replaced by the real figures. The budget has an ACC line; the licences variance mentions the annual return. Glossary: *ACC work levy* expanded; new *provisional and final levies* and *liable earnings*. Law: ACC Act s 15 and Income Tax Act s EF 3.
- **Exercises:** the year-end exercise has one more adjustment in each year; the IR4 exercise has the new tax items, with neutral titles.
- Tests: 7 new (282 in all). Figures quoted in the docs updated.

## 2026-11-28

### Year-end checklist

- **New Explore tool, `/explore/year-end`**: every job from just before 31 March to the next April's terminal tax, for both of Kōwhai's year ends (23 items in year 1, 24 in year 2). Each item has its due date, Kōwhai's own figure from the books (closing stock, March PAYE, the GST return, terminal tax, next year's instalments, the ICA balance…), a plain-English why, the law, and a link to the tool or exercise that practises it. View it by job or as a timeline (with today marked). Ticks are saved on this device (`year-end-checklist-v1`). It has a ToolGuide, a common mistake for each stage, a note on what a small company doesn't need (no audit, no public accounts, no annual report), and a US note checked against irs.gov (Form 1120 and Form 7004; W-2s and 1099-NECs by 31 January).
- **Law**: the law box and `npm run law` now handle secondary legislation. The Tax Administration (Financial Statements) Order 2014 is added (cl 5, cl 8 and the Schedule), with Companies Act ss 120, 122 and 208 and Income Tax Act s DB 31. All 115 sections checked unchanged.
- **Rates**: the Companies Office annual return fee ($49.74 + GST) is in `rates.ts`, with its source.
- **Corrections**: the post-closing step had Kōwhai's first annual return on 31 May 2027. It's now April 2027, the filing month the Companies Office assigns (Kōwhai registered 1 April 2026). It also had ACC invoicing on 1 September; employers' invoices come around July and shareholder-employees' around September. The compliance calendar is fixed to match, and the post-closing list links to the checklist.
- Tests: 8 new (275 in all): the figures match the books, dates fall in the right window, every link is a real page, every item explains itself, and ticks survive a reload.

### Do the company tax return yourself (IR4)
- New exercise at `/study/ir4`: Kōwhai's real IR4 for both years. It's built from IRD's IR4 2026 form and its guide, with the years moved on, because the 2027 form isn't out yet.
  1. **Profit to taxable income.** Sort the year's items: add back, deduct, or no adjustment. The real adjustments are things like entertainment, holiday pay and the depreciation swap. The distractors are items from the same year that need none, such as shareholder salaries, the bad debt, loan principal, the dividend and the income tax expense. Then work out taxable income.
  2. **Fill in the IR4.** Every box Kōwhai uses, with IRD's wording and a plain-English line: the interest and RWT (13A and 13B), net business profit (20B), taxable income, the tax calculation down to terminal tax (30A to 30L), next year's provisional tax (33B), the shareholders' salaries and current accounts (40B and 40E), and the annual imputation return (41 to 44). The questions that don't apply to Kōwhai are shown already answered. Each box is marked against your own earlier boxes.
  3. **Dates.** When the return is due (with a tax agent), when terminal tax is due, and what the residual income tax means for provisional tax. Then your return beside Kōwhai's.
- It opens with the "New here?" guide, and has "common mistake" callouts (accounting profit in 20B, the interest counted twice, the May instalment in 30K, which tax year the imputation return covers) and a US note on Form 1120.
- Linked from the drills tab, the income tax, provisional tax and shareholders pages, and the end of the year-end exercise ("Next: file the tax return on this profit").
- New glossary terms: **tax adjustment**, **annual imputation return** and **tax agent**.
- **Corrected** the glossary's "IR4" entry. It said the return includes the IR10; in fact the IR10 *or* the financial statements go with it. Its example had Kōwhai filing in July 2027; with a tax agent its 2027 return is due by 31 March 2028.
- Law: Tax Administration Act s 33 (returns of income), and Income Tax Act ss OB 4, OB 8 and OB 30 (what goes in and out of the imputation credit account). All checked on legislation.govt.nz.
- The glossary test now counts the study exercises as real pages.

### Beginner guides on the pay run and year-end exercises
- "Do a pay run yourself" and the year-end exercise now open with the "New here? How to use this" guide, like every Explore tool and the GST return exercise.
  - The pay run guide covers what a pay run is, the three steps, why each line is marked against your own figures, and why IRD's dropped cents can leave a figure a cent below rounding. Its words include PAYE, the ACC earners' levy, the IETC, the student loan, KiwiSaver, ESCT, holiday pay, take-home pay and payday filing.
  - The year-end guide covers why adjustments are needed, how the exercise flows, and how to read your own trial balance and the profit effect of each entry. Its words include accruals, prepayments, depreciation, the stocktake, bad debts and the holiday pay accrual.

### Beginner guides on every Explore tool
- The nine older Explore tools (journal, ledger, trial balance, statements, ratios, loan, cash flow forecast, budget vs actual, break-even) now open with the same "New here? How to use this" guide. Each explains what the tool shows, how to use its controls, and how to read its table: for example, a minus sign in the ledger means a credit balance, and a matching trial balance doesn't prove every entry is right. Each guide also lists the words you'll meet, linked to the glossary.
- The guides live in `components/explore/guides.tsx`, and the Explore page shows them above the tool. Tools that carry their own guide are left alone.

### Beginner guides on the new tools
- New "New here? How to use this" guide (`components/learn/ToolGuide.tsx`) at the top of the pay yourself, which structure and provisional tax tools and the GST return exercise. It has four parts: what the tool shows, how to use it step by step, how to read the results, and the words you'll meet. Each word opens its glossary entry. It's open by default and folds away.
- More terms are linked where they first appear: imputation credits, dividend RWT, use-of-money interest, terminal tax, the late payment penalty, GST-inclusive, adjustments. Some rows now carry a one-line note, such as "added on: tax the company already paid".
- Four new glossary terms: **AIM**, **GST ratio method**, **late payment penalty** and **GST adjustment (Boxes 9 and 13)**.
- **Corrected** the glossary's "Safe harbour": under $60,000 of RIT on the standard method there's no interest until the terminal tax date even if an instalment is paid late (Tax Administration Act s 120KE). It used to say instalments had to be paid on time. A late instalment still gets the late payment penalty.

### Do a pay run yourself
- New exercise `/study/pay-run`: six of Kōwhai's real pay runs, simpler first.
  - The first pay run.
  - Leo's busy summer (44 hours).
  - The first pay of year 2 (new ACC rate).
  - The pay rises.
  - Mia's two annual leave runs, marked harder.
- **1. The payslips.** Each person's timesheet, then every payslip line: ordinary pay, holiday pay, gross, PAYE, student loan, KiwiSaver, net pay, employer KiwiSaver, ESCT, and what reaches the fund.
  - Each line says what it is in plain English and links to its glossary entry. Once marked, it shows its working.
  - PAYE is a short worksheet of IRD's own steps. "Use the PAYE tables" fills it in from your own gross pay.
  - Lines are marked against your own earlier figures.
  - A "Who gets what" breakdown shows where every dollar of the pay run goes.
- **2. The journal entry**, with the payslip totals, the common mistakes, and Kōwhai's real entry as the answer. The leave runs use the holiday pay accrual.
- **3. Payday filing and paying IRD**: when the employment information is due, what's in it, and how much goes to IRD on the 20th.
- The best result for each pay run is saved on the device. Linked from the PAYE, KiwiSaver and Holidays pages' "Make it stick" boxes and the Drills tab.
- **Corrected the payroll engine to IRD's Payroll Calculations & Business Rules Specification 2026–27:**
  - PAYE now drops the cents from annual income and truncates twice, weekly and then per pay. It was 1–3 cents out on 95 of Kōwhai's 102 payslips (Mia's first pay: $341.18, not $341.19).
  - ESCT is worked on the employer contribution with its cents dropped.
  - Each employee's ESCT rate is set once a year from the year's expected pay. Leo's used to switch between 10.5% and 17.5% from one pay to the next.
  - Student loan uses gross pay with the cents dropped.
  - Profit and tax are unchanged in both years. Only cents move between net pay and the amounts owed to IRD.
- The PAYE page's calculator now uses the same engine, and its "how PAYE is worked out" steps are IRD's.
- New tests check IRD's worked examples. Tests: 254 pass.

### Plan for "Do a pay run yourself"
- `docs/PAY-RUN.md`, checked against IRD's Payroll Calculations & Business Rules Specification for 2026–27 (v1.0, 24 March 2026), the rules payroll software must follow.
- It found two problems in the app's payroll engine:
  - PAYE should be truncated twice (weekly, then per pay) from annual income with the cents dropped. The engine rounds instead, so 95 of Kōwhai's 102 payslips are 1–3 cents out.
  - The ESCT rate should be set once a year, not worked out from each pay. Leo's rate switches between 10.5% and 17.5% from one pay to the next.
- Fixing these changes no profit or tax. Not started.
- New standing rule: every tool and exercise must be annotated for a beginner (terms explained, figures labelled, workings shown).

### Do the GST return yourself
- New exercise `/study/gst-return`, built on all twelve of Kōwhai's real two-monthly GST periods (years 1 and 2). The simpler periods come first, starting with June–July 2026. The refund period (April–May 2026) and the two periods with adjustments (February–March of each year) are marked harder.
- **1. Sort.** Each period's transactions with GST are mixed with up to eight without GST, one of each kind: a pay run, PAYE to IRD, drawings, a supplier payment, card settlements (the same amount as the month's sales), a GST payment or refund, the loan repayment, bank fees, a journal, a dividend. The learner sorts each into a sale (Box 5), a purchase (Box 11), extra GST to pay (Box 9), GST to claim back (Box 13) or not in the return. Every answer gives its reason.
- **2. Fill in the boxes.** Boxes 5, 6, 8, 9, 11, 12, 13 and 15, and pay or refund. Each box is marked against the learner's *own* sorting, so one mis-sorted item doesn't make every box wrong.
- **3. Compare.** The learner's return beside the one Kōwhai filed, with the differences highlighted, then the due date. The best result for each period is saved on the device.
- Linked from the GST return page's "Make it stick" box, the Drills tab and the compliance calendar.
- **Corrected** the GST101A box wording on `/nz/gst-return` to match IRD's current form. Box 11 is now "Total purchases and expenses (including GST) – excluding any imported goods". It used to read "for which tax invoicing requirements have been met". GST on imports is claimed in Box 13 instead (IRD's GST guide IR375).
- "The law" box on the GST return page adds GST Act s 6 (wages aren't a taxable activity).

### Provisional tax planner
- New Explore tool `/explore/provisional-tax`, for Kōwhai's year 2 (its first as a provisional taxpayer). It compares four methods: standard (what Kōwhai used), estimation, AIM, and the GST ratio. For each it shows the instalments, the terminal tax on 7 April 2029, use-of-money interest and penalties, and how the interest is worked out, day by day.
- Change how the year turned out (the actual RIT). Under $60,000, the standard method charges no interest. At $60,000 or more, interest runs from the last instalment. An estimate that falls short is charged interest from each instalment date.
- You can pay the 15 January instalment late. Under $60,000 that costs no interest, but the late payment penalty still applies: 1% the next day, then 4% after a week (IRD's guide IR289).
- AIM is approximated from the ledger: payments follow the profit to each GST period. The tool labels it as an approximation. The GST ratio is shown but refused, because the business began operating in year 1 (Income Tax Act s RC 16(2)(b)).
- `lib/nz/rates.ts`: the $100 interest threshold, the GST ratio's $150,000 limit, AIM's $5 million turnover limit, and the late payment penalty (1% and 4%).
- "The law" box: Income Tax Act ss RC 6, RC 7, RC 7B, RC 11 and RC 16, and Tax Administration Act ss 120KE, 120KBB and 139B.
- New drill **Provisional tax: methods & interest** (47 drills). Linked from the Provisional tax page, the year 2 instalment entries and the compliance calendar.
- Tests: 232 pass.

### Plans for the provisional tax planner and "Do the GST return yourself"
- `docs/PROVISIONAL-TAX.md`, checked against:
  - Income Tax Act ss RC 6, RC 7, RC 7B, RC 11 and RC 16;
  - Tax Administration Act ss 120KE, 120KBB and 139B;
  - IRD's interest rates page (8.97% and 2.25%, unchanged since 16 January 2026).
  It found that Kōwhai can't use the GST ratio method in year 2, because the business began operating in year 1 (s RC 16(2)(b)).
- `docs/GST-RETURN.md`: an exercise built on the twelve real GST returns, checked against GST Act s 6(3)(b) (wages aren't a taxable activity).
- Neither is started.

### Which structure? sole trader, partnership, company or LTC
- New Explore tool `/explore/structures`. Kōwhai's year 2 profit is run through a partnership, the company it really is, a look-through company and (optionally) a sole trader, if Aroha owned it alone. For each it shows the tax now, the ACC levies, what each owner keeps, profit kept in the company and the tax still to come on it, and any loss carried forward.
- A profit slider runs from a $60,000 loss to $260,000, with presets for year 2, a quieter year and a loss year. In a loss year, Ben's share of a partnership or LTC loss gets PAYE back on his IT salary, while the company can only carry its loss forward.
- "More than tax" cards compare returns, paying the owners, losses, ACC, liability and limits. There's also a note on Kōwhai's personal guarantees, and a US note (self-employment tax, LLCs and S corporations).
- "The law" box now appears on Explore tools too. It has 11 sections for this tool, including the **Partnership Law Act 2019** (ss 22 and 25), now checked by `npm run law`.
- New drill **Which structure?** (46 drills). The Business structures lesson and the pay yourself tool link to it.
- `lib/nz/rates.ts`: the café's ACC **work levy** ($0.40 per $100) and **working safer levy** ($0.08 per $100), from ACC's Levy Guidebook 2026/27, with the 2027/28 rates marked to confirm.
- **Corrected** the pay yourself tool: ACC on shareholder salaries now includes the work and working safer levies, not just the earners' levy. ACC invoices all three. Year 2's ACC on the real salaries is $2,310, not $1,830.
- Tests: 191 pass.

### Plan for the "Which structure?" tool
- `docs/STRUCTURES.md`. Checked against:
  - the Income Tax Act (ss DC 3B, DC 4, HB 1, HB 11, and the LTC definition in YA 1);
  - the Partnership Law Act 2019 (ss 22 and 25);
  - IRD's look-through company and partnership pages;
  - ACC's Levy Guidebook 2026/27.
- Not started.

### Pay yourself: salary, dividend or keep it in the company
- New Explore tool `/explore/pay-yourself`. Using Kōwhai's real year 2, choose Aroha's and Ben's salaries and a dividend (always split 60/40) and see:
  - the company's tax;
  - each owner's IR3: tax, imputation credits used, RWT, what's left to pay or refunded, and what they keep;
  - the ACC levy that ACC invoices on shareholder salaries;
  - five presets side by side: what the café did, all salary, dividend only, keep it in the company, and the lowest tax this year;
  - the legal checks: the solvency test (Companies Act s 4), enough cash to keep trading (ss 135–136), imputation credits available, and whether Ben's salary is reasonable for his work (Income Tax Act s GB 25).
- The café's actual choice reproduces the books to the cent: company tax $21,110.88, credits $7,777.78, RWT $1,388.89.
- New drill **Salary or dividend?** (45 drills), and links from the Shareholders page and the year 2 salary and dividend entries.
- `data/business.ts`: the owners now have hours and other income. Ben's IT salary ($90,000) is an assumed figure. His work at Kōwhai is 14 hours of café shifts and 6 of bookkeeping a week (about 20), priced at Leo’s wage and an assumed $35 an hour for bookkeeping: about $29,500 a year, so his $35,000 is 1.19× that (within the tool’s 1.25× guide).
- **Corrected** the year 2 dividend notes:
  - Ben's IT salary puts him on 33%, so the credits exactly cover the tax on his dividend. The old note said he was on 17.5% and got a refund.
  - Aroha's credits cover the tax on her dividend, but the extra income costs her the IETC, so she pays $126.78 more. This figure is now worked out, not stated.
- Tests: 175 pass.

### Plan for the pay yourself tool
- `docs/PAY-YOURSELF.md`: salary, dividend or keep it in the company, using Kōwhai's real year 2 figures, with the tax on each route and the legal limits (solvency test, imputation, excessive salary). Not started.

### `npm run law`: the April check for NZ law (law plan Step 3)
- New `scripts/law-check.mjs`: downloads each Act from legislation.govt.nz and reports any section in `lib/nz/law.ts` that has been amended (or has an amendment waiting), renumbered, retitled or repealed since `LAW_CHECKED`, and any Act with a newer version. Retries incomplete downloads. `LAW_SINCE="<date>"` checks from another date.
- README "Updating the rates" gains the step; all 84 sections unchanged today. Fixed one shortened heading (KiwiSaver s 101B) it caught.
- The law plan (`docs/LAW-LOOKUP.md`) is complete.

### Every NZ rule checked against the Acts (law plan Step 2)
- All 14 NZ topic pages checked against their sections and the Income Tax Act's rate schedules. Most matched (rates, thresholds, due dates, leave, records); full list in `docs/LAW-LOOKUP.md`.
- **Corrected:** GST six-monthly filing is for turnover of **$500,000 or less**, on application (not "under"); schedular payments are taxed at the rate for each kind of work (**20% cleaning, 33% directors' fees**, not "usually 10%–20%"); companies with 10+ shareholders must prepare general purpose reports **unless they opt out** (not "who opt in"); an overdrawn current account doesn't legally *require* interest, but charging less than the prescribed rate is taxed as a fringe benefit or dividend; KiwiSaver opt-out is the **13th to 55th day** after starting.
- **Added** to the Shareholders page: what limits what the owners take (excessive salary rule s GB 25, applied to Aroha and Ben; dividend solvency test and certificate; directors' duties; why the contractor rule doesn't apply), and why a shareholder salary has no PAYE and when it must be paid (ss RD 3B, EA 4(3)).
- `lib/nz/law.ts` now lists 85 sections (new: time of supply, KiwiSaver enrolment and opt-out, sick and bereavement leave details, the 63-day rule, shareholder PAYE, employee loans, pooling, FBT minimums).

### "The law" on every NZ topic page
- Each of the 14 NZ topic pages ends with a collapsed **⚖️ The law** box: the sections of NZ law behind the page (71 in all, from 9 Acts), each with its heading, a plain-English summary and a link straight to the section on legislation.govt.nz. Every summary was written from the section's text, read on 28 November 2026; the box shows each Act's "version as at" date.
- New `lib/nz/law.ts` (the KiwiSaver rate comes from `rates.ts`, so April updates still need only that file), `components/nz/LawBox.tsx` and `tests/law.test.ts` (every topic has a reference; links well formed; no duplicates).
- **Corrected:** the "low-turnover trader" definition is in Income Tax Act s **EB 13(2)**, not s EB 2 as the previous entry said (inventory page and `rates.ts`).
- **Corrected in the plan:** personal services attribution is ss GB 27–GB 29, not "GC 14B–14E" (`docs/LAW-LOOKUP.md`).
- README: removed a stray "/r" from the first line.

### NZ law read straight from legislation.govt.nz, and the stock thresholds corrected to match the Act
- Step 0 of `docs/LAW-LOOKUP.md` now **passes** without any law server or key: legislation.govt.nz serves each Act to a plain download (the web-fetch tool gets "403", NZLII blocks automated access). GST Act ss 8 and 51 match the site (15%, $60,000).
- **Corrected against the Act**: low value trading stock applies with turnover of **$1,300,000 or less** (Income Tax Act 2007 s EB 23), not "under $1.3m"; a low-turnover trader has turnover of **no more than $3,000,000**, counting associated persons (s EB 13(2); first written here as s EB 2, corrected in the next entry). The earlier wording followed IRD's summary. Fixed in `rates.ts`, the inventory page (now citing the sections), the glossary, US vs NZ, and the Valuing stock drill (which now includes the $1,300,000 exactly case). New boundary test.
- README "Checking NZ law" rewritten: read the Acts directly; jurisd, global-law and nz-legislation-mcp listed as tried or optional.

### Law lookup: jurisd tested, doesn't work for NZ law
- Step 0 of `docs/LAW-LOOKUP.md`: jurisd couldn't fetch the GST Act. AustLII is behind a Cloudflare challenge (getting round it needs a paid Exa key), NZLII isn't on its allowed list, and it has no NZ offline data. README now recommends **nz-legislation-mcp** (free PCO key) instead. jurisd has been removed.

### Plan: checking NZ law with jurisd
- `docs/LAW-LOOKUP.md`: how jurisd will be used (prove it works, "The law" references on each NZ topic, check the site's rules against the Acts, the April routine), and a proposed follow-on **pay yourself** tool (salary vs dividend). Nothing run yet.

### README: NZ law lookup
- **jurisd** law server installed for this project (no key needed; not used yet). README "Checking NZ law" lists it, the existing **global-law** server (its saved address is missing a letter, so it doesn't connect; the fix is there), and **nz-legislation-mcp** as an alternative that needs a PCO API key.

### Cash flow forecast, do the year-end yourself, valuing stock
- **New Explore tool: Cash flow forecast** (`/explore/cash-forecast`). The year 2 cash forecast Aroha and Ben could have made in March 2027, beside what the bank really did, month by month.
  - Built from the budget: sales and supplier bills spread the way they fell in year 1, wages split across the 26 paydays (three in June and December), GST worked out per two-month period and paid on its due date, and the loan, provisional tax and drawings at their real amounts and dates.
  - A bank-balance chart (forecast vs actual), a month picker with that month's money in and out, and a year table with the reason for every big difference: the unplanned $20,000 dividend, the POS swap, sales above budget, and the holiday pay accrual the forecast wrongly treated as cash.
  - Lessons drawn from the figures: profit isn't cash (shareholder salaries, depreciation, drawings, dividend), the months where more went out than came in, idle cash (the bank never fell below about $216k), and the terminal tax and provisional tax due after year end.
  - New drill, **Cash flow forecast**, and a glossary term. Tests check the actual side matches the bank and till to the cent each month, and that known amounts (loan, tax, drawings) are exact.
- **Do the year-end yourself** (`/study/year-end`). Start from Kōwhai's real unadjusted trial balance for year 1 or year 2 and post every adjustment the accountant made, in order. Your trial balance updates with what *you* enter (it goes out if an entry doesn't balance), and at the end your profit sits beside the real one, with each adjustment's effect. Linked from Study and the adjustments lesson. Tests check that posting every right answer reproduces the real adjusted balances exactly.
- **Inventory page**: the FIFO vs weighted average example is now interactive (how much was used; prices rising or falling) and explains the effect on profit. New drill, **Valuing stock** (44 drills). New glossary terms: FIFO, weighted average cost, net realisable value.
- **Corrected IRD's trading stock rule.** The site said the "low-turnover concession" applied with turnover of $1.3m or less. Checked against IRD's *Valuing trading stock* page: the $1.3m and $10,000 test is the **low value trading stock** rule (sales under $1.3m and closing stock reasonably estimated under $10,000: closing stock can stay at its opening value, with no count). **Low-turnover traders** are a separate group, with sales under $3 million. Fixed on the inventory page, in the glossary and on US vs NZ; the figures now live in `lib/nz/rates.ts`.

### Works offline, installs to a phone, and knows when its rates are out of date
- **Offline and installable.** After one visit, every page, drill and tool is saved on the device (a service worker, `out/sw.js`, generated after each build by `scripts/build-sw.mjs`). The site can be added to a phone's home screen with its own café icon. The footer says "Saved on this device" once it's ready. Each deploy gets a fresh saved copy on the next visit. Tested by loading the site once, stopping the server, then opening pages, following links and answering a drill.
- **Rates check, ready for April 2027** (no server needed). The course knows which tax year it teaches; from 1 April after that year:
  - the site shows a notice under the header saying which year its figures are for;
  - `npm run build` prints a warning;
  - `npm run rates` lists each year's figures, what's still to confirm, and the official page for each.
  - README "Updating the rates" has the steps. The notice goes away once `CURRENT_PAYROLL` is moved on.
- README rewritten for this project (it was the Next.js starter text).

### Budget vs actual, and the rest of the site made keyboard and screen-reader friendly
- **New Explore tool: Budget vs actual** (`/explore/budget`). Year 2's budget sits beside what really happened, line by line, with each variance marked favourable (F) or unfavourable (U).
  - The budget is built the way Aroha and Ben would have in March 2027, from year 1's actual figures plus what they knew: 5% sales growth, the pay rises, the fixed lease, interest from the loan schedule, and depreciation on the assets they owned. Every figure is worked out from the books (`data/books/budget.ts`).
  - Every big variance has a reason taken from the year 2 books. Examples: the wedding catering; Mia's leave paid from last year's holiday pay accrual; the first full accountant's bill; the higher shareholder salaries; the POS sale and new POS.
  - **Flex the budget**: resizes cost of sales and card fees to the actual sales. That exposes a real budgeting trap: year 1's cost of sales was flattered by the café stocking up for the first time ($3,800 of stock built up from nothing), so a budget copied from it was too low. Purchases were 31% of sales in both years.
  - New drill, **Budget vs actual** (42 drills): favourable or unfavourable, the size of a variance, flexing, fixed or variable, and why. New glossary terms: budget, variance, flexible budget. Tests check the actual column is year 2's real P&L to the cent and that every big variance is explained.
- **Accessibility pass across the site** (an automated check of all 58 pages, then fixes, tested with real key presses):
  - A **Skip to content** link, and the sticky header no longer hides what has keyboard focus.
  - Every dropdown, search box and slider now has a name a screen reader can read (journal, ledger, trial balance, statements, glossary, the T-accounts lesson, the cycle walkthrough).
  - Ledger rows open from the keyboard (a real button in each row). A year on the job has a **Jump to a task** list, and the timeline's description says which task you're on.
  - The cycle wheel's arrows are hidden from screen readers; each step link is named and marks the current one.
  - The menu closes on Escape and marks the current section. Tab buttons and quiz answers say which is selected, and quiz results are announced.
  - Glossary term tooltips show on keyboard focus, not just hover. Monthly chart bars read as "April 2026: sales $…".
  - Decorative bars (equation bar, pay breakdown) are hidden from screen readers; their figures are already in text.
  - Animations and smooth scrolling now follow the device's **reduce motion** setting.
  - The footer's year comes from the rates file.

### Keyboard, drills mastered, typed recall, and rates you can change in one place
- **Keyboard pass**. Every page now shows a clear outline on whatever has keyboard focus. In the study tool:
  - focus moves to each new question, then to **Next** once you've answered;
  - flashcards: focus follows the card as you show the answer;
  - the 1–4 shortcuts no longer fire with Ctrl/Alt/Cmd (Ctrl+1 switches browser tab) or while typing;
  - in "Put it in order", the arrows keep focus on the step you're moving, and a screen reader announces its new position;
  - Dr/Cr buttons say whether they're pressed, and picking one jumps to its amount box (which now shows focus).
  - Explainer overlays take focus when they open, keep Tab inside, and give focus back to the term on Escape.
  - The ←/→ keys on the cycle walkthrough and A year on the job no longer fire inside the explainer or with Alt (Alt+← is the browser's Back).
- **Drills mastered**: a drill is mastered when your last set scored 80% or more and none of its missed questions are left. Shown as "✓ Mastered" on the drill cards and on Progress. Flashcard *Known* is unchanged.
- **Type it** (flashcard setting): meaning → term cards ask you to type the term. It's checked for you: capitals, punctuation and a small typo don't count against you, and either the abbreviation or the full name is accepted ("PAYE" or "Pay As You Earn"). You still grade yourself, with a suggested grade outlined.
- **Rates in one place**. Payroll rates are now one set per income year in `lib/nz/rates.ts` (`PAYROLL_2026_27`, `PAYROLL_2027_28`), and `CURRENT_PAYROLL` says which year the lessons teach. Each of the café's years uses its own set, so new rates never rewrite an earlier year's books. About 25 figures that were typed into lesson text, the glossary, payslips and the US vs NZ page (minimum wage, KiwiSaver %, ACC levy, student loan threshold, IETC, UOMI, secondary tax code bands) now read from the rates file. A test fails if any of them is typed in again. No figures changed.

## 2026-11-27

### Study: drills for the last uncovered lessons, and the IR4 date checked
- **IR4 due date verified** against IRD's company tax return guide 2026 and 2026–27 tax calendar: 7 July without a tax agent (for a 31 March balance date), 31 March the following year with one. The "When is it due?" drill already had both right.
- **5 new drills (41 in all)**, so every lesson now has practice:
  - **The worksheet** (Step 8): which column each real adjusted balance goes in, and working out adjusted balances from Kōwhai's unadjusted balances and adjusting entries.
  - **After closing** (Step 11): what stays on the post-closing trial balance, retained earnings after the profit goes in (both years), and what closing does to the totals.
  - **Employment basics**: the minimum wage, deductions below it, how long records are kept (6 vs 7 years), employee or contractor, IR330 and KS1.
  - **ACC levies**: the earners' levy through PAYE, including the maximum liable earnings cap, and the work levy invoice and its entry.
  - **RWT, FBT or withholding tax?**: interest, dividends, the work van, gym memberships, an overdrawn current account, contract cleaners, directors' fees, plus RWT on interest at 28%.
- Each one is linked from its lesson's "Make it stick" box.
- Tests (now 111): the worksheet's columns balance with the real profit in both years, retained earnings after closing = before + profit, and the adjusted balances asked for match the books.
- `docs/STUDY.md`: coverage map has no gaps left; G4 and V1 added.

### Study: a harder mode for journal entries
- The entry drills (Build the journal entry, Year-end adjustments, Closing entries, Year 2 entries) have a **Harder** checkbox: the amounts are never shown up front, so you work them out from the story and the source document (split off the GST, add up the payslips, net two figures).
- It's off by default and remembered in this browser. When a question has amounts that aren't written anywhere, a note says so.
- The "show the amounts" hint is still there, since a few amounts can't be fully worked out from what's shown (e.g. reversing last year's accrued wages); using it is noted on the result.
- `docs/STUDY.md`: X2 added; the open question removed.

### Study: export and import your progress
- **Progress → Keep your progress**: **Export progress** downloads a JSON file with your flashcards, drill scores, missed questions, streak days and flashcard settings. **Import progress…** loads one back, in this browser or another one.
- Import checks the file first: anything that isn't a Kōwhai Café study export is refused with a message, broken entries are dropped, and it asks before replacing what's in the browser.
- Reset progress moved into the same panel.
- Tests (now 105): a full export → import round trip, and refusing or cleaning bad files.
- `docs/STUDY.md`: X1 added and ticked; the open question removed.

### Study Phase 3: make it stick
- **Missed questions come back.** Every drill question is now built from a seed, so a missed one can be saved and rebuilt exactly. It returns the next day, then 3 days later, and drops off once you've got it right twice.
- **Today's review** (top of the Study page): the missed questions that are due, 5 new questions from different drills (weakest first), then the flashcards that are due. Each question shows which drill it's from.
- **Memory aids as flashcards**: the hook on the front (e.g. DEAD CLIC), what it stands for and why on the back. On by default; switch off in the flashcard settings.
- **7 new drills (36 in all)**:
  - **Put it in order**: a new question type. The accounting cycle, a transaction's journey, closing the year, a pay run, a GST period and Kōwhai's tax year.
  - **Closing entries**: close Kōwhai's real income and expense balances at 31 March 2027 and 2028, then move the profit to retained earnings.
  - **Year 2 entries**: reversing last year's accruals, selling the old POS system, the dividend and its RWT, annual leave and provisional tax.
  - **Balance a T-account**, **Cash vs accrual profit**, **GST for a period** (output − input, ignoring exempt fees and wages), **Dividends & imputation** (28/72 credits, gross dividend, dividend RWT, cash paid).
- **"Make it stick" links**: the end of every lesson (Foundations, the cycle steps and overview, NZ topics, A year on the job, and the ratios tool) links to its drills and to that Part's flashcards. `/study?drill=<key>` starts a drill directly.
- **Progress → Your weakest topics**: the drills with the lowest last score or open missed questions (with a Practise button), the cards you forget most, and "Retry them now" for every saved missed question.
- Saved progress from before this change still loads; it just has no missed questions yet.
- The home page's Study card lists Today's review, memory-aid cards, missed questions and weakest topics.
- **Tests (now 103)**:
  - Every drill rebuilds the same question from the same seed, and every drill links to a page that exists.
  - Closing entries close income with a debit and expenses with a credit, and close the real profit.
  - The T-account, imputation, RWT and GST-period answers are re-worked independently.
  - Missed-question scheduling and the 200-question cap are tested.
- `docs/STUDY.md`: Phase 3 ticked off; architecture, saved data, coverage map and log updated.

### Study Phase 2: sort it, and the full NZ calendar
- **12 new drills** (`data/study/classify.ts`), built from Kōwhai's books and chart of accounts where possible:
  - **Operating, investing or financing?**: Kōwhai's real cash movements, classified the same way as its cash flow statement.
  - **Effect on the equation**: what each real transaction does to assets, liabilities and equity, with every account's movement explained.
  - **Trial balance errors**: will it still balance, and which CROPOC error is it? Built on real entries.
  - **Which source document?**: real transactions matched to the documents behind them.
  - **Temporary or permanent?**: every account in the chart.
  - **Standard, zero-rated or exempt?**: Kōwhai's accounts plus everyday situations (exports, residential rent, wages).
  - **US → NZ terms**: from the glossary.
  - **Bank reconciliation items, Capital or revenue?, Deductible for tax?, Is it a transaction?, Owners & business structures**: short scenarios built on the NZ rules the course teaches.
- **When is it due?** now covers the full NZ calendar: six-monthly GST, KiwiSaver, terminal tax and the IR4 (with and without a tax agent), the Companies Office annual return, and keeping records for 7 years.
- 29 drills in all. The Study page intro and the home page card describe the new drills.
- Shared `data/docKinds.ts` holds the source-document type names (previously inside the document component).
- **Tests (now 90)**:
  - Known transactions land in the right cash-flow section, and every transaction keeps the equation balanced.
  - Temporary/permanent matches the account type, and TB-error answers agree with their explanations.
  - Internal workings never appear as a source-document answer.
  - Terminal tax and IR4 dates are right with and without an agent.
- `docs/STUDY.md`: Phase 2 ticked off, coverage map and log updated.

### Study Phase 1: record it and work it out
- **Three kinds of question** (`data/study/core.ts`): multiple choice, **typed amounts** (accepts `$1,234.50`, `1234.5`, `70.3%`), and **build the journal entry**.
- **Build the journal entry** (`data/study/entries.ts`), from real transactions in Kōwhai's books:
  - 79 everyday transactions and 17 year-end adjustments from years 1 and 2, one of each kind.
  - Read what happened and the source document, then choose debit or credit and the amount for each account. The wrong choices are accounts beginners mix up with the right ones.
  - Live debit and credit totals show whether the entry balances. It's marked row by row and then shows the real entry with the reason for each line.
  - When some amounts only come from adding up the document (a month's sales, a pay run), they're shown up front; otherwise they're behind a hint.
- **Eight "work it out" drills** (`data/study/calc.ts`), using the same NZ calculators and statements as the course:
  - **Accruals & prepayments**: prepaid amount, this year's expense, accrued wages, accrued income, income in advance.
  - **Depreciation**: DV for part of a year, SL, DV year 2, book value, gain or loss on sale.
  - **Cost of goods sold**: COGS, gross profit and margin.
  - **Payroll**: gross pay, employee and employer KiwiSaver, ESCT, student loan, net pay and employer cost.
  - **Holiday pay**: 8% pay-as-you-go, time and a half on a public holiday, annual leave pay.
  - **Taxable income & tax**: the add-backs, then 28%.
  - **Provisional tax**: RIT, the standard method, instalments, terminal tax, the $5,000 threshold.
  - **Ratios**: from Kōwhai's real year 1 and year 2 statements.
  - Each shows the full working afterwards.
- **GST maths** now asks for a typed answer.
- **Drills tab grouped** into Record it / Work it out / Sort it / NZ dates & words (17 drills). The drill screen moved to `components/study/DrillRun.tsx`.
- **Tests (now 75)**:
  - Every generated question is well-formed, and its working includes the answer.
  - Entries balance and include the right accounts.
  - Answers match the known figures: espresso depreciation $3,360 and $7,840 book value, current ratio 2.71, gross margin 70.3% and 69.6%.
  - Net pay is gross less deductions; typed answers parse correctly; no glossary link sits inside bold (it wouldn't render).
- `docs/STUDY.md` updated: architecture, coverage map, Phase 1 ticked off, log.

### Study tracker
- New `docs/STUDY.md`: the study tool's purpose and principles; its architecture (files, data flow, saved-data shape, scheduler rules, planned question types); a coverage map of every lesson against flashcards and drills; a phased checklist with IDs (Phase 1 record and calculate, Phase 2 classify, Phase 3 make it stick); the definition of done for a drill; open questions; and a log.

### Study: flashcards and drills (active recall)
- **New "Study" section** (`/study`, in the menu and on the home page) for practising what's been learned, instead of re-reading it.
- **Flashcards with spaced repetition**:
  - One card per glossary term. Choose which Parts (1–4) and levels (Essential / Working knowledge / Reference) to study; Essential is the default.
  - Cards go term → meaning, meaning → term (the term is hidden in its definition), or both.
  - You try to recall the answer first, then see the meaning, the café example, the common mistake and the matching memory aid, then mark it Again / Hard / Good / Easy.
  - A simple box system schedules each card (`lib/study/srs.ts`): reviews come back after 1, 3, 7, 14, 30 and 60 days, and a forgotten card starts again. A term counts as **known** once it's recalled well with a week or more between reviews.
  - Every button shows when the card will come back. Keyboard: Space to show, 1–4 to mark.
- **Seven drills** (`data/study/drills.ts`): 10 auto-marked questions at a time, generated fresh each time from the café's own data, so the answers always agree with the rest of the app.
  - **Debit or credit?**: real lines from Kōwhai's journals (years 1 and 2).
  - **Which element?**, **Current or non-current?** and **Which statement?**: from the chart of accounts.
  - **GST maths**: find the GST, add it, or take it off.
  - **When is it due?**: GST (including the 7 May and 15 January exceptions), PAYE, payday filing and provisional tax.
  - **Match the term**: from the glossary.
  - Each answer explains why it's right and names the usual trap. The end screen lists the missed questions with their explanations and links to the lesson to revise.
- **Progress**: due, new and known counts, a day streak, known terms by Part and level, and the best and last score for each drill. It's saved in the browser (`localStorage`), with a reset button. `/study?part=2` studies a single Part.
- **Tests (now 61)**: the scheduler and streak; 300 generated questions per drill are all well-formed; debit/credit answers agree with the reasoning shown; GST answers are arithmetically right; the GST due-date exceptions; term masking.

### Glossary audit and expansion (groundwork for a study tool)
- **Audit**: the glossary had 131 terms. Many concepts the app teaches had no entry (e.g. current vs non-current, mentioned ~35 times; "shareholder", 134 times). 99 entries had no café example, 126 no common mistake, and 57 no link to the page that teaches them.
- **48 new terms**:
  - Statements: current & non-current assets, current & non-current liabilities, net assets, statement of changes in equity, operating/investing/financing activities, direct vs indirect method, gross margin, current ratio, quick ratio, liquidity, break-even point, adjusted and post-closing trial balances, temporary vs permanent accounts, the NZ reporting framework.
  - Principles: matching principle, historical cost.
  - Recording: cashbook, narration.
  - Assets & stock: accumulated depreciation, diminishing value, straight line, gain or loss on sale, opening and closing stock, doubtful debts, wastage.
  - Tax: taxable income, residual income tax, non-deductible expenses, safe harbour, provisional tax methods, income year.
  - Payroll: Holidays Act 2003, annual leave, public holidays, sick leave, 8% pay-as-you-go, minimum wage, employer KiwiSaver contribution.
  - GST: registration threshold, GST-inclusive vs exclusive, taxable period, standard-rated supply.
  - Business: shareholder, director, limited liability, Companies Office annual return.
- **Fuller entries**: café examples for every essential and working-knowledge term (160 of 179 have one; only reference terms may go without), a common-mistake note on every essential term (80 in total), and a link to the teaching page on every term. All café figures come from the books.
- **Levels**: every term is marked **essential** (73: know it cold), **working knowledge** (81: understand it, know where to look) or **reference** (25: look it up), plus the **Part** that teaches it (1–4). The glossary has a "How well to know it" filter and a level badge on each card. These drive the planned active-recall tool.
- **Holidays Act note corrected**: the NZ topic said the replacement law was only proposed. Parliament passed the Employment Leave Bill in August 2026; the new hours-based rules are expected to take effect in 2028, and until then the Holidays Act applies ([employment.govt.nz](https://employment.govt.nz/news-and-updates/employment-leave-bill-2026)). Kōwhai's two years both fall under the Holidays Act. The official legislation and Parliament pages couldn't be read to confirm the exact Royal assent and start dates.
- **Tests (now 48)**: unique keys and terms; every `[[link]]`, page link and US → NZ pointer is real; every term links to a page; essential and working terms have an example; essential terms have a common mistake; the key concepts from the audit exist.

### Memory aids
- **18 memory aids**, each with what it stands for, **why it works** (so it builds understanding rather than replacing it) and a Kōwhai Café example. All in `data/memoryAids.ts`:
  - **Debits, credits & the equation**: "What you own = what you owe + what's yours"; **DEAD CLIC**; "cRedit has an R for Right".
  - **The statements**: "The P&L is a movie, the balance sheet is a photo"; trip meter vs odometer (what closing resets); "Profit is an opinion, cash is a fact"; "Current means within 12 months".
  - **The process**: "**D**id **J**ack **L**eave **T**he **A**ccounts **S**itting **C**losed?" (the cycle in order); "Accrued: used it, not billed yet. Prepaid: paid it, not used yet."; "Adjustments never touch the bank"; **CROPOC** (the six errors a trial balance can't catch); why bank statements look backwards; diminishing value vs straight line.
  - **NZ numbers & dates**: GST inside a price × 3/23 (add × 1.15, remove ÷ 1.15); GST due the 28th except 7 May and 15 January; payday filing within 2 working days, PAYE paid by the 20th; provisional tax 28 Aug / 15 Jan / 7 May (all GST due dates too); imputation 28/72. GST and PAYE dates checked against IRD ([GST](https://www.ird.govt.nz/gst/filing-and-paying-gst-and-refunds), [PAYE](https://www.ird.govt.nz/employing-staff/payday-filing/paying-deductions-to-inland-revenue)).
- **Where they appear**:
  - A new **🧠 "Remember it" card** where each idea is taught: the equation, debits & credits and cash vs accrual lessons; the cycle overview; the trial balance, bank rec, adjustments, statements and closing steps; and the GST, GST return, PAYE, provisional tax, shareholders and depreciation topics. The old one-off DEAD CLIC callout now uses the card.
  - A **cheat sheet** at `/glossary/memory-aids`, with a "Terms A–Z / Memory aids" tab switch on the Glossary.
  - In the **glossary panel** for related terms (e.g. opening "GST" shows the 3/23 aid), folded so it's short.
  - On **tasks in A year on the job**, the first time each one is useful in a year (e.g. the first GST return shows × 3/23 and the due dates). "Why it works" is folded away there.
- Checked: "adjustments never touch the bank" holds for every adjustment in both years. The tax-credit adjustments use two balance sheet accounts, so the card says "almost every one" pairs a P&L account with a balance sheet account.
- **Tests (now 44)**: aid keys are unique; their glossary terms, `[[links]]` and "learn it in full" pages exist; tasks only point to real aids; the café figures match the books (dividend imputation, the three instalments and their dates, the 3/23 example); and no adjustment touches the bank or the till.

### Hosting: a fully static site (GitHub Pages or Vercel)
- **The site now builds to plain files** (`output: "export"` → `out/`), so any static host can serve it for free. A new workflow, `.github/workflows/pages.yml`, runs the tests, builds the site under `/<repo-name>` (`PAGES_BASE_PATH`) and publishes it to GitHub Pages on every push to `master`. Vercel's free plan also works with no changes: import the repo and keep the defaults.
- **404s now use Next.js's built-in handling** instead of `proxy.ts`, which is removed along with its test. Each dynamic route (`/foundations/[topic]`, `/nz/[topic]`, `/cycle/[step]`, `/explore/[tool]`) sets `dynamicParams = false`, so only the listed slugs exist and anything else gets the new `app/not-found.tsx`. That page is written for beginners and links to every section. Static hosts serve it as `404.html`.
- `cacheComponents` and `partialPrefetching` are off. They don't allow `dynamicParams` and add nothing to a site where every page is pre-built.
- Addresses now end in a slash (`trailingSlash: true`), so `/cycle/` is served from `/cycle/index.html`; the version without the slash still works. Static export is only switched on for builds, so `npm run dev` still returns 404s for unknown slugs instead of an error.
- **Removed**: the `/cycle/year` → `/on-the-job` redirect. Static hosts can't do server redirects.
- Verified:
  - The build under `/nz-accounting-visualiser/`, served locally: every link and asset carries the prefix, `/on-the-job/?year=2&step=B17` opens the right task, and a missing page returns 404.
  - In dev, real pages return 200 and unknown or extra segments return 404.
  - tsc, eslint and vitest (40 tests) pass.

### Home page: what each section is for
- "Choose a path" is replaced by **"What's in this tool"**, which explains all six menu sections for a complete beginner. Each card gives:
  - the exact name it has in the menu
  - what the section is, in plain words
  - what you do there
  - what's inside
  - when to go there
  - how big it is (lessons, steps, topics, tasks, tools or terms, counted live from the data)
- The sections are split into **the course** (Parts 1–4, in order, with a suggested-order strip) and **tools to use any time** (Explore the books, Glossary).
- A callout explains the difference between Part 2 (one step at a time) and Part 4 (everything in date order, as real work happens).
- The hero's second button is now "I know the basics: start the job" (Part 4).

### Navigation: "A year on the job" is its own section
- **"4 · A year on the job"** is now a top-level nav item and section at `/on-the-job` (was `/cycle/year`, nested in the accounting cycle). Both years and the year 2 statements page (`/on-the-job/year-2-statements`) live there.
- The old address redirects permanently (308) with the year and step kept, e.g. `/cycle/year?year=2&step=B17` → `/on-the-job?year=2&step=B17`.
- The cycle overview no longer has the big "Work the whole year" banner or the year 2 card: it's just the steps, with one line at the end pointing to Part 4.
- Home: "Choose a path" card 4 is now "A year on the job"; Explore the books moves to a line under the cards.
- **US vs NZ** is no longer in the nav. The page stays at `/us-vs-nz`, linked from the glossary, the foundations lesson and every US-note callout.
- The header switches to the ☰ Menu button below 1280px (was 1024px), so the six links never wrap onto two lines.

### The café's second year (1 April 2027 – 31 March 2028)
- **A full second year of books**: 199 journal entries built on year 1's closing balances. Every routine entry is included, as in year 1: 26 pay runs, PAYE, monthly sales, banking, purchases, power, rent, the loan, drawings, supplier payments and six GST returns.
- **New in year 2**:
  - Reversing entries on 1 April for year 1's accrued catering income, accrued power, prepaid insurance and accrued wages. Then the real March power bill arrives (the estimate's $18 error lands this year), the school is invoiced, and the wedding deposit becomes income.
  - Year 1's loose ends: the final GST return (Feb–Mar 2027) is paid 7 May 2027, and year 1's terminal tax ($13,742, due 7 April 2028) stays in income tax payable.
  - Provisional tax: year 1's RIT was over $5,000, so the standard option applies: $16,742 × 105% = $17,579, paid 28 Aug, 15 Jan and 7 May. Explains the safe harbour (no use-of-money interest when RIT is under $60,000). Year 1's IR4 is filed early (July 2027).
  - Annual leave: Mia takes 4 weeks. The leave pay comes out of year 1's holiday pay accrual, and the part above the accrual (she's now on a higher rate) is expensed. For tax, last year's add-back is deducted once it's paid.
  - Selling an asset: the old POS system is depreciated to the date of sale and sold for $900 + GST: a $150 accounting gain, $100 of depreciation recovery for tax (no tax depreciation in the year of sale, IR260) and GST on the sale. A new POS system is bought, with Investment Boost.
  - A $20,000 fully imputed dividend: directors' solvency certificate (Companies Act s 4 and s 52), imputation credits of $7,778 checked against the imputation credit account, 33% dividend RWT ($1,389, paid 20 March), and what each shareholder's IR3 looks like. Includes a US vs NZ note on imputation vs double taxation.
  - Pay rises (Mia $27, Leo $25.50), the ACC earners' levy at 1.83% (2027–28), sales up about 6%, a dearer insurance renewal, and higher shareholder salaries.
  - Year end: entertainment GST adjustment, accrued power and wages (11 days), prepaid insurance, holiday pay, depreciation on opening book values, the first stocktake with **opening stock**, shareholder salaries, income tax and closing.
- **"A year on the job" has a Year 1 / Year 2 switch** (`/on-the-job?year=2`): 226 year-2 tasks, starting with "the books carry forward" and the opening trial balance. Routine tasks link back to their full explanation in year 1, so **⏩ Skip routine** jumps between the new jobs. The final step of year 1 has an "On to year 2 →" button. After year end: last year's terminal tax, the final GST return, the third instalment, the annual return and the 2028 IR4.
- **New page `/on-the-job/year-2-statements`**: the year-2 statements with **comparatives** (2028 beside 2027) for the profit & loss, balance sheet and cash flows; changes in equity from last year's closing balance, with the dividend; the year-2 tax reconciliation; the imputation credit account; and selling an asset, accounts vs tax. Linked from the year 2 tasks.
- **Glossary**: added comparatives, imputation credit account, solvency test and depreciation recovery; reversing entry now has a café example.
- **Under the hood**:
  - Year 1's routine entries now come from a shared generator (`data/books/generator.ts`) that both years use. A snapshot comparison confirmed all 211 year-1 entries and 236 steps are unchanged.
  - New accounts: 216 Dividend RWT payable, 460 Gain on sale of assets, 518 Opening stock.
  - The statements engine handles opening stock, the loan's current portion in any year, gains on sale in the indirect cash flow, and dividends in the cash flow.
  - Bank reconciliations now include fees found in an earlier month's reconciliation.
- **Rates for 2027–28**:
  - Verified: ACC earners' levy $1.83 per $100 with maximum liable earnings of $160,244 ([IRD](https://www.ird.govt.nz/income-tax/income-tax-for-individuals/acc-clients-and-carers/acc-earners-levy-rates)); the provisional tax standard option and dates ([IRD](https://www.ird.govt.nz/income-tax/provisional-tax/provisional-tax-options/standard-option)); dividend RWT ([IR284](https://www.ird.govt.nz/-/media/project/ir/home/documents/forms-and-guides/ir200---ir299/ir284/ir284.pdf)); depreciation on disposal ([IR260](https://www.ird.govt.nz/-/media/project/ir/home/documents/forms-and-guides/ir200---ir299/ir260/ir260.pdf)).
  - Assumed: the minimum wage from 1 April 2027 (not yet announced; both staff are paid above $23.95); individual tax brackets and the student loan threshold ($24,128) unchanged; the student loan rate stays at 12% (a cut to 10% has been proposed, but isn't law).
- **Tests (now 42)**:
  - Opening balances equal year 1's closing balances, and only permanent accounts carry forward.
  - Every entry balances, ids are unique across both years, and every entry is dated inside the year.
  - The trial balance, the equation and the balance sheet all balance.
  - Closing zeroes every temporary account, and the reversals clear last year's accruals.
  - GST owed at year end equals the final return.
  - Income tax payable = last year's terminal tax + this year's tax − the instalments paid.
  - The dividend is fully imputed and within the imputation credit account, with 33% RWT.
  - The bank reconciles every month, and the direct and indirect cash flows agree.
  - "A year on the job", for both years: every entry is posted once, the year ends with the full books, and step ids, repeats, glossary links and date order are all valid.

---

## 2026-11-26

### The big picture diagram
- The "How it all fits together" flow diagram is now a shared component (`components/job/SystemFlow.tsx`) with two modes: **live** in "A year on the job" (boxes light up for the current task, as before) and **linked**, where every box links to the step or topic that explains it and shows its cycle step number (e.g. Journal = Step 3, Bank reconciliation = Step 6, GST return = NZ topic).
- Added to the **cycle overview** (between the "Work the whole year" banner and the step list) and the **home page** (a "The big picture" section under "Choose a path").
- **Year timeline**: the year-end region is about 45% wider (dots about 13px apart instead of 9px), so the adjustment and closing dots no longer run together. The months take slightly less width.
- Verified: tsc, eslint, vitest (22), screenshots (desktop and phone), no sideways scrolling at 390px on /, /cycle and /cycle/year.

### Instant navigation (Next.js)
- Fixed the dev-tools insight "Next.js encountered URL data outside of Suspense" on the four dynamic routes (`/explore/[tool]`, `/foundations/[topic]`, `/nz/[topic]`, `/cycle/[step]`). Following the Next.js 16 docs (instant navigation / optimizing prefetching), the part of each page that reads `params` is now an async `Content` component inside `<Suspense>`, with a light `PageSkeleton` fallback. All pages are still pre-generated, so the fallback is rarely seen.
- **Real 404s kept** with a new `proxy.ts` (Next 16's replacement for middleware). With the slug read inside `<Suspense>`, a page streams with status 200 before it can call `notFound()`, and the docs' alternative (checking before the boundary) brings the warning back. The proxy checks the slug against the lesson / topic / step / tool lists *before* rendering and returns a real 404 for unknown or extra path segments. It only runs on `/foundations/*`, `/nz/*`, `/cycle/*` and `/explore/*`, and it reads the same data lists, so new pages are covered automatically.
- Tests (now 22): every real lesson/topic/step/tool passes the proxy; unknown slugs get 404.
- Verified: tsc, eslint, vitest, production build (59 pages + proxy), all real pages 200 and mistyped ones 404 on the dev server, no console errors on the dynamic pages.

### Mobile layout
- **Every page now fits a phone screen.** Checked all 52 pages at 390px (phone) and 768px (tablet) with phone emulation in headless Chrome: no page scrolls sideways. Before the fix, 10 pages were wider than the screen.
- **Menu button**: below laptop width (1024px), the six header links are replaced by a "☰ Menu" button that opens the full list (with Home). The café name now shows on phones too.
- **Columns shrink to the screen**: a global rule in `globals.css` (`.grid > * { min-width: 0 }`) stops wide tables and documents stretching a whole column past the screen.
- **Cycle wheel** scales down to fit narrow screens and keeps its layout.
- **Section selector** (Foundations, cycle, NZ): on phones the overview button and arrows sit on the first row, with every lesson/step/topic wrapping across the full width below. Previously they were squeezed into one tall column.
- **Source documents**: the header stacks on phones, padding is smaller, long values can wrap, and item tables scroll inside the document if needed.
- **GST return form**: narrower number boxes and wrapping header on phones.
- **Explore**: journal list hides the entry-ID column on phones; dropdowns can't exceed the screen.
- "Work the whole year" banner on the cycle overview: the text no longer gets squeezed on phones.
- Desktop layout is unchanged (checked by screenshot).

### Fixes
- Cycle wheel: coordinates are rounded so the server and browser render identical HTML. This removes a hydration-mismatch console error on the home page and /cycle.

### A year on the job (`/cycle/year`)
- **New walkthrough** of the café's whole year as **236 tasks** in the order the bookkeeper (Ben) and accountant (Rata & Co) actually do them. It's separate from the existing cycle pages, which are unchanged, and launched from the "▶ Work the whole year" banner on the cycle overview.
- Each step shows: date and weekday, who does the job, a category tag, "The job & why", the source document, the journal entry, the T-accounts it posts to (year to date), the live accounting equation (with the change), a "coming up" deadlines box (PAYE 20th, GST returns, terminal tax), bank balance and profit so far, plus the trial balance to date with touched accounts highlighted.
- **Jobs that aren't entries** are steps too: a monthly bank reconciliation (12, with the March one finding the bank fee, a deposit in transit and an unpresented payment), preparing and filing each GST return (box by box, before each payment), payday filing (noted on every pay run), the balance-date checklist, unadjusted / adjusted / post-closing trial balances, the tax computation, financial statements, the final GST return (due 7 May), the Companies Office annual return and the IR4/IR3 with terminal tax.
- Recurring work (pay runs, Z-reports, banking, supplier payments, PAYE, direct debits, rent, loan, power, drawings, bank fees) is explained in full the first time, then briefly on repeats with "This time:" specifics and a link back to the first explanation.
- Controls: Back / Next task, ← → keys, ⏩ Skip routine (jumps past repeated routine steps: 93 of 236 steps remain), autoplay at three speeds, month timeline (Apr–Mar, Year end, After), progress saved in localStorage, `?step=<number or id>` deep links.
- **"How it all fits together" map** (`components/job/YearMap.tsx`) at the top of the walkthrough, collapsible:
  - *Where this task sits in the system*: source documents → journal → ledger → trial balance → adjustments → statements → close, with the checks and filings that read the books (bank rec, payday filing & PAYE, GST return, IR4). The boxes the current task touches light up.
  - *The whole year*: every task as a dot on a timeline (Apr–Mar, year end, after), one row per kind of work (sales & banking, bills, payroll, IRD, checks, one-offs, year end). New kinds of job are larger dots, done tasks are filled, a dashed line marks where you are, and clicking a dot jumps to that task.
- Files: `data/job/steps.ts` (builds `JOB_STEPS` from the journal), `components/job/JobYear.tsx`, `app/cycle/year/page.tsx`; a small `fade-up` CSS animation in `globals.css`.
- Tests (now 20): every journal entry is posted exactly once; the final books equal the full journal; step ids are unique and all glossary links exist; entries during the year are in date order.
- Verified: tsc, eslint, vitest, production build, headless Chrome (no console errors; screenshots of setup, first pay run, GST return, March bank rec, statements).

### Navigation
- **Shared section bar** (`components/learn/SectionNav.tsx`) at the top of every page in Foundations, the Accounting cycle and NZ tax & rules:
  - a "☰" button back to that part's overview page
  - ← and → arrows
  - every lesson, step or topic as a numbered button: passed = yellow, current = dark, ahead = white
- Removed the separate progress bar; the coloured buttons show progress instead.
- Cycle step buttons now use the same colours as the other parts (previously blue for during-the-year steps and yellow for balance-date steps).
- NZ topic pages: the bottom buttons are now Previous / Next, like the other parts (previously "All NZ topics" / Next). The last topic leads on to Explore.
- Added short labels (`short`) to `FOUNDATIONS` and `NZ_TOPICS` in `data/topics.ts`.

### US GAAP vs NZ (for learners coming from American material)
- **Reference page `/us-vs-nz`**, also lesson 10 in Foundations (`components/usnz/UsVsNz.tsx`). It has a table of contents and 15 sections, each rated high / medium / low impact for a small café:
  - who sets the rules
  - terminology (16 terms)
  - financial statements
  - owners and equity
  - revenue and bad debts
  - worked examples
  - sales tax vs GST
  - payroll and employment
  - income tax
  - dividends and imputation
  - fixed assets, depreciation and leases
  - inventory
  - banking
  - business structures
  - language and dates

  Ends with a 4-question quiz.
- **Four worked examples**, each the same event journalised the US way and the NZ way: buying and selling with sales tax vs GST; an owner taking money (sole trader vs company); payroll on $1,000 gross; closing the books.
- **"🇺🇸 US vs NZ" link** added to the top navigation.
- **Collapsed "Coming from a US textbook?" notes** (`UsNote` in `components/learn/bits.tsx`) on 8 pages: GST, PAYE, Shareholders, Depreciation, Inventory, Income tax, Business structures and Cycle → Statements. Each is one closed line until clicked. Mechanics pages deliberately have none.
- **Glossary**: new "🇺🇸 US → NZ terms" category with 16 entries (Withdrawals, Income statement, Stockholders, Sales tax, FICA, W-4/W-2, IRS, Fiscal year, LLC/S corp, Notes payable, etc.). Each has a "🇳🇿 NZ term →" button that opens the NZ equivalent. There's also a banner on the US filter linking to `/us-vs-nz`.
- Test added: every US glossary term must point to an NZ entry that exists.
- Five elements lesson: added explanations of drawings (not a sixth element) and income vs revenue.

### Accuracy checks against legislation
- Checked employment and company-law statements against the Holidays Act 2003, the Employment Relations Act 2000 and the Companies Act 1993 (text from the lexifina `new-zealand-law` repo, sourced from legislation.govt.nz, current to 29 Oct 2026).
- **Corrected**: the Holidays Act warning now says the Act is still in force (last amended 20 Dec 2023) and that replacement has only been proposed. Previously it said the Act "is being replaced".
- **Corrected**: sick leave carry-over is up to 10 days, to a maximum of 20 days' entitlement (s 66). Previously it said "carry over up to 20".
- Added section references: Holidays Act ss 16, 21, 28, 50, 56, 65, 66, 70, 81; ERA s 130; Companies Act ss 4, 52, 214. Also added the s 28 condition that 8% pay-as-you-go must show separately on the payslip.
- Not covered by that source: GST Act, Income Tax Act, Tax Administration Act, KiwiSaver Act and Minimum Wage Act. Those rates come from IRD, ACC and employment.govt.nz.

### Build and config
- Removed `dynamicParams = false` from the dynamic routes. It isn't compatible with `cacheComponents`; unknown slugs still 404 via `notFound()`.
- `next.config.ts`: set `turbopack.root` to stop the workspace-root warning.
- Lint fixes: the T-account side renderer is no longer a component created during render; the inventory FIFO calculation no longer reassigns a variable; internal links use `<Link>`.

---

## Initial build

Next.js 16 (App Router, `cacheComponents`), React 19, Tailwind v4, `motion`, `vitest`.

### The café and its books
- **Kōwhai Café Ltd**, Wellington (fictional): a company owned by Aroha (60%) and Ben (40%), with employees Mia (full time) and Leo (casual). Year 1 Apr 2026 – 31 Mar 2027. GST on the invoice basis, filed two-monthly. Periodic inventory.
- **211 journal entries** in one journal (`data/books/`): 29 featured April transactions with full stories, source documents and quizzes; routine monthly entries, payroll (25 fortnightly pays), GST and PAYE payments, later events, 12 year-end adjustments and 3 closing entries.
- **Accounting engine** (`lib/engine/`): ledger, balances, trial balance, statements (P&L, balance sheet, changes in equity, cash flow by the direct and indirect methods), GST returns, bank reconciliation. Everything is derived from the one journal.
- **NZ calculations** (`lib/nz/`): PAYE including IETC and the ACC levy, ESCT, depreciation (DV/SL, Investment Boost), loan amortisation, the income tax computation. All rates are in `lib/nz/rates.ts`, sourced from IRD, ACC and employment.govt.nz.
- **Tests** (`tests/engine.test.ts`): every entry balances; the equation holds after every transaction; the trial balance and balance sheet balance; closing zeroes temporary accounts; direct cash flow = indirect; the GST control account = the GST return; bank rec items; payroll identities; glossary links.

### Pages
- **Home**: introduction, the cycle wheel, the café and its people, learning paths.
- **Part 1 Foundations**: 11 lessons, including an accounting-equation sandbox, debit/credit practice and T-account explorer.
- **Part 2 Accounting cycle**: overview wheel plus 12 steps. Includes the April transaction walkthrough (document → analyse → journalise → post), "the year" month view, an interactive bank rec, the adjustments stepper, the 10-column worksheet, statements, staged closing and the post-closing trial balance.
- **Part 3 NZ tax & rules**: 14 topics with calculators (GST, GST returns box by box, PAYE payslip, KiwiSaver/ESCT, holidays, employment, ACC, income tax, provisional tax, shareholders and imputation, depreciation, inventory, other taxes, compliance).
- **Explore the books**: journal, ledgers (including subsidiary ledgers), trial balance and statements at any date, ratios, loan schedule, break-even.
- **Glossary**: about 115 terms; underlined terms show a definition on hover and open a full explanation on click.
