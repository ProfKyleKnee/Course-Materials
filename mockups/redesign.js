// Mockup only (page-redesign branch). Loaded by mockups/redesign-frame.html after js/app.js.
// 1. ?board= picks the section-page panel look (outline, lavender, header, edge).
// 2. Section pages hold one height across a course, so the footer doesn't jump between sections.
// 3. The materials pages become one accordion per course (one open at a time), each listing that
//    course's items by unit with direct file buttons.
const boardPick = (window.name.match(/^board-(\w+)$/) || location.search.match(/[?&]board=(\w+)/) || [])[1] || 'outline';
document.documentElement.classList.add('board-' + boardPick);
document.body.dataset.track = 'Standard';
// mockups/panel-styles.html posts { panelVars: {...} } to restyle the custom board live.
window.addEventListener('message', e => {
  const v = e.data && e.data.panelVars;
  if (!v) return;
  Object.entries(v).forEach(([k, val]) => document.documentElement.style.setProperty(k, val));
  holdSectionHeight();
});
if (window.parent !== window) window.parent.postMessage({ panelReady: true }, '*');

function fmtTime(sec) {
  const m = Math.round(sec / 60), h = Math.floor(m / 60);
  return h ? `${h} hr ${m % 60} min` : `${m} min`;
}

// ---------- 2. steady section-page height ----------
// Renders every section page of the course off screen at the current width, keeps the tallest
// (title card + panels), and gives the current page's panels enough min-height to match it.
const tallestCache = {};
function holdSectionHeight() {
  if (state.level !== 'section') return;
  const body = document.querySelector('#page .sp-body');
  const head = document.querySelector('#page .sp-head');
  if (!body || !head) return;
  body.style.minHeight = '';
  const width = document.getElementById('page').clientWidth;
  const cacheKey = state.course + '|' + width;
  if (!(cacheKey in tallestCache)) {
    const probe = document.createElement('div');
    probe.style.cssText = `position:absolute; left:-10000px; top:0; visibility:hidden; width:${width}px;`;
    document.getElementById('page').appendChild(probe);
    let tallest = 0;
    sectionModel(state.course).pages.forEach(p => {
      if (p.unit === 'resources') return;
      probe.innerHTML = sectionPageHTML(state.course, p.key);
      const h = probe.querySelector('.sp-head'), b = probe.querySelector('.sp-body');
      tallest = Math.max(tallest, b.getBoundingClientRect().bottom - h.getBoundingClientRect().top);
    });
    probe.remove();
    tallestCache[cacheKey] = tallest;
  }
  const headTop = head.getBoundingClientRect().top, bodyTop = body.getBoundingClientRect().top;
  body.style.minHeight = Math.max(0, tallestCache[cacheKey] - (bodyTop - headTop)) + 'px';
}

// ---------- 3. materials pages ----------
function toggleMatAcc(btn) {
  const acc = btn.closest('.mat-acc');
  const opening = !acc.classList.contains('open');
  document.querySelectorAll('.mat-acc.open').forEach(a => { a.classList.remove('open'); a.querySelector('.mat-acc-btn').setAttribute('aria-expanded', 'false'); });
  if (opening) {
    acc.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    const r = acc.getBoundingClientRect();
    if (r.top < 0) acc.scrollIntoView({ block: 'start' });
  }
}
function toggleMatUnit(btn) {
  const unit = btn.closest('.mat-unit');
  const opening = !unit.classList.contains('open');
  unit.parentElement.querySelectorAll('.mat-unit.open').forEach(u => { u.classList.remove('open'); u.querySelector('.mat-unit-btn').setAttribute('aria-expanded', 'false'); });
  if (opening) {
    unit.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    if (btn.getBoundingClientRect().top < 0) unit.scrollIntoView({ block: 'start' });
  }
}
// Applets page. body[data-ap]: '' = nothing picked yet (a phone shows the course picker),
// '0' = all courses, 'N' = only the Nth course's block. From the picker, the filter's thumb is
// moved to match and the page scrolls back to the top of the list.
document.body.dataset.ap = '';
function pickApCourse(k, fromPicker) {
  document.body.dataset.ap = String(k);
  document.querySelectorAll('.ap-block').forEach(b => { b.hidden = k !== 0 && b.dataset.ci !== String(k); });
  if (fromPicker) {
    const seg = document.querySelector('.ap-filter .seg');
    if (seg) { seg.dataset.i = k; seg.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', String(j === k))); }
    const top = document.querySelector('.ap-filter');
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: 'start' });
  }
}
function mockTrack(k) { document.body.dataset.track = k ? 'Blended' : 'Standard'; }

