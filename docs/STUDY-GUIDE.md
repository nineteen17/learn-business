# How to study: research and a blueprint for every course

**Status: plan, not built (2026-12-03).** From notes item 3: "a clear way of studying that maximises efficiency… that I can access and most importantly understand".

What this plan covers:

1. What the research says works, how strong the evidence is, and the source for each claim.
2. One study method (**the Kōwhai study loop**) built from that research.
3. What to build so every course teaches and supports that method. It is built once, in the shared `components/study/Study.tsx`, so all five courses get it.

Badges follow the courses' style:
- 🟢 **Strong**: many studies, including classroom ones, all pointing the same way.
- 🟡 **Works, with conditions**: good evidence, but it only helps in some situations, or the evidence is smaller.
- 🔴 **Weak or a trap**: little benefit, or it feels useful when it isn't.

> Effect sizes are given as Hedges' *g*: how far the average learner moves, measured in standard deviations. Roughly, 0.2 is small, 0.5 is medium and 0.8 is large. A *g* of 0.5 lifts an average learner (50th percentile) to about the 69th.

---

## 1. What the research says

### 🟢 Retrieval practice: test yourself; don't reread
- **What it is:** pulling an answer *out of* your memory (a flashcard, a question, writing down what you remember) instead of putting it in again by rereading.
- **Evidence:**
  - Dunlosky et al.'s review of ten common study techniques rated practice testing **high utility**, one of only two to get that rating. It helped learners of all ages, with many kinds of material.
  - Adesope, Trevisan and Sundararajan's meta-analysis (2017: 118 articles, 272 effect sizes, about 15,000 people) found practice tests beat restudying and every other comparison.
  - Rowland's meta-analysis (2014) estimated *g* ≈ 0.50 *(still to check in the paper itself)*.
- **What it means for us:** the backbone of the method. Study time should mostly be answering questions, not rereading the lesson.

### 🟢 Spacing: spread practice out over days
- **What it is:** reviewing something over several days instead of all at once (cramming).
- **Evidence:**
  - Dunlosky et al. also rated distributed practice **high utility**.
  - Cepeda et al. (2008, over 1,350 people, tested up to a year later) found the best gap before the review depends on how long you need to remember:
    - to remember for 1 week, review after about 20–40% of that time (2–3 days);
    - to remember for 1 year, review after about 5–10% of it (3–5 weeks).
  - Too short a gap and too long a gap both do worse.
- **What it means for us:** the scheduler already spaces reviews: 1, 3, 7, 14, 30 and 60 days. The guide explains *why* the cards come back when they do, and that "Again tomorrow" isn't a failure.

### 🟢 Successive relearning: recall it right in several separate sessions
- **What it is:** retrieval and spacing combined. Practise until you get each item right once, then come back on later days and do it again.
- **Evidence:** Rawson, Dunlosky and colleagues (2018) compared two ways of practising:
  - recalling each item correctly once in each of three spaced sessions;
  - recalling it correctly three times in one sitting.
  - One week later, the spaced way gave about 68% versus 26%.
  - In a real course, successive relearning lifted exam grades by about a letter grade.
  - The researchers' caveat: these studies rarely compare against spaced *rereading*, so part of the gain may simply come from seeing the material more often, spread out.
- **What it means for us:** a clear target the learner can understand: an item is **learned** when you've got it right on three different days. The current "Known" (box 3 or higher) is close to this already.

### 🟡 Interleaving: mix problem types, but only similar ones
- **What it is:** mixing practice of different kinds of problem (A B C B A C) instead of doing them in blocks (A A A B B B C C C), so you have to work out *which* method fits each problem.
- **Evidence:**
  - A cluster randomised trial in 54 Grade 7 maths classes (Rohrer et al., 2020) found that interleaved practice greatly improved test scores. The US What Works Clearinghouse rates it as meeting its standards without reservations.
  - Brunmair and Richter's meta-analysis (2019, 59 studies) found an overall *g* ≈ 0.42.
  - The benefit is biggest when the categories look alike and are easy to confuse.
  - Interleaving **didn't help, or hurt**, when learning words and reading explanatory text.
- **What it means for us:**
  - Mix the *sort it* and *work it out* drills: debit or credit, which tax treatment, which remedy, which legal test.
  - Don't interleave brand-new vocabulary.
  - Mixed sets come after a topic's first practice, not before it.

