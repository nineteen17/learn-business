import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { IMPORTS } from "@/lib/nz/rates";
import { landedCost, swing } from "@/lib/management/supply";
import {
  CHAIN, CHAIN_DEFAULT, CHAIN_DEMAND, CHAIN_LINKS, CHAIN_SHARED, CONTAINER, CONTAINER_COST, CONTAINER_WEEKS, CUPS_A_YEAR, FX, GREEN_KG_A_WEEK,
  GST_BACK_MONTHS, IMPORT_LEAD_WEEKS, LOCAL_CUPS, LOCAL_TOTAL, MONEY_RATE, OVERSEAS_CUPS, OVERSEAS_TOTAL, ROASTER_GREEN_PER_KG, STEP,
} from "./supply";
import { TAKEAWAY_SHARE } from "./menu";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const c = CONTAINER_COST;
const weakFx = landedCost({ ...CONTAINER, fx: FX - 0.05 });
const reorderKg = GREEN_KG_A_WEEK * (IMPORT_LEAD_WEEKS + 4);
const cheaper = 1 - OVERSEAS_CUPS.unitPrice / LOCAL_CUPS.unitPrice;
const dearer = OVERSEAS_TOTAL.total / LOCAL_TOTAL.total - 1;
const swings = [swing(CHAIN_DEMAND), ...CHAIN.map(swing)];
const sharedTop = swing(CHAIN_SHARED[CHAIN_SHARED.length - 1]);

