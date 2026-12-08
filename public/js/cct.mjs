// Cambridge-style colour discrimination test: find the gap in a dotted "C" whose colour differs from the
// background only along one cone axis. An adaptive staircase per axis estimates the smallest visible difference.
import { rng } from './cvd.mjs';
import { drawPlate } from './plate.mjs';

const DIRS = ['up', 'right', 'down', 'left'];
const ARROW = { up: '↑', right: '→', down: '↓', left: '←' };
const AX = { L: 'Protan (red) axis', M: 'Deutan (green) axis', S: 'Tritan (blue) axis' };

function mount(root) {
  let st, r, cur, timer;
  function intro() {
    root.innerHTML = `<div class="t-card"><h2 class="t-h">How it works</h2>
      <ul class="t-list"><li>Each screen shows a ring of dots with a gap, like the letter C. Tap the arrow that points to the gap.</li>
      <li>The ring gets harder to see as you get answers right, and easier when you miss. If you cannot tell, guess: a guess is part of the method.</li>
      <li>Use full brightness, turn off night mode and blue-light filters, and sit about an arm's length away.</li></ul>
      <button class="btn btn-primary" type="button">Start (about 3 minutes)</button>
      <p class="t-note">Screening only, not a medical diagnosis.</p></div>`;
    root.querySelector('button').onclick = start;
  }
  function start() {
    r = rng((Date.now() * 13) >>> 0);
    st = Object.fromEntries(['L', 'M', 'S'].map((a) => [a, { d: 0.2, trials: 0, rev: [], last: null, streak: 0 }]));
    next();
  }
  function next() {
    const open = Object.entries(st).filter(([, s]) => s.trials < 12 && s.rev.length < 6);
    if (!open.length) return finish();
    const [axis, s] = open[Math.floor(r() * open.length)];
    cur = { axis, mode: 'landolt', answer: DIRS[Math.floor(r() * 4)], d: s.d, level: 1, seed: Math.floor(r() * 1e9) };
    const done = Object.values(st).reduce((n, s2) => n + Math.min(12, s2.trials), 0);
    root.innerHTML = `<div class="t-card t-run"><div class="t-top"><span>Trial ${done + 1}</span></div><div class="t-bar"><span style="width:${(done / 36) * 100}%"></span></div>
      <canvas class="t-plate" role="img" aria-label="Ring of dots with a gap. Where is the gap?"></canvas><p class="t-q">Where is the gap?</p>
      <div class="t-pad t-arrows">${DIRS.map((d) => `<button class="btn t-key" type="button" data-d="${d}" aria-label="Gap ${d}">${ARROW[d]}</button>`).join('')}</div></div>`;
    drawPlate(root.querySelector('canvas'), cur);
    root.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => answer(b.dataset.d)));
  }
  function answer(d) {
    const s = st[cur.axis]; s.trials++;
    const ok = d === cur.answer;
    let dir = null;
    if (ok) { s.streak++; if (s.streak >= 2) { s.d = Math.max(0.01, s.d * 0.7); s.streak = 0; dir = 'down'; } }
    else { s.streak = 0; s.d = Math.min(0.3, s.d * 1.45); dir = 'up'; }
    if (dir && s.last && dir !== s.last) s.rev.push(s.d);
    if (dir) s.last = dir;
    next();
  }
  function finish() {
    const th = Object.fromEntries(Object.entries(st).map(([a, s]) => [a, (s.rev.length ? s.rev.slice(-4) : [s.d]).reduce((x, y) => x + y, 0) / Math.max(1, Math.min(4, s.rev.length || 1))]));
    const norm = { L: 0.06, M: 0.06, S: 0.08 };
    const ratio = Object.fromEntries(Object.entries(th).map(([a, v]) => [a, v / norm[a]]));
    const worst = Object.entries(ratio).sort((a, b) => b[1] - a[1])[0];
    let title = 'Thresholds in the typical range', type = 'normal';
    if (worst[1] > 2) { type = worst[0]; title = { L: 'Raised threshold on the protan (red) axis', M: 'Raised threshold on the deutan (green) axis', S: 'Raised threshold on the tritan (blue) axis' }[worst[0]]; }
    const links = type === 'S' ? [['/blog/tritanopia-blue-yellow-color-blindness', 'Blue-yellow color blindness explained'], ['/color-tests/blue-yellow-test', 'Blue-yellow test']] : type === 'normal' ? [['/', 'Take the full color blind test'], ['/color-tests/farnsworth-d100-hue-test', 'Farnsworth D-100 hue test']] : [['/blog/protanopia-vs-deuteranopia', 'Protanopia vs deuteranopia'], ['/color-blind-glasses/best-glasses-for-red-green-color-blindness', 'Glasses for red-green color blindness']];
    root.innerHTML = `<div class="t-card t-result" tabindex="-1"><p class="eyebrow">Your result</p><h2 class="t-h">${title}</h2>
      <table class="tbl"><thead><tr><th>Axis</th><th>Your threshold</th><th>vs. typical</th></tr></thead><tbody>
      ${Object.entries(th).map(([a, v]) => `<tr><td>${AX[a]}</td><td>${(v * 100).toFixed(1)}% cone contrast</td><td>${ratio[a] <= 2 ? '<span class="pass">Typical</span>' : `<span class="fail">${ratio[a].toFixed(1)}× higher</span>`}</td></tr>`).join('')}</tbody></table>
      <p class="small muted">Lower numbers mean you can see smaller color differences. "Typical" cut-offs are this site's estimates for an uncalibrated screen, not clinical norms.</p>
      <div class="t-disclaimer"><strong>Screening only, not a medical diagnosis.</strong> The clinical Cambridge Colour Test runs on a calibrated display in a dark room. See an eye care professional for a proper exam.</div>
      <ul class="t-links">${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
      <button class="btn btn-primary" type="button">Retake</button></div>`;
    root.querySelector('button').onclick = intro; root.querySelector('.t-result').focus();
  }
  intro();
}
document.querySelectorAll('[data-cct]').forEach(mount);
