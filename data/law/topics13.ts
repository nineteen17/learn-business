import type { Topic } from "./course";

/** Part 13 · 🏢 Companies and markets law (optional): for large and listed companies */
export const TOPICS_13: Topic[] = [
  {
    slug: "raising-money", title: "Raising money from the public", icon: "📣",
    blurb: "The Financial Markets Conduct Act: when an offer of shares needs a product disclosure statement, and the exclusions a small company uses.",
    claims: [
      { badge: "plain", claim: "An offer of shares or other financial products needs disclosure to investors, unless an exclusion in Schedule 1 applies.", sources: ["fmcDisclosure"] },
      { badge: "plain", claim: "A regulated offer can't be made until a product disclosure statement has been prepared and lodged.", sources: ["fmcPds"] },
      { badge: "plain", claim: "Offers to wholesale investors, including anyone investing at least $750,000, need no disclosure.", sources: ["fmcWholesale"] },
      { badge: "plain", claim: "Personal offers of shares or debt need no disclosure if the company stays within 20 investors and $2 million raised in any 12 months.", sources: ["fmcSmall"] },
    ],
    idea: `When a company asks the **public** for money, investors can't check it out the way a bank can. So the Financial Markets Conduct Act 2013 (the FMC Act) requires **disclosure**, and the Financial Markets Authority (FMA) enforces it.

**A regulated offer** (s 39). An offer of **financial products** (shares, bonds, units in a fund) needs disclosure unless an **exclusion** applies. A regulated offer needs:

• a [[product-disclosure-statement|product disclosure statement]] (PDS): a short, standard document with the key facts and risks;
• a **register entry** on the online Disclose register, with the full details and financial statements;
• lodging both before making the offer (s 48).

That's what an [[finance:ipo|IPO]] involves, and it's expensive: lawyers, accountants, and directors' liability for what it says.

**The exclusions** (Schedule 1). A small company raising money uses these instead:

• [[finance:wholesale-investor|Wholesale investors]] (cl 3): investment businesses, large entities, "eligible investors" certified as experienced, and anyone putting in **at least $750,000**.
• **Close business associates** (cl 4) and **relatives** (cl 5) of the directors.
• **Licensed intermediaries** (cl 6), such as an [[finance:crowdfunding|equity crowdfunding]] platform licensed by the FMA.
• **Employee share schemes** (cl 8).
• **Small offers** (cl 12): **personal** offers (to people who know the directors or were introduced, not advertised) of shares or debt, as long as the company doesn't go over **20 investors** or **$2 million** in any 12 months. Advertising them is restricted (cl 13).

**Misleading statements are banned anyway.** An excluded offer still mustn't be misleading (FMC Act Part 2, and the Fair Trading Act, Part 6), so anything you tell investors must be accurate.`,
    example: { cafe: true, title: "A new shareholder for the second café", text: `In Finance, Kōwhai considers an investor putting **$70,000** into a new company for the second site, for 35% of its shares.

• **One investor, approached personally** (a regular customer Aroha knows): a **small offer** under cl 12. No PDS. Kōwhai needs a clear information pack, a **shareholders' agreement** (Part 2), and to issue the shares properly.
• **Advertising** "invest in Kōwhai" on social media to anyone: that's not personal, so the small-offers exclusion doesn't apply. Kōwhai would need a PDS (far too costly) or a licensed **crowdfunding platform**.
• **A $750,000 investor** for a bigger expansion would be a **wholesale investor**.` },
    lawyer: "Get advice before offering shares to anyone outside the current owners: getting the exclusion wrong is an offence, and investors may be able to get their money back.",
    mistakes: [
      "Advertising shares on social media without a PDS or a licensed platform.",
      "Telling investors only the good news: misleading statements are banned even in excluded offers.",
      "Not checking the 20-investor and $2 million limits across all offers in 12 months.",
    ],
    drills: ["law-markets"],
  },
  {
    slug: "continuous-disclosure", title: "Continuous disclosure", icon: "📢",
    blurb: "What a listed company must announce to the market, and when.",
    claims: [
      { badge: "plain", claim: "A listed company must announce material information that isn't generally available, as the market's continuous disclosure rules require; breaching that breaches the Act.", sources: ["fmcContinuous"] },
      { badge: "plain", claim: "Material information is information a reasonable person would expect, if it were public, to have a material effect on the price of the company's shares.", sources: ["fmcMaterial"] },
      { badge: "facts", claim: "Whether information is material depends on its facts and context, and information about one company can sometimes be material to another.", sources: ["insiderGuide"] },
    ],
    idea: `Shares in a **listed** company (on the NZX, the New Zealand stock exchange) trade every day. For prices to be fair, every investor needs the same information at the same time.

[[continuous-disclosure|Continuous disclosure]]. The NZX **Listing Rules** require a listed company to **announce** [[material-information|material information]] to the market **promptly and without delay** once it's aware of it, and the FMC Act (s 270) makes breaching that a breach of the law, with civil penalties.

**Material information** (s 231): information that a reasonable person would expect, if it were public, to have a **material effect on the share price**, and that's about this company (not the economy in general). For example:

• a profit well above or below what the market expects;
• winning or losing a major contract or customer;
• a takeover approach, or a big acquisition;
• a large legal claim, or a regulator's investigation;
• the CEO resigning.

**The exceptions** are narrow: information can be kept back while it's **confidential** and, for example, an incomplete proposal or negotiation. Once it leaks, or the market is trading on rumours, it must be announced.

**Why it matters for a small business:** it doesn't, until it lists, or until it does business with a listed company. Kōwhai's contract with a listed company is unlikely to be material to it; a big supplier's would be.`,
    example: { cafe: false, title: "A listed coffee roaster (assumed)", text: `**Harbourside Coffee Ltd**, listed on the NZX, learns on Monday morning that its largest supermarket customer, a third of its sales, won't renew its contract.

• This would obviously move the share price, so it's **material information**.
• It isn't an incomplete negotiation: the decision is final. So it must be announced to the market **straight away**, before the market opens or as soon as possible.
• Waiting until Friday's results announcement to "manage the message" would breach the Listing Rules and the FMC Act.
• Until it's announced, anyone at Harbourside who knows is an **insider** (next topic).` },
    lawyer: "Listed companies need a disclosure policy and quick access to advice; directors should ask about disclosure whenever something big happens.",
    mistakes: [
      "Delaying a bad-news announcement until the next scheduled report.",
      "Telling analysts or large shareholders before the market.",
      "Thinking only good news must be announced.",
    ],
    drills: ["law-markets"],
  },
  {
    slug: "insider-trading", title: "Insider trading and market manipulation", icon: "🕵️",
    blurb: "Trading on, or tipping, inside information, and creating a false market: civil penalties and crimes.",
    claims: [
      { badge: "plain", claim: "Someone with material information about a listed company that isn't generally available must not buy or sell its shares, or tip off or encourage others.", sources: ["fmcInsiderTrade", "fmcMaterial"] },
      { badge: "plain", claim: "Insider trading done knowingly is a crime: up to 5 years' prison or a $500,000 fine for an individual.", sources: ["fmcInsiderCrime"] },
      { badge: "plain", claim: "False or misleading statements likely to move the market, and trading that creates a false appearance of activity or price, are banned.", sources: ["fmcFalse", "fmcAppearance"] },
      { badge: "facts", claim: "The FMA considers that information about one company can be inside information about a connected or similar company, so trading the second can be insider trading; each case depends on its facts.", sources: ["insiderGuide"] },
    ],
    idea: `[[insider-trading|Insider trading]] (FMC Act Part 5). An **information insider** is anyone who has **material information** about a listed company that isn't **generally available** to the market, however they got it: a director, an employee, the company's lawyer, a friend who overheard. They must not:

• **trade**: buy or sell the company's listed shares or bonds (s 241);
• **tip**: pass the information to someone they know, or ought to know, will trade (s 242);
• **encourage** someone else to trade (s 243).

It's a civil wrong (the FMA can seek penalties, and people who traded on the other side can claim), and, done **knowingly**, a **crime**: up to 5 years' prison or a $500,000 fine for an individual, and up to $2.5 million for a company (s 244).

**"Shadow" insider trading.** The FMA's view (in a 2025 information sheet) is that inside information about one company can be material to another, closely connected or similar, company. So an executive who knows bad news about their own company and sells a competitor's shares may be insider trading.

**Market manipulation** (ss 262–265):

• **False or misleading statements** likely to make people trade, or move the price, made by someone who knows or ought to know they're false;
• **False trading**: trades that create a false appearance of activity or price, such as buying and selling to yourself.

**Directors and staff of listed companies** usually must follow the company's **trading policy**: trading only in "windows" after results, with permission.`,
    example: { cafe: false, title: "The supermarket contract (continued, assumed)", text: `Before Harbourside Coffee's announcement, its sales manager, Sam, tells his brother-in-law over dinner: "Don't buy Harbourside shares this week."

• Sam is an **information insider**, and he has **encouraged** his brother-in-law not to buy and, if he holds them, to sell. That's a breach of s 243, and a crime if Sam knew the information was material and not public.
• If the brother-in-law **sells** before the announcement, knowing why, he's an insider too, and has traded (s 241).
• If Sam **buys shares in a rival roaster** that will win the supermarket's business, the FMA may treat that as insider trading too ("shadow" trading).

After the announcement, the information is **generally available**, and anyone can trade.` },
    lawyer: "Anyone working for or advising a listed company should know its trading policy, and get advice before trading in any company they have confidential information about.",
    mistakes: [
      "Thinking a casual tip to family or friends isn't insider trading.",
      "Trading in a competitor or supplier on inside information about your own company.",
      "Posting rumours about a listed company to move its price.",
    ],
    drills: ["law-markets"],
  },
  {
    slug: "takeovers", title: "Takeovers", icon: "🎯",
    blurb: "The Takeovers Code's 20% rule, and the ways past it.",
    claims: [
      { badge: "plain", claim: "No one may go from under 20% to over 20% of the votes in a code company, or increase a holding of 20% or more, except in a way the Takeovers Code allows.", sources: ["takeoverRule"] },
      { badge: "plain", claim: "The Code applies to listed companies, and to companies with 50 or more shareholders that have at least $30 million of assets or $15 million of revenue.", sources: ["codeCompany"] },
      { badge: "plain", claim: "Below 20% of the votes, the Code places no restrictions on buying shares.", sources: ["takeoversGuide", "takeoverRule"] },
    ],
    idea: `When someone buys control of a company, the shareholders who sell should all get the chance to share in the price paid for control. The [[takeovers-code|Takeovers Code]] makes sure they do. The Takeovers Panel administers it.

**Which companies** ("code companies"): those **listed** on the NZX (or listed in the last 12 months), and those with **50 or more shareholders** that are at least "medium-sized": **$30 million of assets or $15 million of revenue** (Takeovers Act 1993, s 2A). Kōwhai, with 2 shareholders, isn't one.

**The fundamental rule** (rule 6). No one (with their associates) may:

• go from **under 20%** to **over 20%** of the voting rights; or
• **increase** a holding once they're at **20% or more**,

except in one of the ways the Code allows (rule 7):

1. **A full offer** for all the shares, on the same terms to everyone.
2. **A partial offer** for a set percentage of the shares, made to everyone, with acceptances scaled pro rata.
3. **Shareholder approval** of a particular acquisition or allotment, at a meeting, without the seller or buyer voting.
4. **"Creep"**: a holder of **90% or more** can buy more freely; one of **50% or more** can increase by up to 5% a year.
5. **Compulsory acquisition**: a holder who reaches **90%** can buy out the rest.

**The process for an offer** includes notice to the company, an offer document, an **independent adviser's report** on the price, and a target company statement from the directors, so shareholders can decide on the facts.

Below 20%, there are no Code restrictions, though a holder of 5% or more of a listed company must disclose it (a "substantial product holder" notice).`,
    example: { cafe: false, title: "A bid for a listed roaster (assumed)", text: `**Kahawa Holdings** owns 15% of Harbourside Coffee Ltd (listed). It wants control.

• Buying another 10% on the market would take it to **25%**: not allowed under the fundamental rule.
• Instead it makes a **full offer** for all the shares at $2.40 each, on the same terms to everyone. Harbourside's independent directors get an **independent adviser's report** on whether $2.40 is fair, and send shareholders their recommendation.
• If acceptances take Kahawa to **90%**, it can **compulsorily acquire** the rest.

Every shareholder gets the same price for control: that's the point of the Code.` },
    lawyer: "Takeovers need specialist advice; so does any shareholder approaching 20% of a code company, including by a share issue or buy-back that increases its percentage.",
    mistakes: [
      "Forgetting associates' shares count towards the 20%.",
      "Thinking a buy-back by the company can't push someone over 20%.",
      "Assuming the Code only applies to listed companies.",
    ],
    drills: ["law-markets"],
  },
  {
    slug: "mergers", title: "Mergers and the Commerce Commission", icon: "🔗",
    blurb: "When buying a competitor is banned, and the Commerce Commission's clearance.",
    claims: [
      { badge: "plain", claim: "No one may buy a business's assets or shares if that would be likely to substantially lessen competition in a market.", sources: ["comMergers"] },
      { badge: "plain", claim: "A buyer can seek the Commerce Commission's clearance first; it's voluntary, and clearance protects the deal from challenge under that ban.", sources: ["comClearance"] },
      { badge: "review", claim: "A bill before Parliament would let the Commission call in mergers it's concerned about for review, and set time limits for complex merger decisions.", sources: ["commerceBill"] },
    ],
    idea: `**The test** (Commerce Act 1986, s 47). An acquisition of a business or its shares is banned if it would be likely to **substantially lessen competition** in a market. The Commission compares the market **with** the merger and **without** it: will the merged business be able to raise prices or cut quality, because customers have fewer real alternatives?

Most acquisitions are fine: they don't change a market much. The ones that matter join **close competitors** in a market with **few** others and **high barriers** to new entrants.

**Clearance** (s 66). NZ's system is **voluntary**: a buyer can apply to the Commerce Commission for **clearance**, and it must decide within 40 working days (often extended). If it's cleared, the deal can't be challenged under s 47. If it isn't, the buyer can ask for **authorisation** (allowing a merger that lessens competition because the public benefits outweigh the harm), or drop it. A buyer that doesn't apply takes the risk that the Commission challenges the deal in court, seeking penalties and orders to sell.

**Under review.** The Commerce (Promoting Competition and Other Matters) Amendment Bill, reported back by the select committee on 4 June 2026, would let the Commission **call in** mergers for review and order the businesses kept separate meanwhile, and set **statutory timeframes** for complex decisions. It isn't law yet: until it is, the current voluntary system applies.`,
    example: { cafe: false, title: "Supermarket and roaster mergers (assumed)", text: `• **Kōwhai buys the café next door.** There are dozens of cafés within a short walk. No substantial lessening of competition; no need for clearance.
• **Harbourside Coffee (listed) wants to buy its only big rival roaster**, which together would supply 70% of the coffee sold in NZ supermarkets, with imports costly to bring in. That's the kind of deal the Commission examines. Harbourside should apply for **clearance** before completing it, and may need to offer to sell a brand or a roastery to get it.` },
    lawyer: "Any acquisition of a competitor with a meaningful market share needs competition advice before signing, and the sale agreement should be conditional on clearance where there's any doubt.",
    mistakes: [
      "Completing a merger with a close competitor without considering clearance.",
      "Looking only at national market shares, not the local or product market.",
      "Assuming the bill's changes are already law.",
    ],
    drills: ["law-markets"],
  },
  {
    slug: "overseas-investment", title: "Overseas investment", icon: "🌏",
    blurb: "When an overseas buyer needs consent: sensitive land, and businesses worth over $100 million.",
    claims: [
      { badge: "plain", claim: "An overseas investment in sensitive land or in significant business assets needs consent under the Overseas Investment Act 2005.", sources: ["oiaConsent"] },
      { badge: "plain", claim: "Significant business assets include an overseas person buying more than 25% of a company, or a business's assets, worth more than $100 million (or a higher threshold set by regulations for some investors).", sources: ["oiaBusiness"] },
    ],
    idea: `New Zealand welcomes overseas investment, but some assets need the government's [[overseas-investment-consent|consent]], granted by the Overseas Investment Office (part of Toitū Te Whenua Land Information New Zealand) or ministers (s 10):

• **Sensitive land**: including many kinds of rural land, land on or next to the sea, lakes, reserves and some islands, and residential land (overseas buyers mostly can't buy homes).
• **Significant business assets** (s 13): an overseas person (with associates) acquiring **more than 25%** of a company, or a business's assets, where the value is **over $100 million**. Higher thresholds apply for investors from some countries with free trade agreements, set in regulations.
• **Fishing quota**, under the Fisheries Act.

**What consent involves.** The investor must meet the **investor test** (character and capability) and, for some investments, show the investment **benefits** New Zealand, or isn't **contrary to the national interest**. It takes time, so sale agreements for these assets are made **conditional on consent**.

**Overseas person** means, broadly, a person who isn't an NZ citizen or resident, or a company more than 25% owned or controlled by overseas persons.

**For a small business:** selling Kōwhai to an overseas buyer needs no consent: it's nowhere near $100 million and its lease isn't sensitive land. A buyer of a café *building* by the sea might need consent.`,
    example: { cafe: false, title: "A foreign roaster buys Harbourside (assumed)", text: `An Australian coffee group wants to buy 60% of **Harbourside Coffee Ltd**, valued at $180 million.

• Over 25%, and over $100 million: **significant business assets**. Unless the higher threshold for Australian investors applies (it can, for some Australian investors, under the regulations), consent is needed.
• If Harbourside owns its roastery's coastal land, that's **sensitive land**, which needs consent whatever the value.
• The sale agreement is made **conditional on Overseas Investment Office consent**.` },
    lawyer: "Any sale to an overseas buyer of land, a large business, or a stake in one, needs specialist advice early: consent takes months, and acting without it is an offence.",
    mistakes: [
      "Signing an unconditional sale to an overseas buyer that needs consent.",
      "Forgetting that a company owned 25% or more from overseas can be an overseas person.",
      "Overlooking sensitive land owned by a business being sold.",
    ],
    drills: ["law-markets"],
  },
  {
    slug: "large-companies", title: "Large companies: reporting and audit", icon: "🏛️",
    blurb: "Which companies must prepare audited financial statements under accounting standards, and file them publicly.",
    claims: [
      { badge: "plain", claim: "A company is large if, in each of its 2 previous years, its total assets exceeded $66 million or its revenue exceeded $33 million.", sources: ["frLarge"] },
      { badge: "plain", claim: "Large companies, public entities, and companies with 10 or more shareholders that haven't opted out, must prepare financial statements under generally accepted accounting practice within 5 months of balance date.", sources: ["coPrepApply", "coStatements"] },
      { badge: "plain", claim: "Those financial statements must be audited by a qualified auditor.", sources: ["coAudit"] },
      { badge: "plain", claim: "Large overseas companies, and large companies at least 25% owned from overseas, must file their financial statements publicly with the Companies Office.", sources: ["coFileStatements"] },
    ],
    idea: `Most NZ companies, like Kōwhai, only prepare **special-purpose** financial statements for tax, to the minimum Inland Revenue requires (see [[accounting:financial-statements|financial statements]] in Accounting). The Companies Act 1993 asks more of bigger companies.

[[large-company|Large]] (Financial Reporting Act 2013, s 45): in **each of the 2 previous years**, either

• **total assets over $66 million** (at balance date), or
• **revenue over $33 million**,

including subsidiaries.

**What they must do**

• **Prepare general-purpose financial statements** under **GAAP** (NZ's accounting standards, set by the External Reporting Board) within **5 months** of balance date, signed by two directors (s 201), and group statements if they have subsidiaries (s 202).
• Have them **audited** (s 207), unless shareholders with 95% of the votes opt out (s 207J; not possible for those that must file publicly).
• **File them publicly** with the Companies Office if they're overseas companies or at least **25% owned from overseas** (s 207E). NZ-owned large companies don't file publicly unless they're also FMC reporting entities.

**Others caught**

• **Companies with 10 or more shareholders** must prepare and audit GAAP statements unless shareholders with 95% of the votes opt out (s 207I).
• **FMC reporting entities** (listed companies, companies that made regulated offers, banks, insurers) must prepare, audit and lodge GAAP statements under the FMC Act, whatever their size.
• **Public entities** (councils, schools, government agencies).

**Smaller companies** can **opt in** (s 207K) if shareholders want audited accounts, for example when a new investor joins.`,
    example: { cafe: true, title: "Kōwhai, and if it grew (assumed)", text: `**Today:** Kōwhai's revenue is a small fraction of $33 million, and it has 2 shareholders. It isn't large and has fewer than 10 shareholders, so its accountant, Rata & Co, prepares **special-purpose** statements for tax only. No audit; nothing filed publicly.

**If an investor joined** (Part 13, first topic), the shareholders' agreement might require audited accounts anyway: Kōwhai can **opt in** (s 207K).

**If Kōwhai became a chain** with revenue over **$33 million** in each of two years, it would be **large**: GAAP statements within 5 months, and an audit. Public filing only if 25% or more were owned from overseas.` },
    lawyer: "Talk to your accountant as the business approaches the large thresholds, takes on a 10th shareholder, or takes overseas investment; the reporting duties change.",
    mistakes: [
      "Missing that the test is the 2 previous years, not this year.",
      "Forgetting group subsidiaries count towards the thresholds.",
      "A 10th shareholder joining without anyone noticing the audit requirement.",
    ],
    drills: ["law-markets"],
  },
];