### 🟢 Worked examples first, then fade them (for beginners)
- **What it is:** a beginner learns a procedure faster by studying a fully worked example than by trying to solve the problem cold. As they improve, the steps are removed one at a time ("faded") until they solve it alone.
- **Evidence:**
  - The worked-example effect is one of the best-established findings of cognitive load theory.
  - Kalyuga's "expertise reversal effect": the same examples that help beginners slow down people who already know the method, so the support must fade.
  - Examples work best when the learner explains each step to themselves.
- **What it means for us:**
  - Lessons already work through the café's examples.
  - Drills keep a hint behind a button, and Accounting's "harder mode" hides the amounts. The plan makes that fading deliberate in every course.

### 🟡 Self-explanation: say *why*, not just *what*
- **What it is:** explaining to yourself why an answer is right, or how a step follows from the one before.
- **Evidence:** a meta-analysis by Bisra et al. (2018: 64 reports, 69 effect sizes, mostly university students) found *g* ≈ 0.55. Prompts phrased as questions ("Why is this a credit?") worked well.
- **What it means for us:** one optional "Why?" prompt before the explanation is shown. Most of the benefit costs two seconds of thought.

### 🟡 Pretesting: try questions before the lesson
- **What it is:** answering a few questions on a topic *before* studying it, even though you'll get most of them wrong.
- **Evidence:**
  - Pan and Carpenter's review (2023) found the benefit across many kinds of material, despite all the wrong answers.
  - A meta-analysis of prequestions (St. Hilaire et al.) found *g* ≈ 0.54.
  - Learners consistently *underestimate* how well it works (Pan and Rivers, 2023), so the guide has to explain it.
- **What it means for us:** an optional "Before you read: 3 questions" box at the top of a lesson. It is never scored, and it says plainly that getting them wrong is the point.

### 🟢 Feedback that explains
- **What it is:** finding out straight away whether you were right, and why.
- **Evidence:** the Education Endowment Foundation and NZ's Education Review Office (ERO) both rate feedback as high impact, backed by high-security evidence.
- **What it means for us:** already a rule ("Explain every answer"). No change needed.

### 🟢 Plan, check, adjust (metacognition)
- **What it is:** knowing what you know and what you don't, and changing what you study because of it.
- **Evidence:** the EEF puts this at about **+8 months'** extra progress over a school year, with high-security evidence. ERO's NZ version of the toolkit gives the earlier figure, +7 months.
  - The trap it fixes: Karpicke, Butler and Roediger (2009) found most students mainly reread and few test themselves. Rereading makes material feel familiar, which feels like knowing it (an "illusion of competence").
  - Kornell and Bjork (2007) found most students had never been taught how to study.
- **What it means for us:**
  - A "How sure are you?" tap before an answer is revealed.
  - Progress then shows how well your confidence matched your results (your **calibration**).
  - A clear "what to do next" so the learner never has to guess.

### 🟡 Teaching it to someone else
- **What it is:** explaining the material as if you were teaching it.
- **Evidence:** it's one of Fiorella and Mayer's eight "generative" strategies (2016). Preparing to teach improves understanding, but only if the learner really explains it rather than just being told to.
- **What it means for us:** a short "Explain it to Mia" prompt at the end of a Part (write three sentences, then compare with the model answer). It is optional.

### 🔴 Rereading and highlighting
- **What the evidence says:** Dunlosky et al. rated both **low utility**. They feel productive, because the material looks familiar, but they do little for long-term memory.
- **What it means for us:** the guide says so plainly. Don't add highlighting or "reread" features.

### 🔴 Concept maps as a way to study (this matters for notes item 4, the mind map)
- **What the evidence says:**
  - Karpicke and Blunt (2011, *Science*) found practising retrieval beat building concept maps, even on a final test that *asked* students to draw a concept map.
  - The students predicted the opposite.
  - The fix (Blunt and Karpicke, 2014): use the map as a **retrieval task**. Fill in the map from memory, then check it.
- **What it means for us:** the mind map (item 4) should hide its branches and ask you to recall them before revealing them, not just be something to look at. A map that only displays the topics is a nice way to find things, but it isn't a study method.

### Spaced repetition algorithms (Leitner vs FSRS)
- **The options:**
  - Our scheduler uses Leitner boxes.
  - FSRS, the algorithm Anki now offers, predicts forgetting more accurately in large benchmark comparisons, and Anki says it needs fewer reviews for the same retention.
- **The evidence:** it comes from prediction benchmarks, not trials measuring what learners remember.
- **Decision:** keep Leitner (simple, explainable, already tested), and note FSRS as a possible later change.

