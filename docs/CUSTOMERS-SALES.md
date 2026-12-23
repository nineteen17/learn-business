# Plan: Management · Customers and sales (a new Part)

Status: **built 2026-12-23** (planned the same day). What was built, and what changed from the plan, is at the end. The Management course's rules apply (docs/MANAGEMENT.md): an evidence badge on every claim, Kōwhai's real figures, a tool per topic, and a beginner explanation for every term.

## Why

The course teaches what a coffee **costs**, what to **charge**, and how to **measure** the result. It doesn't teach the step in between: **how customers find Kōwhai, why they come back, and what it's worth spending to win one.** Today that shows up only in passing: the $400 "Winter warmers" ad in the books, the loyalty app in Law's privacy lesson, and NPS in Part 6.

This is also the area of management where popular claims are weakest. "A 5% rise in retention lifts profit 25–95%" and "ads pay for themselves" are repeated everywhere. The studies say otherwise, or say we often can't tell. The badges are the main value of this Part.

## Where it goes

It becomes **Part 7 · Customers and sales**. It sits after Part 6 (Measuring performance), which it builds on through average spend, customers a day and the customer measures. People moves to Part 8 and Planning and strategy to Part 9, so strategy stays the capstone.

- Lesson URLs use slugs, not numbers (`/management/people/...`), so no links or saved progress break. Only the "7 ·" labels change.
- The new slug is `customers`.

## What it shares with other lessons (linked, not repeated)

| Already taught | Where | This Part adds |
|---|---|---|
| Discounts and promotions (the extra sales a discount needs) | Mgmt Part 2 | Loyalty cards are a discount aimed at regulars; the same maths applies |
| Customer measures: reviews, repeat visits, NPS | Mgmt Part 6 | What drives those numbers, and what they're worth in dollars |
| The business model (customers, offer) | Mgmt Part 8 | Who the customers really are, by segment, with figures |
| Demand, elasticity, price discrimination | Economics Parts 2 and 5 | Linked from segments (different prices for different groups) |
| Signalling; adverse selection | Economics Part 4 | Linked from reviews (reviews as a signal of quality) |
| Misleading claims, surcharges, competition | Law · Consumer law, IP and competition | Linked from advertising and reviews |
| Privacy (the loyalty app's customer list) | Law · Privacy | Linked from loyalty schemes |
| Time value of money (discounting) | Finance · Money over time | Linked from customer lifetime value |
| Debtors, invoices, credit terms | Accounting | Linked from catering sales |

## The topics (6)

Badges are the **expected** ones. They're confirmed against the sources at build time, as in every other Part.

### 1 · Who the customers are: segments and the target customer
- **Badge:** 🟢
- **What it teaches:** Kōwhai's sales split by **segment**: weekday commuters, office workers at lunch, weekend families, and catering clients. Each segment gets its own customers a day, average spend and peak hours. Then **targeting**: which segment to serve first, and why serving everyone equally serves no one well.
- **Tool:** **Segment builder.** Sales = Σ (customers × average spend) per segment. It's tied to the books' café sales, so changing one segment shows what has to give elsewhere.
- **Breaks:** Segments are a simplification. Real people move between them (a commuter brings their family on Saturday).
- **Source:** OpenStax *Principles of Marketing*, ch. 5 (segmentation, targeting, positioning).

### 2 · How customers find you, and how a business sells
- **Badges:** 🟢 for the method; 🟡 for "funnel" numbers
- **The funnel:** aware → first visit → second visit → regular. Kōwhai's channels are foot traffic, the street sign, Google Maps, social media, word of mouth and delivery apps (Part 2 covers what delivery apps cost).
- **Selling to businesses:** the catering side (Seaview Primary is in the books). That means quotes, following up, credit terms and repeat orders, linked to the Accounting debtors lessons.
- **Tool:** **Funnel.** You set the drop-off at each step and see which stage loses the most customers, and so which fix is worth the most.
- **Breaks:** The funnel looks precise but the early stages are mostly guesses. Most small businesses can't see "aware".
- **Source:** OpenStax *Principles of Marketing* (marketing channels; the marketing plan and metrics).

### 3 · Does advertising pay?
- **Badges:** 🟢 for the maths; 🔴 for knowing the answer
- **The maths:** an ad pays when the **extra** sales it causes × the contribution margin > its cost. Kōwhai's real example is the $400 + GST "Winter warmers" campaign (August 2026, from the books): how many extra flat whites it had to sell to break even.
- **The catch** (🔴, the centre of the lesson): the extra sales are very hard to measure. People who see ads were often going to buy anyway.
  - Lewis & Rao (2015) looked at 25 large field experiments. The typical confidence interval on an ad campaign's return was over 100 percentage points wide.
  - eBay's experiments (Blake, Nosko & Tadelis, 2015) found paid search returns were a fraction of what the usual estimates said. Brand-keyword ads showed no short-term benefit, because those buyers came through the free results instead.
- **What a café can do:** run a simple holdout test (ads on some weeks or areas, off in others), compare against the same weeks last year, and use a code or offer that can be tracked.
- **Tool:** **Ad break-even calculator.** Ad cost ÷ contribution per sale = the extra sales needed. Beside it, how much normal weekly sales swing on their own, which shows why a $400 effect is hard to see.
- **Breaks:** Some ads build awareness that pays later, and that's even harder to measure.

### 4 · Reviews and word of mouth
- **Badge:** 🟡
- **The evidence:** Luca's Yelp study (Seattle restaurants, 2003–2009) used rounding of the displayed star rating as a natural experiment. One more star meant **5–9% more revenue**, mostly for independent restaurants rather than chains. That's Kōwhai's position.
- **Responding to reviews:** what's worth doing, with the evidence on responding at its real strength (to be checked at build).
- **The law:** fake or incentivised reviews are misleading conduct under the Fair Trading Act (link to Law).
- **Tool:** **What a star is worth.** Kōwhai's sales × 5–9% × the contribution margin = what one extra star is worth a year, set against the cost of getting there (training, a fix to slow service).
- **Breaks:** It's one city, one platform and one period. A star rating reflects service, it doesn't replace it.
- **Source:** Luca, "Reviews, Reputation, and Revenue: The Case of Yelp.com" (HBS working paper).

### 5 · Loyalty schemes and repeat customers
- **Badges:** 🟡 schemes; 🔴 the famous retention claim; 🟡 double jeopardy
- **The maths:** Kōwhai's loyalty app (the one Law's privacy lesson already describes) works like a stamp card: buy 9, get the 10th free. That's about a 10% discount, and much of it goes to regulars who'd have come anyway. The lesson works out how many **extra** visits it needs to pay, using the Part 2 discount maths.
- **🟡 Schemes:** a meta-analysis of 40 years of studies (Belli et al., 2022, 429 effect sizes) found loyalty programs do lift repeat buying. They do much less for how people **feel** about the brand, and results depend on the design.
- **🔴 The retention claim:** "a 5% rise in retention lifts profits 25–95%" traces to Reichheld & Sasser (1990), which reported a handful of firm examples, not a general finding. The "5%" is 5 percentage points, which can mean halving defections. When Reinartz & Kumar (2002) tested it on four firms' customer databases, loyalty and profit were only weakly to moderately linked.
- **🟡 Double jeopardy** (Ehrenberg): small brands have fewer buyers, and those buyers are also slightly less loyal. So growth mostly comes from winning more customers, not from making existing ones more loyal. This is well replicated for packaged goods. How far it applies to a single local café is less clear, and the badge will say so.
- **Tool:** **Stamp card calculator.** Inputs are the share of customers who are regulars, their visits a week, the reward, and the contribution per coffee. It shows the extra visits needed to break even.
- **Breaks:** Loyalty data can feel like knowledge, but who stamps the card isn't who would have left.

