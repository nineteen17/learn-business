# How to study: research and a blueprint for every course

**Status: built (go-ahead and build 2026-12-03).** **Built (2026-12-03):** all four phases, 0 (deck quality), 1 (the frictionless core), 2 (efficient) and 3 (proof). From notes item 3: "a clear way of studying that maximises efficiency… that I can access and most importantly understand".

**Your ideas, checked against the evidence** (2026-12-03). They were inputs to test, not rules. The evidence decides.

| Idea | Verdict | Why |
|---|---|---|
| **Make it easy to start, stop and start again** | 🟢 Right, about *getting started* | Spacing only works if you keep coming back, and students left to themselves mostly reread instead of testing themselves (Karpicke, Butler and Roediger, 2009). One tap, no setup and no lost work all help. |
| **Make everything frictionless** | 🔴 Wrong, about *the learning itself* | Making learning feel easy often makes it worse ("desirable difficulties"). Rereading feels smooth and does little. Effortful recall feels harder and works (Dunlosky et al., 2013; Pyc and Rawson, 2009). So: no friction getting in, but the effort inside a question stays. |
| **Make it efficient** | 🟢 Right, if measured properly | Supported by personalised review (Lindsey et al., 2014) and the limits of overlearning (Rohrer et al., 2005). But "efficient" has to mean *remembered per minute, weeks later*. How efficient it *feels* is a poor guide, because rereading feels efficient. |
| **Feedback loops that show it's working** | 🟡 Half right | Feedback on each answer is well supported (Wisniewski et al., 2020). Progress screens meant to *reassure* aren't a proven learning technique, and our own sense of how well we know something is unreliable. The honest check is a number: how much is still remembered weeks later. |
| **Warm-up questions are a waste of time** | 🟡 Evidence says they help a little; **not built, by choice** | Prequestions have a medium effect (*g* ≈ 0.54), and learners tend to underestimate them (Pan and Rivers, 2023). The effect is moderate, and you'd rather go straight to what you chose, so they're left out (decided 2026-12-03). The research stays in section 1 in case that changes. |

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
  - Rowland's meta-analysis (2014, Psychological Bulletin) found a medium effect, *g* ≈ 0.50, as reported in a later peer-reviewed review (the abstract doesn't state the number).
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
  - A week later, the spaced way was remembered far better. Reports of the exact percentages differ between summaries, so no figure is quoted here.
  - Once items had been relearned in spaced sessions, setting a higher bar in the first session (3 right instead of 1) stopped making a difference.
  - In a real course, successive relearning lifted exam grades by about a letter grade.
  - The researchers' caveat: these studies rarely compare against spaced *rereading*, so part of the gain may simply come from seeing the material more often, spread out.
- **What it means for us:** the scheduler follows this rule behind the scenes: once an item has been right on three different days, it comes back only rarely. There's no new label for it, and "Known" stays as it is (decided 2026-12-03).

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
- **What it means for us:** built into the questions, not added as a pause. Some drill questions ask "Why is this right?", with the reasons as the options, so explaining becomes part of the practice. The guide also suggests saying why to yourself as a habit.

### 🟡 Pretesting: try questions before the lesson
- **What it is:** answering a few questions on a topic *before* studying it, even though you'll get most of them wrong.
- **Evidence:**
  - Pan and Carpenter's review (2023) found the benefit across many kinds of material, despite all the wrong answers.
  - A meta-analysis of prequestions (St. Hilaire et al.) found *g* ≈ 0.54.
  - Learners consistently *underestimate* how well it works (Pan and Rivers, 2023), so the guide has to explain it.
- **What it means for us:** **not built, by choice** (2026-12-03). It's a moderate effect, and you'd rather start straight on what you chose.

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
- **What it means for us:** not built. That's the evidence's call, not a matter of taste. Just telling learners to teach doesn't reliably help (Fiorella), and the effort it takes is high for the gain. The guide mentions it as an option.

