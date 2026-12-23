// Home page only. Needs js/data.js loaded first (for `items` / `courseOrder` / `coursesInDevelopment`),
// then js/tiles.js (tileSVG() and the tile timing constants the applet stack uses).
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
// Now that the menu overlays the page instead of pushing it down, a tap anywhere outside it
// (or the hamburger, which has its own toggle) closes it — otherwise it'd stay floating over
// content the user is trying to interact with.
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobile-menu');
  if (!menu.classList.contains('open')) return;
  if (menu.contains(e.target) || e.target.closest('.hamburger')) return;
  menu.classList.remove('open');
});

// Count cards, counted off the same js/data.js `items` array the browse pages count, so the
// home page can't drift out of step with what browse.html reports. Each number counts up
// rather than just appearing; skipped for prefers-reduced-motion, where it jumps straight to
// the value. Applets count finished ones only (no Under Construction placeholders), once each
// even when an applet is cross-listed in two courses (the Riemann Sum Explorer).
const COUNT_UP_MS = 1400;
const seenApplets = new Set();
const FINISHED_APPLETS = items.filter(i => i.type === 'Applet' && !i.underConstruction && i.launchUrl && i.launchUrl !== '#'
  && !seenApplets.has(i.launchUrl) && seenApplets.add(i.launchUrl));
function animateStat(el, target) {
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / COUNT_UP_MS, 1);
    const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
    el.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function renderHeroStats() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const set = (key, n) => {
    const el = document.querySelector(`.ct-num[data-stat="${key}"]`);
    if (!el) return;
    if (reduceMotion) el.textContent = n;
    else animateStat(el, n);
  };
  set('courses', courseOrder.filter(c => items.some(i => i.course === c) && !coursesInDevelopment.includes(c)).length);
  set('Applet', FINISHED_APPLETS.length);
  // Elementary and Business Statistics share files and playlists, so count each one once
  // (same rule as itemFileKey() in js/app.js).
  const fileKey = i => { const k = i.playlistUrl || i.worksheetFile || i.guideFile || i.notesFile; return (k && k !== '#') ? k : i.id; };
  ['Worksheet', 'LectureGuideNotes', 'LectureVideo'].forEach(t => set(t, new Set(items.filter(i => i.type === t).map(fileKey)).size));
}
renderHeroStats();