// One "Coming later" line naming every course still in development, used on the materials pages
// and the Course Materials page. Each symbol is drawn at 62% of its full badge size, so it fits
// the line's 30px box (Precalculus's "sin(θ)" overflowed at full size).
function comingLaterHTML() {
  const later = courseOrder.filter(c => coursesInDevelopment.includes(c));
  if (!later.length) return '';
  const small = c => { const s = courseSymbol[c] || { text: '', size: '18px' }; return `<div class="cc-glyph"><span style="font-size:${(parseFloat(s.size) * 0.62).toFixed(1)}px;">${s.text}</span></div>`; };
  return `<div class="mat-dev"><span class="mat-dev-t">Coming later</span>${later.map(c => `<span class="mat-dev-c">${small(c)}${c}</span>`).join('')}</div>`;
}

// Course Materials page: drop the locked in-development course cards and add the Coming later line
// under the live ones. Runs after app.js's render() (see the render wrapper at the bottom).
function trimCourseDirectory() {
  if (state.level !== 'courseMaterials') return;
  const grid = document.querySelector('#page .course-directory-grid');
  if (!grid) return;
  grid.querySelectorAll('.course-directory-card-locked').forEach(el => el.remove());
  grid.insertAdjacentHTML('afterend', `<div class="cd-later">${comingLaterHTML()}</div>`);
}

