import type { Topic } from "./course";

/** Part 8 · Health, safety and accidents */
export const TOPICS_8: Topic[] = [
  {
    slug: "pcbu-duty", title: "The business's duty: PCBUs", icon: "🦺",
    blurb: "Who a PCBU is, the primary duty of care, what \"reasonably practicable\" means, and workers' and visitors' own duties.",
    claims: [
      { badge: "plain", claim: "A PCBU is a person conducting a business or undertaking, alone or with others, whether or not for profit. It doesn't include someone who is only a worker or officer in it.", sources: ["hswaPcbu"] },
      { badge: "plain", claim: "A PCBU must ensure, so far as is reasonably practicable, the health and safety of its workers while at work, and that other people aren't put at risk by its work.", sources: ["hswaPrimary"] },
      { badge: "plain", claim: "\"Reasonably practicable\" weighs the likelihood of the risk, the harm it could do, what is known about it and how to control it, and whether controls are available and suitable. Cost comes last, and counts only if it's grossly disproportionate to the risk.", sources: ["hswaPracticable"] },
      { badge: "plain", claim: "Workers must take reasonable care for their own and others' health and safety and follow reasonable instructions, and so must other people at a workplace, such as customers.", sources: ["hswaWorkers", "hswaOthers"] },
    ],
    idea: `The Health and Safety at Work Act 2015 puts the main duty on the [[pcbu|PCBU]]: a **person conducting a business or undertaking** (s 17). That's the business itself: a sole trader, a partnership, or a company like Kōwhai Café Ltd. Its employees and directors aren't PCBUs just by working in it.

**The primary duty of care** (s 36). A PCBU must ensure, **so far as is reasonably practicable**:

• the health and safety of its **workers** (employees, contractors, volunteer workers) while they're at work;
• that **other people**, such as customers and visitors, aren't put at risk by its work.

That includes a safe work environment, safe equipment, safe systems of work, safe handling of substances, adequate facilities, training and supervision, and monitoring workers' health.

[[reasonably-practicable|Reasonably practicable]] (s 22) doesn't mean "anything possible". It means what's reasonably able to be done, weighing:

• how **likely** the risk is;
• how **bad** the harm could be;
• what the PCBU **knows, or ought to know**, about the risk and how to control it;
• whether controls are **available and suitable**;
• and only then the **cost**, which justifies not acting only if it's **grossly disproportionate** to the risk.

**Everyone else has duties too.** **Workers** must take reasonable care of themselves and others and follow reasonable instructions (s 45). **Others at the workplace**, such as customers, must take reasonable care and follow reasonable instructions (s 46). The PCBU's duty is the main one; theirs sit alongside it.`,
    example: { cafe: true, title: "Kōwhai's main risks", text: `For a café, the main risks are burns (steam wand, coffee, oven), cuts (knives, the slicer), slips (wet floors), manual handling (milk crates, deliveries), and gas.

Reasonably practicable steps for Kōwhai:

• **Burns**: train every barista on the steam wand; keep the hot-water tap away from the customer side.
• **Cuts**: a guard on the slicer, and only trained staff use it.
• **Slips**: non-slip mats behind the counter, "wet floor" signs, mop spills straight away.
• **Gas**: an annual check of the oven and gas fittings by a gasfitter.

Each costs little compared with the harm it prevents, so none is "grossly disproportionate". Mia and Leo must follow the training (s 45), and customers must heed the wet-floor sign (s 46).` },
    lawyer: "Get advice if WorkSafe visits or issues a notice, after a serious injury, or when you share a workplace with other businesses (a shared kitchen, a food court) and need to agree who does what.",
    mistakes: [
      "Thinking \"reasonably practicable\" lets you skip anything that costs money.",
      "Forgetting that the duty covers customers and contractors, not just employees.",
      "Treating health and safety as paperwork rather than managing the real risks.",
    ],
    drills: ["law-safety"],
  },
  {
    slug: "officers", title: "Officers' due diligence", icon: "🧑‍💼",
    blurb: "Directors' personal duty to make sure the business is safe, and how the 2026 reform changes it.",
    claims: [
      { badge: "plain", claim: "An officer, such as a company director or a partner, must exercise due diligence to ensure the business complies with its health and safety duties.", sources: ["hswaOfficer", "hswaOfficerMeaning"] },
      { badge: "review", claim: "From 1 April 2027, an officer who also works in the business owes the officer's duty only in their officer role, and due diligence becomes a fixed list of reasonable steps: understanding the operations and risks, ensuring resources and processes are in place and used, and verifying them.", sources: ["hswaAmendOfficers"] },
    ],
    idea: `An [[officer]] (s 18) is a director of a company, a partner in a partnership, or anyone else who exercises **significant influence over the management** of the business, such as a chief executive. Aroha and Ben are both officers of Kōwhai Café Ltd.

Officers have their **own, personal duty** (s 44): to exercise **due diligence** to make sure the PCBU complies with its duties. The officer doesn't have to make the workplace safe themselves; they have to make sure the **business** does. Due diligence includes taking reasonable steps:

• to know and keep up to date with health and safety matters;
• to understand the business's operations and their **hazards and risks**;
• to make sure the business has, and **uses**, the right **resources and processes** to eliminate or minimise risks;
• to make sure it has processes for receiving and **responding to information** about incidents, hazards and risks;
• to make sure it has processes for **complying** with its duties, and to **verify** that they're used.

An officer can be prosecuted personally for failing this duty, even if the company isn't (the penalties topic). Insurance can't pay an officer's fine: it's unlawful to insure against one.

**Under review: the 2026 reform.** The **Health and Safety at Work Amendment Act 2026** has passed, and comes into force on **1 April 2027**. For officers it:

• makes the list of due diligence steps **fixed** (the steps above, in a slightly different order) rather than open-ended;
• says that an officer who also works in the business (like Aroha, who manages the café) owes the officer's duty **only in their officer role**; their day-to-day work is covered by the workers' duty.

Until 1 April 2027, the current s 44 applies.`,
    example: { cafe: true, title: "Aroha and Ben's due diligence", text: `**Ben** works only weekends and does the books. He's still an officer, so he must take reasonable steps to know Kōwhai's risks and check its processes work. A practical approach for a small café:

• **Health and safety** is the first item at every monthly directors' meeting: incidents, near misses, and anything new.
• Ben reads the **incident register** each month and asks why the same burn keeps happening.
• Aroha and Ben **check** that the slicer training actually happened (a signed record) and that the gas check was done.

**Aroha** is an officer and a worker. From 1 April 2027, her officer's duty covers the governance role; her care when she's on the coffee machine is her duty as a worker.` },
    lawyer: "Get advice if you're a director and unsure what due diligence means for your business, and immediately if WorkSafe investigates an incident: officers can be charged personally.",
    mistakes: [
      "Thinking a part-time or \"silent\" director has no health and safety duty.",
      "Relying on a manager's assurance without ever checking.",
      "Applying the 2027 version of s 44 before 1 April 2027.",
    ],
    drills: ["law-safety"],
  },
  {
    slug: "notifiable-events", title: "Notifiable events", icon: "🚑",
    blurb: "Which deaths, injuries, illnesses and incidents must be reported to WorkSafe, preserving the site, and keeping records.",
    claims: [
      { badge: "plain", claim: "A notifiable event is a death, a notifiable injury or illness, or a notifiable incident, arising from work.", sources: ["hswaNotifiableEvent"] },
      { badge: "plain", claim: "A notifiable injury includes one needing immediate treatment (other than first aid) for an amputation, serious head or eye injury, serious burn, degloving, spinal injury, loss of a bodily function or serious lacerations; admission to hospital for immediate treatment; or medical treatment within 48 hours of exposure to a substance.", sources: ["hswaNotifiableInjury"] },
      { badge: "plain", claim: "A notifiable incident is an unplanned or uncontrolled incident exposing someone to a serious risk, such as a gas leak, explosion, fire, electric shock or a fall of an object.", sources: ["hswaNotifiableIncident"] },
      { badge: "plain", claim: "The PCBU must notify WorkSafe as soon as possible, must keep the site undisturbed until an inspector allows it (except to help the injured or make it safe), and must keep a record of the event for at least 5 years.", sources: ["hswaNotify", "hswaPreserve", "hswaRecords"] },
    ],
    idea: `Most workplace injuries are handled inside the business: first aid, an entry in the incident register, an ACC claim. But [[notifiable-event|notifiable events]] must be reported to the regulator, **WorkSafe** (s 25). There are three kinds:

• a **death** arising from work;
• a **notifiable injury or illness** (s 23);
• a **notifiable incident** (s 24), even if no one is hurt.

**Notifiable injury or illness** includes:

• an injury needing **immediate treatment** (not just first aid) for an amputation, a serious head injury, a serious eye injury, a serious burn, the separation of skin from tissue (degloving or scalping), a spinal injury, the loss of a bodily function, or serious lacerations;
• an injury or illness needing **admission to hospital** for immediate treatment;
• needing medical treatment within **48 hours** of exposure to a substance;
• certain serious infections from work.

**Notifiable incident** means an unplanned or uncontrolled incident exposing someone to a **serious risk** from, for example: a spill or leak of a substance, an explosion or fire, an escape of gas or steam, an electric shock, or something falling from a height.

**What the PCBU must do:**

• **notify** WorkSafe **as soon as possible**, by the fastest means (s 56), and follow up in writing if asked;
• **preserve the site** until an inspector arrives or allows it, except to help an injured person, remove a body, or make the site safe (s 55);
• **keep a record** of the event for at least **5 years** (s 57).

Failing to notify or preserve the site is an offence. The 2027 reform adds examples to each kind of notifiable injury (for example, "lacerations requiring stitching"), to make the list clearer.`,
    example: { cafe: true, title: "A burn on the steam wand", text: `Mia's forearm is badly burned by steam. Leo cools the burn under running water, and Aroha drives Mia to the hospital emergency department, where it's dressed and she's sent home.

A **serious burn needing immediate treatment** (more than first aid) is a **notifiable injury**. Aroha must:

• **phone WorkSafe** (or notify online) as soon as possible that day;
• **leave the steam wand area as it is** until WorkSafe says otherwise, apart from making it safe (turning the machine off);
• **record** the event and keep the record for 5 years;
• help Mia lodge her **ACC** claim.

If the burn had needed only cold water and a dressing from the first aid kit, it wouldn't be notifiable: an entry in Kōwhai's incident register is enough.` },
    interactive: "notifiable",
    tryThis: [
      "Pick the gas leak. Why is it notifiable when no one was hurt?",
      "Pick the twisted ankle. What's the difference from the customer's broken hip?",
    ],
    lawyer: "Get advice straight away after any death or serious injury, before giving WorkSafe a formal statement. Notify first: the duty to notify doesn't wait for advice.",
    mistakes: [
      "Cleaning up the scene before WorkSafe says you can.",
      "Thinking an incident isn't notifiable because no one was hurt.",
      "Not counting injuries to customers or contractors.",
    ],
    drills: ["law-safety"],
  },
  {
    slug: "acc", title: "ACC and the bar on suing", icon: "🩹",
    blurb: "Why New Zealanders can't sue for personal injury, and the exception for exemplary damages.",
    claims: [
      { badge: "plain", claim: "No one can sue in a New Zealand court for damages arising from a personal injury that ACC covers. Claims for property damage are not barred.", sources: ["accBar"] },
      { badge: "plain", claim: "A person can still sue for exemplary (punitive) damages for outrageous conduct that caused a covered injury.", sources: ["accExemplary"] },
    ],
    idea: `New Zealand has a unique **no-fault accident compensation** scheme, run by **ACC** under the Accident Compensation Act 2001. Anyone injured in an accident in New Zealand (at work, at home, on the road, or as a tourist) is covered for treatment and, if they can't work, weekly compensation of up to 80% of their earnings. Fault doesn't matter.

**The trade-off: no suing** (s 317). Because ACC covers the injury, **no one can sue** in a New Zealand court for **damages** arising from it. A customer who slips on Kōwhai's wet floor can't sue Kōwhai for their injury, pain or lost earnings; ACC pays instead.

**What can still be claimed:**

• **property damage**, such as a customer's broken phone or ruined coat (not covered by ACC);
• [[exemplary-damages|exemplary damages]] (s 319): damages to **punish** outrageous conduct, such as a flagrant disregard for safety. They're rare, and awarded only for conduct that deserves condemnation;
• **personal grievances** in employment;
• injuries ACC doesn't cover, such as many illnesses not caused by work.

**ACC and the business.** The business pays [[accounting:acc-levy|ACC levies]] each year, and employees pay the [[accounting:acc-earners-levy|earners' levy]] through PAYE. These fund the work and earners' accounts. The Accounting course covers how they're calculated and recorded.

ACC doesn't replace health and safety law: WorkSafe can still prosecute, and a court can order the business to pay **reparation** to the injured person for losses ACC doesn't cover.`,
    example: { cafe: true, title: "A customer's fall", text: `A customer slips on a spilled latte, breaks her wrist, and smashes her phone.

• **Her wrist**: covered by ACC (treatment, and weekly compensation if she can't work). She **can't sue** Kōwhai for it, even if Kōwhai's staff were careless.
• **Her phone**: not covered by ACC. She can claim the cost from Kōwhai if it was negligent, for example in the Disputes Tribunal (Part 9 covers negligence).
• **Exemplary damages**: only if Kōwhai's conduct was outrageous, such as ignoring repeated warnings about a dangerous floor. A single spill, quickly signposted, is nowhere near that.` },
    lawyer: "Get advice if someone threatens to sue over an injury, or if you're served with a claim for exemplary damages. The bar on suing is strong, but property damage and other claims can still be brought.",
    mistakes: [
      "Thinking ACC means the business can't be held responsible at all: WorkSafe can still prosecute.",
      "Forgetting that property damage isn't covered by ACC.",
      "Telling an injured customer to sue rather than lodge an ACC claim.",
    ],
    drills: ["law-safety"],
  },
  {
    slug: "penalties", title: "Offences, penalties and the 2026 reform", icon: "⚖️",
    blurb: "The three levels of offence, the maximum fines, and how the 2027 reform refocuses the law on critical risks.",
    claims: [
      { badge: "plain", claim: "Reckless conduct that exposes someone to a risk of death or serious injury: up to 5 years' prison or a $600,000 fine for a PCBU or officer who is an individual, and up to $3 million for a company.", sources: ["hswaReckless"] },
      { badge: "plain", claim: "Failing a duty in a way that exposes someone to a risk of death or serious injury or illness: up to $300,000 for an individual PCBU or officer, and up to $1.5 million for a company.", sources: ["hswaExposes"] },
      { badge: "plain", claim: "Failing a duty: up to $100,000 for an individual PCBU or officer, and up to $500,000 for a company.", sources: ["hswaFails"] },
      { badge: "review", claim: "The Health and Safety at Work Amendment Act 2026, which refocuses the Act on critical risks and changes officers' duties and the definitions of notifiable injuries, comes into force on 1 April 2027.", sources: ["hswaAmendStart"] },
    ],
    idea: `The Health and Safety at Work Act has three main offences, depending on how serious the failure was. The maximums:

• **Reckless conduct** (s 47): without reasonable excuse, **recklessly** exposing someone to a risk of death or serious injury. Up to **5 years' prison** and/or **$600,000** for an individual PCBU or officer; **$3 million** for a company.
• **Exposing someone to risk** (s 48): failing a duty in a way that exposes someone to a risk of **death or serious injury or illness**. Up to **$300,000** for an individual PCBU or officer; **$1.5 million** for a company.
• **Failing a duty** (s 49): any other failure. Up to **$100,000** for an individual PCBU or officer; **$500,000** for a company.

These are maximums **per offence**. In practice, a court also orders **reparation** to the victim (for emotional harm and losses ACC doesn't cover) and can order the business to pay WorkSafe's costs. Fines for a company are set by the court according to its culpability (how bad the failure was) and then adjusted for the company's size, its cooperation and an early guilty plea.

**Under review: the 2026 reform.** The **Health and Safety at Work Amendment Act 2026** passed in July 2026 and comes into force on **1 April 2027**. It:

• rewrites the Act's purpose to **prioritise the critical risks** that arise from work;
• changes **officers' duties** (the officers topic);
• adds examples to the **notifiable injuries** (the notifiable events topic);
• makes approved codes of practice a "safe harbour": a business that follows one for a risk is taken to have complied for that risk.

Until 1 April 2027 the current law applies, and the maximum penalties above aren't changed by the reform.`,
    example: { cafe: true, title: "Two prosecutions (assumed)", text: `**The slicer.** Kōwhai removes the slicer guard because it slows down prep. Leo loses a fingertip. WorkSafe charges Kōwhai Café Ltd under **s 48**: it failed its duty, exposing Leo to a risk of serious injury, when a guard was available and cheap. Maximum: $1.5 million. Kōwhai would also pay Leo reparation.

**The officer.** If Ben, as a director, knew the guard had been removed and did nothing, WorkSafe could also charge him personally for failing his due diligence (s 44), under s 48 (up to $300,000) or s 49 (up to $100,000). His insurer can't pay the fine.` },
    lawyer: "Get advice immediately if WorkSafe investigates, interviews you, or signals a prosecution. Early cooperation, remedial steps and a well-run response reduce penalties.",
    mistakes: [
      "Thinking only big businesses are prosecuted.",
      "Insuring against fines: it's unlawful, and the insurer won't pay.",
      "Planning around the 2027 reform as though it's already in force.",
    ],
    drills: ["law-safety"],
  },
];
