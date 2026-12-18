  // Header search for the two static pages (index.html, about.html). Mirrors searchableText()/
  // doSearch()/clearSearch() in js/app.js, which can't be loaded here since it would try to render
  // the browse SPA. Depends on js/data.js (items, typeLabel), loaded before this file. Picking a
  // result navigates to browse.html's hash routes instead of calling openDetail()/openSection().
  // No module wrapper, same as js/app.js — the inline oninput/onclick handlers need these global.

  function searchableText(i) {
    return [
      i.title, i.course, typeLabel[i.type], i.sectionLabel, (i.sections || []).join(' '),
      i.subtype === 'Blended' ? 'Advanced Blended Honors' : (i.subtype === 'Standard' ? 'Standard' : '')
    ].filter(Boolean).join(' ').toLowerCase();
  }
  // v23: a section number ("2.2", "5.2") also offers that section's page in each course that has it,
  // listed before the matching items. Section pages live in browse.html (sectionModel() in js/app.js);
  // a parent number with no page of its own (5.2 over 5.2.1-5.2.3) still works, since browse.html
  // opens the course page with that group expanded.
  function sectionResults(q) {
    if (!/^\d+(\.\d+)+$/.test(q)) return [];
    const seen = new Set();
    const out = [];
    items.forEach(i => {
      if (i.resource || coursesInDevelopment.includes(i.course)) return;
      (i.sections || []).forEach(s => {
        if ((s === q || s.startsWith(q + '.')) && !seen.has(i.course + '|' + s) && !/\.(0|999)$/.test(s)) {
          seen.add(i.course + '|' + s);
          out.push({ course: i.course, key: s, label: i.sections.length === 1 ? i.sectionLabel : '' });
        }
      });
    });
    // A heading over split parts (Calc I's 5.2 over 5.2.1-5.2.3) is skipped: its parts are listed.
    const isHeading = r => items.some(i => i.course === r.course && (i.sections || []).some(s => s.startsWith(r.key + '.')));
    out.splice(0, out.length, ...out.filter(r => !isHeading(r)));
    // Exact matches (2.2 in each course) before the parts of a longer number.
    out.sort((x, y) => (x.key !== q) - (y.key !== q));
    // Prefer a single-section item's label for each section.
    out.forEach(r => {
      if (r.label) return;
      const one = items.find(i => i.course === r.course && i.sections.length === 1 && i.sections[0] === r.key && i.sectionLabel);
      r.label = one ? one.sectionLabel : '';
    });
    return out.slice(0, 4);
  }
  function doSearch(q, isMobile) {
    const box = document.getElementById(isMobile ? 'search-results-mobile' : 'search-results');
    if (!isMobile) document.getElementById('search-clear').classList.toggle('visible', q.length > 0);
    if (!q) { box.innerHTML = ''; return; }
    const ql = q.trim().toLowerCase();
    const secs = sectionResults(ql);
    const matches = items.filter(i => searchableText(i).includes(ql)).slice(0, 8 - secs.length);
    box.innerHTML = secs.map(r =>
      `<div class="r" onclick="goToSectionResult('${r.course}', '${r.key}')"><b>${r.key} ${r.label}</b> — ${r.course}, Section page</div>`
    ).join('') + matches.map(i =>
      `<div class="r" onclick="goToSearchResult('${i.id}')"><b>${i.title}</b> — ${i.course}, ${typeLabel[i.type]}${i.subtype === 'Blended' ? ' (Advanced)' : ''}</div>`
    ).join('') || `<div class="r" style="cursor:default;"><span style="color:var(--eyebrow); font-style:italic;">No matches.</span></div>`;
  }

  // The item route opens the item's section page with its card highlighted.
  function goToSearchResult(id) {
    window.location.href = 'browse.html#/item/' + id;
  }
  function goToSectionResult(course, key) {
    window.location.href = 'browse.html#/course-materials/' + course.replace(/\s+/g, '') + '/section-' + key;
  }

  function clearSearch() {
    document.getElementById('search-input').value = '';
    document.getElementById('search-results').innerHTML = '';
    document.getElementById('search-clear').classList.remove('visible');
  }