### Not covered here
These weren't researched for this plan, so the guide won't make claims about them:
- session length and timers (such as Pomodoro);
- sleep;
- music;
- phones and distraction;
- "learning styles".

They can be added later, with sources.

---

## 2. The method: the Kōwhai study loop

This is the same method in every course. It's written for the guide page in plain English, roughly like this:

| When | What you do | Why (badge) |
|---|---|---|
| **Before a lesson** (2 min, optional) | Try its 3 warm-up questions. Expect to get them wrong. | Pretesting 🟡 |
| **The lesson** (once) | Read it once, carefully. Work through the café example and say *why* each step happens. Don't reread it. | Worked examples 🟢, self-explanation 🟡 |
| **Straight after** (5–10 min) | Close the lesson and do its "Make it stick" drill until you get each one right once. | Retrieval 🟢 |
| **Every study day** (first thing) | Do **Today's review** before anything new: missed questions, due cards, and a few mixed questions. | Spacing 🟢, successive relearning 🟢 |
| **End of each Part** | Do the **Part check**: a mixed set with no hints. Then explain the Part to Mia in three sentences. | Interleaving 🟡, teaching 🟡 |
| **Once a week** | Look at Progress: your weakest topics and where you felt sure but were wrong. Practise those first. | Metacognition 🟢 |

The rules, in one line each:
1. **Test, don't reread.**
2. **Review before you learn something new.**
3. **Learned means right on three different days.**
4. **Mix it up once you know the basics.**
5. **If it feels hard, it's probably working.** The guide explains why: effortful recall strengthens memory more than easy rereading.

How much: a little most days beats a lot occasionally. The guide suggests "Today's review first, then one lesson" as a daily unit, and says honestly that this is a sensible default, not a researched number.

---

## 3. What to build

Everything below is built in the shared study code (`components/study/Study.tsx`, `makeDeck` and `lib/study/*`), so all five courses get it at once. Each course only adds its own examples and text. It must work well on phones, like the rest of the site: one column, large tap targets, nothing wider than the screen.

| # | Feature | Where | Notes |
|---|---|---|---|
| **G1** | **How to study** guide page | `/<course>/study/how`, linked from the Study page, each course home, and the menu | The loop, the five rules, and each technique with its badge, a plain explanation, its source and "what this looks like here". Short, phone-first, with one course example per technique. |
| **G2** | **What to do next** card at the top of Study | Study page | Works out the next step from your saved progress: review due → finish "Make it stick" for the last lesson → next lesson → Part check. One big button. |
| **G3** | **Learned = right on 3 days** | `lib/study/srs.ts`, Progress | Count the days each item was answered right. Show *learned* (3 days) next to the existing *Known*, or replace Known with it (see open questions). |
| **G4** | **How sure? before the answer** | Flashcards and drills | A one-tap Sure / Unsure (skippable, can be turned off). Progress shows "Sure but wrong" topics first. That's calibration. |
| **G5** | **Why? prompt** | Drills (choice and number questions) | Optional: "Say why to yourself, then reveal." It's a pause before the explanation, nothing is typed, and it can be turned off. |
| **G6** | **Mixed practice** | Drills tab | "Mixed set: Parts you've started", drawn only from the sort-it and work-it-out drills, never brand-new terms. |
| **G7** | **Part check** | End of each Part page and the Drills tab | 10 mixed questions from that Part, no hints, with a clear "ready to move on" result (80%, matching *mastered*). |
| **G8** | **Warm-up questions** | Top of each lesson | 3 questions from that lesson's drills, before you read. Never scored or saved as missed. Hidden once the lesson's drill has been done. |
| **G9** | **Explain it to Mia** | End of each Part | Write three sentences, then compare with a model answer (keywords highlighted). Saved locally, optional. |
| **G10** | **Faded hints, everywhere** | Drills | The pattern Accounting's harder mode already uses: hints visible at first, then behind a button once a drill is mastered. |
| **T** | Tests | `tests/` | The next-step logic, the learned-on-3-days counter, the Part check drawing only from its Part, warm-ups never recorded as missed, and old saved progress still loading. |

**Not built, on purpose:** highlighting, a "reread" button, streak pressure, "learning style" quizzes.

### Phases
1. **Guide and next step:** G1, G2. The biggest win: the learner knows *how* and *what next*.
2. **Make it stick properly:** G3, G4, G6, G7.
3. **Lesson-level:** G5, G8, G9, G10.

Each phase ships to all five courses. Each gets a CHANGELOG entry and an update to `docs/STUDY.md`, and is checked on phone and desktop widths.