### 🟢 Personalised review: put the time where forgetting is likeliest
- **What it is:** software that tracks each item for each learner and brings back the ones that person is most likely to have forgotten.
- **Evidence:** Lindsey, Shroyer, Pashler and Mozer (2014, *Psychological Science*) ran it in a real Grade 8 Spanish course, about 30 minutes a week. On an exam a month after the course ended, it beat cramming by 16.5% and beat the same spacing for everyone by 10.0%. Both figures are relative gains, not percentage points.
- **What it means for us:** reviews are ordered by risk for *you*, not by a fixed list. That's the basis for "most at risk first" and the self-adjusting amount of new items.

### 🟢 Overlearning in one sitting is poor value
- **What it is:** carrying on practising something you already got right, in the same session.
- **Evidence:** Rohrer, Taylor, Pashler, Wixted and Cepeda (2005) found the extra gain was there after a week but nearly gone after four. They called overlearning an inefficient way to keep material long term. A maths follow-up (Rohrer and Taylor, 2006) found no benefit at 1 or 4 weeks.
- **What it means for us:** once an item is right, move on and bring it back on another day. Don't drill it again now. This is the basis for "skip what you already know".

### 🟡 Hard but successful recall helps most
- **What it is:** a recall that takes effort, but succeeds, strengthens memory more than an easy one.
- **Evidence:** Pyc and Rawson (2009) found final test scores rose as practice recall got harder (while still succeeding). Later researchers note the direction of the effect is still debated.
- **What it means for us:** reviews shouldn't be so frequent that everything feels easy. This supports aiming for a remembering rate a little below 100%, not at 100%.

### 🟡 Feedback works best when it carries information
- **What it is:** being told something useful about your performance.
- **Evidence:** a meta-analysis of 435 studies (Wisniewski, Zierer and Hattie, 2020) found a medium effect (*d* ≈ 0.48). It varied a lot, and feedback with more information did better. Praise alone does least (Hattie and Timperley, 2007).
- **What it means for us:** end-of-round and Progress messages state facts ("11 of 12 remembered"), not praise. Most of this research is about feedback on answers. There's much less on progress summaries, so those are labelled design choices below.

### 🟢 Turning notes into questions (the "question method", Cornell cue column)
- **What it is:** as you take notes, write each point as a question ("What is accounting?"). Then study by covering the answers and answering the questions.
- **Evidence:** the method has two halves, and they're backed differently.
  - **Answering the questions** is retrieval practice (🟢), the strongest technique in this guide.
  - **Writing the questions:** in a university experiment (Ebersbach, Feierabend and Nazari, 2020, *Applied Cognitive Psychology*, 82 students), writing questions about lecture slides did as well as answering practice questions a week later (both about 56%, against 42% for restudying). It wasn't *better* than answering ready-made questions. A review of teaching students to write questions (Rosenshine, Meister and Chapman, 1996) found median effects of 0.36 on standardised tests and 0.86 on researchers' own tests.
  - **The Cornell page layout** itself has inconclusive evidence. Its benefit seems to come from the self-testing step, not the layout.
- **What it means for us:** every lesson here already comes with its questions written (flashcards and drills), so you get the proven half without spending time writing them. Writing your own is worth it for material that has no questions yet, such as a textbook, a lecture or work notes. An "add your own card" feature was considered and **not built** (2026-12-03): here the questions already exist, and writing them yourself does no better than answering ready-made ones.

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
| **After every round** | One line tells you what that round did, for example "12 reviewed, 11 remembered." | Feedback 🟢 |
| **Whenever you want proof** | Progress shows how much you still remember from 1 week, 1 month and 3 months ago. | Metacognition 🟢 |

The rules, in one line each:
1. **Tap Continue; stop whenever you like.** Nothing is lost.
2. **Test, don't reread.**
3. **Once a day beats three times in a row.** Right on three different days does more than right three times today.
4. **Hard is good:** effortful recall is what makes it stick.

---

## 3. What to build

