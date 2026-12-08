// Shared helpers for the programmatic page sets.
import { hexToRgb, rgbToHex, rgbToHsl, simulateRgb, deltaE, contrastRatio } from '../../../public/js/cvd.mjs';
export { hexToRgb, rgbToHex, rgbToHsl, simulateRgb, deltaE, contrastRatio };
export const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const hash = (s) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
/** Pick a variant deterministically per page so copy varies across a set. */
export const pick = (key, arr) => arr[hash(key) % arr.length];
export const TYPES = ['protan', 'deutan', 'tritan', 'achroma'];
export const TNAME = { protan: 'protanopia', deutan: 'deuteranopia', tritan: 'tritanopia', achroma: 'achromatopsia' };
export const TLONG = { protan: 'protanopia (no working red cones)', deutan: 'deuteranopia (no working green cones)', tritan: 'tritanopia (no working blue cones)', achroma: 'achromatopsia (no color vision)' };
export const simHex = (hex, t, s = 1) => rgbToHex(simulateRgb(hexToRgb(hex), t, s));
export const dE = (a, b) => deltaE(hexToRgb(a), hexToRgb(b));
export const cr = (a, b) => contrastRatio(hexToRgb(a), hexToRgb(b));
export const sw = (hex) => `<span class="sw-inline" style="background:${hex}" aria-hidden="true"></span>`;
export const T = '<a href="/">color blind test</a>';
export const list = (xs) => (xs.length <= 1 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1]);
export const faqHtml = (items) => items;
export const DISCLAIM = '<p class="note"><strong>Screening and information only.</strong> Simulations and online tests depend on your screen. If you think your color vision is different, or it has changed, see an optometrist or ophthalmologist.</p>';
