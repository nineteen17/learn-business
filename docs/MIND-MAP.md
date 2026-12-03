# Mind map per course: plan and verdict

**Status: pilot built in Accounting (2026-12-03): `/accounting/map`, linked from the Accounting menu.** The user approved one course as a test, to decide afterwards whether it's worth rolling out (see section 6). From notes item 4:

> "Thoughts on adding a mind map per course. Where it maps out all the concepts and the ideas / subconcepts and are nested. then you can click on these ideas and it shows the flashcard info"

Badges as in `docs/STUDY-GUIDE.md`: 🟢 strong evidence, 🟡 works with conditions, 🔴 weak or a trap, ⚪ a design choice with no learning evidence either way.

---

## 1. Verdict

**Worth building, but only in a smaller and different form from the note.**

- **As described (a map you look at and click for the flashcard): not useful for learning.** 🔴 Looking at a map is a form of rereading. The research gives it a modest effect against weak comparisons, and the app already has something stronger: testing yourself. The map would be a nice way to *find* things, but it would teach next to nothing.
- **With a Recall mode (branches hidden; you recall what's under a concept, then check): useful, but not better than what's there.** 🟡 It's retrieval practice in a different shape. It doesn't beat flashcards, but it tests something flashcards don't: **what belongs together**. For example, "What are the parts of the accounting cycle?" or "What's in Part 4 of Law?" Cards only test one term at a time.
- **Building your own map from scratch: not worth it here.** It has the biggest effect in the meta-analysis, but it lost to plain retrieval practice in the head-to-head trials, takes much longer, and a drag-and-drop map editor is a big build for a phone.

So: **build one map page per course, generated from the existing lessons and cards, with two modes: Explore (find and look up) and Recall (test yourself on the structure).** It's a side tool, not part of Continue.

## 2. What the research says

### 🟡 Concept maps help, but mostly against weak comparisons
- **Schroeder, Nesbit, Anguiano and Adesope (2018), *Educational Psychology Review*:** a meta-analysis (a study combining many studies) of 142 effect sizes and 11,814 learners.
  - Overall, learning with concept maps had a **moderate** effect (*g* = 0.58). *g* is the gap between groups measured in standard deviations: 0.2 is small, 0.5 medium, 0.8 large.
  - **Building** maps (*g* = 0.72) helped more than **studying** ready-made ones (*g* = 0.43).
  - Most comparison groups read text, listened to lectures or took part in discussions. **They weren't testing themselves.**
- **Nesbit and Adesope (2006), *Review of Educational Research*:** the earlier meta-analysis of 55 studies (5,818 learners). Effects ranged "from small to large depending on how concept maps were used and on the type of comparison treatment", with large differences between studies.
  - Citing papers say it found learners with little prior knowledge gained most. **I couldn't confirm this** from the paper itself.

### 🔴 Against testing yourself, building maps loses
- **Karpicke and Blunt (2011), *Science*:** practising retrieval beat building concept maps a week later. This held even on a final test that asked students to *draw* a concept map. Students predicted the opposite. (Already in `docs/STUDY-GUIDE.md`.)
- **O'Day and Karpicke (2021), *Journal of Educational Psychology*:** adding concept mapping to retrieval practice gave **no extra benefit** over retrieval practice alone.
- **A caveat:** Mayrhofer, Kuhbandner and Frischholz (2023, *Frontiers in Psychology*) argue that part of retrieval's advantage in these studies comes from the design: the retrieval group got extra memorisation time. That narrows the gap, but no study has shown mapping beating retrieval.

### 🟡 A map used as a test works like any other test
- **Blunt and Karpicke (2014), *Journal of Educational Psychology*:** building a map **from memory** (retrieval-based concept mapping) worked about as well as writing paragraphs from memory. The benefit comes from the retrieval, not the map shape.
- **What this means for us:** the Recall mode is real retrieval practice. Its value is the extra kind of question, "what goes together", not the drawing.

### 🔴 "Mind maps" in particular (Buzan-style: colourful, radial, drawn by hand): thin evidence
- **Farrand, Hussain and Hennessy (2002), *Medical Education*:** 50 medical students. After a week, the mind-map group recalled 10% more, but the confidence interval (−1% to 22%) includes zero, so this isn't a reliable result. Motivation was lower in the mind-map group.
- **D'Antoni and colleagues (2010), *BMC Medical Education*:** 131 medical students. Mind-map note-taking didn't improve recall, or critical thinking, compared with ordinary notes.
- **What this means for us:** nothing supports the radial, colourful look as such. The map's layout should be chosen for readability, especially on a phone.

## 3. What to build

### One page per course: `/<course>/map`
- **It's generated, not written.** Course → Part → lesson → the terms that lesson teaches.
  - Every term already links to its lesson: 765 terms across 294 lessons (Accounting 210 / 47, Economics 189 / 69, Finance 131 / 57, Law 128 / 68, Management 107 / 53).
  - So there's no new content to write or keep in sync. A test checks every term appears exactly once.
- **Layout: a nested, collapsible tree**, with lines joining each branch, not a radial diagram. ⚪
  - A radial map of 100–200 nodes per course can't be read on a phone, and the research gives the radial shape no advantage (above).
  - A tree reads top-down on a phone and side by side on a desktop.
  - Parts start folded, so you see the course's shape in one screen.

### Mode 1: Explore (look things up)
- Tap a Part to open its lessons, and a lesson to see its terms.
- Tap a term: its flashcard opens in a panel (the meaning, example, common mistake, and "Learn it in full" link), using the existing `CardBack`.
- Each term shows a small dot for its state: not seen / learning / known (from your saved progress). This tells you where you stand, without adding a new number.
- The page says plainly that this is a way to find things and see the big picture, not a way to study. Studying is Continue.

### Mode 2: Recall (test yourself on the structure) 🟡
1. Pick a lesson, or a whole Part. Its branches are hidden; only the name shows, with how many items are under it ("6 terms").
2. **Try to name them**, in your head or on paper. (No typing: typing 6–20 terms on a phone is slow, and saying them to yourself is still retrieval.)
3. Tap **Show**. The terms appear one by one, and you tap each one: **Had it** or **Missed it**.
4. **The end:** "You named 4 of 6." Then a button: **Study the 2 you missed**, which opens those flashcards straight away.

Decisions:
- **It doesn't feed the card scheduler.** ⚪ Naming a term under its lesson isn't the same as recalling what it means, so counting it as a card review would make the card's schedule and the remembering rate wrong.
  - Instead, the terms you missed go straight to their flashcards. Their result counts there in the normal way.
- **It isn't in Continue.** The plan's rule is one button that picks the most useful thing. Structure recall doesn't beat card recall (O'Day and Karpicke 2021), so it shouldn't take Continue's time. It's offered:
  - on the map page;
  - at the end of a Part check (E5), as "See how Part N fits together".
