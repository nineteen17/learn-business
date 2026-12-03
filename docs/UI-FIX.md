# UI fix: fewer emojis, and pages that don't jump

**Status: done (2026-12-03).** Part 2, page sizing, is built. Part 1, emojis: the audit (`docs/EMOJI-AUDIT.md`) was approved and carried out, and `tests/emoji.test.ts` keeps it that way. Separate from the study plan (`docs/STUDY-GUIDE.md`).

The two problems, in the user's words:
- "get rid of all the unnecessary emojis that are littering the app";
- "fix all the page sizing to standardise it, because I change pages and the sizing is jumping everywhere".

---

## 1. Emojis

### What's there now (counted 2026-12-03)
- About **1,000 emoji characters** in the source, **176 different ones**:
  - `data/`: 683
  - `components/`: 247
  - `app/`: 58
  - `lib/`: 9
- **614 `icon:` fields** in the data: on every Part, topic, tool, drill, glossary topic, memory-aid group and menu section.
- Most common:
  - ✓ 52 and ✗ 38
  - ⚖️ 43
  - the badge dots 🟡 38, 🔴 36 and 🟢 28
  - ☕ 28, 🧾 24, 🎯 22, 🤝 20, 🏛️ 20 and so on.

### The rule
**If an emoji serves a real purpose, it stays. If it's decoration, it goes.** A real purpose means one of these:
1. **It carries information the words beside it don't:** a rating (🟢🟡🔴), right or wrong (✓ ✗), a warning.
2. **It's a marker used consistently, so you can spot something at a glance:** for example, if 🏪 always means the small-business half of Finance and 🏢 always means the markets half, wherever they appear. It only counts if it's used the same way everywhere and isn't on everything. (An icon on every card marks nothing.)
3. **It's the brand:** the ☕ logo.

The same icon repeated on every card, heading or button, or an icon that just repeats its label ("🏦 Borrowing"), is decoration.

| Keep | Why |
|---|---|
| ✓ and ✗ | They mark right and wrong at a glance |
| 🟢 🟡 🔴 on the evidence, consensus and certainty badges | They encode a rating, and the badge already has words beside it. Kept as emoji (decided 2026-12-03). |
| ☕ the site logo in the header | It's the logo, not decoration (decided 2026-12-03) |

| Remove | Examples |
|---|---|
| Icons on Part, topic, tool and drill cards | "🏦 Borrowing", "🧾 Do the GST return yourself" |
| Icons in headings, labels and buttons | "☕ At Kōwhai:", "💡 Example:", "⚠ Common mistake", "🧠 Remember it" |
| Icons in menus, tabs and chips | Menu sections ("🧱 Foundations"), glossary topic tabs, the course chips |
| Flashcards | Already decided in the study plan (K2) |
| Celebration and filler | 🎉 on "Session done" and the like |

The Part numbers (1 · Borrowing) and clear titles do the job the icons were doing.

### How
1. **Audit list:** a script lists every emoji with its file and line. Each one is sorted into *keep* (with which purpose, 1–3) or *remove*. The user sees the list and has the final say before anything is deleted. Anything unclear is marked *ask*.
2. **Remove where they're shown:** stop rendering `icon` on cards, menus, tabs and headings. Then delete the `icon` fields from the data, so they can't creep back in.
3. **Remove from text:** strip the emojis from lesson text, labels and drill names in `data/`.
4. **Guard:** a test fails if an emoji appears in `components/`, `app/` or `data/` outside a short allow-list (✓ ✗ and the badge dots, if kept).

---

## 2. Page sizing

### Why pages jump now (measured 2026-12-03)
1. **Every page picks its own width.** The outer container of `page.tsx` files:

   | Width | Pages | Examples |
   |---|---|---|
   | `max-w-7xl` (1280px) | 17 | the header, most lessons and tools |
   | `max-w-6xl` (1152px) | 12 | course homes, Part pages, Foundations, NZ, Explore, the year-end exercise |
   | `max-w-5xl` (1024px) | 7 | all five glossaries, memory aids, the site home |
   | `max-w-4xl` (896px) | 3 | the GST return, IR4 and pay run exercises |

   - Going from a course home (6xl) to a lesson (7xl) to the glossary (5xl), the left edge of the page moves each time.
   - The header is always 7xl, so on the narrower pages the content doesn't line up under the header either.
