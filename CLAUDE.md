# Course-Materials — Repository Reference

Static site (no build step, no package manager, no dependencies). Plain HTML + CSS + vanilla JS,
served directly as files. Everything below describes the current state of `main` (the
`adjusting-home-page` and `Modify-Home` branches that built this up have both merged in), plus the
real Calc 1 catalog and its source files added on the `Calc1-Content-Addition` branch, plus the
real Calc 2 and Calc 3 catalogs and their source files added on the `Calc2&3-Content-Addition`
branch (not yet merged to `main`), plus the interactive `Applets/` system (shared header, the
Quadric Surfaces applet fully wired up) added on the `First-Applet` branch (not yet merged to
`main`), plus a round of Applets/browse-page polish on the `small-fixes` branch (not yet merged to
`main`): Partial Derivatives migrated to the same full-viewport layout as Quadric Surfaces, both
applets' headers rebuilt from a two-bar shared-topline design down to a single gradient banner with
a page-level brand credit row, same-tab applet launches, a course-glyph redesign of the top-level
Applets/Lecture Videos course-carousel headers, and a three.js version regression fix on Partial
Derivatives — see §7 for all of it, plus the Calc 2 Polar Graphing & Integration applet wired into
`js/data.js` and migrated to that same canonical header/footer pattern, a new `polarRose` card-tile
hover animation (a progressive stroke-dashoffset curve reveal, not the generic curve+dot tile — see
`.claude/rules/wiring.md`), and a Calc II Chapter 4/5 unit-merge fix (`unitMergeOverrides` in
`js/app.js`) added on the `polar-graphing` branch (not yet merged to `main`), plus the Calc 2 Taylor
Series & Remainder Explorer applet wired into `js/data.js` (Unit 4, via `unitMergeOverrides` same as
Polar Graphing) and migrated to that same canonical header/footer pattern, a new `taylorSeries`
card-tile hover animation (a morphing polynomial path lerping between precomputed degree shapes, not
the generic curve+dot tile or a static crossfade — see `.claude/rules/wiring.md`), and a round of
post-migration layout/sizing fixes (default `n`/preset/view-zoom changes, a card `max-width` fix so
the banner no longer stretches full-bleed, a graph-box `min-height` fix for overlap on short
viewports, a compact-mode media query so the error-investigation rail fits without scrolling, an
`svg` `preserveAspectRatio` fix so corner labels sit flush at the top-left instead of being
letterboxed downward, adaptive x-axis tick marks, and moving the error panel's selected-x marker off
the error line and down onto the x-axis — see that applet's own `spec_4.md` and
`.claude/rules/applets.md` for the general gotchas these fixes surfaced) added on the
`TaylorSeries-Applet` branch (not yet merged to `main`), plus a round of Polar Graphing &
Integration layout/sizing fixes — the graph area no longer lets its own square-viewBox SVG inflate
past the sidebar's height (the SVG is taken out of flow via `position:absolute; inset:0` so the CSS
grid row is sized by the sidebar instead), a `padding-right` buffer on the graph box so the
edge-to-edge axis/tick labels aren't flush against its border, and the Graphing ⟷ Polar Integration
mode toggle no longer resizes the card at all (the accordion section and a conditionally-suffixed
note line both switched from conditional mounting to always-mounted-but-`visibility:hidden`, so both
modes are always sized to whatever Polar Integration mode needs) — added on the
`PolarGrapher-Updates` branch (not yet merged to `main`), plus the Calc 1 Curve Sketching Studio
applet migrated to that same canonical header/footer pattern (a thin gradient banner holding just the
"← All Applets" back-link, decor curve, and kicker/title — its locked pedagogical tagline and
six-tier tab-pill switcher both live in the white card body below the banner instead, after an early
same-day design that put them in the banner itself was reversed the next day) and wired into
`js/data.js` for the first time (Unit 3, via `unitLabelOverrides` same as the rest of Calc I), plus a
dedicated `curveSketch` card-tile hover animation (a straight-line sketch that draws itself in, pauses,
bends into the real cubic for concavity, pauses, and restarts — not the generic curve+dot tile or a
reverse-morphing loop, see `.claude/rules/wiring.md`), plus a first pass at real mobile responsiveness
for the applet itself (a `720px` breakpoint stacking its two-column graph/panel layout to one column,
and a fix for a genuine CSS Grid/Flexbox shrink-to-fit overflow bug — see the fourth full-viewport
gotcha in `.claude/rules/applets.md`) — added on the `CurveSketching-Applet-Wiring` branch (not yet
merged to `main`), plus the Calc 1 Newton's Method Explorer applet migrated to that same canonical
header/footer pattern (rebuilt via the same `import`-based esbuild recipe as Curve Sketching) and
wired into `js/data.js` for the first time (Unit 3, section 4.9), plus a dedicated `newtonTangent`
card-tile hover animation (a two-step tangent-line construction — dashed connector, point, tangent,
x-intercept, twice, using a real Newton step on f(x)=0.5x²−1.5 with a starting guess chosen far
enough from the root that both steps stay visually legible — with its tangent lines drawn in red via
a dedicated `.nm-tan` CSS class, not the generic curve+dot tile; see `.claude/rules/wiring.md`), plus
a graph-sizing fix worth knowing about before touching any other applet's graph area: an initial
width-driven `aspect-ratio` container ballooned to ~685px tall once the canonical header migration
widened the page from the applet's original ~980px layout to the shared 1200px card, a
`preserveAspectRatio="none"` attempt to fix that by letting the SVG stretch independently in turn
visibly distorted every circle marker into an ellipse, and a from-scratch flex-grow chain (six nested
levels all set to `flex:1 1 auto; min-height:0`) tried to fill the remaining viewport height exactly
but caused a real bug (a nested flex item's automatic min-height calculation ballooned to ~980px on
some window sizes, invisibly clipping the icon rail's bottom nav buttons against the card's own
`overflow:hidden`) — the fix that shipped instead locks the graph's `aspect-ratio` (so it can never
distort) and sizes it by capping its *width* with a `calc()` tied to `100vh` minus each tab's own
fixed vertical chrome (a new `overheadPx` prop on `Graph`, since Free Play/the failure tabs have
visibly less fixed content above the graph than Intro's Big Idea card and need a smaller constant) —
added on the `NewtonsMethod-Wiring` branch (not yet merged to `main`), plus the Calc 1 Riemann Sum
Explorer applet migrated to that same canonical header/footer pattern — hand-spliced into the
compiled `React.createElement` tree via a one-off Node script that locates splice points with a
JS-aware paren/string matcher instead of counting nested parens by eye, verified with `node --check`
plus a real headless-browser render (see `.claude/rules/applets.md`'s Build model section) — and
wired into `js/data.js` for the first time (Unit 4, section 5.1, via `unitLabelOverrides` same as the
rest of Calc I), plus a dedicated `riemannSum` card-tile hover animation (real f(x)=x²/4+1
Left-endpoint geometry easing the rectangle count from 4 up to 50 and back, rewriting up to 50 pooled
`<rect>` elements' geometry every frame rather than a single path's `d` — see
`.claude/rules/wiring.md`), a condensed card description to match the other applet cards' four-line
height, and a second cross-listing of the same shipped applet into Calculus II (Unit 2, section 2.6,
same `launchUrl`, no duplicate build — see `.claude/rules/wiring.md`'s new "Cross-listing an applet
across two courses" section) with the banner kicker updated to name both courses/units it's filed
under, separated by a dedicated divider `<span>` for visual breathing room — added on the
`ReimannSums-Wiring` branch (not yet merged to `main`), plus the Calc 1 Secant-to-Tangent Line
Explorer applet migrated to that same canonical header/footer pattern and wired into `js/data.js`
for the first time (Unit 2, section 3.1), plus a dedicated `secantTangent` card-tile hover animation
(a dashed tangent line, sitting bold and at the parabola's own vertex so it's symmetric in length on
both sides, that a real solid secant line — genuine secant-slope math on f(x)=0.4x², not decoration
— rotates into as h eases toward 0; see `.claude/rules/wiring.md`), a notation-toggle (`a, a+h ⇄ x,
a`) crossfade that surfaced a genuine layout-jump bug (a faded label's wrapper had no fixed size, so
it snapped to the new text's width the instant state flipped even though the text itself was fading
— fixed by reserving space for both possible label strings via a CSS grid stack) and an identical
latent bug on the graph's own tangent-line/Rise-&-Run-overlay fades (gating an element's *mount* on
the same condition driving its opacity meant the fade had no previous frame to animate from and just
snapped — fixed by always rendering the element and only toggling its opacity), a layout redesign
that went through three real directions before landing on graph+core-controls in one main column
with Table/Formula & Derivation in a fixed-width side column that never resizes when either panel
opens, and the Riemann Sum Explorer's `f(x) =` input styling adopted as the new cross-applet
standard (documented in `.claude/rules/applets.md`'s new "Function input pill" section — only this
applet has been retrofitted to it so far) — added on the `SecantToTangent-Wiring` branch (not yet
merged to `main`), plus a site-wide fix on that same branch making every applet card
(`appletCardHTML()` in `js/app.js`) a real `<a href>` instead of a `<div onclick>` so right-click →
"Open link in new tab" works natively, with a plain click still behaving exactly as before, plus the
Calc 1 Related Rates Studio applet migrated to that same canonical header/footer pattern (rebuilt via
the same `import`-based esbuild recipe as Quadric Surfaces/Curve Sketching/Newton's Method, with only
the outer App shell touched — the tab switcher and unit toggle moved into the card body below the
banner, `TankScenario`'s internals untouched) and wired into `js/data.js` for the first time (Unit 3,
section 4.1) with its still-placeholder Sliding Ladder/Shadow & Streetlamp/Two Ships Departing tabs
shipped as-is, plus a dedicated `relatedRates` card-tile hover animation (a point-down cone tank —
the applet's own default shape — rendered with the same 3D-perspective convention the real
`TankScenario` uses for every shape, a flattened rim ellipse and elliptical-bottomed water fill
rather than a flat 2D triangle, filling via real geometry rewritten every frame, not the generic
curve+dot tile, with a small live `dh/dt = ` readout inside the tile itself computed from real
`C / f²` cone math so the number is always positive and visibly decelerates as the tank fills;
deliberately kept inside the tile's own tiny ~51px icon box rather than moved out to normal-size text
beside it, by explicit request, even though no other applet's card tile embeds numeric text), a card
`desc` reworded to describe related rates generally rather than the tank scenario specifically (since
three of the four tabs aren't tank problems), and the removal of the two dummy `Applet` placeholder
items that previously stood in for Precalculus's Unit Circle Explorer and Linear Algebra's
Eigenvalues & Eigenvectors (both `launchUrl: '#'`, never real applets) — added on the
`RelatedRate-Wiring` branch (not yet merged to `main`), plus a printable QR code
(`assets/qr-code-seal.png` / `qr-code-seal-black.png`) linking to the site's own GitHub Pages URL,
for use outside the site entirely — on the syllabus and the printed semester schedule posted
outside the professor's office — so neither file is referenced by any HTML/JS. Generated by a
one-off scratch Node script (`qrcode` + `sharp`, not committed — this repo has no build tooling of
its own, see §5) at error-correction level H specifically so a centered circular badge (the full
`logo-seal-white.svg` K² seal — curved `PROFESSOR`/`MATHEMATICS` ring and all, not just the bare
monogram — on a `#003366` navy fill matching the QR module color itself, ringed by a white buffer
so the modules don't crowd the badge) can safely cover a meaningful fraction of the code without
hurting scannability. Worth knowing if this ever needs regenerating: `sharp`'s bundled librsvg
silently drops `<textPath>` text when rasterizing `logo-seal-white.svg` directly (no error, the
curved ring text just doesn't appear) — the seal was instead rasterized through a real browser
(canvas `drawImage` over the SVG, circularly clipped) and only that PNG composited onto the QR
code, rather than rendering the SVG straight through the Node toolchain — added on the `QR-Code`
branch (not yet merged to `main`), plus a navigation redesign on the `Navigation-Redesign` branch
(branched from `main`, not yet merged): every carousel is gone — course landing pages get a "Browse
by type / Browse by topic" toggle with new unit pages (`#/course-materials/<course>/topics`,
`/unit-<n>`, `/resources`), type pages show collapsible per-unit sections (Applets a flat grid), and
the top-level type pages show a one-row preview per course. Calc I's `Notes/Ch. N` folders were
renamed to carry unit titles (`Ch. 2 (Limits)`, ...) like Calc II/III's, with `data.js` paths updated
to match. That branch's unit pages and the per-item detail page were then replaced on the
`Layout-Updates` branch (branched from `main`, not yet merged): a course page opens on "Browse by
topic" with one accordion per unit listing **section pages** (`#/course-materials/<course>/section-<key>`,
split sections like 5.2.1–5.2.3 grouped under a nested accordion), each section page showing every
guide, video, applet and worksheet for that section as cards with direct file buttons and one sliding
PDF/Word toggle; type pages became light list rows with a Standard / Blended/Honors toggle; old
`/unit-<n>` and `/item/<id>` links redirect; and search offers section pages first. Video items gained
`videoCount`/`videoSeconds` (counted off the YouTube playlists). See `.claude/rules/wiring.md`
("Course landing page, section pages, and type pages").
Then the `page-redesign` branch (cut from `main` after the homepage merged, not yet merged), built
from mockups in `mockups/` (`page-redesign.html`, `panel-styles.html`, `redesign-frame.html` +
`redesign.css`/`redesign.js`, which still carry the pre-build versions): section pages got Learn and
Practice as lavender outlined boards of separate white cards, top-aligned, with buttons stacked on the
right on desktop, and hold one height per course so the footer doesn't jump; the top-level Worksheets /
Guides / Videos pages became one accordion per course with closed unit rows inside (one open at a
time), and the Applets page a gallery with a course switch (a course picker first on phones); courses
in development dropped out of the course directory and type pages onto one "Coming later" line; applet
counts became finished-only (`isFinishedApplet()`); and Calc III's older playlists were linked with an
`olderRecording` note. See `.claude/rules/wiring.md` ("Top-level type pages").
Then the `precalc-materials` branch (merged) wired in Precalculus's real catalog from
`Course Materials/PreCalc/` (44 Guide & Notes, 33 worksheets, the Trigonometric Identities sheet as a
resource; no videos yet) and took it out of `coursesInDevelopment`. Then the `statistics-materials`
branch (not yet merged) replaced the single "Statistics" placeholder course with two live courses,
**Elementary Statistics** (MTH 165) and **Business Statistics** (MTH 225), built from one combined
`Course Materials/Statistics/` folder. The two courses teach the same material, so every file both
use exists once, headed "MTH 165/225", and is listed under both courses (the same cross-listing as the
Riemann Sum applet); the MTH 225 extras live in a `Business Stats Only/` subfolder in each chapter.
Both courses use the same YouTube playlists. Site-wide totals now count a shared file or playlist once
(`itemFileKey()` in `js/app.js`, mirrored in `js/home.js`). See `.claude/rules/wiring.md` ("Courses
that share files").
Then the `Partial-Derivatives-Applet-Update` branch (not yet merged) fixed the Partial Derivatives
applet's info popups being cut off at the card's right edge on smaller windows (they are now
`position: fixed` and kept inside the window; see the sixth full-viewport gotcha in
`.claude/rules/applets.md`).

---

## 0. Working Mode

Always work in manual mode — confirm before taking actions the user hasn't explicitly asked for
(destructive commands, git pushes/PRs, multi-step browser automation sequences like `wait`/`hover`
chains, etc.) rather than proceeding through them autonomously. This applies for the whole repo
unless a specific request says otherwise for that task.

---

## 1. File & Folder Structure

```
/
├── index.html            Home page
├── browse.html           Browse/search SPA (all non-home views)
├── about.html            Static "About" bio page
├── README.md             One line: "# Website"
├── .gitattributes        LF normalization; *.png/.ico/.jpg/.jpeg/.gif/.webp forced binary
├── assets/               Favicons and logo SVGs (static image files only)
├── css/                  Stylesheets (3 files)
├── js/                   Scripts
├── Course Materials/     Actual source files (PDF/DOCX) that data.js's items[] link to
└── Applets/              Interactive React applets (source + shipped standalone HTML) — see §7
```

No `.github/`, no `package.json`, no config files, no test directory, no `_layouts`/`_includes`
(not a Jekyll site).

### `Course Materials/`
The real worksheets, lecture guides/notes, and Skill Check files the site links to — not app code,
just static binary assets served as-is. Organized per course as `Course Materials/<Course>/`, e.g.
`Course Materials/Calc 1/`:
- `Notes/Ch. N/` — per-chapter Guide (`_Guide.pdf`/`.docx`) and Notes (`_Notes.pdf`/`.docx`) pairs,
  one per textbook section, plus a `Worksheets/` subfolder (worksheet + `_Solutions` pairs). This is
  the source of `LectureGuideNotes` and `subtype: 'Standard'` `Worksheet` items.
- `Blended Sessions/Unit N/` — the Blended/Honors parallel track, organized by pedagogical unit
  (1-4) rather than chapter number. Source of `subtype: 'Blended'` `Worksheet` items. Also holds
  `Course Review/` (a whole-course review packet, not unit-specific — see the `resource` field
  below) and the Skills Check practice+solutions pairs re-used for `subtype: 'Blended'` Skill Check
  worksheet items.
- `Skill Checks/Skill Check N/` — the Skills Check Practice + `_Solutions` pair used for the
  `LectureGuideNotes`-typed Skill Check items (see below). Only the Practice/Solutions files are
  used; per-part (A/B/C) variants and guideline docs were pruned as not needed for the catalog.

`Course Materials/PreCalc/` uses the same `Notes/Ch. N (<title>)/` + `Worksheets/` layout (no
Blended Sessions or Skill Checks). `Course Materials/Statistics/` holds **both** stats courses:
`Notes/Ch. N (<title>)/` holds the files Elementary and Business Statistics share (each document's
first line reads "MTH 165/225"), plus a `Worksheets/` subfolder, and chapters 2, 3, 4, 5, 9 and 10
also have a `Business Stats Only/` subfolder (its own `Worksheets/` inside) for MTH 225-only sections
(2.3.3, 3.5, 4.3, 5.1, 5.3, 9.4, 10.3), whose files read "MTH 225". The MTH 165 versions were treated
as the up-to-date copy when the old separate `Elementary Stats`/`Business Stats` folders were merged.
The course line sits in a three-column title table at the top of each document; its left column must
be at least 106.9pt wide or "MTH 165/225" wraps to two lines.
Every `guideFile`/`notesFile`/`worksheetFile`/`solutionsFile` path in `js/data.js` for a course with
real content is a relative path into this tree; `fileLinkHTML()` (`js/app.js`) renders it as a real
link only when the path isn't `'#'` or empty.

### `assets/`
| File | Contents |
|---|---|
| `favicon.svg` | Vector favicon |
| `favicon-16.png`, `favicon-32.png`, `favicon-48.png` | Raster favicons at three sizes |
| `favicon.ico` | Legacy `.ico` favicon |
| `apple-touch-icon.png` | iOS home-screen icon |
| `logo-seal-white.svg` | K² seal, all strokes/fills `#FFFFFF` — used on colored grounds (banner, footer) |
| `logo-seal-accent.svg` | Same artwork, all strokes/fills `#3B4FC2` — used on white/pale grounds (`about.html`'s photo, the home page's About-card badge) |
| `favicon-white.svg` | White-recolored twin of `favicon.svg`, built for the (now-retired) `Applets/` shared topline — see [.claude/rules/applets.md](.claude/rules/applets.md) |
| `qr-code-seal.png`, `qr-code-seal-black.png` | Printable QR code linking to the site's GitHub Pages home page, with the full `logo-seal-white.svg` K² seal centered on a navy badge — navy/accent-blue and pure-black module-color variants. Not referenced by any HTML/JS; for print use outside the site (syllabus, office-door schedule) |

`logo-seal-white.svg` and `logo-seal-accent.svg` are byte-identical apart from the color values.
Both are 200×200 viewBox with curved `PROFESSOR` / `MATHEMATICS` text on `<textPath>` and a serif
`K²` monogram. `favicon.svg`/`favicon-white.svg` are a simpler, ring-plus-monogram-only pair (no
curved text) meant to stay legible at much smaller sizes than the full seal.

### HTML pages
| File | Responsibility |
|---|---|
| `index.html` | Home only. Header; a hero (eyebrow, title, description, Browse by Course / Explore Applets buttons) beside a rotating stack of the finished applets, each card showing its tile animation from `js/tiles.js` next to a hand-written picture of the applet's controls (`DECK_UI` in `js/home.js`); five count cards (Courses, Applets, Worksheets, Guides & Notes, Lecture Videos — each a link with a hover animation and a count-up number; Applets counts finished applets only); the About spotlight row; footer. Built on the `homepage-layout-experimenting` branch from mockup A4 (`mockups/`). Loads `css/styles.css` + `css/home.css`, then `js/data.js` + `js/tiles.js` + `js/search.js` + `js/home.js`. |
| `browse.html` | Shell for every other data-driven view. Its `<body>` contains only the header, mobile menu, an empty `<div id="page">` + `<div id="sidebar-card">`, and the footer. All page content is rendered into `#page` by `js/app.js`. Loads `css/styles.css` only, then `js/data.js` + `js/app.js`. |
| `about.html` | Static bio page — photo, full bio paragraph, a course-pill list, and an email link, built from the shared `.detail-card`/`.item-pill`/`.file-link` components in `css/styles.css`. Not part of the SPA: plain `<a href>` nav links like `index.html`, no client-side routing. Loads `css/styles.css` + `css/about.css`, then `js/about.js` only — **no `js/data.js`**, since this page isn't data-driven. |

Every non-home, non-about view (course directory, per-type browse, per-course type listing, item
detail) is a client-side route inside `browse.html`. `about.html` is the one static page that
lives outside that SPA entirely — it's a real, separate HTML file, not a route.

### Naming conventions
- **HTML**: lowercase, single word, `.html` extension, at repo root. No subdirectories, no
  `index.html`-per-folder pattern.
- **CSS**: lowercase, `css/<scope>.css`. `styles.css` = shared/global; `home.css` / `about.css` =
  page-specific, named after the page that loads it.
- **JS**: lowercase, `js/<name>.js`. `data.js` = data; `app.js` / `home.js` / `about.js` = named
  after the page they drive (`app.js` drives `browse.html`).
- **Data files**: there are **no `.json` files in this repo.** All site data is a JS object literal
  in `js/data.js`.

---

## 2. CSS Organization

Three stylesheets, all loaded via `<link rel="stylesheet">` with document-relative hrefs.

| File | Loaded by | Scope |
|---|---|---|
| `css/styles.css` | `index.html`, `browse.html`, `about.html` | Global. `:root` custom properties, reset, header/banner/nav, search, mobile menu (now an overlay — see §4), page shell + sidebar, breadcrumbs, all card/tile/carousel components, tooltips, footer (including the gradient top border and `.f-links` quick-links column), both media queries for the shared chrome. |
| `css/home.css` | `index.html` only | Home-page-only. Hero (centered text, full-width stat row, per-stat icons, count-up-friendly `tabular-nums`, entrance-fade keyframes), the `.hub-divider` gradient bar, ripple accents, spotlight sections (including the About card's `seal-pulse` hover loop), and the four spotlight animations. |
| `css/about.css` | `about.html` only | About-page-only. Just the photo/name/role row layout and the course-pill wrapper — everything else on the page reuses global `styles.css` components (`.detail-card`, `.item-pill`, `.file-link`). |

### Import pattern to follow
`styles.css` is always first, page-specific CSS second (so the page file can override globals):

```html
<link rel="stylesheet" href="css/styles.css">
<link rel="stylesheet" href="css/home.css">   <!-- or css/about.css, on the page that needs it -->
```

Paths are **document-relative with no leading slash** (`css/…`, `js/…`, `assets/…`). All three
HTML files carry a comment in `<head>` stating this is required because the site is served from a
project subpath.

### Custom properties
- `css/styles.css` `:root` defines the palette: `--bg`, `--card`, `--accent` (`#3B4FC2`),
  `--accent-2` (`#6478D6`), `--text`, `--muted`, `--eyebrow`, `--border`, `--soft`.
- `css/home.css` `:root` adds `--decor` (`#5063C9`) and `--hero-pad-y` (`63px`, controls hero height).
- `--unit-color` is a per-element variable set inline from JS (`js/app.js`), read by `.item-card`,
  `.applet-card`, and `.unit-carousel-header .carousel-title` in `styles.css`. It defaults to
  `transparent`, so pages that don't set it get no accent bar.

### Cross-file CSS gotchas
Several rules quietly depend on state in another file staying in sync (a global `svg` rule, a
duplicated `.course-card` rule set shared by two unrelated components, animation-duration constants
mirrored between CSS and JS, the mobile-menu `top` offset). Full list: see
[.claude/rules/wiring.md](.claude/rules/wiring.md#cross-file-css-gotchas).

---

## 3. Data Structure

**All data lives in `js/data.js` as globals — there is no JSON.** The file declares five top-level
`const`s at file scope (no module, no IIFE), so they land on the global scope and are visible to
whichever page script loads next:

| Global | Type | Contents |
|---|---|---|
| `items` | array of objects | Every material on the site |
| `courseOrder` | array of strings | `["Precalculus", "Calculus I", "Calculus II", "Calculus III", "Elementary Statistics", "Business Statistics", "Linear Algebra", "Discrete"]` — display order and the canonical course-name spellings |
| `typeOrder` | array of strings | `["Applet", "Worksheet", "LectureGuideNotes", "LectureVideo"]` |
| `typeLabel` | object | Type key → human label (`Applet: "Applets"`, `LectureGuideNotes: "Lecture Guides/Notes"`, …) |
| `coursesInDevelopment` | array of strings | Courses with no real materials wired up yet — currently `["Linear Algebra", "Discrete"]`. Shared between `js/app.js` (left off the course directory and type pages except for one "Coming later" line, and out of their counts; caution-tape badge and "In Development" pill if a course page is reached directly — see "In-development course lock" in wiring.md) and `js/home.js` (excluded from the hero "Courses" stat count). Remove a course from this list once its real catalog replaces the placeholder items. |

### `items` schema

Common to every item:
```js
{
  id: 'g-c1-11',              // unique string; also the /item/<id> route segment
  course: 'Calculus I',       // MUST match a string in courseOrder exactly
  type: 'LectureGuideNotes',  // MUST match a string in typeOrder exactly
  sections: ['1.1'],          // array; sorting and unit grouping use sections[0]
  title: '…',
  desc: '…',
  updated: '2026-02-01',      // 'YYYY-MM-DD'; parsed as `new Date(updated + 'T00:00:00')`
}
```

Type-dependent fields:
| `type` | Extra fields |
|---|---|
| `Worksheet` | `subtype: 'Standard' \| 'Blended'`, `worksheetFile`, `solutionsFile`, optional `hasSolutions: false` (suppresses the solutions link) |
| `LectureGuideNotes` | `guideFile`, `notesFile` — either may be `null` to omit that link |
| `LectureVideo` | `playlistUrl`, optional `inProgress: true` or `olderRecording: true` (see below), `videoCount` + `videoSeconds` (the playlist's number of videos and total runtime, shown as "7 videos · 57 min"; re-pulled from YouTube once a semester as part of the site review — see below) |
| `Applet` | `launchUrl`, `curve` (an SVG path `d` string used for the card's mini-graph and the dot's `offset-path`) |

An optional `inProgress: true` field on a `LectureVideo` item means the section has no video yet
and may never get one (Kyle records these only if a class needs them, so the site must not promise
them). It renders a grey "Coming later" pill (`.later-pill`, the same wording and muted grey as the
"Coming later" line for courses in `coursesInDevelopment`) on the item's card and list row, the Videos
page counts them as "N coming later", and the item gets no Watch button. Currently only used on Calculus III (18 of its 40 `LectureVideo`
items), which has filmed far fewer sections than Calculus I/II.

An optional `olderRecording: true` field marks a linked playlist recorded years before the current
Guide & Notes (Calc III's 1.7, 4.7 and 5.1–5.8, linked on the `page-redesign` branch). Its section
card gets an italic amber note ("Older recording: may not match the current Guide & Notes",
`.sp-note-older`) and its type-page row adds "older recording" after the runtime.

**Semester refresh of `videoCount`/`videoSeconds`.** Once a semester, re-pull both numbers for every
`LectureVideo` item with a real `playlistUrl`. The way that worked: open any `youtube.com` playlist
page in a browser, then from that page `fetch('/playlist?list=<id>&hl=en')` each playlist ID in
`js/data.js`, parse the page's `var ytInitialData = {...};` JSON, take the count from its
`"N videos"` string, and sum each video's duration (the `h:mm:ss` text inside each
`lockupViewModel`). Check that every playlist's summed video count equals its "N videos" count before
writing the numbers back — a mismatch means YouTube only sent part of a long playlist.

`sectionLabel` is what section pages, the course-page accordions and the type-page rows show as an
item's (and a section's) title — see `sectionModel()` in `js/app.js`. A typo in it shows on the site.

An optional `resource: true` field marks an item as *not* belonging to any unit (e.g. Calc 1's
"Graphs To Know" reference sheet and its "Course Review" packet). Resource items are pulled out of
the unit grouping entirely: they share one "Resources" section page, an "Extras · Resources"
accordion on the course page, and a Resources section after the last unit on the type pages.

For courses in `coursesInDevelopment` (Linear Algebra, Discrete), every file/URL field in the
dataset is still a single hand-written placeholder item with `'#'` values: Linear Algebra carries
only a `LectureGuideNotes` placeholder and Discrete only a `Worksheet`. Linear Algebra's one-off
`Applet` placeholder (Eigenvalues & Eigenvectors) was removed on the `RelatedRate-Wiring` branch as
dead weight with no real applet behind it.
**Every other course is real** — every `LectureGuideNotes`, `Worksheet`, and `LectureVideo` item in
Precalculus, Calculus I/II/III, and Elementary/Business Statistics has a real `guideFile`/`notesFile`/
`worksheetFile`/`solutionsFile` (a path into `Course Materials/<Course folder>/...`, see above) or
`playlistUrl` (a real YouTube playlist link). Calc III's `LectureVideo` items are a mix — see the
`inProgress` note above — and Precalculus has no videos yet. Precalculus and Elementary Statistics
still carry `underConstruction: true` `Applet` placeholders (`launchUrl: '#'`), which show as
"Under Construction" cards and are left out of every applet count.
`fileLinkHTML()` (`js/app.js`) renders `'#'` and empty values as an inert, grayed-out `<span>` with
a tooltip instead of a live link; `launchApplet()` (`js/app.js`) no-ops on `'#'`. Worksheet/Guide/
Notes links are rendered with `{ newTab: true }` (opens `target="_blank" rel="noopener"`) so a
student clicking a PDF doesn't lose their place in the browse UI — `LectureVideo`/channel links
already had this.

Calc I/II's Skills Check 1(/2/3 for Calc I) are represented twice, once per subtype: a
`LectureGuideNotes` item (Practice+Solutions as `guideFile`/`notesFile`) and a `subtype: 'Blended'`
`Worksheet` item (a *different* Blended-track Practice+Solutions pair, from `Blended Sessions/Unit
N/`, not a duplicate of the first). Both use the placeholder section `'<chapter>.0'` (e.g. `'2.0'`)
so they sort first within their chapter's unit grouping, ahead of that chapter's real `X.Y`
sections — there's no dedicated "Skill Check" item type, this is a sorting convention layered on
the existing schema. Calc III has no Skill Checks or Blended Sessions folder, so it has neither.

### Calc 1/2/3's real catalogs
Calculus I/II/III's `items[]` entries are hand-written, real data — not generated:

| Course | LectureGuideNotes | Worksheet | LectureVideo | Applet | Total |
|---|---|---|---|---|---|
| Calculus I | 38 | 62 | 36 | 1 | 137 |
| Calculus II | 40 | 62 | 36 | 3 | 141 |
| Calculus III | 45 | 45 | 40 (22 real, 11 of them `olderRecording`; 18 `inProgress`) | 1 | 131 |

Precalculus, Elementary Statistics and Business Statistics were generated from their folders by
one-off scratch scripts (not committed) and then hand-checked; their counts at the time they went live:

| Course | LectureGuideNotes | Worksheet | LectureVideo | Applet (all Under Construction) |
|---|---|---|---|---|
| Precalculus | 44 (incl. 1 resource) | 33 | 0 | 4 |
| Elementary Statistics | 35 (incl. 3 resources) | 29 | 31 | 12 |
| Business Statistics | 42 (incl. 3 resources) | 35 | 37 | 0 |

The two stats courses share everything Elementary lists (same paths, same playlists); Business adds
the `Business Stats Only/` sections. Stats chapter review worksheets ("Ch. 2 Worksheet", "Distribution
Review Worksheet", ...) sit on an `N.999` "Chapter N Review" page with `review: true` and a
`reviewNote`; the Simulation and Vocabulary worksheets use a `reviewNote` alone to tell them apart from
the section's own worksheet. 10.3 and 11.5 have no playlist, and the channel's "Statistics: Introductory
Videos" playlist is deliberately not linked anywhere.

Calc I's chapters (2-5) don't align with its pedagogical unit numbers (1-4), since Chapter 1 has no
unit of its own (just the "Graphs To Know" resource item) and Unit 1 starts at Chapter 2.
`unitLabelOverrides` / `unitLabel(course, u)` (`js/app.js`) remaps the *displayed* unit number for
Calculus I only (chapter `2`→"Unit 1", `3`→"2", `4`→"3", `5`→"4"); `unitOf()`'s raw return value
(the chapter number) is still what's used for grouping/filtering/`isolateUnit()` state everywhere —
only the on-screen "Unit N" text changes. Calc II has a *different* kind of override: its Chapter 4
(Power Series) and Chapter 5 (Parametric & Polar) are one pedagogical unit (Unit 4) per the Blended
Sessions folder structure, so `unitMergeOverrides` folds Chapter 5 into Chapter 4 inside `unitOf()`
itself — a real grouping merge, not just a relabel, so every Chapter 5 item (Lecture Guides/Notes,
Worksheets, Lecture Videos, and the Polar Graphing & Integration applet alike) shows up in the same
Unit 4 carousel as Chapter 4 items. See `.claude/rules/wiring.md` for the mechanism. Calc III has no
override — its textbook chapter numbers and pedagogical unit numbers already align 1:1.

Both Calc II and Calc III also carry a handful of `resource: true` items beyond the "reference
sheet" pattern described above — cumulative review packets and exam-practice worksheets (e.g. Calc
II's "Course Review" only, after the `calc2cleanup` branch moved Series Review and Exam 1 Practice Problems into Units 3 and 1 and dropped the Standard review packets; Calc III's "Exam 5 Review") and, for Calc III, a
"Recommended Book Problems" `LectureGuideNotes` reference item per chapter.

### Consumers
| Consumer | Uses |
|---|---|
| `js/home.js` | `items`, `courseOrder`, `typeOrder`, `coursesInDevelopment` — for the hero stat numbers (the "Courses" count excludes courses in `coursesInDevelopment`; the four type counts don't, but count a file or playlist listed under two courses once) |
| `js/app.js` | `items`, `courseOrder`, `typeOrder`, `typeLabel`, `coursesInDevelopment` — for every rendered view, search, and the footer date. Search (`searchableText()`) matches title, course, type label, section numbers, `sectionLabel`, and Standard/Blended subtype — not just title+course. |
| `js/about.js` | Nothing — doesn't load `js/data.js` at all. `about.html`'s content (bio, course list) is hand-written static markup, not rendered from `items`. |

### Data duplicated across files (must be kept in sync)
Several values (type keys, the bio paragraph, the course list, the footer date, header/menu/footer
markup, `toggleMobileMenu()`, palette hexes) are hand-copied across two or more files instead of
being computed from one source. Full list with specifics: see
[.claude/rules/wiring.md](.claude/rules/wiring.md#data-duplicated-across-files-must-be-kept-in-sync).

---

## 4. Cross-File Dependencies

Rules for how the site's files are paired, linked, and kept in sync with each other — script load
order, the `index.html`→`browse.html` hash routes, the DOM contract between `browse.html` and
`js/app.js`, the mobile menu overlay, sidebar alignment, course-carousel headers, the
in-development course lock, inline `onclick` handlers, asset references, and the full list of data
duplicated across files — have moved to
[.claude/rules/wiring.md](.claude/rules/wiring.md). Load that file before making any change that
touches more than one file's wiring to another.

---

## 5. Build & Deploy

- **No build step.** Files are served exactly as committed. No bundler, transpiler, minifier,
  preprocessor, or package manager.
- **Remote:** `https://github.com/ProfKyleKnee/Course-Materials.git` (`origin`).
- **Serving path:** the site is a GitHub Pages *project* site served from the `/Course-Materials/`
  subpath. Comments at the top of all three HTML files state this explicitly and note that a
  leading `/` on any href would break it. The Pages source branch/folder is a repository setting
  and is not recorded anywhere in the repo.
- **No GitHub Actions.** There is no `.github/` directory on any branch — no workflows, no CI, no
  linting, no deploy action.
- **No dates-file automation.** No script or action generates a dates/manifest file. The
  "last updated" values come from two places, both manual or client-side: the hardcoded strings in
  `index.html` and `about.html`, and `js/app.js:642`, which computes the newest `items[].updated`
  at page load for `browse.html`.
- **No other automation** of any kind (no hooks, no cron, no submodules, no LFS).

### PR workflow
Changes land via feature branches merged into `main` through a pull request — never a direct push
or local merge to `main`. `main` currently reflects the full home-page redesign and `about.html`
addition (branches `adjusting-home-page` and `Modify-Home` have both merged in and been deleted).

---

## 6. Code Conventions In Use

Indentation, CSS style, class naming, JavaScript style, comment style, and HTML style rules for
this repo have moved to [.claude/rules/code-style.md](.claude/rules/code-style.md). Load that file
before writing or editing any HTML/CSS/JS here.

---

## 7. Applets

Interactive teaching tools (Calc 1–3 React apps), added on the `First-Applet` branch (not yet
merged to `main`) and living under `Applets/`. Full rules — folder structure, per-applet spec.md
logs, the build model (including the pinned-three.js-version gotcha for Partial Derivatives), the
shared gradient-banner header pattern, and the full-viewport layout contract — have moved to
[.claude/rules/applets.md](.claude/rules/applets.md). Load that file before doing any applet
work (building, migrating, or rebundling one, or editing its header/layout). For how an applet
gets wired into `js/data.js`'s `items[]`, see
[.claude/rules/wiring.md](.claude/rules/wiring.md#wiring-an-applet-into-the-main-site) instead.
