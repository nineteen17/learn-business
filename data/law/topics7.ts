import { MINIMUM_WAGE } from "@/lib/nz/rates";
import type { Topic } from "./course";

const wage = (n: number) => `$${n.toFixed(2)}`;

/** Part 7 · Employment law */
export const TOPICS_7: Topic[] = [
  {
    slug: "employee-or-contractor", title: "Employee or contractor?", icon: "🧑‍🍳",
    blurb: "Who counts as an employee, the 2026 gateway test, the real-nature test, and the Uber drivers case.",
    claims: [
      { badge: "plain", claim: "An employee is a person employed to do work for hire or reward under a contract of service. A specified contractor, who meets every criterion of the gateway test, is not an employee.", sources: ["eraEmployee"] },
      { badge: "facts", claim: "If the gateway test isn't met, the court decides the real nature of the relationship, looking at intention, control, integration and economic reality, and what the contract calls it doesn't decide it.", sources: ["contractorGuide", "eraEmployee"] },
      { badge: "facts", claim: "Uber drivers were Uber's employees while logged into the app, because Uber engaged them to deliver its transport service and controlled how they worked.", sources: ["uber"] },
    ],
    idea: `Almost every right in Part 7 belongs to [[employee|employees]]: the minimum wage, holidays, sick leave, rest breaks, and the right to bring a [[personal-grievance|personal grievance]]. A contractor has none of them; they run their own business and are protected only by their contract. So the first question is always: **is this person an employee?**

The Employment Relations Act 2000, s 6, defines an employee as someone **employed to do work for hire or reward under a contract of service** (a contract to work *for* someone, rather than a contract *for services*, to do a job as your own business).

**Step 1: the gateway test** (from 21 February 2026). A worker is a [[specified-contractor|specified contractor]], and not an employee, if every one of these is true:

• a written agreement says they're an independent contractor (or not an employee);
• they're free to work for others (except while working for you);
• they don't have to work, or be available, at set times or days or for a minimum period, or they can subcontract the work;
• the arrangement can't be ended because they turn down extra work;
• they had a reasonable chance to get independent advice before agreeing.

**Step 2: the real nature of the relationship.** If any gateway criterion is missing, the old test applies. The Employment Relations Authority looks at the **real nature** of the relationship, using four tests:

• **intention**: what the parties meant, but a "contractor" label isn't decisive;
• **control**: who decides how, when and where the work is done;
• **integration**: is the worker part of the business, or running their own?
• **economic reality**: who takes the risk and the profit, supplies the tools, and could build a business of their own?

Getting it wrong is expensive: a "contractor" found to be an employee can claim unpaid holiday pay, minimum wage top-ups and KiwiSaver, and can bring a personal grievance. The employer also owed [[accounting:paye|PAYE]].`,
    example: { cafe: true, title: "Kōwhai's cake baker and a weekend barista (assumed)", text: `**The cake baker.** Tama (they/them) bakes from their own licensed kitchen and sells to four cafés. Their written agreement with Kōwhai says they're an independent contractor; they choose when to bake; Kōwhai can't drop them for turning down an extra order; and they had a week to take advice. Every gateway criterion is met: Tama is a **specified contractor**.

**The weekend barista.** Kōwhai wants to call a new weekend barista a "contractor" and pay an invoice. But the barista must work Saturday and Sunday 7 am to 3 pm, in Kōwhai's apron, using Kōwhai's machine, under Aroha's direction. The gateway test fails (set times), and on the real-nature test the barista is controlled by and integrated into Kōwhai's business: an **employee**, whatever the paperwork says.` },
    cases: [
      { source: "uber", why: "The Supreme Court looked past contracts written to say drivers ran their own businesses. Uber set the fares, chose who got which trip and controlled how drivers worked: they were employees. The 2026 gateway test came later and isn't retrospective." },
    ],
    interactive: "worker",
    tryThis: [
      "Tick every gateway criterion. What is the worker now?",
      "Untick \"no set times\": does the label in the contract still decide it?",
    ],
    lawyer: "Get advice before engaging people as contractors to do work your employees also do, or when converting an employee to a contractor. Draft the agreement so it genuinely meets the gateway test, and give the worker time to take advice.",
    mistakes: [
      "Thinking the word \"contractor\" in the agreement settles it.",
      "Setting fixed shifts for a \"contractor\": that alone fails the gateway test.",
      "Forgetting that a wrongly labelled employee can claim back pay, holiday pay and KiwiSaver for the whole period.",
    ],
    drills: ["law-worker"],
  },
  {
    slug: "employment-agreements", title: "Employment agreements and trial periods", icon: "📝",
    blurb: "What must be in writing, keeping a copy, and how a 90-day trial period works.",
    claims: [
      { badge: "plain", claim: "An individual employment agreement must be in writing and include the parties' names, the work, where it's done, the hours, the pay, and a plain explanation of how to resolve problems, including the 90-day limit for raising a personal grievance.", sources: ["eraAgreementForm"] },
      { badge: "plain", claim: "The employer must keep a signed copy of each employee's agreement (or the intended agreement it offered).", sources: ["eraAgreementCopy"] },
      { badge: "plain", claim: "A written agreement with a new employee may include a trial period of up to 90 days. If the employer gives notice of dismissal within it, the employee can't bring a grievance for unjustified dismissal, but other grievances, such as discrimination or harassment, remain.", sources: ["eraTrial", "eraTrialEffect"] },
    ],
    idea: `Every employee must have a **written [[employment-agreement|employment agreement]]** (Employment Relations Act 2000, s 65). At least, it must include:

• the names of the employer and the employee;
• a description of the work;
• where the work is done;
• the agreed hours, or an indication of when the employee will work;
• the wages or salary;
• a plain-language explanation of how employment problems are resolved, including the **90-day** limit for raising a personal grievance (12 months for sexual harassment).

The employer must **keep a signed copy** (s 64), and must give a new employee the intended agreement and a chance to get advice before they sign. Missing either can lead to a penalty.

[[trial-period|Trial periods]] (ss 67A–67B). Any employer can agree a trial of **up to 90 days** with a **new** employee (one it hasn't employed before). The trial provision must be **in writing** in the agreement, signed **before** the employee starts work. If the employer gives notice of dismissal **before the trial ends**, the employee can't bring a grievance for **unjustified dismissal**. But they keep every other right: minimum wage, holidays, and grievances for discrimination, harassment or unjustified disadvantage that isn't about the dismissal.

Trial periods are strictly applied: a trial clause signed after the employee started work, or used with a former employee, is invalid, and the dismissal is then judged by the usual fairness test (Part 7's dismissal topic).`,
    example: { cafe: true, title: "Hiring Leo (assumed details)", text: `Kōwhai hires Leo as a casual kitchen hand at $24.50 an hour.

• **Before he starts**, Aroha emails Leo the agreement, with the job, the café's address, an indication of hours (rostered weekly, usually 12 to 20 a week), the pay rate, and the standard problem-resolution clause. Leo has time to take advice and signs it on Friday.
• **The trial**: the agreement includes a 90-day trial. Because Leo signed before his first shift on Monday, and he's never worked for Kōwhai before, it's valid.
• **Kōwhai keeps** the signed copy in its employee file.

If Leo had started on Monday and signed on Wednesday, the trial clause would be invalid: he'd already been an employee without one.` },
    lawyer: "Use a current template agreement (Employment New Zealand has a free builder) and get advice for senior roles, restraints, or anything unusual. Get advice before relying on a trial period to dismiss: the strict rules trip up many employers.",
    mistakes: [
      "Having the employee sign the trial clause on their first day, after they've started work.",
      "Using a trial period with someone who has worked for you before.",
      "Not keeping a signed copy of the agreement.",
    ],
    drills: ["law-employment"],
  },
  {
    slug: "good-faith", title: "Good faith", icon: "🤝",
    blurb: "The duty at the heart of employment law: honest, open and constructive dealing.",
    claims: [
      { badge: "plain", claim: "Employers and employees must deal with each other in good faith, and must not mislead or deceive each other. The duty is wider than trust and confidence: they must be active and constructive in keeping a productive relationship.", sources: ["eraGoodFaith"] },
    ],
    idea: `The Employment Relations Act 2000 is built around [[good-faith|good faith]] (s 4). Employers and employees (and unions) must deal with each other in good faith. In particular:

• they must not, directly or indirectly, **mislead or deceive** each other, or do anything likely to;
• the duty is **wider** than the older idea of mutual trust and confidence;
• it requires the parties to be **active and constructive** in keeping a productive employment relationship, including being **responsive and communicative**.

Good faith shows up throughout employment law:

• **Decisions that affect jobs**: an employer proposing a change that could end someone's job (a restructure) must give them the relevant information and a chance to comment before deciding.
• **Discipline**: a fair process (the dismissal topic) is good faith in practice.
• **Bargaining**: for an employment agreement, including telling the employee they can get advice.
• **Confidential information**: employees must keep their employer's confidential information private, even without a clause (the restraints topic).

A breach of good faith can lead to a **penalty** if it was deliberate, serious and sustained, or intended to undermine the relationship. More often it's the reason a grievance succeeds.`,
    example: { cafe: true, title: "Cutting the opening hours", text: `Kōwhai's winter trade is slow, and Aroha is thinking about closing on Mondays, which would cut Mia's hours from 40 to 32 a week.

Good faith means Aroha doesn't just announce a new roster. She:

• tells Mia what she's thinking about, and why, **before deciding**;
• shares the relevant information (the Monday sales figures);
• asks for Mia's views, and genuinely considers them. Mia suggests opening Monday mornings only, which covers the breakfast trade;
• then decides, and explains the decision.

Mia's hours are in her agreement, so cutting them also needs her agreement, or a process under the agreement's own terms.` },
    lawyer: "Get advice before a restructure that could end anyone's job, or if an employee alleges you've acted in bad faith.",
    mistakes: [
      "Making a decision first and \"consulting\" afterwards.",
      "Keeping relevant information from an employee whose job is affected.",
      "Thinking good faith applies only to the employer: employees owe it too.",
    ],
    drills: ["law-employment"],
  },
  {
    slug: "pay-breaks", title: "Wages, deductions and breaks", icon: "💵",
    blurb: "The minimum wage, deductions only with consent, and rest and meal breaks.",
    claims: [
      { badge: "plain", claim: "Every worker covered by a prescribed minimum rate must be paid at least that rate, whatever any agreement says.", sources: ["minwagePay"] },
      { badge: "plain", claim: "An employer must pay wages in full, without deduction, unless the Act allows it. A deduction needs the worker's written consent or request, and a specific deduction under a general deductions clause needs consultation first.", sources: ["wagesNoDeductions", "wagesConsent"] },
      { badge: "plain", claim: "Employees are entitled to paid rest breaks and unpaid meal breaks: for a work period over 6 and up to 8 hours, two 10-minute paid rest breaks and one 30-minute meal break.", sources: ["eraBreaks"] },
    ],
    idea: `[[accounting:minimum-wage|The minimum wage]] (Minimum Wage Act 1983, s 6). Every worker aged 16 or over must be paid at least the minimum rate, whatever their agreement says. From ${MINIMUM_WAGE.from}, the adult rate is **${wage(MINIMUM_WAGE.adult)} an hour**, and the starting-out and training rates are ${wage(MINIMUM_WAGE.startingOut)}. Rates are set each year by order, usually from 1 April.

[[wage-deduction|Deductions]] (Wages Protection Act 1983, ss 4–5). Wages must be paid **in full**. An employer can deduct only:

• for a **lawful purpose**; and
• with the worker's **written consent** (including a general deductions clause in the agreement) or on their **written request**; and
• for a specific deduction under a general clause, after **consulting** the worker first.

Tax (PAYE), KiwiSaver and student loan deductions are required by other Acts, so they're allowed. A deduction can never take pay below the minimum wage.

**Rest and meal breaks** (Employment Relations Act 2000, s 69ZD):

• 2 to 4 hours: one 10-minute **paid** rest break;
• more than 4, up to 6 hours: one paid rest break and one 30-minute **meal break**;
• more than 6, up to 8 hours: two paid rest breaks and one meal break;
• over 8 hours: the same again for the extra period.

Meal breaks are unpaid unless the agreement says otherwise. Holidays and leave come next.`,
    example: { cafe: true, title: "A till that's $20 short, and Mia's 8-hour shift", text: `**The till.** Leo's till is $20 short at the end of Saturday. Aroha wants to deduct $20 from his pay. Leo's agreement has a general deductions clause, but Aroha must first **consult** Leo about this deduction, and it must be lawful: Kōwhai would need to show the shortfall was really his responsibility. Deducting silently on the next payslip breaches the Wages Protection Act.

**Breaks.** Mia works 7 am to 3:30 pm: an 8½-hour day with a 30-minute unpaid lunch, so 8 hours' work. She's entitled to **two paid 10-minute breaks** and the **30-minute meal break**. Kōwhai rosters them at 9:30, 12:00 (lunch) and 2:00.

**Pay.** Mia earns $26.00 and Leo $24.50 an hour, both above the adult minimum wage of ${wage(MINIMUM_WAGE.adult)}.` },
    lawyer: "Get advice before deducting money for losses, breakages or overpayments, and if a Labour Inspector asks for your wage and time records.",
    mistakes: [
      "Deducting till shortages or breakages without written consent and consultation.",
      "Forgetting that rest breaks are paid.",
      "Paying a salary that, divided by the hours actually worked, falls below the minimum wage.",
    ],
    drills: ["law-employment", "law-breaks"],
  },
  {
    slug: "holidays-leave", title: "Holidays and leave", icon: "🏖️",
    blurb: "Annual holidays and sick leave under the Holidays Act, and the Employment Leave Act that replaces it in 2028.",
    claims: [
      { badge: "plain", claim: "After each completed 12 months of continuous employment, an employee is entitled to at least 4 weeks' paid annual holidays.", sources: ["holAnnual"] },
      { badge: "plain", claim: "An employee becomes entitled to sick leave and bereavement leave after 6 months' current continuous employment, or 6 months of regular work.", sources: ["holSick"] },
      { badge: "review", claim: "The Employment Leave Act 2026 replaces the Holidays Act 2003 with a new system for earning, taking and paying leave, from 6 August 2028. Until then, the Holidays Act applies.", sources: ["leaveCommencement", "leaveGuide"] },
    ],
    idea: `The [[accounting:holidays-act|Holidays Act 2003]] sets the minimum leave every employee gets. The main entitlements:

• **Annual holidays** (s 16): at least **4 weeks' paid** holidays after each completed 12 months of continuous employment.
• **Sick and bereavement leave** (s 63): from **6 months** of current continuous employment (or 6 months of regular work), currently 10 days of sick leave a year.
• **Public holidays**: 12 a year, including Matariki. An employee who works one gets time and a half, and a day in lieu if it's an otherwise working day.

**Casual staff** whose work is irregular can be paid **8% holiday pay** with each pay instead of accruing holidays ("pay as you go"), if their agreement says so. How holiday pay is calculated, and recorded in the accounts as [[accounting:holiday-pay|holiday pay]], is covered in the Accounting course.

**Under review: the Employment Leave Act 2026.** The Holidays Act is notoriously hard to calculate, and many employers have underpaid. Parliament has passed a replacement, the **Employment Leave Act 2026**, which brings in a new system for earning, taking and paying leave. It comes into force on **6 August 2028**. Until then, the Holidays Act applies, and employers can't move to the new rules early.`,
    example: { cafe: true, title: "Mia's and Leo's leave", text: `**Mia** (permanent, full-time) started on 1 April last year. On 1 April this year she becomes entitled to **4 weeks' paid annual holidays**. She has been entitled to sick leave since 1 October, after 6 months.

**Leo** (casual, irregular hours) is paid **8% holiday pay** on top of each week's pay, as his agreement says, so he doesn't accrue annual holidays.

**2028.** Kōwhai's payroll software will need to change to the Employment Leave Act's rules on 6 August 2028; until then it keeps calculating under the Holidays Act.` },
    lawyer: "Leave calculations for staff with varying hours or pay are where most mistakes happen. Get your payroll provider or an adviser to check the settings, and get advice before 2028 on moving to the new Act.",
    mistakes: [
      "Paying casuals 8% pay-as-you-go when their work has become regular.",
      "Applying the Employment Leave Act's rules before 6 August 2028.",
      "Forgetting that an employee who works a public holiday is paid time and a half.",
    ],
    drills: ["law-employment"],
  },
  {
    slug: "dismissal", title: "Personal grievances and dismissal", icon: "🚪",
    blurb: "The grounds for a grievance, the fair-and-reasonable-employer test, the $200,000 threshold, and remedies.",
    claims: [
      { badge: "plain", claim: "A personal grievance is a claim that the employee was unjustifiably dismissed, unjustifiably disadvantaged, discriminated against, or harassed, among other grounds.", sources: ["eraGrievanceMeaning"] },
      { badge: "plain", claim: "A dismissal is justified if it was what a fair and reasonable employer could have done in all the circumstances. The Authority considers whether the employer investigated, raised its concerns, gave a reasonable chance to respond, and genuinely considered the response.", sources: ["eraJustification"] },
      { badge: "plain", claim: "An employee whose annual remuneration meets or exceeds the threshold, $200,000 and indexed each year, can't bring a grievance for unjustified dismissal. Other grievances remain.", sources: ["eraHighEarners", "eraThreshold"] },
      { badge: "facts", claim: "The threshold applies to new employment agreements from 21 February 2026 (existing ones after 12 months), and an employer and employee can agree in writing to keep dismissal protections.", sources: ["eraChangesGuide"] },
      { badge: "plain", claim: "Remedies include reinstatement, lost wages and compensation for hurt and humiliation. They're reduced by up to 100% if the employee contributed, and none are available if the employee's contributing behaviour was serious misconduct.", sources: ["eraRemedies", "eraContribution", "eraSeriousMisconduct"] },
    ],
    idea: `A [[personal-grievance|personal grievance]] (Employment Relations Act 2000, s 103) is an employee's claim that they were, among other grounds:

• **unjustifiably dismissed**;
• **unjustifiably disadvantaged** in their employment (for example, a cut in hours without a fair process);
• **discriminated against**, or **sexually or racially harassed**.

It must be raised with the employer within **90 days** (12 months for sexual harassment), and goes to mediation and then the Employment Relations Authority.

**The test** (s 103A). A dismissal is [[unjustified-dismissal|unjustified]] unless it was what **a fair and reasonable employer could have done** in all the circumstances. Two things are judged: the **reason** (serious misconduct, poor performance after a fair chance to improve, redundancy) and the **process**. The Authority must consider whether the employer, having regard to its resources:

• **investigated** the allegations properly;
• **raised its concerns** with the employee;
• gave a **reasonable opportunity to respond**;
• **genuinely considered** the explanation;

and whether the employee **obstructed** the process. Minor defects in process don't make it unjustified if they didn't treat the employee unfairly.

**High earners** (ss 113A–113B, from 21 February 2026). An employee earning **$200,000 a year or more** (indexed from 2027) can't bring a grievance for unjustified dismissal, unless their agreement keeps that right. Other grievances, like discrimination, remain.

**Remedies** (ss 123–124):

• **reinstatement**, **lost wages**, and **compensation** for humiliation, loss of dignity and injury to feelings;
• **reduced by up to 100%** if the employee's own behaviour contributed (s 124);
• **none at all** if that behaviour was [[serious-misconduct|serious misconduct]] (s 123B).`,
    example: { cafe: true, title: "Money missing from the till (assumed)", text: `Over three weeks, $400 goes missing from Kōwhai's till, always on Leo's shifts. Aroha's fair process:

• **Investigate**: check the till records and the security camera, and talk to the other staff.
• **Raise it**: write to Leo setting out what's missing and the evidence, saying dismissal is possible, and inviting him to a meeting with a support person.
• **Listen**: at the meeting, Leo explains that he's sometimes asked to leave his till open for Ben. Aroha checks this with Ben, who confirms it.
• **Decide**: Aroha can't fairly conclude that Leo took the money. She fixes the till procedure instead of dismissing him.

If Aroha had sacked Leo by text after the third week, that would almost certainly be unjustified: no investigation, no chance to respond. If the camera had clearly shown Leo pocketing cash, a fair process followed by dismissal for **serious misconduct** would very likely be justified, and if he then claimed, s 123B would leave him with no remedy.` },
    interactive: "dismissal",
    tryThis: [
      "Tick all four process steps. What still has to be right?",
      "Tick the $200,000 box. Which grievances are still open?",
    ],
    lawyer: "Get advice before any dismissal or disciplinary meeting, and as soon as an employee raises a grievance. Most claims are lost on process, which can be put right only before the decision.",
    mistakes: [
      "Deciding to dismiss before hearing the employee's side.",
      "Not telling the employee that dismissal is a possible outcome, or not offering a support person.",
      "Assuming the $200,000 rule protects you from discrimination or harassment claims: it doesn't.",
    ],
    drills: ["law-dismissal"],
  },
  {
    slug: "restraints-confidentiality", title: "Restraints and confidential information", icon: "🔒",
    blurb: "When a non-compete or non-solicitation clause is enforced, and protecting confidential information.",
    claims: [
      { badge: "facts", claim: "A restraint of trade is enforceable only if it's in the employment agreement and reasonable: usually limited to an area and a period after the job ends, to protect commercially sensitive information.", sources: ["restraintGuide"] },
      { badge: "facts", claim: "Employees must keep their employer's confidential information private, during and after their employment, even without a clause.", sources: ["restraintGuide", "eraGoodFaith"] },
    ],
    idea: `A [[restraint|restraint of trade]] in an employment agreement limits what an employee can do **after they leave**. The common kinds:

• **non-competition**: not working for a competitor, or starting a competing business, within an area for a time;
• **non-solicitation**: not approaching the employer's clients or customers;
• **non-dealing**: not dealing with those clients at all, even if they approach the employee;
• **non-poaching**: not hiring away the employer's staff.

Restraints are **unenforceable unless reasonable**. The Employment Relations Authority asks whether the employer has a **legitimate interest** to protect (confidential information, client relationships), and whether the restraint goes no further than needed in **area**, **time** and **activity**. It will consider whether the employee was paid something for agreeing (for example, a higher salary). An unreasonable restraint can be cut back or struck out.

**Confidential information.** Even without any clause, an employee must keep **trade secrets** and other highly confidential information private, during and after their employment. A **confidentiality clause** adds protection for other sensitive information, such as recipes, supplier prices and customer lists. General skills and knowledge belong to the employee.`,
    example: { cafe: true, title: "Mia leaves to open her own café", text: `Mia's agreement says she can't work for or open a café **anywhere in Wellington for 2 years** after leaving. That's probably too wide for a barista: all of Wellington, for two years, protecting little more than general skill. The Authority would likely cut it back or refuse to enforce it.

A reasonable version: no café **within 1 km of Kōwhai for 6 months**, and no use of Kōwhai's **recipes or supplier terms**. Those are confidential, and Kōwhai has a legitimate interest in them.

Mia's **skill** at making coffee goes with her; Kōwhai's **recipes** don't.` },
    lawyer: "Get advice when writing a restraint for a key employee, or when an employee leaves for a competitor. Courts and the Authority can stop a breach quickly by injunction, but only if the restraint is reasonable.",
    mistakes: [
      "Using a long, wide restraint for every employee: the wider it is, the less likely it's enforced.",
      "Thinking an employee can't use their general skills after they leave.",
      "Having no confidentiality clause for recipes, supplier terms and customer lists.",
    ],
    drills: ["law-employment"],
  },
];
