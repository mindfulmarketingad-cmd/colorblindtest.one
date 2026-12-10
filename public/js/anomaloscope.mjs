// Practice Rayleigh match. This copies the task of a Nagel anomaloscope (mix red and green
// to match a yellow, then see how wide a range you still accept). It does not copy the
// instrument: a screen's red, green and blue are broad lights, not narrow-band lamps.
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const rgb = (t) => {
  const g = [16, 150, 48], r = [196, 32, 28];
  return `rgb(${g.map((c, i) => Math.round(c * (1 - t) + r[i] * t)).join(',')})`;
};
const yellow = (b) => `rgb(${[232, 196, 36].map((c) => Math.round(c * b)).join(',')})`;

function mount(root) {
  let ratio = 0.5, bright = 0.78, step = 0, accepted = 0, log = [];
  const offsets = [-0.3, -0.15, 0, 0.15, 0.3];

  function field(t, b, label) {
    return `<div class="anom-field" role="img" aria-label="${label}"><span style="background:${rgb(t)}"></span><span style="background:${yellow(b)}"></span></div>`;
  }

  function intro() {
    root.innerHTML = `<div class="t-card"><h2 class="t-h">Practice the Rayleigh match</h2>
      <ul class="t-list"><li>The left half is a mix of red and green. The right half is yellow.</li>
      <li>Move both sliders until the two halves look like the same color, then tap “These match”.</li>
      <li>Next you will see five other mixes at the yellow brightness you chose, and say whether each one still matches.</li>
      <li>A phone or laptop cannot reproduce a clinical anomaloscope. Treat this as practice, not a diagnosis.</li></ul>
      <button class="btn btn-primary" type="button">Start</button>
      <p class="t-note">Screening practice only. Turn off night mode and color filters, and use your usual clear glasses.</p></div>`;
    root.querySelector('button').onclick = match;
  }

  function match() {
    ratio = 0.5; bright = 0.78;
    root.innerHTML = `<div class="t-card t-run"><div class="t-top"><span>Find one match</span></div>
      ${field(ratio, bright, 'Split field: red-green mixture on the left, yellow on the right')}
      <div class="anom-sliders">
        <label>Red–green mixture <input type="range" min="0" max="100" value="50" data-mix aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></label>
        <label>Yellow brightness <input type="range" min="40" max="100" value="78" data-br aria-valuemin="40" aria-valuemax="100" aria-valuenow="78"></label>
      </div>
      <div class="t-actions"><button class="btn btn-primary" type="button" data-ok>These match</button>
      <button class="btn btn-outline" type="button" data-no>I can’t make them match</button></div></div>`;
    const img = root.querySelector('.anom-field');
    const mix = root.querySelector('[data-mix]'), br = root.querySelector('[data-br]');
    const paint = () => {
      ratio = mix.valueAsNumber / 100;
      bright = br.valueAsNumber / 100;
      img.querySelector('span').style.background = rgb(ratio);
      img.querySelectorAll('span')[1].style.background = yellow(bright);
      mix.setAttribute('aria-valuenow', mix.value);
      br.setAttribute('aria-valuenow', br.value);
      img.setAttribute('aria-label', `Split field. Mixture ${mix.value} percent toward red. Yellow brightness ${br.value} percent.`);
    };
    mix.addEventListener('input', paint);
    br.addEventListener('input', paint);
    root.querySelector('[data-ok]').onclick = () => { step = 0; accepted = 0; log = []; ask(); };
    root.querySelector('[data-no]').onclick = () => finish({ unmatched: true });
  }

  function ask() {
    const t = clamp(ratio + offsets[step], 0.02, 0.98);
    root.innerHTML = `<div class="t-card t-run"><div class="t-top"><span>Check ${step + 1} of ${offsets.length}</span></div>
      <div class="t-bar"><span style="width:${(step / offsets.length) * 100}%"></span></div>
      ${field(t, bright, 'Split field at a new red-green mixture. Decide if it still matches the yellow.')}
      <p class="t-q">Does this mixture still match the yellow?</p>
      <div class="t-actions"><button class="btn btn-primary" type="button" data-yes>Still a match</button>
      <button class="btn btn-outline" type="button" data-no>Not a match</button></div></div>`;
    const yes = root.querySelector('[data-yes]');
    yes.focus();
    root.querySelector('[data-yes]').onclick = () => note(true, t);
    root.querySelector('[data-no]').onclick = () => note(false, t);
  }

  function note(ok, t) {
    if (ok) accepted++;
    log.push([offsets[step], t, ok]);
    step++;
    if (step < offsets.length) ask();
    else finish({ unmatched: false });
  }

  function finish({ unmatched }) {
    const far = log.filter(([off, , ok]) => ok && Math.abs(off) >= 0.3).length;
    let headline, copy;
    if (unmatched) {
      headline = 'No match on this screen';
      copy = 'Not lining the two halves up can just mean this display’s red, green and yellow never met. It can also mean the colors keep looking different to you. A clinic sets the lights precisely; this page cannot.';
    } else if (far === 0 && accepted <= 3) {
      headline = `You accepted ${accepted} of ${offsets.length} mixtures`;
      copy = 'You kept the match to mixtures near the one you set. On a clinical Nagel anomaloscope, a narrow matching range is what typical red-green vision produces. A screen uses broad red and green, not the instrument’s narrow-band lamps, so this pattern is only a demonstration.';
    } else {
      headline = `You accepted ${accepted} of ${offsets.length} mixtures`;
      copy = 'You still called some distant mixtures a match. On a clinical anomaloscope, accepting almost every red–green mixture is what red-green dichromacy looks like. On a phone or laptop the same wide range is also common for people with typical color vision, because the primaries are not spectral. Do not read it as a type.';
    }
    root.innerHTML = `<div class="t-card t-result" tabindex="-1"><p class="eyebrow">What you did</p>
      <h2 class="t-h">${headline}</h2><p>${copy}</p>
      ${log.length ? `<details class="t-review"><summary>Your five checks</summary><ol>${log.map(([off, , ok], i) => `<li>${ok ? 'Match' : 'Not a match'} · check ${i + 1}${off === 0 ? ' (your mixture)' : ''}</li>`).join('')}</ol></details>` : ''}
      <div class="t-disclaimer"><strong>Not a diagnosis and not a Nagel anomaloscope.</strong> Occupational and clinical results have to come from an eye care professional using approved equipment. If color has changed, or the two eyes differ, book an exam.</div>
      <ul class="t-links"><li><a href="/color-tests/ishihara-test">Ishihara-style plate test</a></li><li><a href="/blog/color-vision-tests-at-the-eye-doctor">What happens at the eye doctor</a></li><li><a href="/blog/red-green-color-blindness">Red-green color blindness explained</a></li></ul>
      <button class="btn btn-primary" type="button">Try again</button></div>`;
    root.querySelector('button').onclick = intro;
    root.querySelector('.t-result').focus();
  }

  intro();
}

document.querySelectorAll('[data-anomaloscope]').forEach(mount);
