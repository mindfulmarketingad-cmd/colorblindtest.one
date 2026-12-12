// Color tools: simulator, contrast checker, palette checker, color name finder, hex/RGB converter.
import { hexToRgb, rgbToHex, rgbToHsl, simulateRgb, simMatrix, toLin, toSrgb, contrastRatio, deltaE, MACHADO } from './cvd.mjs';
import { NAMES } from './colornames.mjs';

const TYPES = [['protan', 'Protanopia (red-blind)'], ['deutan', 'Deuteranopia (green-blind)'], ['tritan', 'Tritanopia (blue-blind)'], ['achroma', 'Achromatopsia (no color)']];
const $ = (root, s) => root.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const textOn = (rgb) => (contrastRatio(rgb, [0, 0, 0]) > contrastRatio(rgb, [255, 255, 255]) ? '#000' : '#fff');

// ---- Simulator --------------------------------------------------------------------------
function simulator(root) {
  root.innerHTML = `
    <div class="t-card">
      <div class="tool-row">
        <label class="btn btn-primary file-btn">Upload an image<input type="file" accept="image/*" hidden></label>
        <label>View as <select name="type">${TYPES.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></label>
        <label>Severity <input type="range" name="sev" min="0" max="100" value="100"> <output>100%</output></label>
      </div>
      <p class="muted small">Your image is processed in your browser and never uploaded to a server.</p>
      <div class="sim-grid"><figure><canvas class="sim-a"></canvas><figcaption>Original</figcaption></figure><figure><canvas class="sim-b"></canvas><figcaption class="sim-cap">Simulated</figcaption></figure></div>
    </div>`;
  const a = $(root, '.sim-a'), b = $(root, '.sim-b');
  const typeSel = $(root, 'select'), sev = $(root, 'input[type=range]'), out = $(root, 'output');
  function sample() {
    const w = 640, h = 400; a.width = w; a.height = h; const c = a.getContext('2d');
    const stripes = ['#d62728', '#ff7f0e', '#f2c80f', '#2ca02c', '#17becf', '#1f77b4', '#9467bd', '#e377c2', '#8c564b', '#7f7f7f'];
    stripes.forEach((s, i) => { c.fillStyle = s; c.fillRect(i * (w / 10), 0, w / 10 + 1, h * 0.55); });
    const g = c.createLinearGradient(0, 0, w, 0);
    for (let i = 0; i <= 12; i++) g.addColorStop(i / 12, `hsl(${i * 30},85%,50%)`);
    c.fillStyle = g; c.fillRect(0, h * 0.55, w, h * 0.25);
    c.fillStyle = '#4caf50'; c.fillRect(0, h * 0.8, w / 2, h * 0.2); c.fillStyle = '#e53935'; c.fillRect(w / 2, h * 0.8, w / 2, h * 0.2);
    c.fillStyle = '#fff'; c.font = '600 22px Arial'; c.fillText('Green', 20, h * 0.93); c.fillText('Red', w / 2 + 20, h * 0.93);
    run();
  }
  const lut = new Float32Array(256).map((_, i) => toLin(i / 255));
  function run() {
    const w = a.width, h = a.height; b.width = w; b.height = h;
    const src = a.getContext('2d').getImageData(0, 0, w, h); const d = src.data;
    const t = typeSel.value, s = sev.value / 100; out.textContent = sev.value + '%';
    const m = simMatrix(t, s);
    for (let i = 0; i < d.length; i += 4) {
      const r = lut[d[i]], g = lut[d[i + 1]], bl = lut[d[i + 2]];
      let o;
      if (!m) { const y = 0.2126 * r + 0.7152 * g + 0.0722 * bl; o = [r * (1 - s) + y * s, g * (1 - s) + y * s, bl * (1 - s) + y * s]; }
      else o = [m[0][0] * r + m[0][1] * g + m[0][2] * bl, m[1][0] * r + m[1][1] * g + m[1][2] * bl, m[2][0] * r + m[2][1] * g + m[2][2] * bl];
      d[i] = toSrgb(Math.min(1, Math.max(0, o[0]))) * 255; d[i + 1] = toSrgb(Math.min(1, Math.max(0, o[1]))) * 255; d[i + 2] = toSrgb(Math.min(1, Math.max(0, o[2]))) * 255;
    }
    b.getContext('2d').putImageData(src, 0, 0);
    $(root, '.sim-cap').textContent = TYPES.find((x) => x[0] === t)[1];
  }
  $(root, 'input[type=file]').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    const img = new Image(); img.onload = () => {
      const max = 1200, k = Math.min(1, max / Math.max(img.width, img.height));
      a.width = Math.round(img.width * k); a.height = Math.round(img.height * k);
      a.getContext('2d').drawImage(img, 0, 0, a.width, a.height); URL.revokeObjectURL(img.src); run();
    };
    img.src = URL.createObjectURL(f);
  });
  typeSel.addEventListener('change', run); sev.addEventListener('input', run);
  sample();
}