### 6 · What a customer is worth, and what it costs to win one
- **Badges:** 🟢 the formula; 🟡 the inputs
- **The formula:** customer lifetime value = contribution per visit × visits a year × the expected years they stay, discounted (link to Finance · Money over time). Kōwhai's figures: a weekday regular vs an occasional weekend visitor.
- **Acquisition cost:** what it costs to win a customer (ad spend ÷ new regulars), and the rule of thumb to compare it with lifetime value.
- **Tool:** **Customer lifetime value calculator.** Inputs are average spend, the margin, visits a year, the retention rate and the discount rate. It shows how sensitive the answer is to the retention guess.
- **Breaks:** Retention rates are guesses for a café without customer IDs. The answer can swing by 3× on one input. It's a way to think, not a measurement.
- **Source:** OpenStax *Principles of Marketing* §2.4 (marketing metrics, CLV); confirmed at build.

## NZ rules (brief, linked to Law)
- **Fair Trading Act 1986:** advertising claims, prices, and fake reviews (Law · Consumer law already covers this).
- **Unsolicited Electronic Messages Act 2007:** email and text marketing need the customer's consent and a working unsubscribe. The consent rule is s 9 and unsubscribe is s 11 (to check on legislation.govt.nz), and DIA enforces it. This is new to the site, so it gets a short section in lesson 5, and Law · Privacy links here.
- **Privacy Act 2020:** the loyalty app's customer list (Law · Privacy).

All are checked against legislation.govt.nz (read with curl) and dia.govt.nz at build time.

