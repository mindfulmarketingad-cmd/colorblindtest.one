// Interactive colour vision screening test. Mounts on any element with data-cvtest.
import { rng, scoreTest } from './cvd.mjs';
import { makePlate, drawPlate, SHAPE_LABEL } from './plate.mjs';

const PRESETS = {
  full: [['C', 1], ['L', 1], ['L', 2], ['L', 3], ['L', 4], ['M', 1], ['M', 2], ['M', 3], ['M', 4], ['L', 2], ['M', 2], ['S', 1], ['S', 2], ['S', 3]],
  redgreen: [['C', 1], ['L', 1], ['L', 2], ['L', 2], ['L', 3], ['L', 4], ['M', 1], ['M', 2], ['M', 2], ['M', 3], ['M', 4], ['L', 3], ['M', 3]],
  tritan: [['C', 1], ['S', 1], ['S', 1], ['S', 2], ['S', 2], ['S', 3], ['S', 3], ['S', 4], ['L', 1], ['M', 1]],
  kids: [['C', 1], ['L', 1], ['M', 1], ['L', 2], ['M', 2], ['S', 1], ['L', 1], ['M', 1]],
  quick: [['C', 1], ['L', 1], ['L', 2], ['L', 3], ['M', 1], ['M', 2], ['M', 3], ['S', 1], ['S', 2]],
};