// ---- Contrast checker -----------------------------------------------------------------
function contrast(root) {
  root.innerHTML = `
    <div class="t-card">
      <div class="tool-row">
        <label>Text color <input type="color" name="fg" value="#000000"> <input class="hex" name="fgx" value="#000000" aria-label="Text color hex" size="8"></label>
        <label>Background <input type="color" name="bg" value="#ffffff"> <input class="hex" name="bgx" value="#ffffff" aria-label="Background hex" size="8"></label>
      </div>
      <div class="c-out" aria-live="polite"></div>
    </div>`;
  const get = (n) => $(root, `[name=${n}]`);
  function run() {
    const f = hexToRgb(get('fgx').value) || [0, 0, 0], b = hexToRgb(get('bgx').value) || [255, 255, 255];
    const cr = contrastRatio(f, b);
    const pass = (v) => (v ? '<span class="pass">Pass</span>' : '<span class="fail">Fail</span>');
    const sims = [['normal', 'Typical vision'], ...TYPES].map(([k, l]) => {
      const sf = k === 'normal' ? f : simulateRgb(f, k), sb = k === 'normal' ? b : simulateRgb(b, k);
      const de = deltaE(sf, sb);
      return `<div class="c-sim"><div class="c-sw" style="background:${rgbToHex(sb)};color:${rgbToHex(sf)}">Sample text Aa</div><div class="small">${l}<br>ΔE ${de.toFixed(1)} ${de < 11 ? '· <span class="fail">hard to tell apart</span>' : ''}</div></div>`;
    }).join('');
    $(root, '.c-out').innerHTML = `
      <p class="c-ratio"><strong>${cr.toFixed(2)}:1</strong> contrast ratio</p>
      <table class="tbl"><thead><tr><th>WCAG 2.2 check</th><th>Needs</th><th>Result</th></tr></thead><tbody>
      <tr><td>AA normal text</td><td>4.5:1</td><td>${pass(cr >= 4.5)}</td></tr>
      <tr><td>AA large text / UI components</td><td>3:1</td><td>${pass(cr >= 3)}</td></tr>
      <tr><td>AAA normal text</td><td>7:1</td><td>${pass(cr >= 7)}</td></tr>
      <tr><td>AAA large text</td><td>4.5:1</td><td>${pass(cr >= 4.5)}</td></tr></tbody></table>
      <h3>How the pair looks with color blindness</h3><div class="c-sims">${sims}</div>`;
  }
  const sync = (from, to) => { get(from).addEventListener('input', () => { const v = get(from).value; if (hexToRgb(v)) { get(to).value = rgbToHex(hexToRgb(v)); run(); } }); };
  sync('fg', 'fgx'); sync('fgx', 'fg'); sync('bg', 'bgx'); sync('bgx', 'bg');
  run();
}

