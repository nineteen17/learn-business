import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { BINOMIAL_EXAMPLE as BX, IMPORT, INSURANCE, OPTION_EXAMPLE as OX, SWAP, afterLoss, binomial, nzdCost, putFromCall, swapYear } from "./derivatives";

const $0 = (n: number) => money(n, { dp: 0 });
const $2 = (n: number) => money(n, { dp: 2 });
const pc = (n: number, dp = 1) => pct(n, dp);
const [low, mid, high] = IMPORT.scenarios;
const fwdCost = nzdCost(IMPORT.usd, IMPORT.forward);
const call = binomial({ ...BX, kind: "call" }), put = binomial({ ...BX, kind: "put" });
const parityPut = putFromCall(call.value, BX.price, BX.strike, BX.rate);
const fire = afterLoss(40_000);

/** Part 11 · Risk management and derivatives */
export const TOPICS_11: Topic[] = [
  {
    slug: "business-risks",
    title: "What risks a business faces",
    icon: "🌪️",
    blurb: "Prices it pays, prices it charges, exchange rates and interest rates. Some risks are worth managing; hedging and speculating use the same tools for opposite ends.",
    claims: [
      { badge: "settled", claim: "Firms face risks from commodity prices, exchange rates and interest rates; reducing exposure to a risk is hedging, while betting on the direction of a price is speculating.", sources: ["pfRiskMgmt", "pfCommodity"] },
    ],
    idea: `Part 3 was about the risk investors carry. This Part is about the risks a business runs day to day, and what it can do about them. The main ones:

• **Commodity prices**: what the business pays for raw materials. For a café, coffee beans and milk. The world price of Arabica coffee beans has swung from about 50 US cents a pound to over $3 within two decades.
• **Exchange rates**: anything bought or sold in another currency. An NZ café buying an Italian espresso machine priced in euros or US dollars doesn't know its NZ-dollar cost until it pays.
• **Interest rates**: a floating loan's cost moves with rates (Part 4).
• **Credit**: customers who don't pay (the Accounting course's bad debts).

[[hedging|Hedging]] means taking a position that offsets a risk you already have, to make results more predictable. [[speculation|Speculating]] means taking on a risk to profit from a guess about where a price will go. They use the same tools (forwards, futures, swaps and options, in the rest of this Part); the difference is whether the position cancels a risk or creates one.

Not every risk is worth hedging. Small, frequent ones (a few cents on milk) are cheaper to absorb. The ones that matter are those big enough to threaten the business: a large purchase in a foreign currency, a loan that could become unaffordable, a single supplier.`,
    example: {
      title: "Kōwhai's risks",
      cafe: true,
      text: `• **Coffee beans**: Kōwhai pays its roaster in NZ dollars, but green beans are traded worldwide in US dollars, so world prices and the exchange rate reach the café as price rises from its roaster. Kōwhai's defence is its own prices (the Management course's pricing topics) and shopping around.
• **Exchange rate**: the next espresso machine is imported (next topic).
• **Interest rate**: none on the current loan, which is fixed (Part 4). A floating loan for the second site would add some.
• **Disaster**: fire, flood or a broken machine. Insurance (the last topic).`,
    },
    breaks: `The textbook risks are the measurable ones. For a small business the biggest risks are often not tradable at all: losing a key person, a new competitor, the landlord not renewing. No derivative covers those; cash buffers (Part 5) and diversification of customers and suppliers do.`,
    mistakes: [
      "Calling a bet on prices a hedge because it uses the same contract.",
      "Hedging small, frequent risks that cost more to cover than to absorb.",
    ],
    drills: ["fin-hedge-or-bet"],
  },
  {
    slug: "forwards-futures",
    title: "Forwards and futures",
    icon: "📅",
    blurb: "Agree a price today for something you'll buy later. You give up any gain to remove the loss.",
    claims: [
      { badge: "settled", claim: "A forward contract fixes today the price of an exchange at a future date; futures are standardised forward contracts traded on an exchange. Either can hedge a commodity or currency exposure, removing losses and gains alike.", sources: ["pfCommodity", "pfFx", "mitForwards"] },
    ],
    interactive: "forward",
    idea: `A [[forward-contract|forward contract]] is an agreement today to buy or sell something on a future date at a price fixed now. No money changes hands until then.

A café that will pay US dollars in six months can agree a forward with its bank: the bank will sell it the dollars at today's agreed rate, whatever happens to the exchange rate. The café now knows its NZ-dollar cost exactly.

The trade-off: if the NZ dollar **rises** in the meantime, the café would have done better without the forward. A hedge removes the gain along with the loss. That's the point: certainty, not profit.

[[futures-contract|Futures]] are the same idea, standardised (set sizes and dates) and traded on an exchange, with gains and losses settled every day. Coffee roasters and dairy companies use them for beans and milk powder. A business that wants a contract tailored to its exact amount and date uses a forward from its bank.

The forward rate isn't a forecast. It's set by the interest rates in the two currencies: the currency with the higher interest rate trades at a discount for future delivery, so that nobody can profit by borrowing in one and lending in the other.`,
    example: {
      title: `An espresso machine priced at US$${IMPORT.usd.toLocaleString("en-NZ")}`,
      cafe: true,
      text: `Kōwhai orders its next machine for US$${IMPORT.usd.toLocaleString("en-NZ")}, paid on delivery in 6 months (example figures). Today NZ$1 buys US$${IMPORT.spot.toFixed(2)}, so it would cost ${$0(nzdCost(IMPORT.usd, IMPORT.spot))}.

What it costs in NZ dollars in 6 months, unhedged:

• NZ$1 = US$${low.toFixed(2)} (NZ dollar falls): **${$0(nzdCost(IMPORT.usd, low))}**.
• NZ$1 = US$${mid.toFixed(2)} (no change): **${$0(nzdCost(IMPORT.usd, mid))}**.
• NZ$1 = US$${high.toFixed(2)} (NZ dollar rises): **${$0(nzdCost(IMPORT.usd, high))}**.

With a forward at US$${IMPORT.forward.toFixed(3)}, it costs **${$0(fwdCost)}** whatever happens. Kōwhai gives up the chance of saving ${$0(fwdCost - nzdCost(IMPORT.usd, high))} to avoid the risk of paying ${$0(nzdCost(IMPORT.usd, low) - fwdCost)} more.`,
    },
    tryThis: [
      "Move the exchange rate at payment. Where do the hedged and unhedged costs cross?",
    ],
    breaks: `A forward is a binding obligation: if the order is cancelled, Kōwhai still has to buy the dollars and sell them back at whatever the rate is. Futures need cash to cover daily losses, which can strain a small firm even when the hedge works overall. And a hedge on part of an exposure only removes part of the risk.`,
    mistakes: [
      "Judging a hedge by whether it made money: its job was to remove the risk.",
      "Reading the forward rate as the bank's forecast of the future exchange rate.",
    ],
    drills: ["fin-forward"],
  },
  {
    slug: "swaps",
    title: "Swaps",
    icon: "🔄",
    blurb: "Exchange one stream of payments for another. The usual one turns a floating-rate loan into a fixed one.",
    claims: [
      { badge: "settled", claim: "In an interest rate swap, two parties exchange interest payments on a notional amount, one paying a fixed rate and the other a floating rate; a borrower with a floating loan can use one to fix its cost.", sources: ["pfInterestRisk"] },
    ],
    idea: `An [[interest-rate-swap|interest rate swap]] is an agreement to exchange interest payments on an agreed amount (the **notional** amount, which itself never changes hands). One side pays a **fixed** rate; the other pays a **floating** rate that moves with the market.

Why would anyone do it? A business with a floating-rate loan that wants certainty can agree with its bank to **pay fixed and receive floating**:

• It pays its lender the floating rate plus its margin, as before.
• Under the swap it receives the floating rate and pays the fixed rate.
• The floating parts cancel. What's left is the fixed rate plus the margin.

In practice the two payments under the swap are netted: only the difference changes hands each period. Part 4's break fees come from the same logic: if rates have fallen, ending a fixed arrangement early means giving up a rate above the market's, and someone has to be paid for that.`,
    example: {
      title: `A ${$0(SWAP.principal)} floating loan, fixed by a swap`,
      text: `A business borrows ${$0(SWAP.principal)} at the floating rate + ${pc(SWAP.margin, 0)}, and swaps to pay ${pc(SWAP.fixed)} fixed and receive floating (example figures). Over a year:

${SWAP.floats.map((f) => { const y = swapYear(f); return `• Floating at ${pc(f)}: loan interest ${$0(y.loanInterest)}; under the swap it ${y.swapNet > 0 ? `pays ${$0(y.swapNet)}` : y.swapNet < 0 ? `receives ${$0(-y.swapNet)}` : "pays nothing"}; total **${$0(y.total)}**.`; }).join("\n")}

Whatever the floating rate does, the cost is ${$0(swapYear(SWAP.fixed).total)}: ${pc(SWAP.fixed)} + ${pc(SWAP.margin, 0)} on ${$0(SWAP.principal)}.`,
    },
    breaks: `A swap fixes the rate but not the loan: if the loan is repaid early, the swap continues, and cancelling it costs money if rates have fallen. Each side relies on the other paying (counterparty risk). And the fixed rate includes the bank's margin, so certainty isn't free.`,
    mistakes: [
      "Thinking the notional amount is exchanged: only the interest difference is paid.",
      "Repaying a loan early and forgetting the swap attached to it.",
    ],
    drills: ["fin-swap"],
  },
  {
    slug: "options",
    title: "Options",
    icon: "🎟️",
    blurb: "The right, but not the duty, to buy or sell at a set price. Calls, puts, payoff diagrams, and why a call and a put are linked.",
    claims: [
      { badge: "settled", claim: "A call option gives the right to buy, and a put the right to sell, an asset at a set strike price on or before an expiry date; the buyer pays a premium for the right, and exercises only when it pays to.", sources: ["pfFx", "mitOptions"] },
    ],
    interactive: "payoff",
    idea: `A forward obliges you to trade. An **option** gives you the **right** to trade, without the obligation:

• A [[call-option|call option]]: the right to **buy** at a set price (the [[strike-price|strike price]]).
• A [[put-option|put option]]: the right to **sell** at the strike price.

The buyer pays the seller (the "writer") a [[option-premium|premium]] up front for that right. At expiry the buyer exercises only if it pays:

• A call is worth the price minus the strike, if the price is above the strike; otherwise nothing.
• A put is worth the strike minus the price, if the price is below the strike; otherwise nothing.

A [[payoff-diagram|payoff diagram]] plots what the option is worth (or the profit, after the premium) against the asset's price at expiry. A bought call has a floor (you lose at most the premium) and no ceiling. A bought put works like insurance on something you own: it pays out when the price falls.

For a business, an option is a hedge that keeps the upside: Kōwhai could buy a call on US dollars instead of a forward, paying a premium to cap the machine's cost but still benefit if the NZ dollar rises.

**Put–call parity** links the prices of a call and a put with the same strike and expiry: owning the share plus a put gives the same result at expiry as a call plus enough cash to pay the strike. So call + the strike's present value = put + share price. If the prices drifted apart, traders could profit risk-free by buying one side and selling the other.`,
    example: {
      title: "Options on a $50 share",
      text: `A share trades at $${OX.price}. A call with a $${OX.strike} strike costs $${OX.callPremium}; a put with the same strike costs $${OX.putPremium} (example figures). At expiry:

• Share at $65: the call is worth $15 (profit $${15 - OX.callPremium}); the put expires worthless (loss $${OX.putPremium}).
• Share at $50: both expire worthless; each buyer loses the premium.
• Share at $35: the call expires worthless (loss $${OX.callPremium}); the put is worth $15 (profit $${15 - OX.putPremium}).

The buyer of the call can't lose more than $${OX.callPremium}. The writer of the call, who took the $${OX.callPremium}, has no limit on what they could lose.`,
    },
    tryThis: [
      "Switch to selling (writing) the call. What's the most you can make, and the most you can lose?",
      "Choose the protective put: own the share and buy a put. What's the worst case now?",
    ],
    breaks: `Payoff diagrams show the value at expiry; before then an option is worth more than its payoff, because there's still time for the price to move (next topic). Writing options without owning the asset can lose without limit. And put–call parity holds exactly only for options that can't be exercised early.`,
    mistakes: [
      "Confusing the right to buy (call) with the right to sell (put).",
      "Forgetting the premium when working out the profit.",
    ],
    drills: ["fin-option-payoff", "fin-put-call"],
  },
  {
    slug: "pricing-options",
    title: "Pricing options",
    icon: "🌳",
    blurb: "An option can be copied with the share and a loan, so it must cost the same as the copy. The binomial model step by step, and Black–Scholes in words.",
    claims: [
      { badge: "settled", claim: "In the binomial model, an option's payoffs can be replicated by holding some of the share and borrowing or lending; to avoid arbitrage the option must cost the same as that portfolio, so its price doesn't depend on investors' views of the probability of a rise.", sources: ["mitOptions", "coxRossRubinstein1979"] },
      { badge: "settled", claim: "The Black–Scholes model prices options from the same no-arbitrage reasoning in continuous time.", sources: ["mitOptions", "blackScholes1973"] },
    ],
    idea: `What should a call option cost? The surprising answer: you don't need to know the chance the share goes up.

The [[binomial-model|binomial model]] keeps it simple. Over one period the share either rises by a set factor or falls by one. Then:

1. Work out the option's payoff in each case.
2. Find a portfolio of the share plus a loan (or deposit) that pays **exactly the same** in both cases. Holding some fraction of a share, called the **delta**, and borrowing the rest does it.
3. The option must cost the same as that portfolio. If it cost more, you'd sell the option and buy the copy, and pocket the difference with no risk; if less, the reverse.

The same answer comes out of a shortcut: weight the two payoffs by a "risk-neutral" probability **q = (1 + r − down) ÷ (up − down)**, and discount at the safe rate.

The [[black-scholes|Black–Scholes]] model does this in continuous time, with the share able to move at every instant. Its price depends on five things: the share price, the strike, the time to expiry, the safe interest rate, and **how volatile the share is**. Volatility is the key one: an option gains from big moves one way and loses at most its premium the other way, so more volatility makes calls and puts both more valuable.`,
    example: {
      title: "A one-step binomial call",
      text: `A share is at $${BX.price}. In a year it will be $${call.su} (up ${pc(BX.up - 1, 0)}) or $${call.sd} (down ${pc(1 - BX.down, 0)}). The safe rate is ${pc(BX.rate, 0)}. A call has a $${BX.strike} strike (example figures).

1. Payoffs: $${call.cu} if the share rises, $${call.cd} if it falls.
2. The copy: hold ${call.delta} of a share ($${(call.delta * BX.price).toFixed(2)}) and borrow ${$2(-call.bond)}. If the share rises: ${call.delta} × $${call.su} = $${call.delta * call.su}, less the loan with interest ($${(-call.bond * (1 + BX.rate)).toFixed(2)}) = $${call.cu}. If it falls: $${call.delta * call.sd} − $${(-call.bond * (1 + BX.rate)).toFixed(2)} = $${call.cd}. The same payoffs.
3. Cost of the copy: $${(call.delta * BX.price).toFixed(2)} − ${$2(-call.bond)} = **${$2(call.value)}**.

The shortcut agrees: q = (1.05 − 0.80) ÷ (1.20 − 0.80) = ${call.q.toFixed(3)}; value = ${call.q.toFixed(3)} × $${call.cu} ÷ 1.05 = ${$2(call.value)}. The put with the same strike is worth ${$2(put.value)}, and put–call parity gives the same: ${$2(call.value)} − $${BX.price} + $${BX.strike} ÷ 1.05 = ${$2(parityPut)}.`,
    },
    breaks: `Real share prices don't move in two steps; the model gets close by using many small steps. Black–Scholes assumes volatility is constant and known, which it isn't, and that you can trade continuously without costs. Market prices imply different volatilities for different strikes, which the basic model can't explain.`,
    mistakes: [
      "Pricing an option by the expected payoff using a guess of the chance the price rises.",
      "Thinking higher volatility makes an option less valuable because it's riskier.",
    ],
    drills: ["fin-binomial"],
  },
  {
    slug: "does-hedging-add-value",
    title: "Does hedging add value?",
    icon: "🤔",
    blurb: "Shareholders can diversify for themselves, so why should a firm hedge? Theory says only when it saves real costs. The evidence is split.",
    claims: [
      { badge: "settled", claim: "In theory, hedging adds value only when risk itself is costly to the firm, for example when outside finance is expensive and hedging keeps cash available for good investments.", sources: ["pfRiskMgmt", "frootScharfsteinStein1993"] },
      { badge: "contested", claim: "The evidence is split: large US firms using currency derivatives were valued about 5% higher, but oil and gas producers that hedged were valued no differently, and most firms' derivative positions are small relative to their size.", sources: ["allayannisWeston2001", "jinJorion2006", "guayKothari2003"] },
    ],
    idea: `By MM's logic (Part 10), hedging shouldn't add value to a listed company: its shareholders can diversify away the risk themselves, more cheaply, and a hedge costs fees and margins. Reducing risk is only worth paying for if risk itself causes **real costs**:

• **Distress**: a bad year could push the firm into financial distress, with all its costs (Part 10).
• **Outside money is dear**: if a cash shortfall forces the firm to drop good projects, or raise money expensively, hedging protects the projects.
• **Tax**: when tax rates rise with income, smoother profits can mean less tax.
• **Owners can't diversify**: true of most small businesses.

The evidence is split. Large US firms that used currency derivatives were valued about 5% higher; a study of oil and gas producers, where hedging can be measured precisely, found it made no difference to value. And most companies' derivative positions turn out to be small, too small to drive much value either way.

For a small business, the last reason usually decides it. Ben and Aroha have most of their wealth in Kōwhai; a bad shock hits them directly. Hedging the big risks (the machine purchase, a large floating loan) is about survival, not value.`,
    example: {
      title: "Two firms, one risk",
      text: `Two firms each face a $1 million currency exposure (example figures).

• **A large listed exporter**, with low debt, plenty of cash and shareholders who hold hundreds of other companies. A bad currency year cuts profit but threatens nothing. Hedging mostly moves risk around at a cost.
• **A small importer** with a large overdraft and one owner. A bad currency year could breach its covenants (Part 4) and force a sale. Hedging protects the business itself.

Same risk, different answers: what matters is what the risk would cost each firm.`,
    },
    breaks: `Studies can't easily tell whether hedging raises value or whether more valuable firms simply hedge more. Firms may also hedge for managers' sake, to smooth their own pay or reputation, which is an agency cost (Part 10). And some "hedging" is speculation in disguise.`,
    mistakes: [
      "Assuming less risk always means more value.",
      "Hedging because competitors do, without asking what the risk would actually cost.",
    ],
    drills: ["fin-hedge-value"],
  },
  {
    slug: "insurance",
    title: "Insurance as risk management",
    icon: "☂️",
    blurb: "Insurance pools many firms' risks, and works like a put option on disaster. Excesses and checks are there because insurance changes behaviour.",
    claims: [
      { badge: "settled", claim: "Insurance pools risk: policyholders pay premiums into a pool that pays those who suffer the insured event. Moral hazard and adverse selection are reasons for excesses, checks and pricing by risk.", sources: ["peInsurance"] },
      { badge: "settled", claim: "A put option works as insurance: it pays out when the value of what you own falls.", sources: ["mitOptions"] },
    ],
    idea: `Insurance is the risk management tool every small business uses. Each policyholder pays a **premium**; the insurer pools them and pays those who suffer a loss. Because the losses of many firms are spread across the pool, each one pays a predictable amount instead of risking a ruinous one.

In option terms, insurance is a **put on disaster**: Kōwhai pays a premium for the right to "sell" its damaged equipment to the insurer at its insured value. Like a put, it costs a little every year and pays out only when things go badly.

Two problems shape every policy (from the Economics course):

• [[economics:moral-hazard|Moral hazard]]: insured people take less care. So policies have an **excess** (the policyholder pays the first part of any loss) and conditions such as alarms or sprinklers.
• [[economics:adverse-selection|Adverse selection]]: those most likely to claim are keenest to buy. So insurers ask questions and charge by risk.

What to insure? The same rule as hedging: the losses the business couldn't survive (fire, a long closure, liability to a customer). Small, frequent losses, such as a broken grinder, are usually cheaper to pay for yourself, which is what a higher excess does.`,
    example: {
      title: "Kōwhai's policy",
      cafe: true,
      text: `In year 2 Kōwhai paid **${$0(INSURANCE.premium)}** (plus GST) for a year's cover, from the books. Say it covers the fit-out and equipment up to ${$0(INSURANCE.insured)} with a ${$0(INSURANCE.excess)} excess (assumed).

A kitchen fire causes ${$0(40_000)} of damage:

• **Without insurance**: Kōwhai pays ${$0(fire.without)}.
• **With insurance**: the insurer pays ${$0(fire.paid)}; Kōwhai is out the ${$0(INSURANCE.excess)} excess plus the ${$0(INSURANCE.premium)} premium = **${$0(fire.with)}**.

In a year with no claim, the premium is the whole cost, like a put that expires unused. That's not money wasted: it's the price of knowing a fire can't close the café for good.`,
    },
    breaks: `Policies have exclusions and limits that matter only when you claim, so read them before. Under-insuring (cover below the real replacement cost) can reduce what's paid. Business interruption cover, for income lost while closed, is usually a separate part of a policy and easy to miss. And insurance doesn't cover the risks no insurer will price.`,
    mistakes: [
      "Insuring small, frequent losses with a low excess, and paying for it in premiums.",
      "Assuming that insuring the equipment also covers the income lost while the café is closed.",
    ],
    drills: ["fin-insurance"],
  },
];