// A later function declaration replaces app.js's global coursePreviewsHTML.
function coursePreviewsHTML(type) {
  const all = items.filter(i => i.type === type);
  const noun = { Worksheet: ['worksheet', 'worksheets'], LectureGuideNotes: ['guide & notes', 'guides & notes'], LectureVideo: ['playlist', 'playlists'], Applet: ['applet', 'applets'] }[type];
  const n = k => `${k} ${k === 1 ? noun[0] : noun[1]}`;
  const glyph = c => { const s = courseSymbol[c] || { text: '', size: '18px' }; return `<div class="cc-glyph"><span style="font-size:${s.size};">${s.text}</span></div>`; };
  const devStrip = comingLaterHTML();
  const live = courseOrder.filter(c => !coursesInDevelopment.includes(c) && all.some(i => i.course === c));
  const later = courseOrder.filter(c => coursesInDevelopment.includes(c));
  const hasAdvanced = type === 'Worksheet' && all.some(i => i.subtype === 'Blended' && live.includes(i.course));

  const cards = live.map(c => {
    const mine = all.filter(i => i.course === c);
    let sub = n(mine.length);
    if (type === 'Worksheet') {
      const adv = mine.filter(i => i.subtype === 'Blended').length;
      if (adv) sub += ` · ${mine.length - adv} Standard · ${adv} Advanced`;
    }
    if (type === 'Applet') {
      const done = mine.filter(isFinishedApplet).length;
      sub = n(done) + (done < mine.length ? ` · ${mine.length - done} coming` : '');
    }
    if (type === 'LectureVideo') {
      const ready = mine.filter(i => !i.inProgress);
      sub = `${n(ready.length)} · ${fmtTime(ready.reduce((s, i) => s + (i.videoSeconds || 0), 0))}` + (ready.length < mine.length ? ` · ${mine.length - ready.length} being recorded` : '');
    }
    const text = `${glyph(c)}<div class="mat-text"><div class="mat-name">${c}</div><div class="mat-sub">${sub}</div></div>`;
    // Applets stay a gallery block per course; the filter above (or, on a phone, the course
    // picker) decides which blocks show. data-ci is the course's place in the filter (1 = first).
    if (type === 'Applet') {
      return `<div class="mat-acc ap-block" data-ci="${live.indexOf(c) + 1}"><div class="mat-head-static">${text}</div><div class="mat-applets"><div class="applet-grid">${mine.slice().sort(sectionCompare).map(a => appletCardHTML(a)).join('')}</div></div></div>`;
    }
    const colorMap = unitColorMap(courseUnitKeys(c));
    const units = [...new Set(mine.filter(i => !i.resource).map(unitOf))].sort((a, b) => a - b);
    const row = i => typeRowHTML(i, false).replace('<div class="lrow">', `<div class="lrow" data-sub="${i.subtype || ''}">`);
    // Units are closed rows inside the course; one opens at a time. Worksheet counts follow the
    // Standard/Advanced switch (both counts are written, CSS shows the one for the current track).
    const count = list => {
      if (type === 'LectureVideo') {
        const wait = list.filter(i => i.inProgress).length;
        return `<span class="mu-n">${n(list.length - wait)}${wait ? ` · ${wait} coming` : ''}</span>`;
      }
      if (type !== 'Worksheet' || !hasAdvanced) return `<span class="mu-n">${n(list.length)}</span>`;
      const s = list.filter(i => i.subtype !== 'Blended').length, a = list.length - s;
      return `<span class="mu-n" data-for="Standard">${s ? n(s) : 'No Standard worksheets'}</span><span class="mu-n" data-for="Blended">${a ? n(a) : 'No Advanced worksheets'}</span>`;
    };
    const empty = list => (type === 'Worksheet' && hasAdvanced) ? ['Standard', 'Blended'].filter(t => !list.some(i => (i.subtype === 'Blended' ? 'Blended' : 'Standard') === t)).join(' ') : '';
    const unitBlock = (uc, label, title, list) => `<div class="mat-unit" data-empty="${empty(list)}" style="--uc:${uc}"><button type="button" class="mat-unit-btn" aria-expanded="false" onclick="toggleMatUnit(this)"><span class="mu-text"><b>${label}</b><span class="mu-title">${title}</span></span>${count(list)}<span class="mat-chev">${chevronRightSVG}</span></button><div class="mat-unit-body"><div class="lrow-list">${list.map(row).join('')}</div></div></div>`;
    const groups = units.map(u => unitBlock(colorMap[u], `Unit ${unitLabel(c, u)}`, unitTitle(c, u), mine.filter(i => !i.resource && unitOf(i) === u).sort(sectionCompare)));
    const res = mine.filter(i => i.resource);
    if (res.length) groups.push(unitBlock('var(--border)', 'Extras', 'Resources', res));
    return `<div class="mat-acc"><button type="button" class="mat-acc-btn" aria-expanded="false" onclick="toggleMatAcc(this)">${text}<span class="mat-chev">${chevronRightSVG}</span></button><div class="mat-body">${groups.join('')}</div></div>`;
  }).join('');
  if (type === 'Applet') {
    const short = c => c.replace('Calculus', 'Calc');
    // Finished applets, a cross-listed one counted once (the same rule as the page header).
    const total = new Set(all.filter(isFinishedApplet).map(i => i.launchUrl)).size;
    // "See all" sits on the picker's first line, so it's the first thing under the header.
    const picker = `<div class="ap-picker"><div class="ap-picker-top"><span class="ap-picker-t">Choose a course</span><button type="button" class="ap-all" onclick="pickApCourse(0, true)">See all ${total}<span class="mat-chev">${chevronRightSVG}</span></button></div>${live.map((c, k) => {
      const mine = all.filter(i => i.course === c), done = mine.filter(isFinishedApplet).length;
      return `<button type="button" class="ap-pick" onclick="pickApCourse(${k + 1}, true)">${glyph(c)}<div class="mat-text"><div class="mat-name">${c}</div><div class="mat-sub">${n(done)}${done < mine.length ? ` · ${mine.length - done} coming` : ''}</div></div><span class="mat-chev">${chevronRightSVG}</span></button>`;
    }).join('')}</div>`;
    const ap = +(document.body.dataset.ap || 0);
    const filter = `<div class="mat-controls ap-filter">${segHTML(['All', ...live.map(short)], ap, 'pickApCourse', 'seg-sm seg-4')}</div>`;
    return `${picker}${filter}<div class="course-carousel-list mat-list ap-blocks">${cards}${devStrip}</div>`;
  }
  const toggles = [
    hasAdvanced ? segHTML(['Standard', 'Advanced'], document.body.dataset.track === 'Blended' ? 1 : 0, 'mockTrack', 'seg-sm') : '',
    (type === 'Worksheet' || type === 'LectureGuideNotes') ? fileFormatToggleHTML() : '',
  ].filter(Boolean).join('');

  // The header's course count leaves out courses still in development.
  setTimeout(() => {
    const chip = [...document.querySelectorAll('#page-header .page-chip')].find(el => /course/.test(el.textContent));
    if (chip) chip.textContent = `${live.length} course${live.length === 1 ? '' : 's'}`;
  }, 0);
  return `${toggles ? `<div class="mat-controls">${toggles}</div>` : ''}<div class="course-carousel-list mat-list">${cards}${devStrip}</div>`;
}

// Wrap app.js's render() so the section-page height hold runs after every render.
const baseRender = render;
render = function () { baseRender(); trimCourseDirectory(); holdSectionHeight(); };
let resizeTimer;
window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(holdSectionHeight, 150); });
render();
