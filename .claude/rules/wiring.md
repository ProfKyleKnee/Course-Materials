# Cross-File Wiring — Rules & Conventions

Load this file whenever a change touches how the site's files are paired, linked, or kept in sync
with each other — adding a route, renaming a course, touching shared DOM IDs/classes, or hooking a
new item into `js/data.js`. Not needed for applet-internal work (visual/layout/build concerns for a
single applet's own JSX — see [applets.md](applets.md)) or general page design.

## Cross-file CSS gotchas
- `css/home.css:8` sets a **global** `svg { stroke: var(--accent); fill: none; … }`. This is why the
  seal is loaded as `<img>` rather than inlined on the home page — a comment in `styles.css:24`
  records this. Any inline SVG added to `index.html` inherits that rule.
- `styles.css` defines its own `.course-card` / `.pos-front` / `.pos-mid` / `.pos-back` rules —
  the *same class names* `home.css` uses for the animated 3-card shuffle stack, but only the static
  fanned-stack positioning/fill/opacity states, none of the `@keyframes`/`.cycling` shuffle
  behavior. This is intentional: `browse.html`'s Course Materials page reuses the home page's
  3-card stack markup as a static title badge (`.title-stack-badge`, `js/app.js`'s
  `courseMaterials` branch) since there's no hoverable spotlight card there to trigger a shuffle
  against. The two rule sets never load on the same page (`home.css` is index.html-only), so there's
  no runtime conflict, but a change to one stack's visual design (card size, rotation, colors)
  won't automatically apply to the other — they have to be updated in parallel by hand.
- The `course-card-cycle` animation duration (`0.9s`, `home.css:152`) and its `48%` keyframe are
  mirrored as numeric constants in `js/home.js` (`CYCLE_MS = 900`, `RECEDE_MS = 432`). Changing one
  without the other desynchronizes the card-shuffle animation; a comment near the top of the
  Browse-by-Course IIFE in `home.js` says so.
- The About card's seal photo (`.spotlight-media img`, `home.css:92`) sets `will-change: transform`
  specifically to stop its `seal-pulse` hover animation from occasionally re-rendering the SVG's
  `<text>` monogram with a different font fallback mid-animation than the resting image uses —
  `will-change` forces one stable rasterized layer instead of per-frame re-rendering.
- `.mobile-menu` (`styles.css:213`) is `position: absolute` with no `top` set in CSS — each page's
  `toggleMobileMenu()` sets `menu.style.top` inline, computed from the banner's actual rendered
  height, right before opening it. See "Mobile menu overlay" below.

## Load order (strict)
```html
<script src="js/data.js"></script>   <!-- must be first -->
<script src="js/tiles.js"></script>  <!-- applet card tiles; browse.html and index.html -->
<script src="js/app.js"></script>    <!-- or js/home.js -->
```
`js/tiles.js` holds `tileSVG()` and every applet's tile animation, moved out of `js/app.js` so the
homepage's applet stack (`js/home.js`) draws the same tiles as the Applets page. A tile changed there
changes on both pages; the controls pictured beside each tile in the stack (`DECK_UI` in `js/home.js`)
are written by hand and do not.
Neither `js/app.js` nor `js/home.js` guards for missing data — both reference `items` at top level
and would throw if `data.js` were absent or loaded second. Both script files open with a comment
stating this. `about.html` is the exception: it doesn't load `js/data.js` at all, just
`js/about.js` on its own.

## `index.html` → `browse.html` links
`index.html` links into the SPA using hash routes:
- `browse.html` → default view (Course Materials)
- `browse.html#/applets` → `{ level: 'typeBrowse', type: 'Applet' }`
- `browse.html#/lecture-videos` → `{ level: 'typeBrowse', type: 'LectureVideo' }`

Only those two hashes are recognized. `stateFromHash()` (`js/app.js:649`) parses them; anything
else falls back to Course Materials. Adding a new home-page link into a deeper view requires
adding a case in `stateFromHash()` — the hash strings there must match the `href`s in `index.html`'s
nav pills/hero and the slugs in `statePath()` (`js/app.js:56`). `about.html` is a plain page, not a
hash route — it's linked with a normal `href="about.html"`, same as `index.html`.

## DOM contract between `browse.html` and `js/app.js`
`js/app.js` reads these IDs/selectors and will break if renamed in the HTML:
`#page`, `#sidebar-card`, `.page-shell`, `#mobile-menu`, `#search-input`, `#search-results`,
`#search-clear`, `#search-input-mobile`, `#search-results-mobile`, `#footer-updated`,
`#nav-coursematerials`, `#nav-applets`, `#nav-videos`.

`js/home.js` reads: `#mobile-menu`, `.c-topline`, `.c-banner`, `.ct-num[data-stat="…"]` (the count cards),
`#applet-deck` (the hero applet stack), `.course-stack-svg`, `.course-card` (expects exactly 3), and
`.spotlight` as the hover target.

## Mobile menu overlay
`#mobile-menu` (`styles.css:213`) is `position: absolute` with no default `top`, so it floats over
the page instead of pushing content down when opened. Each page's `toggleMobileMenu()` sets
`menu.style.top` inline — computed as `.c-topline`'s + `.c-banner`'s `offsetHeight`, measured right
before opening — because the banner's rendered height isn't a fixed number (brand text wraps
differently at different widths). A document-level `click` listener in each script closes the menu
on a tap outside it (checking `menu.contains(e.target)` and `e.target.closest('.hamburger')`). This
pattern — read the banner height, set `top`, toggle, listen for outside clicks — is duplicated
identically across `js/home.js`, `js/app.js`, and `js/about.js` and must stay in sync if the
banner's structure or the menu's positioning changes.

## Sidebar alignment
On every page that shows `#sidebar-card`, `realignSidebar()` (`js/app.js`) calls `alignSidebarTo()` to
push the sidebar's resting position down with an inline `marginTop`, so its top edge lines up with the
**first real content block** in the main column rather than the small toggles/controls above it
(changed on the `Layout-Updates` branch, after the old `.jump-row` anchor made it sit visibly too high):
`.mat-list` on `typeBrowse`, `.unit-section-list` on `tier3`, `.acc-list` (topic view) or
`.tile-grid` (type view) on the course landing page, and `.sp-head` on a section page. It measures via
`getBoundingClientRect()` deltas rather than `offsetTop`, since neither `#page` nor `.page-shell` is a
positioned ancestor. It runs after each render branch sets `page.innerHTML` and again on `window
resize`; at the `.page-shell` 900px breakpoint the sidebar drops below the main column and the margin
is cleared.

## Top-level type pages (`typeBrowse`)
Rebuilt on the `page-redesign` branch (replacing the one-row tile previews and their "See all (N) →"
links; the `.carousel-*`/`.preview-row` CSS is gone). `coursePreviewsHTML()` (`js/app.js`) drives the
top-level Worksheets / Lecture Guides / Lecture Videos / Applets pages, and only **live** courses get a
block; courses in `coursesInDevelopment` share one dashed "Coming later" line at the bottom
(`comingLaterHTML()`, symbols drawn at 62% of their badge size so "sin(θ)" fits the 30px box). The
header chips count live courses only (and, for Applets, finished applets only — see below).
- **Worksheets, Guides, Videos**: one `.mat-acc` accordion per course (course symbol in a `.cc-glyph`
  badge, name, counts: Standard/Advanced split for worksheets, ready playlists + runtime + "N being
  recorded" for videos). One course open at a time. Inside, each unit is a closed `.mat-unit` row with
  a unit-colored edge and its own count; one unit open at a time, listing the same `typeRowHTML()` rows
  the course's `tier3` page uses. Both levels animate with the course page's `.acc-body`/`.acc-inner`
  grid trick. Showing every unit at once was tried in a mockup and rejected as overwhelming.
- **Standard / Advanced** (worksheets): `data-track` on `.mat-list` hides the other track's rows and
  counts by CSS (no re-render, so open units stay open). A unit with nothing on a track drops out
  (`data-empty`, e.g. Calc I's Extras is Advanced only); a course with no Advanced worksheets
  (Calc III) shows a "Standard worksheets only" note under Advanced.
- **Applets** (`appletsPageHTML()`): a gallery block per course with every tile showing, plus a
  sliding switch with All and one short-named button per block (`.seg-n`; `segHTML()` writes the
  button count as `--n` and the picked index as `--i`, so it fits any number of courses, and on
  phones long labels wrap inside their button). Elementary and Business Statistics share one
  "Statistics" block and "Stats" button here only (`appletGroupOf`), with an applet listed under both
  shown once; course pages and the other type pages keep the two apart. On a phone (≤640px) the page
  first shows a "Choose a course" picker with "See all N" at the top (`.ap-unpicked`); there's no
  picker on desktop. Course counts read "3 applets · 1 coming" when some are Under Construction.
- **State**: which course and unit are open (`state.matCourse`/`matUnit`), the track (`matTrack`) and
  the applet course (`apCourse`) are written back with `history.replaceState`, so returning from a
  section page or an applet restores the page as it was left.
- **Finished applets**: `isFinishedApplet()` (`js/app.js`) — not `underConstruction` and a real
  `launchUrl`. The Applets header and the course directory cards count only these, and a
  cross-listed applet (the Riemann Sum Explorer) counts once in a total — the same rule as the
  homepage's `FINISHED_APPLETS` in `js/home.js`.

## Courses that share files
Added on the `statistics-materials` branch. Elementary Statistics (MTH 165) and Business Statistics
(MTH 225) are two separate courses in `courseOrder` (each gets its own Blackboard-linkable course page,
and only its own sections), but they teach the same material from one folder,
`Course Materials/Statistics/`. Every file both use is listed **twice** in `items[]`, once per course
(ids `…-es-…` and `…-bs-…`), pointing at the **same** path, the same pattern as cross-listing an applet
(below). The same goes for videos: both courses' `LectureVideo` rows point at the same playlist.
Business Statistics alone lists the files in each chapter's `Business Stats Only/` folder.
- **Why not one course with a toggle:** the Standard/Advanced switch only swaps worksheets on an
  otherwise identical page. Business Statistics has extra sections (2.3.3, 3.5, 4.3, 5.1, 5.3, 9.4,
  10.3), so its course outline is different, not just its worksheets.
- **Why one shared file instead of an MTH 165 copy and an MTH 225 copy:** two copies would drift the
  first time one got fixed. Shared documents are headed "MTH 165/225" instead.
- **Counting:** a site-wide total must count a shared file or playlist once. `itemFileKey()` (`js/app.js`)
  returns the item's `launchUrl`/`playlistUrl`/`worksheetFile`/`guideFile`/`notesFile` (falling back to
  its `id` for `'#'` placeholders), and the top-level type page headers count distinct keys. `js/home.js`'s
  hero counts use a copy of the same rule. A course's own card and pages still count all its items.
- **Keeping it in sync:** both courses share `statsUnits`/`statsChapters` (units and chapter titles),
  and their `groupTitles` entries are identical copies. A
  new shared file needs a row under each course. A new MTH 225-only file goes in `Business Stats Only/`
  and gets a Business Statistics row only.

## Course landing page, section pages, and type pages
Rebuilt on the `Layout-Updates` branch (replacing the `Navigation-Redesign` branch's unit pages and
the old per-item detail page), so a single Blackboard link to a course page reaches any file in a
couple of clicks.
- **Course landing page** (`tier2`, `entry: 'course'`). Opens on "Browse by topic" every time (no
  longer remembered in `localStorage` — it's the page a Blackboard link lands on); "Browse by type"
  (the four type tiles) is `state.view === 'type'` at `.../types`. The two are a sliding toggle
  (`segHTML()`). The header's description is one sentence (`courseInfo[c].blurb`; the old Topics and
  "Who it's for" lines are gone). Topic view is `unitAccordionHTML()`: one accordion per unit (plus an
  "Extras · Resources" one), each listing its section pages; split sections sit under a nested group
  row. One unit and one group open at a time (`toggleAccUnit()`/`toggleSecGroup()`), recorded as
  `state.openUnit`/`state.openGroup` with `history.replaceState`, so returning from a section page
  finds the same accordion open.
- **Section model** (`sectionModel(course)`, cached per course). Every section key that appears in a
  course's non-resource `items[].sections` gets a page, except a parent of split parts (5.5 over
  5.5.1/5.5.2), which is only a heading unless it has its own Lecture Guide (Calc II's 5.4 Summary is
  the only one). An item appears on every page it covers: its own sections, plus every part of a
  heading section it lists ("Covers all of 5.5"). `coverNote()` writes the "Also covers 5.2.3" /
  "Covers all of 5.2 and 5.3" line. Page titles come from the page's own Lecture Guide `sectionLabel`
  when there is one, else the label most single-section items agree on. Group titles come from
  `groupTitles` in `js/app.js` (hand-written, keyed by parent section number). Section numbers are
  never renamed, since the YouTube videos use them. `X.0` (Skills Check) and `X.999` (review packet)
  are real pages with no number shown. Course-wide `resource: true` items share one `resources` page.
- **Section page** (`state.level === 'section'`, `sectionPageHTML()`): header card (unit color, number,
  title, prev/next, the page's one PDF/Word toggle), then Learn (guides, videos, applets) and Practice
  (worksheets, plus a Skills Check's practice set) as two lavender boards (`#F3F4FC`, 1.5px `#8F99D8`
  outline, blue text label — picked on the `page-redesign` branch in `mockups/panel-styles.html`;
  a grey slate board and a solid blue label band were both rejected as too heavy), each holding its
  items as separate white cards with a hairline outline, side by side at a fixed half each at ≥1100px
  and stacked below that. Cards only ever stack, so an applet or a third worksheet makes a board
  taller without moving any other card (an earlier card-grid version, with columns sized by card
  count, reflowed as items were added). Each card's icon, label and buttons line up along its top;
  from 641px up the buttons stack in a 128px column on the right, and on phones they sit in a
  full-width row under the label. `holdSectionHeight()` renders every section page of the course off
  screen at the current width and gives the current page's boards the tallest page's height
  (`min-height` on `.sp-body`, cached per course and width, redone on resize), so the footer and the
  phone's prev/next bar stay put while clicking through sections. Cards carry no title repeating the section's name: a large `typeIconSVG`
  icon, a label (`cardLabelOf()`: "Guide & Notes", "Videos", or for worksheets `practiceKind()`'s
  Standard / Summary / Review / Advanced — Summary is a Standard worksheet spanning more than a section that
  also has its own; Review is an item marked `review: true` in `js/data.js`, whose `reviewNote`
  replaces the usual "Covers all of" line (only Calc I's Integration Review, filed under `5.5` so it
  shows on 5.5.1 and 5.5.2 — there is no section 5.9); Advanced is every `subtype: 'Blended'` one, with a small Blended/Honors tag), any
  notes, then buttons. Only applets and Resources-page items keep their titles. Students see
  "Advanced" everywhere for Blended worksheets (type-page switch, bulk-download buttons, ZIP names,
  item titles); `subtype: 'Blended'` stays the data value. Each card has at most two buttons (`itemButtonsHTML()`).
  The PDF/Word choice (`fileFormat`; every visit starts on PDF, and a switch to Word lasts only that
  visit, kept in `sessionStorage` as `cm-file-format`) swaps every
  `[data-pdf]` button in place (`setFileFormat()`); Word buttons point at the `.docx` twin and are
  disabled for paths in `noWordFiles`. Video cards show `videoCount`/`videoSeconds` (see §3 of
  CLAUDE.md). Prev/next walk every page of the course in order, labeled "Section 2.3.2" (or the page
  title for unnumbered pages — `pageNavLabel()`): header pills on desktop, a sticky
  bottom `.pn-bar` at ≤640px. `state.highlight` rings one card (old item links, search results,
  resource rows).
- **Routes** (`stateFromHash()` / `statePath()`): `#/course-materials/<course>/section-<key>` (e.g.
  `section-5.2.2`, `section-2.0`, `section-resources`). Old links still work: `/item/<id>` opens the
  item's first section page with its card highlighted; `/unit-<n>`, `/resources` and `/topics` open
  the course page (with that unit open); `section-<parent>` for a heading opens the course page with
  that group open. `<n>` in `/unit-<n>` is the unit number students see (`unitLabel()`), mapped back by
  `unitFromLabel()`.
- **Search** offers section pages first: a number matches every page whose number is or starts with it
  (`sectionSearchMatches()` in `js/app.js`; `sectionResults()` in `js/search.js` does the same off raw
  `items[]` for `index.html`/`about.html`, linking to `section-<key>`). Item results open the item's
  section page.
- **Unit and chapter titles** come from `courseUnits` and `chapterTitles` in `js/app.js` (see "Units and
  chapters" below). Chapter titles mirror the folder names under `Course Materials/<Course>/Notes/` —
  rename a folder and that map and the `data.js` paths together.
- **Type pages** (`tier3`): `tier3BodyHTML()` renders one `<details class="unit-section">` per unit
  (closed by default; Resources last) holding light `.lrow` rows — section range, topic (links to the
  section page), and the same file buttons styled as text links. Above them: a Standard / Blended/Honors
  toggle (Calc I/II worksheets only — `worksheetSubtypeSplitCourses` in `js/downloads.js`; defaults to
  Standard), the PDF/Word toggle (not on videos), and Expand all/Collapse all. On phones the toggles
  stack full width. Open state lives in `unitSectionOpen` so the filter's re-render doesn't reset it.
  Applets are a flat `.applet-grid`. A visit to `.../unit-N` (`isolatedUnit`) opens and scrolls to that unit.

## Units and chapters
Built on the `unit-colors` branch (from `mockups/units-chapters.html`; `mockups/unit-colors.html`
holds the color options that were turned down). It replaced `unitLabelOverrides` (Calc I's relabel)
and `unitMergeOverrides` (Calc II's Ch 4+5 merge) with one table.
- **`courseUnits`** (`js/app.js`): per course, a list of `[unit title, [chapters]]`. A unit is a theme
  holding one or more textbook chapters (Statistics' Describing Data is Chapters 1–2; every Calc unit
  but Calc II's Unit 4 is one chapter). Both stats courses share `statsUnits`. A course missing from
  the table (Linear Algebra, Discrete) falls back to one unit per chapter.
- **`unitOf(item)` / `unitOfSection(course, s)`** turn the chapter of `sections[0]` (or of one section)
  into the unit number as a string, and that number is what every grouping, route (`/unit-<n>`) and
  "Unit N" label uses, so `unitLabel()` is now just the key. A chapter a listed course doesn't map
  gets a `'ch'`-prefixed key so it can't fall into a real unit by number; check new sections land in a
  real unit when adding a chapter.
- **`chapterTitles`** mirrors the chapter folder names under `Course Materials/<Course>/Notes/`
  (rename a folder and this map together). `unitTitle()` reads `courseUnits`.
- **Chapter headings**: a unit with more than one chapter (`isMultiChapterUnit()`) shows
  `chapterHeadHTML()` above each chapter's rows on the course page (`unitAccordionHTML()`), the
  course's type pages (`tier3BodyHTML()`) and the top-level type pages' unit rows
  (`rowsWithChapterHeads()`). On worksheet pages with the Standard / Advanced switch, each heading's
  `data-has` lists the tracks with rows under it so CSS hides an empty one. The section-page header
  then reads "Unit 1: Describing Data · Chapter 2: Descriptive Statistics"; single-chapter units keep
  "Unit 2 · Derivatives". The course page's unit meta reads "Chapters 1–2 · 8 sections" (hidden on
  phones, like before).
- **Colors**: `unitAccentPalette` is five colors (blue, teal, violet, sand, rose) and Unit N always
  gets the Nth, so no course repeats one. The "Unit N" and "Chapter N" labels take the unit's color.
  Adding a sixth unit to any course would repeat blue, so add a sixth color first.

Changing a course's units regroups every item in those chapters (all types, applets included), so
confirm with the user before moving a chapter to another unit.

## In-development course lock
`js/app.js` defines `isInDevelopment(course)`, `devTapeHTML(course)`, and `devPillHTML(course)`,
all driven by `coursesInDevelopment` in `js/data.js`. Since the `page-redesign` branch the
`courseMaterials` page no longer shows in-development courses as locked cards — only live courses
get a card, with the shared "Coming later" line (`comingLaterHTML()`) under them — so the locked-card
code below is now only reachable if a course is linked to directly. The render sites that call all
three: the `courseMaterials` course-directory-card, the `tier2` course-landing header, and `titleBlockHTML()`
(used by the `tier3` course+type header — not the top-level `typeBrowse` header, which has no
specific course and so no badge to flag). Each site wraps its course-symbol badge (`.cd-symbol-badge`
or `.title-icon-badge`) with an added `.badge-dev-wrap` class and injects `devTapeHTML()`'s
`<span class="caution-tape">` inside it — a diagonal repeating-gradient stripe sized in `%` so it
scales to whichever badge it's placed in (`css/styles.css`) — and appends `devPillHTML()`'s
`<span class="in-dev-pill">In Development</span>` next to the title text. The course-directory-card
additionally gets no `onclick` attribute at all when `isInDevelopment()` is true (instead of a
guarded/no-op handler), plus a `.course-directory-card-locked` class that zeroes out the hover
lift/box-shadow/border-left-color and the badge's hover scale — so there's nothing to click and
nothing that visually suggests there is. `.in-progress-pill` (used on `LectureVideo` items with
`inProgress: true`) is a separate, unrelated pill sharing the same amber palette by convention, not
by shared class or shared list.

## Inline handlers
All interaction uses inline `onclick="…"` attributes in HTML strings, calling functions declared at
file scope in `js/app.js`. Those functions must stay global (no module wrapper, no IIFE around
`app.js`) or every handler breaks silently.

## Asset references
All three HTML files reference the same six favicon/touch-icon files and `assets/logo-seal-white.svg`
(banner + footer); `index.html` additionally uses `assets/logo-seal-accent.svg` for the About card's
photo, and `about.html` uses it again for its own photo. All references are document-relative.

## Data duplicated across files (must be kept in sync)
1. **Type keys.** The `data-stat` attributes in `index.html`'s hero stats (`Applet`, `Worksheet`,
   `LectureGuideNotes`, `LectureVideo`) must match `typeOrder` strings in `js/data.js`.
   `js/home.js`'s `renderHeroStats()` matches them by string.
2. **Bio paragraph.** Written out in full three times now: `index.html`'s About card uses a short
   one-sentence teaser instead, but the full paragraph appears in `about.html`'s `.detail-desc` and
   as `const bioText` in `js/app.js` (declared, still unreferenced by any code).
3. **Course list.** `about.html`'s `.about-courses` pill row hand-types the same eight course names
   as `courseOrder` in `js/data.js` — intentionally not data-driven, so it's a second place that
   would need updating if a course were renamed. Live courses are links to
   `browse.html#/course-materials/<name without spaces>`; courses still in `coursesInDevelopment` stay
   plain pills, so a course going live means turning its pill into a link. Renaming a course is a multi-file change: every
   `items[].course` value in `js/data.js` must match `courseOrder` exactly, any
   `coursesInDevelopment` entry for that course must be renamed too, and `js/app.js`'s `courseInfo`
   (blurb) and `courseSymbol` (the per-course glyph badge) objects are keyed by the
   same course strings, so both need a matching key rename too. `index.html`'s Applets/Lecture
   Videos spotlight descriptions also name specific courses in prose and don't update automatically.
4. **Footer date.** `index.html` and `about.html` both hardcode `Site last updated: Aug 2, 2026`.
   `browse.html` leaves it empty and `js/app.js:642` fills it from the newest `items[].updated`.
   All three can disagree.
5. **Header, mobile menu, and footer markup** are copy-pasted into all three HTML files (there is
   no partial/include mechanism). `index.html` and `about.html` use plain `<a href>` nav links;
   `browse.html` uses `onclick` handlers into the router. The footer's Quick Links column and
   gradient top border are identical across all three.
6. **`toggleMobileMenu()`** is defined three times — `js/home.js`, `js/app.js`, and `js/about.js` —
   because each page loads only one of the three scripts. All three implementations must stay in
   sync: each computes and sets the overlay's `top` offset from the banner's rendered height before
   opening (see "Mobile menu overlay" above). `js/app.js` additionally has `closeMobileMenu()`, used
   by `browse.html`'s in-SPA `onclick` links; all three files also register a document-level `click`
   listener that closes the menu on an outside tap.
7. **Palette hexes.** `unitAccentPalette` in `js/app.js` is a literal hex array, unrelated to
   the `:root` variables in `css/styles.css`.

## Wiring an applet into the main site
An applet is just another `Applet`-typed row in `js/data.js`'s `items[]` — `launchUrl` points at its
shipped HTML file's path relative to the repo root (e.g.
`'Applets/Calc 3/Quadric Surfaces/quadric_surface_explorer_5.html'`), and `sections` should match
whatever chapter/section its *topic* actually covers, since it drives unit-carousel placement via
`unitOf()` (`js/app.js:118`) — it has no inherent relationship to the applet's own filename or `id`,
so double-check a new item's `sections` value against that topic's existing
`LectureGuideNotes`/`Worksheet` items rather than trusting a placeholder value someone else wrote.
`launchApplet()` (`js/app.js:214`) navigates via `window.location.href = url` — **same tab**, not
`window.open(..., '_blank')` — specifically so the browser's own back button returns to wherever the
user launched the applet from (the Applets grid, a course's unit carousel, etc.) instead of leaving
an orphaned tab. Each migrated applet's own "All Applets" banner link (see
[applets.md](applets.md#header-pattern)) is a second way back. By default it goes to
`browse.html#/applets`, but when the applet is opened from a course page, `appletHref()` (`js/app.js`,
used by `appletCardHTML()`, the section page's "Open applet" button and `launchApplet()`) appends
`?from=<statePath>&fromLabel=<label>` — "Section 5.1" from a section page, "Calculus II Applets"
from a course's Applets page, the course name from a course landing page; nothing from the
top-level Applets page. `Applets/shared/applet-back.js`, loaded in every applet's `<head>`, then
rewrites the banner link's href and text to match ("← Section 5.1"). It only accepts a `from` that
looks like a site route (`/[A-Za-z0-9/._-]*`). A new applet must load that script too (see
[applets.md](applets.md#header-pattern)). Local testing gotcha: `npx serve`'s clean-URL redirect
(`.html` → no extension) drops the query string, so test with the extensionless URL; GitHub Pages
serves `.html` directly and keeps it.

`appletCardHTML()` (`js/app.js`) itself renders the Applets-grid/carousel tile as a real `<a
href="launchUrl">` (not a `<div onclick="launchApplet(...)">`) whenever `launchUrl` is a real URL,
specifically so right-click gives the browser's native "Open link in new tab/window" — a plain left
click still navigates same-tab, since that's just what clicking an anchor does by default, so this
doesn't change the back-button behavior above at all. `launchApplet()` itself is unchanged and still
used by the other call sites that trigger it programmatically (`openDetail()`'s Applet-type
redirect). Placeholder (`'#'`/unlinked) applet cards stay a plain `<div>` with no `href` — same
no-op-on-click behavior as before, just via having nothing to click instead of a guarded handler.
`.applet-card`'s CSS (`css/styles.css`) carries `display: block; color: inherit; text-decoration:
none` specifically so the anchor version renders pixel-identical to the old div version.

**Wiring in a new applet's HTML file is not just the `items[]` row.** The applet's own shipped HTML
must already carry (or be brought up to, as part of the same piece of work) the canonical gradient-
banner header and page-level `PageCredit` footer described in
[applets.md](applets.md#header-pattern) — this is not an optional "migrate later" step for a *new*
applet being linked in for the first time, only for the pre-existing Calc 1/Calc 2/unmigrated-Calc-3
applets that predate that pattern. Ship the header/footer and the `items[]` row together; don't wire
in an applet whose header still uses a one-off design.

**Cross-listing an applet across two courses.** An applet whose techniques genuinely belong to two
courses' curricula (e.g. the Riemann Sum Explorer's rectangle/trapezoid/Simpson's-Rule modes cover
both Calculus I's 5.1 Approximating Areas and Calculus II's 2.6 Numerical Integration) gets **two**
`items[]` rows — one per course, each with its own `id`/`sections` so it groups into the right unit
carousel on each course's own page — both pointing at the **same** `launchUrl`. There is no separate
build or copy of the shipped HTML; don't duplicate the applet file itself just to change which course
"owns" it, since that turns every future bug fix into a two-file update that will eventually drift
(see "Data duplicated across files" above for why that pattern is avoided elsewhere in this repo).
The one real cost is the banner: its kicker can only say one thing regardless of which course's
carousel the user clicked in from, so a cross-listed applet's kicker should name **both** courses/
units it's filed under (e.g. "Calculus I · Unit 4 / Calculus II · Unit 2", with a dedicated divider
`<span>` — not just a `/` character mid-string — given enough horizontal margin to read as two
distinct labels rather than one run-on line) rather than picking just one course to display.

**Card-tile hover animation.** `tileSVG()` (`js/tiles.js`, `appletCardHTML()`'s tile) defaults to a
generic curve-plus-traveling-dot tile driven by the item's `curve` field, with `.ring1`/`.ring2`
ripple markers **hardcoded at `cx="118" cy="26"`** (`css/styles.css`) — this only looks right for an
open curve that starts on the left and ends near that point (the default curve and the Unit Circle
Explorer's both follow this convention). A closed curve, a curve that ends elsewhere, or an animation
that isn't "trace a path once" (e.g. a rotating radius line, like Polar Graphing & Integration's
`polarRose` tileType, or a morphing path, like Taylor Series & Remainder Explorer's `taylorSeries`
tileType — sin x drawn once as a dashed "target" while a single polynomial path lerps its sampled
points between precomputed degree shapes and rewrites its own `d` attribute every frame, rather than
crossfading separately-drawn paths — or Curve Sketching Studio's `curveSketch` tileType, which
sequences the two techniques: a straight-line polyline sketches itself in via a `stroke-dashoffset`
reveal first, and only after that one-time reveal finishes does the loop start lerping it into the
real curve and back, echoing that applet's own "shape first, concavity after" reveal order, or
Newton's Method Explorer's `newtonTangent` tileType, which sequences a whole *chain* of discrete
elements (a dashed connector, then a point, then a tangent line, then the next x-intercept, twice)
by driving each one's own inline `opacity` on independent start/duration windows within one shared
timeline, rather than rewriting a `d` attribute at all, since nothing in that construction morphs —
it only ever appears, or the Riemann Sum Explorer's `riemannSum` tileType, which animates a discrete
*count* rather than a continuous shape or opacity timeline: up to 50 pooled `<rect>` elements sit in
the DOM at all times, and each frame recomputes x/y/width/height for however many of them are "in
use" as n eases from 4 up to 50 (real f(x)=x²/4+1 Left-endpoint geometry, matching the applet's own
default preset/technique) and hides the rest via inline `display:none`, rather than rewriting one
element's `d` the way `tsTileSVG`/`csTileSVG` do, or the Secant-to-Tangent Line Explorer's
`secantTangent` tileType, which rewrites real endpoint geometry every frame (not a `d` attribute,
not opacity) — a dashed tangent line sits fixed at the curve's vertex as an always-visible "target"
(bold stroke/high opacity so it reads as the thing being converged on, not a faint guide, and built
symmetric in length on both sides of the vertex specifically because it's a fixed reference line and
asymmetry there would look like a mistake), while a solid secant line's endpoints and its own moving
point get rewritten every frame using the same real secant-slope math as the applet itself, sliding
toward the vertex as h eases toward 0 — the secant is deliberately *not* held to the tangent's
left/right symmetry, since its own slope naturally determines how far each side survives before the
tile's edge clips it) needs its own `tileType` — a dedicated
`<type>TileSVG()` render function plus a
`<prefix>StartSpin()`/`<prefix>StopSpin()` rAF pair wired to `.applet-card`'s `mouseover`/`mouseout`
(see `dpTileSVG()`/`dpStartSpin()`/`dpStopSpin()`, `prTileSVG()`/`prStartSpin()`/`prStopSpin()`,
`tsTileSVG()`/`tsStartSpin()`/`tsStopSpin()`, `csTileSVG()`/`csStartSpin()`/`csStopSpin()`,
`nmTileSVG()`/`nmStartSpin()`/`nmStopSpin()`, `rsTileSVG()`/`rsStartSpin()`/`rsStopSpin()`, or
`stTileSVG()`/`stStartSpin()`/`stStopSpin()` in
`js/tiles.js` for the pattern), registered in
`tileSVG()`'s dispatch and given a matching CSS comment block in `css/styles.css`. Don't force a
non-conforming curve through the generic tile just to avoid writing a new `tileType`.
