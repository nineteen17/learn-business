import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { ASSETS_BOOK, ASSETS_RESALE, BOOK_EQUITY, KOWHAI_VALUE as K, LEASE_LEFT, MARKET_PAY, NET_CASH, NORMAL as N, OPERATING_ASSETS, UNPAID_PROFIT, VALUATION, assetSale, shareValue, value } from "./valuation";
import { COMPANY_TAX_RATE } from "./kowhai";
import { Y2_POSITION as Y } from "./cash";
import { SHAREHOLDERS } from "@/data/business";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const noRenew = value({ renewal: 0 });
const sale = assetSale(Math.round(K.byMultiple / 1000) * 1000);
const salePrice = Math.round(K.byMultiple / 1000) * 1000;
const [aroha, ben] = SHAREHOLDERS;
const shares = shareValue(Math.round(K.byMultiple / 1000) * 1000);

/** Part 7 · Valuing, buying and selling a small business */
export const TOPICS_7: Topic[] = [
  {
    slug: "three-ways",
    title: "Three ways to value a business",
    icon: "🏷️",
    blurb: "What its assets would fetch, a multiple of its profit, or its future cash in today's dollars. Each answers a different question.",
    claims: [
      { badge: "settled", claim: "Businesses are valued by multiples of earnings or book value compared with similar businesses, or by discounting their expected future cash flows; the value of the assets sets a floor.", sources: ["pfMultiples", "pfDcfValue"] },
    ],
    idea: `There's no single "right" value for a business: there's what a buyer will pay. Three methods frame the conversation:

• **Assets**: what the business owns, less what it owes, at what the assets would really fetch. For a café that's mostly second-hand equipment and stock. It's the floor: the least the owners should accept, because they could close and sell up instead.
• **An [[earnings-multiple|earnings multiple]]**: a year's profit × a number that similar businesses have sold for. Quick and widely used. A multiple is a shortcut for a required return: paying 3× a profit of $1 means earning a third of the price back each year.
• **Discounted cash flow** ([[dcf-valuation|DCF]]): the future cash the business will produce, year by year, discounted at the buyer's required return (Part 2's NPV, applied to a whole business). The most complete, and the most sensitive to its guesses.

All three start from a **normalised** profit (next topic), and they value the **business**, its [[enterprise-value|enterprise value]]. Buying the company's shares also buys its cash and its debts, so the share price is the business's value plus its cash, less what it owes.`,
    example: {
      title: "Three answers for Kōwhai",
      cafe: true,
      text: `From the end of year 2 (worked through in the next two topics):

• **Assets**, sold off one by one: about **${$0(ASSETS_RESALE)}**. The fit-out is worth nothing to anyone who isn't running a café on that site.
• **Multiple**: ${VALUATION.multiple}× normalised profit of ${$0(N.ebit)} = **${$0(K.byMultiple)}**.
• **DCF**: the after-tax profit for the ${K.years} years the lease could run, at an ${pc(VALUATION.rate, 0)} required return = **${$0(K.dcf)}**.

The earning methods are ten times the assets. The difference is [[goodwill|goodwill]]: what a buyer pays for a café that already has customers, staff and a site.`,
    },
    breaks: `Multiples for small private businesses come from deals that are rarely published, so the "market" multiple is often a broker's rule of thumb. DCF needs forecasts and a required return, both judgements. Asset values ignore what makes a going business worth more than its parts. A valuer uses more than one and explains why they differ.`,
    mistakes: [
      "Valuing a business at its book equity: the balance sheet shows cost less depreciation, not what anything would sell for or what the business earns.",
      "Adding the business's cash to a multiple of profit that already includes the interest that cash earns (counting it twice).",
    ],
    drills: ["fin-multiple-value"],
  },
  {
    slug: "normalising-profit",
    title: "Normalising profit",
    icon: "🧽",
    blurb: "Before valuing, adjust the profit to what a new owner would earn: market pay for the owners' work, no one-offs, no interest.",
    claims: [
      { badge: "settled", claim: "Valuation by multiples or discounted cash flow starts from a measure of ongoing earnings, adjusted to remove items that won't continue under a new owner.", sources: ["pfMultiples", "ibBuying"] },
    ],
    idea: `The profit in a small company's accounts depends on choices its owners made: how much they paid themselves, what they ran through the business, and how it's funded. A buyer wants the profit **the business** makes, run normally by someone paid to do it. So the profit is [[normalised-profit|normalised]]:

• **Owners' pay at market rates.** Take out what the owners paid themselves and put in what it would cost to employ people to do their work. Owners who pay themselves little make the profit look bigger than any buyer would see; this is the most common way small businesses are overvalued.
• **One-offs out.** A gain on selling an asset, an insurance payout, a year of unusual repairs.
• **Interest out.** How the business is funded is the buyer's choice, so value it before interest (EBIT, earnings before interest and tax) and deal with the debt separately.
• **Personal costs out**, if any are run through the business, and **rent at market** if the owners also own the building.`,
    example: {
      title: "Kōwhai's year 2, normalised",
      cafe: true,
      text: `• Profit before tax, from the books: ${$0(N.pbt)}.
• Add back interest on the loan: +${$0(N.interest)}.
• Take out the one-off gain on selling the old till: −${$0(N.oneOff)}.
• Add back what Aroha and Ben were paid: +${$0(N.ownersPaid)}.
• Take off what their work would cost to employ: a full-time café manager for Aroha's job, ${$0(MARKET_PAY.aroha)} (assumed); Ben's weekend shifts at Leo's wage and his bookkeeping at $35 an hour, ${$0(MARKET_PAY.ben)}; plus ${pc(MARKET_PAY.kiwiSaver)} employer KiwiSaver: −${$0(N.market)}.
• **Normalised profit before interest and tax: ${$0(N.ebit)}**; after 28% tax, ${$0(N.afterTax)}.

Ben and Aroha paid themselves close to market, so the adjustments nearly cancel. Had they paid themselves nothing, the books would show ${$0(UNPAID_PROFIT)} of profit, and a seller quoting a multiple of that would be asking ${$0(UNPAID_PROFIT * VALUATION.multiple)}, more than double, for the same café.`,
    },
    breaks: `"Market pay" is a judgement: what would a manager good enough to replace Aroha cost? A buyer who will work in the business themselves may see their own wage as part of the return, and value it higher. And one year's profit may not be typical: valuers often average two or three years, or use a forecast.`,
    mistakes: [
      "Valuing on profit before the owners' pay, as if their 60-hour weeks were free.",
      "Leaving one-off gains in, or taking out costs that will actually continue.",
    ],
    drills: ["fin-normalise"],
  },
  {
    slug: "what-is-kowhai-worth",
    title: "What is Kōwhai worth?",
    icon: "☕",
    blurb: "All three methods side by side, with the assumptions on sliders. The lease turns out to matter as much as the profit.",
    claims: [
      { badge: "settled", claim: "A business's value by discounted cash flow is the present value of the cash it is expected to produce over its life, discounted at the investor's required return.", sources: ["pfDcfValue", "pfNpv"] },
      { badge: "mostly", claim: "Private companies sell for lower multiples of earnings than similar listed companies; one US study found them 20–30% lower.", sources: ["koeplin2000"] },
    ],
    interactive: "valuation",
    idea: `Put the methods side by side and the questions that matter become clear:

• **How long will the profit last?** A café's profit depends on its site. Kōwhai has ${LEASE_LEFT} years left on its lease. If it can be renewed, a buyer gets ten years of profit; if not, four. That's the biggest single swing in the value.
• **What return does a buyer need?** Someone buying one café, on one lease, that they may have to run themselves, wants much more than a share-market return. Part 3's build-up gave about 13% for Ben and Aroha; a buyer starting fresh might want 15–25%.
• **What multiple does that imply?** With no growth, a multiple of after-tax profit is 1 ÷ the required return. A 20% return means 5× after-tax profit, about 3.6× profit before tax. Small cafés commonly change hands at low multiples like this, which is the high return small-business buyers demand.

Then the price of the **shares** adds Kōwhai's cash less everything it owes.`,
    example: {
      title: "Kōwhai at 31 March 2028",
      cafe: true,
      text: `• **Assets** (sold one by one): ${$0(ASSETS_RESALE)}. At book value they'd be ${$0(ASSETS_BOOK)}.
• **Multiple**: ${VALUATION.multiple}× ${$0(N.ebit)} = **${$0(K.byMultiple)}**. After tax, a buyer at that price earns ${pc(K.impliedReturn, 0)} a year on it.
• **DCF** at ${pc(VALUATION.rate, 0)}: with a 6-year renewal (${K.years} years), **${$0(K.dcf)}**; with no renewal (${LEASE_LEFT} years), **${$0(noRenew.dcf)}**.

Call the café worth about ${$0(salePrice)}. The company also holds ${$0(NET_CASH)} of cash after paying everything it owes (including the loan, tax and Ben and Aroha's undrawn salaries), so its shares are worth about **${$0(shares)}**, against ${$0(BOOK_EQUITY)} of equity in the books. ${aroha.name.split(" ")[0]}'s ${pc(aroha.pct, 0)} is about ${$0(shares * aroha.pct)} and ${ben.name.split(" ")[0]}'s ${pc(ben.pct, 0)} about ${$0(shares * ben.pct)}, for the ${$0(aroha.shares + ben.shares)} they put in two years earlier.

This is also the starting point for pricing a new shareholder (Part 6): selling 35% of the company would mean 35% of all of this, not just of a new site.`,
    },
    tryThis: [
      "Set the lease renewal to none. How much of the value disappears?",
      "Raise Aroha's market salary to $80,000. What happens to the profit, and the value?",
      "Find the multiple that gives the same value as the DCF.",
    ],
    breaks: `Every input is an estimate, and the tool shows how far the answer moves. The DCF assumes the equipment is replaced as it wears out (spending about equal to depreciation) and no growth; a buyer with plans for growth may pay more, but shouldn't pay the seller for growth the buyer will create. The study on private company discounts is about larger US firms; there's little published evidence on what small NZ cafés sell for.`,
    mistakes: [
      "Quoting one number as \"the value\" without saying what it assumes about the lease and the owners' pay.",
      "Forgetting the company's cash and debts when moving from the café's value to the share price.",
    ],
    drills: ["fin-implied-return"],
  },
  {
    slug: "goodwill",
    title: "Goodwill and what you're really buying",
    icon: "🤝",
    blurb: "The price above the assets pays for customers, staff, a name and a site. Some of it walks out the door with the seller.",
    claims: [
      { badge: "settled", claim: "Goodwill is the value of a business beyond its identifiable assets, from things such as reputation, customers, skilled staff and location; it's recorded only when a business is bought.", sources: ["paGoodwill"] },
      { badge: "settled", claim: "For tax, goodwill can't be depreciated; personal or business goodwill is generally a capital (non-taxable) receipt, but goodwill tied to the premises or a lease, as for restaurants, is usually taxable.", sources: ["itaIntangibles", "irdBusinessSale"] },
    ],
    idea: `[[goodwill|Goodwill]] is the part of the price that isn't for things you can list: the price less the value of the assets. For a café it pays for:

• **The customers**: regulars, catering clients, online reviews.
• **The staff**: trained baristas who already know the regulars' orders.
• **The site**: foot traffic, and the **lease** that lets you stay there. No lease, no site goodwill.
• **The name and the systems**: suppliers, recipes, the till set-up.

Some goodwill belongs to the business and transfers to a buyer. Some is **personal**: customers who come for Aroha. If she leaves, they may too. That's why buyers ask the seller to stay on for a handover, and pay part of the price later, depending on results (an [[earn-out|earn-out]]).

In the accounts, goodwill appears only when a business is bought: a café that built its own customers never records it. For NZ tax, goodwill isn't depreciable, and the type matters: goodwill from reputation and customers is generally capital and not taxed, while [[site-goodwill|site goodwill]], tied to the premises or a lease (IRD names restaurants as an example), is usually taxable to the seller.`,
    example: {
      title: "What a buyer of Kōwhai would pay for",
      cafe: true,
      text: `At about ${$0(salePrice)} for the café, against ${$0(ASSETS_RESALE)} for its assets sold one by one, about **${$0(salePrice - ASSETS_RESALE)}** is goodwill: over 90% of the price.

How much of it transfers? The lease (${LEASE_LEFT} years left) and the staff, Mia and Leo, mostly do. Aroha's relationships with the regulars and the catering clients are more personal. A careful buyer would want her to stay for a few months, and might hold back part of the price until the sales are shown to continue.`,
    },
    breaks: `Splitting goodwill into "personal" and "business", or "site" and "other", is a judgement, and the tax depends on it, so take advice. Accounting rules on goodwill (testing it each year for impairment) apply to larger companies' accounts; small companies on simpler reporting standards may treat it differently.`,
    mistakes: [
      "Paying for goodwill that depends on the seller staying, without making them stay.",
      "Assuming all goodwill is tax-free: goodwill tied to a lease can be taxable.",
    ],
    drills: ["fin-goodwill"],
  },
  {
    slug: "buying-a-business",
    title: "Buying a business: due diligence and deal terms",
    icon: "🔍",
    blurb: "Check the numbers, the lease and the staff before you sign. Then use the deal terms to share the risk with the seller.",
    claims: [
      { badge: "settled", claim: "A buyer should find out why the owner is selling, whether the profit is real and can continue, how the price was set, and whether customers are loyal to the owner; a non-compete clause stops the seller opening a rival business.", sources: ["ibBuying"] },
      { badge: "settled", claim: "Payments for a restrictive covenant are income of the person who gives it, except on the sale of a business where the buyer and seller agree in writing and the seller doesn't keep working for the buyer.", sources: ["itaRestrictive", "irdBusinessSale"] },
    ],
    idea: `[[due-diligence|Due diligence]] is checking that what you're buying is what you were told. For a café:

• **The numbers**: two or three years of accounts, GST returns and bank statements, which should agree with each other. Takings in a café can be cash; are they all in the books?
• **The lease**: years left, rights of renewal, the next rent review, whether the landlord will agree to transfer it, and any personal guarantee you'll have to give.
• **The staff**: who's employed, on what terms, and their holiday pay owed (a buyer of the shares takes it on).
• **The equipment**: age and condition, and whether any of it is leased or has security over it (search the PPSR).
• **Why it's for sale.** A retiring owner is one thing; a new rival opening next door is another.

Then the deal terms share the risk:

• An [[earn-out|earn-out]]: part of the price is paid later, if sales or profit hold up.
• [[vendor-finance|Vendor finance]]: the seller lends part of the price, so they keep an interest in the business succeeding.
• A [[restraint-of-trade|restraint of trade]]: the seller agrees not to open a competing café nearby for some years.
• A handover period, and warranties: promises about the accounts, with money back if they're wrong.`,
    example: {
      title: "If someone offered to buy Kōwhai",
      cafe: true,
      text: `A buyer offering about ${$0(salePrice)} for the café might propose:

• ${$0(salePrice * 0.8)} on settlement, and ${$0(salePrice * 0.2)} after 12 months if sales are at least 90% of year 2's ${$0(Y.revenue)} (an earn-out).
• Aroha stays three months to introduce the regulars and the catering clients.
• A restraint: neither Ben nor Aroha opens a café within 3 km for three years.
• The landlord, Esplanade Properties, agrees to transfer the lease, with its ${LEASE_LEFT} years left and a right of renewal.

For Ben and Aroha, the earn-out moves risk onto them: they'd want it tied to things they can still influence, or a higher price for taking it on.`,
    },
    breaks: `Due diligence costs money (an accountant's and a lawyer's time) and can't find everything: a buyer still relies on warranties, which are only as good as the seller's ability to pay. Earn-outs cause disputes when the new owner changes how the business runs. A restraint has to be reasonable in area and time to be enforced.`,
    mistakes: [
      "Agreeing a price before reading the lease: a short lease with no renewal can be worth far less.",
      "Buying the shares without checking for debts and staff entitlements that come with the company.",
    ],
    drills: ["fin-deal-terms"],
  },
  {
    slug: "selling-and-tax",
    title: "Selling, tax and succession",
    icon: "🔑",
    blurb: "Selling the shares or the café's assets: two kinds of sale, taxed differently. NZ has no general capital gains tax, but depreciation comes back.",
    claims: [
      { badge: "settled", claim: "In an asset sale, the price is split between classes of property (stock, depreciable property, goodwill and so on), and buyer and seller must use the same split; equipment sold above its tax value gives depreciation recovery income.", sources: ["itaAllocation", "itaRecovery", "irdBusinessSale"] },
      { badge: "settled", claim: "The sale of a business as a going concern between GST-registered parties is zero-rated if they agree so in writing.", sources: ["gstGoingConcern"] },
      { badge: "settled", claim: "Gains on selling shares in a company you run a business through are usually not taxable, unless the shares were bought for resale or the seller deals in shares.", sources: ["itaPersonalProperty", "irdBusinessSale"] },
    ],
    idea: `There are two ways to sell a company's business:

• A [[share-sale|share sale]]: Ben and Aroha sell their shares. The buyer gets the company as it is: its café, its cash, its debts and its history. For the sellers, the gain is usually not taxable in NZ, and there's no GST on shares. Simpler, but the buyer takes on any hidden problems, so expect tougher warranties.
• An [[asset-sale|asset sale]]: the company sells the café (equipment, stock, goodwill, the lease) and keeps its cash and debts. The buyer starts clean. The tax depends on how the price is split.

How an asset sale's price is taxed:

• **Stock**: taxable at its sale price.
• **Equipment**: sold above its tax value gives [[accounting:depreciation-recovery|depreciation recovery]], up to the depreciation (and Investment Boost) claimed. The buyer depreciates it again from what they paid.
• **Goodwill**: generally not taxable (but see site goodwill, last topic), and the buyer can't depreciate it. So sellers prefer more of the price on goodwill and buyers more on equipment. The [[purchase-price-allocation|purchase price allocation]] rules make them agree one split and both use it.
• **GST**: zero-rated if it's sold as a [[accounting:going-concern|going concern]] between registered parties, agreed in writing.

After an asset sale the company holds the cash. Getting it to the owners is a dividend or a liquidation, with their own tax rules: take advice. **Succession**, handing the business to family or staff, is a sale too, often at a lower price with vendor finance.`,
    example: {
      title: `Kōwhai's café sold for ${$0(salePrice)} (an asset sale)`,
      cafe: true,
      text: `A split the buyer and Kōwhai might agree:

• Equipment at book value, ${$0(sale.equipmentPrice)}. Its tax value is only ${$0(sale.equipmentTaxValue)} (Investment Boost and tax depreciation ran ahead of the books), so ${$0(sale.recovered)} is depreciation recovered: ${$0(sale.taxOnRecovery)} of tax at ${pc(COMPANY_TAX_RATE, 0)}.
• Stock at cost, ${$0(sale.stock)}: taxable income, but its cost is deductible, so no profit on it.
• Goodwill, the rest: **${$0(sale.goodwill)}**. If it's business goodwill, not taxed; if any is site goodwill tied to the lease, that part is.
• GST: zero-rated as a going concern, so no GST changes hands.

The equipment items: ${OPERATING_ASSETS.filter((a) => !["stock", "prepaid", "bond"].includes(a.id)).map((a) => `${a.name.toLowerCase()} (book ${$0(a.book)}, tax ${$0(a.tax)})`).join("; ")}.`,
    },
    breaks: `This is an overview: the purchase price allocation rules, the goodwill split, earn-out payments and getting the cash out of the company all have details that change the tax. IRD's own guidance says to talk to a tax adviser early. The value of selling shares rather than assets also depends on the company's imputation credits and any tax losses, which can be lost when ownership changes.`,
    mistakes: [
      "Assuming there's no tax at all on selling a business because NZ has no general capital gains tax.",
      "Charging GST on a going-concern sale, or not recording the zero-rating agreement in writing.",
    ],
    drills: ["fin-recovery", "fin-sale-type"],
  },
];
