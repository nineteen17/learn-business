/**
 * The "How to study" page (docs/STUDY-GUIDE.md, G1): the study loop, the four rules, and the research behind them.
 * Every figure here comes from docs/STUDY-GUIDE.md section 1, where each was checked against the paper or an official summary.
 * Badges: 🟢 strong evidence, 🟡 works with conditions, 🔴 weak or a trap.
 */
export type Strength = "strong" | "conditional" | "weak";

export const STRENGTH: Record<Strength, { icon: string; label: string; means: string; cls: string }> = {
  strong: { icon: "🟢", label: "Strong", means: "many studies, including real classrooms, all pointing the same way", cls: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  conditional: { icon: "🟡", label: "Works, with conditions", means: "good evidence, but it only helps in some situations, or the evidence is smaller", cls: "bg-amber-50 text-amber-900 ring-amber-200" },
  weak: { icon: "🔴", label: "Weak or a trap", means: "little benefit, or it feels useful when it isn't", cls: "bg-rose-50 text-rose-800 ring-rose-200" },
};

/** the loop: what happens when, and which technique it uses */
export const LOOP: { when: string; what: string; why: string }[] = [
  { when: "Any time you have a few minutes", what: "Tap Continue. You get a short round of about 5 minutes: reviews that are due first, then the next new things.", why: "Testing yourself, spaced over days" },
  { when: "After a lesson", what: "Its cards and practice questions are queued, so your next Continue includes them. You don't have to do anything.", why: "Testing yourself soon after learning" },
  { when: "After every round", what: "One line tells you what the round did, such as \"8 reviewed, 7 remembered · 2 new\".", why: "Feedback that carries information" },
  { when: "Whenever you want to check", what: "Progress shows your remembering rate (of the reviews that were due, how many you remembered) and how much you still remember after a week, a month and three months. If the rate drops, Continue slows down on new items by itself.", why: "Knowing what you really know" },
  { when: "After a break", what: "Continue never shows you the whole pile. It takes what you're most likely to have forgotten first, and tells you how many short rounds catch you up.", why: "Putting the time where forgetting is likeliest" },
];

export const RULES: { rule: string; why: string }[] = [
  { rule: "Tap Continue; stop whenever you like.", why: "Every answer is saved the moment you give it, and so is your place in the round. Stopping halfway costs nothing." },
  { rule: "Test, don't reread.", why: "Pulling an answer out of your memory is what makes it stick. Rereading makes things look familiar, which feels like knowing them, but does little." },
  { rule: "Once a day beats three times in a row.", why: "Getting something right on three different days does more than getting it right three times today." },
  { rule: "Hard is good.", why: "A recall that takes effort, but succeeds, strengthens memory more than an easy one. Forgetting a card isn't failing: it's the card telling the app to bring it back sooner." },
];

export interface Technique {
  name: string;
  strength: Strength;
  /** one plain sentence: what it is */
  what: string;
  /** what the app does with it */
  here: string;
  /** the evidence, in plain words (behind "Why does this work?") */
  evidence: string[];
  sources: { label: string; href: string }[];
}

export const TECHNIQUES: Technique[] = [
  {
    name: "Testing yourself (retrieval practice)", strength: "strong",
    what: "Pulling an answer out of your memory, such as answering a flashcard, instead of putting it in again by rereading.",
    here: "It's the backbone: every card and drill question asks you first and shows you after.",
    evidence: [
      "A review of ten common study techniques (Dunlosky and colleagues, 2013) rated practice testing \"high utility\", one of only two techniques to get that rating.",
      "A meta-analysis (a study that combines many studies) of 118 articles and about 15,000 people found practice tests beat restudying (Adesope and colleagues, 2017).",
    ],
    sources: [
      { label: "Dunlosky (AFT article)", href: "https://www.aft.org/ae/fall2013/dunlosky" },
      { label: "Adesope et al. 2017 (PDF)", href: "https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/" },
    ],
  },
  {
    name: "Spacing", strength: "strong",
    what: "Reviewing something over several days instead of all at once (cramming).",
    here: "Cards come back after 1, 3, 7, 14, 30 and then 60 days. Each time you remember, the gap grows; when you forget, it starts again. A new card you remember first time skips tomorrow, so your time goes to what you don't know yet.",
    evidence: [
      "The same 2013 review also rated spacing \"high utility\".",
      "A study of over 1,350 people tested up to a year later (Cepeda and colleagues, 2008) found the best gap depends on how long you need to remember: to remember for a week, review after 2–3 days; for a year, after 3–5 weeks.",
    ],
    sources: [{ label: "Cepeda et al. 2008 (PubMed)", href: "https://pubmed.ncbi.nlm.nih.gov/19076480/" }],
  },
  {
    name: "Right on separate days (successive relearning)", strength: "strong",
    what: "Testing and spacing together: get each item right once, then again on later days.",
    here: "Behind the scenes, a card you've remembered on three different days, with no forgetting in between, jumps to once a month, then once every two months.",
    evidence: [
      "Recalling each item correctly once in each of three spaced sessions was remembered far better a week later than recalling it three times in one sitting (Rawson, Dunlosky and colleagues).",
      "In a real course it lifted exam grades by about a letter grade. The researchers note part of the gain may come simply from seeing the material more often.",
    ],
    sources: [{ label: "Successive relearning (UNH summary)", href: "https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf" }],
  },
  {
    name: "Most at risk first (personalised review)", strength: "strong",
    what: "Bringing back the items you, personally, are most likely to have forgotten.",
    here: "Continue orders your reviews by risk: what you've forgotten before, and what's been waiting longest, comes first. So stopping early still did the most useful part.",
    evidence: [
      "In a real Grade 8 Spanish course (Lindsey and colleagues, 2014), personalised review beat cramming by 16.5% on an exam a month after the course, and beat the same spacing for everyone by 10%. Both are relative gains, not percentage points.",
    ],
    sources: [{ label: "Lindsey et al. 2014 (PDF)", href: "https://home.cs.colorado.edu/~mozer/Research/Selected%20Publications/reprints/LindseyShroyerPashlerMozer2014Published.pdf" }],
  },
  {
    name: "Hints that fade", strength: "strong",
    what: "Worked help, such as the amounts in a journal entry, while something is new, and less of it as you get good at it.",
    here: "Hints show while a drill is new. Once you've mastered it (80% or more), they sit behind a Hint button. A Part check has none.",
    evidence: [
      "Worked examples help beginners most; for people who already know the material, the same help gets in the way (the expertise reversal effect, Kalyuga and colleagues). So the help should fade as skill grows.",
    ],
    sources: [
      { label: "MIT: worked and faded examples", href: "https://openlearning.mit.edu/mit-faculty/research-based-learning-findings/worked-and-faded-examples" },
    ],
  },
  {
    name: "Feedback that explains", strength: "strong",
    what: "Finding out straight away whether you were right, and why.",
    here: "Every drill question explains its answer, and every card shows the meaning, an example and the common mistake.",
    evidence: [
      "The Education Endowment Foundation and New Zealand's Education Review Office both rate feedback as high impact, on strong evidence.",
    ],
    sources: [{ label: "ERO: Feedback", href: "https://evidence.ero.govt.nz/international-evidence-toolkit/feedback" }],
  },
  {
    name: "Knowing what you know (metacognition)", strength: "strong",
    what: "Knowing what you really remember and what you don't, and studying accordingly.",
    here: "This page is part of it. The app also never lets you mark yourself on a feeling: you recall first, then check.",
    evidence: [
      "The Education Endowment Foundation puts teaching this at about 8 months' extra progress over a school year (ERO's New Zealand version gives the earlier figure, 7 months).",
      "Most students mainly reread and few test themselves (Karpicke, Butler and Roediger, 2009), and most were never taught how to study (Kornell and Bjork, 2007).",
    ],
    sources: [
      { label: "ERO: Metacognition", href: "https://evidence.ero.govt.nz/international-evidence-toolkit/metacognition-and-self-regulation" },
      { label: "Karpicke et al. 2009 (PubMed)", href: "https://pubmed.ncbi.nlm.nih.gov/19358016/" },
    ],
  },
  {
    name: "Mixing similar problems (interleaving)", strength: "conditional",
    what: "Mixing different kinds of problem, so you have to work out which method fits each one.",
    here: "Once you've started two or more Parts, Continue deals its sort-it and work-it-out questions from a different Part each time. It doesn't mix brand-new terms, where mixing doesn't help. A Part check mixes 10 questions from a whole Part.",
    evidence: [
      "A trial in 54 Grade 7 maths classes found mixed practice greatly improved test scores (Rohrer and colleagues, 2020).",
      "A meta-analysis of 59 studies found a medium-small effect overall. It helped most when the problems look alike and are easy to confuse, and didn't help, or hurt, when learning words (Brunmair and Richter, 2019).",
    ],
    sources: [{ label: "Brunmair and Richter 2019 (PubMed)", href: "https://pubmed.ncbi.nlm.nih.gov/31556629/" }],
  },
  {
    name: "Asking yourself why (self-explanation)", strength: "conditional",
    what: "Explaining to yourself why an answer is right, not just what it is.",
    here: "Some drills ask the reason itself, such as \"Why is this a debit?\", with the reasons as options. When a drill explains an answer, read the why.",
    evidence: [
      "A meta-analysis of 64 reports found a medium effect, and prompts phrased as questions (\"Why is this a credit?\") worked well (Bisra and colleagues, 2018).",
    ],
    sources: [{ label: "BPS summary", href: "https://www.bps.org.uk/research-digest/self-explanation-powerful-learning-technique-according-meta-analysis-64-studies" }],
  },
  {
    name: "Rereading and highlighting", strength: "weak",
    what: "Reading the lesson again, or marking it up.",
    here: "Not built in. Lessons are for learning something the first time; Continue is for keeping it.",
    evidence: [
      "Dunlosky and colleagues rated both \"low utility\". They feel productive because the material looks familiar, but they do little for long-term memory.",
    ],
    sources: [{ label: "Dunlosky (AFT article)", href: "https://www.aft.org/ae/fall2013/dunlosky" }],
  },
];

/** what wasn't researched, so the page makes no claims about it */
export const NOT_COVERED = ["timers such as Pomodoro", "sleep", "music", "phones and distraction", "\"learning styles\""];
