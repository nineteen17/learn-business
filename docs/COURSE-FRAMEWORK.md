# Plan: the course framework (step 1 of COURSES.md)

Status: **built** 2026-12-01. A restructure with **no new content**: it makes room for more courses ([COURSES.md](COURSES.md)). Accounting should look the same to the learner, apart from the new home page.

## What changes

| Before | After |
|---|---|
| `/` is the accounting home page | `/` is **"What do you want to learn?"**, the course chooser |
| Accounting pages at `/cycle`, `/nz/gst`, `/study`… | Accounting pages at `/accounting/cycle`, `/accounting/nz/gst`, `/accounting/study`… |
| One site-wide header, footer and rates notice | The accounting header, nav, rates notice and footer belong to the accounting course's layout (`app/accounting/layout.tsx`). The root layout is just the page shell |
| Old addresses | **Each old address still works:** a small generated page sends you on to its new address, keeping any `?view=` and `#section` |

## How

1. **Move the routes:** `app/{foundations,cycle,nz,on-the-job,explore,study,glossary,us-vs-nz}` and the old home page move under `app/accounting/`.
2. **Rewrite the links:** every internal link to an accounting page gets the `/accounting` prefix, with one scripted pass over `app`, `components`, `data`, `lib` and `tests`.
   - This covers `href`s, data `href` and `learn` fields, `PageProps<"…">` route types and the `@/app/explore/tools` import.
   - Links to `/` that mean "the accounting home" become `/accounting`.
3. **The courses list:** `lib/courses.ts` lists the courses. Each has an id, icon, title, the question it answers, a blurb, its home address, and whether it's built. The home page draws its tiles from it, and only **built** courses get a tile; planned ones are listed as "on the way", with no link. The home page also remembers the last course opened and offers "Continue".
4. **Redirect pages:** `scripts/build-redirects.mjs` runs after `next build`, before the service worker step. For every built page under `out/accounting/`, it writes a page at the old address. That page:
   - sends you on with `location.replace`, keeping the query and hash;
   - has a `<meta refresh>` fallback, for browsers without JavaScript;
   - has a canonical link to the new address;
   - uses relative paths, so it works both at the site root and under GitHub Pages' `/<repo-name>/`.

   GitHub Pages can't redirect on the server, which is why this is done with pages. The service worker then caches the redirect pages like any other.
5. **A link check after every build:** `scripts/check-links.mjs` reads every built HTML page and fails the build if any internal link points to a page that doesn't exist. It's the safety net for the link rewrite, and it stays useful for every future course.
6. **Saved progress is kept:** every saved-data key (`study-v1`, `study-settings-v1`, `gst-return-v1`, `pay-run-v1`, `ir4-v1`, `year-end-checklist-v1` and the rest) is unchanged, so nobody's progress resets.
7. **Site name:** the manifest and root title become "Kōwhai – Learn Business"; the accounting course keeps "Kōwhai Café · Learn Accounting" in its header.

## Not in this step (it comes with Economics)

- **A course-aware glossary pop-up and `[[links]]`.** For now the pop-up lives inside the accounting layout, so it's already scoped to accounting. Economics will pass its own glossary in, and add cross-course links (an economics page linking to an accounting term).
- **A course-aware study system.** The study code already takes its deck as data. Economics will add its own saved-data key and deck.

## Checks

- All tests pass. The route sets in the tests use the new addresses.
- `scripts/check-links.mjs`: no broken internal links in the built site.
- Every old page address has a redirect page (a test of the redirect generator, plus a spot check of the built output).
- tsc, lint, the build and `npm run law` all pass.
- The 390px check on `/`, `/accounting/` and a few deep pages, including that an old address lands on its new page with its `?view=`.
