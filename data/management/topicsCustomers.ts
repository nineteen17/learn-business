import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { AVG_ORDER } from "./operations";
import { REGULAR_A_YEAR } from "./performance";
import {
  AD_DAYS_TO_DETECT, AD_ORDERS_NEEDED, AD_SALES_NEEDED, AD_WON, AUGUST, CARD, CARD_RESULT, CATERING_YEAR, CUSTOMER_TYPES, DAILY_SD,
  DAY_ORDERS, DAY_SALES, DISCOUNT_RATE, FUNNELS, HALF_STAR, RATING, RATIO, SEGMENTS, WINTER_AD, funnelCounts, segmentDay, tenMoreAWeek, typeValue, yearly,
} from "./customers";
import { acquisitionCost, expectedYears } from "@/lib/management/customers";

const $0 = (n: number) => money(n, { dp: 0 });
const pc = (n: number, dp = 1) => pct(n, dp);
const seg = Object.fromEntries(SEGMENTS.map((s) => [s.key, s]));
const offices = FUNNELS[0], catering = FUNNELS[1];
const officeCounts = funnelCounts(offices), cateringCounts = funnelCounts(catering);
const coffee = CUSTOMER_TYPES[0], brunch = CUSTOMER_TYPES[2];
const adCac = acquisitionCost(WINTER_AD.cost, AD_WON);

