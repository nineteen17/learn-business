# Where the app is going: from one course to five

Status: **direction agreed** 2026-12-01. Step 1 (the course framework) is built. Each course gets its own plan doc before it's built.

## The idea

The app started as one thing: **learn accounting** by following Kōwhai Café through real books. It's growing into **a place to really learn business**: five courses, each answering a different question.

The home page asks **"What do you want to learn?"**. Each course then behaves like an app of its own: its own header, Parts, glossary, flashcards, drills and progress. Underneath, the courses share Kōwhai's story and books, the study system and the tools, so nothing is built twice.

## The courses, in learning order

| # | Course | The question it answers | What's in it |
|---|---|---|---|
| 1 | 📒 **Accounting** (built) | *What happened, and what do we owe?* | Recording, the accounting cycle, the year end and statements, GST, payroll, income tax: all for NZ |
| 2 | 🔬 **Economics for business** | *Why do markets, prices and the economy behave as they do?* | Mainstream micro and macro in depth, other schools in short sections, a consensus badge on every topic. Plan: [ECONOMICS.md](ECONOMICS.md) |
| 3 | 🧭 **Management** | *How do we run it well, day to day?* | Costing and pricing, break-even, budgets and variances, rosters and labour cost, stock, suppliers and supply chains, KPIs, people, planning and strategy, with an evidence badge on every topic. Plan: [MANAGEMENT.md](MANAGEMENT.md) |
| 4 | 💰 **Business finance** | *Where does the money come from, and is it worth spending?* | Full corporate finance in two labelled halves: 🏪 small business (borrowing, cash, lease or buy, raising money, valuing Kōwhai) and 🏢 companies and markets (bonds, shares, portfolios, capital structure, derivatives), on shared foundations (time value, NPV, risk and return), with an evidence badge on every topic. Plan: [FINANCE.md](FINANCE.md) |
| 5 | ⚖️ **Business law** | *What are we required, and allowed, to do?* | Companies Act directors' duties, contracts, consumer law, employment law, health and safety, privacy, leases |

📣 **Marketing & sales** is a possible sixth course, only if it can stay number-led (cost to win a customer, customer lifetime value, conversion). Otherwise it becomes opinion.

**Learning order** (above): you need to read the numbers before managing or funding a business, and economics explains the "why" behind Management's pricing and costing.

**Build order** is separate. Each course stands alone, so the order can follow interest. The course framework comes first, then Economics.

**Not courses of their own:**
- **Tax** is already deep inside Accounting, its natural home in NZ.
- **"Starting a business"** is a path through the courses (structures, registration, GST, the first hire, funding), linked from the home page later.

## Where the courses meet (so they don't repeat each other)

| Topic | Taught in | Linked from |
|---|---|---|
| Budgets, break-even, costing | Management | Accounting (brief mentions only), Economics (cost curves) |
| Pricing | Economics (elasticity, market power) → Management (setting Kōwhai's prices) | each other |
| Employment rights, dismissals | Law | Accounting's payroll (which stays about paying people correctly) |
| Holidays Act | Accounting (calculating and recording holiday pay) and Law (entitlements) | each other |
| Money creation, interest rates | Economics (how banks and the OCR work) | Finance (what a loan costs Kōwhai) |
| Competition law | Law | Economics (market power) |

A course explains a term **once** and links to the other course's glossary rather than repeating it.

## Principles for every course

- **Kōwhai where it helps, not everywhere.** The café is the example when it makes an idea clearer. Otherwise the course uses whatever example works best.
- **NZ where it applies, not forced.** Accounting, finance and law are NZ-specific because the rules are. Most economics is universal and taught that way.
- **Checked sources.** NZ rules against IRD, MBIE, the Companies Office and legislation.govt.nz (the law checker carries over). Theory against standard texts. Data against official statistics. Contested claims labelled as contested.
- **Built for a beginner.** Every term and number is explained, every tool has a guide, and every common mistake is called out.
- **One question per course.** If a topic doesn't serve the course's question, it belongs in another course.

## Step 1: the course framework (before any new course)

A restructure, with **no new content**. Accounting should look the same to the learner, apart from the new home page.

- **Courses as config:** each course declares its id, title, icon, Parts / nav, glossary, study deck and progress key. Pages know which course they're in (a course context set by each course's layout), so shared pieces never leak across courses:
  - the glossary pop-up;
  - search;
  - flashcards and Today's review;
  - memory aids.
- **Addresses:** recommended, every course under its own prefix (`/accounting/...`, `/economics/...`). GitHub Pages can't redirect on the server, so each old address gets a small redirect page, generated from the route list, so bookmarks, links and the offline cache keep working. The alternative is leaving accounting where it is and adding the others beside it: less work, but lopsided.
- **Progress is kept:** accounting keeps its existing saved-data keys (`study-v1` and the rest), so nobody's progress resets. New courses get their own keys.
- **Shared code** moves to clearly shared places:
  - Kōwhai's people and books;
  - the accounting engine;
  - rates and the law checker;
  - the study system (SRS, drills, topics, browse and test);
  - the UI pieces (ToolGuide, QueryTabs and others).

  Course content lives under each course.
- **Checks:**
  - every test passes;
  - no link crosses courses except deliberate glossary links;
  - every old address redirects;
  - the 390px check passes on the home page and on each course's home.
- **Size watch:** the site, build time and offline cache grow with each course. Fine for five courses; recheck when one is added.

## Status

| Step | Status |
|---|---|
| Course framework | **built** 2026-12-01: [COURSE-FRAMEWORK.md](COURSE-FRAMEWORK.md) |
| 📒 Accounting | built |
| 🔬 Economics for business | **All 8 Parts built** 2026-12-01 (phases 1–5): [ECONOMICS.md](ECONOMICS.md) |
| 🧭 Management | **All 9 Parts built**: 8 on 2026-12-02 (phases 1–5), Customers and sales (now Part 7) and three supply chain lessons in Part 5 on 2026-12-23: [MANAGEMENT.md](MANAGEMENT.md), [CUSTOMERS-SALES.md](CUSTOMERS-SALES.md) |
| 💰 Business finance | **built** 2026-12-02 (all 11 Parts, 69 topics): [FINANCE.md](FINANCE.md) |
| ⚖️ Business law | **built** 2026-12-03 (all 6 phases; Parts 1–13): [LAW.md](LAW.md) |