### Ties to notes item 4 (mind map)
The research says a map helps learning only when you **recall** it. So the mind map should have two modes:
- **Explore:** click a concept to see its flashcard.
- **Recall:** branches are hidden. Say what's under a concept, then reveal it and grade yourself, which feeds the same scheduler.

That makes it part of the study loop, rather than a separate thing to look at.

---

## 4. Open questions (to decide before building)

1. **Known vs learned:** replace "Known" (box 3+) with "learned on 3 days", or show both? *Recommendation: replace it. One idea is easier to understand, and box 3 is reached after about 3 good reviews anyway.*
2. **Warm-up questions:** on every lesson, or only the first lesson of each Part? *Recommendation: every lesson, collapsed to one line, so it's always there but never in the way.*
3. **How sure? tap:** on by default, or off? *Recommendation: on for drills, off for flashcards, where the Again/Hard/Good/Easy grade already does that job.*
4. **FSRS:** leave it for now? *Recommendation: yes.*

---

## 5. Sources

- Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), *Improving Students' Learning With Effective Learning Techniques*, Psychological Science in the Public Interest 14(1), 4–58: [Kent State summary](https://www.kent.edu/kent/news/success/all-study-strategies-not-created-equal-according-kent-state-researchers), [AFT article by Dunlosky](https://www.aft.org/ae/fall2013/dunlosky)
- Adesope, Trevisan and Sundararajan (2017), *Rethinking the Use of Tests: A Meta-Analysis of Practice Testing*, Review of Educational Research 87(3): [WSU PDF](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/)
- Cepeda, Vul, Rohrer, Wixted and Pashler (2008), *Spacing effects in learning: a temporal ridgeline of optimal retention*, Psychological Science 19(11): [PubMed](https://pubmed.ncbi.nlm.nih.gov/19076480/), [full text](https://escholarship.org/uc/item/0kp5q19x)
- Dunlosky et al., successive relearning: [summary (UNH)](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf), [review (2023)](https://link.springer.com/article/10.1007/s10648-023-09809-2)
- Rohrer, Dedrick, Hartwig and Cheung (2020), interleaved maths practice RCT: [What Works Clearinghouse review](https://ies.ed.gov/ncee/wwc/Study/88770)
- Brunmair and Richter (2019), *Similarity matters: a meta-analysis of interleaved learning*, Psychological Bulletin 145(11): [PubMed](https://pubmed.ncbi.nlm.nih.gov/31556629/)
- Kalyuga (2007), *Expertise reversal effect and its implications*, Educational Psychology Review: [PDF](https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf); [MIT: worked and faded examples](https://openlearning.mit.edu/mit-faculty/research-based-learning-findings/worked-and-faded-examples)
- Bisra, Liu, Nesbit, Salimi and Winne (2018), *Inducing Self-Explanation: a Meta-Analysis*, Educational Psychology Review 30: [BPS summary](https://www.bps.org.uk/research-digest/self-explanation-powerful-learning-technique-according-meta-analysis-64-studies)
- Pan and Carpenter (2023), prequestioning and pretesting review, Educational Psychology Review: [Springer](https://link.springer.com/10.1007/s10648-023-09814-5)
- Education Endowment Foundation: [Metacognition and self-regulation](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/metacognition-and-self-regulation); ERO (NZ): [Metacognition and self-regulation](https://evidence.ero.govt.nz/international-evidence-toolkit/metacognition-and-self-regulation), [Feedback](https://evidence.ero.govt.nz/international-evidence-toolkit/feedback)
- Karpicke, Butler and Roediger (2009), *Do students practise retrieval when they study on their own?*, Memory: [PubMed](https://pubmed.ncbi.nlm.nih.gov/19358016/)
- Karpicke and Blunt (2011), *Retrieval practice produces more learning than elaborative studying with concept mapping*, Science: [PubMed](https://pubmed.ncbi.nlm.nih.gov/21252317/)
- Fiorella and Mayer (2016), *Eight ways to promote generative learning*, Educational Psychology Review 28: [Springer](https://link.springer.com/doi/10.1007/s10648-015-9348-9)
- FSRS vs SM-2 benchmark: [open benchmark](https://expertium.github.io/Benchmark.html), [Anki FAQ](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm)

Before any of this goes on a page, each number is re-checked in the paper itself or an official summary. Numbers taken from secondary summaries (Rowland's 0.50, and the 68% vs 26% figure) are confirmed or dropped.