// ---- Palette checker ------------------------------------------------------------------
function palette(root) {
  // A palette can be shared or linked as ?colors=E69F00,56B4E9,... (2-10 hex codes, # optional).
  const fromUrl = (new URLSearchParams(location.search).get('colors') || '').split(/[\s,;]+/).filter((h) => hexToRgb(h)).slice(0, 10);
  const start = fromUrl.length >= 2 ? fromUrl.map((h) => rgbToHex(hexToRgb(h))) : ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd', '#8c564b'];
  root.innerHTML = `
    <div class="t-card">
      <label for="pal-in">Enter 2–10 hex colors, separated by spaces or commas</label>
      <div class="tool-row"><input id="pal-in" class="wide" value="${start.join(', ')}"> <button class="btn btn-primary" type="button">Check palette</button> <button class="btn btn-outline p-share" type="button">Copy link to this palette</button></div>
      <p class="muted small p-msg" aria-live="polite"></p>
      <div class="p-out" aria-live="polite"></div>
    </div>`;
  let current = [], touched = fromUrl.length >= 2;
  function run(e) {
    if (e) touched = true;
    const cols = $(root, 'input').value.split(/[\s,;]+/).map(hexToRgb).filter(Boolean).slice(0, 10);
    current = cols;
    if (cols.length < 2) { $(root, '.p-out').innerHTML = '<p class="fail">Enter at least two valid hex colors, like #1f77b4.</p>'; return; }
    const q = cols.map((c) => rgbToHex(c).slice(1)).join(',');
    if (touched) history.replaceState(null, '', `${location.pathname}?colors=${q}${location.hash}`);
    const rows = [['normal', 'Typical vision'], ...TYPES].map(([k, l]) => {
      const s = cols.map((c) => (k === 'normal' ? c : simulateRgb(c, k)));
      const bad = [];
      for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) { const d = deltaE(s[i], s[j]); if (d < 11) bad.push(`${i + 1}&amp;${j + 1}`); }
      return `<tr><th scope="row">${l}</th><td><div class="swatches">${s.map((c, i) => `<span style="background:${rgbToHex(c)};color:${textOn(c)}">${i + 1}</span>`).join('')}</div></td><td>${bad.length ? `<span class="fail">Too similar: ${bad.join(', ')}</span>` : '<span class="pass">All distinct</span>'}</td></tr>`;
    }).join('');
    $(root, '.p-out').innerHTML = `<table class="tbl"><thead><tr><th>Vision</th><th>Palette</th><th>Check (ΔE &lt; 11)</th></tr></thead><tbody>${rows}</tbody></table>`;
  }
  $(root, 'button').addEventListener('click', run); $(root, 'input').addEventListener('change', run);
  $(root, '.p-share').addEventListener('click', async () => {
    run(true);
    const msg = $(root, '.p-msg');
    if (current.length < 2) return;
    try { await navigator.clipboard.writeText(location.href); msg.textContent = 'Link copied. Anyone who opens it sees this palette checked.'; }
    catch { msg.textContent = `Copy this link: ${location.href}`; }
  });
  run();
}

// ---- Copy buttons (palette reference pages) ---------------------------------------------
document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  const label = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
  catch { window.prompt('Copy these values:', b.dataset.copy); }
  setTimeout(() => { b.textContent = label; }, 1500);
}));

// ---- Color name finder ----------------------------------------------------------------
function namer(root) {
  root.innerHTML = `
    <div class="t-card">
      <div class="tool-row"><label>Pick a color <input type="color" value="#6b8e23"></label> <label>or type a hex <input class="hex" value="#6b8e23" size="8" aria-label="Hex color"></label>
      <label class="btn file-btn">Pick from an image<input type="file" accept="image/*" hidden></label></div>
      <canvas class="n-img" hidden></canvas>
      <div class="n-out" aria-live="polite"></div>
    </div>`;
  const pick = $(root, 'input[type=color]'), hex = $(root, 'input.hex'), cv = $(root, '.n-img');
  function run(rgb) {
    const ranked = NAMES.map(([n, h]) => [n, h, deltaE(rgb, hexToRgb(h))]).sort((x, y) => x[2] - y[2]);
    const [n, h, d] = ranked[0];
    const hx = rgbToHex(rgb); const [H, S, L] = rgbToHsl(rgb);
    $(root, '.n-out').innerHTML = `
      <div class="n-main"><span class="n-sw" style="background:${hx}"></span><div><p class="n-name">${esc(n)}</p><p class="small muted">Nearest named color ${d < 2 ? '(exact match)' : `(ΔE ${d.toFixed(1)})`} · ${hx} · rgb(${rgb.join(', ')}) · hsl(${H}, ${S}%, ${L}%)</p></div></div>
      <p class="small">Also close: ${ranked.slice(1, 4).map(([n2, h2]) => `<span class="n-chip"><span style="background:${h2}"></span>${esc(n2)}</span>`).join(' ')}</p>`;
  }
  pick.addEventListener('input', () => { hex.value = pick.value; run(hexToRgb(pick.value)); });
  hex.addEventListener('input', () => { const v = hexToRgb(hex.value); if (v) { pick.value = rgbToHex(v); run(v); } });
  $(root, 'input[type=file]').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    const img = new Image(); img.onload = () => {
      const k = Math.min(1, 800 / img.width); cv.width = img.width * k; cv.height = img.height * k;
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); cv.hidden = false;
    }; img.src = URL.createObjectURL(f);
  });
  cv.addEventListener('click', (e) => {
    const r = cv.getBoundingClientRect(); const x = ((e.clientX - r.left) / r.width) * cv.width, y = ((e.clientY - r.top) / r.height) * cv.height;
    const p = cv.getContext('2d').getImageData(x | 0, y | 0, 1, 1).data; const rgb = [p[0], p[1], p[2]];
    pick.value = rgbToHex(rgb); hex.value = rgbToHex(rgb); run(rgb);
  });
  run(hexToRgb(pick.value));
}

