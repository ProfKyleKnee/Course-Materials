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
    "Precalculus": { blurb: "Equations and inequalities, polynomial and rational functions, trigonometry and identities, vectors, polar coordinates, complex numbers, and sequences and series: the algebra and trig needed before starting calculus." },
    "Elementary Statistics": { blurb: "Descriptive statistics, probability, discrete and normal distributions, sampling distributions, confidence intervals, hypothesis testing, and regression." },
    "Business Statistics": { blurb: "Everything in Elementary Statistics plus Chebychev's Rule, Bayes' Rule, the geometric, Poisson, uniform, and exponential distributions, ANOVA, and tests for homogeneity." },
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
    "Elementary Statistics": { text: "%", size: "24px" },
    "Business Statistics": { text: "$", size: "24px" },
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

  // ---------- v26: units and chapters (unit-colors branch). A course is a few units, each a theme
  // that holds one or more textbook chapters: Statistics' Unit 1, Describing Data, is Chapters 1-2,
  // while every Calc unit is a single chapter (Calc I's Unit 1 is Chapter 2, since its Chapter 1 is
  // only the Graphs To Know resource; Calc II's Unit 4 is Chapters 4-5, matching the Blended
  // Sessions folder). Units are what get a color, an accordion and a "Unit N" label everywhere; a
  // unit with more than one chapter also shows a heading per chapter inside it (chapterHeadHTML()).
  // A course not listed here (still in development) falls back to one unit per chapter. ----------
  const statsUnits = [['Describing Data', [1, 2]], ['Probability & Distributions', [3, 4, 5, 6]], ['Inference', [7, 8, 9, 10]], ['Regression', [11]]];
  const courseUnits = {
    'Precalculus': [['Algebra', [1, 2]], ['Trigonometry', [3, 4, 5]], ['Further Topics', [6, 7]]],
    'Calculus I': [['Limits', [2]], ['Derivatives', [3]], ['Applications of Derivatives', [4]], ['Integration', [5]]],
    'Calculus II': [['Applications of Integrals', [1]], ['Integration Techniques', [2]], ['Infinite Series', [3]], ['Power Series; Polar & Parametric Curves & Conics', [4, 5]]],
    'Calculus III': [['Three-Dimensional Space; Vectors', [1]], ['Vector-Valued Functions', [2]], ['Partial Derivatives', [3]], ['Multiple Integrals', [4]], ['Topics In Vector Calculus', [5]]],
    'Elementary Statistics': statsUnits,
    'Business Statistics': statsUnits,
  };
  // Chapter titles are the chapter folder names under Course Materials/<Course>/Notes/ — keep the
  // two in sync when a folder is renamed.
  const statsChapters = { '1': 'Basics of Statistics', '2': 'Descriptive Statistics', '3': 'Probability', '4': 'Discrete Probability Distributions', '5': 'Continuous Probability Distributions', '6': 'Sampling Distributions', '7': 'Hypothesis Tests for Parameters', '8': 'Estimating the Value of a Parameter', '9': 'Tests for Multiple Samples', '10': 'Additional Inferential Procedures', '11': 'Regression' };
  const chapterTitles = {
    'Elementary Statistics': statsChapters,
    'Business Statistics': statsChapters,
    'Precalculus': { '1': 'Equations & Inequalities', '2': 'Polynomial & Rational Functions', '3': 'Trigonometric Functions', '4': 'Trigonometry & Triangles', '5': 'Trigonometric Identities & Equations', '6': 'Vectors, Polar Coordinates, & Complex Numbers', '7': 'Sequences & Series' },
    'Calculus I': { '2': 'Limits', '3': 'Derivatives', '4': 'Applications of Derivatives', '5': 'Integration' },
    'Calculus II': { '1': 'Applications of Integrals', '2': 'Integration Techniques', '3': 'Infinite Series', '4': 'Power Series', '5': 'Polar & Parametric Curves & Conics' },
    'Calculus III': { '1': 'Three-Dimensional Space; Vectors', '2': 'Vector-Valued Functions', '3': 'Partial Derivatives', '4': 'Multiple Integrals', '5': 'Topics In Vector Calculus' },
  };
  function chapterOfSection(s) { return (s || '0').split('.')[0] || '0'; }
  // The unit key (its number, as a string) a chapter belongs to. A chapter missing from a listed
  // course's units gets a 'ch'-prefixed key so it can't land in a real unit by number.
  function unitOfChapter(course, chapter) {
    const units = courseUnits[course];
    if (!units) return chapter;
    const k = units.findIndex(([, chs]) => chs.map(String).includes(String(chapter)));
    return k < 0 ? 'ch' + chapter : String(k + 1);
  }
  function unitOf(item) {
    return unitOfChapter(item.course, chapterOfSection((item.sections || [])[0]));
  }
  function unitOfSection(course, s) { return unitOfChapter(course, chapterOfSection(s)); }
  // Unit keys are the unit numbers students see, so the label is the key itself.
  function unitLabel(course, u) { return u; }
  function unitChapters(course, u) {
    const units = courseUnits[course];
    return units && units[Number(u) - 1] ? units[Number(u) - 1][1].map(String) : [String(u)];
  }
  function unitTitle(course, u) {
    const units = courseUnits[course];
    if (units && units[Number(u) - 1]) return units[Number(u) - 1][0];
    return chapterTitle(course, u);
  }
  function chapterTitle(course, ch) { return (chapterTitles[course] && chapterTitles[course][ch]) || ''; }
  function isMultiChapterUnit(course, u) { return unitChapters(course, u).length > 1; }
  function chapterRangeText(course, u) {
    const chs = unitChapters(course, u);
    return chs.length > 1 ? `Chapters ${chs[0]}–${chs[chs.length - 1]}` : `Chapter ${chs[0]}`;
  }
  // The heading a multi-chapter unit shows above each chapter's rows (course page and type pages).
  // `has` lists the worksheet tracks that have rows under it, so the Standard / Advanced switch can
  // hide a heading whose rows are all hidden.
  function chapterHeadHTML(course, ch, has) {
    return `<div class="ch-head"${has ? ` data-has="${has}"` : ''}><span class="ch-num">Chapter ${ch}</span><span class="ch-name">${chapterTitle(course, ch)}</span></div>`;
  }
  // Rows for one unit's items with a chapter heading before each chapter, when the unit has more
  // than one. `items` must already be in section order.
  function rowsWithChapterHeads(course, u, list, rowFn, trackOf) {
    if (!isMultiChapterUnit(course, u)) return list.map(rowFn).join('');
    let last = null;
    return list.map(i => {
      const ch = chapterOfSection((i.sections || [])[0]);
      let head = '';
      if (ch !== last) {
        last = ch;
        const has = trackOf ? [...new Set(list.filter(j => chapterOfSection((j.sections || [])[0]) === ch).map(trackOf))].join(' ') : '';
        head = chapterHeadHTML(course, ch, has);
      }
      return head + rowFn(i);
    }).join('');
  }
  // Unit keys a course has real, non-resource items in, in numeric order.
  function courseUnitKeys(course) {
    return [...new Set(items.filter(i => i.course === course && !i.resource).map(unitOf))]
      .sort((a, b) => Number(a) - Number(b));
  }
  // Old .../unit-<n> links carry the number students see, which is now the unit key itself.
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
  // A finished applet: not an Under Construction placeholder and has a real link to open.
  function isFinishedApplet(a) { return !a.underConstruction && !!a.launchUrl && a.launchUrl !== '#'; }
  // The file or playlist an item points at, so an item listed under two courses counts once in a
  // site-wide total. Placeholders with no real link fall back to their id. Mirrored in js/home.js.
  function itemFileKey(i) {
    const k = i.launchUrl || i.playlistUrl || i.worksheetFile || i.guideFile || i.notesFile;
    return (k && k !== '#') ? k : i.id;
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

  // ---------- v26: one color per unit — blue, teal, violet, sand, rose. No course has more than five
  // units (see courseUnits), so a color never repeats within a course. Unit N always gets the Nth
  // color; only a course without courseUnits (one unit per chapter) could cycle past five. ----------
  const unitAccentPalette = ['#516CBD', '#1E8888', '#83559E', '#9C703A', '#A45859'];
  function unitColorMap(units) {
    const map = {};
    units.forEach((u, idx) => {
      const n = /^\d+$/.test(u) ? Number(u) - 1 : idx;
      map[u] = unitAccentPalette[n % unitAccentPalette.length];
    });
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

  // ---------- applet card tiles (tileSVG() and the per-applet tile animations) live in js/tiles.js,
  // shared with the homepage's applet stack ----------

  // ---------- v18: unitColor is only ever passed from tier3BodyHTML (unit-grouped pages) —
  // coursePreviewsHTML calls these with no second argument, so top-level pages get no accent bar ----------
  // v20: a real <a href> (not a <div onclick>) whenever the applet has a real launchUrl, so
  // right-click gives the browser's native "Open link in new tab/window" — a plain click still
  // navigates in the same tab exactly as launchApplet() always did, since that's just what
  // clicking an <a href> does by default. Placeholder ('#'/empty) applets stay a plain <div> with
  // no href at all, matching the existing no-op convention for unlinked cards elsewhere in the site
  // rather than giving them a dead link to right-click.
  // Elementary and Business Statistics teach the same material, so their applets are the same tools:
  // every stats applet card says "Statistics", and the Applets page shows the two courses as one
  // "Statistics" block (appletsPageHTML()). Course pages and the other type pages keep them apart.
  const appletGroupOf = { 'Elementary Statistics': 'Statistics', 'Business Statistics': 'Statistics' };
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
        <div class="ac-desc">${a.desc}<span class="course-tag">${appletGroupOf[a.course] || a.course}</span>${a.underConstruction ? `<span class="item-pill in-progress-pill uc-pill">Under Construction</span>` : ''}${recentBadgeHTML(a.updated)}</div>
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
        ${i.inProgress ? `<span class="item-pill later-pill">Coming later</span>` : ''}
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
    'Elementary Statistics': { '2.3': 'Measures of Dispersion', '5.2': 'The Normal Distribution' },
    'Business Statistics': { '2.3': 'Measures of Dispersion', '5.2': 'The Normal Distribution' },
    'Precalculus': { '1.2': 'Polynomial, Rational & Radical Equations', '1.3': 'Polynomial, Rational & Absolute Value Inequalities', '2.2': 'Rational Functions', '5.3': 'Sum & Difference Identities', '5.4': 'Double & Half Angle Identities', '5.6': 'Trigonometric Equations', '6.2': 'Polar Coordinates & Polar Functions', '6.4': 'Products, Quotients, Powers & Roots of Complex Numbers' },
    'Calculus I': { '2.3': 'Computing Limits', '2.4': 'Continuity', '3.3': 'Basic Rules of Differentiation', '5.2': 'The Definite Integral', '5.3': 'The Fundamental Theorem of Calculus', '5.5': 'Integration by Substitution' },
    'Calculus II': { '3.1': 'Sequences', '3.4': 'Integral Test & p-Series Test', '5.3': 'Calculus with Polar Curves', '5.4': 'Conic Sections' },
    'Calculus III': { '4.6': 'Triple Integrals in Cylindrical & Spherical Coordinates', '5.2': 'Line Integrals' },
  };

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
  // An N-way switch (class seg-n) sizes its thumb from --n and moves it by --i; the two-way ones
  // go by data-i alone.
  function segHTML(labels, active, handler, cls) {
    return `<div class="seg${cls ? ' ' + cls : ''}" data-i="${active}" style="--n:${labels.length};--i:${active};" role="group">
      <span class="seg-thumb"></span>${labels.map((l, k) => `<button type="button" aria-pressed="${k === active}" onclick="pickSeg(this, ${k}, '${handler}')">${l}</button>`).join('')}
    </div>`;
  }
  function pickSeg(btn, k, handler) {
    const seg = btn.closest('.seg');
    if (seg.dataset.i === String(k)) return;
    seg.dataset.i = k;
    seg.style.setProperty('--i', k);
    seg.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', String(j === k)));
    if (handler === 'setFileFormat') setFileFormat(k);   // swaps buttons in place, no re-render
    else setTimeout(() => window[handler](k), SEG_SLIDE_MS);
  }

  // ---------- v23: file buttons. One PDF/Word switch per page decides what every Guide/Notes/
  // Worksheet/Solutions button opens, so a card never needs more than two buttons. PDFs open in a
  // new tab; Word files download (their .docx twin sits next to the PDF — see noWordFiles in
  // js/data.js). Every visit starts on PDF; a switch to Word lasts only for that visit (sessionStorage),
  // so a student who once picked Word isn't handed Word files from then on. ----------
  const FILE_FORMAT_KEY = 'cm-file-format';
  let fileFormat = 'pdf';
  try { if (sessionStorage.getItem(FILE_FORMAT_KEY) === 'word') fileFormat = 'word'; } catch (e) { /* ignore */ }
  try { localStorage.removeItem(FILE_FORMAT_KEY); } catch (e) { /* ignore */ }   // the old saved-forever choice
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
    try { sessionStorage.setItem(FILE_FORMAT_KEY, fileFormat); } catch (e) { /* ignore */ }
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
      + (i.inProgress ? ` <span class="item-pill later-pill">Coming later</span>` : '')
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
          ${i.olderRecording ? `<div class="sp-note sp-note-older">Older recording: may not match the current Guide &amp; Notes</div>` : ''}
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
    // A unit with several chapters also names the page's chapter ("Unit 1: Describing Data ·
    // Chapter 2: Descriptive Statistics"); a single-chapter unit would only repeat itself.
    const ch = chapterOfSection(key);
    const unitPart = isMultiChapterUnit(course, page.unit)
      ? `Unit ${unitLabel(course, page.unit)}: ${unitTitle(course, page.unit)} · Chapter ${ch}: ${chapterTitle(course, ch)}`
      : `Unit ${unitLabel(course, page.unit)} · ${unitTitle(course, page.unit)}`;
    const eyebrow = isRes ? `${course} · Course-wide`
      : (split ? `${unitPart} · ${group.key} ${group.title}` : unitPart);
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
      // A unit with several chapters gets a heading above each chapter's rows.
      const multi = isMultiChapterUnit(course, u);
      let lastCh = null;
      const head = p => {
        const ch = chapterOfSection(p.key);
        if (!multi || ch === lastCh) return '';
        lastCh = ch;
        return chapterHeadHTML(course, ch);
      };
      const rows = pages.map(p => head(p) + (() => {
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
      })()).join('');
      return accUnit(u, colors[u], `Unit ${unitLabel(course, u)}`, unitTitle(course, u), `${chapterRangeText(course, u)} · ${pages.length} section${pages.length === 1 ? '' : 's'}`, rows, '');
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
    const meta = i.type === 'LectureVideo' ? [videoMetaText(i), i.olderRecording ? 'older recording' : ''].filter(Boolean).join(' · ') : '';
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

  // ---------- v25: top-level type pages (Worksheets / Lecture Guides / Lecture Videos / Applets),
  // page-redesign branch. Only live courses get a block; courses still in development share one
  // "Coming later" line at the bottom.
  //   - Worksheets, Guides, Videos: one accordion per course (one open at a time). Opening a course
  //     shows its units as closed rows; opening a unit (one at a time) lists its items as the same
  //     light rows the course's own type page uses. Worksheets get a Standard / Advanced switch that
  //     hides rows by CSS (no re-render, so nothing snaps shut).
  //   - Applets: a gallery block per course with an All / Calc I / II / III switch above it. On a
  //     phone the page opens on a short "Choose a course" picker instead, with "See all" at the top.
  // Which course and unit are open, the track, and the applet course live on state (matCourse,
  // matUnit, matTrack, apCourse) and are written back with replaceState, so coming back from a
  // section page or an applet finds the page as it was left. ----------
  function liveCoursesFor(list) { return courseOrder.filter(c => !isInDevelopment(c) && list.some(i => i.course === c)); }
  function courseGlyphHTML(c, scale = 1) {
    const s = courseSymbol[c] || { text: '', size: '18px' };
    return `<div class="cc-glyph">${s.text ? `<span style="font-size:${(parseFloat(s.size) * scale).toFixed(1)}px;">${s.text}</span>` : ''}</div>`;
  }
  // Each symbol is drawn at 62% of its badge size so it fits the line's 30px box ("sin(θ)" overflows
  // at full size).
  function comingLaterHTML() {
    const later = courseOrder.filter(isInDevelopment);
    if (!later.length) return '';
    return `<div class="mat-dev"><span class="mat-dev-t">Coming later</span>${later.map(c => `<span class="mat-dev-c">${courseGlyphHTML(c, 0.62)}${c}</span>`).join('')}</div>`;
  }
  const matNouns = { Worksheet: ['worksheet', 'worksheets'], LectureGuideNotes: ['guide & notes', 'guides & notes'], LectureVideo: ['playlist', 'playlists'], Applet: ['applet', 'applets'] };
  function matCount(typeVal, k) { return `${k} ${matNouns[typeVal][k === 1 ? 0 : 1]}`; }
  function fmtRuntime(sec) {
    const m = Math.round(sec / 60), h = Math.floor(m / 60);
    return h ? `${h} hr ${m % 60} min` : `${m} min`;
  }

  function coursePreviewsHTML(typeVal) {
    const all = items.filter(i => i.type === typeVal);
    const live = liveCoursesFor(all);
    if (typeVal === 'Applet') return appletsPageHTML(all, live);
    const track = state.matTrack === 'Blended' ? 'Blended' : 'Standard';
    const hasAdvanced = typeVal === 'Worksheet' && live.some(c => worksheetSubtypeSplitCourses.includes(c));

    const blocks = live.map(c => {
      const mine = all.filter(i => i.course === c);
      const split = typeVal === 'Worksheet' && worksheetSubtypeSplitCourses.includes(c);
      let sub = matCount(typeVal, mine.length);
      if (split) {
        const adv = mine.filter(i => i.subtype === 'Blended').length;
        sub += ` · ${mine.length - adv} Standard · ${adv} Advanced`;
      }
      if (typeVal === 'LectureVideo') {
        const ready = mine.filter(i => !i.inProgress);
        sub = `${matCount(typeVal, ready.length)} · ${fmtRuntime(ready.reduce((s, i) => s + (i.videoSeconds || 0), 0))}`
          + (ready.length < mine.length ? ` · ${mine.length - ready.length} coming later` : '');
      }
      // A unit's count follows the track: both counts are written, CSS shows the current one. A unit
      // with nothing on a track (Calc I's Extras is Advanced only) drops out under that track.
      const countHTML = list => {
        if (typeVal === 'LectureVideo') {
          const wait = list.filter(i => i.inProgress).length;
          return `<span class="mu-n">${matCount(typeVal, list.length - wait)}${wait ? ` · ${wait} coming later` : ''}</span>`;
        }
        if (!split) return `<span class="mu-n">${matCount(typeVal, list.length)}</span>`;
        const s = list.filter(i => i.subtype !== 'Blended').length, a = list.length - s;
        return `<span class="mu-n" data-for="Standard">${matCount(typeVal, s)}</span><span class="mu-n" data-for="Blended">${matCount(typeVal, a)}</span>`;
      };
      const emptyFor = list => !split ? '' : ['Standard', 'Blended'].filter(t => !list.some(i => (i.subtype === 'Blended' ? 'Blended' : 'Standard') === t)).join(' ');
      const row = i => typeRowHTML(i, false).replace('<div class="lrow">', `<div class="lrow" data-sub="${split ? (i.subtype || 'Standard') : ''}">`);
      const unitHTML = (key, color, label, title, list) => {
        const open = state.matCourse === c && state.matUnit === key;
        return `<div class="mat-unit${open ? ' open' : ''}" data-unit="${key}" data-empty="${emptyFor(list)}" style="--uc:${color};">
          <button type="button" class="mat-unit-btn" aria-expanded="${open}" onclick="toggleMatUnit(this)"><span class="mu-text"><b>${label}</b><span class="mu-title">${title}</span></span>${countHTML(list)}<span class="mat-chev">${chevronRightSVG}</span></button>
          <div class="acc-body"><div class="acc-inner"><div class="lrow-list">${key === 'resources' ? list.map(row).join('') : rowsWithChapterHeads(c, key, list, row, split ? (i => i.subtype === 'Blended' ? 'Blended' : 'Standard') : null)}</div></div></div>
        </div>`;
      };
      const colorMap = unitColorMap(courseUnitKeys(c));
      const units = [...new Set(mine.filter(i => !i.resource).map(unitOf))].sort((a, b) => Number(a) - Number(b));
      const unitBlocks = units.map(u => unitHTML(String(u), colorMap[u], `Unit ${unitLabel(c, u)}`, unitTitle(c, u), mine.filter(i => !i.resource && unitOf(i) === u).sort(sectionCompare)));
      const res = mine.filter(i => i.resource).sort(sectionCompare);
      if (res.length) unitBlocks.push(unitHTML('resources', 'var(--border)', 'Extras', 'Resources', res));
      // A course with no Advanced worksheets (Calc III) says so under the Advanced track.
      const noAdv = hasAdvanced && !split ? `<div class="mat-none">${c} has Standard worksheets only.</div>` : '';
      const open = state.matCourse === c;
      return `<div class="mat-acc${open ? ' open' : ''}" id="grp-${slug(c)}" data-course="${c}">
        <button type="button" class="mat-acc-btn" aria-expanded="${open}" onclick="toggleMatCourse(this)">${courseGlyphHTML(c)}<span class="mat-text"><span class="mat-name">${c}</span><span class="mat-sub">${sub}</span></span><span class="mat-chev">${chevronRightSVG}</span></button>
        <div class="acc-body"><div class="acc-inner"><div class="mat-units${split ? ' mat-split' : ''}">${unitBlocks.join('')}${noAdv}</div></div></div>
      </div>`;
    }).join('');

    const toggles = [
      hasAdvanced ? segHTML(['Standard', 'Advanced'], track === 'Blended' ? 1 : 0, 'setMaterialsTrack', 'seg-sm') : '',
      typeVal !== 'LectureVideo' ? fileFormatToggleHTML() : '',
    ].filter(Boolean).join('');
    return `${toggles ? `<div class="mat-controls">${toggles}</div>` : ''}<div class="mat-list" data-track="${track}">${blocks}${comingLaterHTML()}</div>`;
  }

  // Short course names for the Applets page's course switch, so every button fits on one row.
  const segCourseLabel = { 'Precalculus': 'Precalc', 'Calculus I': 'Calc I', 'Calculus II': 'Calc II', 'Calculus III': 'Calc III', 'Statistics': 'Stats' };
  function appletsPageHTML(all, live) {
    const finished = list => list.filter(isFinishedApplet).length;
    const subFor = list => matCount('Applet', finished(list)) + (finished(list) < list.length ? ` · ${list.length - finished(list)} coming` : '');
    // A cross-listed applet counts once in the total, the same rule as the page header.
    const total = new Set(all.filter(isFinishedApplet).map(i => i.launchUrl)).size;
    const groups = [...new Set(live.map(c => appletGroupOf[c] || c))].map(name => {
      const courses = live.filter(c => (appletGroupOf[c] || c) === name);
      // An applet listed under both stats courses shows once (same launchUrl, or same title for
      // Under Construction placeholders that have none).
      const seen = new Set();
      const list = all.filter(i => courses.includes(i.course)).filter(i => {
        const key = i.launchUrl && i.launchUrl !== '#' ? i.launchUrl : i.title;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      }).sort(sectionCompare);
      return { name, glyph: courseGlyphHTML(courses[0]), list };
    });
    const picked = state.apCourse === undefined || state.apCourse === null ? null : Number(state.apCourse);
    const picker = `<div class="ap-picker">
      <div class="ap-picker-top"><span class="ap-picker-t">Choose a course</span><button type="button" class="ap-all" onclick="pickAppletCourse(0, true)">See all ${total}<span class="mat-chev">${chevronRightSVG}</span></button></div>
      ${groups.map((g, k) => `<button type="button" class="ap-pick" onclick="pickAppletCourse(${k + 1}, true)">${g.glyph}<span class="mat-text"><span class="mat-name">${g.name}</span><span class="mat-sub">${subFor(g.list)}</span></span><span class="mat-chev">${chevronRightSVG}</span></button>`).join('')}
    </div>`;
    const filter = `<div class="mat-controls ap-filter">${segHTML(['All', ...groups.map(g => segCourseLabel[g.name] || g.name)], picked || 0, 'pickAppletCourse', 'seg-sm seg-n')}</div>`;
    const blocks = groups.map((g, k) => {
      const mine = g.list;
      return `<div class="mat-acc ap-block" id="grp-${slug(g.name)}" data-ci="${k + 1}"${picked && picked !== k + 1 ? ' hidden' : ''}>
        <div class="mat-head-static">${g.glyph}<span class="mat-text"><span class="mat-name">${g.name}</span><span class="mat-sub">${subFor(mine)}</span></span></div>
        <div class="mat-applets"><div class="applet-grid">${mine.map(a => appletCardHTML(a)).join('')}</div></div>
      </div>`;
    }).join('');
    return `<div class="ap-page${picked === null ? ' ap-unpicked' : ''}">${picker}${filter}<div class="mat-list">${blocks}${comingLaterHTML()}</div></div>`;
  }

  function persistMaterialsState() {
    try { history.replaceState(state, '', '#' + statePath(state)); } catch (e) { /* ignore in restricted contexts */ }
  }
  // Opening a course closes any other (and forgets which unit was open in it).
  function toggleMatCourse(btn) {
    const acc = btn.closest('.mat-acc');
    const opening = !acc.classList.contains('open');
    document.querySelectorAll('#page .mat-acc.open').forEach(a => setAccOpen(a, a.querySelector('.mat-acc-btn'), false));
    document.querySelectorAll('#page .mat-unit.open').forEach(u => setAccOpen(u, u.querySelector('.mat-unit-btn'), false));
    if (opening) {
      setAccOpen(acc, btn, true);
      if (acc.getBoundingClientRect().top < 0) acc.scrollIntoView({ block: 'start' });
    }
    state.matCourse = opening ? acc.dataset.course : null;
    state.matUnit = null;
    persistMaterialsState();
  }
  function toggleMatUnit(btn) {
    const unit = btn.closest('.mat-unit');
    const opening = !unit.classList.contains('open');
    unit.parentElement.querySelectorAll('.mat-unit.open').forEach(u => setAccOpen(u, u.querySelector('.mat-unit-btn'), false));
    if (opening) {
      setAccOpen(unit, btn, true);
      if (btn.getBoundingClientRect().top < 0) unit.scrollIntoView({ block: 'start' });
    }
    state.matUnit = opening ? unit.dataset.unit : null;
    persistMaterialsState();
  }
  // Called by the sliding toggle (see pickSeg). Hides rows by CSS, so open units stay open.
  function setMaterialsTrack(k) {
    state.matTrack = k ? 'Blended' : 'Standard';
    const list = document.querySelector('#page .mat-list');
    if (list) list.dataset.track = state.matTrack;
    persistMaterialsState();
  }
  // k: 0 = all courses, N = the Nth live course. From the phone picker, the switch's thumb is
  // moved to match by hand (pickSeg only does that when the switch itself is tapped).
  function pickAppletCourse(k, fromPicker) {
    state.apCourse = k;
    const pageEl = document.querySelector('#page .ap-page');
    if (pageEl) pageEl.classList.remove('ap-unpicked');
    document.querySelectorAll('#page .ap-block').forEach(b => { b.hidden = k !== 0 && b.dataset.ci !== String(k); });
    if (fromPicker) {
      const seg = document.querySelector('#page .ap-filter .seg');
      if (seg) { seg.dataset.i = k; seg.style.setProperty('--i', k); seg.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', String(j === k))); }
      window.scrollTo(0, 0);
    }
    persistMaterialsState();
  }

  // ---------- v25: section pages hold one height across a course ----------
  // Renders every section page of the course off screen at the current width, keeps the tallest
  // (header card + boards), and gives the current page's boards enough min-height to match, so the
  // footer and the phone's prev/next bar don't jump as students click through sections. Cached per
  // course and width; recomputed on resize.
  const tallestSection = {};
  function holdSectionHeight() {
    if (state.level !== 'section') return;
    const page = document.getElementById('page');
    const body = page.querySelector('.sp-body'), head = page.querySelector('.sp-head');
    if (!body || !head) return;
    body.style.minHeight = '';
    const width = page.clientWidth;
    const cacheKey = state.course + '|' + width;
    if (!(cacheKey in tallestSection)) {
      const probe = document.createElement('div');
      probe.style.cssText = `position:absolute; left:-10000px; top:0; visibility:hidden; width:${width}px;`;
      page.appendChild(probe);
      let tallest = 0;
      sectionModel(state.course).pages.forEach(p => {
        if (p.unit === 'resources') return;
        probe.innerHTML = sectionPageHTML(state.course, p.key);
        const h = probe.querySelector('.sp-head'), b = probe.querySelector('.sp-body');
        if (h && b) tallest = Math.max(tallest, b.getBoundingClientRect().bottom - h.getBoundingClientRect().top);
      });
      probe.remove();
      tallestSection[cacheKey] = tallest;
    }
    const gap = body.getBoundingClientRect().top - head.getBoundingClientRect().top;
    body.style.minHeight = Math.max(0, tallestSection[cacheKey] - gap) + 'px';
  }
  let holdTimer;
  window.addEventListener('resize', () => { clearTimeout(holdTimer); holdTimer = setTimeout(holdSectionHeight, 150); });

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

    const sectionHTML = (key, id, color, numHTML, titleText, list, u) => {
      const open = unitSectionOpen.has(key) ? unitSectionOpen.get(key) : false;
      return `
        <details class="unit-section" id="${id}" data-key="${key}" style="--unit-color:${color};"${open ? ' open' : ''} ontoggle="onUnitSectionToggle(this)">
          <summary>
            <span class="us-chev">${chevronRightSVG}</span>
            ${numHTML}<span class="us-title">${titleText}</span>
            <span class="us-count">${list.length} item${list.length === 1 ? '' : 's'}</span>
          </summary>
          <div class="lrow-list">${u ? rowsWithChapterHeads(course, u, list, i => typeRowHTML(i, !splitTrack)) : list.map(i => typeRowHTML(i, !splitTrack)).join('')}</div>
        </details>`;
    };
    const sections = units.map(u => {
      const inUnit = unitMatches.filter(i => unitOf(i) === u);
      return sectionHTML(`${slugId}|${u}`, `grp-unit-${u}`, colorMap[u], `<span class="us-num">Unit ${unitLabel(course, u)}</span>`, unitTitle(course, u), inUnit, u);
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
    if (state.level === 'typeBrowse') alignSidebarTo('.mat-list');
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
      // v25: only live courses get a card; the ones in development share one Coming later line
      // below the cards (in place of locked cards with caution tape).
      const coursesPresent = courseOrder.filter(c => !isInDevelopment(c) && items.some(i => i.course === c));
      const body = coursesPresent.map(c => {
        const info = courseInfo[c] || {};
        const sym = courseSymbol[c] || { text: '', size: '20px' };
        const counts = typeOrder.map(t => {
          // Applets count finished ones only (see isFinishedApplet).
          const n = items.filter(i => i.course === c && i.type === t && (t !== 'Applet' || isFinishedApplet(i))).length;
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
        <div class="cd-later">${comingLaterHTML()}</div>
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
      // Applets count finished ones only, once each, the same rule as the homepage's count
      // (js/home.js): no Under Construction placeholders, and a cross-listed applet (the Riemann
      // Sum Explorer) counts once. The course chip then counts courses with a finished applet.
      // v25: every type counts live courses only (courses in development show on the Coming later
      // line, not in the numbers).
      const liveAll = all.filter(i => !isInDevelopment(i.course));
      // Elementary and Business Statistics link the same files and playlists, so every type counts
      // each file or playlist once (itemFileKey), like the cross-listed applet above.
      const counted = liveAll.filter((i, k) => (t !== 'Applet' || isFinishedApplet(i)) && liveAll.findIndex(j => itemFileKey(j) === itemFileKey(i)) === k);
      const courseCount = courseOrder.filter(c => counted.some(a => a.course === c)).length;
      const chips = [`${counted.length} ${unitLabel}${counted.length === 1 ? '' : 's'}`, `${courseCount} course${courseCount === 1 ? '' : 's'}`];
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
      holdSectionHeight();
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