const TYPE_TEXT = {
  normal: ['No color vision deficiency detected', 'You identified the plates the way people with typical color vision usually do. Screen settings and lighting affect online tests, so if you notice trouble with colors in daily life, ask an eye care professional for a clinical test.'],
  protan: ['Possible protan (red-weak) color vision deficiency', 'Your answers suggest reduced sensitivity to red light (protanomaly, or protanopia if strong). Reds can look darker and be confused with greens, browns and oranges.'],
  deutan: ['Possible deutan (green-weak) color vision deficiency', 'Your answers suggest reduced sensitivity to green light (deuteranomaly, or deuteranopia if strong). This is the most common type of color blindness.'],
  redgreen: ['Possible red-green color vision deficiency', 'You missed both red-weak and green-weak plates by similar amounts, so the test could not tell protan from deutan. Try the dedicated red-green test for a closer look.'],
  tritan: ['Possible tritan (blue-yellow) color vision deficiency', 'Your answers suggest reduced sensitivity to blue light. Inherited tritan defects are rare, and blue-yellow changes can also come from eye disease or medication, so it is worth seeing an eye care professional.'],
};
const LINKS = {
  normal: [['/blog/how-common-is-color-blindness', 'How common is color blindness?'], ['/color-tests/hue-arrangement-test', 'Try the hue arrangement test'], ['/color-tools/color-blindness-simulator', 'See how color blind people see']],
  protan: [['/blog/protanopia-vs-deuteranopia', 'Protanopia vs deuteranopia'], ['/color-blind-glasses/best-glasses-for-red-green-color-blindness', 'Best glasses for red-green color blindness'], ['/color-blind-glasses/best-color-blind-glasses', 'Best color blind glasses'], ['/color-tests/red-green-test', 'Take the red-green test']],
  deutan: [['/blog/protanopia-vs-deuteranopia', 'Protanopia vs deuteranopia'], ['/color-blind-glasses/best-glasses-for-red-green-color-blindness', 'Best glasses for red-green color blindness'], ['/color-blind-glasses/best-color-blind-glasses', 'Best color blind glasses'], ['/color-tests/red-green-test', 'Take the red-green test']],
  redgreen: [['/color-tests/red-green-test', 'Take the red-green test'], ['/blog/types-of-color-blindness', 'Types of color blindness'], ['/color-blind-glasses/best-glasses-for-red-green-color-blindness', 'Best glasses for red-green color blindness']],
  tritan: [['/blog/tritanopia-blue-yellow-color-blindness', 'Tritanopia: blue-yellow color blindness'], ['/color-tests/blue-yellow-test', 'Take the blue-yellow test'], ['/color-blind-glasses/best-color-blind-glasses', 'Color blind glasses (incl. blue-yellow lenses)']],
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function mount(root) {
  const preset = root.dataset.preset || 'full';
  const kids = preset === 'kids';
  let mode = root.dataset.mode || (kids ? 'symbol' : 'number');
  let limit = kids ? 0 : Number(root.dataset.limit || 0);
  let plates = [], idx = 0, results = [], timer = null, typed = '';

  function intro() {
    root.innerHTML = `
      <div class="t-card">
        <h2 class="t-h">${kids ? 'Before you start (grown-ups)' : 'Before you start'}</h2>
        <ul class="t-list">
          <li>Turn screen brightness up to at least 75% and view in a well-lit room.</li>
          <li>Switch off night mode, blue-light filters, True Tone and any color filters.</li>
          <li>Sit about an arm's length (around 50–70 cm) from the screen and wear your usual glasses.</li>
          <li>${kids ? 'Let the child answer on their own, without hints.' : 'Answer with your first impression. If you cannot see anything, tap “Nothing”; if you are unsure, tap “Not sure” rather than guessing.'}</li>
        </ul>
        <form class="t-settings" aria-label="Test settings">
          <fieldset><legend>Answer with</legend>
            <label><input type="radio" name="mode" value="number" ${mode === 'number' ? 'checked' : ''}> Numbers</label>
            <label><input type="radio" name="mode" value="symbol" ${mode === 'symbol' ? 'checked' : ''}> Shapes</label>
          </fieldset>
          <fieldset><legend>Time per plate</legend>
            ${[3, 5, 7, 0].map((s) => `<label><input type="radio" name="limit" value="${s}" ${limit === s ? 'checked' : ''}> ${s ? s + ' s' : 'No limit'}</label>`).join('')}
          </fieldset>
          <button class="btn btn-primary t-start" type="submit">Start the test</button>
        </form>
        <p class="t-note">Screening only, not a medical diagnosis. Nothing you answer leaves your device.</p>
      </div>`;
    root.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      mode = fd.get('mode'); limit = Number(fd.get('limit'));
      start();
    });
  }

  function start() {
    const r = rng((Date.now() ^ (Math.random() * 1e9)) >>> 0);
    const spec = PRESETS[preset].slice();
    const first = spec.shift();
    for (let i = spec.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [spec[i], spec[j]] = [spec[j], spec[i]]; }
    plates = [first, ...spec].map(([a, l]) => makePlate(a, l, mode, r));
    idx = 0; results = []; show();
  }

  function show() {
    clearInterval(timer); typed = '';
    const p = plates[idx];
    const two = mode !== 'symbol' && p.answer.length === 2;
    const dots = plates.map((_, i) => `<li class="${i < idx ? 'done' : i === idx ? 'cur' : ''}" ${i === idx ? 'aria-current="step"' : ''}>${i + 1}</li>`).join('');
    const extra = `<div class="t-extra"><button type="button" class="btn t-key" data-ans="none">Nothing</button><button type="button" class="btn t-key" data-ans="unsure">Not sure</button></div>`;
    const pad = mode === 'symbol'
      ? `<div class="t-pad t-pad-sym">${['circle', 'square', 'triangle', 'star'].map((s) => `<button type="button" class="btn t-key" data-ans="${s}"><span class="t-ico t-${s}" aria-hidden="true"></span>${SHAPE_LABEL[s]}</button>`).join('')}</div>${extra}`
      : two
        ? `<p class="t-hint">This plate has a 2-digit number. Tap both digits.</p><div class="t-entry" aria-live="polite"><span class="t-typed">_ _</span></div>
           <div class="t-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'del', 0].map((k) => `<button type="button" class="btn t-key" data-k="${k}" aria-label="${k === 'del' ? 'Delete' : k}">${k === 'del' ? '⌫' : k}</button>`).join('')}</div>${extra}`
        : `<div class="t-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => `<button type="button" class="btn t-key" data-ans="${k}">${k}</button>`).join('')}</div>${extra}`;
    root.innerHTML = `
      <div class="t-card t-run">
        <ol class="t-dots" aria-label="Progress: plate ${idx + 1} of ${plates.length}">${dots}</ol>
        ${limit ? '<div class="t-timer" aria-hidden="true"><span></span></div>' : ''}
        <div class="t-stage">
          <div class="t-left"><canvas class="t-plate" role="img" aria-label="Color test plate ${idx + 1} of ${plates.length}"></canvas></div>
          <div class="t-right">
            <p class="t-q">${mode === 'symbol' ? 'Which shape do you see?' : 'Which number do you see?'}${limit ? ' <span class="t-time"></span>' : ''}</p>
            ${pad}
            <button type="button" class="t-restart">Restart test</button>
          </div>
        </div>
      </div>`;
    const cv = root.querySelector('canvas');
    drawPlate(cv, p);
    const run = root.querySelector('.t-run'); const top = run.getBoundingClientRect().top;
    if (top < 60 || top > innerHeight * 0.4) run.scrollIntoView({ block: 'start' });
    root.querySelectorAll('[data-ans]').forEach((b) => b.addEventListener('click', () => answer(b.dataset.ans)));
    root.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => key(b.dataset.k)));
    root.querySelector('.t-restart').addEventListener('click', () => { clearInterval(timer); intro(); });
    if (limit) {
      const t0 = performance.now(); const bar = root.querySelector('.t-timer span'); const lab = root.querySelector('.t-time');
      timer = setInterval(() => {
        const left = limit * 1000 - (performance.now() - t0);
        bar.style.width = Math.max(0, (left / (limit * 1000)) * 100) + '%';
        lab.textContent = '· ' + Math.ceil(Math.max(0, left) / 1000) + ' s';
        if (left <= 0) { cv.style.visibility = 'hidden'; clearInterval(timer); }
      }, 100);
    }
  }

  function key(k) {
    typed = k === 'del' ? typed.slice(0, -1) : (typed + k).slice(0, 2);
    root.querySelector('.t-typed').textContent = (typed + '__').slice(0, 2).split('').join(' ');
    if (typed.length === 2) setTimeout(() => answer(typed), 150);
  }

  function answer(a) {
    clearInterval(timer);
    const p = plates[idx];
    results.push({ axis: p.axis, level: p.level, correct: a === p.answer, given: a, answer: p.answer });
    idx++;
    if (idx < plates.length) show(); else finish();
  }

  function finish() {
    const s = scoreTest(results);
    const [title, text] = TYPE_TEXT[s.type];
    const sev = s.type === 'normal' ? '' : `<p class="t-sev">Estimated severity: <strong>${s.severity}</strong></p>`;
    const bar = (lab, ax) => s.totals[ax] ? `<div class="t-axis"><span>${lab}</span><meter min="0" max="${s.totals[ax]}" value="${s.totals[ax] - s.misses[ax]}"></meter><span>${s.totals[ax] - s.misses[ax]}/${s.totals[ax]}</span></div>` : '';
    root.innerHTML = `
      <div class="t-card t-result" tabindex="-1">
        <p class="eyebrow">Your result</p>
        <h2 class="t-h">${esc(title)}</h2>
        ${sev}
        <p>${esc(text)}</p>
        ${s.control ? '' : '<p class="t-warn">You missed the first (demonstration) plate, which almost everyone can read. Check your screen settings and lighting, then retake the test.</p>'}
        <div class="t-axes">${bar('Red-weak (protan) plates', 'L')}${bar('Green-weak (deutan) plates', 'M')}${bar('Blue-weak (tritan) plates', 'S')}</div>
        <div class="t-disclaimer"><strong>Screening only, not a medical diagnosis.</strong> Online tests depend on your screen and lighting. See an eye care professional (optometrist or ophthalmologist) for a clinical color vision exam, especially if your color vision has changed.</div>
        <h3>Next steps</h3>
        <p class="small">Learn how these tests work in our guide: <a href="/blog/how-does-an-online-color-blind-test-work">How does an online color blind test work?</a> · <a href="/color-tests">See all color tests</a> · <a href="/color-blind-glasses">Color blind glasses</a></p>
        <ul class="t-links">${LINKS[s.type].map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul>
        <details class="t-review"><summary>Review your answers</summary><ol>${results.map((r) => `<li>${r.correct ? '✓' : '✗'} Shown: ${esc(SHAPE_LABEL[r.answer] || r.answer)} · You said: ${esc(r.given === 'unsure' ? 'Not sure' : SHAPE_LABEL[r.given] || r.given)}</li>`).join('')}</ol></details>
        <button class="btn btn-primary t-again" type="button">Retake the test</button>
      </div>`;
    root.querySelector('.t-again').addEventListener('click', intro);
    const res = root.querySelector('.t-result'); res.focus({ preventScroll: true }); res.scrollIntoView({ block: 'start' });
    try { window.gtag && window.gtag('event', 'cvtest_complete', { result_type: s.type, severity: s.severity }); } catch {}
  }

  intro();
}

document.querySelectorAll('[data-cvtest]').forEach(mount);