- **No saved scores and no completion chart.** A motivation chart was already cut from the study plan, for having no learning evidence.

### Links
- The course menu: "Map", next to Study and Glossary.
- How to study: a short "Mind map" entry with its badge (🟡 Recall, 🔴 just looking) and the sources above.

### Not built
- **A map editor for building your own map.** It's the strongest form in the meta-analysis, but it lost to retrieval in the trials, and it's a large build that's poor on a phone.
- **Links across lessons** (for example "GST → affects → cash flow"). Real concept maps label the relationships between ideas. That would need hundreds of hand-written links, checked and kept in sync with the lessons, for a benefit that hasn't been shown over plain recall. A possible later addition if Recall proves useful.

## 4. Build steps (after approval)
1. `lib/study/map.ts`: build the tree from each course's Parts, lessons and glossary (by `href`). Tests: every term appears once, every lesson with terms appears, and the order follows the course.
2. `components/study/CourseMap.tsx`: the tree, Explore panel and Recall mode, with keyboard and screen-reader support (the tree uses `aria-expanded`).
3. `app/<course>/map/page.tsx` ×5, the menu link, and the How to study entry.
4. Checks: tsc, lint, tests, build (check-links), and a look at phone and desktop widths.
5. CHANGELOG, `docs/STUDY.md` log, and this doc's status.

About a day's work in total. No new content to write.

## 6. The pilot (2026-12-03)
**Built:** Accounting only, at `/accounting/map`, with a "Mind map" link in the Accounting menu.
- `lib/study/map.ts` builds the tree from the course menu and the glossary, so it works for every course. `lib/study/mapPages.ts` adds Accounting's two pages outside the menu (US GAAP vs NZ, and the IR4 exercise).
- `components/map/CourseMap.tsx` has the Explore and Recall modes. `components/map/AccountingMap.tsx` passes it the Accounting deck.
- In Accounting: 6 Parts and 210 terms, every term placed exactly once (`tests/map.test.ts`).
- Recall's "Study the N you missed" opens `/<course>/study?cards=f:…`. The Study page now accepts `?cards=` to start a card session of just those cards.
- **Not in the pilot:** the How to study entry, and the "see how Part N fits together" offer after a Part check. Both come with a rollout.

