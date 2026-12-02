# How to study: research and a blueprint for every course

**Status: plan, not built (2026-12-03; revised the same day).** From notes item 3: "a clear way of studying that maximises efficiency… that I can access and most importantly understand".

**The three tests every feature must pass** (decided 2026-12-03):
1. **Frictionless.** Easy to start, easy to stop, and easy to start again: one tap, no setup, no lost work, and no punishment for a gap.
2. **Efficient.** Every minute goes on the thing most likely to be forgotten. Nothing is reviewed that doesn't need it.
3. **Feedback that shows it's working.** You can see, in numbers, that what you studied weeks ago is still there.

Research that fails test 1 (warm-up questions, written explanations, extra pauses) is noted below but not built.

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
- **What it means for us:** no extra prompt or pause. Every explanation already says *why*. The guide page suggests saying why to yourself as a habit, and that costs nothing.

### 🟡 Pretesting: try questions before the lesson
- **What it is:** answering a few questions on a topic *before* studying it, even though you'll get most of them wrong.
- **Evidence:**
  - Pan and Carpenter's review (2023) found the benefit across many kinds of material, despite all the wrong answers.
  - A meta-analysis of prequestions (St. Hilaire et al.) found *g* ≈ 0.54.
  - Learners consistently *underestimate* how well it works (Pan and Rivers, 2023), so the guide has to explain it.
- **What it means for us:** **not built.** It adds a step before every lesson for a medium effect, which fails the frictionless test.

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
- **What it means for us:** **not built.** Writing an explanation adds friction. The guide mentions it as something to do away from the screen, if you like.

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

The same method runs in every course. The learner doesn't have to remember it, because the **Continue** button always does the right next thing. The guide page explains it in plain English:

| When | What happens | Why (badge) |
|---|---|---|
| **Any time you have a few minutes** | Tap **Continue**. It gives you a short round of about 5 minutes: due reviews first, then the next new thing. | Spacing 🟢, retrieval 🟢 |
| **After a lesson** | Its practice questions are queued automatically, so the next Continue includes them. | Retrieval 🟢 |
| **When you finish a Part** | Continue offers the **Part check**: mixed questions, no hints. | Interleaving 🟡 |
| **After every round** | One line tells you what that round did, for example "12 reviewed, 11 remembered. Ledger accounts: learned." | Feedback 🟢 |
| **Whenever you want proof** | Progress shows how much you still remember from 1 week, 1 month and 3 months ago. | Metacognition 🟢 |

The rules, in one line each:
1. **Tap Continue; stop whenever you like.** Nothing is lost.
2. **Test, don't reread.**
3. **Learned means right on three different days.**
4. **Hard is good:** effortful recall is what makes it stick.

---

## 3. What to build

Everything below is built in the shared study code (`components/study/Study.tsx`, `makeDeck` and `lib/study/*`), so all five courses get it at once. It must work well on phones: one column, large tap targets, one-handed.

### A. Frictionless: start, stop, start again

