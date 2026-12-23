# Plan: Management · Supply chain (three lessons for Part 5)

Status: **plan only, not built** (written 2026-12-23). The Management course's rules apply (docs/MANAGEMENT.md): an evidence badge on every claim, Kōwhai's real figures (or Southern Roasters', labelled as assumed), a tool per topic, and a beginner explanation for every term.

## Why

What Part 5 already teaches is a café's side of supply: par levels, reorder points, the order size that costs least, waste, the stocktake, one supplier or two, payment terms, and lean. Other courses cover stock accounting (Accounting), the cash conversion cycle and currency hedging (Finance), retention of title and the PPSR (Law), and tariffs (Economics).

What's missing is what happens **before** goods reach the back door:
- what imported goods really cost once they land;
- why the cheapest supplier often isn't the cheapest;
- how a supply chain amplifies small wobbles, and what disruptions cost.

New Zealand imports most of what businesses buy, so the first of these matters more here than in most countries.

**Left out on purpose:** logistics and distribution networks (warehouses, transport, delivery routes). They matter to wholesalers, manufacturers and retailers, little to a café, and would need a different running case.

## Where they go

Three new topics at the **end of Part 5** (Operations), after "Suppliers" and before "Quality and process improvement (lean)". Part 5 becomes 11 topics; lean stays last because it's about the café's own process.

The Part's title becomes **"Operations: rosters, queues, stock and supply"**. Its slug stays `operations`, so no addresses change.

## The running case

Kōwhai buys its beans roasted, from **Southern Roasters**, which already teaches overheads, process costing and standard costing in Parts 2 and 4. Southern Roasters **imports green beans**, so it's the natural importer. Its figures are already assumed and labelled (`data/management/roaster.ts`: green beans at about $9 a kilo for the house blend). The new lessons rebuild that $9 from an overseas price.

Kōwhai appears where it fits:
- the takeaway cups, local or imported (lesson 2);
- the chain from Kōwhai's counter back to the coffee farm (lesson 3).

## The topics

Badges are the **expected** ones, confirmed against the sources at build time.

### 1 · Buying from overseas: the landed cost

- **Badge:** 🟢 (the method and the NZ rules)
- **The idea:** the price on an overseas supplier's invoice isn't the cost. The **landed cost** adds:
  - freight and insurance;
  - customs duty, if any (many goods, including green coffee, are expected to be duty-free; to check in the NZ Working Tariff);
  - Customs and MPI charges on goods over $1,000;
  - a customs broker's fee and local cartage;
  - the **exchange rate** on the day you pay.
- **GST on imports:** charged at the border (15% on the goods' value plus duty, freight and insurance). For a GST-registered business it's claimed back in the next return, so it's a **cash-flow cost, not a real cost**. This links to Accounting's GST lessons.
- **Incoterms** (FOB, CIF and so on): who pays for and carries the risk of each leg. Taught briefly: what the two most common ones mean for the landed cost.
- **Lead time:** a container from Colombia takes weeks to months door to door, so the reorder point (Part 5) has to cover far more stock. That stock ties up cash (Finance · working capital).
- **Tool:** **Landed cost builder.** Start from Southern Roasters' green beans in US dollars a kilo, then add freight, insurance, duty, the border charges, the broker and cartage. Show the cost a kilo in NZ dollars, and how it moves with the exchange rate. It should land at about the $9 a kilo the course already uses. A second slider shows the GST paid at the border and when it comes back.
- **Breaks:** Freight rates and the exchange rate move between ordering and landing; the 2021–22 freight spike (to be sourced at build) is the example. Small importers pay the fixed charges on every shipment, so small orders cost more per kilo.
- **Sources to confirm:**
  - NZ Customs: GST and duty on imports, the $1,000 threshold, and the goods levies changed on 1 April 2026 (read the current page);
  - the NZ Working Tariff for green coffee;
  - IRD on claiming import GST;
  - an operations or supply chain textbook for landed cost and Incoterms.

### 2 · Choosing suppliers on total cost, not price

- **Badge:** 🟢 the method; 🟡 how well firms use it
- **The idea:** **total cost of ownership** counts everything a supplier's choice costs:
  - the price;
  - delivery and minimum orders;
  - stock you're forced to hold, and the cash and space it ties up;
  - faults and returns;
  - late deliveries and stock-outs (Part 5 already costs a milk stock-out);
  - the admin of ordering;
  - the currency risk on foreign prices.
  
  It builds on Part 5's "Suppliers" lesson (one supplier or two) without repeating it.
- **Example:** Kōwhai's compostable cups.
  - A local wholesaler charges more per cup, delivers weekly with no minimum, and is billed in NZ dollars.
  - An overseas maker charges less per cup, but sells by the pallet: six months of cups paid up front, a storeroom shelf, 8 weeks' lead time, and a price in US dollars.
  - Which is cheaper depends on the numbers, and the tool shows the crossover.
- **Tool:** **Total cost comparison**, two suppliers side by side. Each line can be changed: price, minimum order, lead time, defect rate, the cost of money tied up (from the Finance course), and the exchange rate. The tool shows the yearly total and which costs are hidden behind the price.
- **Breaks:** Some costs are guesses (the chance of a late shipment), and relationship benefits are hard to price: the roaster who squeezes in an emergency delivery.
- **Sources to confirm:**
  - Slack's *Operations Management* (supply chain chapters; already cited by the course);
  - Ellram (1995) on total cost of ownership in purchasing, as the original;
  - any study on how firms actually use it, if one can be found (otherwise the claim is cut).

### 3 · Supply chain risk and the bullwhip effect

- **Badges:** 🟢 the mechanism; 🟡 how common it is; 🟡 what disruptions cost
- **The bullwhip effect:** small changes in what customers buy grow into big swings in orders further up the chain (café → roaster → importer → farm). There are four classic causes: everyone forecasting from the orders they receive, ordering in batches, price promotions, and rationing games when supply is short.
- **🟡 How common is it?** It's a well-known textbook mechanism, but when researchers looked across whole US industries, wholesalers showed it, while most retailers and manufacturers didn't. Seasonal businesses tend to smooth their orders instead.
- **Disruptions** (🟡): one study of 827 announced supply chain problems found firms' share prices did about 33–40% worse than their industry over the following years, and recovered slowly (exact figure to confirm from the paper).
- **What a small business can do:** share what you actually sell with suppliers; order steadily rather than in panicked bursts; know your single points of failure (one roaster, one dairy); keep a known backup; hold extra stock only of what's hard to replace. This links to Part 9's risk register.
- **Tool:** **Bullwhip simulator.** Four links in a chain: the café, the roaster, the green-bean importer and the farm. Customer demand runs for 20 weeks with one bump (a busy summer week). Each link orders using a simple forecast and a target stock. The chart shows the swings growing at each link up the chain. Two levers show how to calm them: how far each link looks back when forecasting, and **sharing the café's real sales**.
- **Breaks:** Real firms don't follow one simple ordering rule. The simulator shows the mechanism, not how big it is in any real chain, which is why the evidence on how common it is matters.
- **Sources to confirm:**
  - Lee, Padmanabhan & Whang (1997), *Management Science* 43(4) (found);
  - Cachon, Randall & Schmidt (2007), *Manufacturing & Service Operations Management* 9(4) (found);
  - Hendricks & Singhal (2005), *Production and Operations Management* (found; figures to confirm from the paper);
  - a textbook for the four causes.

## Shared with other courses (linked, not repeated)

| Already taught | Where | These lessons add |
|---|---|---|
| Reorder points, safety stock, EOQ | Mgmt Part 5 | Longer lead times for imports |
| One supplier or two, payment terms | Mgmt Part 5 · Suppliers | Total cost beyond price; disruption risk |
| GST on purchases, GST returns | Accounting | GST at the border, and claiming it back |
| Cash conversion cycle | Finance · Cash and working capital | Stock in transit and big minimum orders |
| Currency risk and hedging | Finance · Risk management | The exchange rate inside the landed cost |
| Tariffs and trade | Economics | What a duty adds to one shipment |
| Retention of title, PPSR | Law · Leases, property and security | Linked from paying for imported goods up front |
| Risk register | Mgmt Part 9 | Single points of failure in supply |

## Figures

- **Southern Roasters' import (new, assumed and labelled):** the green-bean price in US dollars, freight and insurance for a container, the shipment size, the broker's fee and cartage. The exchange rate is an assumed round figure, labelled. All of these are tuned so the landed cost matches the $9 a kilo already in `roaster.ts`, and a test checks it.
- **Border charges and GST:** from NZ Customs and IRD, kept in `lib/nz/rates.ts` if they're rates (the course's single place for rates), with the date they were checked.
- **The cups (new, assumed):** Kōwhai's cups a year come from the menu's takeaway share (already in the data), so the yearly volumes are tied to the books.
- **The bullwhip demand:** Kōwhai's weekly coffee sales from the books' monthly figures, with one assumed busy week.

## Study

- **Glossary terms**, about 10: landed cost, Incoterms, FOB, CIF, import GST, lead time (if not already a term), total cost of ownership, minimum order quantity, bullwhip effect, single point of failure.
- **Drills with worked answers:** a landed cost a kilo, import GST and when it's claimed, a total cost comparison, and spotting the bullwhip cause (classify).
- **Cards:** these follow the card-writing standard.

## Built (2026-12-23)

- Topics: `data/management/topicsSupply.ts` (slugs `landed-cost`, `total-cost`, `supply-risk`), spliced into Part 5 before lean in `course.ts`. Part 5 renamed "Operations: rosters, queues, stock and supply".
- Rates: `IMPORTS` in `lib/nz/rates.ts` (High-Value Goods Levy by sea and air, the $1,000 threshold, duty on green coffee, roasted coffee and paper cups), checked against customs.govt.nz on 23 December 2026.
- Maths: `lib/management/supply.ts` (landed cost with import GST, a year's total cost of a supplier, an order-up-to bullwhip chain). Figures: `data/management/supply.ts`. Tested in `tests/management.test.ts`.
- The container (19,200kg at US$5.00 FOB, US$3,000 freight, 0.58) lands at $8.98 a kilo, against Part 2's $9. Overseas cups (US$0.085, two pallets a year) are 39% cheaper per cup but about 8% dearer in total; one shipment a year would make them cheaper, which the tool shows.
- Bullwhip: Kōwhai's 19.9kg a week (from the books) rising 15% in week 6; with a 4-week forecast and 3 weeks' cover the swings are 3.0, 5.3, 9.2 and 20.7kg up the chain; sharing real sales gives 9.8kg at the importer.
- Sources added: Customs import payments and goods levies, the Working Tariff, IRD "Claiming GST", ICC Incoterms 2020, OpenStax Principles of Marketing 17.5 and 4.4, Slack et al. (supply chain chapter), Ellram (1993), Lee, Padmanabhan & Whang (1997), Cachon, Randall & Schmidt (2007), Hendricks & Singhal (2005). Drewry's container index (US$10,377 peak, Sept 2021; US$1,402 in 2019) is cited in the breaks text only.
- Tools: `components/management/SupplyTools.tsx`. Glossary: 10 terms in a new `supply` category. Drills: 5.

## Build (one phase)

1. Read and confirm the NZ Customs, Working Tariff and IRD pages and the studies; add sources and any rates.
2. Figures, maths (landed cost, total cost, the bullwhip simulation), and tests tying them to `roaster.ts` and the books.
3. The three topics and three tools; rename Part 5; update the Part's blurb, the course home, menus, the study deck and the docs.
4. Glossary, drills, cards; a visual check on phone and desktop.
5. CHANGELOG, then commit and push.