Everything below is built in the shared study code (`components/study/Study.tsx`, `makeDeck` and `lib/study/*`), so all five courses get it at once. It must work well on phones: one column, large tap targets, one-handed.

**Every feature names its evidence** (the techniques are in section 1):
- 🟢 **A proven technique**: strong, repeated evidence, including real classrooms.
- 🟡 **Supported, with conditions**: good evidence, but it applies only in some situations, or some of it is still debated.
- ⚪ **A design choice**: makes no learning claim of its own. It's there only so the proven techniques actually get used. Students left to themselves mostly reread and rarely test themselves (Karpicke, Butler and Roediger, 2009), and the techniques only help people who use them (Dunlosky et al., 2013). Exact numbers such as "5 minutes" or "80%" are sensible defaults, not research results, and are marked as such.

Anything that couldn't be given a 🟢 or 🟡 reason, or a ⚪ reason that serves one, was cut.

### A. Frictionless: start, stop, start again

| # | Feature | Notes | Evidence |
|---|---|---|---|
| **F1** | **One Continue button** | On the Study page and each course home (it was in the menu too, until 2026-12-04). One tap starts a round chosen for you: what's due and most at risk first, then new items from where you are in the course. It shows how long the round will take ("about 5 min"). No settings screen first; the current settings become defaults you rarely touch. | ⚪ Makes retrieval and spacing the default, instead of rereading |
| **F2** | **Short rounds, stop any time** | A round is about 5 minutes (roughly 10 items). Every answer is saved the moment you give it. Leaving halfway loses nothing and costs nothing. A round ends with "Another round" or "Done for now", both one tap. | 🟢 Spacing: short sessions spread over days beat one long block. (⚪ 5 minutes is a default.) |
| **F3** | **Resume exactly where you were** | The round in progress (which questions, which one you're on) is saved. Close the tab, come back tomorrow on your phone's browser, and Continue picks up from that question. | ⚪ No learning claim; it just stops lost work |
| **F4** | **Coming back after a break** | After days away, the due pile can be huge. Continue never shows the whole pile. It takes the items most at risk first, spreads the rest over the next few days, and pauses new items until you've caught up. The message is friendly ("Welcome back: 3 short rounds catches you up"), with no streaks and no guilt. | 🟡 Recall drops only gradually when a review is late (Cepeda 2008), so spreading a backlog costs little; riskiest first (Lindsey 2014). (⚪ how many days to spread it over) |
| **F5** | **Lessons feed the queue** | Finishing a lesson's "Make it stick" isn't required. Opening a lesson marks its items "ready", so they turn up in the next Continue. Learning and review become one stream, not two jobs. | 🟢 Retrieval soon after studying, then spaced |

### B. Efficient: no wasted minutes

| # | Feature | Notes | Evidence |
|---|---|---|---|
| **E1** | **Skip what you already know** | A new item answered right first time, without the hint, skips the early steps (it goes straight to a few days later instead of tomorrow). The time goes to the things you don't know. | 🟢 Overlearning fades within weeks (Rohrer 2005); a higher first-session bar stopped mattering after spaced relearning (Rawson) |
| **E2** | **Three days right, then rarely** | Behind the scenes, count the separate days each item was answered right. At 3, it comes back rarely (30 days, then 60). No new label: "Known" stays as it is. | 🟢 Successive relearning; 3 spaced sessions is the design those studies used |
| **E3** | **Most at risk first** | Inside a round, overdue and often-missed items come first, so stopping early still did the most useful part. | 🟢 Personalised review (Lindsey 2014) |
| **E4** | **Mixed only where it helps** | Once you've started two or more Parts, Continue mixes the *sort it* and *work it out* drills across them. It never mixes brand-new terms. | 🟡 Interleaving: helps for confusable problem types, not for new words (Brunmair & Richter 2019; Rohrer 2020) |
| **E5** | **Part check** | 10 mixed questions from a Part, no hints. 80% means "ready to move on" (the same bar as *mastered*). Offered by Continue when a Part's lessons are done. | 🟢 Retrieval, 🟡 interleaving. (⚪ the 80% bar) |
| **E6** | **Hints fade by themselves** | Hints are visible while a drill is new, then sit behind a button once it's mastered. Accounting's harder mode, made automatic. | 🟢 Worked examples, faded as skill grows (expertise reversal, Kalyuga) |
| **E7** | **Why? questions** | Some drill questions ask for the reason ("Why is this a credit?"), with the reasons as options. No extra pause or typing. | 🟡 Self-explanation (Bisra et al. 2018, *g* ≈ 0.55) |

### C. Feedback that proves it's working

| # | Feature | Notes | Evidence |
|---|---|---|---|
| **L1** | **End-of-round line** | One sentence: how many reviewed, how many remembered, and then the buttons. | 🟡 Informative feedback (Wisniewski 2020): facts, not praise |
| **L2** | **Your remembering rate** | Of the reviews that were due, the share you got right: the honest measure of whether the method is working. Shown as one number with a plain explanation. A healthy range is about 80–95%. (90% is the usual default target in spaced-repetition apps; that's a convention, not a research result, and the page says so.) | 🟡 Shows real recall, not the feeling of familiarity (illusions of competence, Karpicke 2009); a target below 100% (Pyc & Rawson 2009). (⚪ 90% is a convention) |
| **L3** | **It adjusts itself** | If your remembering rate falls below the range, Continue adds fewer new items until it recovers. If it's very high for weeks, it adds more. The page tells you when this happens and why. | 🟢 Personalised, adaptive review (Lindsey 2014). (⚪ the exact rule) |
| **L4** | **Still remembered after…** | Progress shows: of the items you first got right 1 week, 1 month and 3 months ago, how many you still got right the last time they came back. This is the proof that study now still counts later. | 🟡 Calibration: knowing what you really remember (EEF/ERO metacognition) |
| **L6** | **Weak spots fix themselves** | The current Progress list of weakest topics stays. Its items are already given extra weight in Continue (E3), so you don't have to act on it. | 🟢 Personalised review (Lindsey 2014) |
| **L7** | **A quiet tally per card** | Each card keeps a silent count of how many times you got it right and wrong. It's never shown while you study. You can open it from Progress whenever you like: every card with its right / wrong count, sortable by most wrong. (The saved data already counts reviews and lapses; this adds the right / wrong split.) | ⚪ Your request. 🟡 Looking at it supports metacognition (knowing what you really know), but it's optional, not part of the loop. |

### Flashcards: decided changes (2026-12-03)

A phone-width check of the current cards found the front clean (one question, one term). The back shows the answer, an example, the common mistake, sometimes a memory aid, a "Full explanation" toggle and four grade buttons.

| # | Change | Notes | Evidence |
|---|---|---|---|
| **K1** | **Two grades: Forgot / Got it** | Replaces Again / Hard / Good / Easy. Keys 1 and 2. "Half remembered" counts as Forgot. Got it moves the card up one box. Saved data with the old grades still loads. The old Easy jump isn't needed, because E1 (skip what you already know) does that automatically. | ⚪ No evidence that four grades help memory, and each one is an extra decision per card. The remembering rate (L2) only needs right or wrong. |
| **K2** | **No emojis on cards** (done 2026-12-03, with the UI fix) | Removed from the topic and Memory aid chips, the example label ("At Kōwhai:" / "Example:"), the common-mistake label, the memory-aid label on cards and the end-of-session screen. ✓ and ✗ stay, because they mark right and wrong. | ⚪ The user's preference |
| **K3** | **The full back stays** | Answer, example and common mistake on every card, every time. | ⚪ The user's call. Fading it on known cards would save some reading per review (expertise reversal), at no cost to learning, but it's a small gain. |
| **K4** | **Card at the top of the screen on phones** | When a session starts, scroll so the card sits just under the header, so the whole card and the grade buttons fit on one phone screen (the page intro currently pushes it halfway down). | ⚪ Mobile layout. Agreed 2026-12-03. |

### Deck coverage: do the smaller courses have enough cards? (checked 2026-12-03)

| Course | Lessons | Cards (terms) | Per lesson |
|---|---|---|---|
| Accounting | 37 | 210 | 5.7 |
| Economics | 72 | 189 | 2.6 |
| Management | 57 | 106 | 1.9 |
| Finance | 69 | 131 | 1.9 |
| Law | 74 | 110 | 1.5 |

- **Fewer cards isn't wrong in itself.** The target is "every concept worth remembering has a card", not a number. Every card also costs review time for as long as you study.
- **Part of the gap is by design.** Later courses link to an earlier course's card instead of repeating it (company, shareholder, depreciation…). And accounting is unusually heavy on vocabulary: account names, tax terms, forms.
- **But a spot check found real gaps**, mostly in Law. These concepts are taught in the lessons but have no card in any course: receivership / receiver, mediation, arbitration, implied terms, assignment (of a lease), perfected and unperfected security interests, make-good, outgoings. Management is missing at least "direct materials". In the spot check, Finance and Economics were well covered.

| # | Change | Notes | Evidence |
|---|---|---|---|
| **C1** | **Coverage audit, one course at a time (both ways)** | Go through every lesson and list the concepts it teaches. Each one either has a card (in its own course or one it links to), or is left out on purpose (a one-off detail). Existing cards that aren't worth practising are removed, or moved to "reference" (left out of study by default). Add the missing cards, with the usual short meaning, example and common mistake. Law first, then Management, Finance and Economics. A test then checks that every glossary link in a lesson finds a card. | 🟢 Retrieval only works on what gets tested: a concept with no card is never practised. |

### Card writing standard: capture the idea, nothing more (decided 2026-12-03)

**A conscious rule for every card, in every course:** a card's job is to make you recall one idea. Words that don't help with that make it slower to read and harder to remember. So cards are written as tight as they can be while still being clear to a beginner.

The rules:
1. **One idea per card.** If the answer has an "and" joining two ideas, it's two cards, or one goes to the full explanation.
2. **The answer: one plain sentence**, aiming for about 12 words, 20 at most. Say what it *is*, not everything about it. No hedges ("generally", "in most cases") unless the hedge is the point.
3. **The example: one concrete sentence**, 25 words at most, using real Kōwhai numbers where they help.
4. **The common mistake: one sentence**, 20 words at most, and only if it's a mistake people really make.
5. **Everything else goes behind "Full explanation"**: rules, exceptions, thresholds, history, links. It's there when you want it and never in the way.
6. **Cut interesting but unneeded detail.** "Seductive details" make learning worse, not better.
7. **Clear beats short.** Never cut a word a beginner needs, and never use jargon the card doesn't explain.

| # | Change | Notes | Evidence |
|---|---|---|---|
| **W1** | **The standard, enforced by a test** | A test fails any card that breaks the word limits (answer 20, example 25, mistake 20). A short allow-list, each entry with a reason, covers the rare card that truly can't be shorter. New cards in every course have to pass. | 🟢 Coherence principle: people learn better when extra material is left out (Mayer). Meta-analyses of "seductive details" find that interesting-but-irrelevant extras lower learning (Sundar and Adesope, 2020: 58 studies; a 2026 meta-analysis: small but reliable harm, mainly through extra mental load). 🟡 "One idea per card" is the minimum information principle from spaced-repetition practice (Wozniak, 1999): widely followed, but practitioner advice rather than a controlled study. |
| **W2** | **Rewrite pass over every existing card** | Measured on 2026-12-03, in words. Median answers: Accounting 13, Economics 14, Management 15, Finance 16, Law 17. Over the limits: 53 answers (Finance 21, Law 14, Accounting 7, Economics 6, Management 5), 25 examples (20 of them Accounting's) and 3 mistakes. Rewrite those, and tighten the rest where a word can go. Done together with C1 (the coverage audit), course by course. | As W1 |

**Card count vs card length.** They're different problems. Accounting's cards aren't longer than the others' (its answers are the shortest, though its examples run long). It just has more of them. More cards are only a cost if they're not worth knowing. So C1 works both ways: it adds missing concepts, and it removes or moves to "reference" (left out of study by default) any card that isn't worth practising.

### D. The guide page

| # | Feature | Notes | Evidence |
|---|---|---|---|
| **G1** | **How to study** | `/<course>/study/how`, linked from the Study page and the course home. The loop, the four rules, and the research in section 1 (each technique with its badge, a plain explanation and its source). Phone-first and short, with the detail behind "Why does this work?" toggles. | 🟢 Teaching learners how to learn (EEF/ERO metacognition, +7–8 months); most students were never taught (Kornell & Bjork 2007) |

**Tests:** round building (due first, catch-up cap, new items paused in catch-up), resuming a saved round, the three-days rule, the per-card tally, skip-if-known, the self-adjusting new-item count, retention numbers worked out independently, and old saved progress still loading.

**Not built:** warm-up questions (by choice: a moderate effect); and, for weak or no evidence, "teach it" writing prompts, highlighting, a "reread" button, streak pressure, and "learning style" quizzes.

### Phases
0. **Deck quality (can run alongside the others):** W1 (the test), then C1 and W2 together, course by course: Law, Management, Finance, Economics, Accounting.
1. **Frictionless core:** F1–F5, L1, G1, and the flashcard changes K1, K2 and K4. After this, studying means one button.
2. **Efficient:** E1–E7.
3. **Proof:** L2–L4, L6 and L7. (A chart of learned items and a calendar of study days were cut. They're motivation features with no learning evidence behind them.)

Each phase ships to all five courses. Each gets a CHANGELOG entry and an update to `docs/STUDY.md`, and is checked on phone and desktop widths.

### Ties to notes item 4 (mind map)
The research says a map helps learning only when you **recall** it. So the mind map should have two modes:
- **Explore:** click a concept to see its flashcard.
- **Recall:** branches are hidden. Say what's under a concept, then reveal it and grade yourself, which feeds the same scheduler, so it also counts in Continue and Progress.

---

## 4. Decisions (2026-12-03)

1. **Round length:** about 5 minutes (10 items), with "Another round" one tap away. **Yes.**
2. **▶ Continue in every course's menu**, so it's always one tap away. **Yes**, then reversed on 2026-12-04: it crowded the header, and the Study menu item opens on the Continue box, one tap further.
3. **Known vs learned:** no new label, and "Known" stays. The three-days rule works silently in the scheduler (E2). Instead there's a quiet right / wrong tally per card, viewable from Progress when you want it (L7).
4. **Card at the top of the screen on phones** (K4). **Yes.**
5. **Two grades** (Forgot / Got it), **no emojis on cards**, **the full card back stays**, **no warm-up questions**, **no "add your own card"**.
6. **The card writing standard** (W1, W2) and the **two-way coverage audit** (C1).

### Future updates (not in this plan)
- **Memory aids for the other courses**: research the evidence on acronym-style aids first. Dunlosky et al. rated the keyword mnemonic low utility.
- **"Do it yourself" exercises for the other courses** (for example, funding Kōwhai's second site, building a roster and budget, spotting the issues in a café dispute): research the evidence on whole-task practice first.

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
- Pan and Carpenter (2023), prequestioning and pretesting review, Educational Psychology Review: [Springer](https://link.springer.com/10.1007/s10648-023-09814-5); St. Hilaire, Chan and Ahn, prequestion meta-analysis (*g* = 0.54): [Springer](https://link.springer.com/10.1007/s10648-023-09814-5); Pan and Rivers (2023), learners underestimate pretesting: [TCU repository](https://repository.tcu.edu/handle/116099117/61277)
- Education Endowment Foundation: [Metacognition and self-regulation](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/metacognition-and-self-regulation); ERO (NZ): [Metacognition and self-regulation](https://evidence.ero.govt.nz/international-evidence-toolkit/metacognition-and-self-regulation), [Feedback](https://evidence.ero.govt.nz/international-evidence-toolkit/feedback)
- Karpicke, Butler and Roediger (2009), *Do students practise retrieval when they study on their own?*, Memory: [PubMed](https://pubmed.ncbi.nlm.nih.gov/19358016/)
- Karpicke and Blunt (2011), *Retrieval practice produces more learning than elaborative studying with concept mapping*, Science: [PubMed](https://pubmed.ncbi.nlm.nih.gov/21252317/)
- Fiorella and Mayer (2016), *Eight ways to promote generative learning*, Educational Psychology Review 28: [Springer](https://link.springer.com/doi/10.1007/s10648-015-9348-9)
- Ebersbach, Feierabend and Nazari (2020), *Comparing the effects of generating questions, testing, and restudying on students' long-term recall in university learning*, Applied Cognitive Psychology 34(3): [Kassel repository](https://kobra.bibliothek.uni-kassel.de/handle/123456789/11565), [BPS summary](https://bps.org.uk/research-digest/these-two-revision-strategies-can-prepare-you-exam-much-better-just-restudying-your)
- Rosenshine, Meister and Chapman (1996), *Teaching students to generate questions*, Review of Educational Research 66(2): [summary](https://formapex.com/barak-rosenshine/1209-teaching-students-to-generate-questions-a-review-of-the-intervention-studies)
- Mayer, *Coherence principle*, in Multimedia Learning (Cambridge): [chapter](https://www.cambridge.org/core/books/multimedia-learning/coherence-principle/4E80B70CB76E2166B76E5653EBDE7D3E); [Mayer, research-based principles (summary)](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf)
- Sundar and Adesope (2020), seductive details meta-analysis (58 studies): [WSU summary](https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning); 2026 meta-analysis (50 experiments): [EurekAlert](https://www.eurekalert.org/news-releases/1127304)
- Wozniak (1999), *Effective learning: Twenty rules of formulating knowledge*: [SuperMemo](https://www.supermemo.com/en/archives1990-2015/articles/20rules)
- FSRS vs SM-2 benchmark: [open benchmark](https://expertium.github.io/Benchmark.html), [Anki FAQ](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm)

- Lindsey, Shroyer, Pashler and Mozer (2014), *Improving students' long-term knowledge retention through personalized review*, Psychological Science 25: [PDF](https://home.cs.colorado.edu/~mozer/Research/Selected%20Publications/reprints/LindseyShroyerPashlerMozer2014Published.pdf)
- Rohrer, Taylor, Pashler, Wixted and Cepeda (2005), *The effect of overlearning on long-term retention*, Applied Cognitive Psychology 19: [USF](https://digitalcommons.usf.edu/psy_facpub/1772/), [full text](https://files.eric.ed.gov/fulltext/ED505637.pdf)
- Pyc and Rawson (2009), *Testing the retrieval effort hypothesis*, Journal of Memory and Language 60: [Vaughn, Hausman and Kornell 2016 discussion](https://hausman.sites.ucsc.edu/files/2023/02/Vaughn.Hausman.Kornell.2016.pdf)
- Rowland (2014), *The effect of testing versus restudy on retention*, Psychological Bulletin 140(6): [PubMed](https://pubmed.ncbi.nlm.nih.gov/25150680/); g ≈ 0.50 as reported in [this review](https://pmc.ncbi.nlm.nih.gov/articles/PMC10409703)
- Wisniewski, Zierer and Hattie (2020), *The power of feedback revisited*, Frontiers in Psychology: [full text](https://www.frontiersin.org/articles/10.3389/fpsyg.2019.03087/full); Hattie and Timperley (2007): [PDF](https://www.uky.edu/~gmswan3/575/Hattie_Timperly_2007.pdf)

Before any number goes on a page, it's checked against the paper itself or an official summary. Where only a secondary source could be found, the page names that source, or the number is left out (as with the successive relearning percentages).
