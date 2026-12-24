import { HUBS, amazonUrl, SITE } from '../config.mjs';
import { PRODUCTS } from '../data/products.mjs';
import { blogPages } from '../data/blog.mjs';
import { glassesPages } from '../data/glasses.mjs';
import { testPages } from '../data/tests.mjs';
import { toolPages } from '../data/tools.mjs';
import { legalPages } from '../data/legal.mjs';
import { icon } from './icons.mjs';
import { setPages } from '../data/sets/index.mjs';

export const PAGES = [...testPages, ...toolPages, ...glassesPages, ...blogPages, ...legalPages, ...setPages];
export const byUrl = new Map(PAGES.map((p) => [p.url, p]));
export const getPage = (url) => byUrl.get(url);
export const hubOf = (key) => HUBS.find((h) => h.key === key);
export const childrenOf = (key) => PAGES.filter((p) => p.hub === key && p.kind !== 'hub' && (!p.set || p.setIndex));
export const setMembers = (set) => PAGES.filter((p) => p.set === set && !p.setIndex);
export const LEGAL_LINKS = legalPages.map((p) => [p.url, p.nav || p.h1]);
export const slugOf = (url) => (url === '/' ? 'home' : url.replace(/^\//, '').replace(/\//g, '--'));
export const imageFor = (url) => `/images/${slugOf(url)}.webp`;

export function productCard(key) {
  const p = PRODUCTS[key];
  if (!p) throw new Error(`Unknown product ${key}`);
  return `<div class="product"><div class="product-ico">${icon(p.icon || 'glasses', 40)}</div><div class="product-body">
    <p class="eyebrow">${p.brand}</p><h3 class="product-name">${p.name}</h3><p class="product-best"><strong>Best for:</strong> ${p.bestFor}</p>
    <ul>${p.points.map((x) => `<li>${x}</li>`).join('')}</ul>
    <a class="btn btn-primary" href="${amazonUrl(p.asin)}" rel="sponsored nofollow noopener" target="_blank">Check price on Amazon</a>
  </div></div>`;
}

/** Expand {{product:key}} tokens and {{disclosure}} in a page body. */
export function renderBody(html = '') {
  return html
    .replace(/\{\{product:([a-z0-9-]+)\}\}/g, (_, k) => productCard(k))
    .replace(/\{\{disclosure\}\}/g, `<p class="disclosure">As an Amazon Associate we earn from qualifying purchases. Links marked "Check price on Amazon" are affiliate links; see our <a href="/affiliate-disclosure">affiliate disclosure</a>.</p>`);
}

export function cardFor(p) {
  return { url: p.url, title: p.nav || p.h1, text: p.card || p.description, icon: p.icon || hubOf(p.hub)?.icon || 'tests', image: imageFor(p.url) };
}
export { SITE, HUBS };