// ---- Hex / RGB converter --------------------------------------------------------------
function converter(root) {
  root.innerHTML = `
    <div class="t-card">
      <div class="conv">
        <label>HEX <input name="hex" value="#1f77b4"></label>
        <label>R <input name="r" type="number" min="0" max="255" value="31"></label>
        <label>G <input name="g" type="number" min="0" max="255" value="119"></label>
        <label>B <input name="b" type="number" min="0" max="255" value="180"></label>
        <label>Picker <input name="pick" type="color" value="#1f77b4"></label>
      </div>
      <div class="v-out" aria-live="polite"></div>
    </div>`;
  const g = (n) => $(root, `[name=${n}]`);
  function show(rgb, from) {
    const hx = rgbToHex(rgb); const [H, S, L] = rgbToHsl(rgb);
    if (from !== 'hex') g('hex').value = hx;
    if (from !== 'rgb') { g('r').value = rgb[0]; g('g').value = rgb[1]; g('b').value = rgb[2]; }
    if (from !== 'pick') g('pick').value = hx;
    $(root, '.v-out').innerHTML = `<div class="n-main"><span class="n-sw" style="background:${hx}"></span><div>
      <p><code>${hx}</code> · <code>rgb(${rgb.join(', ')})</code> · <code>hsl(${H}, ${S}%, ${L}%)</code></p>
      <p class="small muted">Contrast with white ${contrastRatio(rgb, [255, 255, 255]).toFixed(2)}:1 · with black ${contrastRatio(rgb, [0, 0, 0]).toFixed(2)}:1</p></div></div>`;
  }
  g('hex').addEventListener('input', () => { const v = hexToRgb(g('hex').value); if (v) show(v, 'hex'); });
  ['r', 'g', 'b'].forEach((n) => g(n).addEventListener('input', () => show(['r', 'g', 'b'].map((k) => Math.max(0, Math.min(255, +g(k).value || 0))), 'rgb')));
  g('pick').addEventListener('input', () => show(hexToRgb(g('pick').value), 'pick'));
  show([31, 119, 180]);
}


