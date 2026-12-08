// Hue arrangement test (D-15 / FM-100 style ordering). Mounts on [data-huetest].
import { hueCaps, classifyArrangement, rgbToHex, rng } from './cvd.mjs';

const RESULT = {
  normal: ['Arrangement consistent with typical color vision', 'Your order follows the hue circle closely.'],
  protan: ['Arrangement pattern similar to protan (red-weak) vision', 'Your crossings resemble the order a person with protan color blindness tends to produce.'],
  deutan: ['Arrangement pattern similar to deutan (green-weak) vision', 'Your crossings resemble the order a person with deutan color blindness tends to produce.'],
  tritan: ['Arrangement pattern similar to tritan (blue-weak) vision', 'Your crossings resemble the order a person with tritan color blindness tends to produce.'],
};

function mount(root) {
  const caps = hueCaps(16);
  let tray = [], row = [];
  function reset() {
    const r = rng((Date.now() * 7) >>> 0);
    tray = caps.map((_, i) => i).slice(1);
    for (let i = tray.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [tray[i], tray[j]] = [tray[j], tray[i]]; }
    row = []; render();
  }
  const chip = (i, where, n) => `<button type="button" class="chip" style="background:${rgbToHex(caps[i])}" data-i="${i}" data-w="${where}" aria-label="${where === 'tray' ? 'Unplaced color chip ' + n + '. Place next' : 'Placed chip in position ' + n + '. Move back to tray'}"></button>`;
  function render() {
    root.innerHTML = `
      <div class="t-card">
        <p class="t-q">Start from the fixed chip on the left and tap the chip that looks <strong>closest in color</strong> to the last one placed. Keep going until every chip is in the row.</p>
        <div class="hue-row" aria-label="Your arrangement"><span class="chip chip-ref" style="background:${rgbToHex(caps[0])}" role="img" aria-label="Fixed starting chip"></span>${row.map((i, n) => chip(i, 'row', n + 1)).join('')}${'<span class="chip chip-empty" aria-hidden="true"></span>'.repeat(tray.length)}</div>
        <p class="muted small">Tap a placed chip to send it back.</p>
        <div class="hue-tray" aria-label="Chips to place">${tray.map((i, n) => chip(i, 'tray', n + 1)).join('')}</div>
        <div class="t-actions"><button class="btn" type="button" data-act="reset">Shuffle and restart</button> <button class="btn btn-primary" type="button" data-act="done" ${tray.length ? 'disabled' : ''}>See my result</button></div>
      </div>`;
    root.querySelectorAll('.chip[data-i]').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.i;
      if (b.dataset.w === 'tray') { tray = tray.filter((x) => x !== i); row.push(i); } else { row = row.filter((x) => x !== i); tray.push(i); }
      render();
      (root.querySelector('.hue-tray .chip') || root.querySelector('[data-act=done]'))?.focus({ preventScroll: true });
    }));
    root.querySelector('[data-act=reset]').addEventListener('click', reset);
    root.querySelector('[data-act=done]').addEventListener('click', done);
  }
  function done() {
    const res = classifyArrangement(caps, row);
    const [t, d] = RESULT[res.type];
    const ideal = caps.map((_, i) => i).slice(1);
    root.innerHTML = `
      <div class="t-card t-result" tabindex="-1">
        <p class="eyebrow">Your result</p>
        <h2 class="t-h">${t}</h2>
        <p>${d} Error index: <strong>${res.ratio.toFixed(2)}</strong> (1.00 is a perfect order; most people with typical color vision score close to 1).</p>
        <p class="small muted">Your order</p><div class="hue-row">${[0, ...row].map((i) => `<span class="chip" style="background:${rgbToHex(caps[i])}"></span>`).join('')}</div>
        <p class="small muted">Reference order</p><div class="hue-row">${[0, ...ideal].map((i) => `<span class="chip" style="background:${rgbToHex(caps[i])}"></span>`).join('')}</div>
        <div class="t-disclaimer"><strong>Screening only, not a medical diagnosis.</strong> Clinical hue tests use physical caps under standard daylight lighting. See an eye care professional for a proper exam.</div>
        <ul class="t-links"><li><a href="/">Take the full color blind test</a></li><li><a href="/blog/types-of-color-blindness">Types of color blindness</a></li><li><a href="/color-blind-glasses">Color blind glasses guides</a></li></ul>
        <button class="btn btn-primary" type="button" data-act="reset">Try again</button>
      </div>`;
    root.querySelector('[data-act=reset]').addEventListener('click', reset);
    root.querySelector('.t-result').focus();
  }
  reset();
}
document.querySelectorAll('[data-huetest]').forEach(mount);
