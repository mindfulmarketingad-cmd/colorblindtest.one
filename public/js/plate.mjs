// Draws an original pseudo-isochromatic dot plate on a canvas. Nothing here is copied from any
// published plate set: dot layout, colours and figures are generated at run time.
import { confusionPair, scaleLum, rng, rgbToHex } from './cvd.mjs';

const BASES = {
  L: [[176, 160, 112], [168, 150, 104], [160, 156, 118], [184, 152, 112], [150, 146, 104]],
  M: [[176, 160, 112], [168, 150, 104], [160, 156, 118], [184, 152, 112], [150, 146, 104]],
  S: [[150, 160, 160], [160, 158, 150], [146, 150, 166], [158, 166, 156], [168, 160, 168]],
};
export const LEVELS = { 1: 0.22, 2: 0.14, 3: 0.09, 4: 0.05 };
const SHAPES = ['circle', 'square', 'triangle', 'star'];
export const SHAPE_LABEL = { circle: 'Circle', square: 'Square', triangle: 'Triangle', star: 'Star', none: 'Nothing' };

/** Build a plate description: {axis, level, answer, seed, mode} */
export function makePlate(axis, level, mode, r) {
  let answer;
  if (mode === 'symbol') answer = SHAPES[Math.floor(r() * SHAPES.length)];
  else if (r() < 0.35) { const a = 1 + Math.floor(r() * 9); let b = Math.floor(r() * 10); if (b === a) b = (b + 3) % 10; answer = `${a}${b}`; }
  else answer = String(1 + Math.floor(r() * 9));
  return { axis, level, answer, mode, seed: Math.floor(r() * 1e9) };
}

function drawFigure(ctx, size, plate) {
  ctx.fillStyle = '#000';
  const c = size / 2;
  if (plate.mode === 'landolt') {
    const R = size * 0.3, w = size * 0.11, gap = size * 0.12;
    ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2); ctx.arc(c, c, R - w, 0, Math.PI * 2, true); ctx.fill('evenodd');
    ctx.globalCompositeOperation = 'destination-out';
    const dir = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] }[plate.answer];
    if (dir[0]) ctx.fillRect(c + (dir[0] > 0 ? R - w - 2 : -R - 2), c - gap / 2, w + 4, gap);
    else ctx.fillRect(c - gap / 2, c + (dir[1] > 0 ? R - w - 2 : -R - 2), gap, w + 4);
    ctx.globalCompositeOperation = 'source-over';
    return;
  }
  if (plate.mode !== 'symbol') {
    ctx.font = `700 ${Math.round(size * (plate.answer.length > 1 ? 0.5 : 0.62))}px Arial, Helvetica, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(plate.answer, c, c + size * 0.03);
    return;
  }
  const s = size * 0.27;
  ctx.beginPath();
  if (plate.answer === 'circle') { ctx.arc(c, c, s, 0, Math.PI * 2); ctx.arc(c, c, s * 0.5, 0, Math.PI * 2, true); }
  else if (plate.answer === 'square') { ctx.rect(c - s, c - s, s * 2, s * 2); ctx.rect(c - s * 0.45, c + s * 0.45, s * 0.9, -s * 0.9); }
  else if (plate.answer === 'triangle') { ctx.moveTo(c, c - s * 1.1); ctx.lineTo(c + s * 1.15, c + s * 0.85); ctx.lineTo(c - s * 1.15, c + s * 0.85); ctx.closePath(); }
  else { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 ? s * 0.5 : s * 1.15; ctx[i ? 'lineTo' : 'moveTo'](c + rr * Math.cos(a), c + rr * Math.sin(a)); } ctx.closePath(); }
  ctx.fill('evenodd');
}

function palette(plate, r) {
  if (plate.axis === 'C') {
    // Control plate: large lightness and hue difference that every observer can see.
    return { fig: [[222, 120, 52], [232, 140, 60], [210, 110, 48]], bg: [[120, 132, 144], [136, 146, 156], [110, 122, 134]] };
  }
  const fig = [], bg = [];
  for (const b of BASES[plate.axis]) {
    const [f, g] = confusionPair(b, plate.axis, (plate.d ?? LEVELS[plate.level]) * (plate.axis === 'S' ? 1.8 : 1));
    fig.push(f); bg.push(g);
  }
  return { fig, bg };
}

/** Render plate into canvas (CSS size = canvas.clientWidth). */
export function drawPlate(canvas, plate) {
  const css = canvas.clientWidth || 340;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = Math.round(css * dpr);
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d');
  const r = rng(plate.seed);
  // Figure mask
  const m = document.createElement('canvas'); m.width = size; m.height = size;
  const mctx = m.getContext('2d'); drawFigure(mctx, size, plate);
  const mask = mctx.getImageData(0, 0, size, size).data;
  const inFig = (x, y) => { const xi = Math.min(size - 1, Math.max(0, x | 0)), yi = Math.min(size - 1, Math.max(0, y | 0)); return mask[(yi * size + xi) * 4 + 3] > 128; };
  const { fig, bg } = palette(plate, r);
  ctx.clearRect(0, 0, size, size);
  const R = size / 2 - 2, cx = size / 2, cy = size / 2;
  const minR = size * 0.008, maxR = size * 0.03;
  const cell = maxR * 2, cols = Math.ceil(size / cell) + 1;
  const grid = new Map();
  const dots = [];
  const tries = 9000;
  for (let t = 0; t < tries; t++) {
    const rad = minR + (maxR - minR) * Math.pow(r(), 1.6) * (1 - t / tries * 0.6);
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * (R - rad);
    const x = cx + d * Math.cos(a), y = cy + d * Math.sin(a);
    const gx = Math.floor(x / cell), gy = Math.floor(y / cell);
    let ok = true;
    for (let i = -1; i <= 1 && ok; i++) for (let j = -1; j <= 1 && ok; j++) {
      const list = grid.get((gx + i) * cols + gy + j); if (!list) continue;
      for (const o of list) { if (Math.hypot(o.x - x, o.y - y) < o.r + rad + size * 0.003) { ok = false; break; } }
    }
    if (!ok) continue;
    const dot = { x, y, r: rad };
    dots.push(dot);
    const key = gx * cols + gy; if (!grid.has(key)) grid.set(key, []); grid.get(key).push(dot);
  }
  for (const d of dots) {
    const set = inFig(d.x, d.y) ? fig : bg;
    const base = set[Math.floor(r() * set.length)];
    const col = scaleLum(base, 0.82 + r() * 0.3); // random brightness hides luminance cues
    ctx.fillStyle = rgbToHex(col);
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
  }
}
