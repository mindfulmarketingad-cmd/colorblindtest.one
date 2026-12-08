// 100-hue style arrangement test (inspired by the Farnsworth-Munsell 100 Hue test; original simplified version
// with 48 on-screen caps in 4 rows). Mounts on [data-hue100].
import { hueRing, capErrors, ringConfusionProfile, correlation, rgbToHex, rng } from './cvd.mjs';

const N = 48, ROWS = 4, PER = N / ROWS;
function mount(root) {
  const caps = hueRing(N);
  let rowIdx = 0, rows = [], tray = [], placed = [];
  const rowCaps = (k) => Array.from({ length: PER + 1 }, (_, i) => (k * PER + i) % N);
  function intro() {
    root.innerHTML = `<div class="t-card"><h2 class="t-h">How it works</h2><ul class="t-list">
      <li>There are 4 rows. Each row has a fixed chip at each end and 11 loose chips.</li>
      <li>Starting from the fixed left chip, tap the loose chip closest in hue to the last one placed, until the row blends smoothly into the fixed right chip.</li>
      <li>Take your time: there is no time limit. Use full brightness and turn off blue-light filters.</li></ul>
      <button class="btn btn-primary" type="button">Start row 1</button><p class="t-note">Screening only, not a medical diagnosis.</p></div>`;
    root.querySelector('button').onclick = () => { rowIdx = 0; rows = []; startRow(); };
  }
  function startRow() {
    const r = rng((Date.now() * 31 + rowIdx) >>> 0);
    const rc = rowCaps(rowIdx); tray = rc.slice(1, -1);
    for (let i = tray.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [tray[i], tray[j]] = [tray[j], tray[i]]; }
    placed = []; render();
  }
  const chip = (i, w, n) => `<button type="button" class="chip" style="background:${rgbToHex(caps[i])}" data-i="${i}" data-w="${w}" aria-label="${w === 'tray' ? 'Loose chip ' + n : 'Placed chip ' + n + ', tap to remove'}"></button>`;
  function render() {
    const rc = rowCaps(rowIdx);
    root.innerHTML = `<div class="t-card"><div class="t-top"><span>Row ${rowIdx + 1} of ${ROWS}</span></div><div class="t-bar"><span style="width:${(rowIdx / ROWS) * 100}%"></span></div>
      <div class="hue-row"><span class="chip chip-ref" style="background:${rgbToHex(caps[rc[0]])}" role="img" aria-label="Fixed left chip"></span>${placed.map((i, n) => chip(i, 'row', n + 1)).join('')}${'<span class="chip chip-empty" aria-hidden="true"></span>'.repeat(tray.length)}<span class="chip chip-ref" style="background:${rgbToHex(caps[rc[rc.length - 1]])}" role="img" aria-label="Fixed right chip"></span></div>
      <div class="hue-tray">${tray.map((i, n) => chip(i, 'tray', n + 1)).join('')}</div>
      <div class="t-actions"><button class="btn" type="button" data-a="clear">Clear row</button> <button class="btn btn-primary" type="button" data-a="next" ${tray.length ? 'disabled' : ''}>${rowIdx < ROWS - 1 ? 'Next row' : 'See my result'}</button></div></div>`;
    root.querySelectorAll('.chip[data-i]').forEach((b) => (b.onclick = () => {
      const i = +b.dataset.i;
      if (b.dataset.w === 'tray') { tray = tray.filter((x) => x !== i); placed.push(i); } else { placed = placed.filter((x) => x !== i); tray.push(i); }
      render(); (root.querySelector('.hue-tray .chip') || root.querySelector('[data-a=next]'))?.focus({ preventScroll: true });
    }));
    root.querySelector('[data-a=clear]').onclick = startRow;
    root.querySelector('[data-a=next]').onclick = () => {
      const rc2 = rowCaps(rowIdx);
      // Use unwrapped numbers so the last row (which wraps to cap 0) scores correctly.
      const unwrap = (i) => (rowIdx === ROWS - 1 && i < PER ? i + N : i);
      rows.push([rc2[0], ...placed, rc2[rc2.length - 1]].map(unwrap));
      rowIdx++; rowIdx < ROWS ? startRow() : finish();
    };
  }
  function finish() {
    const err = new Array(N).fill(0);
    rows.forEach((row) => { for (const [k, v] of Object.entries(capErrors(row))) err[k % N] = v; });
    const tes = err.reduce((a, b) => a + b, 0);
    const prof = Object.fromEntries(['protan', 'deutan', 'tritan'].map((t) => [t, correlation(err, ringConfusionProfile(caps, t))]));
    const best = Object.entries(prof).sort((a, b) => b[1] - a[1])[0];
    let type = 'normal';
    if (tes > 24 && best[1] > 0.2) type = best[0];
    const T = { normal: 'Low error score: typical hue discrimination', protan: 'Error pattern resembling protan (red-weak) vision', deutan: 'Error pattern resembling deutan (green-weak) vision', tritan: 'Error pattern resembling tritan (blue-weak) vision' };
    const maxE = Math.max(4, ...err);
    root.innerHTML = `<div class="t-card t-result" tabindex="-1"><p class="eyebrow">Your result</p><h2 class="t-h">${T[type]}</h2>
      <p>Total error score: <strong>${tes}</strong> (0 is a perfect arrangement). ${tes <= 24 ? 'Small slips are normal, especially on a phone screen.' : 'Higher scores mean more caps were out of order.'}</p>
      <div class="hue-errors" aria-label="Error by cap">${err.map((e, i) => `<span title="Cap ${i + 1}: ${e}" style="--h:${(e / maxE) * 100}%;--c:${rgbToHex(caps[i])}"></span>`).join('')}</div>
      <p class="small muted">Each bar is one cap, colored as shown. Taller bars mark caps you placed out of order. Clusters on opposite sides of the hue circle are what clinicians look for.</p>
      <div class="t-disclaimer"><strong>Screening only, not a medical diagnosis.</strong> The clinical Farnsworth-Munsell 100 Hue test uses 85 physical caps under standardized daylight lighting.</div>
      <ul class="t-links"><li><a href="/">Take the full color blind test</a></li><li><a href="/color-tests/cambridge-color-test">Cambridge-style color test</a></li><li><a href="/blog/types-of-color-blindness">Types of color blindness</a></li></ul>
      <button class="btn btn-primary" type="button">Start over</button></div>`;
    root.querySelector('button').onclick = intro; root.querySelector('.t-result').focus();
  }
  intro();
}
document.querySelectorAll('[data-hue100]').forEach(mount);
