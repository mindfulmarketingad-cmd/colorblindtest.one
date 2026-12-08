// Visual reaction time test: wait for the panel to change color, then tap as fast as you can.
function mount(root) {
  let times = [], state = 'idle', t0 = 0, to = null;
  const ROUNDS = 5;
  root.innerHTML = `<div class="t-card"><button class="react idle" type="button" aria-live="assertive"><span class="react-big">Tap to start</span><span class="react-small">Wait for the panel to turn green, then tap as fast as you can. ${ROUNDS} rounds.</span></button><div class="react-out" aria-live="polite"></div></div>`;
  const pad = root.querySelector('.react'), out = root.querySelector('.react-out');
  const set = (cls, big, small) => { pad.className = 'react ' + cls; pad.innerHTML = `<span class="react-big">${big}</span><span class="react-small">${small}</span>`; };
  function arm() {
    state = 'wait'; set('wait', 'Wait for green…', 'Do not tap yet');
    to = setTimeout(() => { state = 'go'; t0 = performance.now(); set('go', 'TAP!', ''); }, 1200 + Math.random() * 2800);
  }
  function summary() {
    const avg = times.reduce((a, b) => a + b, 0) / times.length, best = Math.min(...times);
    out.innerHTML = `<table class="tbl"><thead><tr><th>Round</th><th>Time</th></tr></thead><tbody>${times.map((t, i) => `<tr><td>${i + 1}</td><td>${Math.round(t)} ms</td></tr>`).join('')}</tbody></table>
      <p class="c-ratio"><strong>${Math.round(avg)} ms</strong> average · best ${Math.round(best)} ms</p>
      <p class="small muted">Your score includes your device's screen and touch or mouse delay, which can add tens of milliseconds. Compare your own scores on the same device rather than with other people's.</p>
      <ul class="t-links"><li><a href="/color-tests/ishihara-test">Next: Ishihara color test</a></li><li><a href="/color-tests/farnsworth-lantern-test">Signal light (lantern) test</a></li></ul>`;
  }
  pad.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (state === 'idle' || state === 'done') { times = []; out.innerHTML = ''; arm(); }
    else if (state === 'wait') { clearTimeout(to); state = 'early'; set('early', 'Too soon!', 'Tap to try this round again'); }
    else if (state === 'early') arm();
    else if (state === 'go') {
      times.push(performance.now() - t0);
      if (times.length >= ROUNDS) { state = 'done'; set('idle', `${Math.round(times[times.length - 1])} ms`, 'Done! Tap to play again'); summary(); }
      else { state = 'between'; set('idle', `${Math.round(times[times.length - 1])} ms`, `Round ${times.length} of ${ROUNDS}. Tap for the next round`); }
    } else if (state === 'between') arm();
  });
  pad.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); pad.dispatchEvent(new PointerEvent('pointerdown')); } });
}
document.querySelectorAll('[data-reaction]').forEach(mount);
