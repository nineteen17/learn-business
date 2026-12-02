import type { Topic } from "./course";
import { money, pct } from "@/lib/money";
import { CURVES, EXAMPLE_BOND as B, LISTED, bondPrice, gordon, yieldToMaturity } from "./markets";
import { LOAN, TERM_DEPOSIT } from "./kowhai";

const $0 = (n: number) => money(n, { dp: 0 });
const $2 = (n: number) => money(n, { dp: 2 });
const pc = (n: number, dp = 1) => pct(n, dp);
const up = bondPrice(B.face, B.coupon, B.years, B.coupon + 0.01), down = bondPrice(B.face, B.coupon, B.years, B.coupon - 0.01);
const short = bondPrice(B.face, B.coupon, 2, B.coupon + 0.01);
const bought = 950;
const ytm = yieldToMaturity(bought, B.face, B.coupon, B.years);
const R = 0.09;
const value = gordon(LISTED.dividend * (1 + LISTED.growth), R, LISTED.growth);
const pe = LISTED.price / LISTED.eps;
const inv = CURVES.inverted.yields, nor = CURVES.normal.yields;

/** Part 8 · Bonds and shares */
export const TOPICS_8: Topic[] = [
  {
    slug: "how-markets-work",
    title: "How financial markets work",
    icon: "🏛️",
    blurb: "Where companies and governments raise money, and where investors trade it afterwards. Most New Zealanders take part through KiwiSaver.",
    claims: [
      { badge: "settled", claim: "In the primary market, issuers sell new securities and receive the money; in the secondary market, investors trade existing securities among themselves, and the issuer receives nothing.", sources: ["pfMarkets", "ibSecurities"] },
      { badge: "settled", claim: "The main financial instruments are debt (such as bonds), which promises fixed payments, and equity (shares), which gives ownership and a claim on what's left.", sources: ["pfInstruments"] },
    ],
    idea: `Part 6 was about raising money from people you know. Large companies and governments raise it from **financial markets**, where strangers buy and sell claims on future cash.

• The [[primary-market|primary market]] is where new securities are sold. A company floating on the share market, or the government selling new bonds, receives the money.
• The [[secondary-market|secondary market]] is where those securities are traded afterwards, investor to investor. The company gets nothing from these trades, but they matter to it: investors pay more for securities they know they can sell again easily, so a busy secondary market lowers the cost of raising money in the first place.

Two kinds of security do most of the work:

• **Debt**: a [[bond|bond]] is a loan cut into pieces that investors can buy and sell. It promises fixed payments.
• **Equity**: a **share** is a slice of ownership, with a claim on whatever profit is left after everyone else is paid.

In NZ, shares in listed companies trade on the **NZX**, and the government borrows by selling bonds. Few New Zealanders buy them directly, but anyone in KiwiSaver owns both through their fund: KiwiSaver funds invest members' savings in shares and bonds here and overseas.`,
    example: {
      title: "Kōwhai against a listed company",
      cafe: true,
      text: `Kōwhai raised money from its owners (${$0(100_000)} of shares) and Harbour Bank (a ${$0(LOAN.principal)} loan): private deals, priced by negotiation, with no market to sell them on. If Ben wanted to sell his 40%, he'd have to find a buyer himself.

A listed company raises money the same two ways, shares and debt, but sells them to thousands of investors and lets them trade afterwards. Its share price changes every few seconds; nobody knows what Ben's shares are worth until someone offers to buy them (Part 7).`,
    },
    breaks: `"Liquid" markets can dry up: in a crisis, buyers vanish and even government bonds can be hard to sell at a fair price for a while. Most small businesses never touch these markets directly. And owning shares through KiwiSaver means someone else chooses them, which brings in the questions in Part 9.`,
    mistakes: [
      "Thinking a company gets money every time its shares are traded: only new issues raise money.",
      "Treating a bond as a different kind of thing from a loan: it is a loan, cut into tradable pieces.",
    ],
    drills: ["fin-market-type"],
  },
  {
    slug: "bond-prices",
    title: "Bonds: price and yield",
    icon: "📜",
    blurb: "A bond's price is its future payments discounted at today's rate. When rates rise, prices fall, and long bonds fall furthest.",
    claims: [
      { badge: "settled", claim: "A bond's value is the present value of its coupons and its face value, discounted at the market's required yield; bond prices move inversely to interest rates.", sources: ["pfBondValue", "pfBondTraits"] },
      { badge: "settled", claim: "The yield to maturity is the discount rate that makes the present value of a bond's payments equal its price; longer bonds are more sensitive to changes in rates.", sources: ["pfBondRisk"] },
    ],
    interactive: "bond",
    idea: `A bond promises two things: a [[coupon|coupon]], a fixed interest payment each year, and its **face value** back at the end (maturity). Its price is Part 1's present value of those payments, at the rate investors want today.

Because the payments are fixed, the price has to do the adjusting:

• If market rates **rise** above the coupon, nobody will pay the full face value for a bond paying less than a new one would. Its price **falls** until the buyer's return matches the market.
• If rates **fall**, the bond's fixed coupon looks generous, and its price **rises**.

The return a buyer gets at today's price, counting the coupons and the gain or loss to face value at the end, is the [[yield-to-maturity|yield to maturity]]. Price and yield are two ways of saying the same thing.

The longer the bond, the further its price moves for the same change in rates, because more of its payments are a long way off and are discounted more heavily. This is [[interest-rate-risk|interest rate risk]]. Even "safe" government bonds can lose a lot of value when rates rise.`,
    example: {
      title: `A ${B.years}-year bond paying ${pc(B.coupon)}`,
      text: `A ${$0(B.face)} bond pays a ${pc(B.coupon)} coupon (${$0(B.face * B.coupon)} a year) for ${B.years} years, then repays ${$0(B.face)}.

• If the market wants ${pc(B.coupon)}, it's worth exactly **${$2(B.face)}**.
• If rates rise to ${pc(B.coupon + 0.01)}: **${$2(up)}**, a fall of ${pc((B.face - up) / B.face)}.
• If rates fall to ${pc(B.coupon - 0.01)}: **${$2(down)}**, a rise of ${pc((down - B.face) / B.face)}.
• A 2-year bond with the same coupon falls only to ${$2(short)} when rates rise 1%.

Bought for ${$0(bought)}, the ${B.years}-year bond's yield to maturity is **${pc(ytm, 2)}**: the ${pc(B.coupon)} coupon, plus the ${$0(B.face - bought)} gain to face value spread over the years.`,
    },
    tryThis: [
      "Raise the market yield by 2%. How much does the 30-year bond lose, against the 2-year?",
      "Set the coupon equal to the market yield. What's the price, at any maturity?",
    ],
    breaks: `The yield to maturity assumes you hold to the end and can reinvest every coupon at the same yield, which you usually can't. It also assumes the issuer pays: for a company bond, part of the yield is compensation for the chance it won't (the credit topic). Real bonds often pay coupons twice a year, which changes the numbers slightly.`,
    mistakes: [
      "Expecting a bond's price to rise when interest rates rise: it falls.",
      "Confusing the coupon rate (fixed, on the face value) with the yield (what you earn at today's price).",
    ],
    drills: ["fin-bond-price"],
  },
  {
    slug: "yield-curve",
    title: "The yield curve",
    icon: "📉",
    blurb: "Yields at every maturity, on one chart. Usually it slopes up; when it slopes down, a recession has often followed.",
    claims: [
      { badge: "settled", claim: "The yield curve plots yields on bonds of the same credit quality against their maturities; it normally slopes upward, and an inverted (downward) curve occurs when short-term rates exceed long-term rates.", sources: ["pfYieldCurve"] },
      { badge: "mostly", claim: "In the US, the slope of the yield curve has been one of the best single predictors of a recession a year or more ahead, though not a perfect one.", sources: ["estrellaMishkin1998"] },
    ],
    idea: `The [[yield-curve|yield curve]] shows the yield on government bonds at each maturity: three months, a year, five years, ten, thirty. Its shape tells you what the market expects.

• **Normal (upward)**: longer bonds pay more. Lenders want extra for tying money up longer, and for the risk that rates and inflation rise.
• **Flat**: much the same at every maturity.
• [[inverted-yield-curve|Inverted]] (downward): short rates above long ones. This usually happens when the central bank has pushed short rates up to fight inflation (in NZ, the [[economics:ocr|OCR]]), and markets expect it to cut them later, often because they expect the economy to slow.

For a business, the curve is the menu of fixed rates. Part 4's choice between fixed and floating is a bet against it: fixing for longer when the curve slopes up costs more now and pays off only if short rates rise more than the market expects.

In US data, the slope of the curve has been one of the best single predictors of a recession a year or more ahead, which is why an inversion makes the news. But it's a signal, not a certainty: the lag varies, and it can give false alarms.`,
    example: {
      title: "What the curve means for Kōwhai's loan",
      cafe: true,
      text: `Say the curve is normal: ${nor[1]}% for 1 year, ${nor[4]}% for 5 years (example yields). A bank's fixed rates follow the same shape plus its margin, so fixing Kōwhai's loan for 5 years costs more than fixing for 1.

If the curve inverts (${inv[0]}% for 3 months, ${inv[4]}% for 5 years), the market expects rates to fall. Floating or fixing short would mean paying the high rate now and hoping for the cut; fixing long locks in the lower 5-year rate. Kōwhai's loan was fixed at ${pc(LOAN.rate)} for its whole term, so its payments don't change either way.`,
    },
    breaks: `The curve mixes expectations of future rates with the extra return lenders want for longer bonds, and you can't separate them cleanly. The recession evidence is strongest for the US; NZ's curve is also driven by overseas rates. And a famous signal can stop working: once everyone watches it, its meaning may change.`,
    mistakes: [
      "Reading an inverted curve as a certain, immediate recession.",
      "Thinking long-term rates are set by the central bank: it sets the short rate; markets set the rest.",
    ],
    drills: ["fin-curve-shape"],
  },
  {
    slug: "credit-risk",
    title: "Default risk and credit ratings",
    icon: "🛡️",
    blurb: "A company pays more than the government to borrow. The gap, the credit spread, is the price of the risk it won't pay.",
    claims: [
      { badge: "settled", claim: "Bonds carry default risk: the risk the issuer won't make its payments. Rating agencies grade issuers; bonds rated BBB (Baa) or above are investment grade, and those below are high-yield (junk) bonds, which pay higher yields.", sources: ["pfBondRisk"] },
    ],
    idea: `A government that borrows in its own currency is very unlikely to fail to pay. A company might. So investors want extra yield from a company bond, and the gap between its yield and a government bond's of the same maturity is the [[credit-spread|credit spread]].

[[credit-rating|Credit ratings]] summarise the risk: agencies such as S&P, Moody's and Fitch grade issuers from AAA (strongest) down. Bonds rated BBB (or Moody's Baa) or above are [[investment-grade|investment grade]]; below that, they're "high-yield" or "junk", and pay more.

Spreads move with the economy: in good times investors accept small spreads; in a crisis they demand much more, and the cost of borrowing jumps for weaker companies just when they need money.

A small business has no rating, but its bank does the same thing privately (Part 4's five Cs), and the margin on its loan over the bank's own cost of money is its credit spread.`,
    example: {
      title: "Kōwhai's spread",
      cafe: true,
      text: `Kōwhai borrowed at ${pc(LOAN.rate)} while a term deposit paid ${pc(TERM_DEPOSIT.rate)}. The bank's own cost of money was around the deposit rate, so roughly **${pc(LOAN.rate - TERM_DEPOSIT.rate)}** of Kōwhai's rate was the bank's margin: its costs, its profit, and its price for the chance that a new café wouldn't repay.

A large listed company with a strong rating might borrow at 1–2% over government bonds (example figures). A small, new, single-site business has a much bigger spread, and Part 4's personal guarantees were the bank's way of keeping it from being bigger still.`,
    },
    breaks: `Ratings are opinions, usually paid for by the issuer, and they can be badly wrong. A spread also includes compensation for how easy the bond is to sell, not only default risk. And ratings change slowly, often after the market has already moved.`,
    mistakes: [
      "Comparing a company bond's yield with a government bond of a different maturity when working out the spread.",
      "Treating a high yield as a bargain without asking why it's high.",
    ],
    drills: ["fin-credit-spread"],
  },
  {
    slug: "valuing-shares",
    title: "Valuing shares",
    icon: "📈",
    blurb: "A share is worth its future dividends in today's dollars. With steady growth that's one line: D₁ ÷ (r − g). Or compare with similar firms' P/E.",
    claims: [
      { badge: "settled", claim: "A share's value is the present value of its expected future dividends; with dividends growing at a constant rate g, value = next dividend ÷ (required return − g), the Gordon growth model.", sources: ["pfDdm"] },
      { badge: "settled", claim: "Relative valuation compares a share's price-to-earnings ratio with similar companies'.", sources: ["pfMultiples"] },
    ],
    idea: `Owning a share entitles you to dividends for as long as you hold it, and whatever the next buyer pays, which in turn depends on the dividends after that. So a share is worth its future dividends, discounted (the [[dividend-discount-model|dividend discount model]]).

If dividends grow at a steady rate g forever, the sum is Part 1's growing perpetuity:

**Value = next year's dividend ÷ (required return − growth)**

It's very sensitive: the gap between r and g is usually small, so a small change in either moves the value a lot. And it only works when g is below r.

The quick alternative is the [[price-earnings-ratio|price–earnings ratio]] (P/E): the share price ÷ earnings per share. A P/E of 14 means investors pay $14 for each $1 of this year's profit. Compare it with similar companies': a higher P/E means the market expects more growth, or sees less risk, or the share is expensive. A P/E is just Part 7's earnings multiple for a listed company.`,
    example: {
      title: "A listed café chain (example figures)",
      text: `A café chain's shares trade at ${$2(LISTED.price)}. It earned ${$2(LISTED.eps)} a share and paid a dividend of ${$2(LISTED.dividend)}, expected to grow ${pc(LISTED.growth, 0)} a year.

• P/E: ${$2(LISTED.price)} ÷ ${$2(LISTED.eps)} = **${pe.toFixed(1)}**.
• Gordon growth at a ${pc(R, 0)} required return: next year's dividend is ${$2(LISTED.dividend)} × ${(1 + LISTED.growth).toFixed(2)} = ${$2(LISTED.dividend * (1 + LISTED.growth))}; value = ${$2(LISTED.dividend * (1 + LISTED.growth))} ÷ (${pc(R, 0)} − ${pc(LISTED.growth, 0)}) = **${$2(value)}**.

At ${$2(LISTED.price)} the market seems to want a higher return or expect less growth than these assumptions. Change growth to 4% and the value becomes ${$2(gordon(LISTED.dividend * 1.04, R, 0.04))}: one percentage point changes the answer by ${pc(gordon(LISTED.dividend * 1.04, R, 0.04) / value - 1, 0)}.`,
    },
    breaks: `Many companies pay small or no dividends while growing, so the model needs forecasts of when they'll start, or a discounted cash flow model of the whole firm (Part 7). Constant growth forever is a fiction. And a P/E comparison only tells you whether a share is cheap relative to others, which can all be expensive at once.`,
    mistakes: [
      "Using this year's dividend in the Gordon formula instead of next year's.",
      "Using the formula when the growth rate is at or above the required return.",
    ],
    drills: ["fin-gordon"],
  },
  {
    slug: "ipos",
    title: "IPOs and raising equity",
    icon: "🔔",
    blurb: "When a company first sells shares to the public, they tend to jump on day one, and lag the market in the years after.",
    claims: [
      { badge: "settled", claim: "An initial public offering sells a company's shares to the public for the first time in the primary market, usually through investment banks that underwrite the issue.", sources: ["ibSecurities"] },
      { badge: "mostly", claim: "IPOs are on average underpriced: their price rises considerably on the first day of trading.", sources: ["ritterWelch2002"] },
      { badge: "mostly", claim: "IPOs have tended to do worse than similar companies over the following few years, especially those issued in busy years.", sources: ["ritter1991"] },
    ],
    idea: `An [[ipo|initial public offering]] (IPO, or "float") is the first time a company sells shares to the public and lists them on a share market. Investment banks help set the price and usually **underwrite** the issue: they promise to buy any shares investors don't.

Two patterns turn up again and again:

• [[underpricing|Underpricing]]: on average, the price jumps on the first day of trading. The company could have sold the same shares for more; the gap is money left on the table. Explanations include rewarding investors who reveal what they'd pay, protecting the bank's reputation, and favours to the bank's best clients.
• **Long-run underperformance**: over the next few years, newly listed companies have on average done worse than similar firms already listed, especially those that floated in years when many companies did. Owners and bankers time issues for when investors are most optimistic.

For the company, listing brings a lot of money and a share price, at a cost: fees, disclosure, and outside shareholders watching every result.`,
    example: {
      title: "What underpricing costs the sellers",
      text: `A company sells 10 million new shares at $2.00 (example figures), raising $20 million. On the first day they close at $2.30.

The investors who were given shares made 15% in a day. The company, in effect, sold shares worth $23 million for $20 million: $3 million left on the table, on top of the bank's fees.`,
    },
    breaks: `First-day jumps vary a lot by country and year, and the averages hide many IPOs that fall on day one. Long-run underperformance depends on what you compare IPOs with, and some studies find it shrinks when they're matched carefully. The evidence is mostly from the US.`,
    mistakes: [
      "Assuming buying every IPO is a good strategy: you usually get few shares of the hot ones and plenty of the cold ones.",
      "Thinking the company receives the money from first-day trading: only the issue price goes to the company.",
    ],
    drills: ["fin-ipo"],
  },
];