## Kōwhai's new figures
- **From the books (tested against the engine):** café and catering sales, the Winter warmers ad ($400 + GST), customers a day and average order (from Part 6's figures), and the contribution margin (Part 1).
- **New and labelled "assumed":** the segment split (adds up exactly to the books' café sales and customers a day), the funnel drop-offs, the regulars' share and visit frequency, and the retention rate.
- `data/management/customers.ts` holds them, and `tests/management.test.ts` checks that the segments add up to the books.

## Sources (to add to data/management/sources.ts, each checked on the build date)

| Source | Kind | Checked so far |
|---|---|---|
| OpenStax, *Principles of Marketing*: ch. 5 segmentation; §2.4 metrics and CLV; channels | textbook | Book and ch. 5 pages found; §2.4 wording to confirm |
| Lewis & Rao (2015), "The Unfavorable Economics of Measuring the Returns to Advertising", *QJE* 130(4) | study | Found (RePEc) |
| Blake, Nosko & Tadelis (2015), "Consumer Heterogeneity and Paid Search Effectiveness", *Econometrica* 83 | study | Found (NBER w20171) |
| Luca, "Reviews, Reputation, and Revenue: The Case of Yelp.com" (HBS) | study | Found (HBS Working Knowledge); paper text to confirm |
| Belli et al. (2022), "40 years of loyalty programs", *JAMS* 50(1) | review (meta-analysis) | Found (RePEc) |
| Reichheld & Sasser (1990), "Zero Defections", *HBR* | study (the claim) | Origin confirmed via secondary sources; original to check |
| Reinartz & Kumar (2002), "The Mismanagement of Customer Loyalty", *HBR* | study | Found |
| Ehrenberg et al., double jeopardy / Dirichlet | review | Exists; a peer-reviewed summary (not only Ehrenberg-Bass's own pages) still to find |
| Unsolicited Electronic Messages Act 2007; DIA guidance | law | Found; sections to read on legislation.govt.nz |

A source that can't be confirmed on the build date is dropped, and its claim is cut or rebadged.

## Study
- **Glossary terms**, about 12: segment, target market, funnel, channel, incremental sales, holdout test, attribution, lifetime value, acquisition cost, retention rate, loyalty program, double jeopardy.
- **Drills with worked answers:** ad break-even, the stamp card's extra visits, CLV, and the value of a star.
- **Cards:** these follow the card-writing standard (answer ≤20 words).

## What it is not
- Not a marketing course. Brand strategy, creative work, the 4Ps in full and digital marketing tactics are left out. A topic is in only if it ends in a number Aroha can act on, or a claim she should be wary of.
- No supply chain. That stays in Part 5 (stock and suppliers).

## Build (one phase)
1. Data and sources: `customers.ts`, the new sources (each confirmed), and the glossary.
2. The six topics and their six tools: the segment builder, funnel, ad break-even, value of a star, stamp card and CLV. Some of these reuse the Part 2 discount maths.
3. Renumber People → 8 and Strategy → 9, then update the course home, MANAGEMENT.md, menus and the study deck.
4. Tests (figures add up to the books, every claim passes the badge rule), drills, cards, and a visual check on phone and desktop.
5. CHANGELOG, then commit and push.

## Built (2026-12-23)

- **Lessons:** `data/management/topicsCustomers.ts` (6 topics, 17 badged claims). The Part is `/management/customers`, Part 7; People is now Part 8 and Strategy Part 9 (lesson URLs unchanged).
- **Figures:** `data/management/customers.ts`.
  - From the books, and tested: café sales and orders, the margin, the $400 + GST Winter warmers ad (August 2026), and catering at $6,000 from **five** jobs (four invoiced, plus one done in March and accrued at year end; the plan's "six" was wrong).
  - Assumed and labelled: the segment split (passers-by's spend is worked out so the four segments add up to the books), the funnel rates, the day-to-day swing in orders, the rating, the stamp card and the retention rates.
- **Maths:** `lib/management/customers.ts`: funnel, ad break-even, days a test needs (5% significance, 80% power), ROAS, the value of a star, the stamp card, lifetime value (first year in full, later years kept and discounted), expected years, acquisition cost.
- **Tools:** `components/management/CustomerTools.tsx`: segments, funnel (office block and catering), ad test (simulated weeks with and without the ad), star value, stamp card, lifetime value.
- **Study:** 13 glossary terms in a new "Customers and sales" topic (customer lifetime value moved here from Part 6), and 8 drills.
- **Sources:** all checked on 23 December 2026.
  - The 7 OpenStax *Principles of Marketing* sections were read on openstax.org. §2.4 defines CLV and CAC; it also repeats "cheaper to keep a customer than find one", which the loyalty topic puts in context.
  - The studies were checked against their publishers' records.
  - The Unsolicited Electronic Messages Act was read on legislation.govt.nz: s 4 defines consent (express, inferred or deemed), s 9 bans unsolicited messages (an unsubscribe takes effect after 5 working days), and s 11 requires the unsubscribe facility.
  - Luca's Yelp study was already a Management source (Part 6), so it was reused.
- **Added beyond the plan:**
  - Proserpio & Zervas (2017) on replying to reviews (🟡).
  - Fair Trading Act s 9 for fake reviews (reusing the Law course's source).
- **Checks:** 948 tests passed; the build's link check found 11,593 links in 478 pages, none broken. The 6 pages and the Part page were checked at 390px (no sideways scrolling, no script errors) and on desktop.