// ---- Color mixer ----------------------------------------------------------------------
function mixer(root) {
  root.innerHTML = `
    <div class="t-card">
      <fieldset class="tool-row"><legend>Mixing model</legend>
        <label><input type="radio" name="model" value="paint" checked> Paint (subtractive)</label>
        <label><input type="radio" name="model" value="light"> Light (additive)</label></fieldset>
      <div class="mix-list"></div>
      <div class="t-actions"><button class="btn" type="button" data-a="add">Add a color</button></div>
      <div class="mix-out" aria-live="polite"></div>
    </div>`;
  let cols = [['#1f5fbf', 50], ['#f2c40f', 50]];
  const list = $(root, '.mix-list');
  function draw() {
    list.innerHTML = cols.map(([h, w], i) => `<div class="mix-item"><input type="color" value="${h}" data-i="${i}" aria-label="Color ${i + 1}"><label>Parts <input type="range" min="0" max="100" value="${w}" data-w="${i}"> <output>${w}</output></label>${cols.length > 2 ? `<button class="btn btn-sm" type="button" data-x="${i}" aria-label="Remove color ${i + 1}">Remove</button>` : ''}</div>`).join('');
    list.querySelectorAll('[data-i]').forEach((el) => (el.oninput = () => { cols[+el.dataset.i][0] = el.value; run(); }));
    list.querySelectorAll('[data-w]').forEach((el) => (el.oninput = () => { cols[+el.dataset.w][1] = +el.value; el.nextElementSibling.textContent = el.value; run(); }));
    list.querySelectorAll('[data-x]').forEach((el) => (el.onclick = () => { cols.splice(+el.dataset.x, 1); draw(); }));
    run();
  }
  function run() {
    const model = root.querySelector('[name=model]:checked').value;
    const tot = cols.reduce((a, [, w]) => a + w, 0) || 1;
    let out;
    if (model === 'light') {
      // Additive: sum linear light, normalised so the brightest channel does not clip unnecessarily.
      const lin = [0, 0, 0];
      cols.forEach(([h, w]) => hexToRgb(h).forEach((c, k) => (lin[k] += toLin(c / 255) * (w / tot) * cols.length)));
      const m = Math.max(1, ...lin);
      out = lin.map((c) => Math.round(toSrgb(c / m) * 255));
    } else {
      // Subtractive approximation: weighted geometric mean of reflectance per channel.
      const lg = [0, 0, 0];
      cols.forEach(([h, w]) => hexToRgb(h).forEach((c, k) => (lg[k] += Math.log(Math.max(0.004, toLin(c / 255))) * (w / tot))));
      out = lg.map((v) => Math.round(toSrgb(Math.exp(v)) * 255));
    }
    const hx = rgbToHex(out);
    const near = NAMES.map(([n, h]) => [n, deltaE(out, hexToRgb(h))]).sort((a, b) => a[1] - b[1])[0][0];
    $(root, '.mix-out').innerHTML = `<div class="mix-res" style="background:${hx};color:${textOn(out)}"><strong>${hx}</strong><span>rgb(${out.join(', ')}) · close to ${esc(near)}</span></div>
      <p class="small muted">${model === 'paint' ? 'Paint mode approximates how pigments absorb light, so blue + yellow trends green. Real paints vary by pigment.' : 'Light mode adds colored light like a screen or stage lights, so red + green makes yellow.'}</p>`;
  }
  root.querySelectorAll('[name=model]').forEach((r) => (r.onchange = run));
  $(root, '[data-a=add]').onclick = () => { if (cols.length < 6) { cols.push(['#d62728', 30]); draw(); } };
  draw();
}

// ---- Color wheel ----------------------------------------------------------------------
function wheel(root) {
  root.innerHTML = `
    <div class="t-card">
      <div class="wheel-wrap"><canvas class="wheel" width="600" height="600" aria-label="Color wheel. Click or tap to choose a hue." role="img"></canvas>
      <div class="wheel-side">
        <label>Harmony <select name="h"><option value="comp">Complementary</option><option value="ana">Analogous</option><option value="tri">Triadic</option><option value="split">Split-complementary</option><option value="tet">Tetradic</option></select></label>
        <label>Lightness <input type="range" name="l" min="20" max="80" value="50"></label>
        <label>Hue <input type="range" name="hue" min="0" max="359" value="200"></label>
        <div class="wheel-out" aria-live="polite"></div>
      </div></div>
    </div>`;
  const cv = $(root, '.wheel'), ctx = cv.getContext('2d');
  const hsl = (h, s, l) => { s /= 100; l /= 100; const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l); const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)); return [f(0), f(8), f(4)].map((v) => Math.round(v * 255)); };
  let hue = 200;
  function drawWheel() {
    const L = +$(root, '[name=l]').value, img = ctx.createImageData(600, 600), d = img.data;
    for (let y = 0; y < 600; y++) for (let x = 0; x < 600; x++) {
      const dx = x - 300, dy = y - 300, r = Math.hypot(dx, dy);
      if (r > 296) continue;
      const h = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360; const c = hsl(h, (r / 296) * 100, L);
      const i = (y * 600 + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0); marks();
  }
  function marks() {
    const L = +$(root, '[name=l]').value, mode = $(root, '[name=h]').value;
    const offs = { comp: [0, 180], ana: [-30, 0, 30], tri: [0, 120, 240], split: [0, 150, 210], tet: [0, 90, 180, 270] }[mode];
    const hs = offs.map((o) => (hue + o + 360) % 360);
    hs.forEach((h, i) => { const a = (h * Math.PI) / 180; ctx.beginPath(); ctx.arc(300 + 240 * Math.cos(a), 300 + 240 * Math.sin(a), i ? 12 : 16, 0, Math.PI * 2); ctx.lineWidth = 4; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke(); });
    const colors = hs.map((h) => hsl(h, 80, L));
    const row = (label, list) => `<div class="w-row"><span class="small">${label}</span><div class="swatches">${list.map((c) => `<span style="background:${rgbToHex(c)};color:${textOn(c)}">${rgbToHex(c)}</span>`).join('')}</div></div>`;
    $(root, '.wheel-out').innerHTML = row('Your palette', colors) + TYPES.slice(0, 3).map(([k, l]) => row(l, colors.map((c) => simulateRgb(c, k)))).join('');
  }
  function pick(e) {
    const r = cv.getBoundingClientRect(); const x = ((e.clientX - r.left) / r.width) * 600 - 300, y = ((e.clientY - r.top) / r.height) * 600 - 300;
    hue = Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360); $(root, '[name=hue]').value = hue; drawWheel();
  }
  cv.addEventListener('pointerdown', pick);
  $(root, '[name=hue]').oninput = (e) => { hue = +e.target.value; drawWheel(); };
  $(root, '[name=h]').onchange = drawWheel; $(root, '[name=l]').oninput = drawWheel;
  drawWheel();
}

