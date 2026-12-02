import type { Topic } from "./course";

/** Part 11 · Intellectual property, competition and privacy */
export const TOPICS_11: Topic[] = [
  {
    slug: "trade-marks", title: "Trade marks and passing off", icon: "™️",
    blurb: "Protecting a café's name and logo: registering a trade mark, and what to do about a copycat.",
    claims: [
      { badge: "plain", claim: "The owner of a registered trade mark has the exclusive right to use it, and to license others to use it, for the goods or services it's registered for.", sources: ["tmRights"] },
      { badge: "plain", claim: "Using a sign identical or similar to a registered trade mark, in trade, for the same or similar goods or services, infringes it where it's likely to deceive or confuse.", sources: ["tmInfringe"] },
      { badge: "plain", claim: "A mark that's likely to deceive or confuse, or is contrary to law, can't be registered.", sources: ["tmAbsolute"] },
      { badge: "plain", claim: "A registration covers all of New Zealand and can be renewed every 10 years.", sources: ["tmRenewal", "tmGuide"] },
      { badge: "facts", claim: "Without a registration, a business can still stop a copycat by suing for passing off, but it must prove goodwill (real customers), a misrepresentation, and damage.", sources: ["starbucks"] },
    ],
    idea: `A [[trade-mark|trade mark]] is a sign that tells customers whose goods or services they're buying: a name, a logo, a slogan, even a colour or shape.

**Registering a company name isn't enough.** The Companies Office registers company names so that no two companies share one. It doesn't give the right to stop another business **trading** under a similar name. Nor does buying the domain name. Only a **trade mark registration** (with IPONZ, the Intellectual Property Office) gives that right.

**Registering.** You apply to IPONZ, choosing the **classes** of goods and services to cover (cafés are class 43, "services for providing food and drink"; packaged coffee beans are class 30). IPONZ examines it: a mark that only describes the goods ("Good Coffee") or is likely to confuse with an existing mark won't be accepted. Once registered, it covers all of NZ, lasts 10 years, and is renewed every 10 years for a fee. Only then may you use the **®** symbol; **™** can be used by anyone claiming a mark.

**Infringement** (s 89). Another business infringes if it uses a sign identical or similar to yours, in trade, for the same or similar goods or services, in a way likely to confuse. You can ask a court for an injunction (an order to stop) and damages.

**Without a registration: [[passing-off|passing off]].** A tort (Part 9) that protects a business's **goodwill**: its customers' association between its name and its business. To win you must prove three things:

1. **Goodwill**: real customers in NZ who know the name;
2. **Misrepresentation**: the other business's name or get-up leads customers to think it's yours, or connected;
3. **Damage**: lost sales or harm to your reputation.

It's harder and more expensive to prove than infringing a registration, and limited to where you have customers. The Fair Trading Act's ban on misleading conduct (Part 6) is often claimed alongside it.`,
    example: { cafe: true, title: "A copycat on the Esplanade (assumed)", text: `Two years after Kōwhai opens, a new café two streets away starts trading as **"Kowhai Coffee Co"**, with a yellow flower logo. Customers start asking Kōwhai's staff about the other café's loyalty cards.

**If Kōwhai had registered "Kōwhai Café" in class 43** (an application to IPONZ costs a fee for each class, plus any advice), it could write to the other café pointing to the registration, and ask a court for an injunction if they don't stop: the name is similar, for identical services, and confusion is already happening.

**Without a registration**, Kōwhai must prove passing off: two years of loyal customers (goodwill), a confusingly similar name and logo (misrepresentation), and lost or diverted sales (damage). It can win, but it needs evidence, such as the customers' confusion, and it costs more.

**The lesson:** search the IPONZ register before choosing a name, and register it early. "Kōwhai" is a common word, so a registration may need to be of the logo or the full name, not the word alone.` },
    cases: [
      { source: "starbucks", why: "The UK Supreme Court's statement of the three elements of passing off, and that goodwill needs customers where you sue, not just fame. It agreed with New Zealand's leading case on the point." },
    ],
    lawyer: "Get advice before choosing a brand, to search for conflicts, and before sending a letter to a copycat: an unjustified threat can backfire.",
    mistakes: [
      "Thinking a company name or domain name stops others using the name.",
      "Choosing a name without searching the trade mark register.",
      "Using ® on a mark that isn't registered.",
    ],
    drills: ["law-ip"],
  },
  {
    slug: "copyright", title: "Copyright", icon: "©️",
    blurb: "Music in the café, photos on the menu, and who owns what staff and contractors create.",
    claims: [
      { badge: "plain", claim: "Copyright protects original works, including writing, music, art, photos, sound recordings and films, automatically, without registration.", sources: ["crOriginal", "copyrightGuide"] },
      { badge: "plain", claim: "Only the copyright owner may copy a work, publish it, play or show it in public, put it online, or adapt it, or authorise others to.", sources: ["crRestricted"] },
      { badge: "plain", claim: "Playing a sound recording in public, such as music in a café, is a restricted act that needs a licence.", sources: ["crPublic"] },
      { badge: "plain", claim: "An employer owns what an employee creates in the course of the job, and a person who commissions and pays for a photo owns its copyright, unless they agree otherwise.", sources: ["crOwner"] },
      { badge: "plain", claim: "Copyright in writing, music and art lasts until 50 years after the end of the year the author dies.", sources: ["crDuration"] },
    ],
    idea: `[[copyright|Copyright]] is a property right in **original works**: writing (including menus, websites and software), music, art and photos, sound recordings, films and broadcasts. It arises **automatically** when the work is made. There's no register in NZ and nothing to file.

It protects the **expression**, not the idea: a recipe's list of ingredients isn't protected, but the words and photos in a recipe book are.

**What only the owner can do** (s 16): copy the work, issue copies to the public, perform, play or show it in public, communicate it to the public (including online), and adapt it. Doing any of those without permission **infringes**, unless an exception applies (such as criticism, review or news reporting, s 42).

**Music in a business.** Playing recorded music where the public can hear it is "playing in public" (s 32), even from the radio or a streaming app. Personal streaming accounts are licensed only for personal use. A café needs a licence, in NZ usually from **OneMusic**, which licenses on behalf of the songwriters' and record labels' collecting societies.

**Who owns it** (s 21):

• Usually the **author**, the person who made it.
• An **employer** owns what an employee makes **in the course of their employment**.
• A person who **commissions and pays** for a photograph, drawing, film, sound recording or computer program owns it.
• A **contractor** otherwise keeps the copyright, so a contract should say who owns the website code, the logo design or the brand artwork.

**How long.** For writing, music and art, 50 years after the end of the year the author dies (s 22).`,
    example: { cafe: true, title: "Kōwhai's music, menu and website", text: `**Music.** Kōwhai plays a streaming playlist through the café's speakers. That's playing sound recordings in public, so Kōwhai needs a **OneMusic** business licence; the fee depends on the size of the café. Leo's personal streaming account doesn't cover it.

**Menu photos.** Aroha **commissions and pays** a photographer for photos of the cabinet food. Under s 21(3) Kōwhai owns the copyright, so it can use them anywhere, unless the photographer's terms say otherwise (check them).

**The website.** A freelance designer builds Kōwhai's website and logo. As a contractor, they own the copyright in the code and design unless the contract **assigns** it to Kōwhai. Without that, Kōwhai has only a licence to use it, and may not be able to change designers easily.

**Leo's chalkboard art.** Leo draws the specials board during his shifts, so it's made in the course of his employment, and Kōwhai owns it.` },
    lawyer: "Have contracts with designers, photographers and developers say who owns the copyright, and check the licences for music, fonts and stock photos.",
    mistakes: [
      "Playing music in the café without a licence.",
      "Copying photos from the internet for the menu or social media.",
      "Paying a contractor for a logo or website without getting the copyright assigned.",
    ],
    drills: ["law-ip"],
  },
  {
    slug: "competition", title: "Competition law", icon: "🤝",
    blurb: "Cartels are crimes: why Kōwhai mustn't agree prices with the café next door, and the rules for big businesses.",
    claims: [
      { badge: "plain", claim: "Competitors must not agree to fix prices (including discounts and rebates), restrict output or share out customers or areas: these are cartel provisions.", sources: ["comCartel", "comCartelMeaning"] },
      { badge: "plain", claim: "Cartel conduct, with intent, is a crime: up to 7 years' prison for an individual, and for a company a fine of up to the greater of $10 million and 3 times its gain.", sources: ["comCartelCrime"] },
      { badge: "plain", claim: "Any agreement that has the purpose or likely effect of substantially lessening competition in a market is banned.", sources: ["comSlc"] },
      { badge: "plain", claim: "A business with substantial market power must not use it in a way that has the purpose or likely effect of substantially lessening competition.", sources: ["comMarketPower"] },
      { badge: "review", claim: "A bill before Parliament would add a new test for predatory pricing and make clear that substantially lessening competition includes entrenching market power.", sources: ["commerceBill"] },
    ],
    idea: `The Commerce Act 1986 protects **competition**: rivalry between businesses that keeps prices down and quality up. The Commerce Commission enforces it.

**Cartels** (ss 30–30A). Competitors must not agree, even informally, even over coffee, to:

• **fix prices**, including any part of a price, a discount, a rebate, or a formula for setting prices;
• **restrict output**: limit what they produce or supply;
• **allocate markets**: share out customers, suppliers or areas.

An "understanding" is enough: a nod and a wink counts. There's no need to prove the agreement harmed anyone. It's a [[cartel-conduct|cartel]] (see [[economics:cartel|cartels]] in Economics for why they raise prices).

**It's a crime** (s 82B) when done intending to fix prices, restrict output or allocate markets: up to **7 years' prison** for an individual. Companies face fines up to the greater of $10 million or 3 times the gain (or 10% of turnover). The Commission also seeks civil penalties.

There are narrow **exceptions**: a genuine joint venture or collaboration where the restriction is reasonably necessary (s 31), and a supplier setting terms for its own customers (s 32). Many businesses use the Commission's authorisation or clearance process to check first.

**Other agreements** (s 27). Any agreement that substantially lessens competition in a market is banned, judged by its effect in that market.

[[misuse-of-market-power|Misuse of market power]] (s 36). A business with **substantial market power** (see [[economics:market-power|market power]]), such as a dominant supermarket or a monopoly supplier, must not use conduct that substantially lessens competition, such as refusing to supply a rival to keep it out, or selling below cost to drive a competitor out. Kōwhai is far too small for s 36, but it can be on the receiving end.

**Under review.** The Commerce (Promoting Competition and Other Matters) Amendment Bill, reported back by the select committee in June 2026, would add a clearer test for predatory pricing and give the Commission new powers over mergers (Part 13). It isn't law yet.`,
    example: { cafe: true, title: "The Esplanade coffee price (assumed)", text: `Milk prices jump. At a local business association meeting, the owner of the café next door says to Aroha: "Let's all go to $6 for a flat white from Monday, so no one undercuts anyone."

**If Aroha agrees** (even with a nod), and Kōwhai raises its price as agreed, that's an understanding to fix prices between competitors: a **cartel**, and potentially a crime, for her personally as well as Kōwhai.

**What's allowed:** Kōwhai can raise its price to $6 on its own decision, even after seeing what the café next door charges. Watching rivals' prices and reacting is competition. Agreeing on them isn't.

**What Aroha should do:** say no clearly, leave the conversation, and make a note of it. The Commission runs a **leniency** programme for businesses that report a cartel first.` },
    lawyer: "Get advice before any arrangement with a competitor (joint buying, shared promotions, a joint venture), and immediately if someone suggests agreeing prices.",
    mistakes: [
      "Thinking an informal chat or a handshake can't be a cartel.",
      "Discussing prices, discounts or which customers to target with competitors, including through a trade association.",
      "Thinking competition law only applies to big businesses: the cartel ban applies to everyone.",
    ],
    drills: ["law-ip"],
  },
  {
    slug: "privacy", title: "Privacy", icon: "🔒",
    blurb: "The Privacy Act 2020's principles for customer lists, CCTV and staff records.",
    claims: [
      { badge: "plain", claim: "A business may collect personal information only for a lawful purpose connected with its activities, and only if it's necessary for that purpose, and must tell people why it's collecting it.", sources: ["privIpps", "privacyGuide"] },
      { badge: "plain", claim: "Since 1 May 2026, a business that collects information about someone from another source must take reasonable steps to tell them.", sources: ["privIpps", "privacyGuide"] },
      { badge: "plain", claim: "It must keep personal information secure, keep it no longer than needed, and use and disclose it only for the purpose it was collected, unless an exception applies.", sources: ["privIpps"] },
      { badge: "plain", claim: "People can ask for their own information, and the business must respond within 20 working days.", sources: ["privAccess"] },
      { badge: "plain", claim: "Every business must have a privacy officer.", sources: ["privOfficer"] },
    ],
    idea: `The Privacy Act 2020 applies to every business, however small, that holds [[personal-information|personal information]]: information about an identifiable person. Customers' names and emails, staff records and CCTV footage all count.

It works through 13 [[privacy-principles|information privacy principles]] (IPPs), in s 22. Grouped:

**Collecting** (IPPs 1–4)

• Only for a lawful purpose connected with the business, and only what's **necessary** (IPP 1).
• Usually from the person themselves (IPP 2), telling them **why**, who'll get it, and that they can see and correct it (IPP 3).
• **New from 1 May 2026 (IPP 3A):** if you collect it from someone else, take reasonable steps to tell the person.
• Fairly and lawfully, not by unreasonable intrusion (IPP 4).

**Keeping** (IPPs 5–9)

• **Secure** against loss, misuse and unauthorised access (IPP 5).
• People can **see** their information (IPP 6), within 20 working days of asking (s 44), and ask to **correct** it (IPP 7).
• Check it's accurate before using it (IPP 8), and don't keep it longer than needed (IPP 9).

**Using and sharing** (IPPs 10–13)

• Use it only for the purpose it was collected (IPP 10), and don't disclose it (IPP 11), unless an exception applies, such as the person's consent or to avoid a serious threat.
• Only send it overseas where it'll be protected comparably (IPP 12), and don't reuse government identifiers like IRD numbers as your own customer numbers (IPP 13).

**A privacy officer** (s 201). Every business must have one, often the owner.

**Complaints** go to the Privacy Commissioner, then the Human Rights Review Tribunal, which can award damages.`,
    example: { cafe: true, title: "Kōwhai's loyalty list, CCTV and staff files", text: `**The loyalty app.** Kōwhai collects customers' names, emails and birthdays for a free birthday coffee. It needs a short **privacy statement** at sign-up saying what it collects and why. It mustn't sell the list to a marketing company, or use it for something unrelated, without the customers' agreement.

**CCTV.** A camera over the till, to deter theft, is a lawful purpose. Kōwhai should put up a **sign** saying it's operating and why, not point cameras at the staff toilets or the neighbours' windows, delete footage after a set time (say 30 days), and give a customer their own footage if they ask, within 20 working days.

**Staff files.** Mia's and Leo's IRD numbers, bank details and any medical certificates are sensitive. They belong in a locked cabinet or a secure system, seen only by Aroha and Ben (who is the bookkeeper), not on the shared café laptop.

**Privacy officer.** Aroha is Kōwhai's privacy officer.` },
    lawyer: "Get advice when collecting sensitive information (health, biometrics such as facial recognition), sending data overseas, or handling a complaint to the Privacy Commissioner.",
    mistakes: [
      "Collecting more information than you need, \"just in case\".",
      "No privacy statement on sign-up forms or the website.",
      "Leaving staff and customer records on an unlocked shared device.",
    ],
    drills: ["law-breach"],
  },
  {
    slug: "privacy-breaches", title: "Privacy breaches", icon: "🚨",
    blurb: "A lost laptop or a misdirected email: when it's a notifiable privacy breach, and what to do.",
    claims: [
      { badge: "plain", claim: "A privacy breach is notifiable if it's reasonable to believe it has caused, or is likely to cause, serious harm to someone.", sources: ["privNotifiable"] },
      { badge: "plain", claim: "Deciding whether serious harm is likely means weighing what was done to reduce the risk, how sensitive the information is, the likely harm, who has it, and whether it was protected, for example by encryption.", sources: ["privHarm"] },
      { badge: "plain", claim: "A notifiable breach must be reported to the Privacy Commissioner, and to the people affected, as soon as practicable.", sources: ["privNotifyComm", "privNotifyPeople", "breachGuide"] },
      { badge: "plain", claim: "Failing to notify the Commissioner, without reasonable excuse, is an offence with a fine of up to $10,000; fixing the breach isn't a defence.", sources: ["privOffence"] },
    ],
    idea: `A [[privacy-breach|privacy breach]] is unauthorised or accidental access to, or disclosure, change, loss or destruction of, personal information, or being prevented from accessing it. A lost laptop, an email to the wrong person, a hacked booking system and a stolen filing cabinet are all breaches.

**When it's notifiable** (s 112). When it's reasonable to believe it has caused, or is likely to cause, **serious harm** to someone. Weigh the s 113 factors:

• **What you've done** to reduce the risk (got it back, had it deleted, changed passwords);
• how **sensitive** it is (health, financial details and ID documents are high-risk);
• the **kind of harm** it could cause: identity theft, fraud, humiliation, discrimination;
• **who has it** (a trusted supplier, or a hacker);
• whether it was **protected**, for example by encryption.

**What to do**

1. **Contain** it: recover the information, cut off access, change passwords.
2. **Assess** the risk of serious harm, using the factors above.
3. If it's notifiable, **notify the Privacy Commissioner** as soon as practicable (s 114), using its online NotifyUs tool, **and the people affected** (s 115), or give public notice if that isn't practicable.
4. **Record** what happened and your decision, notifiable or not, and fix the cause.

**The offence** (s 118). Not notifying the Commissioner, without reasonable excuse: a fine up to $10,000. Having fixed the breach isn't a defence; reasonably believing it wasn't notifiable is.`,
    example: { cafe: true, title: "The laptop on the bus", text: `Ben leaves Kōwhai's bookkeeping laptop on a bus. On it: the payroll file, with Mia's and Leo's IRD numbers, bank account numbers and addresses.

• **Encrypted, with a strong password**, and the password not written on the laptop: unlikely to cause serious harm. Not notifiable, but Kōwhai records it.
• **Not encrypted:** IRD and bank details in unknown hands could be used for identity theft. It's notifiable: Kōwhai must tell the Privacy Commissioner and both employees as soon as practicable, telling them what to watch for.
• **Found** by the bus company the same day and returned unopened: the risk is low, and probably not notifiable.

Try each in the tool below.` },
    interactive: "breach",
    tryThis: [
      "Tick sensitive and choose someone unknown. What must Kōwhai do?",
      "Now tick encrypted. Why does the answer change?",
      "Untick personal information. Is it still a privacy breach?",
    ],
    lawyer: "Get advice quickly after a serious breach, especially a cyberattack, or one involving many people or health information. Tell your insurer too: many cyber policies require it.",
    mistakes: [
      "Waiting to see whether harm happens before notifying.",
      "Thinking fixing the problem means you don't need to notify.",
      "Not keeping a record of breaches you decided weren't notifiable.",
    ],
    drills: ["law-breach"],
  },
];
