// Generates the site's original black-and-white featured images, icons and favicon with sharp.
// Run: node scripts/make-images.mjs  (outputs are committed; not part of the Vercel build)
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { PAGES, slugOf } from '../src/lib/site.mjs';
import { iconPaths } from '../src/lib/icons.mjs';

mkdirSync('public/images', { recursive: true });
const rnd = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const hash = (s) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

function art(slug, iconName, w = 1200, h = 630) {
  const r = rnd(hash(slug));
  const cx = w * 0.72, cy = h / 2, R = h * 0.42;
  const dots = [];
  for (let i = 0; i < 900 && dots.length < 520; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * R, rad = 4 + r() * 11;
    const x = cx + d * Math.cos(a), y = cy + d * Math.sin(a);
    if (d + rad > R) continue;
    if (dots.some((o) => Math.hypot(o.x - x, o.y - y) < o.r + rad + 2)) continue;
    dots.push({ x, y, r: rad });
  }
  // a hidden ring figure in the plate, drawn in white vs grey dots (pure greyscale)
  const fig = (x, y) => { const dd = Math.hypot(x - cx, y - cy); return dd > R * 0.32 && dd < R * 0.58 && !(x > cx + R * 0.2 && Math.abs(y - cy) < R * 0.14); };
  const dotSvg = dots.map((d) => `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${d.r.toFixed(1)}" fill="${fig(d.x, d.y) ? `hsl(0,0%,${88 + r() * 12}%)` : `hsl(0,0%,${28 + r() * 22}%)`}"/>`).join('');
  const s = 9; // icon scale (24 -> 216px)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="#000"/>
  <rect width="${w}" height="14" fill="#c2410c"/>
  <g stroke="#222" stroke-width="1">${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${i * 56}" x2="${w}" y2="${i * 56}"/>`).join('')}</g>
  <circle cx="${w * 0.25}" cy="${cy}" r="170" fill="none" stroke="#fff" stroke-width="3"/>
  <g transform="translate(${w * 0.25 - 12 * s} ${cy - 12 * s}) scale(${s})" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${(iconPaths[iconName] || iconPaths.tests).replace(/fill="currentColor"/g, 'fill="#fff"')}</g>
  <circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="#111" stroke="#fff" stroke-width="2"/>${dotSvg}
</svg>`;
}

const jobs = [['home', 'ishihara'], ...PAGES.map((p) => [slugOf(p.url), p.icon || (p.hub === 'glasses' ? 'glasses' : p.hub === 'tests' ? 'tests' : p.hub === 'tools' ? 'tools' : p.hub === 'blog' ? 'blog' : 'tests')])];
// Photographic featured images are committed separately; do not overwrite them with generated artwork.
const PHOTO_SLUGS = new Set(['color-blind-glasses--best-color-blind-glasses']);
for (const [slug, ic] of jobs) {
  if (PHOTO_SLUGS.has(slug)) continue;
  await sharp(Buffer.from(art(slug, ic))).webp({ quality: 72 }).toFile(`public/images/${slug}.webp`);
}

// Favicon / app icons: dotted circle mark, black on white.
const mark = (n) => `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 64 64"><rect width="64" height="64" rx="${n > 100 ? 0 : 12}" fill="#fff"/><circle cx="32" cy="32" r="27" fill="none" stroke="#000" stroke-width="4"/><circle cx="22" cy="23" r="5" fill="#000"/><circle cx="40" cy="20" r="4" fill="#000"/><circle cx="36" cy="40" r="6" fill="#000"/><circle cx="20" cy="40" r="3.5" fill="#000"/><circle cx="46" cy="33" r="3" fill="#000"/></svg>`;
await sharp(Buffer.from(mark(512))).png().toFile('public/icon-512.png');
await sharp(Buffer.from(mark(192))).png().toFile('public/icon-192.png');
await sharp(Buffer.from(mark(180))).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(mark(48))).png().toFile('public/favicon.ico'); // PNG-in-ICO, accepted by modern browsers
const { writeFileSync } = await import('node:fs');
writeFileSync('public/favicon.svg', mark(64));
console.log('images:', jobs.length);