| # | Feature | Notes |
|---|---|---|
| **F1** | **One Continue button** | On the Study page, each course home and the menu. One tap starts a round chosen for you: what's due and most at risk first, then new items from where you are in the course. It shows how long the round will take ("about 5 min"). No settings screen first; the current settings become defaults you rarely touch. |
| **F2** | **Short rounds, stop any time** | A round is about 5 minutes (roughly 10 items). Every answer is saved the moment you give it. Leaving halfway loses nothing and costs nothing. A round ends with "Another round" or "Done for now", both one tap. |
| **F3** | **Resume exactly where you were** | The round in progress (which questions, which one you're on) is saved. Close the tab, come back tomorrow on your phone's browser, and Continue picks up from that question. |
| **F4** | **Coming back after a break** | After days away, the due pile can be huge. Continue never shows the whole pile. It takes the items most at risk first, spreads the rest over the next few days, and pauses new items until you've caught up. The message is friendly ("Welcome back: 3 short rounds catches you up"), with no streaks and no guilt. |
| **F5** | **Lessons feed the queue** | Finishing a lesson's "Make it stick" isn't required. Opening a lesson marks its items "ready", so they turn up in the next Continue. Learning and review become one stream, not two jobs. |

### B. Efficient: no wasted minutes

| # | Feature | Notes |
|---|---|---|
| **E1** | **Skip what you already know** | A new item answered right first time, without the hint, skips the early steps (it goes straight to a few days later instead of tomorrow). The time goes to the things you don't know. |
| **E2** | **Learned = right on 3 different days** | Count the separate days each item was answered right. At 3, it's *learned* and comes back rarely (30 days, then 60). This replaces "Known" (box 3+), so there's one idea, not two. |
| **E3** | **Most at risk first** | Inside a round, overdue and often-missed items come first, so stopping early still did the most useful part. |
| **E4** | **Mixed only where it helps** | Once you've started two or more Parts, Continue mixes the *sort it* and *work it out* drills across them. It never mixes brand-new terms. |
| **E5** | **Part check** | 10 mixed questions from a Part, no hints. 80% means "ready to move on" (the same bar as *mastered*). Offered by Continue when a Part's lessons are done. |
| **E6** | **Hints fade by themselves** | Hints are visible while a drill is new, then sit behind a button once it's mastered. Accounting's harder mode, made automatic. |

### C. Feedback that proves it's working

| # | Feature | Notes |
|---|---|---|
| **L1** | **End-of-round line** | One sentence: how many reviewed, how many remembered, and anything that just became *learned*. Then the buttons. |
| **L2** | **Your remembering rate** | Of the reviews that were due, the share you got right: the honest measure of whether the method is working. Shown as one number with a plain explanation. A healthy range is about 80–95%. (90% is the usual default target in spaced-repetition apps; that's a convention, not a research result, and the page says so.) |
| **L3** | **It adjusts itself** | If your remembering rate falls below the range, Continue adds fewer new items until it recovers. If it's very high for weeks, it adds more. The page tells you when this happens and why. |
| **L4** | **Still remembered after…** | Progress shows: of the items you learned 1 week, 1 month and 3 months ago, how many you still got right the last time they came back. This is the proof that study now still counts later. |
| **L5** | **Learned over time** | A small chart of learned items per week, by Part, so you can see the pile grow. Plus a plain calendar of days studied, with no streak counter. |
| **L6** | **Weak spots fix themselves** | The current Progress list of weakest topics stays. Its items are already given extra weight in Continue (E3), so you don't have to act on it. |

### D. The guide page

| # | Feature | Notes |
|---|---|---|
| **G1** | **How to study** | `/<course>/study/how`, linked from the Study page and the course home. The loop, the four rules, and the research in section 1 (each technique with its badge, a plain explanation and its source). Phone-first and short, with the detail behind "Why does this work?" toggles. |

**Tests:** round building (due first, catch-up cap, new items paused in catch-up), resuming a saved round, learned-on-3-days, skip-if-known, the self-adjusting new-item count, retention numbers worked out independently, and old saved progress still loading.

**Not built, on purpose:** warm-up questions, written explanations, extra pauses, highlighting, a "reread" button, streak pressure, and "learning style" quizzes.

### Phases
1. **Frictionless core:** F1–F5, L1, G1. After this, studying means one button.
2. **Efficient:** E1–E6.
3. **Proof:** L2–L6.

Each phase ships to all five courses. Each gets a CHANGELOG entry and an update to `docs/STUDY.md`, and is checked on phone and desktop widths.

### Ties to notes item 4 (mind map)
The research says a map helps learning only when you **recall** it. So the mind map should have two modes:
- **Explore:** click a concept to see its flashcard.
- **Recall:** branches are hidden. Say what's under a concept, then reveal it and grade yourself, which feeds the same scheduler, so it also counts in Continue and Progress.

---

## 4. Open questions (to decide before building)

1. **Round length:** about 5 minutes (10 items) by default? *Recommendation: yes, with "Another round" one tap away.*
2. **Continue in the header:** add a small "▶ Continue" to the course menu on every page, so it's always one tap away? *Recommendation: yes.*
3. **Replacing Known with learned:** existing progress converts (box 3+ counts as learned). *Recommendation: yes.*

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