// Browse-by-Course spotlight: shuffles a 3-card stack while the whole card is hovered. The
// front card swings out to the right in front of the stack, recedes behind it, then wipes
// left into the back slot, picking up the next course symbol once it has settled there —
// while the card underneath slides up to hold the front of the pile.
(function () {
  const SYMBOLS = [
    { sym: 'lim', size: 6 },
    { sym: 'Σ', size: 7.5 },
    { sym: '∭', size: 6.5 },
    { sym: 'sinθ', size: 4.3 },
    { sym: '∀', size: 7.5 },
    { sym: 'λ', size: 7.5 },
    { sym: '%', size: 6.5 }
  ];
  const STEP_MS = 1400;
  const CYCLE_MS = 900;   // must match the course-card-cycle duration in css/home.css
  const RECEDE_MS = 432;  // its 48% "moves back" beat, where the card drops behind the stack

  function initCourseShuffle(svg) {
    const cards = Array.from(svg.querySelectorAll('.course-card'));
    if (cards.length !== 3) return;

    const initialOrder = cards.slice();
    const initialClasses = cards.map(c => c.getAttribute('class'));
    const initialSymbols = cards.map(c => {
      const text = c.querySelector('text');
      return { sym: text.textContent, size: text.getAttribute('font-size') };
    });

    let queueIndex = 3;
    let timer = null;
    let armTimer = null;
    let recedeTimer = null;
    let settleTimer = null;
    // bumped on every step and on reset, so a step's own deferred work can tell whether it's
    // still the current one before touching the stack
    let runId = 0;

    function applySymbol(cardEl, symObj) {
      const text = cardEl.querySelector('text');
      text.textContent = symObj.sym;
      text.setAttribute('font-size', symObj.size);
    }

    function shuffleStep() {
      const leaving = svg.querySelector('.pos-front');
      const mid = svg.querySelector('.pos-mid');
      const back = svg.querySelector('.pos-back');
      if (!leaving || !mid || !back) return;

      const thisRun = ++runId;

      leaving.classList.replace('pos-front', 'pos-back');
      mid.classList.replace('pos-mid', 'pos-front');
      back.classList.replace('pos-back', 'pos-mid');

      // Paint order for the first half of the step: new mid, new front, then the leaving card
      // LAST so it sits on top (later siblings paint over earlier ones). That's what makes the
      // swing to the right read as the top card moving — the old code sent it to the bottom of
      // the pile before it had moved at all, hiding the whole motion behind the stack.
      svg.appendChild(back);
      svg.appendChild(mid);
      svg.appendChild(leaving);
      leaving.classList.add('cycling', 'on-top');

      // Halfway through, at the "moves back" beat, it recedes behind the other two and then
      // finishes by wiping left into the back slot. Note which element moves: re-ordering by
      // lifting the two idle cards ABOVE the leaving card, rather than pushing the leaving
      // card below them. Detaching an element cancels its running CSS animation — and with
      // .cycling still applied it would immediately restart from 0%, so the card would swing
      // out, snap back to the front and replay the whole thing. The idle cards have already
      // reached their target transforms by now, so moving them costs nothing.
      recedeTimer = setTimeout(() => {
        if (thisRun !== runId) return;
        leaving.classList.remove('on-top');
        svg.appendChild(back);   // new mid   } leaves the order [leaving, back, mid],
        svg.appendChild(mid);    // new front } i.e. back-most painted first
      }, RECEDE_MS);

      // Only once it has settled at the back — faded and mostly covered — does it pick up the
      // next symbol, so the swap never happens on the card you're looking at. The small margin
      // past CYCLE_MS keeps this clear of the animation's own end rather than racing it; the
      // final keyframe matches .pos-back exactly, so the card is already at rest by then.
      settleTimer = setTimeout(() => {
        if (thisRun !== runId) return;
        leaving.classList.remove('cycling', 'on-top');
        applySymbol(leaving, SYMBOLS[queueIndex % SYMBOLS.length]);
        queueIndex++;
      }, CYCLE_MS + 60);
    }

    function reset() {
      clearTimeout(armTimer);
      armTimer = null;
      clearInterval(timer);
      timer = null;
      clearTimeout(recedeTimer);
      recedeTimer = null;
      clearTimeout(settleTimer);
      settleTimer = null;
      runId++;
      queueIndex = 3;
      initialOrder.forEach((cardEl, i) => {
        cardEl.setAttribute('class', initialClasses[i]);
        applySymbol(cardEl, initialSymbols[i]);
        svg.appendChild(cardEl);
      });
    }

    const card = svg.closest('.spotlight');
    if (!card) return;
    card.addEventListener('mouseenter', () => {
      if (timer || armTimer) return;
      // small "hover intent" delay so a mouse just passing through on its way
      // elsewhere doesn't trigger a shuffle
      armTimer = setTimeout(() => {
        armTimer = null;
        shuffleStep();
        timer = setInterval(shuffleStep, STEP_MS);
      }, 200);
    });
    card.addEventListener('mouseleave', reset);
  }

  document.querySelectorAll('.course-stack-svg').forEach(initCourseShuffle);
})();

