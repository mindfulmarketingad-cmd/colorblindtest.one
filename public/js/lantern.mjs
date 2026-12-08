// Lantern-style signal light test (inspired by the Farnsworth Lantern / FALANT procedure, not a replica).
// Two small lights appear one above the other for a short time; name the colour of each.
import { rng } from './cvd.mjs';

const COLORS = { red: '#ff2a12', green: '#2cff9a', white: '#fff4d6' };
const LABEL = { red: 'Red', green: 'Green', white: 'White' };

function mount(root) {
  let pairs = [], i = 0, errors = 0, ans = [], log = [];
  function intro() {
    root.innerHTML = `<div class="t-card"><h2 class="t-h">How it works</h2>
      <ul class="t-list"><li>Dim the room if you can. Two small lights flash one above the other for about 2 seconds.</li>
      <li>After they disappear, choose the color of the top light, then the bottom light: red, green or white.</li>
      <li>There are 9 pairs. Real lantern tests are given at a set distance in a dark room, so treat this as practice and screening.</li></ul>
      <button class="btn btn-primary" type="button">Start</button><p class="t-note">Screening only, not a medical diagnosis.</p></div>`;
    root.querySelector('button').onclick = start;
  }
  function start() {
    const r = rng((Date.now() * 3) >>> 0), keys = Object.keys(COLORS);
    pairs = Array.from({ length: 9 }, () => [keys[Math.floor(r() * 3)], keys[Math.floor(r() * 3)]]);
    i = 0; errors = 0; log = []; show();
  }
  function show() {
    ans = [];
    const [a, b] = pairs[i];
    root.innerHTML = `<div class="t-card t-run"><div class="t-top"><span>Pair ${i + 1} of 9</span></div><div class="t-bar"><span style="width:${(i / 9) * 100}%"></span></div>
      <div class="lantern" role="img" aria-label="Two signal lights"><span style="background:${COLORS[a]}"></span><span style="background:${COLORS[b]}"></span></div>
      <p class="t-q">Watch the lights…</p><div class="t-pad t-pad-sym"></div></div>`;
    setTimeout(() => {
      const box = root.querySelector('.lantern'); if (!box) return;
      box.classList.add('off');
      ask();
    }, 2000);
  }
  function ask() {
    const q = root.querySelector('.t-q'); q.textContent = ans.length ? 'Bottom light was…' : 'Top light was…';
    const pad = root.querySelector('.t-pad');
    pad.innerHTML = Object.keys(COLORS).map((k) => `<button class="btn t-key" type="button" data-c="${k}">${LABEL[k]}</button>`).join('');
    pad.querySelectorAll('[data-c]').forEach((btn) => (btn.onclick = () => {
      ans.push(btn.dataset.c);
      if (ans.length < 2) return ask();
      const [a, b] = pairs[i]; const wrong = (ans[0] !== a) + (ans[1] !== b);
      if (wrong) errors++;
      log.push([a, b, ans[0], ans[1]]);
      i++; i < 9 ? show() : finish();
    }));
    pad.querySelector('button').focus();
  }
  function finish() {
    const pass = errors === 0;
    root.innerHTML = `<div class="t-card t-result" tabindex="-1"><p class="eyebrow">Your result</p>
      <h2 class="t-h">${pass ? 'All 9 pairs named correctly' : `${errors} of 9 pairs had an error`}</h2>
      <p>${pass ? 'You named every signal light correctly on this screen.' : 'Mistakes between red, green and white signal lights are typical of red-green color vision deficiency, but they can also come from screen settings, glare or simply rushing.'}</p>
      <details class="t-review"><summary>Review pairs</summary><ol>${log.map(([a, b, x, y]) => `<li>${a === x && b === y ? '✓' : '✗'} Shown ${LABEL[a]} / ${LABEL[b]} · You said ${LABEL[x]} / ${LABEL[y]}</li>`).join('')}</ol></details>
      <div class="t-disclaimer"><strong>Screening only, not a medical diagnosis.</strong> Occupational lantern tests (for example for aviation or maritime work) must be given by an authorized examiner with approved equipment.</div>
      <ul class="t-links"><li><a href="/color-tests/color-vision-test-for-jobs">Color vision standards for jobs and driving</a></li><li><a href="/blog/color-blindness-and-driving">Color blindness and driving</a></li><li><a href="/">Take the full color blind test</a></li></ul>
      <button class="btn btn-primary" type="button">Retake</button></div>`;
    root.querySelector('button').onclick = intro; root.querySelector('.t-result').focus();
  }
  intro();
}
document.querySelectorAll('[data-lantern]').forEach(mount);