/** Part 7 · Customers and sales */
export const TOPICS_CUSTOMERS: Topic[] = [
  {
    slug: "segments",
    title: "Who the customers are: segments and targets",
    blurb: "Kōwhai's sales split into four groups of customers, what each wants, and what winning more of each is worth.",
    claims: [
      { badge: "settled", claim: "Market segmentation divides a market into groups of customers with similar needs or behaviour (for example by where they are, who they are, or how and when they buy), so a business can choose which groups to target and shape its offer for them.", sources: ["osmkSegment", "osmkTarget"] },
    ],
    interactive: "segments",
    idea: `"Our customers" isn't one group. A [[market-segment|market segment]] is a group of customers who want similar things and behave alike: they come at the same time, for the same reason, and spend about the same.

Segments can be drawn by **where** people are (the offices across the road), **who** they are (families, students), or **how and when** they buy (a takeaway at 7:30am, brunch on Saturday). For a café, when and why people come is usually the most useful split, because it decides the menu, the roster and the price.

Then comes **targeting**: choosing which segments to serve first. A [[target-market|target market]] is a segment the business deliberately designs for. Trying to please everyone equally usually means pleasing no one much: the commuter wants speed, the brunch family wants a table and time.

Segments also differ in what they're **worth**. A segment's value is its customers × how often they come × their [[average-spend|average spend]] × the [[contribution-margin-ratio|contribution margin]]. A big spender who comes once a year can be worth less than a $6 coffee bought four times a week.

Segments link to ideas elsewhere: charging different groups different prices is [[economics:price-discrimination|price discrimination]], and catering is a business-to-business segment with its own way of selling (next topic).`,
    example: {
      cafe: true,
      title: "Kōwhai's four segments",
      text: `Year 1's café sales were ${$0(DAY_SALES * 365)}: ${$0(DAY_SALES)} on an average day from about ${Math.round(DAY_ORDERS)} orders. Split by when and why people come (the split is assumed; the totals are the books'):

${SEGMENTS.map((s) => `• **${s.name}** (${s.when}): ${pc(s.share, 0)} of orders at ${money(s.spend)} each, ${$0(segmentDay(s).sales)} a day. ${s.wants}`).join("\n")}

Plus **catering**, sold to businesses: ${CATERING_YEAR.jobs} jobs and ${$0(CATERING_YEAR.sales)} in year 1.

Ten more orders a week is worth very different amounts: about ${$0(tenMoreAWeek(seg.commuters))} of contribution a year from morning coffee, but ${$0(tenMoreAWeek(seg.lunch))} from lunch and ${$0(tenMoreAWeek(seg.brunch))} from brunch. Kōwhai's target segments are the commuters and the lunch crowd: the offices are why it chose the street, and they come back week after week.`,
    },
    tryThis: [
      "Compare each segment's **share of orders** with its **share of sales**.",
      "Look at the **10 more orders a week** column: which segment is worth winning?",
      "Move one segment's spend and watch the total drift away from the books.",
    ],
    breaks: `Segments are a simplification. The same person is a commuter on Tuesday and a brunch customer on Saturday, and a "segment" in a spreadsheet may not be a real group with shared needs. Without a till that records who buys (a loyalty app, or card data), the split is an estimate. And choosing a target means accepting you'll serve the others less well, which is a real cost if a segment shrinks (the offices move out).`,
    mistakes: [
      "Valuing a segment by its spend per visit and forgetting how often it comes.",
      "Targeting everyone: an offer built for no one in particular.",
      "Treating an estimated split as measured fact.",
    ],
    drills: ["mgmt-segment-value"],
  },
  {
    slug: "finding-customers",
    title: "How customers find you, and how a business sells",
    blurb: "The funnel from noticing Kōwhai to becoming a regular, and selling catering to businesses: enquiry, quote, booking.",
    claims: [
      { badge: "settled", claim: "Marketers track customers through a funnel from awareness to purchase and measure how many move from each step to the next; the cost of winning customers is the sales and marketing spend divided by the new customers won.", sources: ["osmkMetrics"] },
      { badge: "settled", claim: "Selling to business customers follows a process: finding and qualifying prospects, preparing, presenting, handling objections, closing, and following up after the sale.", sources: ["osmkSelling"] },
      { badge: "settled", claim: "A channel is the route by which a product reaches its customers, directly or through intermediaries such as a delivery platform.", sources: ["osmkChannels"] },
    ],
    interactive: "funnel",
    idea: `Before anyone becomes a regular, they pass through a series of steps. Marketers draw these as a [[sales-funnel|funnel]], because fewer people make it through each one:

• **Notice** the business (walking past, a sign, a Google search, a friend's recommendation).
• **Try** it once.
• **Come back**.
• **Become a regular**.

The share who move from one step to the next is the [[conversion-rate|conversion rate]]. Multiply the rates together and you have the share who end up as regulars. The useful question is **which step loses the most people**, because that's where a fix is worth the most. A bigger sign helps people notice; it does nothing if first-timers had a slow, cold coffee and never came back.

The routes customers come by are the business's **channels**: the street, Google Maps, social media, word of mouth, and delivery apps (Part 2 worked out what an app's commission costs). Each channel has its own funnel and its own cost.

**Selling to businesses works differently.** Catering is bought by an office manager or a school, for a group, on an invoice. It's **personal selling**: answering an enquiry quickly, a clear quote, a follow-up call, delivering well, and asking for the next booking. The steps are the same funnel: enquiries → quotes → bookings → repeat bookings. A catering client invoiced on credit becomes a debtor in the books ([[accounting:accounts-receivable|accounts receivable]]), so getting paid is part of the sale.`,
    example: {
      cafe: true,
      title: "Two funnels at Kōwhai",
      text: `**A new office block.** ${offices.story} ${offices.steps.map((s, i) => `${s.name}: ${pc(s.rate, 0)}, leaving ${Math.round(officeCounts[i + 1])}`).join("; ")}. About **${Math.round(officeCounts[officeCounts.length - 1])} new regulars**, each worth about ${$0(offices.valueEach)} of contribution a year: ${$0(officeCounts[officeCounts.length - 1] * offices.valueEach)}.

The biggest loss is at "try it once": ${Math.round(officeCounts[1] - officeCounts[2])} people who notice Kōwhai never come in. A "first coffee free" card handed out in the new building's lobby targets exactly that step.

**Catering.** ${catering.story} ${catering.start} enquiries → ${Math.round(cateringCounts[1])} quotes → **${Math.round(cateringCounts[2])} jobs** at about ${$0(catering.valueEach)} each. ${catering.start - Math.round(cateringCounts[1])} enquiries never got a quote: some came too late in the week, and Aroha didn't always reply the same day. Quoting every one, at the same ${pc(catering.steps[1].rate, 0)} success, would add about ${((catering.start - cateringCounts[1]) * catering.steps[1].rate).toFixed(0)} job a year, and following up each quote with a call is the cheapest way to lift the ${pc(catering.steps[1].rate, 0)}.`,
    },
    tryThis: [
      "Raise each step by 10 points, one at a time. Which one adds the most regulars?",
      "Switch to **Catering enquiries** and see what quoting every enquiry does.",
    ],
    breaks: `The funnel looks precise but its early steps are guesses. A café can't see how many people noticed it, and a person who tried it once may come back months later. Real customers don't move in a straight line: a friend's recommendation can take someone straight to "regular". Use the funnel to find the weakest step, not to forecast to the customer.`,
    mistakes: [
      "Spending to get noticed when most people are lost after their first visit.",
      "Leaving catering enquiries unanswered for days: the quote is the sale.",
      "Adding up conversion rates instead of multiplying them.",
    ],
    drills: ["mgmt-funnel"],
  },
  {
    slug: "advertising",
    title: "Does advertising pay?",
    blurb: "What an ad must earn to pay for itself, and why it's so hard to tell whether it did: Kōwhai's $400 Winter warmers campaign.",
    claims: [
      { badge: "settled", claim: "Advertising is judged by metrics such as reach, conversions and return on ad spend (revenue ÷ ad spend); an ad pays for itself only if the extra contribution it causes is more than its cost.", sources: ["osmkAdMetrics", "osContribution"] },
      { badge: "contested", claim: "Whether a given campaign paid is usually unknowable from sales figures: in 25 large field experiments, the typical 95% confidence interval on a campaign's return was over 100 percentage points wide.", sources: ["lewisRao"] },
      { badge: "contested", claim: "Ordinary before-and-after or clicks-based estimates often overstate what ads cause: in eBay's experiments, brand search ads brought no measurable short-term benefit and other search ads returned a fraction of the usual estimates, because many who clicked would have bought anyway.", sources: ["blakeNoskoTadelis"] },
    ],
    interactive: "ad-test",
    idea: `The arithmetic is simple. An ad pays for itself if the **extra** sales it causes, its [[incremental-sales|incremental sales]], earn more contribution than the ad cost:

• **Extra sales needed** = ad cost ÷ [[contribution-margin-ratio|contribution margin ratio]].
• Divide by the [[average-spend|average order]] to get the extra orders needed.

The hard part is the word **extra**. Sales go up and down every day for reasons that have nothing to do with the ad: the weather, a school holiday, a road closed. And many people who see an ad were coming anyway.

**The evidence is sobering** (🔴). Economists who ran 25 large advertising experiments for US retailers found that a single person's spending swings so much that the typical campaign's measured return had an uncertainty range over 100 percentage points wide: it could have lost money or doubled it, and the data couldn't say which. When eBay switched off its search ads in some areas, sales barely moved: most clicks came from people who'd have found eBay anyway. That doesn't mean ads never work; it means **the usual ways of checking flatter them**.

**The misleading metric.** The textbook's [[return-on-ad-spend|return on ad spend]] (ROAS) divides **all** the revenue during the campaign by the ad cost. It counts sales, not profit, and sales that would have happened anyway. A ROAS of 5 can still be a loss.

**What a small business can do:**

• Work out the break-even first, in orders a day. If it's more than you could ever notice, the ad is a bet, not a measurement.
• Run a [[holdout-test|holdout test]]: ads on in some weeks or areas and off in others, chosen in advance, then compare.
• Use an offer that can only come from the ad (a code, "mention this post"), which counts at least some of the extra customers.
• Think in **regulars won**, not one sale: an ad that wins a few regulars can pay many times over (topic 6).`,
    example: {
      cafe: true,
      title: "The Winter warmers campaign",
      text: `In August 2026 Ben spent **${$0(WINTER_AD.cost)}** + GST on a month of social media ads (it's in the books). To pay for itself it needed ${$0(WINTER_AD.cost)} ÷ ${pc(RATIO)} = **${$0(AD_SALES_NEEDED)}** of extra sales: about **${Math.round(AD_ORDERS_NEEDED)} extra orders** at ${money(AVG_ORDER)}, or **${(AD_ORDERS_NEEDED / WINTER_AD.days).toFixed(1)} a day**.

August averaged about ${Math.round(AUGUST.v.customers)} orders a day, and an ordinary day can easily be ${DAILY_SD} more or fewer than the next (assumed). Spotting 2 extra orders a day under that noise would take about **${AD_DAYS_TO_DETECT} days** with the ad and ${AD_DAYS_TO_DETECT} without. Ben will never know from the till whether the ads paid.

What he can know: if the ads won even **${AD_WON} new weekday regulars**, each worth about ${$0(yearly(coffee))} of contribution a year, they paid for themselves several times over. A "show this post for a free cookie" offer would have counted some of them.`,
    },
    tryThis: [
      "Change the ad's cost and see the extra orders a day it must bring.",
      "Make the days **noisier** or the lift **bigger**: how many days would a test need?",
      "Compare **ROAS** with the profit: when does a ROAS above 1 still lose money?",
    ],
    breaks: `The break-even ignores ads that build awareness slowly, which can pay off months later and are even harder to measure. A holdout test on one café has few "areas" to switch off, so weeks must stand in for them, and weeks differ. And the big experiments are mostly about online ads for large US firms; a local café's ads are smaller and more targeted, and nobody has measured those well either.`,
    mistakes: [
      "Judging an ad by the sales during the campaign instead of the extra sales it caused.",
      "Treating return on ad spend as profit.",
      "Deciding an ad 'didn't work' from a few weeks of noisy sales.",
    ],
    drills: ["mgmt-ad-breakeven"],
  },
  {
    slug: "reviews",
    title: "Reviews and word of mouth",
    blurb: "What a better star rating is worth to an independent café, whether replying to reviews helps, and the line on fake reviews.",
    claims: [
      { badge: "mostly", claim: "For independent restaurants, a one-star higher Yelp rating led to 5–9% more revenue; chains' revenue hardly moved. The evidence is one city and one platform.", sources: ["lucaYelp"] },
      { badge: "mostly", claim: "Hotels that began replying to reviews saw ratings rise about 0.12 stars and more reviews, with fewer but longer negative ones; the study is of hotels, not cafés.", sources: ["proserpioZervas"] },
      { badge: "settled", claim: "Posting fake reviews, or presenting paid or rewarded reviews as independent, is conduct in trade that is misleading or likely to mislead, which the Fair Trading Act 1986 prohibits.", sources: ["ftaMisleading"] },
    ],
    interactive: "star-value",
    idea: `Before trying a new café, most people look at its rating. Reviews are [[word-of-mouth|word of mouth]] written down, and they work as a [[economics:signalling|signal]] of quality to people who haven't been yet: [[economics:asymmetric-information|the customer knows less than the café]], and other customers fill the gap.

**How much is a star worth?** One of the best studies used a quirk of Yelp: it rounds ratings to the nearest half star, so a restaurant averaging 3.74 shows 3.5 stars, and one averaging 3.76 shows 4. The two are really the same, so any difference in sales comes from the displayed stars. The answer (🟡): **one more star meant 5–9% more revenue**, almost all of it for **independent** restaurants. Chains have a known name, so their stars mattered little. A local café is exactly where ratings matter most.

**Does replying help?** A study of hotels (🟡) found that once managers started replying to reviews, ratings rose slightly (about 0.12 stars) and they got more reviews, with fewer short, angry ones. A calm, specific reply also speaks to everyone reading later. It's one study, of hotels, so take the size loosely.

**What moves a rating** is mostly the experience: speed in the rush, the coffee, a clean table. Asking happy customers to leave a review is fine. **Faking** reviews, or paying or rewarding people for good ones without saying so, misleads the public and breaks the Fair Trading Act (the Law course's Consumer law Part). And a bad review that's honest opinion isn't defamation (the Law course's Torts Part): reply, don't threaten.`,
    example: {
      cafe: true,
      title: "Half a star for Kōwhai",
      text: `Kōwhai sits at **${RATING.stars} stars** from about ${RATING.reviews} Google reviews (assumed). The two most common complaints are the 8am queue and lukewarm takeaway coffees.

If fixing those lifted the rating half a star, and Luca's 5–9% per star holds here, sales would rise by 2.5–4.5%: about **${$0(HALF_STAR.low)} to ${$0(HALF_STAR.high)}** of contribution a year at Kōwhai's ${pc(RATIO)} margin.

Part 5 costed a second barista for the morning rush; Part 8 (People) costed training on milk temperature. Against the value of half a star, both look cheap. Aroha also starts replying to every review within a day, thanking the good ones and answering the complaints with what's changed.`,
    },
    tryThis: [
      "Set the lift per star anywhere from 5% to 9%, and the stars gained.",
      "Compare the value with what a fix costs a year.",
    ],
    breaks: `Luca's study is one city (Seattle), one platform (Yelp) and one period (2003–2009), and it measures a displayed rating, not a real improvement in the food. Google reviews, and NZ customers, may respond differently. A rating also can't be bought directly: the reliable way to raise it is to fix what the reviews complain about, which has its own cost. And a few early reviews swing a new café's rating a lot, so don't overreact to the first ten.`,
    mistakes: [
      "Treating a rating as marketing instead of a report on the service.",
      "Offering a discount for 5-star reviews: that's a rewarded review, and misleading.",
      "Arguing with reviewers in public.",
    ],
    drills: ["mgmt-star-value"],
  },
  {
    slug: "loyalty",
    title: "Loyalty schemes and repeat customers",
    blurb: "What a stamp card really costs, what loyalty programs do and don't do, and the famous retention claim that doesn't hold up.",
    claims: [
      { badge: "settled", claim: "Loyalty programs are a form of sales promotion that rewards customers with points or free items for repeat buying, and are now often run through an app.", sources: ["osmkSalesPromo"] },
      { badge: "mostly", claim: "Across 429 effect sizes from 30 years of studies, loyalty programs do increase loyalty, mainly how often people buy rather than how they feel about the brand; how much depends on the design and the industry.", sources: ["belliLoyalty"] },
      { badge: "contested", claim: "The widely repeated claim that a 5% rise in customer retention raises profits by 25–95% comes from a handful of firm examples, not a general finding; when tested on four firms' customer data, loyalty and profit were only weakly to moderately linked.", sources: ["reichheldSasser", "reinartzKumar"] },
      { badge: "mostly", claim: "Small brands have fewer buyers, and those buyers are also slightly less loyal ('double jeopardy'), so growth comes mainly from more customers rather than more loyalty; it's well established for brands of packaged goods, less tested for a single local business.", sources: ["ehrenbergDj"] },
      { badge: "settled", claim: "Commercial emails and texts need the recipient's consent (express, reasonably inferred, or deemed from a published business address) and a working, free unsubscribe; an unsubscribe takes effect within 5 working days.", sources: ["uema"] },
    ],
    interactive: "stamp-card",
    idea: `A [[loyalty-program|loyalty program]] rewards people for coming back: a stamp card, points in an app, a free birthday coffee. Retention matters for a café: the [[retention-rate|retention rate]] (the share of customers still coming a year later) drives most of a regular's value (next topic).

**What a stamp card really costs.** "Buy 9, get the 10th free" is a **discount** of up to 10% on coffee, and it goes mostly to people who were coming anyway. The free coffee costs the price the regular would have paid, not just the beans and milk. So the card pays only if it brings **extra** visits, and Part 2's [[price-promotion|discount maths]] says how many. Some rewards are never claimed (cards get lost), which lowers the cost.

**What the evidence says.**

• 🟡 A meta-analysis of 40 years of studies: loyalty programs **do** make people buy more often. They do much less for how people **feel** about the business, and the effect depends heavily on the design.
• 🔴 The famous line "a 5% rise in retention lifts profits by 25–95%" comes from a 1990 article's examples at a few firms, not a general finding. The "5%" there is 5 percentage points (from 90% kept to 95% kept is halving the customers lost). When researchers checked four companies' customer databases, staying longer and being profitable were only weakly linked.
• 🟡 [[double-jeopardy|Double jeopardy]]: across many markets, small brands have fewer customers, **and** those customers are slightly less loyal. So big gains rarely come from making existing customers more loyal; they come from winning more customers. It's well established for supermarket brands; how far it applies to one café is less clear.

**The rules.** A loyalty app's list is personal information (the Law course's Privacy topic). Emailing or texting offers to it needs the customer's **consent**, a way to identify Kōwhai, and a free **unsubscribe** that works (Unsolicited Electronic Messages Act 2007, ss 9–11). Ticking a box at sign-up is the simplest consent.`,
    example: {
      cafe: true,
      title: "Kōwhai's app stamp card",
      text: `Kōwhai's app gives a free coffee for every ${CARD.every} (assumed figures): about ${CARD.coffees} coffees a week are stamped, and a quarter of rewards are never claimed. That's ${CARD_RESULT.rewards.toFixed(1)} free coffees a week. Each costs the ${money(CARD.price)} (ex GST) a regular would have paid, plus ${money(CARD.appFee)} a week for the app: **${money(CARD_RESULT.lost)} a week**, ${$0(CARD_RESULT.lost * 52)} a year.

Each extra paid coffee earns ${money(CARD.price)} − ${money(CARD.cost)} = ${money(CARD_RESULT.perExtra)}. So the card must bring about **${Math.round(CARD_RESULT.extraNeeded)} extra coffees a week**, ${pc(CARD_RESULT.extraNeeded / CARD.coffees, 0)} more from card holders, just to break even.

Is that likely? The meta-analysis says programs do raise visits, so it's plausible. The useful check is the app's own data: do card holders visit more after joining than before? And the app's real value may be its list: a text on a wet Tuesday ("double stamps today") to people who said yes to offers.`,
    },
    tryThis: [
      "Change the reward from 1 in 10 to 1 in 8 or 1 in 12.",
      "Raise the share of rewards **never claimed**: what happens to the cost?",
      "Compare the extra coffees needed with the coffees stamped.",
    ],
    breaks: `The calculation assumes card holders would have come anyway; some are new, which makes the card look better than this. But the app's data can't tell you who would have left without it, so "our members visit more" may only mean the keenest customers joined. And a reward people expect becomes part of the price: taking it away later feels like a price rise.`,
    mistakes: [
      "Costing a free coffee at its ingredients when the regular would have paid full price.",
      "Quoting '5% more retention means 25–95% more profit' as a law.",
      "Texting offers to customers who never agreed to receive them.",
    ],
    drills: ["mgmt-stamp-card", "mgmt-customer-claims"],
  },
  {
    slug: "lifetime-value",
    title: "What a customer is worth, and what it costs to win one",
    blurb: "Customer lifetime value for three kinds of Kōwhai customer, against what it costs to win them, and how much the answer hangs on one guess.",
    claims: [
      { badge: "settled", claim: "Customer lifetime value estimates what a customer is worth over the whole time they buy from a business; it's forward-looking, so an estimate, and should be more than the customer acquisition cost (sales and marketing spend ÷ new customers won).", sources: ["osmkMetrics"] },
      { badge: "mostly", claim: "The estimate rests on a guessed retention rate, and how long customers stay is only weakly to moderately linked to how profitable they are, so lifetime value is a guide for decisions rather than a measurement.", sources: ["reinartzKumar"] },
    ],
    interactive: "lifetime-value",
    idea: `A customer isn't worth one sale. [[customer-lifetime-value|Customer lifetime value]] (CLV) is the contribution they bring over every future visit:

• **A year's contribution** = visits a year × [[average-spend|spend per visit]] × [[contribution-margin-ratio|contribution margin ratio]].
• **How long they stay**: each year, a share of customers carry on (the [[retention-rate|retention rate]]). With 70% kept each year, a customer stays about 1 ÷ (1 − 0.7) ≈ 3.3 years on average.
• **Later dollars are worth less** than dollars now, so later years are discounted (the Finance course's Money over time Part explains why).

Put together: **CLV = a year's contribution × (1 + rate) ÷ (1 + rate − retention)**. The first year counts in full; each later year counts less.

Set it against the [[customer-acquisition-cost|customer acquisition cost]] (CAC): what was spent winning customers ÷ the customers won. If winning a regular costs less than they're worth, the spending pays, even when no single month's sales show it (the advertising topic's problem).

**The catch** (🟡): retention is a guess for most cafés, and the answer is very sensitive to it. Move retention from 60% to 80% and the value nearly doubles. Long-staying customers aren't always the profitable ones either. Use CLV to compare options and set a ceiling on what to spend, not as a precise number.`,
    example: {
      cafe: true,
      title: "Three Kōwhai customers",
      text: `With Kōwhai's ${pc(RATIO)} contribution margin and later years discounted at ${pc(DISCOUNT_RATE, 0)} (assumed visits, spend and retention):

${CUSTOMER_TYPES.map((c) => `• **${c.name}**: ${c.visits} visits a year at ${money(c.spend)} = ${$0(yearly(c))} of contribution a year. Kept ${pc(c.retention, 0)} a year (about ${expectedYears(c.retention).toFixed(1)} years on average): worth about **${$0(typeValue(c))}**.`).join("\n")}

So a coffee regular is worth about ${Math.round(typeValue(coffee) / typeValue(brunch))} times a brunch family, despite spending far less each visit.

**Against the cost of winning them.** If the ${$0(WINTER_AD.cost)} Winter warmers campaign won ${AD_WON} coffee regulars, it cost ${$0(adCac)} each to win customers worth about ${$0(typeValue(coffee))}. Even one regular would have covered it. (Part 6 put a regular at about ${$0(REGULAR_A_YEAR)} a year; that used the average order, not a coffee-only spend.)`,
    },
    tryThis: [
      "Pick a customer type, then move **retention**: watch how fast the value changes.",
      "Set the **cost to win** one and compare it with the value.",
    ],
    breaks: `Lifetime value multiplies several guesses: visits, spend, margin and especially retention. For a café without customer accounts, none of them is measured well, and the answer can swing by two or three times on one input. It also treats customers as independent, when a regular who brings colleagues is worth more than their own spend. Use ranges, not one number.`,
    mistakes: [
      "Using sales instead of contribution in the lifetime value.",
      "Treating a guessed retention rate as fact.",
      "Spending more to win a customer than they'll ever be worth.",
    ],
    drills: ["mgmt-lifetime-value", "mgmt-acquisition-cost"],
  },
];