// ---------- hero applet stack ----------
// A pile of cards, one per finished applet, each showing that applet's own tile animation from
// js/tiles.js (the same tiles as the Applets page, so a tile changed there changes here) beside a
// picture of the applet's controls (DECK_UI below). Every HOLD_MS the front card slides off to the
// left and the next comes forward. The cards aren't links, and css/home.css makes them ignore the
// mouse.
//
// A tile normally animates on hover: the JS-driven ones listen for mouseover/mouseout on
// .applet-card (js/tiles.js), the CSS-driven ones use .applet-card:hover (css/styles.css). To play
// the front card without a mouse, copy each :hover rule to an .is-live twin and send the card a
// mouseover / mouseout as it comes to the front / leaves.
//
// DECK_UI: each applet's controls, copied by hand from the real applet's panel, keyed by tileType.
// This is the one part that does NOT update on its own: a new applet gets its tile here
// automatically but no controls until an entry is added, and a reworked tile may need its entry
// changed. A control with live(t) is redrawn every frame while its card is in front (t = ms since
// it came forward) and reuses the tile's own timing constants from js/tiles.js, so the slider sits
// where the tile's animation is. Others are static. Kinds: fn (function pill), seg (tabs), chips,
// slider (val + p = how far along, 0-1), read (a readout).
const DECK_UI = (() => {
  const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const rsLeftSum = n => { const dx = (RS_XMAX - RS_XMIN) / n; let s = 0; for (let i = 0; i < n; i++) { const x = RS_XMIN + i * dx; s += (x * x / 4 + 1) * dx; } return s; };
  const rsN = t => { t %= RS_LOOP_MS; return Math.round(RS_MIN_N + (RS_MAX_N - RS_MIN_N) * rsEase(t / RS_RAMP_MS)); };
  const stH = t => { t %= ST_LOOP_MS; const e = t <= ST_SWEEP_MS ? stEase(t / ST_SWEEP_MS) : 1; return [ST_H_START * Math.pow(ST_H_END / ST_H_START, e), e]; };
  const tsK = t => Math.floor((t % TS_CYCLE_MS) / (TS_HOLD_MS + TS_MORPH_MS));
  const TS_POLY = ['x', 'x − x³/3!', 'x − x³/3! + x⁵/5!', 'x − x³/3! + x⁵/5! − x⁷/7!'];
  return {
    secantTangent: [
      { fn: ['f(x) =', '0.4x²'] },
      { slider: 'h', live: stH, fmt: v => v.toFixed(2) },
      { read: 'Secant slope', live: t => (0.4 * stH(t)[0]).toFixed(3) },
      { seg: ['a, a+h', 'x, a'], on: 0 }
    ],
    relatedRates: [
      { seg: ['Tank', 'Ladder', 'Shadow', 'Ships'], on: 0 },
      { chips: ['Cone', 'Cylinder', 'Sphere'], on: 0 },
      { slider: 'Water depth h', live: t => { t %= RR_LOOP_MS; const f = t <= RR_RAMP_MS ? RR_F_START + (RR_F_END - RR_F_START) * rrEase(t / RR_RAMP_MS) : RR_F_END; return [f * 10, (f - RR_F_START) / (RR_F_END - RR_F_START)]; }, fmt: v => v.toFixed(1) + ' ft' },
      { read: 'Water flowing in', val: '2 ft³/min' }
    ],
    curveSketch: [
      { fn: ['f(x) =', 'x³ − 3x'] },
      { lbl: 'Reveal', chips: ['Shape', 'Increasing', 'Concavity'], live: t => (t % CS_CYCLE_MS) < CS_SKETCH_MS + CS_HOLD_MS ? 0 : 2 },
      { read: 'Inflection point', val: 'x = 0' }
    ],
    newtonTangent: [
      { fn: ['f(x) =', '0.5x² − 1.5'] },
      { slider: 'Starting guess x₀', val: NM_X0, p: 0.82, fmt: v => v.toFixed(2) },
      { read: 'Iterate', live: t => { t %= NM_LOOP_MS; const k = t < 1100 ? 0 : t < 2350 ? 1 : 2; return 'x' + sub(k) + ' = ' + [NM_X0, NM_X1, NM_X2][k].toFixed(3); } },
      { chips: ['Next step', 'Reset'], on: 0 }
    ],
    riemannSum: [
      { fn: ['f(x) =', 'x²/4 + 1'] },
      { chips: ['Left', 'Right', 'Midpoint', 'Trapezoid', 'Simpson'], on: 0 },
      { slider: 'Rectangles n', live: t => { const n = rsN(t); return [n, (n - RS_MIN_N) / (RS_MAX_N - RS_MIN_N)]; }, fmt: v => String(v) },
      { read: 'Area ≈', live: t => rsLeftSum(rsN(t)).toFixed(3) + '  (exact 24)' }
    ],
    taylorSeries: [
      { fn: ['f(x) =', 'sin x'] },
      { slider: 'Degree n', live: t => [TS_DEGREES[tsK(t)], tsK(t) / (TS_DEGREES.length - 1)], fmt: v => String(v) },
      { read: 'P(x) =', live: t => TS_POLY[tsK(t)] },
      { read: 'Center a', val: '0' }
    ],
    polarRose: [
      { seg: ['Graphing', 'Polar Integration'], on: 0 },
      { fn: ['r(θ) =', '2 cos 2θ'] },
      { slider: 'θ', live: t => { const f = (t % PR_CYCLE_MS) / PR_CYCLE_MS; return [2 * f, f]; }, fmt: v => v.toFixed(2) + 'π' },
      { read: 'Petals', val: '4' }
    ],
    dotProduct: [
      { fn: ['u =', '⟨3, 1⟩'] }, { fn: ['v =', '⟨1, 2⟩'] },
      { read: 'u · v', val: '5' },
      { chips: ['Show projection', 'Show angle'], on: 0 }
    ],
    partialDerivatives: [
      { fn: ['f(x, y) =', 'sin x cos y'] },
      { seg: ['∂f/∂x', '∂f/∂y'], on: 0 },
      { slider: 'x₀', val: PD_X0, p: 0.67, fmt: v => v.toFixed(2) },
      { read: 'fₓ(1, 1)', val: (Math.cos(1) * Math.cos(1)).toFixed(3) }
    ],
    lagrangeLevel: [
      { seg: ['Explore', 'Motion'], on: 0 },
      { fn: ['f(x, y) =', 'x² + y²'] }, { fn: ['g(x, y) =', 'x + y = 4'] },
      { read: 'Tangent when', val: '∇f = λ∇g' }
    ],
    paraboloid: [
      { seg: ['Guided', 'Free Play', 'Quiz'], on: 1 },
      { chips: ['Paraboloid', 'Ellipsoid', 'Saddle', 'Cone'], on: 0 },
      { slider: 'a', val: 1, p: 0.4, fmt: v => v.toFixed(1) },
      { slider: 'b', val: 1.5, p: 0.6, fmt: v => v.toFixed(1) }
    ]
  };
})();
function deckControlHTML(c, k) {
  const lbl = c.lbl ? `<div class="ui-lbl">${c.lbl}</div>` : '';
  if (c.fn) return `<div class="ui-fn"><span class="ui-pre">${c.fn[0]}</span><span class="ui-in">${c.fn[1]}</span></div>`;
  if (c.seg) return lbl + `<div class="ui-seg" data-k="${k}">${c.seg.map((o, i) => `<span class="${i === c.on ? 'on' : ''}">${o}</span>`).join('')}</div>`;
  if (c.chips) return lbl + `<div class="ui-chips" data-k="${k}">${c.chips.map((o, i) => `<span class="${i === (c.on || 0) ? 'on' : ''}">${o}</span>`).join('')}</div>`;
  if (c.slider) {
    const p = (c.p || 0) * 100;
    return `<div data-k="${k}"><div class="ui-sl-top"><span>${c.slider}</span><b>${c.val != null ? c.fmt(c.val) : ''}</b></div><div class="ui-track"><div class="ui-fill" style="width:${p}%"></div><div class="ui-thumb" style="left:${p}%"></div></div></div>`;
  }
  if (c.read) return `<div class="ui-read" data-k="${k}"><span>${c.read}</span><b>${c.val || ''}</b></div>`;
  return '';
}
function deckPanelHTML(a) {
  const spec = DECK_UI[a.tileType];
  return spec ? `<div class="dk-ui">${spec.map(deckControlHTML).join('')}</div>` : '';
}
function deckPanelUpdate(card, type, t) {
  (DECK_UI[type] || []).forEach((c, k) => {
    if (!c.live) return;
    const el = card.querySelector(`[data-k="${k}"]`);
    if (!el) return;
    // a panel that no longer matches a reworked tile (a renamed constant, say) just stops moving;
    // it never stops the stack
    let r;
    try { r = c.live(t); } catch (e) { return; }
    if (c.slider) {
      const p = Math.max(0, Math.min(1, r[1])) * 100 + '%';
      el.querySelector('b').textContent = c.fmt(r[0]);
      el.querySelector('.ui-fill').style.width = p;
      el.querySelector('.ui-thumb').style.left = p;
    } else if (c.read) el.querySelector('b').textContent = r;
    else [...el.children].forEach((s, i) => s.classList.toggle('on', i === r));
  });
}

