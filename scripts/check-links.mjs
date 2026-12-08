// Post-build check: every internal link resolves, every page is linked from another page (no orphans),
// every page has a title, description, canonical, H1 and breadcrumb schema (except home/404).
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const dist = 'dist';
const pages = new Map();
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f === 'index.html') { const url = '/' + p.slice(dist.length + 1).replace(/index\.html$/, '').replace(/\/$/, ''); pages.set(url === '/' ? '/' : url, readFileSync(p, 'utf8')); } } })(dist);
const errors = [], inbound = new Map([...pages.keys()].map((u) => [u, 0]));
const titles = new Map(), descs = new Map();
for (const [url, html] of pages) {
  const t = html.match(/<title>(.*?)<\/title>/)?.[1], d = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!t || !d) errors.push(`${url}: missing title/description`);
  if (titles.has(t)) errors.push(`${url}: duplicate title with ${titles.get(t)}`); titles.set(t, url);
  if (descs.has(d)) errors.push(`${url}: duplicate description with ${descs.get(d)}`); descs.set(d, url);
  if (!/<link rel="canonical"/.test(html)) errors.push(`${url}: no canonical`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) errors.push(`${url}: needs exactly one h1`);
  if (url !== '/' && url !== '/404' && !html.includes('BreadcrumbList')) errors.push(`${url}: no BreadcrumbList`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    let h = m[1].replace(/\/$/, '') || '/';
    if (/\.(xml|txt|webmanifest|png|ico|svg|webp|mjs|css|js)$/.test(h) || h.startsWith('/_astro')) { if (!existsSync(join(dist, h))) errors.push(`${url}: missing file ${h}`); continue; }
    if (!pages.has(h)) errors.push(`${url}: broken link ${h}`);
    else if (h !== url) inbound.set(h, inbound.get(h) + 1);
  }
  for (const m of html.matchAll(/src="(\/[^"]+)"/g)) if (!existsSync(join(dist, m[1]))) errors.push(`${url}: missing asset ${m[1]}`);
}
for (const [u, n] of inbound) if (n === 0 && u !== '/' && u !== '/404') errors.push(`${u}: orphan page`);
console.log(`check-links: ${pages.size} pages checked`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