**Deciding whether to roll it out.** Use it for a week or two, then judge:
1. **Did you use Recall at all, unprompted?** If you only ever Explored, it's a navigation page. Keep it in Accounting or drop it, but don't copy it to the other courses.
2. **Did Recall show you gaps your flashcards hadn't?** For example, terms you know on a card but couldn't place under their lesson. That's the one thing it adds.
3. **Did it take time away from Continue?** The research says Continue's recall is at least as good, so the map should be extra time, not a replacement.

If the answer to 1 and 2 is yes, the rollout is small: the other four courses need only a page and a wrapper each (their menus already have the right shape).

### Change after the first look (2026-12-04)
The user's feedback: "this is more like a simple list", and they wanted to click a concept and get "a little dialog with a simple description".
- **The layout is now a branch diagram, one Part at a time.** Chips pick the Part. On wide screens, the Part is a root node joined by curved lines to its lessons, and the chosen lesson to its terms. On a phone, it's two columns: lessons → terms.
  - This replaces the plan's "nested tree" decision. No study favours either layout, so it's chosen for what the user will actually use.
  - A whole course on one canvas (210 terms) would still be unreadable, so it stays one Part at a time.
- **Tapping a term opens a small dialog** with its one-line meaning (the card's ≤20-word answer) and its state. "Example and more" shows the full card; "Open the lesson" goes to the lesson.
- **Each lesson has a one-line description** below the diagram. These are the lessons' own blurbs, collected in `lib/study/mapPages.ts`; the Part descriptions come from each Part page's intro.
- **Recall:** the terms (or the Part's lessons) show as dashed "?" boxes, so you can see how many there are, until you tap Show.

### Second change (2026-12-04)
The user's two points: only the first Parts teach, while the others show how it works; and "what is the point of learning only concept names if you don't know what it means?"
- **Only the four teaching Parts.** The "Explore the books" tools and the reference pages are no longer Parts of their own. But 46 terms are only explained on those pages, such as the ratios, deferred tax, tax losses and the US-vs-NZ terms. So each of those pages now sits as a lesson inside the Part most of its terms belong to (`foldLessons`, using each term's `part`). For example, Tax losses goes under Part 3 and Ratios under Part 2.
- **Recall tests meanings, not names.** Step 1: name the lesson's terms (the "?" boxes). Step 2: for each term, say what it means, show the meaning, and mark Forgot or Got it. That's exactly a term → meaning card review, so it's saved with `gradeCard`: it moves the card's schedule, counts toward the remembering rate, and a forgotten card comes back in Continue.
  - This reverses section 3's "it doesn't feed the card scheduler". That rule was right for naming alone, which isn't the same as recalling a meaning; marking the meaning is.
  - "Recall a Part's lesson names" was removed: names without meanings, for the same reason.

## 5. Sources
- Schroeder, Nesbit, Anguiano and Adesope (2018), *Studying and constructing concept maps: a meta-analysis*, Educational Psychology Review 30, 431–455: [Springer](https://link.springer.com/article/10.1007/s10648-017-9403-9)
- Nesbit and Adesope (2006), *Learning with concept and knowledge maps: a meta-analysis*, Review of Educational Research 76, 413–448: [abstract (SFU)](https://www.sfu.ca/~jcnesbit/articles/nesbitadesope2006.htm)
- Karpicke and Blunt (2011), *Retrieval practice produces more learning than elaborative studying with concept mapping*, Science: [PubMed](https://pubmed.ncbi.nlm.nih.gov/21252317/)
- Blunt and Karpicke (2014), *Learning with retrieval-based concept mapping*, Journal of Educational Psychology 106, 849–858: [PDF](https://andymatuschak.org/prompts/Blunt2014.pdf)
- O'Day and Karpicke (2021), *Comparing and combining retrieval practice and concept mapping*, Journal of Educational Psychology 113, 986–997: [PDF (Purdue)](https://learninglab.psych.purdue.edu/downloads/2021/2021_ODay_Karpicke_JEDP.pdf)
- Mayrhofer, Kuhbandner and Frischholz (2023), Frontiers in Psychology: [PDF](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1258359/pdf)
- Farrand, Hussain and Hennessy (2002), *The efficacy of the "mind map" study technique*, Medical Education 36, 426–431: [PubMed](https://pubmed.ncbi.nlm.nih.gov/12028392/)
- D'Antoni, Zipp, Olson and Cahill (2010), *Does the mind map learning strategy facilitate information retrieval and critical thinking in medical students?*, BMC Medical Education: [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2949690/)
