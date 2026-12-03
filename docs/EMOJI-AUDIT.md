# Emoji audit (2026-12-03)

**Status: approved and done (2026-12-03).** Every recommendation was taken. While building, a few more symbols turned out to be controls or the subject of the text, so they stay too: ▶ ⏸ ⏩ (play, pause, skip on A year on the job), ⬇ ⬆ (download, upload your study data), ↩ (marks a reverse flashcard), ☐ (checklist boxes), ® (the trade-marks lesson), and ⚠ on the ratios' "watch" status. `tests/emoji.test.ts` fails on anything else.

From `docs/UI-FIX.md`. **The rule:** an emoji stays if it serves a real purpose. That means one of three things:
1. it carries information the words beside it don't;
2. it's a marker used consistently, so you can spot something at a glance;
3. it's the brand (the ☕ logo).

Otherwise it's decoration, and it goes.

Counted in `app/`, `components/`, `data/` and `lib/`: about **990 emoji and symbol characters**.

| Group | Count | Proposal | Why |
|---|---|---|---|
| **`icon` fields**: an icon on every Part, topic, tool, drill, glossary topic, menu section and the courses ("📒 Journal", "🏦 Loan schedule", "⚖️ Trial balance"…) | 693 (162 different) | **Remove** | Each one repeats its label, and they're on everything, so they mark nothing. The Part numbers and titles do the job. This also removes the course icons, as decided. |
| **Badge dots** 🟢 🟡 🔴 | 88 | **Keep** | They carry a rating (decided) |
| **✓ ✗** | 88 | **Keep** | They mark right and wrong |
| **UI symbols** ☰ (menu), ✕ (close), ▾ (open), → (go) | a few | **Keep** | They're controls, not decoration |
| **™** in the trade-marks lesson | 1 | **Keep** | It's the subject of the sentence (™ vs ®) |
| **The ☕ logo** in the header | 2 | **Keep** | The brand (decided) |
| **Label decorations**: "☕ At Kōwhai:", "💡 Example:", "🧠 Remember it", "🗺️ How it all fits together", "📖"/"🎯"/"🔍" badges on the Accounting home's section cards, "Meet Kōwhai Café ☕", "✅ Now in the consensus" | about 90 | **Remove** | Decoration on labels and headings |
| **⚠️ before "Common mistake(s)" and "Watch out"** (lesson headings, tool tips, glossary pop-up, callouts) | about 15 | **Ask** | It's a consistent marker for a warning (purpose 2). But flashcards are dropping it (decided earlier), and the label already says "mistake" in rose-coloured text. **Recommendation: remove**, so it's consistent everywhere, and the colour still marks it. |
| **★ Featured** (Explore journal: featured transactions) | 5 | **Ask** | It's a marker meaning "featured" in the journal's list and filter (purpose 2). **Recommendation: keep.** It's the only thing that marks those rows. |
| **⚑** (cycle step 11: an item that doesn't match) | 1 | **Ask** | A marker meaning "doesn't match", beside ✓ for "matches". **Recommendation: replace it with ✗**, which already means wrong everywhere else. |
| **🏪 and 🏢 in Finance, ⚖️ and 🏢 in Law**: the two halves and groups (menus, Part cards, the course home) | about 10 | **Ask** | The one place an icon might be a real marker: 🏪 always means the small-business half and 🏢 the markets half (purpose 2). **Recommendation: remove**, and keep the words "Small business" / "Markets". The words are short, and a marker is only useful if it isn't on everything else too. |

**After approval:**
- stop rendering `icon`, then delete the `icon` fields, so they can't creep back;
- remove the label decorations;
- a test fails if any emoji appears outside the keep list (✓ ✗ 🟢 🟡 🔴 ☕ ™ ★ ☰ ✕ and the arrows).
