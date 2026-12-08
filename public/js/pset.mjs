// Interactive widgets for the programmatic page sets (colors, pairs, games, driving).
import { hexToRgb, rgbToHex, simulateRgb, deltaE, contrastRatio } from './cvd.mjs';

const TYPES = [['normal', 'Typical vision'], ['protan', 'Protanopia (red-blind)'], ['deutan', 'Deuteranopia (green-blind)'], ['tritan', 'Tritanopia (blue-blind)'], ['achroma', 'Achromatopsia (no color)']];
const sim = (hex, t, s) => (t === 'normal' ? hex : rgbToHex(simulateRgb(hexToRgb(hex), t, s)));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sevCtl = (id) => `<label class="ps-sev">Severity <input type="range" min="20" max="100" step="5" value="100" id="${id}" aria-label="Simulation severity"> <output>100%</output></label>`;
const de = (a, b) => deltaE(hexToRgb(a), hexToRgb(b)).toFixed(1);
let uid = 0;

/** One color under every type, with a severity slider and a compare-with picker. */
function csim(root) {
  const hex = root.dataset.hex, name = root.dataset.name || hex, id = `ps${uid++}`;
  root.innerHTML = `<div class="ps-head"><strong>Live simulation: ${esc(name)}</strong>${sevCtl(id + 's')}</div>
  <div class="ps-row" data-sw></div>
  <div class="ps-cmp"><label>Compare with <input type="color" value="${root.dataset.cmp || '#808080'}" id="${id}c"></label> <span class="small" data-cmpout></span></div>
  <p class="small ps-foot">Simulated with the Machado et al. (2009) model on your screen. Severity below 100% approximates anomalous trichromacy (protanomaly, deuteranomaly, tritanomaly).</p>`;
  const sev = root.querySelector(`#${id}s`), cmp = root.querySelector(`#${id}c`);
  const run = () => {
    const s = sev.value / 100; sev.nextElementSibling.textContent = sev.value + '%';
    root.querySelector('[data-sw]').innerHTML = TYPES.map(([t, l]) => { const h = sim(hex, t, s); return `<figure class="ps-sw"><span style="background:${h}"></span><figcaption>${l}<br><code>${h}</code></figcaption></figure>`; }).join('');
    const c = cmp.value;
    root.querySelector('[data-cmpout]').innerHTML = TYPES.map(([t, l]) => { const d = de(sim(hex, t, s), sim(c, t, s)); return `${l.split(' ')[0]}: ΔE ${d}${d < 10 ? ' <b>(hard to tell apart)</b>' : ''}`; }).join(' · ');
  };
  sev.oninput = run; cmp.oninput = run; run();
}