// ---- Colors screen (full-screen solid color) ------------------------------------------
function screen(root) {
  const presets = [['White', '#ffffff'], ['Black', '#000000'], ['Red', '#ff0000'], ['Green', '#00ff00'], ['Blue', '#0000ff'], ['Yellow', '#ffff00'], ['Cyan', '#00ffff'], ['Magenta', '#ff00ff'], ['Gray', '#808080'], ['Warm white', '#fff1d6']];
  root.innerHTML = `
    <div class="t-card">
      <div class="screen-preview" aria-live="polite"><span>#ffffff</span></div>
      <div class="screen-btns">${presets.map(([n, h]) => `<button type="button" class="btn screen-sw" data-h="${h}"><span style="background:${h}"></span>${n}</button>`).join('')}</div>
      <div class="tool-row"><label>Custom <input type="color" value="#ffffff"></label> <button class="btn btn-primary" type="button" data-a="fs">Go full screen</button> <label><input type="checkbox" name="cycle"> Cycle colors every 3 s</label></div>
      <p class="small muted">In full screen, tap or press the arrow keys to change color, and press Esc to exit. Useful for checking dead or stuck pixels, cleaning a screen, or using your display as a soft light.</p>
    </div>
    <div class="screen-full" hidden tabindex="0" aria-label="Full-screen color. Tap for next color, Escape to exit."></div>`;
  const pv = $(root, '.screen-preview'), full = $(root, '.screen-full'), pickEl = $(root, 'input[type=color]');
  let idx = 0, cur = '#ffffff', cyc = null;
  const set = (h) => { cur = h; pv.style.background = h; pv.querySelector('span').textContent = h; pv.querySelector('span').style.color = textOn(hexToRgb(h)); full.style.background = h; pickEl.value = h; };
  root.querySelectorAll('[data-h]').forEach((b, i) => (b.onclick = () => { idx = i; set(b.dataset.h); }));
  pickEl.oninput = () => set(pickEl.value);
  const step = (d) => { idx = (idx + d + presets.length) % presets.length; set(presets[idx][1]); };
  $(root, '[data-a=fs]').onclick = async () => {
    full.hidden = false; full.focus();
    try { await full.requestFullscreen?.(); } catch {}
    if ($(root, '[name=cycle]').checked) cyc = setInterval(() => step(1), 3000);
  };
  const exit = () => { full.hidden = true; clearInterval(cyc); if (document.fullscreenElement) document.exitFullscreen(); };
  full.addEventListener('click', () => step(1));
  full.addEventListener('keydown', (e) => { if (e.key === 'Escape') exit(); else if (e.key === 'ArrowRight' || e.key === ' ') step(1); else if (e.key === 'ArrowLeft') step(-1); });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) { full.hidden = true; clearInterval(cyc); } });
  set(cur);
}

const TOOLS = { simulator, contrast, palette, namer, converter, mixer, wheel, screen };
document.querySelectorAll('[data-tool]').forEach((el) => TOOLS[el.dataset.tool]?.(el));