(function () {
  const deckEl = document.getElementById('applet-deck');
  if (!deckEl || typeof tileSVG !== 'function' || !FINISHED_APPLETS.length) return;
  const HOLD_MS = 6500;   // how long each card stays in front
  const SLIDE_MS = 800;   // matches .deck-slot's transition in css/home.css
  const START = 3;        // which applet is in front first
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = sheet.cssRules; } catch (e) { continue; }
    [...rules].forEach(r => {
      if (r.selectorText && r.selectorText.includes('.applet-card:hover')) {
        sheet.insertRule(r.cssText.split('.applet-card:hover').join('.applet-card.is-live'), sheet.cssRules.length);
      }
    });
  }

  deckEl.innerHTML = FINISHED_APPLETS.map(a => `<div class="deck-slot"><div class="applet-card dk-card"><div class="dk-bar">${a.title}</div><div class="dk-tile">${tileSVG(a)}${deckPanelHTML(a)}</div></div></div>`).join('');
  const slots = [...deckEl.children];
  let front = START % slots.length;
  let liveSince = performance.now();
  let shownAt = performance.now();

  // Reduced motion: the stack holds still on one card and its tile stays at its resting frame.
  function play(slot, on) {
    if (reduceMotion) return;
    const card = slot.querySelector('.applet-card');
    card.classList.toggle('is-live', on);
    if (on) liveSince = performance.now();
    card.dispatchEvent(new MouseEvent(on ? 'mouseover' : 'mouseout', { bubbles: true, relatedTarget: on ? null : document.body }));
  }
  function layout(leaving) {
    slots.forEach((s, k) => {
      const d = (k - front + slots.length) % slots.length;
      s.dataset.pos = s === leaving ? 'out' : (d <= 2 ? String(d) : 'far');
    });
    if (leaving) setTimeout(() => { if (leaving.dataset.pos === 'out') leaving.dataset.pos = 'far'; }, SLIDE_MS);
  }
  function next() {
    const leaving = slots[front];
    play(leaving, false);
    front = (front + 1) % slots.length;
    layout(leaving);
    play(slots[front], true);
    shownAt = performance.now();
  }
  function tick(now) {
    if (now - shownAt >= HOLD_MS) next();
    deckPanelUpdate(slots[front], FINISHED_APPLETS[front].tileType, Math.max(0, now - liveSince));
    requestAnimationFrame(tick);
  }
  // The slots are absolutely positioned, so the stack is sized to the front card plus its peek
  // offset; and each tile's zoom (rendered size / viewBox size) is handed to css/home.css as --s
  // for the two strokes that can't use non-scaling-stroke. Both change with the window width.
  function measure() {
    const peek = parseFloat(getComputedStyle(deckEl).getPropertyValue('--peek2')) || 0;
    deckEl.style.height = Math.max(...slots.map(s => s.offsetHeight)) + peek + 'px';
    deckEl.querySelectorAll('.dk-tile svg').forEach(svg => {
      const vb = svg.viewBox.baseVal, box = svg.getBoundingClientRect();
      if (vb && vb.width && box.width) svg.style.setProperty('--s', Math.min(box.width / vb.width, box.height / vb.height));
    });
  }

  layout(null);
  measure();
  window.addEventListener('resize', measure);
  play(slots[front], true);
  if (!reduceMotion) requestAnimationFrame(tick);
})();