/** Odd-one-out mini test for a color pair, plus side-by-side simulated views. */
function pairtest(root) {
  const A = root.dataset.a, B = root.dataset.b, an = root.dataset.an, bn = root.dataset.bn, id = `ps${uid++}`;
  const mix = (f) => rgbToHex(hexToRgb(A).map((v, i) => v + (hexToRgb(B)[i] - v) * f));
  const steps = [1, 0.6, 0.4, 0.25, 0.15];
  let round = 0, score = 0, odd = 0;
  root.innerHTML = `<div class="ps-test"><p class="ps-q"><strong>Mini test:</strong> one tile is a little different. Tap it. <span data-prog></span></p><div class="ps-grid" data-grid role="group" aria-label="Color tiles"></div><p class="small" data-msg aria-live="polite"></p></div>
  <div class="ps-head"><strong>${esc(an)} vs ${esc(bn)}, simulated</strong>${sevCtl(id + 's')}</div><div class="ps-pairs" data-views></div>`;
  const grid = root.querySelector('[data-grid]'), msg = root.querySelector('[data-msg]'), prog = root.querySelector('[data-prog]');
  const deal = () => {
    if (round >= steps.length) {
      grid.innerHTML = '';
      msg.innerHTML = `You found <strong>${score} of ${steps.length}</strong>. ${score >= 4 ? 'That is consistent with typical color vision for this pair.' : score >= 2 ? 'Some steps were hard. That can happen on dim or night-mode screens, or with a mild color vision deficiency.' : 'This pair looked very similar to you. Take the <a href="/">full color blind test</a> to learn more.'} <button type="button" class="btn btn-outline" data-again>Try again</button>`;
      msg.querySelector('[data-again]').onclick = () => { round = 0; score = 0; deal(); };
      return;
    }
    odd = Math.floor(Math.random() * 9); const b = mix(steps[round]);
    prog.textContent = `Round ${round + 1} of ${steps.length}`;
    grid.innerHTML = Array.from({ length: 9 }, (_, i) => `<button type="button" class="ps-tile" style="background:${i === odd ? b : A}" data-i="${i}" aria-label="Tile ${i + 1}"></button>`).join('');
    grid.querySelectorAll('button').forEach((el) => (el.onclick = () => { if (+el.dataset.i === odd) score++; msg.textContent = +el.dataset.i === odd ? 'Correct.' : 'Not that one.'; round++; deal(); }));
  };
  deal();
  const sev = root.querySelector(`#${id}s`);
  const views = () => {
    const s = sev.value / 100; sev.nextElementSibling.textContent = sev.value + '%';
    root.querySelector('[data-views]').innerHTML = TYPES.map(([t, l]) => { const a = sim(A, t, s), b = sim(B, t, s); const d = de(a, b); return `<figure class="ps-pv"><div><span style="background:${a}"></span><span style="background:${b}"></span></div><figcaption>${l}<br>ΔE ${d} · ${d < 10 ? 'very similar' : d < 20 ? 'similar' : 'distinct'}</figcaption></figure>`; }).join('');
  };
  sev.oninput = views; views();
}

/** Palette preview (e.g., game team colors) switched between vision types. */
function gamesim(root) {
  const cols = root.dataset.cols.split(',').map((x) => x.split(':'));
  root.innerHTML = `<div class="ps-head"><strong>${esc(root.dataset.title || 'Palette preview')}</strong></div><div class="ps-tabs" role="tablist">${TYPES.map(([t, l], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-t="${t}">${l.split(' (')[0]}</button>`).join('')}</div><div class="ps-scene" data-scene></div><p class="small ps-foot">${esc(root.dataset.note || 'Illustrative colors, not taken from the game files.')}</p>`;
  const draw = (t) => {
    root.querySelector('[data-scene]').innerHTML = cols.map(([h, l]) => `<div class="ps-chip"><span style="background:${sim(h, t, 1)}"></span>${esc(l)}</div>`).join('');
    root.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-selected', b.dataset.t === t));
  };
  root.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => draw(b.dataset.t))); draw('normal');
}

/** Traffic signal lamps under each vision type (driving pages). */
function signals(root) {
  const L = [['#e8231c', 'Red'], ['#ffb000', 'Amber'], ['#00b26b', 'Green']], id = `ps${uid++}`;
  root.innerHTML = `<div class="ps-head"><strong>How traffic signals can look</strong>${sevCtl(id + 's')}</div><div class="ps-sig" data-sig></div><p class="small ps-foot">Illustrative LED signal colors simulated with the Machado et al. (2009) model. Real signals also differ in position (red on top or left), brightness and shape cues.</p>`;
  const sev = root.querySelector(`#${id}s`);
  const run = () => {
    const s = sev.value / 100; sev.nextElementSibling.textContent = sev.value + '%';
    root.querySelector('[data-sig]').innerHTML = TYPES.map(([t, l]) => `<figure class="ps-light"><div class="ps-housing">${L.map(([h, n]) => `<span title="${n}" style="background:${sim(h, t, s)}"></span>`).join('')}</div><figcaption>${l}</figcaption></figure>`).join('');
  };
  sev.oninput = run; run();
}

const W = { csim, pairtest, gamesim, signals };
document.querySelectorAll('[data-ps]').forEach((el) => W[el.dataset.ps]?.(el));
