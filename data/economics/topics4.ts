import type { Topic } from "./course";

/** Part 4 · Behaviour and information */
export const TOPICS_4: Topic[] = [
  {
    slug: "how-people-decide",
    title: "How real people decide",
    icon: "🧩",
    blurb: "Anchoring, loss aversion, defaults, present bias and mental accounting, and which effects hold up.",
    claims: [
      { badge: "settled", claim: "People depart from the simple model of a fully rational chooser in systematic, predictable ways: losses loom larger than equal gains, defaults stick, the first number seen anchors judgements, and the near future is overweighted.", sources: ["mankiwFrontiers", "kahnemanTversky1979"] },
      { badge: "mostly", claim: "The core patterns (such as loss aversion) have replicated well, but some famous effects are smaller or less reliable outside the lab than first claimed; the decoy effect is one.", sources: ["ruggeriProspect", "frederickDecoy"] },
    ],
    idea: `Parts 1–3 assumed people weigh costs and benefits carefully. That's a useful model, and it often predicts well. But [[behavioural-economics|behavioural economics]] has found ways real people **predictably** depart from it. Not random mistakes: patterns.

The ones that matter most for a business:

• [[anchoring|Anchoring]]: the first number you see pulls your judgement towards it. A $9 item at the top of a menu makes $6 look reasonable.
• [[loss-aversion|Loss aversion]]: losing $10 feels worse than gaining $10 feels good, roughly twice as bad in many studies. "Save $1" and "avoid a $1 surcharge" are the same money, but the second works harder.
• [[default-effect|Defaults]]: whatever happens if you do nothing is what most people end up with.
• [[present-bias|Present bias]]: a reward now is weighted much more than the same reward later, so people put off saving, exercise and paperwork.
• [[mental-accounting|Mental accounting]]: people treat money differently depending on which mental "account" it sits in: a $20 gift voucher gets spent on treats that $20 of wages wouldn't buy.

None of this says people are stupid. Attention and time are scarce (Part 1), so rules of thumb are often sensible. The point is that the way a choice is presented changes the choice.

How solid is it? The big patterns, especially loss aversion, have been re-tested across many countries and hold up, though usually a bit weaker than the first studies found. Some famous effects have not held up well. The [[decoy-effect|decoy effect]] is the café example: it shows up when options are described in numbers, but much less with real products. This course badges each claim accordingly.`,
    example: {
      cafe: true,
      title: "Kōwhai's menu board",
      text: `Aroha is redesigning the menu board. Three ideas she's read about:

• **An anchor.** Put the $16 big breakfast at the top, so the $11 toast looks like good value. Anchoring is well established, so this probably nudges some people towards the mid-priced items.
• **A decoy.** Small flat white $5.20, large $6.50, and add a medium at $6.30 so the large looks like a bargain. The evidence on decoys with real products is weak, so this may do nothing, and it makes the board more cluttered.
• **Framing a change as a loss.** "Keep-cup users avoid a 50c cup charge" rather than "keep-cup users save 50c". Same money; loss aversion suggests the first changes more behaviour.

The honest advice: try a change for a few weeks and count what actually sells, rather than trusting any one study.`,
    },
    breaks: `Behavioural findings are averages: they don't tell you what any one customer will do. Many come from lab experiments with students and small stakes; with real money, practice and competition, some effects shrink. Businesses also learn: if customers are being exploited by a bias, a rival can win them by offering a simpler deal. And the mainstream model hasn't been thrown out: for most market questions (what happens to sales when the price rises?) it still predicts well. Behavioural economics adds to it; it doesn't replace it.`,
    mistakes: [
      "Treating every behavioural finding as equally solid. Loss aversion and defaults are well replicated; some famous effects (like the decoy) are much weaker in real settings.",
      "Concluding people are irrational, so markets don't work. The biases are real but often small, and the standard model still predicts most market behaviour well.",
      "Assuming a trick that worked in a study will work on your customers. Test it.",
    ],
    drills: ["econ-bias"],
  },
  {
    slug: "nudges",
    title: "Choice architecture and nudges",
    icon: "👉",
    blurb: "KiwiSaver's automatic enrolment, and how big nudges really are.",
    claims: [
      { badge: "settled", claim: "Defaults have large and lasting effects on choices: automatic enrolment greatly raises membership of retirement savings schemes, and most people keep the default rate.", sources: ["mankiwFrontiers", "madrianShea"] },
      { badge: "mostly", claim: "Most nudges work, but at scale their effects are usually small, much smaller than the average published study suggested.", sources: ["dellavignaLinos"] },
    ],
    idea: `Every choice is presented somehow: an order, a default, a form, a menu. That presentation is called [[choice-architecture|choice architecture]], and there's no neutral version: something has to come first, and something has to happen if you do nothing.

A [[nudge|nudge]] is a deliberate design of that presentation to steer people towards a choice, **without** banning anything or changing prices much. Examples:

• making the better option the [[default-effect|default]] (you can still opt out);
• reminders and simpler forms;
• telling people what others do ("most customers bring a keep-cup").

The most powerful nudge is the default. In a famous US study, when a firm switched its retirement plan from "sign up if you want" to "you're in unless you opt out", membership among new staff rose from about 37% to 86%. Nothing else changed: same pay, same plan.

Most other nudges are much weaker. A study of 126 trials run by two government "nudge units", covering 23 million people, found the average nudge raised take-up by about **1.4 percentage points**. That's useful, because nudges are cheap, but far smaller than the average in published papers, mostly because studies with big results were the ones that got published.`,
    example: {
      title: "KiwiSaver's automatic enrolment",
      text: `New Zealand uses a default for retirement saving. When someone starts a new job and isn't already a member, their employer automatically enrols them in [[accounting:kiwisaver|KiwiSaver]]. They can opt out, but only between day 14 and day 56 of starting the job (Inland Revenue's rule).

That's a nudge: nobody is forced to save, but saving is what happens if you do nothing. When Kōwhai hires a new barista, she's enrolled unless she opts out.

A business can use the same idea honestly: a "round up for the local school" option at the till, set to off, versus set to on, will raise very different amounts. Whether a default is fair depends on whether most people would choose it if they thought about it.`,
    },
    breaks: `Defaults work partly because people don't pay attention, which is also why they can be misused: subscriptions that are easy to start and hard to cancel use the same mechanism against the customer (consumer law limits some of this). A default can also stick people with something wrong for them: an automatic savings rate may be too low for one person and unaffordable for another. And "nudge" isn't a replacement for prices and rules: when a problem is big (climate, say), small nudges alone won't solve it.`,
    mistakes: [
      "Thinking a nudge is any persuasion. A nudge changes how the choice is set out, while leaving every option open at about the same cost.",
      "Expecting big effects from most nudges. Defaults can be large; reminders and messages usually move behaviour by a percentage point or two.",
    ],
    drills: ["econ-bias"],
  },
  {
    slug: "adverse-selection",
    title: "Hidden information: adverse selection",
    icon: "🍋",
    blurb: "Second-hand espresso machines, and why good ones stop being sold.",
    claims: [
      { badge: "settled", claim: "When sellers know more about quality than buyers (or buyers know more about their risk than insurers), the average quality on offer falls and some mutually beneficial trades don't happen: adverse selection.", sources: ["coreHidden", "mankiwFrontiers", "akerlof1970"] },
    ],
    interactive: "lemons",
    tryThis: [
      "Leave it on \"Buyers can't tell\" and watch the share on sale shrink each round.",
      "Raise the extra value to buyers: the market shrinks less, but it still loses its best machines.",
      "Switch to \"An independent inspection\": everything sells.",
    ],
    idea: `Markets need both sides to know what's being traded. When one side knows more, that's [[asymmetric-information|asymmetric information]], and it causes two big problems: adverse selection (this topic) and moral hazard (the next).

[[adverse-selection|Adverse selection]] is about **hidden qualities**: something one side knows before the deal and the other can't check.

The classic case is George Akerlof's "market for lemons" (a lemon is a bad used car):

• Sellers know whether their car is good or a lemon. Buyers can't tell.
• So buyers will only pay for an **average** car.
• Owners of good cars won't sell at an average price, so they keep them.
• The average car left on sale gets worse, so buyers offer less, so more good cars leave.

The market can shrink to only the worst cars, even though every car is worth more to a buyer than to its seller. Trades that would help both sides don't happen.

It's the same with insurance, the other way round: buyers know their own risk better than the insurer. If one price is charged to everyone, it's a good deal for high-risk people and a bad one for low-risk people, so the low-risk ones drop out, the average risk rises, and the price must rise again.`,
    example: {
      cafe: true,
      title: "Buying a second-hand espresso machine",
      text: `Kōwhai wants a second machine for the busy season, and a new one costs $18,000. Second-hand machines are listed online from $1,000 to $9,000.

The sellers know which machines have a cracked boiler or have never been descaled. Aroha doesn't. If she offers the price of an average machine, the owners of the good ones (who know theirs is worth more) won't sell to her. The machines that are left are the ones whose owners are happy to take an average price: the worse ones.

What fixes it: a technician's inspection before she pays, a dealer who gives a warranty, or buying from a café she knows. Each one either reveals the hidden quality or makes someone answerable for it. The tool shows the market with and without that.`,
    },
    breaks: `The full "unravelling" to only lemons is an extreme case. Real second-hand markets survive because of inspections, warranties, reviews, dealers who care about their reputation, and laws against misrepresenting goods (in NZ, the Consumer Guarantees Act and Fair Trading Act). In insurance, compulsory or group cover stops the low-risk people dropping out. The model's lesson isn't that these markets fail, but why those fixes exist and what they're worth.`,
    mistakes: [
      "Confusing adverse selection with moral hazard. Adverse selection is a hidden quality before the deal; moral hazard is hidden behaviour after it.",
      "Thinking the problem is that sellers lie. Even with honest sellers, buyers who can't check have to assume an average, and that alone drives the good ones out.",
    ],
    drills: ["econ-info-problem", "econ-lemons"],
  },
  {
    slug: "moral-hazard",
    title: "Moral hazard",
    icon: "🛡️",
    blurb: "Insured people take more risks; the fix is to share the risk.",
    claims: [
      { badge: "settled", claim: "When one party is protected from the consequences of its actions, and the other can't fully observe those actions, the protected party takes more risk or less care (moral hazard); excesses, co-payments and monitoring reduce it.", sources: ["corePrincipalAgent", "mankiwFrontiers"] },
    ],
    idea: `[[moral-hazard|Moral hazard]] is about **hidden actions**: what someone does **after** a deal, which the other side can't fully see or control.

Once you're insured, you bear less of the cost of a loss, so you have less reason to avoid it. It isn't about bad character; it's an incentive (Part 1). People with full car insurance may park in riskier places; a business with full theft cover may be slacker about locking up.

The insurer can't watch everyone, so it shares the risk instead:

• an **excess** (you pay the first $500 of any claim);
• a **co-payment** (you pay a share of each claim);
• **conditions** (cover only if the alarm was set);
• **no-claims bonuses** (careful customers pay less next year).

Each one leaves the insured with some of the cost, so they keep some reason to take care. The trade-off: more risk-sharing means less protection, which is what insurance is for.

Moral hazard appears well beyond insurance: a lender can't see how carefully a borrower uses the money; a firm can't see how hard every employee works (that's the principal and agent topic, later in this Part).`,
    example: {
      cafe: true,
      title: "Kōwhai's contents insurance",
      text: `Kōwhai pays $2,400 a year (plus GST) to insure the espresso machine, fridges and stock against theft and fire. Say the policy has a $1,000 excess and requires the alarm to be set when the café is empty (typical terms; the course's books don't record them).

Why? With no excess, a small break-in would cost Kōwhai nothing, so there'd be little reason to spend on a better lock. The excess keeps the first $1,000 of any loss with Kōwhai, so care still pays. The alarm condition deals with an action the insurer can't watch: if the alarm wasn't set, there's no cover.

In the books, the premium is an expense spread over the months it covers: at 31 March, the six months not yet used are a [[accounting:prepayment|prepayment]].`,
    },
    breaks: `How much moral hazard matters varies a lot. People rarely want to be burgled or crash their car even when insured: the hassle, danger and loss of irreplaceable things aren't insured. Studies of health insurance find people do use more care when it's cheaper, but some of that extra care is valuable, not waste. And too much risk-sharing defeats the point: a $20,000 excess on a café's contents policy would leave it as exposed as having no insurance.`,
    mistakes: [
      "Thinking moral hazard means people are dishonest. It's the ordinary response to an incentive: less of the cost falls on you, so you take a bit less care.",
      "Mixing it up with adverse selection. Who buys insurance (hidden risk before the deal) is adverse selection; how they behave once insured (hidden actions after) is moral hazard.",
    ],
    drills: ["econ-info-problem"],
  },
  {
    slug: "signalling",
    title: "Signalling and screening",
    icon: "📜",
    blurb: "Warranties, qualifications and reviews: how hidden quality gets shown.",
    claims: [
      { badge: "settled", claim: "The informed side can reveal hidden quality with a costly signal that a low-quality type would find too expensive to copy (signalling); the uninformed side can design choices that make types reveal themselves (screening).", sources: ["mankiwFrontiers", "spence1973"] },
    ],
    idea: `Adverse selection happens because quality is hidden. Markets have two ways to bring it into the open.

[[signalling|Signalling]] is done by the side that **knows**. To be believed, a signal has to cost a low-quality seller more than a high-quality one, or a low-quality seller would just copy it.

• A long **warranty** is cheap for a maker of reliable machines (few claims) and expensive for a maker of unreliable ones (many claims). So offering one is believable.
• A **qualification** signals ability partly because it's harder for less able people to get (Michael Spence's original example).
• A big **fit-out** or advertising spend signals that a firm expects to be around long enough to recover it.

[[screening|Screening]] is done by the side that **doesn't** know. It offers a set of choices designed so that different types pick different ones:

• insurers offer a low-excess, high-price policy and a high-excess, low-price one; careful drivers tend to choose the high excess;
• employers use trial periods, which suit people who are confident they'll do well.

**Reviews and ratings** are a modern mix: past customers reveal quality to future ones, and a firm with a long record has a lot to lose by cheating.`,
    example: {
      cafe: true,
      title: "Hiring a barista",
      text: `Aroha can't see how good a barista is from a CV. Some ways the hidden quality comes out:

• **A signal from the applicant:** a barista who has entered and placed in a latte-art competition has spent time that a less keen barista wouldn't.
• **Screening by Kōwhai:** a paid trial shift. A good barista is happy to do one; a weak one has more reason to avoid it.
• **Reviews:** a reference from the café where they worked before.

The same works the other way: Kōwhai's reviews online are a signal to customers who've never been in. A café that has built up hundreds of good reviews has a lot to lose by cutting corners, which is part of why the reviews are believed.`,
    },
    breaks: `Signals can be wasteful: if a qualification mostly signals ability rather than building it, people spend years earning something that doesn't make them more productive (economists argue about how much of education is like this). Signals can also be faked (fake reviews), which is why platforms police them and why it's illegal to post them as genuine. And a signal only works if people read it correctly: a warranty from a firm that might not be around to honour it signals little.`,
    mistakes: [
      "Thinking any claim is a signal. \"Best coffee in town\" costs nothing to say, so it tells you nothing. A signal must be costly to fake.",
      "Mixing up who does what. The informed side signals; the uninformed side screens.",
    ],
    drills: ["econ-info-problem"],
  },
  {
    slug: "principal-and-agent",
    title: "Principal and agent",
    icon: "🤝",
    blurb: "Owners and managers; paying staff for effort you can't see.",
    claims: [
      { badge: "settled", claim: "When one party (the principal) relies on another (the agent) whose effort it can't fully observe, contracts can't cover everything; pay linked to results, monitoring and the threat of losing a good job are used to align their interests, each with side-effects.", sources: ["coreContracts", "corePrincipalAgent"] },
    ],
    idea: `A [[principal-agent|principal–agent problem]] arises when one person (the **principal**) relies on another (the **agent**) to act for them, the agent's interests differ, and the principal can't see everything the agent does.

Examples:

• shareholders (principals) and the managers who run the company (agents);
• an employer and employees;
• a client and a lawyer, accountant or builder.

The difficulty is that a contract can't specify everything: "work hard", "be friendly to customers" and "look after the machine" can't be measured precisely. Economists call that an **incomplete contract**.

The tools for lining up interests, and their side-effects:

• **Pay for results** (bonuses, commission, shares): works when results are easy to measure, but people focus on what's measured (Part 1's incentives that backfire).
• **Monitoring** (a manager on the floor, sales reports): costs money and can feel like distrust.
• **A job worth keeping:** paying a bit above what staff could get elsewhere, so losing the job would hurt. CORE calls the extra the employment rent.
• **Ownership:** giving managers or staff a share, so they gain when the firm does.`,
    example: {
      cafe: true,
      title: "Kōwhai and its staff",
      text: `Aroha and Ben own Kōwhai; Mia is a barista. When Aroha isn't there, she can't see whether Mia wipes down the steam wand after every milk, upsells a pastry, or chats warmly to the regulars. Those things matter to the business, but none can be written precisely into an employment agreement.

Options, each with a catch:

• A bonus per pastry sold would raise pastry sales, and might make service pushier.
• Paying a little above the going rate makes the job worth keeping, which encourages care in ways no bonus could measure, but it costs money every week.
• Good managers mostly use a mix: clear expectations, fair pay, and trust built up over time.

Ben and Aroha are both principals (owners) and agents (they work in the business). In a small company, that's one reason the principal–agent problem is milder: the owners are on the floor.`,
    },
    breaks: `The model treats people as motivated only by pay and the fear of losing it. Real staff also care about doing a good job, fairness and their colleagues, and studies find that heavy monitoring or crude incentives can crowd that out (like the day-care fine in Part 1). Big firms face the problem at every level, which is one reason (Part 3) why very large firms can have diseconomies of scale. And company law adds its own tools for the owner–manager version: directors' duties, audits and disclosure.`,
    mistakes: [
      "Thinking the fix is always a bonus. Pay for results only works when the results that matter can be measured; otherwise it distorts what people do.",
      "Assuming the problem means agents are lazy or dishonest. It exists whenever interests differ a little and actions can't be seen, even with good people.",
    ],
    drills: ["econ-info-problem"],
  },
];
