// Color math shared by the tests and tools. Pure functions, no DOM.
// sRGB <-> linear, linear RGB <-> LMS (Vienot, Brettel & Mollon 1999 / classic "daltonize" matrices),
// dichromacy simulation (Machado, Oliveira & Fernandes 2009, severity 1.0), CIELAB, WCAG contrast.

export const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const toLin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
export const toSrgb = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);

export function hexToRgb(hex) {
  let h = String(hex).trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(h)) h = h.split('').map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export const rgbToHex = (rgb) => '#' + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');

export function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

const mul = (m, v) => [m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2], m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2], m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2]];

export const RGB2LMS = [[17.8824, 43.5161, 4.11935], [3.45565, 27.1554, 3.86714], [0.0299566, 0.184309, 1.46709]];
export const LMS2RGB = [[0.0809444479, -0.130504409, 0.116721066], [-0.0102485335, 0.0540193266, -0.113614708], [-0.000365296938, -0.00412161469, 0.693511405]];
export const linToLms = (lin) => mul(RGB2LMS, lin);
export const lmsToLin = (lms) => mul(LMS2RGB, lms);

// Machado et al. (2009) simulation matrices for full dichromacy, applied to linear RGB.
export const MACHADO = {
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

/** Simulation matrix for a type at severity 0..1 (linear blend with identity). */
export function simMatrix(type, severity = 1) {
  if (type === 'achroma') return null;
  const m = MACHADO[type];
  if (!m) return ID;
  return m.map((row, i) => row.map((v, j) => ID[i][j] * (1 - severity) + v * severity));
}

/** Simulate an sRGB 0-255 triple. type: protan | deutan | tritan | achroma | normal. */
export function simulateRgb(rgb, type, severity = 1) {
  const lin = rgb.map((c) => toLin(c / 255));
  let out;
  if (type === 'achroma') {
    const y = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
    out = lin.map((c) => c * (1 - severity) + y * severity);
  } else out = mul(simMatrix(type, severity), lin);
  return out.map((c) => Math.round(toSrgb(clamp01(c)) * 255));
}

export function relLum(rgb) {
  const [r, g, b] = rgb.map((c) => toLin(c / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrastRatio(a, b) {
  const la = relLum(a), lb = relLum(b);
  const hi = Math.max(la, lb), lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

export function rgbToLab(rgb) {
  const [r, g, b] = rgb.map((c) => toLin(c / 255));
  const x = (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047;
  const y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
  const z = (0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const fx = f(x), fy = f(y), fz = f(z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
export function labToRgb([L, a, b]) {
  const fy = (L + 16) / 116, fx = fy + a / 500, fz = fy - b / 200;
  const fi = (t) => (t ** 3 > 0.008856 ? t ** 3 : (t - 16 / 116) / 7.787);
  const x = fi(fx) * 0.95047, y = fi(fy), z = fi(fz) * 1.08883;
  const lin = [3.2404542 * x - 1.5371385 * y - 0.4985314 * z, -0.969266 * x + 1.8760108 * y + 0.041556 * z, 0.0556434 * x - 0.2040259 * y + 1.0572252 * z];
  return lin.map((c) => Math.round(toSrgb(clamp01(c)) * 255));
}
export function deltaE(a, b) {
  const p = rgbToLab(a), q = rgbToLab(b);
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}

/**
 * Make a pseudo-isochromatic color pair from a base sRGB color by moving it along one cone axis.
 * axis 'L' (protan confusion line), 'M' (deutan), 'S' (tritan). The figure gets +d and the background -d
 * on that cone only, so a dichromat missing that cone sees the same color for both.
 * Returns [figureRgb, backgroundRgb] in 0-255, shrinking d until both stay inside the sRGB gamut.
 */
export function confusionPair(baseRgb, axis, d) {
  const idx = { L: 0, M: 1, S: 2 }[axis];
  const lms = linToLms(baseRgb.map((c) => toLin(c / 255)));
  for (let k = d; k > 0.005; k *= 0.85) {
    const f = lms.slice(), g = lms.slice();
    f[idx] *= 1 + k; g[idx] *= 1 - k;
    const fl = lmsToLin(f), gl = lmsToLin(g);
    if ([...fl, ...gl].every((c) => c >= 0 && c <= 1)) {
      return [fl.map((c) => Math.round(toSrgb(c) * 255)), gl.map((c) => Math.round(toSrgb(c) * 255)), k];
    }
  }
  return [baseRgb, baseRgb, 0];
}

/** Scale a color's linear RGB by a factor (keeps cone ratios, so confusion pairs stay confused). */
export function scaleLum(rgb, f) {
  return rgb.map((c) => Math.round(toSrgb(clamp01(toLin(c / 255) * f)) * 255));
}

/** Small seeded PRNG (mulberry32) so a plate can be redrawn identically. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Score plate answers. results: [{axis:'C'|'L'|'M'|'S', level:1..4 (1 = strongest contrast), correct:boolean}]
 * Returns {type, severity, control, misses:{L,M,S}, totals:{L,M,S}}.
 */
export function scoreTest(results) {
  const misses = { L: 0, M: 0, S: 0 }, totals = { L: 0, M: 0, S: 0 }, weight = { L: 0, M: 0, S: 0 }, wTot = { L: 0, M: 0, S: 0 };
  let control = true;
  for (const r of results) {
    if (r.axis === 'C') { if (!r.correct) control = false; continue; }
    const w = 5 - r.level; // strong plates weigh more
    totals[r.axis]++; wTot[r.axis] += w;
    if (!r.correct) { misses[r.axis]++; weight[r.axis] += w; }
  }
  const frac = (a) => (wTot[a] ? weight[a] / wTot[a] : 0);
  const rg = Math.max(frac('L'), frac('M'));
  const t = frac('S');
  let type = 'normal';
  const rgAbn = misses.L + misses.M >= 2 && rg >= 0.2;
  const tAbn = totals.S && misses.S >= 2 && t >= 0.3;
  if (rgAbn && (!tAbn || rg >= t)) {
    const diff = frac('L') - frac('M');
    type = Math.abs(diff) < 0.08 ? 'redgreen' : diff > 0 ? 'protan' : 'deutan';
  } else if (tAbn) type = 'tritan';
  const s = type === 'tritan' ? t : rg;
  const severity = type === 'normal' ? 'none' : s >= 0.7 ? 'strong' : s >= 0.4 ? 'moderate' : 'mild';
  return { type, severity, control, misses, totals };
}

/** Order caps the way an observer with a given simulated vision would: greedy nearest neighbour from cap 0. */
export function chainOrder(caps, type) {
  const sim = caps.map((c) => (type === 'normal' ? c : simulateRgb(c, type, 1)));
  const left = new Set(caps.map((_, i) => i).slice(1));
  const order = [0];
  while (left.size) {
    const last = sim[order[order.length - 1]];
    let best = -1, bd = Infinity;
    for (const i of left) { const d = deltaE(last, sim[i]); if (d < bd) { bd = d; best = i; } }
    order.push(best); left.delete(best);
  }
  return order.slice(1);
}

/** Sum of colour differences along an arrangement (including the fixed reference cap 0). */
export function pathError(caps, order) {
  let e = 0, prev = 0;
  for (const i of order) { e += deltaE(caps[prev], caps[i]); prev = i; }
  return e;
}

/** Hue-test caps: constant CIELAB lightness and chroma, hue stepping from blue through green, yellow, red to purple. */
export function hueCaps(n = 16, L = 60, C = 32) {
  const out = [];
  for (let k = 0; k < n; k++) {
    const h = ((250 - k * (290 / (n - 1))) * Math.PI) / 180;
    out.push(labToRgb([L, C * Math.cos(h), C * Math.sin(h)]));
  }
  return out;
}

/** Compare a user arrangement to the arrangements each vision type would produce (Kendall-style distance). */
export function classifyArrangement(caps, order) {
  const ideal = caps.map((_, i) => i).slice(1);
  const ratio = pathError(caps, order) / pathError(caps, ideal);
  const dist = (a, b) => {
    const pos = new Map(b.map((v, i) => [v, i])); let d = 0;
    for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (pos.get(a[i]) > pos.get(a[j])) d++;
    return d;
  };
  const cands = { normal: ideal, protan: chainOrder(caps, 'protan'), deutan: chainOrder(caps, 'deutan'), tritan: chainOrder(caps, 'tritan') };
  const scores = Object.fromEntries(Object.entries(cands).map(([k, v]) => [k, dist(order, v)]));
  let type = 'normal';
  if (ratio > 1.25) {
    type = Object.entries(scores).filter(([k]) => k !== 'normal').sort((a, b) => a[1] - b[1])[0][0];
  }
  return { ratio, type, scores };
}

/** Full hue ring of n caps at constant CIELAB lightness/chroma (for the 100-hue style test). */
export function hueRing(n = 48, L = 62, C = 24) {
  return Array.from({ length: n }, (_, k) => { const h = (k / n) * 2 * Math.PI + 0.35; return labToRgb([L, C * Math.cos(h), C * Math.sin(h)]); });
}

/** Classic 100-hue cap error scoring for one row. row = cap numbers in user order, including fixed ends. */
export function capErrors(row) {
  const e = {};
  for (let i = 1; i < row.length - 1; i++) e[row[i]] = Math.abs(row[i] - row[i - 1]) + Math.abs(row[i] - row[i + 1]) - 2;
  return e;
}

/** Predict which caps each vision type will confuse most: low simulated difference to neighbours = high risk. */
export function ringConfusionProfile(caps, type) {
  const n = caps.length, sim = caps.map((c) => simulateRgb(c, type, 1));
  return caps.map((_, i) => 1 / (0.5 + deltaE(sim[i], sim[(i + 1) % n]) + deltaE(sim[i], sim[(i - 1 + n) % n])));
}
export function correlation(a, b) {
  const n = a.length, ma = a.reduce((x, y) => x + y, 0) / n, mb = b.reduce((x, y) => x + y, 0) / n;
  let num = 0, da = 0, db = 0;
  for (let i = 0; i < n; i++) { num += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; }
  return da && db ? num / Math.sqrt(da * db) : 0;
}
