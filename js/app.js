  // Site data (items, courseOrder, typeOrder, typeLabel) lives in js/data.js, which
  // browse.html loads immediately before this file.

  const fileTypeLabel = { Applet: "Interactive", Worksheet: "PDF", LectureGuideNotes: "PDF", LectureVideo: "Video" };

  const typeDescription = {
    Applet: "Interactive tools you can drag, adjust, and explore.",
    Worksheet: "Practice problems, in both Standard and Advanced versions.",
    LectureGuideNotes: "Written guides and notes covering key concepts.",
    LectureVideo: "Recorded walkthroughs of important topics."
  };

  const bioText = "Kyle Knee is a mathematics professor in the Mathematics Department at Harper College in Palatine, IL, where he has taught for over a decade. He teaches primarily across the Calculus sequence, along with Statistics, Precalculus, Linear Algebra, and Discrete Mathematics. He holds a Master's in the Teaching of Mathematics from the University of Illinois and built this site to bring his interactive applets, lecture materials, and practice worksheets together in one place — for his own students and anyone else who finds them useful.";

  const videosSidebarText = "All of Kyle's recorded lecture walkthroughs live on one YouTube channel, organized into a playlist per course. Section-level links throughout this site jump straight to the relevant playlist — visit the full channel to browse everything in one place.";
  const youtubeChannelUrl = "https://www.youtube.com/@profKyleKnee";

  // ---------- v17: sidebar copy for the Worksheets and Lecture Guides/Notes browse pages ----------
  const worksheetsOrgText = "Worksheets are grouped by course and unit. Use the Standard / Advanced switch to choose which set you see.";
  const worksheetsUseText = "Worksheets are meant for independent practice after each section, with problems ranging from foundational to more challenging. Advanced (Blended/Honors) worksheets go a step further with deeper, more complex problems — these are intended for in-class group work under teacher supervision, rather than independent practice.";
  const guidesOrgText = "Lecture guides and notes are grouped by course and unit.";
  const guidesUseText = "The Lecture Guide is the skeleton version brought to class — theorems to notate rather than copy, problems to work through rather than read, diagrams to label as the lesson unfolds. It's the version taught from directly, marked up live so students can do the same on their own copy. The Lecture Notes are a completed version of that same guide, sometimes containing additional details beyond what's covered in class. The goal is to keep focus on understanding the ideas in the moment rather than transcribing — the guide provides structure during class, the notes provide the finished record.";

  // v23: one sentence per course (was a blurb plus separate Topics and Who it's for lines), shown
  // under the course title on its landing page and on its Course Materials directory card.
  const courseInfo = {
    "Calculus I": { blurb: "Limits, derivatives, related rates, optimization, and an introduction to integrals, with an emphasis on graphical and real-world interpretation." },
    "Calculus II": { blurb: "Integration techniques and their applications, sequences and series, power series, and parametric and polar curves." },
    "Calculus III": { blurb: "Multivariable calculus: vectors and 3D space, vector-valued functions, partial derivatives, multiple integrals, and vector calculus." },
    "Precalculus": { blurb: "Functions, polynomials, exponential and logarithmic functions, and trigonometry: the algebra and trig needed before starting calculus." },
    "Statistics": { blurb: "Introductory statistics: descriptive statistics, probability and distributions, confidence intervals, and hypothesis testing." },
    "Linear Algebra": { blurb: "Matrix operations, vector spaces, linear transformations, and eigenvalues and eigenvectors, with an eye toward applications." },
    "Discrete": { blurb: "Logic and proof techniques, set theory, combinatorics, and graph theory: the discrete structures used throughout computer science and mathematics." },
  };

  // ---------- course directory symbols: the same per-course glyph shorthand a student would
  // recognize from the course itself, used as a badge on each course-directory-card. size is
  // tuned per-symbol so visually heavier/wider glyphs (e.g. "sin(θ)") don't overpower the badge. ----------
  const courseSymbol = {
    "Precalculus": { text: "sin(θ)", size: "15px" },
    "Calculus I": { text: "lim", size: "16px" },
    "Calculus II": { text: "Σ", size: "24px" },
    "Calculus III": { text: "∭", size: "20px" },
    "Linear Algebra": { text: "λ", size: "24px" },
    "Discrete": { text: "∀", size: "22px" },
    "Statistics": { text: "%", size: "24px" },
  };

  // ---------- coursesInDevelopment lives in js/data.js (shared with js/home.js's hero stat
  // count). Here it drives the caution-tape overlay across the course badge plus an "In
  // Development" pill next to the title, everywhere that badge/title pair is rendered (course
  // directory card, course landing page, course+type header), and locks the directory card
  // against navigation. Remove a course from that list once its real catalog replaces the
  // placeholder items. ----------
  function isInDevelopment(course) { return coursesInDevelopment.includes(course); }
  function devTapeHTML(course) { return isInDevelopment(course) ? '<span class="caution-tape"></span>' : ''; }
  function devPillHTML(course) { return isInDevelopment(course) ? '<span class="in-dev-pill">In Development</span>' : ''; }

  const typeIconSVG = {
    Applet: `<svg viewBox="-1 -1 27 26">
      <line x1="4" y1="21" x2="4" y2="3"/><line x1="4" y1="21" x2="4" y2="23" stroke-width="1.3"/>
      <line x1="2" y1="19" x2="22" y2="19"/><line x1="4" y1="19" x2="2" y2="19" stroke-width="1.3"/>
      <g transform="translate(1,-1.5)">
        <path d="M4.5 17.5C6 11 8 8.5 9.5 8.5S13 11 13.5 13.5 16 18.5 17.5 18.5 20 15 21 9.5"/>
        <circle cx="21" cy="9.5" r="1.05" fill="var(--accent)" stroke="none"/>
        <circle cx="21" cy="9.5" r="2.4" opacity="0.45"/>
        <circle cx="21" cy="9.5" r="3.8" opacity="0.22"/>
      </g></svg>`,
    Worksheet: `<svg viewBox="0 0 24 24"><path d="M5 3h11l3 3v15H5z"/><path d="M16 3v3h3"/><line x1="8" y1="9" x2="15" y2="9"/><line x1="8" y1="12" x2="12" y2="12"/><path d="M9 15l5-5 2 2-5 5-2.5 0.5z"/></svg>`,
    LectureGuideNotes: `<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="4" y1="7" x2="7" y2="7" stroke-width="2.4"/><line x1="4" y1="11" x2="7" y2="11" stroke-width="2.4"/><line x1="4" y1="15" x2="7" y2="15" stroke-width="2.4"/><line x1="10" y1="7" x2="17" y2="7"/><line x1="10" y1="11" x2="17" y2="11"/><line x1="10" y1="15" x2="15" y2="15"/></svg>`,
    LectureVideo: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M10 8l5 2.5L10 13z" fill="var(--accent)" stroke="none"/><path d="M8 20h8M12 17v3"/></svg>`
  };
  const folderIcon = `<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>`;
  const chevronLeftSVG = `<svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>`;
  const chevronRightSVG = `<svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>`;

  let state = { level: 'courseMaterials' };

  // ---------- v16: History API — proper back/forward support ----------
  function statePath(s) {
    if (!s) return '/';
    if (s.level === 'courseMaterials') return '/course-materials';
    if (s.level === 'typeBrowse') {
      const friendlySlug = { Applet: 'applets', LectureVideo: 'lecture-videos', Worksheet: 'worksheets', LectureGuideNotes: 'lecture-guides-notes' };
      return '/' + (friendlySlug[s.type] || s.type.toLowerCase());
    }
    if (s.level === 'tier2') {
      if (s.entry !== 'course') return `/type/${s.type}`;
      return `/course-materials/${slug(s.course)}` + (s.view === 'type' ? '/types' : '');
    }
    if (s.level === 'section') return `/course-materials/${slug(s.course)}/section-${s.key}`;
    if (s.level === 'tier3') {
      let base = s.entry === 'course' ? `/course-materials/${slug(s.course)}/${s.type}` : `/type/${s.type}/${slug(s.course)}`;
      if (s.isolatedUnit) base += `/unit-${s.isolatedUnit}`;
      return base;
    }
    return '/';
  }
  function navigate(newState, push) {
    if (push === undefined) push = true;
    // Arriving at a different page starts with every unit/resource section on a type page
    // collapsed. The same page re-navigating (e.g. the worksheet Standard/Blended filter, which has
    // the same path) keeps whatever the visitor had open.
    if (statePath(newState) !== statePath(state)) { unitSectionOpen.clear(); delete newState.openUnits; }
    state = newState;
    if (push) {
      try { history.pushState(state, '', '#' + statePath(state)); } catch (e) { /* ignore in restricted contexts */ }
    }
    trackPageview();
    render();
  }
  // Back/forward restores the open/closed sections that history entry had (saved onto the entry by
  // persistUnitSections() whenever a section is toggled), instead of starting collapsed.
  window.addEventListener('popstate', function (e) {
    state = e.state || { level: 'courseMaterials' };
    unitSectionOpen.clear();
    Object.entries(state.openUnits || {}).forEach(([k, v]) => unitSectionOpen.set(k, v));
    trackPageview();
    render();
  });

  // ---------- Analytics (GoatCounter, loaded by a <script> tag in each HTML file) ----------
  // GoatCounter only counts the real page load on its own, so in-app route changes are reported
  // by hand. Every call is guarded so the site works normally if the script is blocked or offline.
  function gcCount(data) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count(data); } catch (e) { /* analytics must never break the site */ }
  }
  function trackPageview() {
    gcCount({ path: 'browse' + statePath(state), title: document.title });
  }
  window.trackDownload = function (path) {
    gcCount({ path: 'download/' + path, title: 'Download: ' + path, event: true });
  };
  // One delegated listener covers every file/playlist link and applet card, however they were rendered.
  document.addEventListener('click', function (e) {
    const a = e.target.closest && e.target.closest('a.file-link, a.sp-btn, a.applet-card');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    let path = decodeURI(href);
    if (a.classList.contains('applet-card')) path = 'applet/' + path;
    window.trackDownload(path.replace(/^Course Materials\//, ''));
  });

  function sectionCompare(a, b) {
    const pa = ((a.sections && a.sections[0]) || '').split('.').map(Number);
    const pb = ((b.sections && b.sections[0]) || '').split('.').map(Number);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const na = pa[i] || 0, nb = pb[i] || 0;
      if (na !== nb) return na - nb;
    }
    return 0;
  }

  // Calc 2's Chapters 4 (Power Series) and 5 (Parametric & Polar) are one pedagogical unit
  // (Unit 4) in the Blended Sessions folder structure (Course Materials/Calc 2/Blended
  // Sessions/Unit 4/ holds both 4.x and 5.x worksheets) -- unlike Calc 1's overrides below, this
  // is a real grouping merge, not just a display-label renumbering, so it lives in unitOf() itself
  // and folds every Chapter 5 item into the Chapter 4 carousel/label on Calc II's Applets/
  // Worksheets/Lecture Guides/Lecture Videos pages.
  const unitMergeOverrides = {
    'Calculus II': { '5': '4' },
  };
  function unitOf(item) {
    const s = (item.sections && item.sections[0]) || '0';
    const chapter = s.split('.')[0] || '0';
    const merge = unitMergeOverrides[item.course];
    return (merge && merge[chapter]) || chapter;
  }

  // Calc 1's textbook chapters (2-5) don't line up with its pedagogical unit numbers (1-4) --
  // Chapter 1 has no unit of its own (just the Graphs To Know resource), so Unit 1 starts at
  // Chapter 2. This maps the raw chapter number (unitOf's return value) to the number shown to
  // students; grouping/filtering still keys off the raw chapter number everywhere else.
  const unitLabelOverrides = {
    'Calculus I': { '2': '1', '3': '2', '4': '3', '5': '4' },
  };
  function unitLabel(course, u) {
    const overrides = unitLabelOverrides[course];
    return (overrides && overrides[u]) || u;
  }

  // ---------- v21: unit titles for the browse-by-topic view and the unit pages. Keyed by the same raw
  // unitOf() value the grouping uses (so Calc I is keyed by chapter 2-5, Calc II's merged Unit 4 by
  // '4'). Every title is the chapter folder name under Course Materials/<Course>/Notes/ — keep the
  // two in sync when a folder is renamed. ----------
  const unitTitles = {
    'Calculus I': { '2': 'Limits', '3': 'Derivatives', '4': 'Applications of Derivatives', '5': 'Integration' },
    'Calculus II': { '1': 'Applications of Integrals', '2': 'Integration Techniques', '3': 'Infinite Series', '4': 'Power Series; Polar & Parametric Curves & Conics' },
    'Calculus III': { '1': 'Three-Dimensional Space; Vectors', '2': 'Vector-Valued Functions', '3': 'Partial Derivatives', '4': 'Multiple Integrals', '5': 'Topics In Vector Calculus' },
  };
  function unitTitle(course, u) {
    return (unitTitles[course] && unitTitles[course][u]) || '';
  }
  // Raw unit keys (unitOf values) a course has real, non-resource items in, in numeric order.
  function courseUnitKeys(course) {
    return [...new Set(items.filter(i => i.course === course && !i.resource).map(unitOf))]
      .sort((a, b) => Number(a) - Number(b));
  }
  // The URL carries the number students actually see ("unit-1" for Calc I's Chapter 2), so a
  // route's label has to be mapped back to the raw key the rest of the code groups by.
  function unitFromLabel(course, label) {
    return courseUnitKeys(course).find(u => unitLabel(course, u) === label) || null;
  }

  const RECENT_WINDOW_DAYS = 30;
  function isRecentlyUpdated(dateStr) {
    const updated = new Date(dateStr + 'T00:00:00');
    const now = new Date();
    const diffDays = (now - updated) / (1000 * 60 * 60 * 24);
    return diffDays >= 0 && diffDays <= RECENT_WINDOW_DAYS;
  }
  function recentBadgeHTML(dateStr) {
    return isRecentlyUpdated(dateStr)
      ? `<span class="recent-badge" title="Updated ${formatDate(dateStr)}"><span class="dot-ico"></span>Recently Updated</span>`
      : '';
  }

  // #mobile-menu overlays the page (see .mobile-menu in css/styles.css) rather than sitting in
  // normal flow, so its top has to be set to the banner's actual rendered height right before
  // it opens — that height isn't a fixed number (brand text can wrap differently).
  function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (!menu.classList.contains('open')) {
      menu.style.top = (document.querySelector('.c-topline').offsetHeight + document.querySelector('.c-banner').offsetHeight) + 'px';
    }
    menu.classList.toggle('open');
  }
  function closeMobileMenu() { document.getElementById('mobile-menu').classList.remove('open'); }
  // Now that the menu overlays the page instead of pushing it down, a tap anywhere outside it
  // (or the hamburger, which has its own toggle) closes it — otherwise it'd stay floating over
  // content the user is trying to interact with.
  document.addEventListener('click', (e) => {
    const menu = document.getElementById('mobile-menu');
    if (!menu.classList.contains('open')) return;
    if (menu.contains(e.target) || e.target.closest('.hamburger')) return;
    closeMobileMenu();
  });

  function clearNav() { document.querySelectorAll('.nav-pill').forEach(n => n.classList.remove('current')); }
  function setCurrentNav(id) { const el = document.getElementById(id); if (el) el.classList.add('current'); }

  function updateNavHighlight() {
    clearNav();
    if (state.level === 'typeBrowse' && state.type === 'Applet') { setCurrentNav('nav-applets'); return; }
    if (state.level === 'typeBrowse' && state.type === 'LectureVideo') { setCurrentNav('nav-videos'); return; }
    if (state.level === 'courseMaterials') { setCurrentNav('nav-coursematerials'); return; }
    if (['tier2', 'tier3'].includes(state.level) && state.entry === 'course') { setCurrentNav('nav-coursematerials'); return; }
    if (state.level === 'section') { setCurrentNav('nav-coursematerials'); return; }
  }

  function goToCourseMaterials() { navigate({ level: 'courseMaterials' }); }

  // ---------- v23: a course's landing page opens on "Browse by topic" (the unit accordions) every
  // time — it's the page a Blackboard link points at, so it no longer remembers the last choice.
  // "Browse by type" (the four type tiles) lives at .../types. openUnit/openGroup say which unit
  // accordion, and which split-section group inside it, is open. ----------
  function enterCourse(course, openUnit, openGroup) {
    navigate({ level: 'tier2', entry: 'course', course, view: 'topic', openUnit: openUnit || null, openGroup: openGroup || null });
  }
  // Called by the sliding toggle once its thumb has finished moving (see pickSeg).
  function setLandingView(k) {
    navigate({ level: 'tier2', entry: 'course', course: state.course, view: k ? 'type' : 'topic' });
  }

  // ---------- v17: all four material types now open the same course-carousel browse page ----------
  // (previously Worksheet/LectureGuideNotes routed to the old tier2 folder-tile page instead)
  function enterType(type) {
    navigate({ level: 'typeBrowse', type });
  }

  function openTier3(entry, courseVal, typeVal) {
    navigate({ level: 'tier3', entry, course: courseVal, type: typeVal, isolatedUnit: null, subtypeFilter: null });
  }

  // ---------- v23: worksheet Standard / Blended/Honors switch on a course's Worksheets page. Called by
  // the sliding toggle once its thumb has finished moving; the same path re-renders in place, so
  // open unit sections stay open. ----------
  function setSubtypeFilter(k) {
    navigate(Object.assign({}, state, { subtypeFilter: k ? 'Blended' : 'Standard' }));
  }

  // v23: there's no item detail page anymore. An item opens the section page it belongs to, with
  // its card highlighted; applets still launch directly.
  function openDetail(id) {
    const item = items.find(i => i.id === id);
    if (!item) return;
    if (item.type === 'Applet') { launchApplet(id); return; }
    const key = itemHomeKey(item);
    if (!key) { enterCourse(item.course); return; }
    openSection(item.course, key, id);
  }
  function openSection(course, key, highlight) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    navigate({ level: 'section', course, key, highlight: highlight || null });
  }

  // ---------- v17: placeholder URLs (still just '#' throughout the dummy dataset) no longer
  // do anything when clicked — no more falling through to a blank tab or the homepage ----------
  function launchApplet(id) {
    const item = items.find(i => i.id === id);
    if (!item) return;
    if (!item.launchUrl || item.launchUrl === '#') return; // no-op: applet not yet linked
    window.location.href = appletHref(item); // same tab, so the browser back button returns here
  }

  // v24: an applet opened from a course page (a section page, a course's Applets page) gets told where
  // it came from, so its banner's back link returns there instead of to All Applets. The page path and
  // a short label ride along as ?from=...&fromLabel=..., read by Applets/shared/applet-back.js. From
  // the top-level Applets page nothing is added and the link stays "All Applets".
  function appletBackInfo() {
    if (state.level === 'section') {
      const p = sectionPage(state.course, state.key);
      return { path: statePath(state), label: p && p.num ? 'Section ' + p.num : (p ? p.title : state.course) };
    }
    if (state.level === 'tier3') return { path: statePath(state), label: state.course + ' ' + typeLabel[state.type] };
    if (state.level === 'tier2' && state.entry === 'course') return { path: statePath(state), label: state.course };
    return null;
  }
  function appletHref(a) {
    const back = appletBackInfo();
    if (!back) return a.launchUrl;
    return a.launchUrl + '?from=' + encodeURIComponent(back.path) + '&fromLabel=' + encodeURIComponent(back.label);
  }

  // Renders a file/playlist link. Real URLs render as a normal working link.
  // Placeholder URLs ('#' or empty) render as a grayed-out, inert control with a tooltip
  // instead of a live link — so clicking genuinely does nothing rather than misbehaving.
  function fileLinkHTML(url, label, opts) {
    opts = opts || {};
    const isPlaceholder = !url || url === '#';
    if (isPlaceholder) {
      return `<span class="tooltip-wrap">
        <span class="file-link disabled" aria-disabled="true">${label}</span>
        <span class="tooltip-bubble">${opts.tooltip || 'File not yet uploaded'}</span>
      </span>`;
    }
    const targetAttr = opts.download ? ' download' : (opts.newTab ? ` target="_blank" rel="noopener"` : '');
    return `<a class="file-link" href="${url}"${targetAttr}>${label}</a>`;
  }

  function slug(course) { return course.replace(/\s+/g, ''); }

  // ---------- v18: shared title-block markup for single-material-type pages (typeBrowse + tier3).
  // Applets (no sidebar) keeps a one-line tagline here; the other three drop it since their sidebar
  // already covers the same ground. ----------
  const appletTagline = "Interactive tools to drag, adjust, and explore.";
  const videoTagline = "Recorded walkthroughs of each section, organized by course.";
  const worksheetTagline = "Practice sets for each section, with full solutions, in Standard and Advanced versions.";
  const guideTagline = "Fill-in lecture guides for each section, with completed notes to check your work.";
  // courseVal is only passed on the course+type (tier3) page: it swaps the badge from the
  // material-type icon to the course symbol, since the type icon is already shown in the sidebar
  // (sidebarContentForType) right next to this title — showing it twice was redundant. The
  // top-level typeBrowse page (no single course) keeps the type icon, since there's no sidebar
  // redundancy there — its sidebar covers the type, not a specific course.
  // v22: every page title (Course Materials, typeBrowse, course landing, tier3) is now the same white
  // header card — badge, title, an optional one-line tagline, and optional count chips — built by
  // pageHeaderHTML() so the pages can't drift apart. chips is an array of short strings.
  // extra is optional HTML shown inside the same card under a hairline divider (the course
  // landing page puts its blurb/topics/audience there so title and description read as one block).
  // centered: the badge is vertically centered on the title itself (course pages) instead of its top
  // lining up with the top of the title's capitals (every other page) — see .page-header-centered.
  function pageHeaderHTML({ badge, badgeClass = '', title, tagline = '', chips = [], extra = '', centered = false }) {
    return `<div class="page-header${centered ? ' page-header-centered' : ''}">
      ${crumbHTML()}
      <div class="title-row">
        <div class="title-icon-badge${badgeClass}">${badge}</div>
        <div class="page-header-text">
          <div class="page-title">${title}</div>
          ${tagline ? `<div class="page-tagline">${tagline}</div>` : ''}
          ${chips.length ? `<div class="page-chips">${chips.map(c => `<span class="page-chip">${c}</span>`).join('')}</div>` : ''}
        </div>
      </div>
      ${extra}
    </div>`;
  }
  // The header lives in #page-header (above .page-shell in browse.html), not in #page, so it can run
  // full width. render() clears it first, so pages without a header (unit, detail) get none.
  // A re-render of the same page (the worksheet Standard/Blended filter navigates to the same path)
  // leaves the header alone — no DOM rewrite and no badge intro replay, since nothing about the
  // title area changed. Only arriving at a different page (or after a page with no header) plays it.
  let lastHeaderPath = null;
  let lastHeaderHTML = '';
  function setPageHeader(html) {
    const el = document.getElementById('page-header');
    if (!html) { el.innerHTML = ''; lastHeaderPath = null; lastHeaderHTML = ''; return; }
    // The course landing page's Browse by topic / Browse by type toggle only adds or drops a
    // trailing /types, and the title area is the same either way, so it counts as the same page.
    const path = statePath(state).replace(/\/types$/, '');
    if (path === lastHeaderPath) {
      if (html !== lastHeaderHTML) { el.innerHTML = html; lastHeaderHTML = html; }  // changed content, no replay
      return;
    }
    el.innerHTML = html;
    lastHeaderPath = path;
    lastHeaderHTML = html;
    playBadgeIntro();
  }
  // Every title badge plays one short intro each time its page header renders: the Course Materials
  // stack shuffles, other type icons draw themselves in, and course glyphs pop in. Skipped for
  // prefers-reduced-motion. See the badge-draw / badge-pop keyframes in css/styles.css.
  function playBadgeIntro() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const badge = document.querySelector('#page-header .title-icon-badge');
    if (!badge) return;
    const stack = badge.querySelector('.course-stack-svg');
    if (stack) { playStackShuffle(stack); return; }
    const svg = badge.querySelector('svg');
    let cls = svg ? 'badge-intro-draw' : 'badge-intro-pop';
    let ms = 1500;
    if (svg && svg.querySelector('.ripple-ring')) { cls = 'badge-intro-ripple'; ms = 4000; }       // home Applets ripple
    else if (svg && svg.querySelector('.video-play')) { cls = 'badge-intro-video'; ms = 4500; }    // home Lecture Videos cycle
    else if (svg) svg.querySelectorAll('path, line, circle, rect, polyline, polygon, ellipse').forEach(el => el.setAttribute('pathLength', '1'));
    badge.classList.add(cls);
    setTimeout(() => badge.classList.remove(cls), ms);
  }
  // One-time shuffle of the Course Materials title badge's 3-card stack: the same single step
  // js/home.js runs on hover (front card swings out, recedes behind the stack, wipes left into the
  // back slot), a moment after the page renders. The 432/960 timers mirror the course-card-cycle
  // animation in css/styles.css, same as home.js mirrors home.css.
  function playStackShuffle(svg) {
    setTimeout(() => {
      const leaving = svg.querySelector('.pos-front');
      const mid = svg.querySelector('.pos-mid');
      const back = svg.querySelector('.pos-back');
      if (!leaving || !mid || !back) return;
      leaving.classList.replace('pos-front', 'pos-back');
      mid.classList.replace('pos-mid', 'pos-front');
      back.classList.replace('pos-back', 'pos-mid');
      // leaving card painted last so its swing reads as the top card moving...
      svg.appendChild(back); svg.appendChild(mid); svg.appendChild(leaving);
      leaving.classList.add('cycling', 'on-top');
      // ...then lifted back under the other two at the "moves back" beat (moving the idle cards
      // up rather than the leaving card down, so its running animation isn't cancelled)
      setTimeout(() => { leaving.classList.remove('on-top'); svg.appendChild(back); svg.appendChild(mid); }, 432);
      setTimeout(() => { leaving.classList.remove('cycling', 'on-top'); }, 960);
    }, 500);
  }
  // The Applets and Lecture Videos page badges use the same artwork as their home-page spotlight
  // cards (index.html), so the intro animation in css/styles.css can be the home page's own
  // ripple / play-scribble cycle. Other types fall back to typeIconSVG.
  const homeBadgeSVG = {
    Applet: `<svg viewBox="-1 -1 27 26">
      <line x1="4" y1="21" x2="4" y2="3"/><line x1="2" y1="19" x2="22" y2="19"/><path d="M4.5 17.5C6 11 8 8.5 9.5 8.5S13 11 13.5 13.5 16 18.5 17.5 18.5 20 15 21 9.5"/>
      <circle class="ripple-halo" cx="21" cy="9.5" r="4.5"/>
      <circle class="ripple-halo ripple-halo-outer" cx="21" cy="9.5" r="7"/>
      <circle class="ripple-dot" cx="21" cy="9.5" r="0.9"/>
      <circle class="ripple-ring" cx="21" cy="9.5" r="3"/>
      <circle class="ripple-ring delay1" cx="21" cy="9.5" r="3"/>
    </svg>`,
    LectureVideo: `<svg viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="13" rx="2"/>
      <path d="M8 20h8M12 17v3"/>
      <path class="video-play" d="M10 8l5 2.5L10 13z" fill="var(--accent)" stroke="none"/>
      <path class="video-scribble" d="M5.5 14 Q 7 8.5 9 11.5 T 12.5 8.5 T 16 9 T 19 12.5" fill="none" stroke="var(--accent)" stroke-width="1.1"/>
      <rect class="video-progress-track" x="4.5" y="15.3" width="15" height="1.3" rx="0.65" fill="var(--soft)" stroke="none"/>
      <rect class="video-progress-bar" x="4.5" y="15.3" width="0" height="1.3" rx="0.65" fill="var(--accent)" stroke="none"/>
    </svg>`
  };
  function titleBlockHTML(type, titleText, courseVal, chips) {
    const sym = courseVal && courseSymbol[courseVal];
    const badgeContent = sym ? `<span style="font-size:${sym.size};">${sym.text}</span>` : (homeBadgeSVG[type] || typeIconSVG[type]);
    return pageHeaderHTML({
      badge: badgeContent + (courseVal ? devTapeHTML(courseVal) : ''),
      badgeClass: courseVal ? ' badge-dev-wrap' : '',
      centered: !!courseVal,
      title: titleText + (courseVal ? devPillHTML(courseVal) : ''),
      tagline: { Applet: appletTagline, LectureVideo: videoTagline, Worksheet: worksheetTagline, LectureGuideNotes: guideTagline }[type] || '',
      chips
    });
  }

  // ---------- v18: cycling accent palette for per-unit card/header color on Tier 3 pages ----------
  const unitAccentPalette = ['#6478D6', '#3F9C82', '#B8862F', '#B15FA8', '#4A90A4'];
  function unitColorMap(units) {
    const map = {};
    units.forEach((u, idx) => { map[u] = unitAccentPalette[idx % unitAccentPalette.length]; });
    return map;
  }

  function crumbHTML() {
    const parts = [`<span class="crumb" onclick="window.location.href='index.html'">Home</span>`];

    if (state.level === 'courseMaterials') {
      parts.push(`<span class="sep">/</span><span class="current-crumb">Course Materials</span>`);
    }
    if (state.level === 'typeBrowse') {
      const label = state.type === 'Applet' ? 'Applets' : typeLabel[state.type];
      parts.push(`<span class="sep">/</span><span class="current-crumb">${label}</span>`);
    }
    if (state.level === 'tier2') {
      if (state.entry === 'course') {
        parts.push(`<span class="sep">/</span><span class="crumb" onclick="goToCourseMaterials()">Course Materials</span>`);
        parts.push(`<span class="sep">/</span><span class="current-crumb">${state.course}</span>`);
      } else {
        parts.push(`<span class="sep">/</span><span class="current-crumb">${typeLabel[state.type]}</span>`);
      }
    }
    if (state.level === 'tier3') {
      if (state.entry === 'course') {
        parts.push(`<span class="sep">/</span><span class="crumb" onclick="goToCourseMaterials()">Course Materials</span>`);
        parts.push(`<span class="sep">/</span><span class="crumb" onclick="enterCourse('${state.course}')">${state.course}</span>`);
        parts.push(`<span class="sep">/</span><span class="current-crumb">${typeLabel[state.type]}</span>`);
      } else {
        parts.push(`<span class="sep">/</span><span class="crumb" onclick="enterType('${state.type}')">${typeLabel[state.type]}</span>`);
        parts.push(`<span class="sep">/</span><span class="current-crumb">${state.course}</span>`);
      }
      if (state.isolatedUnit) {
        parts.push(`<span class="sep">/</span><span class="current-crumb">Unit ${unitLabel(state.course, state.isolatedUnit)}</span>`);
      }
    }
    // A section page's unit crumb goes back to the course page with that unit (and the section's
    // group, if it's a split section) already open.
    if (state.level === 'section') {
      const page = sectionPage(state.course, state.key);
      parts.push(`<span class="sep">/</span><span class="crumb" onclick="goToCourseMaterials()">Course Materials</span>`);
      parts.push(`<span class="sep">/</span><span class="crumb" onclick="enterCourse('${state.course}')">${state.course}</span>`);
      if (page && page.unit !== 'resources') {
        parts.push(`<span class="sep">/</span><span class="crumb" onclick="enterCourse('${state.course}','${page.unit}','${page.group || ''}')">Unit ${unitLabel(state.course, page.unit)}</span>`);
      }
      parts.push(`<span class="sep">/</span><span class="current-crumb">${page ? pageShortLabel(page) : ''}</span>`);
    }
    return `<div class="breadcrumb">${parts.join('')}</div>`;
  }

  // ---------- tileType is an opt-in escape hatch from the generic curve+dot tile below, for an
  // applet whose card should preview what it actually does rather than a generic mini-graph.
  // Only 'paraboloid' exists so far (Quadric Surfaces) — add a new case here (and a matching CSS
  // block) for any future applet that warrants the same treatment. ----------
  function tileSVG(a) {
    if (a.tileType === 'paraboloid') return paraboloidTileSVG();
    if (a.tileType === 'partialDerivatives') return partialDerivTileSVG();
    if (a.tileType === 'dotProduct') return dpTileSVG();
    if (a.tileType === 'polarRose') return prTileSVG();
    if (a.tileType === 'taylorSeries') return tsTileSVG();
    if (a.tileType === 'curveSketch') return csTileSVG();
    if (a.tileType === 'newtonTangent') return nmTileSVG();
    if (a.tileType === 'riemannSum') return rsTileSVG();
    if (a.tileType === 'secantTangent') return stTileSVG();
    if (a.tileType === 'lagrangeLevel') return lgTileSVG();
    if (a.tileType === 'relatedRates') return rrTileSVG();
    const curve = a.curve || 'M14,50 C34,20 56,45 74,25 S 100,45 118,20';
    return `<svg viewBox="0 0 130 66">
      <line class="axis-line" x1="8" y1="58" x2="8" y2="4"/>
      <line class="axis-line" x1="4" y1="58" x2="126" y2="58"/>
      <path class="curve-path" d="${curve}"/>
      <circle class="ring ring1" cx="118" cy="26" r="2.5"/>
      <circle class="ring ring2" cx="118" cy="26" r="2.5"/>
      <circle class="dot" r="3" style="offset-path: path('${curve}');"/>
    </svg>`;
  }

  // ---------- Quadric Surfaces card tile: real 3D wireframe, not a hand-faked 2D icon ----------
  // qsProject() is the same rotate-then-tilt formula as project() in
  // Applets/Calc 3/Quadric Surfaces/app.jsx (swap x/y, rotate by a fixed azimuth, tilt by a fixed
  // elevation, drop the depth-sorted axis) -- ported here so the tile is built from actual 3D math
  // instead of guessed 2D curves. Camera angle is fixed at load time (QS_THETA/QS_PHI below); the
  // rim, body outline, back-rim, and all three axes are computed from it once and never change.
  // Rotation is instead sold by three interior meridian "ribs", each spun live around the surface's
  // own azimuthal angle (see qsStartSpin below) -- since the camera never moves, the axes and outer
  // silhouette stay completely still while only the mesh visibly turns, same as spinning a physical
  // bowl in place rather than orbiting a camera around it.
  //
  // The camera tilt here (QS_THETA=0.5, QS_PHI=-0.45) is deliberately NOT the applet's own default
  // (theta:0.541, phi:-0.065) -- that tilt is nearly edge-on and reads fine at the applet's full
  // size (where per-face mesh shading carries the 3D read), but projects the rim almost flat at a
  // 50px icon with only line art to work with. QS_PHI is steeper than the applet's own so the
  // opening still reads as open, but shallow enough that the xy-plane still appears close to the
  // line of sight rather than being viewed from nearly overhead (a much steeper phi was tried
  // first and looked too top-down). QS_T/QS_ZLEN/QS_XYLEN mirror the applet's own Elliptic
  // Paraboloid constants (T=2.4 rim radius; z axis drawn a bit past the rim's own height so it
  // visibly pokes through, same idea as the applet's own zAxisLength convention), with the z/x/y
  // axis lengths trimmed down from an earlier, steeper-phi version of this tile -- a shallower phi
  // projects more of each axis's true length onto the screen, so shorter world-space lengths were
  // needed to keep the whole composition (axes + rim) similarly proportioned. All three axes stay
  // visually distinct from one another (a 0 or fully-front-on theta makes two of them project onto
  // the same screen line -- checked numerically before picking 0.5).
  var QS_THETA = 0.5, QS_PHI = -0.45;
  var QS_T = 2.4, QS_ZLEN = 7, QS_XYLEN = 2.4;
  var QS_SCALE = 12.92, QS_OX = 50, QS_OY = 89.4; // world units -> icon px, viewBox "0 0 100 108"

  function qsProject(x, y, z) {
    const tmp = x;
    x = y;
    y = tmp;
    const xr = x * Math.cos(QS_THETA) - y * Math.sin(QS_THETA);
    const yr = x * Math.sin(QS_THETA) + y * Math.cos(QS_THETA);
    const y2 = yr * Math.cos(QS_PHI) - z * Math.sin(QS_PHI);
    const z2 = yr * Math.sin(QS_PHI) + z * Math.cos(QS_PHI);
    return { x: QS_OX + xr * QS_SCALE, y: QS_OY - z2 * QS_SCALE, depth: y2 };
  }
  function qsSurfacePoint(r, th) {
    const u = r * Math.cos(th), v = r * Math.sin(th);
    return qsProject(u, v, u * u + v * v);
  }
  function qsMeridianPoints(th, steps) {
    const pts = [];
    for (let i = 0; i <= steps; i++) pts.push(qsSurfacePoint(QS_T * i / steps, th));
    return pts;
  }
  function qsPathFrom(pts) {
    return 'M' + pts.map((p) => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join('L');
  }
  function qsMeridianPath(th) {
    return qsPathFrom(qsMeridianPoints(th, 7));
  }
  function qsCrossPath(zVal) {
    const r = Math.sqrt(Math.max(0, zVal));
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const th = 2 * Math.PI * i / 40;
      pts.push(qsProject(r * Math.cos(th), r * Math.sin(th), zVal));
    }
    return qsPathFrom(pts) + 'Z';
  }
  // Leftmost/rightmost screen points of the rim -- the two meridians that split it into a
  // near (front) and far (back) arc, i.e. the bowl's own silhouette. Computed once and cached:
  // QS_THETA/QS_PHI/QS_T never change at runtime, so this is always the same answer.
  var qsSilCache = null;
  function qsSilhouette() {
    if (qsSilCache) return qsSilCache;
    let leftTh = 0, rightTh = 0, minX = Infinity, maxX = -Infinity;
    for (let i = 0; i < 360; i++) {
      const th = 2 * Math.PI * i / 360;
      const p = qsSurfacePoint(QS_T, th);
      if (p.x < minX) { minX = p.x; leftTh = th; }
      if (p.x > maxX) { maxX = p.x; rightTh = th; }
    }
    qsSilCache = { left: leftTh, right: rightTh };
    return qsSilCache;
  }
  function qsRimArc(fromTh, toTh, steps) {
    let span = toTh - fromTh;
    while (span <= 0) span += 2 * Math.PI;
    const pts = [];
    for (let i = 0; i <= steps; i++) pts.push(qsSurfacePoint(QS_T, fromTh + span * i / steps));
    return pts;
  }
  function qsAvgDepth(pts) {
    return pts.reduce((s, p) => s + p.depth, 0) / pts.length;
  }
  // Filled body silhouette: the near half of the rim, plus the two silhouette meridians walking
  // down to the vertex and back up -- one continuous closed path, so (unlike an earlier version)
  // there's no separate floating rim shape that can visually disconnect from the walls.
  function qsBodyPath() {
    const { left, right } = qsSilhouette();
    const a = qsRimArc(left, right, 20), b = qsRimArc(right, left, 20);
    const front = qsAvgDepth(a) >= qsAvgDepth(b) ? a : b.slice().reverse();
    const downRight = qsMeridianPoints(right, 6).slice().reverse();
    const upLeft = qsMeridianPoints(left, 6);
    return qsPathFrom(front.concat(downRight.slice(1)).concat(upLeft.slice(1))) + 'Z';
  }
  function qsBackRimPath() {
    const { left, right } = qsSilhouette();
    const a = qsRimArc(left, right, 20), b = qsRimArc(right, left, 20);
    return qsPathFrom(qsAvgDepth(a) < qsAvgDepth(b) ? a : b);
  }
  var QS_RIB_PHASES = [0, 2 * Math.PI / 3, 4 * Math.PI / 3];
  function paraboloidTileSVG() {
    const vertex = qsProject(0, 0, 0), zTop = qsProject(0, 0, QS_ZLEN);
    const xPos = qsProject(QS_XYLEN, 0, 0), xNeg = qsProject(-QS_XYLEN, 0, 0);
    const yPos = qsProject(0, QS_XYLEN, 0), yNeg = qsProject(0, -QS_XYLEN, 0);
    const ribs = QS_RIB_PHASES.map((th) => `<path class="qs-rib" d="${qsMeridianPath(th)}"/>`).join('');
    return `<svg class="qs-tile" viewBox="0 0 100 108">
      <path class="qs-body" d="${qsBodyPath()}"/>
      <path class="qs-back-rim" d="${qsBackRimPath()}"/>
      ${ribs}
      <line class="qs-zaxis" x1="${vertex.x.toFixed(1)}" y1="${vertex.y.toFixed(1)}" x2="${zTop.x.toFixed(1)}" y2="${zTop.y.toFixed(1)}"/>
      <line class="qs-axis" x1="${xNeg.x.toFixed(1)}" y1="${xNeg.y.toFixed(1)}" x2="${xPos.x.toFixed(1)}" y2="${xPos.y.toFixed(1)}"/>
      <line class="qs-axis" x1="${yNeg.x.toFixed(1)}" y1="${yNeg.y.toFixed(1)}" x2="${yPos.x.toFixed(1)}" y2="${yPos.y.toFixed(1)}"/>
      <path class="qs-cross" d="${qsCrossPath(0.15)}"/>
    </svg>`;
  }
  // Live rotation, only while a paraboloid tile's card is hovered: each frame recomputes the three
  // ribs' paths at a slowly advancing phase (qsMeridianPath again -- the exact same function used
  // for the resting frame, just called continuously) and the cross-section's path/opacity, then
  // writes them straight to the DOM. requestAnimationFrame only runs while qsSpins has an entry for
  // that svg, so nothing is computed for cards that aren't being looked at.
  var qsSpins = new Map();
  function qsStartSpin(svg) {
    if (qsSpins.has(svg)) return;
    const ribEls = svg.querySelectorAll('.qs-rib');
    const crossEl = svg.querySelector('.qs-cross');
    const start = performance.now();
    function frame(now) {
      const t = (now - start) / 1000;
      const phase = t * (2 * Math.PI / 9); // one full turn every 9s
      ribEls.forEach((el, i) => el.setAttribute('d', qsMeridianPath(phase + QS_RIB_PHASES[i])));
      const cyclePos = (t % 5.4) / 5.4;
      const sweep = cyclePos < 0.5 ? cyclePos / 0.5 : (1 - cyclePos) / 0.5; // 0 -> 1 -> 0
      const zVal = Math.max(0.15, 5.6 - sweep * 5.3); // near the rim down toward the vertex, and back
      const fade = cyclePos < 0.08 ? cyclePos / 0.08 : cyclePos > 0.92 ? (1 - cyclePos) / 0.08 : 1;
      crossEl.setAttribute('d', qsCrossPath(zVal));
      crossEl.style.opacity = Math.min(1, fade) * 0.9;
      qsSpins.set(svg, requestAnimationFrame(frame));
    }
    qsSpins.set(svg, requestAnimationFrame(frame));
  }
  function qsStopSpin(svg) {
    const id = qsSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    qsSpins.delete(svg);
    svg.querySelectorAll('.qs-rib').forEach((el, i) => el.setAttribute('d', qsMeridianPath(QS_RIB_PHASES[i])));
    const crossEl = svg.querySelector('.qs-cross');
    if (crossEl) crossEl.style.opacity = '';
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.qs-tile');
    if (svg) qsStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.qs-tile');
    if (svg) qsStopSpin(svg);
  });

  // ---------- Partial Derivatives card tile: real wavy-surface mesh + a live tangent line ----------
  // pdProject/pdF/pdFx/PD_Z_SCALE are the exact same camera and surface math as
  // Applets/Calc 3/Partial Derivatives/partial-derivatives.jsx (f, fx, toScene, and the applet's
  // real default camera: position (6.2,4.4,6.2), lookAt (0,0.3,0), fov 38) -- a true perspective
  // projection of that camera, not a guessed 2D curve, same rationale as the Quadric tile above.
  // Unlike Quadric, the mesh itself is shaded (not just outlined): each quad gets a height-based
  // color lerp (SURF_LOW->SURF_HIGH, matching the applet's own vertex-color gradient) times a flat
  // per-face Lambertian factor approximating the applet's real lights (ambient 0.55, key light at
  // (5,9,4) x0.9, fill light at (-6,3,-4) x0.35) -- a flat height-only fill read as too plain at
  // this size, since the surface's actual bumps are extremely shallow relative to the domain.
  var PD_DOMAIN_MIN = -3, PD_DOMAIN_MAX = 3, PD_SEG = 19, PD_Z_SCALE = 1.6;
  var PD_CAM_POS = [6.2, 4.4, 6.2], PD_CAM_TARGET = [0, 0.3, 0], PD_FOV_DEG = 38;
  var PD_VIEW_W = 100, PD_VIEW_H = 108;
  function pdF(x, y) { return 0.2 * Math.sin(x) * Math.cos(y); }
  function pdFx(x, y) { return 0.2 * Math.cos(x) * Math.cos(y); }
  function pdToScene(x, y, z) { return [x, z * PD_Z_SCALE, -y]; }
  function pdSub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function pdCross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function pdDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function pdNorm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  var PD_KEY_DIR = pdNorm([5, 9, 4]), PD_FILL_DIR = pdNorm([-6, 3, -4]);
  var pdProjectCache = null;
  function pdProject() {
    if (pdProjectCache) return pdProjectCache;
    const forward = pdNorm(pdSub(PD_CAM_TARGET, PD_CAM_POS));
    const right = pdNorm(pdCross(forward, [0, 1, 0]));
    const camUp = pdCross(right, forward);
    const tanHalf = Math.tan((PD_FOV_DEG * Math.PI / 180) / 2);
    const aspect = PD_VIEW_W / PD_VIEW_H;
    pdProjectCache = function (x, y, z) {
      const rel = pdSub([x, y, z], PD_CAM_POS);
      const xc = pdDot(rel, right), yc = pdDot(rel, camUp), depth = pdDot(rel, forward);
      return {
        x: PD_VIEW_W / 2 + (xc / (depth * tanHalf * aspect)) * (PD_VIEW_W / 2),
        y: PD_VIEW_H / 2 - (yc / (depth * tanHalf)) * (PD_VIEW_H / 2),
        depth: depth,
      };
    };
    return pdProjectCache;
  }
  function pdShadeFactor(faceNormal) {
    let n = faceNormal;
    if (pdDot(n, [0, 1, 0]) < 0) n = [-n[0], -n[1], -n[2]];
    return 0.55 + Math.max(0, pdDot(n, PD_KEY_DIR)) * 0.9 + Math.max(0, pdDot(n, PD_FILL_DIR)) * 0.35;
  }
  var PD_SURF_LOW = [0xb7, 0xbf, 0xef], PD_SURF_HIGH = [0x5f, 0x6c, 0xc9];
  function pdQuadColor(t, shade) {
    const c = PD_SURF_LOW.map((lo, i) => Math.max(0, Math.min(255, Math.round((lo + (PD_SURF_HIGH[i] - lo) * t) * shade))));
    return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')';
  }
  // Mesh geometry/shading never changes (static camera, fixed surface), so the quad markup is
  // built once and cached -- only the tangent line + dot are rewritten per animation frame.
  var pdMeshCache = null;
  function pdMeshHTML() {
    if (pdMeshCache) return pdMeshCache;
    const proj = pdProject();
    const pts = [], zVals = [];
    for (let j = 0; j < PD_SEG; j++) {
      pts.push([]);
      for (let i = 0; i < PD_SEG; i++) {
        const x = PD_DOMAIN_MIN + (PD_DOMAIN_MAX - PD_DOMAIN_MIN) * i / (PD_SEG - 1);
        const y = PD_DOMAIN_MIN + (PD_DOMAIN_MAX - PD_DOMAIN_MIN) * j / (PD_SEG - 1);
        const z = pdF(x, y);
        pts[j].push(pdToScene(x, y, z));
        zVals.push(z);
      }
    }
    const zMin = Math.min.apply(null, zVals), zMax = Math.max.apply(null, zVals);
    const quads = [];
    for (let j = 0; j < PD_SEG - 1; j++) {
      for (let i = 0; i < PD_SEG - 1; i++) {
        const a = pts[j][i], b = pts[j][i + 1], c = pts[j + 1][i + 1], d = pts[j + 1][i];
        const pa = proj(a[0], a[1], a[2]), pb = proj(b[0], b[1], b[2]), pc = proj(c[0], c[1], c[2]), pd = proj(d[0], d[1], d[2]);
        const avgZ = (zVals[j * PD_SEG + i] + zVals[j * PD_SEG + i + 1] + zVals[(j + 1) * PD_SEG + i + 1] + zVals[(j + 1) * PD_SEG + i]) / 4;
        const t = (avgZ - zMin) / ((zMax - zMin) || 1);
        const depth = (pa.depth + pb.depth + pc.depth + pd.depth) / 4;
        const shade = pdShadeFactor(pdNorm(pdCross(pdSub(b, a), pdSub(d, a))));
        quads.push({ pts: [pa, pb, pc, pd], color: pdQuadColor(t, shade), depth: depth });
      }
    }
    quads.sort((p, q) => q.depth - p.depth); // far first, painter's algorithm (camera never moves)
    pdMeshCache = quads.map((q) =>
      '<polygon class="pd-quad" points="' + q.pts.map((p) => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ') + '" fill="' + q.color + '"/>'
    ).join('');
    return pdMeshCache;
  }
  // Resting frame matches the applet's own default point (x=1, y=1).
  var PD_X0 = 1, PD_REST_Y = 1;
  function pdTangentPoints(y) {
    const proj = pdProject();
    const z0 = pdF(PD_X0, y), slope = pdFx(PD_X0, y), delta = 0.9;
    const p1 = pdToScene(PD_X0 - delta, y, z0 - delta * slope);
    const p2 = pdToScene(PD_X0 + delta, y, z0 + delta * slope);
    const pc = pdToScene(PD_X0, y, z0);
    return { p1: proj(p1[0], p1[1], p1[2]), p2: proj(p2[0], p2[1], p2[2]), pc: proj(pc[0], pc[1], pc[2]) };
  }
  function partialDerivTileSVG() {
    const rest = pdTangentPoints(PD_REST_Y);
    return `<svg class="pd-tile" viewBox="0 0 ${PD_VIEW_W} ${PD_VIEW_H}">
      ${pdMeshHTML()}
      <line class="pd-tangent" x1="${rest.p1.x.toFixed(1)}" y1="${rest.p1.y.toFixed(1)}" x2="${rest.p2.x.toFixed(1)}" y2="${rest.p2.y.toFixed(1)}"/>
      <circle class="pd-dot" cx="${rest.pc.x.toFixed(1)}" cy="${rest.pc.y.toFixed(1)}"/>
    </svg>`;
  }
  // Live animation, only while a Partial Derivatives card is hovered: sweeps y with x held fixed
  // at PD_X0, so the tangent line (always oriented in the x-direction) visibly rotates as its slope
  // (f_x) changes with y -- that changing slope is f_xy. No dashed/reference curves needed to sell
  // it; the rotating tangent alone carries the idea, same "animate content only, camera stays put"
  // treatment as the Quadric tile's spinning ribs.
  var pdSpins = new Map();
  function pdStartSpin(svg) {
    if (pdSpins.has(svg)) return;
    const tangentEl = svg.querySelector('.pd-tangent');
    const dotEl = svg.querySelector('.pd-dot');
    const start = performance.now();
    function frame(now) {
      const t = ((now - start) / 1000) % 6; // 6s ping-pong cycle
      const cyclePos = t / 6;
      const sweep = cyclePos < 0.5 ? cyclePos / 0.5 : (1 - cyclePos) / 0.5; // 0 -> 1 -> 0
      const y = PD_DOMAIN_MIN + (PD_DOMAIN_MAX - PD_DOMAIN_MIN) * sweep;
      const pts = pdTangentPoints(y);
      tangentEl.setAttribute('x1', pts.p1.x.toFixed(1));
      tangentEl.setAttribute('y1', pts.p1.y.toFixed(1));
      tangentEl.setAttribute('x2', pts.p2.x.toFixed(1));
      tangentEl.setAttribute('y2', pts.p2.y.toFixed(1));
      dotEl.setAttribute('cx', pts.pc.x.toFixed(1));
      dotEl.setAttribute('cy', pts.pc.y.toFixed(1));
      pdSpins.set(svg, requestAnimationFrame(frame));
    }
    pdSpins.set(svg, requestAnimationFrame(frame));
  }
  function pdStopSpin(svg) {
    const id = pdSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    pdSpins.delete(svg);
    const rest = pdTangentPoints(PD_REST_Y);
    const tangentEl = svg.querySelector('.pd-tangent');
    const dotEl = svg.querySelector('.pd-dot');
    if (tangentEl) {
      tangentEl.setAttribute('x1', rest.p1.x.toFixed(1));
      tangentEl.setAttribute('y1', rest.p1.y.toFixed(1));
      tangentEl.setAttribute('x2', rest.p2.x.toFixed(1));
      tangentEl.setAttribute('y2', rest.p2.y.toFixed(1));
    }
    if (dotEl) {
      dotEl.setAttribute('cx', rest.pc.x.toFixed(1));
      dotEl.setAttribute('cy', rest.pc.y.toFixed(1));
    }
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.pd-tile');
    if (svg) pdStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.pd-tile');
    if (svg) pdStopSpin(svg);
  });

  // ---------- Dot Product & Projections card tile: two vectors from a shared tail, replaying the
  // applet's own "rotate up, reveal the perpendicular, fade in the projection" story in miniature.
  // b stays fixed pointing right the whole time (the "onto" vector); a is the only thing that moves,
  // sweeping from 15deg to 60deg above it (dpFrameState's rotate phase) before the dashed
  // perpendicular fades in, then the solid projection vector — mirroring the real applet's perpPhase
  // sequence (dashes first, then the solid proj<sub>b</sub>(a) vector), just without the real app's
  // dash-by-dash reveal or right-angle mark, which don't read at this size. Resting frame (a at
  // 15deg, dashed/proj both invisible) is drawn once at render time; live motion is JS-driven via
  // requestAnimationFrame, only while a card is hovered, same as the Quadric/Partial Derivatives
  // tiles above. Phase lengths are specified in absolute ms (DP_DUR) rather than hand-computed
  // fractions, since every fraction depends on the total cycle length and hand-adjusting one phase
  // used to mean re-deriving all the others -- DP_PHASE below just sums DP_DUR into cumulative
  // fractions of whatever DP_CYCLE_MS comes out to. `close` is set equal to `rotate` so the angle
  // collapses at exactly the same pace it opened at (the version this replaced had the open phase
  // take ~2.5s against a ~0.3s close, which read as lopsided); `hold1` is kept short so the dashed
  // perpendicular starts fading in almost immediately once a finishes rotating; `hold2` (the pause
  // once the projection vector is fully visible, before it and the dashes fade back out) is kept
  // short too, so the angle doesn't sit idle for long after the reveal finishes.
  var DP_TAIL = { x: 15, y: 84 };
  var DP_LEN = 62;
  var DP_A_MIN_DEG = 15, DP_A_MAX_DEG = 60;
  var DP_ARROW_LEN = 6, DP_ARROW_HALF_W = 3.4;
  var DP_DUR = { rotate: 1054, hold1: 124, perpFade: 744, projFade: 744, hold2: 700, fadeOut: 400, close: 1054 };
  var DP_CYCLE_MS = DP_DUR.rotate + DP_DUR.hold1 + DP_DUR.perpFade + DP_DUR.projFade + DP_DUR.hold2 + DP_DUR.fadeOut + DP_DUR.close;
  var DP_PHASE = (function () {
    let t = DP_DUR.rotate;
    const rotateEnd = t / DP_CYCLE_MS;
    t += DP_DUR.hold1;
    const hold1End = t / DP_CYCLE_MS;
    t += DP_DUR.perpFade;
    const perpEnd = t / DP_CYCLE_MS;
    t += DP_DUR.projFade;
    const projEnd = t / DP_CYCLE_MS;
    t += DP_DUR.hold2;
    const hold2End = t / DP_CYCLE_MS;
    t += DP_DUR.fadeOut;
    const outEnd = t / DP_CYCLE_MS;
    return { rotateEnd, hold1End, perpEnd, projEnd, hold2End, outEnd };
  })();
  function dpEaseInOutSine(t) {
    return t <= 0 ? 0 : t >= 1 ? 1 : (1 - Math.cos(t * Math.PI)) / 2;
  }
  function dpPoint(angleDeg, len) {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: DP_TAIL.x + len * Math.cos(rad), y: DP_TAIL.y - len * Math.sin(rad) };
  }
  function dpProjX(angleDeg) {
    return DP_TAIL.x + DP_LEN * Math.cos((angleDeg * Math.PI) / 180);
  }
  function dpFrameState(cyclePos) {
    const P = DP_PHASE;
    if (cyclePos < P.rotateEnd) {
      const s = dpEaseInOutSine(cyclePos / P.rotateEnd);
      return { angle: DP_A_MIN_DEG + (DP_A_MAX_DEG - DP_A_MIN_DEG) * s, perpOpacity: 0, projOpacity: 0 };
    }
    if (cyclePos < P.hold1End) return { angle: DP_A_MAX_DEG, perpOpacity: 0, projOpacity: 0 };
    if (cyclePos < P.perpEnd) {
      const s = (cyclePos - P.hold1End) / (P.perpEnd - P.hold1End);
      return { angle: DP_A_MAX_DEG, perpOpacity: s, projOpacity: 0 };
    }
    if (cyclePos < P.projEnd) {
      const s = (cyclePos - P.perpEnd) / (P.projEnd - P.perpEnd);
      return { angle: DP_A_MAX_DEG, perpOpacity: 1, projOpacity: s };
    }
    if (cyclePos < P.hold2End) return { angle: DP_A_MAX_DEG, perpOpacity: 1, projOpacity: 1 };
    if (cyclePos < P.outEnd) {
      const s = (cyclePos - P.hold2End) / (P.outEnd - P.hold2End);
      return { angle: DP_A_MAX_DEG, perpOpacity: 1 - s, projOpacity: 1 - s };
    }
    const s = (cyclePos - P.outEnd) / (1 - P.outEnd);
    return { angle: DP_A_MAX_DEG - (DP_A_MAX_DEG - DP_A_MIN_DEG) * dpEaseInOutSine(s), perpOpacity: 0, projOpacity: 0 };
  }
  // A shared right-pointing triangle, positioned per-vector via `transform: translate(...) rotate(...)`
  // rather than a full orient="auto" SVG <marker> (which would need a page-unique id) -- simpler and
  // sufficient at this size. The projection vector's own direction never changes (b is fixed along
  // +x, and a's component along it is always positive over the 15-60deg range this tile animates
  // through), so its arrow only ever needs translating; a's arrow also needs rotating to match a's
  // current angle each frame -- see dpVecAngleToRotateDeg below for why that's simply the negated
  // angle rather than a full atan2 computation.
  function dpArrowPoints() {
    return `-${DP_ARROW_LEN},-${DP_ARROW_HALF_W} 0,0 -${DP_ARROW_LEN},${DP_ARROW_HALF_W}`;
  }
  // dpPoint's screen direction for a given angleDeg is (cos(rad), -sin(rad)) -- y negated because
  // screen y grows downward while angleDeg is measured the usual upward-positive way. The default
  // arrow shape points along +x (angle 0 on screen), so rotating it by -angleDeg in SVG's own
  // (also y-down) rotate() lines it up with that same direction exactly.
  function dpVecAngleToRotateDeg(angleDeg) {
    return -angleDeg;
  }
  function dpTileSVG() {
    const aTip = dpPoint(DP_A_MIN_DEG, DP_LEN);
    const aLineEnd = dpPoint(DP_A_MIN_DEG, DP_LEN - DP_ARROW_LEN);
    const bTip = dpPoint(0, DP_LEN);
    const bLineEnd = dpPoint(0, DP_LEN - DP_ARROW_LEN);
    const projX = dpProjX(DP_A_MIN_DEG);
    return `<svg class="dp-tile" viewBox="0 0 100 100">
      <circle class="dp-tail-dot" cx="${DP_TAIL.x}" cy="${DP_TAIL.y}" r="2.2"/>
      <line class="dp-perp" x1="${aTip.x.toFixed(1)}" y1="${aTip.y.toFixed(1)}" x2="${projX.toFixed(1)}" y2="${DP_TAIL.y}"/>
      <line class="dp-vec-b" x1="${DP_TAIL.x}" y1="${DP_TAIL.y}" x2="${bLineEnd.x.toFixed(1)}" y2="${bLineEnd.y.toFixed(1)}"/>
      <polygon class="dp-vec-b-arrow" points="${dpArrowPoints()}" transform="translate(${bTip.x.toFixed(1)},${bTip.y.toFixed(1)}) rotate(${dpVecAngleToRotateDeg(0)})"/>
      <line class="dp-vec-a" x1="${DP_TAIL.x}" y1="${DP_TAIL.y}" x2="${aLineEnd.x.toFixed(1)}" y2="${aLineEnd.y.toFixed(1)}"/>
      <polygon class="dp-vec-a-arrow" points="${dpArrowPoints()}" transform="translate(${aTip.x.toFixed(1)},${aTip.y.toFixed(1)}) rotate(${dpVecAngleToRotateDeg(DP_A_MIN_DEG)})"/>
      <line class="dp-proj" x1="${DP_TAIL.x}" y1="${DP_TAIL.y}" x2="${(projX - DP_ARROW_LEN).toFixed(1)}" y2="${DP_TAIL.y}"/>
      <polygon class="dp-proj-arrow" points="${dpArrowPoints()}" transform="translate(${projX.toFixed(1)},${DP_TAIL.y})"/>
    </svg>`;
  }
  var dpSpins = new Map();
  function dpStartSpin(svg) {
    if (dpSpins.has(svg)) return;
    const aEl = svg.querySelector('.dp-vec-a');
    const aArrowEl = svg.querySelector('.dp-vec-a-arrow');
    const perpEl = svg.querySelector('.dp-perp');
    const projEl = svg.querySelector('.dp-proj');
    const arrowEl = svg.querySelector('.dp-proj-arrow');
    const start = performance.now();
    const cycleMs = DP_CYCLE_MS;
    function frame(now) {
      const cyclePos = ((now - start) % cycleMs) / cycleMs;
      const st = dpFrameState(cyclePos);
      const aTip = dpPoint(st.angle, DP_LEN);
      const aLineEnd = dpPoint(st.angle, DP_LEN - DP_ARROW_LEN);
      const projX = dpProjX(st.angle);
      aEl.setAttribute('x2', aLineEnd.x.toFixed(1));
      aEl.setAttribute('y2', aLineEnd.y.toFixed(1));
      aArrowEl.setAttribute('transform', `translate(${aTip.x.toFixed(1)},${aTip.y.toFixed(1)}) rotate(${dpVecAngleToRotateDeg(st.angle).toFixed(1)})`);
      perpEl.setAttribute('x1', aTip.x.toFixed(1));
      perpEl.setAttribute('y1', aTip.y.toFixed(1));
      perpEl.setAttribute('x2', projX.toFixed(1));
      perpEl.style.opacity = st.perpOpacity;
      projEl.setAttribute('x2', (projX - DP_ARROW_LEN).toFixed(1));
      projEl.style.opacity = st.projOpacity;
      arrowEl.setAttribute('transform', `translate(${projX.toFixed(1)},${DP_TAIL.y})`);
      arrowEl.style.opacity = st.projOpacity;
      dpSpins.set(svg, requestAnimationFrame(frame));
    }
    dpSpins.set(svg, requestAnimationFrame(frame));
  }
  function dpStopSpin(svg) {
    const id = dpSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    dpSpins.delete(svg);
    const aEl = svg.querySelector('.dp-vec-a');
    const aArrowEl = svg.querySelector('.dp-vec-a-arrow');
    const perpEl = svg.querySelector('.dp-perp');
    const projEl = svg.querySelector('.dp-proj');
    const arrowEl = svg.querySelector('.dp-proj-arrow');
    const restTip = dpPoint(DP_A_MIN_DEG, DP_LEN);
    const restLineEnd = dpPoint(DP_A_MIN_DEG, DP_LEN - DP_ARROW_LEN);
    const restProjX = dpProjX(DP_A_MIN_DEG);
    if (aEl) { aEl.setAttribute('x2', restLineEnd.x.toFixed(1)); aEl.setAttribute('y2', restLineEnd.y.toFixed(1)); }
    if (aArrowEl) { aArrowEl.setAttribute('transform', `translate(${restTip.x.toFixed(1)},${restTip.y.toFixed(1)}) rotate(${dpVecAngleToRotateDeg(DP_A_MIN_DEG)})`); }
    if (perpEl) { perpEl.setAttribute('x1', restTip.x.toFixed(1)); perpEl.setAttribute('y1', restTip.y.toFixed(1)); perpEl.setAttribute('x2', restProjX.toFixed(1)); perpEl.style.opacity = ''; }
    if (projEl) { projEl.setAttribute('x2', (restProjX - DP_ARROW_LEN).toFixed(1)); projEl.style.opacity = ''; }
    if (arrowEl) { arrowEl.setAttribute('transform', `translate(${restProjX.toFixed(1)},${DP_TAIL.y})`); arrowEl.style.opacity = ''; }
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.dp-tile');
    if (svg) dpStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.dp-tile');
    if (svg) dpStopSpin(svg);
  });

  // ---------- Polar Graphing & Integration card tile: echoes the applet's own Graphing-mode
  // animation -- the curve being TRACED OUT (drawn progressively as a radius line sweeps through
  // theta), not just a dot gliding along an already-complete curve -- rather than the generic
  // curve+traveling-dot tile; see the matching CSS comment in styles.css for why. No area-shading
  // animation, by design; the tile only needs to read as "this is the graphing view". At rest the
  // full rose is shown solid (stroke-dasharray/-offset cleared) so the tile still reads clearly
  // without hovering; hovering switches .pr-rose into a stroke-dashoffset reveal driven by the real
  // path geometry (getTotalLength/getPointAtLength) so the reveal front, the radius line, and the
  // dot are always the exact same point -- not a separately-computed theta that could drift out of
  // sync with how much of the curve is actually drawn. ----------
  var PR_SCALE = 17, PR_CX = 50, PR_CY = 50;
  function prPoint(theta) {
    const r = 2 * Math.cos(2 * theta);
    return { x: PR_CX + PR_SCALE * r * Math.cos(theta), y: PR_CY - PR_SCALE * r * Math.sin(theta) };
  }
  function prRosePathD() {
    const steps = 240;
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const theta = (2 * Math.PI * i) / steps;
      const p = prPoint(theta);
      d += (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ' ';
    }
    return d.trim();
  }
  function prTileSVG() {
    const rest = prPoint(0);
    return `<svg class="pr-tile" viewBox="0 0 100 100">
      <line class="axis-line" x1="50" y1="92" x2="50" y2="8"/>
      <line class="axis-line" x1="8" y1="50" x2="92" y2="50"/>
      <path class="curve-path pr-rose" d="${prRosePathD()}"/>
      <line class="pr-radius" x1="${PR_CX}" y1="${PR_CY}" x2="${rest.x.toFixed(1)}" y2="${rest.y.toFixed(1)}"/>
      <circle class="pr-dot" cx="${rest.x.toFixed(1)}" cy="${rest.y.toFixed(1)}"/>
    </svg>`;
  }
  var prSpins = new Map();
  var PR_CYCLE_MS = 2600;
  function prStartSpin(svg) {
    if (prSpins.has(svg)) return;
    const pathEl = svg.querySelector('.pr-rose');
    const lineEl = svg.querySelector('.pr-radius');
    const dotEl = svg.querySelector('.pr-dot');
    const total = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = String(total);
    const start = performance.now();
    function frame(now) {
      const f = ((now - start) % PR_CYCLE_MS) / PR_CYCLE_MS;
      const dist = total * f;
      pathEl.style.strokeDashoffset = String(total - dist);
      const p = pathEl.getPointAtLength(dist);
      lineEl.setAttribute('x2', p.x.toFixed(1));
      lineEl.setAttribute('y2', p.y.toFixed(1));
      dotEl.setAttribute('cx', p.x.toFixed(1));
      dotEl.setAttribute('cy', p.y.toFixed(1));
      prSpins.set(svg, requestAnimationFrame(frame));
    }
    prSpins.set(svg, requestAnimationFrame(frame));
  }
  function prStopSpin(svg) {
    const id = prSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    prSpins.delete(svg);
    const pathEl = svg.querySelector('.pr-rose');
    const lineEl = svg.querySelector('.pr-radius');
    const dotEl = svg.querySelector('.pr-dot');
    const rest = prPoint(0);
    if (pathEl) { pathEl.style.strokeDasharray = ''; pathEl.style.strokeDashoffset = ''; }
    if (lineEl) { lineEl.setAttribute('x2', rest.x.toFixed(1)); lineEl.setAttribute('y2', rest.y.toFixed(1)); }
    if (dotEl) { dotEl.setAttribute('cx', rest.x.toFixed(1)); dotEl.setAttribute('cy', rest.y.toFixed(1)); }
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.pr-tile');
    if (svg) prStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.pr-tile');
    if (svg) prStopSpin(svg);
  });

  // ---------- Taylor Series & Remainder Explorer card tile (tileType: 'taylorSeries' in
  // js/data.js) -- sells the applet's actual pedagogy (a Taylor polynomial's fit improves as its
  // degree n rises) rather than a generic curve+dot. sin x (dashed, muted -- "the true function")
  // is drawn once and never moves; a single polynomial path around x0=0 morphs between degrees
  // (n=1,3,5,7, the same odd-term signs/coefficients as sin x's real series) by lerping each
  // sampled point's y-value between the two neighboring degrees' precomputed shapes (eased with
  // tsEase) and rewriting the path's `d` every frame -- not a crossfade between separately-drawn
  // paths, since two full-opacity curves overlapping mid-fade read as a flicker/dissolve rather
  // than one curve bending into the next. Same start/stop-on-hover wiring as
  // prStartSpin/prStopSpin above. At rest (unhovered) only n=1 (the tangent-line approximation)
  // shows, so the resting tile still reads as "a line approximating a curve" rather than blank;
  // hovering morphs up through better-fitting degrees and loops. Points are clamped in *pixel*
  // space (not domain space) so a high-degree term shooting off outside [-1,1] near the domain
  // edges just runs into the tile's own border instead of producing absurd coordinate values --
  // that clamped runaway is itself a small, honest preview of divergence outside the radius of
  // convergence, not a bug to hide. ----------
  var TS_OX = 50, TS_OY = 50, TS_SCALE_X = 80 / 7, TS_SCALE_Y = 24;
  var TS_XMIN = -3.5, TS_XMAX = 3.5, TS_STEPS = 56;
  var TS_TERMS = [[1, 1], [3, -1 / 6], [5, 1 / 120], [7, -1 / 5040]];
  var TS_DEGREES = [1, 3, 5, 7];
  var TS_HOLD_MS = 450, TS_MORPH_MS = 550;
  function tsPolyValue(x, n) {
    let y = 0;
    for (const [p, c] of TS_TERMS) { if (p > n) break; y += c * Math.pow(x, p); }
    return y;
  }
  function tsPoint(x, y) {
    const py = TS_OY - y * TS_SCALE_Y;
    return { x: TS_OX + x * TS_SCALE_X, y: Math.max(2, Math.min(98, py)) };
  }
  var TS_XS = [];
  for (let i = 0; i <= TS_STEPS; i++) TS_XS.push(TS_XMIN + (TS_XMAX - TS_XMIN) * i / TS_STEPS);
  var TS_TARGET_YS = TS_XS.map((x) => Math.sin(x));
  var TS_DEGREE_YS = TS_DEGREES.map((n) => TS_XS.map((x) => tsPolyValue(x, n)));
  function tsPathFromYs(ys) {
    let d = '';
    for (let i = 0; i < ys.length; i++) {
      const p = tsPoint(TS_XS[i], ys[i]);
      d += (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ' ';
    }
    return d.trim();
  }
  function tsEase(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  function tsTileSVG() {
    return `<svg class="ts-tile" viewBox="0 0 100 100">
      <line class="axis-line" x1="50" y1="92" x2="50" y2="8"/>
      <line class="axis-line" x1="8" y1="50" x2="92" y2="50"/>
      <path class="ts-target" d="${tsPathFromYs(TS_TARGET_YS)}"/>
      <path class="curve-path ts-poly" d="${tsPathFromYs(TS_DEGREE_YS[0])}"/>
    </svg>`;
  }
  var tsSpins = new Map();
  var TS_CYCLE_MS = TS_DEGREES.length * (TS_HOLD_MS + TS_MORPH_MS);
  function tsStartSpin(svg) {
    if (tsSpins.has(svg)) return;
    const pathEl = svg.querySelector('.ts-poly');
    const segMs = TS_HOLD_MS + TS_MORPH_MS;
    const start = performance.now();
    function frame(now) {
      // A browser's first rAF callback can hand back a `now` that's *earlier* than the
      // performance.now() captured above (the timestamp is pinned to the frame's start, which
      // can precede the event handler's own clock read) -- clamping to 0 keeps `now - start`
      // from going negative, since JS's `%` doesn't wrap negatives the way math mod does and a
      // negative t here would produce a negative (out-of-bounds) TS_DEGREE_YS index.
      const t = Math.max(0, now - start) % TS_CYCLE_MS;
      const idx = Math.floor(t / segMs) % TS_DEGREES.length;
      const local = t % segMs;
      let ys;
      if (local < TS_HOLD_MS) {
        ys = TS_DEGREE_YS[idx];
      } else {
        const nextIdx = (idx + 1) % TS_DEGREES.length;
        const b = tsEase((local - TS_HOLD_MS) / TS_MORPH_MS);
        const from = TS_DEGREE_YS[idx], to = TS_DEGREE_YS[nextIdx];
        ys = from.map((y, i) => y + (to[i] - y) * b);
      }
      pathEl.setAttribute('d', tsPathFromYs(ys));
      tsSpins.set(svg, requestAnimationFrame(frame));
    }
    tsSpins.set(svg, requestAnimationFrame(frame));
  }
  function tsStopSpin(svg) {
    const id = tsSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    tsSpins.delete(svg);
    const pathEl = svg.querySelector('.ts-poly');
    if (pathEl) pathEl.setAttribute('d', tsPathFromYs(TS_DEGREE_YS[0]));
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.ts-tile');
    if (svg) tsStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.ts-tile');
    if (svg) tsStopSpin(svg);
  });

  // ---------- Curve Sketching Studio card tile (tileType: 'curveSketch' in js/data.js) ----------
  // Mirrors the applet's own reveal animation: a rough straight-line "sketch" bends into the real
  // smooth cubic and back, rather than the generic curve+dot tile's dot gliding along an
  // already-finished path -- same "own tileType" reasoning as dotProduct/polarRose/taylorSeries in
  // .claude/rules/wiring.md. Reuses the taylorSeries tile's approach (same X grid, two precomputed Y
  // arrays, lerp between them by rewriting one path's `d` every frame) rather than a from-scratch
  // technique, since it already fits: "straight" is a piecewise-linear approximation through the
  // curve's own local-max/inflection/local-min vertices, "curve" is the exact cubic x^3-3x (the
  // applet's own Baseline tier function) sampled on the same grid, so the two shapes share endpoints
  // and never visually jump. At rest (unhovered) the tile shows the straight-line sketch, echoing
  // "sketch first, then verify against the real curve" -- the same framing the applet itself teaches.
  var CS_OX = 50, CS_OY = 50, CS_SCALE_X = 80 / 3.6, CS_SCALE_Y = 18;
  var CS_XMIN = -1.8, CS_XMAX = 1.8, CS_STEPS = 40;
  var CS_VERTICES = [[-1.8, -0.432], [-1, 2], [0, 0], [1, -2], [1.8, 0.432]];
  var CS_SKETCH_MS = 1100, CS_HOLD_MS = 50, CS_MORPH_MS = 1300;
  function csCubicValue(x) { return x * x * x - 3 * x; }
  function csLinearValue(x) {
    for (let i = 1; i < CS_VERTICES.length; i++) {
      const [x0, y0] = CS_VERTICES[i - 1], [x1, y1] = CS_VERTICES[i];
      if (x <= x1) return y0 + (y1 - y0) * ((x - x0) / (x1 - x0));
    }
    return CS_VERTICES[CS_VERTICES.length - 1][1];
  }
  function csPoint(x, y) {
    const py = CS_OY - y * CS_SCALE_Y;
    return { x: CS_OX + x * CS_SCALE_X, y: Math.max(2, Math.min(98, py)) };
  }
  var CS_XS = [];
  for (let i = 0; i <= CS_STEPS; i++) CS_XS.push(CS_XMIN + (CS_XMAX - CS_XMIN) * i / CS_STEPS);
  var CS_CURVE_YS = CS_XS.map(csCubicValue);
  var CS_STRAIGHT_YS = CS_XS.map(csLinearValue);
  function csPathFromYs(ys) {
    let d = '';
    for (let i = 0; i < ys.length; i++) {
      const p = csPoint(CS_XS[i], ys[i]);
      d += (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ' ';
    }
    return d.trim();
  }
  function csEase(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  function csTileSVG() {
    return `<svg class="cs-tile" viewBox="0 0 100 100">
      <line class="axis-line" x1="50" y1="92" x2="50" y2="8"/>
      <line class="axis-line" x1="8" y1="50" x2="92" y2="50"/>
      <path class="curve-path cs-poly" d="${csPathFromYs(CS_STRAIGHT_YS)}"/>
    </svg>`;
  }
  var csSpins = new Map();
  // The straight-line sketch draws itself in (stroke-dashoffset reveal, same technique as the
  // Polar Graphing tile's prStartSpin), pauses briefly, bends into the real curve for concavity,
  // pauses again, then the whole thing restarts from a blank sketch -- matching the applet's own
  // two-pass reveal order (shape first, concavity after) on every loop, not just the first one.
  // There's no reverse morph back to straight: the cycle wraps straight back to the sketch phase,
  // which snaps `d` back to the straight shape and re-hides it via dashoffset in the same frame.
  var CS_CYCLE_MS = CS_SKETCH_MS + CS_HOLD_MS + CS_MORPH_MS + CS_HOLD_MS;
  function csStartSpin(svg) {
    if (csSpins.has(svg)) return;
    const pathEl = svg.querySelector('.cs-poly');
    pathEl.setAttribute('d', csPathFromYs(CS_STRAIGHT_YS));
    const total = pathEl.getTotalLength();
    const start = performance.now();
    function frame(now) {
      const t = Math.max(0, now - start) % CS_CYCLE_MS;
      if (t < CS_SKETCH_MS) {
        const b = csEase(t / CS_SKETCH_MS);
        pathEl.setAttribute('d', csPathFromYs(CS_STRAIGHT_YS));
        pathEl.style.strokeDasharray = String(total);
        pathEl.style.strokeDashoffset = String(total * (1 - b));
        csSpins.set(svg, requestAnimationFrame(frame));
        return;
      }
      if (pathEl.style.strokeDasharray) { pathEl.style.strokeDasharray = ''; pathEl.style.strokeDashoffset = ''; }
      const t2 = t - CS_SKETCH_MS;
      let ys;
      if (t2 < CS_HOLD_MS) {
        ys = CS_STRAIGHT_YS;
      } else if (t2 < CS_HOLD_MS + CS_MORPH_MS) {
        const b = csEase((t2 - CS_HOLD_MS) / CS_MORPH_MS);
        ys = CS_STRAIGHT_YS.map((y, i) => y + (CS_CURVE_YS[i] - y) * b);
      } else {
        ys = CS_CURVE_YS;
      }
      pathEl.setAttribute('d', csPathFromYs(ys));
      csSpins.set(svg, requestAnimationFrame(frame));
    }
    csSpins.set(svg, requestAnimationFrame(frame));
  }
  function csStopSpin(svg) {
    const id = csSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    csSpins.delete(svg);
    const pathEl = svg.querySelector('.cs-poly');
    if (pathEl) {
      pathEl.setAttribute('d', csPathFromYs(CS_STRAIGHT_YS));
      pathEl.style.strokeDasharray = '';
      pathEl.style.strokeDashoffset = '';
    }
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.cs-tile');
    if (svg) csStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.cs-tile');
    if (svg) csStopSpin(svg);
  });

  // ---------- Newton's Method Explorer card tile (tileType: 'newtonTangent' in js/data.js) ----------
  // Mirrors the applet's own Intro-tab construction rather than the generic curve+dot tile: a
  // dashed connector rises from the x-axis to the curve, a point appears where it lands, a tangent
  // line fades in through that point down to its x-intercept, and that intercept becomes the start
  // of a second, smaller construction toward the root -- two steps total, same "dash, point,
  // tangent, intercept" beat order as the real Intro tab, just compressed. The curve is a real
  // f(x)=0.5x^2-1.5 (root √3≈1.732) and the starting guess (x=6) is deliberately far from the root --
  // Newton's method converges quadratically, so starting close in made the second construction's
  // step (x1→x2) collapse to a sliver next to the first; starting far out keeps both steps large
  // enough to read clearly at card-tile size (x=6→3.25→2.087, a real Newton step, not decoration).
  // At rest every element is shown at full opacity (the finished two-step construction), matching
  // the generic tile's "everything visible, static" resting convention; nmStartSpin fades them back
  // to 0 and replays the sequence via plain opacity timing (nothing here needs to morph, only
  // appear) while hovered, looping.
  var NM_X0 = 6, NM_X1 = 3.25, NM_X2 = NM_X1 - (0.5 * NM_X1 * NM_X1 - 1.5) / NM_X1;
  var NM_XMIN = NM_X2 - 0.4, NM_XMAX = NM_X0 + 0.3, NM_YMIN = -0.5, NM_YMAX = 19, NM_STEPS = 32;
  var NM_SCALE_X = 84 / (NM_XMAX - NM_XMIN), NM_SCALE_Y = 84 / (NM_YMAX - NM_YMIN);
  var NM_OX = 8 - NM_XMIN * NM_SCALE_X, NM_OY = 8 + NM_YMAX * NM_SCALE_Y;
  function nmF(x) { return 0.5 * x * x - 1.5; }
  function nmPoint(x, y) {
    const py = NM_OY - y * NM_SCALE_Y;
    return { x: NM_OX + x * NM_SCALE_X, y: Math.max(4, Math.min(96, py)) };
  }
  var NM_CURVE_D = (function () {
    let d = '';
    for (let i = 0; i <= NM_STEPS; i++) {
      const x = NM_XMIN + (NM_XMAX - NM_XMIN) * i / NM_STEPS;
      const p = nmPoint(x, nmF(x));
      d += (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ' ';
    }
    return d.trim();
  })();
  var NM_P0 = nmPoint(NM_X0, 0), NM_C0 = nmPoint(NM_X0, nmF(NM_X0));
  var NM_P1 = nmPoint(NM_X1, 0), NM_C1 = nmPoint(NM_X1, nmF(NM_X1));
  var NM_P2 = nmPoint(NM_X2, 0);
  var NM_AXIS_Y = nmPoint(0, 0).y;
  function nmTileSVG() {
    return `<svg class="nm-tile" viewBox="0 0 100 100">
      <line class="axis-line" x1="4" y1="${NM_AXIS_Y}" x2="96" y2="${NM_AXIS_Y}"/>
      <path class="curve-path" d="${NM_CURVE_D}"/>
      <line class="nm-el nm-dash nm-dash1" x1="${NM_P0.x}" y1="${NM_P0.y}" x2="${NM_C0.x}" y2="${NM_C0.y}"/>
      <line class="nm-el nm-tan nm-tan1" x1="${NM_C0.x}" y1="${NM_C0.y}" x2="${NM_P1.x}" y2="${NM_P1.y}"/>
      <line class="nm-el nm-dash nm-dash2" x1="${NM_P1.x}" y1="${NM_P1.y}" x2="${NM_C1.x}" y2="${NM_C1.y}"/>
      <line class="nm-el nm-tan nm-tan2" x1="${NM_C1.x}" y1="${NM_C1.y}" x2="${NM_P2.x}" y2="${NM_P2.y}"/>
      <circle class="nm-el nm-dot nm-dot0" cx="${NM_P0.x}" cy="${NM_P0.y}" r="3"/>
      <circle class="nm-el nm-dot nm-dotC0" cx="${NM_C0.x}" cy="${NM_C0.y}" r="2.6"/>
      <circle class="nm-el nm-dot nm-dot1" cx="${NM_P1.x}" cy="${NM_P1.y}" r="3.2"/>
      <circle class="nm-el nm-dot nm-dotC1" cx="${NM_C1.x}" cy="${NM_C1.y}" r="2.6"/>
      <circle class="nm-el nm-dot nm-dot2" cx="${NM_P2.x}" cy="${NM_P2.y}" r="3.2"/>
    </svg>`;
  }
  var NM_LOOP_MS = 3050;
  var NM_PHASES = [
    { cls: 'nm-dot0', start: 0, dur: 200 },
    { cls: 'nm-dash1', start: 300, dur: 200 },
    { cls: 'nm-dotC0', start: 550, dur: 200 },
    { cls: 'nm-tan1', start: 800, dur: 250 },
    { cls: 'nm-dot1', start: 1100, dur: 200 },
    { cls: 'nm-dash2', start: 1550, dur: 200 },
    { cls: 'nm-dotC1', start: 1800, dur: 200 },
    { cls: 'nm-tan2', start: 2050, dur: 250 },
    { cls: 'nm-dot2', start: 2350, dur: 200 },
  ];
  var nmSpins = new Map();
  function nmStartSpin(svg) {
    if (nmSpins.has(svg)) return;
    const els = NM_PHASES.map((p) => svg.querySelector('.' + p.cls));
    els.forEach((el) => { el.style.opacity = 0; });
    const start = performance.now();
    function frame(now) {
      const t = Math.max(0, now - start) % NM_LOOP_MS;
      NM_PHASES.forEach((p, i) => {
        const op = t < p.start ? 0 : t > p.start + p.dur ? 1 : (t - p.start) / p.dur;
        els[i].style.opacity = op;
      });
      nmSpins.set(svg, requestAnimationFrame(frame));
    }
    nmSpins.set(svg, requestAnimationFrame(frame));
  }
  function nmStopSpin(svg) {
    const id = nmSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    nmSpins.delete(svg);
    NM_PHASES.forEach((p) => {
      const el = svg.querySelector('.' + p.cls);
      if (el) el.style.opacity = '';
    });
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.nm-tile');
    if (svg) nmStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.nm-tile');
    if (svg) nmStopSpin(svg);
  });

  // ---------- Riemann Sum Explorer card tile (tileType: 'riemannSum' in js/data.js) ----------
  // Real applet math, not decoration: f(x) = x^2/4 + 1 (the applet's own first preset) sampled with
  // Left-endpoint rectangles (the applet's own default technique/mode) over [0,6]. Up to RS_MAX_N
  // <rect> elements are always present in the DOM; rsUpdateRects recomputes every visible one's
  // x/y/width/height each frame (hiding the rest via display:none) rather than rewriting a single
  // path's `d`, since what's actually changing here is the *rectangle count* itself, not a
  // continuous shape. At rest the tile shows the static RS_MIN_N-rectangle picture (the loop's own
  // starting frame); rsStartSpin eases n from RS_MIN_N up to RS_MAX_N, holds briefly so the dense
  // finish is readable, then snaps back to RS_MIN_N and repeats, matching Kyle's "4 rectangles up to
  // 50, then loop" spec.
  var RS_MIN_N = 4, RS_MAX_N = 50;
  var RS_XMIN = 0, RS_XMAX = 6;
  function rsF(x) { return x * x / 4 + 1; }
  var RS_YMAX = rsF(RS_XMAX);
  var RS_PAD_L = 10, RS_PAD_R = 6, RS_TOP_Y = 8, RS_BASE_Y = 88;
  var RS_SCALE_X = (100 - RS_PAD_L - RS_PAD_R) / (RS_XMAX - RS_XMIN);
  var RS_SCALE_Y = (RS_BASE_Y - RS_TOP_Y) / RS_YMAX;
  function rsPx(x) { return RS_PAD_L + (x - RS_XMIN) * RS_SCALE_X; }
  function rsPy(y) { return RS_BASE_Y - y * RS_SCALE_Y; }
  var RS_CURVE_D = (function () {
    let d = '';
    const steps = 32;
    for (let i = 0; i <= steps; i++) {
      const x = RS_XMIN + (RS_XMAX - RS_XMIN) * i / steps;
      d += (i === 0 ? 'M' : 'L') + rsPx(x).toFixed(1) + ',' + rsPy(rsF(x)).toFixed(1) + ' ';
    }
    return d.trim();
  })();
  function rsRectGeom(i, n) {
    const dx = (RS_XMAX - RS_XMIN) / n;
    const x0 = RS_XMIN + i * dx;
    const py = rsPy(rsF(x0));
    const px0 = rsPx(x0), px1 = rsPx(x0 + dx);
    return { x: px0, y: py, width: Math.max(0.2, px1 - px0 - 0.5), height: Math.max(0, RS_BASE_Y - py) };
  }
  function rsTileSVG() {
    let rects = '';
    for (let i = 0; i < RS_MAX_N; i++) {
      if (i < RS_MIN_N) {
        const g = rsRectGeom(i, RS_MIN_N);
        rects += `<rect class="rs-rect" data-i="${i}" x="${g.x.toFixed(1)}" y="${g.y.toFixed(1)}" width="${g.width.toFixed(1)}" height="${g.height.toFixed(1)}"/>`;
      } else {
        rects += `<rect class="rs-rect" data-i="${i}" style="display:none"/>`;
      }
    }
    return `<svg class="rs-tile" viewBox="0 0 100 100">
      <line class="axis-line" x1="${RS_PAD_L}" y1="${RS_BASE_Y}" x2="${RS_PAD_L}" y2="4"/>
      <line class="axis-line" x1="6" y1="${RS_BASE_Y}" x2="96" y2="${RS_BASE_Y}"/>
      ${rects}
      <path class="curve-path" d="${RS_CURVE_D}"/>
    </svg>`;
  }
  function rsUpdateRects(svg, n) {
    const els = svg.querySelectorAll('.rs-rect');
    els.forEach((el, i) => {
      if (i >= n) { el.style.display = 'none'; return; }
      el.style.display = '';
      const g = rsRectGeom(i, n);
      el.setAttribute('x', g.x.toFixed(1));
      el.setAttribute('y', g.y.toFixed(1));
      el.setAttribute('width', g.width.toFixed(1));
      el.setAttribute('height', g.height.toFixed(1));
    });
  }
  var RS_RAMP_MS = 2200, RS_HOLD_MS = 550, RS_LOOP_MS = RS_RAMP_MS + RS_HOLD_MS;
  function rsEase(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
  var rsSpins = new Map();
  function rsStartSpin(svg) {
    if (rsSpins.has(svg)) return;
    const start = performance.now();
    function frame(now) {
      const t = (now - start) % RS_LOOP_MS;
      const n = Math.round(RS_MIN_N + (RS_MAX_N - RS_MIN_N) * rsEase(t / RS_RAMP_MS));
      rsUpdateRects(svg, n);
      rsSpins.set(svg, requestAnimationFrame(frame));
    }
    rsSpins.set(svg, requestAnimationFrame(frame));
  }
  function rsStopSpin(svg) {
    const id = rsSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    rsSpins.delete(svg);
    rsUpdateRects(svg, RS_MIN_N);
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.rs-tile');
    if (svg) rsStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.rs-tile');
    if (svg) rsStopSpin(svg);
  });

  // ---------- Secant-to-Tangent Line Explorer card tile (tileType: 'secantTangent' in js/data.js) ----------
  // Mirrors the applet's own core move rather than the generic curve+dot tile: a bold, dashed
  // .st-tan line is the always-visible tangent "target" (same convention as Taylor Series'
  // .ts-target) sitting at the parabola's vertex -- a horizontal tangent, the clearest and most
  // recognizable case -- and the solid .st-sec secant line rotates into alignment with it as h
  // shrinks, with .st-dotQ sliding along the curve toward the fixed point .st-dotP at that vertex.
  // Real f(x)=0.4x^2 geometry, not decoration. stStartSpin/stUpdate rewrite .st-sec's endpoints and
  // .st-dotQ's position every frame (a genuine geometry change, like rsUpdateRects, not an opacity
  // fade), easing h from ST_H_START down to ST_H_END on a log-ish curve (matching the real
  // applet's log-scaled slider), holding briefly once secant and tangent are visually merged, then
  // snapping back to the "before" picture and repeating. At rest the tile shows that "before"
  // picture (h at its largest, secant clearly separated from the tangent target).
  var ST_A = 0, ST_XMIN = -2.4, ST_XMAX = 2.4, ST_PAD = 8;
  var ST_SCALE_X = (100 - 2 * ST_PAD) / (ST_XMAX - ST_XMIN);
  var ST_YSPAN = 2.6, ST_SCALE_Y = (100 - 2 * ST_PAD) / ST_YSPAN;
  var ST_H_START = 1.6, ST_H_END = 0.05;
  function stF(x) { return 0.4 * x * x; }
  function stPx(x) { return ST_PAD + (x - ST_XMIN) * ST_SCALE_X; }
  function stPy(y) { return (100 - ST_PAD) - y * ST_SCALE_Y; }
  var ST_FA = stF(ST_A);
  var ST_FPRIME = 0.8 * ST_A;
  // Tangent and secant share this x-range, and it's built symmetric around the vertex (ST_A) --
  // not just "a little past Q's span" -- specifically so the horizontal tangent line has equal
  // length on both sides of the vertex, per Kyle's request. The secant isn't held to that same
  // symmetry: since it has real slope, extending it across this same wide, symmetric range still
  // lets it behave asymmetrically on its own (its left extension dips away from the curve and gets
  // clipped by the viewBox sooner at large h, growing longer as h shrinks and the line flattens;
  // its right extension follows the curve upward and clips against the top edge instead) -- that
  // asymmetry is expected and fine, only the tangent's own length needs to match on both sides.
  var ST_HALF_SPAN = ST_H_START + 0.6;
  var ST_TX1 = ST_A - ST_HALF_SPAN;
  var ST_TX2 = ST_A + ST_HALF_SPAN;
  function stLineY(x0, y0, slope, x) { return y0 + slope * (x - x0); }
  var ST_CURVE_D = (function () {
    let d = '';
    const steps = 32;
    for (let i = 0; i <= steps; i++) {
      const x = ST_XMIN + (ST_XMAX - ST_XMIN) * i / steps;
      d += (i === 0 ? 'M' : 'L') + stPx(x).toFixed(1) + ',' + stPy(stF(x)).toFixed(1) + ' ';
    }
    return d.trim();
  })();
  var ST_P = { x: stPx(ST_A), y: stPy(ST_FA) };
  var ST_T1 = { x: stPx(ST_TX1), y: stPy(stLineY(ST_A, ST_FA, ST_FPRIME, ST_TX1)) };
  var ST_T2 = { x: stPx(ST_TX2), y: stPy(stLineY(ST_A, ST_FA, ST_FPRIME, ST_TX2)) };
  function stSecantGeom(h) {
    const xq = ST_A + h, fq = stF(xq), slope = (fq - ST_FA) / h;
    return {
      S1: { x: stPx(ST_TX1), y: stPy(stLineY(ST_A, ST_FA, slope, ST_TX1)) },
      S2: { x: stPx(ST_TX2), y: stPy(stLineY(ST_A, ST_FA, slope, ST_TX2)) },
      Q: { x: stPx(xq), y: stPy(fq) },
    };
  }
  function stTileSVG() {
    const g = stSecantGeom(ST_H_START);
    return `<svg class="st-tile" viewBox="0 0 100 100">
      <path class="curve-path" d="${ST_CURVE_D}"/>
      <line class="st-tan" x1="${ST_T1.x.toFixed(1)}" y1="${ST_T1.y.toFixed(1)}" x2="${ST_T2.x.toFixed(1)}" y2="${ST_T2.y.toFixed(1)}"/>
      <line class="st-sec" x1="${g.S1.x.toFixed(1)}" y1="${g.S1.y.toFixed(1)}" x2="${g.S2.x.toFixed(1)}" y2="${g.S2.y.toFixed(1)}"/>
      <circle class="st-dotP" cx="${ST_P.x.toFixed(1)}" cy="${ST_P.y.toFixed(1)}" r="3"/>
      <circle class="st-dotQ" cx="${g.Q.x.toFixed(1)}" cy="${g.Q.y.toFixed(1)}" r="3"/>
    </svg>`;
  }
  function stUpdate(svg, h) {
    const g = stSecantGeom(h);
    const sec = svg.querySelector('.st-sec');
    sec.setAttribute('x1', g.S1.x.toFixed(1)); sec.setAttribute('y1', g.S1.y.toFixed(1));
    sec.setAttribute('x2', g.S2.x.toFixed(1)); sec.setAttribute('y2', g.S2.y.toFixed(1));
    const dotQ = svg.querySelector('.st-dotQ');
    dotQ.setAttribute('cx', g.Q.x.toFixed(1)); dotQ.setAttribute('cy', g.Q.y.toFixed(1));
  }
  var ST_SWEEP_MS = 2200, ST_HOLD_MS = 550, ST_LOOP_MS = ST_SWEEP_MS + ST_HOLD_MS;
  function stEase(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
  var stSpins = new Map();
  function stStartSpin(svg) {
    if (stSpins.has(svg)) return;
    const start = performance.now();
    function frame(now) {
      const t = (now - start) % ST_LOOP_MS;
      const h = t <= ST_SWEEP_MS
        ? ST_H_START * Math.pow(ST_H_END / ST_H_START, stEase(t / ST_SWEEP_MS))
        : ST_H_END;
      stUpdate(svg, h);
      stSpins.set(svg, requestAnimationFrame(frame));
    }
    stSpins.set(svg, requestAnimationFrame(frame));
  }
  function stStopSpin(svg) {
    const id = stSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    stSpins.delete(svg);
    stUpdate(svg, ST_H_START);
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.st-tile');
    if (svg) stStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.st-tile');
    if (svg) stStopSpin(svg);
  });

  // ---------- Lagrange Multipliers Explorer card tile (tileType: 'lagrangeLevel' in js/data.js) ----------
  // A level curve (circle) growing from small, past the exact moment it just touches the fixed
  // constraint line, into a visible crossing, and back -- not the generic curve+dot tile, since the
  // real applet's whole point is a closed level set brushing a fixed curve, not a point traveling
  // along an open path. LG_TANGENT_R is computed as the real perpendicular distance from the
  // circle's center to the line (point-to-line distance formula), so the green flip below lines up
  // with an exact, computed tangency rather than a hand-eyeballed radius.
  var LG_LINE_P0 = { x: 12, y: 82 }, LG_LINE_P1 = { x: 88, y: 15 };
  var LG_CENTER = { x: 20, y: 20 };
  var LG_R_MIN = 4, LG_R_MAX = 58;
  var LG_TANGENT_R = (function () {
    const dx = LG_LINE_P1.x - LG_LINE_P0.x, dy = LG_LINE_P1.y - LG_LINE_P0.y;
    const cx = LG_CENTER.x - LG_LINE_P0.x, cy = LG_CENTER.y - LG_LINE_P0.y;
    return Math.abs(dx * cy - dy * cx) / Math.sqrt(dx * dx + dy * dy);
  })();
  var LG_TANGENT_TOL = 1.4;
  var LG_LOOP_MS = 2800;
  function lgEase(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
  function lgRadiusAt(cyclePos) {
    const tri = cyclePos < 0.5 ? cyclePos * 2 : 2 - cyclePos * 2;
    return LG_R_MIN + (LG_R_MAX - LG_R_MIN) * lgEase(tri);
  }
  function lgTileSVG() {
    return `<svg class="lg-tile" viewBox="0 0 100 100">
      <line class="lg-constraint" x1="${LG_LINE_P0.x}" y1="${LG_LINE_P0.y}" x2="${LG_LINE_P1.x}" y2="${LG_LINE_P1.y}"/>
      <circle class="lg-level" cx="${LG_CENTER.x}" cy="${LG_CENTER.y}" r="${LG_R_MIN}"/>
    </svg>`;
  }
  var lgSpins = new Map();
  function lgStartSpin(svg) {
    if (lgSpins.has(svg)) return;
    const circleEl = svg.querySelector('.lg-level');
    const start = performance.now();
    function frame(now) {
      const cyclePos = ((now - start) % LG_LOOP_MS) / LG_LOOP_MS;
      const r = lgRadiusAt(cyclePos);
      circleEl.setAttribute('r', r.toFixed(1));
      circleEl.classList.toggle('lg-level-tangent', Math.abs(r - LG_TANGENT_R) < LG_TANGENT_TOL);
      lgSpins.set(svg, requestAnimationFrame(frame));
    }
    lgSpins.set(svg, requestAnimationFrame(frame));
  }
  function lgStopSpin(svg) {
    const id = lgSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    lgSpins.delete(svg);
    const circleEl = svg.querySelector('.lg-level');
    if (circleEl) { circleEl.setAttribute('r', LG_R_MIN); circleEl.classList.remove('lg-level-tangent'); }
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.lg-tile');
    if (svg) lgStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.lg-tile');
    if (svg) lgStopSpin(svg);
  });

  // ---------- Related Rates Studio card tile (tileType: 'relatedRates' in js/data.js) ----------
  // A point-down cone tank (the applet's own default shape), filling as f eases from RR_F_START up
  // to RR_F_END and holding, then resetting. Drawn with the same 3D-perspective convention the real
  // applet's own TankScenario uses for every shape: a flattened rim ellipse (ry = rx * an ellipse
  // ratio, not a circle) rather than a flat-topped triangle, straight side walls tangent to the
  // ellipse's own left/right extremes, and the water's top surface is its own ellipse sitting over
  // an elliptical-bottomed fill path -- mirrors the real app's `... A rCurrentPx waterRimRy 0 0 0 ...`
  // arc-based water path (RbottomPx is 0 for a point-down cone there too, since the apex has no
  // radius, so the path collapses to the same apex-to-arc-to-apex teardrop shape used here).
  // .rr-water-fill/.rr-water-surf are rewritten every frame via rrUpdate (real geometry, like
  // rs-rect/st-sec, not an opacity fade). The dh/dt readout echoes the app's own Readout component
  // (small uppercase label over a bold value) and uses real dh/dt = C / f^2 cone math (constant
  // dV/dt divided by the shrinking cross-sectional area) so the number is always positive and
  // genuinely decelerates as the tank fills, exactly like the real applet's own DH/DT card -- the
  // specific constant C is tuned only for a readable two-decimal range at this tile's tiny scale,
  // not for real-world units.
  var RR_CX = 50, RR_APEX_Y = 84, RR_RIM_Y = 16, RR_RIM_RX = 24, RR_ELLIPSE_K = 0.24;
  var RR_RIM_RY = RR_RIM_RX * RR_ELLIPSE_K;
  var RR_F_START = 0.16, RR_F_END = 1.0, RR_DHDT_C = 0.05;
  function rrWaterGeom(f) {
    const rx = f * RR_RIM_RX;
    return { rx, ry: rx * RR_ELLIPSE_K, y: RR_APEX_Y - f * (RR_APEX_Y - RR_RIM_Y) };
  }
  function rrWaterPath(g) {
    if (g.rx <= 0.01) return '';
    const xL = (RR_CX - g.rx).toFixed(1), xR = (RR_CX + g.rx).toFixed(1), y = g.y.toFixed(1);
    return `M ${RR_CX} ${RR_APEX_Y} L ${xL} ${y} A ${g.rx.toFixed(1)} ${g.ry.toFixed(1)} 0 0 0 ${xR} ${y} Z`;
  }
  function rrDhdt(f) { return RR_DHDT_C / (f * f); }
  function rrTileSVG() {
    const g = rrWaterGeom(RR_F_START);
    return `<svg class="rr-tile" viewBox="0 0 100 100">
      <path class="rr-water-fill" d="${rrWaterPath(g)}"/>
      <ellipse class="rr-water-surf" cx="${RR_CX}" cy="${g.y.toFixed(1)}" rx="${g.rx.toFixed(1)}" ry="${g.ry.toFixed(1)}"/>
      <line class="rr-side" x1="${RR_CX - RR_RIM_RX}" y1="${RR_RIM_Y}" x2="${RR_CX}" y2="${RR_APEX_Y}"/>
      <line class="rr-side" x1="${RR_CX + RR_RIM_RX}" y1="${RR_RIM_Y}" x2="${RR_CX}" y2="${RR_APEX_Y}"/>
      <ellipse class="rr-rim" cx="${RR_CX}" cy="${RR_RIM_Y}" rx="${RR_RIM_RX}" ry="${RR_RIM_RY}"/>
      <text class="rr-label" x="97" y="76" text-anchor="end">dh/dt</text>
      <text class="rr-value" x="97" y="90" text-anchor="end">${rrDhdt(RR_F_START).toFixed(2)}</text>
    </svg>`;
  }
  function rrUpdate(svg, f) {
    const g = rrWaterGeom(f);
    svg.querySelector('.rr-water-fill').setAttribute('d', rrWaterPath(g));
    const surf = svg.querySelector('.rr-water-surf');
    surf.setAttribute('cy', g.y.toFixed(1));
    surf.setAttribute('rx', g.rx.toFixed(1));
    surf.setAttribute('ry', g.ry.toFixed(1));
    svg.querySelector('.rr-value').textContent = rrDhdt(f).toFixed(2);
  }
  var RR_RAMP_MS = 2400, RR_HOLD_MS = 550, RR_LOOP_MS = RR_RAMP_MS + RR_HOLD_MS;
  function rrEase(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
  var rrSpins = new Map();
  function rrStartSpin(svg) {
    if (rrSpins.has(svg)) return;
    const start = performance.now();
    function frame(now) {
      const t = (now - start) % RR_LOOP_MS;
      const f = t <= RR_RAMP_MS
        ? RR_F_START + (RR_F_END - RR_F_START) * rrEase(t / RR_RAMP_MS)
        : RR_F_END;
      rrUpdate(svg, f);
      rrSpins.set(svg, requestAnimationFrame(frame));
    }
    rrSpins.set(svg, requestAnimationFrame(frame));
  }
  function rrStopSpin(svg) {
    const id = rrSpins.get(svg);
    if (id) cancelAnimationFrame(id);
    rrSpins.delete(svg);
    rrUpdate(svg, RR_F_START);
  }
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    const svg = card && card.querySelector('svg.rr-tile');
    if (svg) rrStartSpin(svg);
  });
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest && e.target.closest('.applet-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const svg = card.querySelector('svg.rr-tile');
    if (svg) rrStopSpin(svg);
  });

  // ---------- v18: unitColor is only ever passed from tier3BodyHTML (unit-grouped pages) —
  // coursePreviewsHTML calls these with no second argument, so top-level pages get no accent bar ----------
  // v20: a real <a href> (not a <div onclick>) whenever the applet has a real launchUrl, so
  // right-click gives the browser's native "Open link in new tab/window" — a plain click still
  // navigates in the same tab exactly as launchApplet() always did, since that's just what
  // clicking an <a href> does by default. Placeholder ('#'/empty) applets stay a plain <div> with
  // no href at all, matching the existing no-op convention for unlinked cards elsewhere in the site
  // rather than giving them a dead link to right-click.
  function appletCardHTML(a, unitColor) {
    const styleAttr = unitColor ? ` style="--unit-color:${unitColor};"` : '';
    const isPlaceholder = !a.launchUrl || a.launchUrl === '#';
    const tag = isPlaceholder ? 'div' : 'a';
    const hrefAttr = isPlaceholder ? '' : ` href="${appletHref(a)}"`;
    return `<${tag} class="applet-card"${styleAttr}${hrefAttr}>
      <div class="ac-eyebrow">Applet</div>
      <div class="ac-title">${a.title}</div>
      <div class="ac-body">
        <div class="ac-tile">${tileSVG(a)}</div>
        <div class="ac-desc">${a.desc}<span class="course-tag">${a.course}</span>${a.underConstruction ? `<span class="item-pill in-progress-pill uc-pill">Under Construction</span>` : ''}${recentBadgeHTML(a.updated)}</div>
      </div>
    </${tag}>`;
  }

  function cardHTML(i, unitColor) {
    const styleAttr = unitColor ? ` style="--unit-color:${unitColor};"` : '';
    return `<div class="item-card"${styleAttr} onclick="openDetail('${i.id}')">
      <div class="item-eyebrow">${typeLabel[i.type]}</div>
      <div class="item-title">${i.title}</div>
      <div class="item-tag">${i.course}</div>
      <div>
        <span class="filetype-badge">${fileTypeLabel[i.type]}</span>
        ${i.subtype === 'Blended' ? `<span class="item-pill">Advanced</span>` : ''}
        ${i.inProgress ? `<span class="item-pill in-progress-pill">In Progress</span>` : ''}
        ${recentBadgeHTML(i.updated)}
      </div>
    </div>`;
  }

  // ---------- v18: sidebar content is now shared between the top-level typeBrowse page and the
  // course-specific tier3 page for the same type — same copy either way, since it's type-level,
  // not course-level, information. Icon now sits inline with the heading instead of stacked above it.
  // v20: an optional course param appends a course-specific Bulk Download (ZIP) section (see
  // js/downloads.js) below that same copy — only passed in on tier3 (which always has a specific
  // course, even when reached via openTier3('type', ...) off the top-level carousel), never on
  // typeBrowse, which spans every course at once and has no single course to bundle. ----------
  const sidebarTypes = ['LectureVideo', 'Worksheet', 'LectureGuideNotes'];

  function sidebarContentForType(type, course) {
    if (type === 'LectureVideo') {
      return `
        <div class="sidebar-header-row"><div class="sidebar-icon-inline">${typeIconSVG.LectureVideo}</div><h3>Lecture Videos on YouTube</h3></div>
        <a class="sidebar-channel-avatar" href="${youtubeChannelUrl}" target="_blank" rel="noopener" aria-label="Visit Professor Kyle Knee's YouTube channel"><img src="assets/youtube-avatar-800.png" alt="Professor Mathematics K² channel logo"></a>
        <p>${videosSidebarText}</p>
        ${fileLinkHTML(youtubeChannelUrl, 'Visit full channel', { newTab: true, tooltip: 'Channel link not yet added' })}
      `;
    }
    if (type === 'Worksheet') {
      return `
        <div class="sidebar-header-row"><div class="sidebar-icon-inline">${typeIconSVG.Worksheet}</div><h3>Worksheets</h3></div>
        <p>${worksheetsOrgText}</p>
        <p>${worksheetsUseText}</p>
        ${course ? worksheetDownloadSectionHTML(course) : ''}
      `;
    }
    if (type === 'LectureGuideNotes') {
      return `
        <div class="sidebar-header-row"><div class="sidebar-icon-inline">${typeIconSVG.LectureGuideNotes}</div><h3>Lecture Guides/Notes</h3></div>
        <p>${guidesOrgText}</p>
        <p>${guidesUseText}</p>
        ${course ? guideNotesDownloadSectionHTML(course) : ''}
      `;
    }
    return '';
  }

  function renderSidebar() {
    const card = document.getElementById('sidebar-card');
    card.className = 'sidebar-card';
    if (state.level === 'typeBrowse' || state.level === 'tier3') {
      const courseForDownload = state.level === 'tier3' ? state.course : null;
      card.innerHTML = sidebarContentForType(state.type, courseForDownload);
    } else if ((state.level === 'tier2' && state.entry === 'course') || state.level === 'section') {
      card.innerHTML = courseDownloadSidebarHTML(state.course);
    }
  }

  // ---------- v23: section pages. Every textbook section a course has material for gets one page
  // (#/course-materials/<course>/section-<key>) listing everything filed under it, split into Learn
  // (guides, videos, applets) and Practice (worksheets). They replace both the old unit pages and the
  // old per-item detail pages. The course landing page lists them inside one accordion per unit. ----------

  // Split sections (5.2.1, 5.2.2, ...) stay separate pages but sit under one clickable group row on the
  // course page. The group's name comes from here, keyed by the parent section number. The section
  // numbers themselves are never renamed, since the YouTube videos use them.
  const groupTitles = {
    'Calculus I': { '2.3': 'Computing Limits', '2.4': 'Continuity', '3.3': 'Basic Rules of Differentiation', '5.2': 'The Definite Integral', '5.3': 'The Fundamental Theorem of Calculus', '5.5': 'Integration by Substitution' },
    'Calculus II': { '3.1': 'Sequences', '3.4': 'Integral Test & p-Series Test', '5.3': 'Calculus with Polar Curves', '5.4': 'Conic Sections' },
    'Calculus III': { '4.6': 'Triple Integrals in Cylindrical & Spherical Coordinates', '5.2': 'Line Integrals' },
  };

  // Same chapter -> unit mapping unitOf() uses, but for one section string, so an item that lists
  // sections in more than one place can be placed section by section.
  function unitOfSection(course, s) {
    const chapter = s.split('.')[0] || '0';
    const merge = unitMergeOverrides[course];
    return (merge && merge[chapter]) || chapter;
  }
  function sectionKeyCompare(a, b) {
    const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
      const d = (pa[i] || 0) - (pb[i] || 0);
      if (d) return d;
    }
    return 0;
  }
  // 5.2.1 -> 5.2; a two-part section has no parent.
  function parentKeyOf(s) {
    const p = s.split('.');
    return p.length > 2 ? p.slice(0, 2).join('.') : null;
  }
  // X.0 is the sort-first placeholder for a unit's Skills Check and X.999 the sort-last one for its
  // review packet: real pages, but with no section number to show.
  function isUnnumberedKey(s) {
    const minor = s.split('.')[1];
    return minor === '0' || minor === '999';
  }
  function isSkillsCheckKey(s) { return s.split('.')[1] === '0'; }
  // The label most of these items agree on, skipping ones that span several sections (their label
  // names all of them). Ties go to the earliest item.
  function commonLabel(list) {
    const counts = new Map();
    list.forEach(i => { if (i.sectionLabel && (i.sections || []).length === 1) counts.set(i.sectionLabel, (counts.get(i.sectionLabel) || 0) + 1); });
    let best = '', bestN = 0;
    counts.forEach((n, label) => { if (n > bestN) { best = label; bestN = n; } });
    return best;
  }

  // Builds (once per course) the list of section pages and what goes on each:
  //   pages     every page in course order: { key, num, title, unit, group, items }
  //   byKey     page lookup by key ('resources' included when the course has resource items)
  //   groups    split-section groups by parent key: { key, title, unit, pages }
  //   itemPages item id -> the page keys it appears on (first one is where openDetail() sends it)
  const sectionModelCache = {};
  function sectionModel(course) {
    if (sectionModelCache[course]) return sectionModelCache[course];
    const courseItems = items.filter(i => i.course === course && !i.resource);
    const allKeys = [...new Set(courseItems.flatMap(i => i.sections || []))];
    const hasParts = new Set(allKeys.map(parentKeyOf).filter(Boolean));
    // A parent section with parts (5.5 over 5.5.1/5.5.2) is normally just a heading: its few items
    // (a worksheet covering all of 5.5) appear on every part's page instead. It gets a page of its
    // own only when it has its own Lecture Guide (Calc II's 5.4 Summary).
    const isPageKey = k => !hasParts.has(k) || courseItems.some(i => i.type === 'LectureGuideNotes' && i.sections.includes(k));
    const pageKeys = allKeys.filter(isPageKey).sort(sectionKeyCompare);
    const partsOf = k => pageKeys.filter(p => parentKeyOf(p) === k);
    const byKey = {};
    const pages = pageKeys.map(key => (byKey[key] = {
      key, num: isUnnumberedKey(key) ? '' : key, unit: unitOfSection(course, key),
      group: parentKeyOf(key) || (hasParts.has(key) ? key : null), items: []
    }));
    const itemPages = {};
    courseItems.forEach(i => {
      const keys = [...new Set((i.sections || []).flatMap(s => byKey[s] ? [s] : partsOf(s)))];
      itemPages[i.id] = keys;
      keys.forEach(k => byKey[k].items.push(i));
    });
    // A page's title is its own Lecture Guide's label when it has one (those are the cleanest), else
    // whatever label its other items agree on.
    pages.forEach(p => {
      const own = p.items.filter(i => i.sections.includes(p.key));
      const guide = own.find(i => i.type === 'LectureGuideNotes' && i.sections.length === 1 && i.sectionLabel);
      p.title = (guide && guide.sectionLabel) || commonLabel(own) || commonLabel(p.items) || (isSkillsCheckKey(p.key) ? 'Skills Check' : p.key);
    });
    const groups = {};
    pages.forEach(p => {
      if (!p.group) return;
      (groups[p.group] = groups[p.group] || { key: p.group, unit: p.unit, pages: [] }).pages.push(p);
    });
    Object.values(groups).forEach(g => {
      g.title = (groupTitles[course] && groupTitles[course][g.key])
        || commonLabel(courseItems.filter(i => i.sections.includes(g.key))) || g.pages[0].title;
    });
    const res = items.filter(i => i.course === course && i.resource);
    if (res.length) {
      byKey.resources = { key: 'resources', num: '', unit: 'resources', group: null, title: 'Resources', items: res };
      res.forEach(i => { itemPages[i.id] = ['resources']; });
    }
    return (sectionModelCache[course] = { pages, byKey, groups, itemPages });
  }
  function sectionPage(course, key) { return sectionModel(course).byKey[key] || null; }
  function itemHomeKey(item) {
    const keys = sectionModel(item.course).itemPages[item.id];
    return keys && keys.length ? keys[0] : null;
  }
  function pageShortLabel(p) { return p.num || p.title; }
  function pageNavLabel(p) { return p.num ? 'Section ' + p.num : p.title; }
  function sectionHref(course, key) { return '#' + statePath({ level: 'section', course, key }); }

  // "Also covers 5.2.3" / "Covers all of 5.2 and 5.3": shown on a card whose item spans more than
  // the page it's on. A parent section that has no page of its own reads as "all of 5.5".
  function coverNote(item, page, model) {
    const secs = item.sections || [];
    if (item.reviewNote) return item.reviewNote;
    if (page.key === 'resources' || (secs.length === 1 && secs[0] === page.key)) return '';
    const list = arr => arr.length <= 2 ? arr.join(' and ') : arr.slice(0, -1).join(', ') + ', and ' + arr[arr.length - 1];
    if (secs.includes(page.key)) return 'Also covers ' + list(secs.filter(s => s !== page.key).map(s => model.byKey[s] ? s : 'all of ' + s));
    return 'Covers all of ' + list(secs);
  }

  // ---------- v23: sliding two-way toggle (Browse by topic/type, PDF/Word, Standard/Blended). Same
  // motion as the applets' toggles: a white thumb sliding over a soft track (see .seg in
  // css/styles.css). pickSeg moves the thumb first; a handler that re-renders the page waits for the
  // slide to finish, since re-rendering would replace the toggle mid-animation. ----------
  const SEG_SLIDE_MS = 320;  // matches .seg-thumb's transition in css/styles.css
  function segHTML(labels, active, handler, cls) {
    return `<div class="seg${cls ? ' ' + cls : ''}" data-i="${active}" role="group">
      <span class="seg-thumb"></span>${labels.map((l, k) => `<button type="button" aria-pressed="${k === active}" onclick="pickSeg(this, ${k}, '${handler}')">${l}</button>`).join('')}
    </div>`;
  }
  function pickSeg(btn, k, handler) {
    const seg = btn.closest('.seg');
    if (seg.dataset.i === String(k)) return;
    seg.dataset.i = k;
    seg.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', String(j === k)));
    if (handler === 'setFileFormat') setFileFormat(k);   // swaps buttons in place, no re-render
    else setTimeout(() => window[handler](k), SEG_SLIDE_MS);
  }

  // ---------- v23: file buttons. One PDF/Word switch per page decides what every Guide/Notes/
  // Worksheet/Solutions button opens, so a card never needs more than two buttons. PDFs open in a
  // new tab; Word files download (their .docx twin sits next to the PDF — see noWordFiles in
  // js/data.js). The choice is remembered per browser, as a convenience only. ----------
  const FILE_FORMAT_KEY = 'cm-file-format';
  let fileFormat = 'pdf';
  try { if (localStorage.getItem(FILE_FORMAT_KEY) === 'word') fileFormat = 'word'; } catch (e) { /* ignore */ }
  const pdfIconSVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>`;
  const wordBtnIconSVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6v18h12V7z"/><path d="M8.5 11l1.5 6 2-4.5 2 4.5 1.5-6"/></svg>`;
  const playIconSVG = `<svg class="fill-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;
  const openIconSVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>`;
  function disabledBtnHTML(pdf, label, icon, tip) {
    return `<span class="tooltip-wrap" data-pdf="${pdf || ''}" data-label="${label}"><span class="sp-btn disabled" aria-disabled="true">${icon}${label}</span><span class="tooltip-bubble">${tip}</span></span>`;
  }
  function fileBtnHTML(pdf, label) {
    if (!pdf || pdf === '#') return disabledBtnHTML(pdf, label, pdfIconSVG, 'File not yet uploaded');
    if (fileFormat === 'word') {
      if (!/\.pdf$/i.test(pdf) || noWordFiles.includes(pdf)) return disabledBtnHTML(pdf, label, wordBtnIconSVG, 'Word version not available');
      return `<a class="sp-btn" data-pdf="${pdf}" data-label="${label}" href="${pdf.replace(/\.pdf$/i, '.docx')}" download>${wordBtnIconSVG}${label}</a>`;
    }
    return `<a class="sp-btn" data-pdf="${pdf}" data-label="${label}" href="${pdf}" target="_blank" rel="noopener">${pdfIconSVG}${label}</a>`;
  }
  function setFileFormat(k) {
    fileFormat = k ? 'word' : 'pdf';
    try { localStorage.setItem(FILE_FORMAT_KEY, fileFormat); } catch (e) { /* ignore */ }
    document.querySelectorAll('#page [data-pdf]').forEach(el => { el.outerHTML = fileBtnHTML(el.dataset.pdf, el.dataset.label); });
  }
  function fileFormatToggleHTML() {
    return segHTML(['PDF', 'Word'], fileFormat === 'word' ? 1 : 0, 'setFileFormat', 'seg-sm');
  }

  // Playlist size, from videoCount/videoSeconds in js/data.js (counted off the YouTube playlists).
  function runtimeText(sec) {
    const m = Math.round(sec / 60);
    return m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ' ' + (m % 60) + ' min' : ''}`;
  }
  function videoMetaText(i) {
    if (!i.videoCount) return '';
    return `${i.videoCount} video${i.videoCount === 1 ? '' : 's'}${i.videoSeconds ? ' · ' + runtimeText(i.videoSeconds) : ''}`;
  }

  // At most two buttons per item. A Guide/Notes item with only one file (some resource sheets) gets
  // a single "Open" button; a Skills Check's pair is a practice set and its solutions.
  function itemButtonsHTML(i) {
    if (i.type === 'Worksheet') {
      return fileBtnHTML(i.worksheetFile, 'Worksheet') + (i.hasSolutions !== false ? fileBtnHTML(i.solutionsFile, 'Solutions') : '');
    }
    if (i.type === 'LectureGuideNotes') {
      const files = [i.guideFile, i.notesFile].filter(Boolean);
      if (files.length === 1) return fileBtnHTML(files[0], 'Open');
      const skills = isSkillsCheckKey((i.sections || [''])[0]);
      return fileBtnHTML(i.guideFile, skills ? 'Practice' : 'Guide') + fileBtnHTML(i.notesFile, skills ? 'Solutions' : 'Notes');
    }
    if (i.type === 'LectureVideo') {
      if (i.inProgress || !i.playlistUrl || i.playlistUrl === '#') return '';
      return `<a class="sp-btn" href="${i.playlistUrl}" target="_blank" rel="noopener">${playIconSVG}Watch playlist</a>`;
    }
    if (i.type === 'Applet') {
      if (!i.launchUrl || i.launchUrl === '#') return '';
      return `<a class="sp-btn" href="${appletHref(i)}">${openIconSVG}Open applet</a>`;
    }
    return '';
  }
  const cardTypeName = { LectureGuideNotes: 'Lecture Guide/Notes', LectureVideo: 'Lecture Videos', Worksheet: 'Worksheet', Applet: 'Applet' };
  // List rows on the type pages show the section's topic, not the full catalog title ("2.2 Limits ...
  // — Lecture Videos"): the type and section number are already on screen. Applets and course-wide
  // resources keep their own titles.
  function itemShortTitle(i) {
    return (i.type === 'Applet' || i.resource) ? resourceTitle(i) : (i.sectionLabel || i.title);
  }
  // A resource's catalog title ends in "(Advanced)" for Blended ones; the Blended/Honors tag shown
  // beside it already says so.
  function resourceTitle(i) { return i.title.replace(/ \(Advanced\)$/, ''); }
  function itemPillsHTML(i, showSubtype) {
    return (showSubtype && i.subtype === 'Blended' ? ` <span class="item-pill">Blended/Honors</span>` : '')
      + (i.inProgress ? ` <span class="item-pill in-progress-pill">In Progress</span>` : '')
      + (i.underConstruction ? ` <span class="item-pill in-progress-pill">Under Construction</span>` : '')
      + (isRecentlyUpdated(i.updated) ? ' ' + recentBadgeHTML(i.updated) : '');
  }

  // ---------- v23: section-page cards carry a label instead of a title. The page header already
  // names the section, so repeating it on every card was clutter. Worksheets are labeled by what
  // they're for:
  //   Standard  the section's own worksheet. A section with no worksheet of its own (2.3.2, 5.4.1-3,
  //             ...) gets its combined one here instead, with an "Also covers" note.
  //   Summary   a Standard worksheet spanning more than this section, on a section that also has its
  //             own (Calc I's 5.5 Substitution sheet on 5.5.1).
  //   Review    a worksheet marked review: true in js/data.js (Calc I's Integration Review, on every
  //             5.5 part), with its own reviewNote in place of the usual "Covers all of" line.
  //   Advanced  every Blended/Honors worksheet (subtype 'Blended').
  // A Skills Check's practice set is Practice too. Titles stay only where nothing else would say what
  // the card is: applet names, and the items on a course's Resources page. ----------
  function practiceKind(i, page) {
    if (i.subtype === 'Blended') return 'advanced';
    if (i.review) return 'review';
    if (i.type !== 'Worksheet' || page.key === 'resources') return 'standard';
    const onlyHere = i.sections.length === 1 && i.sections[0] === page.key;
    const hasOwn = page.items.some(w => w.type === 'Worksheet' && w.subtype !== 'Blended' && w.sections.length === 1 && w.sections[0] === page.key);
    return (onlyHere || !hasOwn) ? 'standard' : 'summary';
  }
  const practiceKindRank = { standard: 0, summary: 1, review: 2, advanced: 3 };
  const practiceKindLabel = { standard: 'Standard worksheet', summary: 'Summary worksheet', review: 'Review worksheet', advanced: 'Advanced worksheet' };
  function isSkillsCheckItem(i) { return i.type === 'LectureGuideNotes' && isSkillsCheckKey((i.sections || [''])[0]); }
  function isPracticeItem(i) { return i.type === 'Worksheet' || isSkillsCheckItem(i); }
  function cardLabelOf(i, page) {
    if (page.key === 'resources' || i.type === 'Applet') return resourceTitle(i);
    if (isSkillsCheckItem(i)) return 'Skills Check practice';
    if (i.type === 'Worksheet') return practiceKindLabel[practiceKind(i, page)];
    if (i.type === 'LectureGuideNotes') return 'Guide & Notes';
    return 'Videos';
  }
  function sectionCardHTML(i, page, model) {
    const notes = [
      page.key === 'resources' ? cardTypeName[i.type] : (i.type === 'Applet' ? 'Applet' : ''),
      i.type === 'LectureVideo' ? videoMetaText(i) : '',
      coverNote(i, page, model)
    ].filter(Boolean);
    const btns = itemButtonsHTML(i);
    return `<div class="sp-card" id="card-${i.id}">
      <div class="sp-card-head">
        <span class="sp-type-icon" title="${cardTypeName[i.type]}">${typeIconSVG[i.type]}</span>
        <div class="sp-card-text">
          <div class="sp-label">${cardLabelOf(i, page)}${itemPillsHTML(i, true)}</div>
          ${notes.map(t => `<div class="sp-note">${t}</div>`).join('')}
        </div>
      </div>
      ${btns ? `<div class="sp-btns">${btns}</div>` : ''}
    </div>`;
  }

  // Learn: guide, videos, applets. Practice: Standard, then Summary, then Advanced; within a kind,
  // items filed under this exact section come before ones that only reach it by covering its whole
  // parent ("Covers all of 5.2 and 5.3").
  const sectionTypeRank = { LectureGuideNotes: 0, LectureVideo: 1, Applet: 2, Worksheet: 3 };
  function sectionItemCompare(a, b) {
    return (sectionTypeRank[a.type] - sectionTypeRank[b.type])
      || ((a.subtype === 'Blended') - (b.subtype === 'Blended'))
      || (((a.sections || []).length > 1) - ((b.sections || []).length > 1))
      || sectionCompare(a, b);
  }
  // Previous/next run through every section page of the course in order, across units. On desktop
  // they're small pills in the section header; on phones a slim bar sticks to the bottom of the
  // screen instead (see .pn-bar in css/styles.css).
  function pnLinkHTML(course, p, dir) {
    if (!p) return '<span class="pn-empty"></span>';
    return `<a class="pn-link" href="${sectionHref(course, p.key)}" onclick="openSection('${course}','${p.key}'); return false;" title="${p.title}">${dir < 0 ? chevronLeftSVG : ''}<span>${pageNavLabel(p)}</span>${dir > 0 ? chevronRightSVG : ''}</a>`;
  }
  const learnIconSVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/></svg>`;
  const practiceIconSVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>`;
  function sectionPageHTML(course, key) {
    const model = sectionModel(course);
    const page = model.byKey[key];
    const direct = i => (i.sections || []).includes(key) ? 0 : 1;
    const learn = page.items.filter(i => !isPracticeItem(i)).sort(sectionItemCompare);
    const practice = page.items.filter(isPracticeItem).sort((a, b) =>
      (practiceKindRank[practiceKind(a, page)] - practiceKindRank[practiceKind(b, page)]) || (direct(a) - direct(b)) || sectionItemCompare(a, b));
    const isRes = page.unit === 'resources';
    const color = isRes ? 'var(--border)' : unitColorMap(courseUnitKeys(course))[page.unit];
    const group = page.group ? model.groups[page.group] : null;
    const split = group && group.pages.length > 1;
    const eyebrow = isRes ? `${course} · Course-wide`
      : (split ? `Unit ${unitLabel(course, page.unit)} · ${group.key} ${group.title}` : `Unit ${unitLabel(course, page.unit)} · ${unitTitle(course, page.unit)}`);
    const idx = model.pages.indexOf(page);
    const prev = idx > 0 ? model.pages[idx - 1] : null;
    const next = idx >= 0 && idx < model.pages.length - 1 ? model.pages[idx + 1] : null;
    const hasFiles = page.items.some(i => i.type === 'Worksheet' || i.type === 'LectureGuideNotes');
    // v24: Learn and Practice are two tinted panels, each item a full-width row inside. Rows only ever
    // stack, so adding an applet or a third worksheet makes a panel taller without moving anything
    // else; on wide screens the panels sit side by side at a fixed half each (.sp-split).
    const column = (label, cls, icon, arr) => arr.length ? `<section class="sp-col sp-col-${cls}">
        <div class="sp-col-head"><span class="sp-col-icon">${icon}</span>${label}</div>
        <div class="sp-cards">${arr.map(i => sectionCardHTML(i, page, model)).join('')}</div>
      </section>` : '';
    const both = learn.length && practice.length;
    const mid = split ? `${page.num || group.key} · part ${group.pages.indexOf(page) + 1} of ${group.pages.length}` : (isRes ? 'Resources' : `Unit ${unitLabel(course, page.unit)}`);
    return `
      <div class="sp-head" style="--unit-color:${color};">
        <div class="sp-head-top">
          <div class="sp-head-text">
            <div class="sp-eyebrow">${eyebrow}</div>
            <h1 class="sp-title">${page.num ? `<span class="sp-num">${page.num}</span>` : ''}${page.title}</h1>
          </div>
          ${isRes ? '' : `<div class="pn-pills">${prev ? pnLinkHTML(course, prev, -1) : ''}${next ? pnLinkHTML(course, next, 1) : ''}</div>`}
        </div>
        ${hasFiles ? `<div class="sp-fmt"><span>Open files as</span>${fileFormatToggleHTML()}</div>` : ''}
      </div>
      <div class="sp-body${both ? ' sp-split' : ''}">
        ${column('Learn', 'learn', learnIconSVG, learn)}
        ${column('Practice', 'practice', practiceIconSVG, practice)}
      </div>
      ${page.items.length ? '' : '<div class="empty-state">Nothing here yet.</div>'}
      ${isRes ? '' : `<div class="pn-bar">${pnLinkHTML(course, prev, -1)}<span class="pn-mid">${mid}</span>${pnLinkHTML(course, next, 1)}</div>`}`;
  }

  // ---------- v23: course landing page, "Browse by topic": one accordion per unit, listing its
  // section pages. Split sections sit under a group row that opens in place. One unit, and one group
  // inside it, open at a time; which ones are open is kept on the history entry (replaceState), so
  // coming back from a section page finds the same accordion open. ----------
  const sectionRowTypeOrder = ['LectureGuideNotes', 'Worksheet', 'LectureVideo', 'Applet'];
  function sectionRowHTML(course, p) {
    const icons = sectionRowTypeOrder.filter(t => p.items.some(i => i.type === t))
      .map(t => `<span title="${cardTypeName[t]}">${typeIconSVG[t]}</span>`).join('');
    return `<a class="sec-row" href="${sectionHref(course, p.key)}" onclick="openSection('${course}','${p.key}'); return false;">
      <span class="sec-num">${p.num}</span><span class="sec-t">${p.title}</span>
      <span class="sec-icons">${icons}</span><span class="sec-go">${chevronRightSVG}</span>
    </a>`;
  }
  function unitAccordionHTML(course) {
    const model = sectionModel(course);
    const keys = courseUnitKeys(course);
    const colors = unitColorMap(keys);
    const accUnit = (u, color, numText, name, meta, rows, extraCls) => {
      const open = state.openUnit === u;
      return `<div class="acc-unit${extraCls || ''}${open ? ' open' : ''}" data-unit="${u}" style="--unit-color:${color};">
        <button type="button" class="acc-unit-btn" aria-expanded="${open}" onclick="toggleAccUnit(this)">
          <span class="acc-unit-num">${numText}</span><span class="acc-unit-name">${name}</span>
          <span class="acc-unit-meta">${meta}</span><span class="acc-chev">${chevronRightSVG}</span>
        </button>
        <div class="acc-body"><div class="acc-inner">${rows}</div></div>
      </div>`;
    };
    const units = keys.map(u => {
      const pages = model.pages.filter(p => p.unit === u);
      const shown = new Set();
      const rows = pages.map(p => {
        const g = p.group ? model.groups[p.group] : null;
        if (!g || g.pages.length < 2) return sectionRowHTML(course, p);
        if (shown.has(g.key)) return '';
        shown.add(g.key);
        const open = state.openUnit === u && state.openGroup === g.key;
        return `<div class="sec-grp${open ? ' open' : ''}" data-group="${g.key}">
          <button type="button" class="sec-row sec-grp-btn" aria-expanded="${open}" onclick="toggleSecGroup(this)">
            <span class="sec-num">${g.key}</span><span class="sec-t">${g.title}</span>
            <span class="sec-count">${g.pages.length} parts</span><span class="acc-chev">${chevronRightSVG}</span>
          </button>
          <div class="acc-body"><div class="acc-inner sec-grp-inner">${g.pages.map(gp => sectionRowHTML(course, gp)).join('')}</div></div>
        </div>`;
      }).join('');
      return accUnit(u, colors[u], `Unit ${unitLabel(course, u)}`, unitTitle(course, u), `${pages.length} section${pages.length === 1 ? '' : 's'}`, rows, '');
    });
    // Course-wide review packets and reference sheets: one row each, all opening the Resources page.
    const res = model.byKey.resources;
    if (res) {
      const rows = [...res.items].sort(sectionItemCompare).map(i => `<a class="sec-row" href="${sectionHref(course, 'resources')}" onclick="openSection('${course}','resources','${i.id}'); return false;">
          <span class="sec-num sec-num-icon">${typeIconSVG[i.type]}</span><span class="sec-t">${i.title}</span>
          <span class="sec-icons"></span><span class="sec-go">${chevronRightSVG}</span>
        </a>`).join('');
      units.push(accUnit('resources', 'var(--border)', 'Extras', 'Resources', `${res.items.length} item${res.items.length === 1 ? '' : 's'}`, rows, ' acc-unit-resources'));
    }
    return `<div class="acc-list">${units.join('')}</div>`;
  }
  function persistLandingState() {
    try { history.replaceState(state, '', '#' + statePath(state)); } catch (e) { /* ignore in restricted contexts */ }
  }
  function setAccOpen(el, btn, open) {
    el.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }
  function toggleAccUnit(btn) {
    const unit = btn.closest('.acc-unit');
    const opening = !unit.classList.contains('open');
    document.querySelectorAll('#page .acc-unit.open').forEach(u => setAccOpen(u, u.querySelector('.acc-unit-btn'), false));
    document.querySelectorAll('#page .sec-grp.open').forEach(g => setAccOpen(g, g.querySelector('.sec-grp-btn'), false));
    if (opening) setAccOpen(unit, btn, true);
    state.openUnit = opening ? unit.dataset.unit : null;
    state.openGroup = null;
    persistLandingState();
  }
  function toggleSecGroup(btn) {
    const grp = btn.closest('.sec-grp');
    const opening = !grp.classList.contains('open');
    grp.closest('.acc-inner').querySelectorAll('.sec-grp.open').forEach(g => setAccOpen(g, g.querySelector('.sec-grp-btn'), false));
    if (opening) setAccOpen(grp, btn, true);
    state.openGroup = opening ? grp.dataset.group : null;
    persistLandingState();
  }

  // ---------- v23: a course's Worksheets / Lecture Guides / Lecture Videos page lists each item as a
  // light row (section, topic, then the same file buttons as the section page, styled as text links)
  // instead of a grid of cards. The section and topic open that item's section page. ----------
  function sectionRangeText(secs) {
    const shown = (secs || []).filter(s => !isUnnumberedKey(s));
    if (!shown.length) return '';
    return shown.length === 1 ? shown[0] : `${shown[0]}–${shown[shown.length - 1]}`;
  }
  function typeRowHTML(i, showSubtype) {
    const key = itemHomeKey(i);
    const meta = i.type === 'LectureVideo' ? videoMetaText(i) : '';
    const href = key ? sectionHref(i.course, key) : '#';
    return `<div class="lrow">
      <a class="lrow-main" href="${href}" onclick="openDetail('${i.id}'); return false;">
        <span class="lrow-num">${i.resource ? '' : sectionRangeText(i.sections)}</span>
        <span class="lrow-t">${itemShortTitle(i)}${itemPillsHTML(i, showSubtype)}</span>
      </a>
      ${meta ? `<span class="lrow-meta">${meta}</span>` : ''}
      <span class="lrow-btns">${itemButtonsHTML(i)}</span>
    </div>`;
  }

  // ---------- v16: top-level course carousels (Applets / Lecture Videos overview pages) ----------
  function coursePreviewsHTML(typeVal) {
    const all = items.filter(i => i.type === typeVal);
    const coursesPresent = courseOrder.filter(c => all.some(a => a.course === c));
    const cardFn = typeVal === 'Applet' ? appletCardHTML : cardHTML;
    return `<div class="course-carousel-list">${coursesPresent.map(c => {
      const inCourse = all.filter(a => a.course === c).sort(sectionCompare);
      const sym = courseSymbol[c] || { text: '', size: '18px' };
      const glyphHTML = `<div class="cc-glyph">${sym.text ? `<span style="font-size:${sym.size};">${sym.text}</span>` : ''}</div>`;
      if (!inCourse.length) {
        return `<div class="carousel-block" id="grp-${slug(c)}"><div class="course-section">
          <div class="carousel-header">
            <div class="carousel-title-group">
              ${glyphHTML}
              <div class="carousel-title-row"><span class="carousel-title" style="cursor:default;color:var(--muted);">${c}</span><span class="carousel-count">No ${typeLabel[typeVal].toLowerCase()} yet</span></div>
            </div>
          </div>
          <div class="course-panel"><div class="empty-group-state">No ${typeLabel[typeVal].toLowerCase()} for this course yet.</div></div>
        </div></div>`;
      }
      const gridClass = typeVal === 'Applet' ? 'applet-grid' : 'grid';
      const countLabel = inCourse.length === 1 ? `1 ${typeLabel[typeVal].toLowerCase().replace(/s$/, '')}` : `${inCourse.length} ${typeLabel[typeVal].toLowerCase()}`;
      return `
        <div class="carousel-block" id="grp-${slug(c)}"><div class="course-section">
          <div class="carousel-header">
            <div class="carousel-title-group">
              ${glyphHTML}
              <div class="carousel-title-row"><span class="carousel-title" onclick="openTier3('type','${c}','${typeVal}')">${c}</span><span class="carousel-count">${countLabel}</span></div>
            </div>
            <div class="carousel-seeall" onclick="openTier3('type','${c}','${typeVal}')">See all (${inCourse.length}) →</div>
          </div>
          <div class="course-panel"><div class="${gridClass} preview-row">${inCourse.map(a => cardFn(a)).join('')}</div></div>
        </div></div>`;
    }).join('')}</div>`;
  }

  // ---------- v16/v18/v23: tier 3 — a course's page for one material type. One collapsible section
  // per unit (closed to start), then Resources last; applets are a flat grid instead. v23: rows
  // instead of cards, and sliding toggles for Standard vs Blended/Honors (Calc I/II worksheets only)
  // and PDF vs Word. On phones the two toggles stack full width so their halves line up. ----------
  function tier3BodyHTML(matchesAll, course, typeVal) {
    // Applets are few per course and cross units, so they skip the unit sections entirely and
    // just list in one flat grid.
    if (typeVal === 'Applet') {
      return `<div class="applet-grid">${matchesAll.map(i => appletCardHTML(i)).join('')}</div>`;
    }
    const splitTrack = typeVal === 'Worksheet' && worksheetSubtypeSplitCourses.includes(course);
    const track = state.subtypeFilter === 'Blended' ? 'Blended' : 'Standard';
    const matches = splitTrack ? matchesAll.filter(i => i.subtype === track) : matchesAll;

    // Resources (e.g. Calc 1's "Graphs To Know") aren't part of any unit, so they're pulled out
    // before grouping.
    const resourceItems = matches.filter(i => i.resource);
    const unitMatches = matches.filter(i => !i.resource);
    const units = [...new Set(unitMatches.map(unitOf))].sort((a, b) => Number(a) - Number(b));
    // Colored by the course's full unit list (not just this type's), so a unit is the same color
    // here as on the course page.
    const colorMap = unitColorMap(courseUnitKeys(course));
    const slugId = `${slug(course)}-${typeVal}`;
    // A visit to .../unit-N (isolatedUnit) opens that unit and scrolls to it instead of hiding the rest.
    if (state.isolatedUnit && units.includes(state.isolatedUnit)) unitSectionOpen.set(`${slugId}|${state.isolatedUnit}`, true);

    const sectionHTML = (key, id, color, numHTML, titleText, list) => {
      const open = unitSectionOpen.has(key) ? unitSectionOpen.get(key) : false;
      return `
        <details class="unit-section" id="${id}" data-key="${key}" style="--unit-color:${color};"${open ? ' open' : ''} ontoggle="onUnitSectionToggle(this)">
          <summary>
            <span class="us-chev">${chevronRightSVG}</span>
            ${numHTML}<span class="us-title">${titleText}</span>
            <span class="us-count">${list.length} item${list.length === 1 ? '' : 's'}</span>
          </summary>
          <div class="lrow-list">${list.map(i => typeRowHTML(i, !splitTrack)).join('')}</div>
        </details>`;
    };
    const sections = units.map(u => {
      const inUnit = unitMatches.filter(i => unitOf(i) === u);
      return sectionHTML(`${slugId}|${u}`, `grp-unit-${u}`, colorMap[u], `<span class="us-num">Unit ${unitLabel(course, u)}</span>`, unitTitle(course, u), inUnit);
    });
    if (resourceItems.length) {
      sections.push(sectionHTML(`${slugId}|resources`, 'grp-resources', 'var(--border)', '', 'Resources', resourceItems));
    }

    const toggles = [
      splitTrack ? segHTML(['Standard', 'Advanced'], track === 'Blended' ? 1 : 0, 'setSubtypeFilter', 'seg-sm') : '',
      typeVal !== 'LectureVideo' ? fileFormatToggleHTML() : ''
    ].filter(Boolean).join('');
    // Expand/Collapse all only when there's more than one section to collapse.
    const toggleBtn = sections.length > 1
      ? `<button class="expand-all-btn" id="unit-toggle-all" onclick="toggleAllUnitSections()">Expand all</button>`
      : '';
    const controls = (toggles || toggleBtn) ? `<div class="type-controls">${toggles ? `<div class="type-toggles">${toggles}</div>` : ''}${toggleBtn}</div>` : '';
    if (!sections.length) return controls + `<div class="empty-state">No items match this filter yet.</div>`;
    return controls + `<div class="unit-section-list">${sections.join('')}</div>`;
  }

  // Open/closed state of the type page's unit sections, keyed `<course>-<type>|<unit>`. Kept outside
  // the DOM so changing the worksheet Standard/Blended filter (which re-renders the page) doesn't
  // snap every section shut again.
  const unitSectionOpen = new Map();
  function syncUnitToggleLabel() {
    const btn = document.getElementById('unit-toggle-all');
    if (!btn) return;
    const all = [...document.querySelectorAll('.unit-section')];
    btn.textContent = all.every(d => d.open) ? 'Collapse all' : 'Expand all';
  }
  function onUnitSectionToggle(el) {
    unitSectionOpen.set(el.dataset.key, el.open);
    syncUnitToggleLabel();
    persistUnitSections();
  }
  // Saves the open/closed map onto the current history entry so a later back/forward to it can
  // restore it (see the popstate listener). It's the entry's own state object, so it never leaks
  // into other entries.
  function persistUnitSections() {
    state.openUnits = Object.fromEntries(unitSectionOpen);
    try { history.replaceState(state, '', '#' + statePath(state)); } catch (e) { /* ignore in restricted contexts */ }
  }
  function toggleAllUnitSections() {
    const all = [...document.querySelectorAll('.unit-section')];
    const open = !all.every(d => d.open);
    all.forEach(d => { d.open = open; });
  }
  function jumpToUnitSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.open = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Lines the sidebar card's resting position up with the first real content block in the main
  // column (v23: the unit list or section header, not the small toggles above it) instead of the
  // very top of the main column, so it doesn't sit noticeably higher than the content it's next to.
  // Matches the .page-shell breakpoint (900px) where the sidebar drops below the main column instead
  // of sitting beside it — no offset needed there.
  function alignSidebarTo(selector) {
    const sidebar = document.getElementById('sidebar-card');
    if (!sidebar) return;
    const target = document.querySelector(`#page ${selector}`);
    if (!target || window.innerWidth <= 900) { sidebar.style.marginTop = ''; return; }
    // offsetTop is relative to the nearest *positioned* ancestor — neither #page nor .page-shell
    // has one, so it was resolving all the way up to the document, not to the sidebar's own
    // starting position. Comparing bounding rects instead measures the actual on-screen gap.
    sidebar.style.marginTop = '0px';
    const delta = target.getBoundingClientRect().top - sidebar.getBoundingClientRect().top;
    sidebar.style.marginTop = Math.max(0, delta) + 'px';
  }
  function realignSidebar() {
    if (state.level === 'typeBrowse') alignSidebarTo('.course-carousel-list');
    else if (state.level === 'tier3') alignSidebarTo('.unit-section-list');
    else if (state.level === 'tier2' && state.entry === 'course') alignSidebarTo(state.view === 'type' ? '.tile-grid' : '.acc-list');
    else if (state.level === 'section') alignSidebarTo('.sp-head');
  }
  window.addEventListener('resize', realignSidebar);

  function render() {
    updateNavHighlight();

    const page = document.getElementById('page');
    const shell = document.querySelector('.page-shell');
    // Pages with a header set it themselves below (setPageHeader leaves an unchanged one alone);
    // the rest clear it here.
    if (!['courseMaterials', 'typeBrowse', 'tier2', 'tier3'].includes(state.level)) setPageHeader('');
    // v18: sidebar now applies on both the top-level typeBrowse page AND the course-specific tier3
    // page, for the same three types; Applets stays sidebar-less on both.
    // v20: also applies on the tier2 course landing page, for its new "Download Everything" box —
    // the dead tier2 type-entry branch (entry !== 'course') still gets no sidebar, same as before.
    const showSidebar = (state.level === 'typeBrowse' && sidebarTypes.includes(state.type))
      || (state.level === 'tier3' && sidebarTypes.includes(state.type))
      || (state.level === 'tier2' && state.entry === 'course')
      || state.level === 'section';
    if (showSidebar) { shell.classList.remove('no-sidebar'); renderSidebar(); }
    else { shell.classList.add('no-sidebar'); }

    if (state.level === 'courseMaterials') {
      const coursesPresent = courseOrder.filter(c => items.some(i => i.course === c));
      const body = coursesPresent.map(c => {
        const info = courseInfo[c] || {};
        const sym = courseSymbol[c] || { text: '', size: '20px' };
        const counts = typeOrder.map(t => {
          const n = items.filter(i => i.course === c && i.type === t).length;
          return n ? `<span class="cd-count-chip">${typeLabel[t]}: ${n}</span>` : null;
        }).filter(Boolean).join('');
        const devLocked = isInDevelopment(c);
        const cardAttrs = devLocked ? '' : ` onclick="enterCourse('${c}')"`;
        return `<div class="course-directory-card${devLocked ? ' course-directory-card-locked' : ''}" id="grp-${slug(c)}"${cardAttrs}>
          <div class="cd-symbol-badge badge-dev-wrap" style="font-size:${sym.size};" aria-hidden="true">${sym.text}${devTapeHTML(c)}</div>
          <div class="cd-content">
            <div class="cd-title">${c}${devPillHTML(c)}</div>
            <div class="cd-blurb">${info.blurb || ''}</div>
            <div class="cd-counts">${counts || 'No items yet'}</div>
          </div>
        </div>`;
      }).join('');
      const stackBadgeHTML = `<div class="title-stack-badge" aria-hidden="true">
        <svg class="course-stack-svg" viewBox="0 0 24 24">
          <g class="course-card pos-back">
            <rect x="6.5" y="5" width="13" height="9.5" rx="2" stroke="var(--accent)"/>
            <text x="13" y="11.4" text-anchor="middle" font-family="Georgia, serif" font-size="6.5" fill="var(--accent)" stroke="none" font-weight="700">&#8749;</text>
          </g>
          <g class="course-card pos-mid">
            <rect x="6.5" y="5" width="13" height="9.5" rx="2" stroke="var(--accent)"/>
            <text x="13" y="11.5" text-anchor="middle" font-family="Georgia, serif" font-size="7.5" fill="var(--accent)" stroke="none" font-weight="700">&#931;</text>
          </g>
          <g class="course-card pos-front">
            <rect x="6.5" y="5" width="13" height="9.5" rx="2" stroke="var(--accent)"/>
            <text x="13" y="11.2" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Inter', sans-serif" font-size="6" fill="var(--accent)" stroke="none" font-weight="700">lim</text>
          </g>
        </svg>
      </div>`;
      setPageHeader(pageHeaderHTML({
        badge: stackBadgeHTML,
        badgeClass: ' title-stack-holder',
        title: 'Course Materials',
        tagline: 'Pick a course below to see everything for it — worksheets, lecture guides and notes, applets, and videos, organized by unit.'
      }));
      page.innerHTML = `
        <div class="course-directory-grid">${body}</div>
      `;
      return;
    }

    // ---------- v17: unified browse-by-type page (replaces appletsBrowse/videosBrowse + the old tier2
    // folder-tile route for Worksheet/LectureGuideNotes) — same course-carousel pattern for all four types ----------
    if (state.level === 'typeBrowse') {
      const t = state.type;
      const all = items.filter(i => i.type === t);
      const pageTitle = t === 'Applet' ? 'All Applets' : typeLabel[t];
      const unitLabel = t === 'Applet' ? 'applet' : (t === 'LectureVideo' ? 'video section' : 'item');
      const courseCount = courseOrder.filter(c => all.some(a => a.course === c)).length;
      const chips = [`${all.length} ${unitLabel}${all.length === 1 ? '' : 's'}`, `${courseCount} course${courseCount === 1 ? '' : 's'}`];
      setPageHeader(titleBlockHTML(t, pageTitle, null, chips));
      page.innerHTML = `
        ${coursePreviewsHTML(t)}
      `;
      realignSidebar();
      return;
    }

    if (state.level === 'tier2') {
      let tilesHTML = '';
      let infoHTML = '';
      if (state.entry === 'course') {
        const info = courseInfo[state.course];
        if (info) infoHTML = `<div class="course-info"><p>${info.blurb}</p></div>`;  // inside the page-header card below, under a divider
        const availableTypes = typeOrder.filter(t => items.some(i => i.course === state.course && i.type === t));
        const topicView = state.view !== 'type';
        const typeTilesHTML = `<div class="tile-grid">${availableTypes.map(t => {
          const count = items.filter(i => i.course === state.course && i.type === t).length;
          return `<div class="tile" onclick="openTier3('course','${state.course}','${t}')">
            <div class="icon-badge">${typeIconSVG[t]}</div>
            <div class="label">${typeLabel[t]}</div>
            <div class="count">${count} item${count === 1 ? '' : 's'}</div>
          </div>`;
        }).join('')}</div>`;
        tilesHTML = `<div class="browse-toggle-row">${segHTML(['Browse by topic', 'Browse by type'], topicView ? 0 : 1, 'setLandingView')}</div>
          ${topicView ? unitAccordionHTML(state.course) : typeTilesHTML}`;
      } else {
        // v17: this branch (course tiles reached "by type") is no longer reachable through normal
        // navigation — enterType() now always sends users to the typeBrowse course-carousel page
        // instead. Left in place rather than deleted in case a future entry point wants it back.
        const availableCourses = courseOrder.filter(c => items.some(i => i.course === c && i.type === state.type));
        tilesHTML = `<div class="tile-grid">${availableCourses.map(c => {
          const count = items.filter(i => i.course === c && i.type === state.type).length;
          return `<div class="tile" onclick="openTier3('type','${c}','${state.type}')">
            <div class="icon-badge">${folderIcon}</div>
            <div class="label">${c}</div>
            <div class="count">${count} item${count === 1 ? '' : 's'}</div>
          </div>`;
        }).join('')}</div>`;
      }
      const tier2CourseSym = state.entry === 'course' ? courseSymbol[state.course] : null;
      const tier2TitleHTML = tier2CourseSym
        ? pageHeaderHTML({
            badge: `<span style="font-size:${tier2CourseSym.size};">${tier2CourseSym.text}</span>${devTapeHTML(state.course)}`,
            badgeClass: ' badge-dev-wrap',
            centered: true,
            title: state.course + devPillHTML(state.course),
            extra: infoHTML
          })
        : `<div class="page-title" style="margin-top:0;">${state.entry === 'course' ? state.course : typeLabel[state.type]}</div>`;
      // The course landing page's header goes in the full-width band; the dead type-entry branch
      // (no course symbol) keeps its old plain title and breadcrumb inside the content column.
      setPageHeader(tier2CourseSym ? tier2TitleHTML : '');
      page.innerHTML = `
        ${tier2CourseSym ? '' : crumbHTML() + tier2TitleHTML}
        ${tilesHTML}
      `;
      // Aligns the "Download Everything" box to the top of the page content; on the dead
      // type-entry branch there's no sidebar shown at all (see showSidebar above), so this just
      // clears any marginTop left over from whichever page the sidebar was last aligned on.
      realignSidebar();
      return;
    }

    if (state.level === 'section') {
      if (!sectionPage(state.course, state.key)) { enterCourse(state.course); return; }
      page.innerHTML = `
        ${crumbHTML()}
        ${sectionPageHTML(state.course, state.key)}
      `;
      realignSidebar();
      // Arriving from an old item link (or a search result / resource row) highlights that item's card.
      const hl = state.highlight && document.getElementById('card-' + state.highlight);
      if (hl) {
        hl.classList.add('sp-card-hl');
        const r = hl.getBoundingClientRect();
        if (r.bottom > window.innerHeight - 60) hl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    if (state.level === 'tier3') {
      const matches = items.filter(i => i.course === state.course && i.type === state.type).sort(sectionCompare);
      const titleSuffix = (state.type === 'Worksheet') ? 'Worksheets' : typeLabel[state.type];
      setPageHeader(titleBlockHTML(state.type, `${state.course} — ${titleSuffix}`, state.course, [`${matches.length} item${matches.length === 1 ? '' : 's'}`]));
      page.innerHTML = `
        ${tier3BodyHTML(matches, state.course, state.type)}
      `;
      realignSidebar();
      syncUnitToggleLabel();
      if (state.isolatedUnit) jumpToUnitSection(`grp-unit-${state.isolatedUnit}`);
      return;
    }
  }

  function formatDate(d) {
    return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  // Broadened past just title+course so a search for a section number ("1.1"), a topic
  // ("squeeze theorem"), a material type ("worksheet"), or a subtype ("blended") also matches —
  // those are all things a student is just as likely to type as the item's own title.
  function searchableText(i) {
    return [
      i.title, i.course, typeLabel[i.type], i.sectionLabel, (i.sections || []).join(' '),
      i.subtype === 'Blended' ? 'Advanced Blended Honors' : (i.subtype === 'Standard' ? 'Standard' : '')
    ].filter(Boolean).join(' ').toLowerCase();
  }
  // v23: section pages are offered first. A number ("2.2", "5.2") matches every section page whose
  // number starts with it; words match a section's title. Items follow, and open on their section page.
  function sectionSearchMatches(q) {
    const numeric = /^\d+(\.\d+)*\.?$/.test(q);
    if (!numeric && q.length < 3) return [];
    const out = [];
    courseOrder.filter(c => !isInDevelopment(c)).forEach(course => {
      sectionModel(course).pages.forEach(p => {
        const hit = numeric ? (p.num === q || p.num.startsWith(q.replace(/\.?$/, '.'))) : p.title.toLowerCase().includes(q);
        if (hit) out.push({ kind: 'section', course, page: p });
      });
    });
    return out;
  }
  function doSearch(q, isMobile) {
    const boxId = isMobile ? 'search-results-mobile' : 'search-results';
    const box = document.getElementById(boxId);
    if (!isMobile) document.getElementById('search-clear').classList.toggle('visible', q.length > 0);
    if (!q) { box.innerHTML = ''; return; }
    const ql = q.trim().toLowerCase();
    const secs = sectionSearchMatches(ql).slice(0, 4);
    const itemHits = items.filter(i => searchableText(i).includes(ql)).slice(0, 8 - secs.length);
    const matches = secs.concat(itemHits.map(i => ({ kind: 'item', item: i })));
    box.innerHTML = matches.map((m, idx) => m.kind === 'section'
      ? `<div class="r" onclick="goToSearchResult(${idx}, ${!!isMobile})"><b>${m.page.num ? m.page.num + ' ' : ''}${m.page.title}</b> — ${m.course}, Section page</div>`
      : `<div class="r" onclick="goToSearchResult(${idx}, ${!!isMobile})"><b>${m.item.title}</b> — ${m.item.course}, ${typeLabel[m.item.type]}${m.item.subtype === 'Blended' ? ' (Advanced)' : ''}</div>`
    ).join('') || `<div class="r" style="cursor:default;"><span style="color:var(--eyebrow); font-style:italic;">No matches.</span></div>`;
    window._lastSearchMatches = matches;
  }

  function goToSearchResult(idx, isMobile) {
    const m = window._lastSearchMatches[idx];
    if (!m) return;
    if (m.kind === 'section') openSection(m.course, m.page.key);
    else openDetail(m.item.id);
    if (isMobile) {
      document.getElementById('search-input-mobile').value = '';
      document.getElementById('search-results-mobile').innerHTML = '';
      closeMobileMenu();
    } else { clearSearch(); }
  }

  function clearSearch() {
    document.getElementById('search-input').value = '';
    document.getElementById('search-results').innerHTML = '';
    document.getElementById('search-clear').classList.remove('visible');
  }

  document.getElementById('footer-updated').textContent =
    formatDate([...items].sort((a, b) => new Date(b.updated) - new Date(a.updated))[0].updated);

  // ---------- initial load: set up history without creating a duplicate first entry ----------
  // browse.html has no home route of its own — the home page lives at index.html and links here
  // via a hash (e.g. browse.html#/applets); parse that hash into a starting state, defaulting to
  // Course Materials when there's no hash or it doesn't match a known top-level route.
  function stateFromHash() {
    const h = (window.location.hash || '').replace(/^#/, '');
    if (h === '/applets') return { level: 'typeBrowse', type: 'Applet' };
    if (h === '/lecture-videos') return { level: 'typeBrowse', type: 'LectureVideo' };
    if (h === '/worksheets') return { level: 'typeBrowse', type: 'Worksheet' };
    if (h === '/lecture-guides-notes') return { level: 'typeBrowse', type: 'LectureGuideNotes' };
    if (h === '/course-materials' || h === '') return { level: 'courseMaterials' };

    // /course-materials/<courseSlug>/section-<key> — a section page. A split section's parent number
    // (section-5.2, which has no page of its own) opens the course page with that group expanded.
    let m = h.match(/^\/course-materials\/([^/]+)\/section-([0-9.]+|resources)$/);
    if (m) {
      const course = courseOrder.find(c => slug(c) === m[1]);
      if (course) {
        if (sectionPage(course, m[2])) return { level: 'section', course, key: m[2], highlight: null };
        const g = sectionModel(course).groups[m[2]];
        return { level: 'tier2', entry: 'course', course, view: 'topic', openUnit: g ? g.unit : null, openGroup: g ? g.key : null };
      }
    }
    // /course-materials/<courseSlug>/topics | types | resources | unit-<n>. The old unit pages
    // (unit-<n>, resources) and the old /topics path now open the course page, with that unit's
    // accordion already open. <n> is the unit number students see (Calc I's Unit 1 is Chapter 2
    // internally), not the raw chapter.
    m = h.match(/^\/course-materials\/([^/]+)\/(topics|types|resources|unit-[^/]+)$/);
    if (m) {
      const course = courseOrder.find(c => slug(c) === m[1]);
      if (course && m[2] === 'types') return { level: 'tier2', entry: 'course', course, view: 'type' };
      if (course && m[2] === 'topics') return { level: 'tier2', entry: 'course', course, view: 'topic' };
      if (course && m[2] === 'resources') return { level: 'tier2', entry: 'course', course, view: 'topic', openUnit: 'resources' };
      const unit = course && m[2].startsWith('unit-') ? unitFromLabel(course, m[2].slice(5)) : null;
      if (unit) return { level: 'tier2', entry: 'course', course, view: 'topic', openUnit: unit };
    }
    // /course-materials/<courseSlug>/<type>[/unit-<n>] — a course's type-browse (tier3) page
    m = h.match(/^\/course-materials\/([^/]+)\/([^/]+?)(?:\/unit-([^/]+))?$/);
    if (m) {
      const course = courseOrder.find(c => slug(c) === m[1]);
      const type = typeOrder.includes(m[2]) ? m[2] : null;
      if (course && type) {
        return { level: 'tier3', entry: 'course', course, type, isolatedUnit: m[3] || null, subtypeFilter: null };
      }
    }
    // /course-materials/<courseSlug> — a course's landing page (tier2)
    m = h.match(/^\/course-materials\/([^/]+)$/);
    if (m) {
      const course = courseOrder.find(c => slug(c) === m[1]);
      if (course) return { level: 'tier2', entry: 'course', course, view: 'topic' };
    }
    // /type/<type>/<courseSlug>[/unit-<n>] — a type's course-filtered browse (tier3) page
    m = h.match(/^\/type\/([^/]+)\/([^/]+?)(?:\/unit-([^/]+))?$/);
    if (m) {
      const type = typeOrder.includes(m[1]) ? m[1] : null;
      const course = courseOrder.find(c => slug(c) === m[2]);
      if (type && course) {
        return { level: 'tier3', entry: 'type', course, type, isolatedUnit: m[3] || null, subtypeFilter: null };
      }
    }
    // /item/<id> — the old item detail page. Now opens the item's section page with its card
    // highlighted (applets have no page of their own either, so they do the same).
    m = h.match(/^\/item\/([^/]+)$/);
    const linked = m && items.find(i => i.id === m[1]);
    if (linked) {
      const key = itemHomeKey(linked);
      if (key) return { level: 'section', course: linked.course, key, highlight: linked.id };
      return { level: 'tier2', entry: 'course', course: linked.course, view: 'topic' };
    }

    return { level: 'courseMaterials' };
  }
  state = stateFromHash();
  try { history.replaceState(state, '', '#' + statePath(state)); } catch (e) { /* ignore */ }
  render();

  // A hash-only change (e.g. typing/editing the URL's #route directly while browse.html is
  // already open) is a same-document navigation — the browser doesn't reload the page, and
  // doesn't fire popstate either, so without this listener the route above only ever gets
  // parsed once, on the page's very first load.
  window.addEventListener('hashchange', function () {
    // Back/forward also fires hashchange, right after popstate has already restored the entry's
    // state (including its open sections) and rendered — don't rebuild it from the bare hash.
    if (history.state && history.state.level && statePath(history.state) === location.hash.slice(1)) return;
    unitSectionOpen.clear();
    state = stateFromHash();
    try { history.replaceState(state, '', '#' + statePath(state)); } catch (e) { /* ignore */ }
    render();
  });