/** Part 5 · the supply chain topics, placed after "Suppliers" */
export const TOPICS_SUPPLY: Topic[] = [
  {
    slug: "landed-cost",
    title: "Buying from overseas: the landed cost",
    blurb: "What imported goods really cost once they're in the building: freight, insurance, duty, border levies, the exchange rate, and GST at the border.",
    claims: [
      { badge: "settled", claim: "NZ Customs charges duty on imported goods' Customs value, and GST of 15% on the Customs value plus duty, shipping and insurance; consignments over $1,000 also pay the High-Value Goods Levy ($118.44 + GST by sea, from 1 April 2026).", sources: ["customsPayments", "customsLevies"] },
      { badge: "settled", claim: "Green (unroasted) coffee and paper cups come into New Zealand duty-free; roasted coffee pays 5% unless it comes from a country with a trade agreement that sets a lower rate.", sources: ["workingTariff"] },
      { badge: "settled", claim: "A GST-registered business that imports goods for its taxable activity claims back the GST Customs charged, in its GST return.", sources: ["irdImportGst"] },
      { badge: "settled", claim: "Incoterms set who pays for and carries the risk of each leg of the journey: under FOB the seller's job ends once the goods are on board the ship; under CIF the seller also pays the freight and minimum insurance to the destination port.", sources: ["incoterms", "osmkSupplyChain"] },
    ],
    interactive: "landed-cost",
    idea: `An overseas supplier's price is only the start. The [[landed-cost|landed cost]] is what the goods cost once they're in your building:

• **The goods**, at the price on the invoice, converted at the [[economics:exchange-rate|exchange rate]] on the day you pay.
• **Freight and insurance** to New Zealand.
• **Duty**, if the [[economics:tariff|tariff]] charges any. Many goods come in free.
• **Border levies**: from 1 April 2026, each consignment worth over $1,000 pays Customs' and MPI's High-Value Goods Levy, ${money(IMPORTS.highValueLevy.sea.total)} + GST by sea.
• **A customs broker**, who lodges the import entry, and **cartage** from the port.

**Who pays the freight?** International sales use [[incoterms|Incoterms]], standard rules for who pays for and carries the risk of each leg. The two you'll meet most:

• **FOB** (free on board): the seller's job ends when the goods are on the ship. You pay the freight and insurance, and carry the risk at sea.
• **CIF** (cost, insurance and freight): the seller pays both to your port. The price is higher, but it includes them.

**GST at the border.** Customs charges 15% [[import-gst|GST]] on the goods' [[customs-value|Customs value]] plus duty, freight and insurance. It isn't a cost to a GST-registered business: it's claimed back as [[accounting:input-tax|input tax]] in the next GST return. But it's paid **now** and refunded **later**, so it ties up cash for a month or two.

**Lead time.** A container takes weeks to months from order to door, so the [[reorder-point|reorder point]] has to cover the whole [[lead-time|lead time]], plus safety stock for a late ship. That's far more stock, and cash, than a weekly local delivery.`,
    example: {
      cafe: false,
      title: "Southern Roasters imports a container of green beans",
      text: `Southern Roasters (Kōwhai's roaster) buys a 20-foot container of Colombian green beans: **${CONTAINER.kg.toLocaleString("en-NZ")}kg** at **US$${CONTAINER.fobPerKg.toFixed(2)} a kilo FOB**, with the NZ dollar buying US$${FX.toFixed(2)} (assumed prices).

• The beans: US$${(CONTAINER.kg * CONTAINER.fobPerKg).toLocaleString("en-NZ")} ÷ ${FX} = **${$0(c.goods)}**.
• Sea freight US$${CONTAINER.freightUsd.toLocaleString("en-NZ")} and insurance: ${$0(c.freight)} and ${$0(c.insurance)}.
• Duty: **none**. Green coffee is free in the tariff. (Roasted coffee would pay 5% from a country without a trade agreement.)
• The border levy ${money(c.levy)}, the broker ${$0(c.broker)} and cartage ${$0(c.cartage)}: ${$0(c.local)}.

**Landed cost: ${$0(c.total)}, or ${money(c.perKg)} a kilo**, close to the $${ROASTER_GREEN_PER_KG} a kilo Part 2 used for the roaster's costs. The invoice price was ${money(c.goods / CONTAINER.kg)} a kilo; everything else adds ${pc(c.total / c.goods - 1)}.

**GST at the border: ${$0(c.importGst)}**, paid before the beans are released and claimed back about ${GST_BACK_MONTHS} months later in the GST return.

**The exchange rate matters more than the freight.** If the NZ dollar falls from ${FX} to ${(FX - 0.05).toFixed(2)} before Southern Roasters pays, the same container costs ${$0(weakFx.total)}: ${$0(weakFx.total - c.total)} (${pc(weakFx.total / c.total - 1)}) more, several times what the freight cost. (The Finance course's Risk management Part shows how to lock the rate in.)

**Lead time.** The beans take about ${IMPORT_LEAD_WEEKS} weeks door to door, and one container covers about ${Math.round(CONTAINER_WEEKS)} weeks of the house blend. So Southern Roasters orders the next one while it still has about ${Math.round(reorderKg).toLocaleString("en-NZ")}kg left (${IMPORT_LEAD_WEEKS} weeks' use plus 4 weeks' safety stock).`,
    },
    tryThis: [
      "Move the **exchange rate**: which line changes most?",
      "Halve the shipment: what happens to the cost **per kilo**?",
      "Switch to **roasted** coffee to see what 5% duty adds.",
    ],
    breaks: `Everything in the landed cost can move between ordering and landing: the exchange rate, the freight rate, even the levy. In September 2021 the average price of shipping a 40-foot container on the main routes peaked at about US$10,400, over seven times 2019's US$1,400 (Drewry's World Container Index), and importers who'd costed on old rates lost money. Small importers pay the fixed charges (levy, broker, cartage) on every consignment, so small orders cost far more per unit. And the prices here are assumed: green coffee prices swing a lot from year to year.`,
    mistakes: [
      "Comparing an overseas price with a local one without adding freight, levies and the exchange rate.",
      "Counting GST paid at the border as a cost: it's claimed back, though it ties up cash.",
      "Ordering imports on the same reorder point as a weekly local delivery.",
    ],
    drills: ["mgmt-landed-cost", "mgmt-import-gst"],
  },
  {
    slug: "total-cost",
    title: "Choosing suppliers on total cost, not price",
    blurb: "Kōwhai's takeaway cups from a local wholesaler or an overseas maker: the price on the invoice, and everything behind it.",
    claims: [
      { badge: "settled", claim: "Businesses choose suppliers on capability, reliability, reputation, warranties and price, not price alone; total cost of ownership adds every cost of buying from a supplier (ordering, delivery, holding stock, faults, late deliveries) to the price.", sources: ["osmkB2bBuying", "slackSupply", "ellramTco"] },
    ],
    interactive: "tco",
    idea: `The cheapest price isn't always the cheapest supplier. [[total-cost-of-ownership|Total cost of ownership]] adds up everything that buying from a supplier costs over a year:

• **The price**, for what you actually use.
• **Ordering and delivery**: freight, border levies, a broker, the time to place and check orders.
• **The stock you're forced to hold**: a big [[minimum-order-quantity|minimum order]], or a long lead time, means more stock on the shelf. That stock ties up cash (which has a cost, the Finance course's subject), and needs space.
• **Faults**: units that arrive damaged or don't work, bought but unusable.
• **Late deliveries**: a [[stock-out|stock-out]] in the rush costs lost sales (Part 5's Suppliers topic put a figure on running out of milk).
• **Currency risk**: a price in US dollars changes with the exchange rate.

It builds on the Suppliers topic: that one asked "one supplier or two?"; this one asks "which supplier, once everything is counted?"

The method doesn't always favour local, or always favour cheap. It makes you write the hidden costs down, so the comparison is fair, and shows which assumptions the answer turns on.`,
    example: {
      cafe: true,
      title: "Kōwhai's takeaway cups",
      text: `Kōwhai uses about **${CUPS_A_YEAR.toLocaleString("en-NZ")} cups and lids a year** (from the menu: drinks a day × the ${pc(TAKEAWAY_SHARE, 0)} taken away × 365).

• **${LOCAL_CUPS.name}**: ${money(LOCAL_CUPS.unitPrice)} a cup. ${LOCAL_CUPS.note}
• **${OVERSEAS_CUPS.name}**: US$${OVERSEAS_CUPS.usdPerCup} a cup, ${money(OVERSEAS_CUPS.unitPrice)} at ${FX}. ${OVERSEAS_CUPS.note}

On the invoice, the overseas cups are **${pc(cheaper, 0)} cheaper**. Over a year (assumed figures):

• Local: ${$0(LOCAL_TOTAL.total)}, or ${money(LOCAL_TOTAL.perUnit)} a cup used.
• Overseas: the cups ${$0(CUPS_A_YEAR * OVERSEAS_CUPS.unitPrice)}, plus ${$0(OVERSEAS_TOTAL.ordering)} for ${Math.round(OVERSEAS_TOTAL.orders)} shipments (freight, levy, broker, cartage), ${$0(OVERSEAS_TOTAL.faults)} of crushed cups (${pc(OVERSEAS_CUPS.defectRate, 0)}), ${$0(OVERSEAS_TOTAL.money)} for the cash tied up in about ${Math.round(OVERSEAS_TOTAL.averageStock).toLocaleString("en-NZ")} cups on the shelf (at ${pc(MONEY_RATE, 0)} a year), and ${$0(OVERSEAS_TOTAL.storage)} of storage: **${$0(OVERSEAS_TOTAL.total)}**, ${money(OVERSEAS_TOTAL.perUnit)} a cup.

So the "cheaper" cups cost about **${pc(dearer, 0)} more** in total. The shipping and border charges are fixed per shipment, so a whole year's cups in one shipment would close the gap, if Kōwhai had the room and the cash. Paper cups come in duty-free, so duty isn't the issue; the fixed costs are.`,
    },
    tryThis: [
      "Change how many **shipments a year** Kōwhai orders.",
      "Move the **exchange rate** and the **fault rate**.",
      "Find the point where the overseas cups become cheaper.",
    ],
    breaks: `Some lines are guesses: the chance of a late ship, the fault rate, what a shelf of storage is worth. And some things are hard to price at all: the local wholesaler who drops off a box on a Sunday when you run out, or the risk that one overseas factory is your only source. A total cost model makes those visible, but it can't make them precise. Treat close results as a tie, and decide on the risks.`,
    mistakes: [
      "Comparing invoice prices and calling it a decision.",
      "Forgetting that a big minimum order ties up cash and space.",
      "Treating a fixed cost per shipment as a cost per unit that never changes.",
    ],
    drills: ["mgmt-total-cost"],
  },
  {
    slug: "supply-risk",
    title: "Supply chain risk and the bullwhip effect",
    blurb: "Why a small change at the café counter becomes a big swing in orders up the chain, how common that is, and what disruptions cost.",
    claims: [
      { badge: "settled", claim: "In a supply chain, orders tend to swing more than the sales behind them, more so further up the chain (the bullwhip effect), because each link forecasts from the orders it receives, orders in batches, reacts to price promotions, and over-orders when supply is rationed. Sharing real sales data and steadier ordering reduce it.", sources: ["slackSupply", "leeBullwhip"] },
      { badge: "mostly", claim: "In US industry-level data, wholesale industries showed the bullwhip effect but most retail and manufacturing industries didn't; seasonal businesses tended to smooth their orders. The mechanism is real, but how strong it is depends on the industry.", sources: ["cachonBullwhip"] },
      { badge: "mostly", claim: "Firms that announced supply chain disruptions saw share returns about 33–40% below their benchmarks over three years, with slow recovery: large, lasting costs, though the study is of big US listed firms.", sources: ["hendricksSinghal"] },
    ],
    interactive: "bullwhip",
    idea: `A [[supply-chain|supply chain]] is every business between the raw material and the customer. Kōwhai's coffee comes from a farm, through an exporter, an importer and Southern Roasters, to the café.

**The bullwhip effect.** When customers buy a little more, each link up the chain sees a **bigger** jump in orders than the one below it. A flick of the wrist at the counter becomes a crack of the whip at the farm. The classic causes:

• **Forecasting from orders, not sales.** The roaster only sees Kōwhai's orders. When Kōwhai orders extra to build up stock, the roaster reads it as rising demand and orders extra too.
• **Ordering in batches**: a big order once a month looks like a spike.
• **Price promotions**: buying ahead when prices are low, then nothing.
• **Rationing**: when supply is short, everyone orders more than they need, hoping for a fair share, then cancels.

The fixes: **share real sales data** up the chain, order steadily in smaller lots, avoid stop-start promotions, and don't panic-buy.

**How common is it?** (🟡) It's in every operations textbook, and easy to produce in a classroom game. But when researchers looked across whole US industries, wholesalers showed it while most retailers and manufacturers didn't; seasonal businesses often smooth their orders instead. Expect it where a link can't see the end customer.

**Disruptions** (🟡). A study of 827 announced supply problems at listed US firms found their share returns ran about 33–40% behind their benchmarks over three years. A small business can't buy its way out of risk, but it can find its [[single-point-of-failure|single points of failure]] (one roaster, one dairy, one card terminal) and keep a known backup, as the Suppliers topic suggested. It can also hold extra stock only of what's hard to replace, and put supply on the risk register (Part 9).`,
    example: {
      cafe: true,
      title: "A busy summer, up the chain",
      text: `Kōwhai uses about ${CHAIN_DEMAND[0]}kg of coffee a week (from the books). When summer starts it rises ${pc(STEP, 0)} to ${CHAIN_DEMAND[CHAIN_DEMAND.length - 1]}kg, and stays there: a swing of **${swings[0].toFixed(1)}kg** a week.

Each link orders what it received plus enough to lift its stock to ${CHAIN_DEFAULT.cover} weeks of its forecast, and forecasts from the last ${CHAIN_DEFAULT.lookback} weeks (assumed rules). The swing in orders, highest week minus lowest:

${CHAIN_LINKS.map((l, i) => `• ${l}: **${swings[i + 1].toFixed(1)}kg**`).join("\n")}

A ${pc(STEP, 0)} change at the counter becomes a swing about ${Math.round(swings[3] / swings[0])} times as big at the importer, who then over-orders, sits on stock, and orders far less for a few weeks. If every link forecast from Kōwhai's **real sales** instead, the importer's swing would be ${sharedTop.toFixed(1)}kg.`,
    },
    tryThis: [
      "Turn on **share real sales** and compare the swings.",
      "Forecast from more weeks (**look back**) or hold fewer weeks of **cover**.",
    ],
    breaks: `The simulator uses one simple ordering rule for everyone, which real businesses don't. It shows how the effect arises, not how big it is in any real chain; that's why the industry evidence matters. Sharing data helps only if partners trust each other and act on it. And protecting against disruptions costs money (spare stock, a second supplier at a worse price), so it's a trade-off, not a free fix.`,
    mistakes: [
      "Reading a supplier's surge in orders as a surge in real demand.",
      "Panic-buying when supply looks short: it makes the shortage worse.",
      "Not knowing which single supplier would stop the business.",
    ],
    drills: ["mgmt-bullwhip-cause", "mgmt-bullwhip-order"],
  },
];