2. **Different top padding:** most pages use `py-8`, some `py-10`, one `py-14`. So the heading also moves up and down.
3. **The scrollbar:** on desktop (Windows especially), long pages have a scrollbar and short ones don't. The whole page shifts about 15px sideways when you move between them. Nothing reserves its space now (no `scrollbar-gutter`).

### The standard
**Like the header:** the header is identical on every page because it's one shared component (`CourseNav`). Pages get the same treatment: one shared frame that every page sits in, so no page can be wider or narrower than another.

- **One page frame for every page:** the same width as the header (`max-w-7xl`), the same side padding (`px-4`) and the same top padding. The left edge of the heading is in exactly the same place on every page.
- **Inside the frame, only two widths exist, and they're the same on every page:**
  - **full width** for tables, tools and card grids;
  - **text width** for paragraphs: one fixed width everywhere (the current `max-w-3xl`, about 70 characters a line), always starting at the same left edge.

  No page invents a third width. Moving from page to page, the heading, the text and the grids all start and end in the same places.
- **Why paragraphs don't run the full width:** a 1280px line holds about 150 characters. Typography convention keeps lines to roughly 45–75 characters. The research on line length is mixed: long lines can be read a little faster, but people prefer shorter ones and find them easier. So this is a readability choice, not a proven learning effect. What matters for the jumping is that the text width is the same everywhere.
- **The scrollbar space is always reserved:** `scrollbar-gutter: stable` on the page, so long and short pages line up.
- **Phones:** the same rules. The frame is the full width minus `px-4` on every page.

### How (built 2026-12-03)
Built as a shared class, not a wrapper component: `PAGE` (and `FRAME`, for the Accounting home's full-width bands) in `lib/ui.ts`, used by all 39 pages and the cycle's `StepShell`. `tests/layout.test.ts` checks every page uses it and none sets its own width. A measure of the page heading on 20 pages of every kind found the left edge identical on all of them (52px at 1366px wide, 16px at 390px), with nothing wider than the screen. Lessons, the cycle steps and Explore tools have their breadcrumb or step bar above the heading, so the heading sits lower there than on other pages, but at the same left edge.

1. **A shared `<Page>` wrapper** (`components/Page.tsx`) owns the width, the padding and the space under the heading. Every `page.tsx` uses it instead of its own `mx-auto max-w-… px-4 py-…`.
2. **Move all pages over**, one course at a time. Pages that are deliberately narrow (the exercises, the glossary) keep their *content* narrow inside the standard frame, not a narrower frame.
3. **Add `scrollbar-gutter: stable`** in `app/globals.css`.
4. **Guard:** a test fails if a `page.tsx` sets its own outer `max-w-*`.
5. **Check:** a script opens one page of every kind (site home, course home, Part, lesson, tool, glossary, study, each exercise) at desktop and phone widths. It confirms the page heading's left edge and top position are identical on all of them, and that nothing is wider than the screen.

---

## 3. Order
1. **Page sizing first.** It's mechanical and easy to check: the wrapper, the scrollbar fix, every page moved over, the guard test and the position check.
2. **Then emojis:** the audit list (shown to the user), then removal, then the guard test.

Each step gets a CHANGELOG entry and is checked on phone and desktop widths.

## 4. Decisions (2026-12-03)
1. **Badge dots** 🟢🟡🔴: **keep, as emoji.**
2. **The ☕ logo** in the header: **keep.**
3. **Course icons** (📒 Accounting, 🔬 Economics…): **remove** everywhere (course picker, menus, home page, course chips).

So the allow-list for the emoji test starts as ✓, ✗, 🟢, 🟡, 🔴 and the ☕ logo, plus any markers the audit keeps for purpose 1 or 2.
