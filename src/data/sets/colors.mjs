// COLORS set: one page per CSS named color, computed from cvd.mjs (Machado 2009 simulation, CIE ΔE76).
import { NAMES } from '../../../public/js/colornames.mjs';
import { hexToRgb, rgbToHsl, simHex, dE, cr, sw, slugify, pick, T, TYPES, TNAME, TLONG, list, DISCLAIM } from './util.mjs';

const BASE = '/color-tools/colors';
const urlOf = (name) => `${BASE}/${slugify(name)}`;
const C = NAMES.map(([name, hex]) => ({ name, hex, rgb: hexToRgb(hex), hsl: rgbToHsl(hexToRgb(hex)) }));
for (const c of C) c.sim = Object.fromEntries(TYPES.map((t) => [t, simHex(c.hex, t)]));

function family(c) {
  let [h, s, l] = c.hsl; s /= 100; l /= 100;
  if (l > 0.94) return 'near-white'; if (l < 0.08) return 'near-black';
  if (s < 0.12) return l > 0.6 ? 'light gray' : l < 0.35 ? 'dark gray' : 'gray';
  if ((h < 40 || h >= 350) && l < 0.45 && s < 0.8) return 'brown';
  const fam = h < 12 || h >= 345 ? 'red' : h < 40 ? 'orange' : h < 64 ? 'yellow' : h < 85 ? 'yellow-green' : h < 160 ? 'green' : h < 195 ? 'cyan' : h < 250 ? 'blue' : h < 285 ? 'violet' : h < 330 ? 'purple-magenta' : 'pink-red';
  const tone = l > 0.78 ? 'pale ' : l < 0.3 ? 'deep ' : '';
  return tone + fam;
}
const hslPct = (c) => c.hsl;

// Confusion colors: look clearly different to typical vision (ΔE > 25) but nearly identical (ΔE < 9) once simulated.
function confusions(c, t) {
  return C.filter((o) => o !== c && dE(o.hex, c.hex) > 25 && dE(o.sim[t], c.sim[t]) < 9).sort((a, b) => dE(a.sim[t], c.sim[t]) - dE(b.sim[t], c.sim[t])).slice(0, 5);
}
// Safe partners: stay distinct (ΔE > 30) under every type and give at least 3:1 contrast.
function partners(c) {
  return C.filter((o) => o !== c && cr(o.hex, c.hex) >= 3).map((o) => ({ o, m: Math.min(dE(o.hex, c.hex), ...TYPES.slice(0, 3).map((t) => dE(o.sim[t], c.sim[t]))) })).filter((x) => x.m > 30).sort((a, b) => b.m - a.m).slice(0, 3).map((x) => x.o);
}
const link = (o) => `<a href="${urlOf(o.name)}">${sw(o.hex)}${o.name}</a>`;

function page(c) {
  const [H, S, L] = hslPct(c), fam = family(c), url = urlOf(c.name);
  const shift = Object.fromEntries(TYPES.map((t) => [t, dE(c.hex, c.sim[t])]));
  const worst = TYPES.slice(0, 3).sort((a, b) => shift[b] - shift[a])[0], least = TYPES.slice(0, 3).sort((a, b) => shift[a] - shift[b])[0];
  const conf = Object.fromEntries(TYPES.slice(0, 3).map((t) => [t, confusions(c, t)]));
  const nConf = TYPES.slice(0, 3).reduce((n, t) => n + conf[t].length, 0);
  const cw = cr(c.hex, '#ffffff'), cb = cr(c.hex, '#000000'), text = cw >= cb ? 'white' : 'black', best = Math.max(cw, cb);
  const safe = partners(c);
  const near = C.filter((o) => o !== c).sort((a, b) => dE(a.hex, c.hex) - dE(b.hex, c.hex)).slice(0, 4);
  const gray = c.sim.achroma;
  const shiftWord = (d) => (d < 5 ? 'almost unchanged' : d < 15 ? 'slightly shifted' : d < 30 ? 'clearly shifted' : 'strongly shifted');

  const intro = pick(c.name, [
    `${c.name} (${c.hex}) is a ${fam} with RGB values ${c.rgb.join(', ')}. Below you can see it the way people with each main type of color blindness are likely to see it, and which other named colors it can be confused with.`,
    `How does ${c.name} look to someone who is color blind? This page simulates ${c.hex}, a ${fam}, for protanopia, deuteranopia, tritanopia and achromatopsia, and lists the colors it is easiest to mix up with.`,
    `${c.name} is the CSS named color ${c.hex}, a ${fam}. Here is how it changes for the main types of color vision deficiency, with confusion colors, contrast numbers and design tips.`,
  ]);
  const confHtml = TYPES.slice(0, 3).map((t) => `<li><strong>${TNAME[t][0].toUpperCase() + TNAME[t].slice(1)}:</strong> ${conf[t].length ? list(conf[t].map(link)) : 'no other CSS named color comes close enough to be a likely mix-up'}.</li>`).join('');
  const why = {
    protan: 'Protans lack (or have shifted) long-wavelength "red" cones, so reds lose brightness and red, orange, yellow and green can merge along one confusion line.',
    deutan: 'Deutans lack (or have shifted) medium-wavelength "green" cones, so greens, yellows, oranges and reds can look alike, usually without the darkening of reds that protans see.',
    tritan: 'Tritans lack (or have shifted) short-wavelength "blue" cones, so blues can look greener and yellows can look pinkish or pale; it is rare and often acquired.',
  };
  const tip1 = nConf > 5
    ? `${c.name} has ${nConf} likely mix-ups across the three main types, so do not use it as the only signal next to those colors. Add a label, icon, pattern or a clear lightness difference.`
    : nConf > 0
      ? `${c.name} has a few likely mix-ups (listed above). Avoid placing it next to them when color alone carries meaning, as in chart series or status badges.`
      : `${c.name} has no close CSS-color mix-ups in our simulation, which makes it a relatively robust choice. Lightness still matters: pair it with colors at a different lightness.`;
  const tip2 = best >= 7 ? `It supports high-contrast text: ${text} text on ${c.name} reaches ${best.toFixed(2)}:1, above the WCAG AAA level of 7:1.`
    : best >= 4.5 ? `${text[0].toUpperCase() + text.slice(1)} text on ${c.name} reaches ${best.toFixed(2)}:1, which passes WCAG AA (4.5:1) for normal text but not AAA (7:1).`
      : best >= 3 ? `The best text color, ${text}, only reaches ${best.toFixed(2)}:1 on ${c.name}. That passes WCAG for large text (3:1) but not for body text, so use it for headings, borders or fills instead of behind small text.`
        : `Even ${text} text only reaches ${best.toFixed(2)}:1 on ${c.name}, below every WCAG text threshold. Use it as a decorative fill, never behind text.`;
  const tip3 = safe.length ? `Partners that stay distinct for protan, deutan and tritan viewers and give at least 3:1 contrast with ${c.name} include ${list(safe.map(link))}.` : `Few named colors stay distinct from ${c.name} for every type while also giving 3:1 contrast, so rely on text labels and icons.`;
  const tip4 = `In grayscale (achromatopsia, or a black-and-white printout) ${c.name} becomes ${sw(gray)}<code>${gray}</code>. ${L > 70 ? 'It reads as a light tone, so it disappears next to white and light gray.' : L < 30 ? 'It reads as a dark tone, so it can merge with black and other dark colors.' : 'It reads as a mid tone, which is where many colors collapse together, so contrast checks matter most here.'}`;

  const body = `<div class="ps" data-ps="csim" data-hex="${c.hex}" data-name="${c.name}" data-cmp="${(conf[worst][0] || near[0]).hex}"></div>
<h2>${c.name} at a glance</h2>
<table class="facts"><tbody>
<tr><th>Hex</th><td>${sw(c.hex)}<code>${c.hex}</code></td></tr>
<tr><th>RGB</th><td><code>rgb(${c.rgb.join(', ')})</code></td></tr>
<tr><th>HSL</th><td><code>hsl(${H}, ${S}%, ${L}%)</code></td></tr>
<tr><th>Color family</th><td>${fam}</td></tr>
<tr><th>Contrast with white / black</th><td>${cw.toFixed(2)}:1 / ${cb.toFixed(2)}:1 (best text: ${text})</td></tr>
</tbody></table>
<h2>How ${c.name} looks with color blindness</h2>
<table class="facts"><thead><tr><th>Vision type</th><td><strong>Simulated color</strong></td></tr></thead><tbody>
${TYPES.map((t) => `<tr><th>${TLONG[t]}</th><td>${sw(c.sim[t])}<code>${c.sim[t]}</code> – ${shiftWord(shift[t])} (ΔE ${shift[t].toFixed(1)})</td></tr>`).join('\n')}
</tbody></table>
<p>${pick(c.name + 'w', [
    `The biggest change is for ${TNAME[worst]}, where ${c.name} shifts by ΔE ${shift[worst].toFixed(1)}; the smallest is for ${TNAME[least]} (ΔE ${shift[least].toFixed(1)}).`,
    `For ${c.name}, ${TNAME[worst]} produces the largest shift (ΔE ${shift[worst].toFixed(1)}) and ${TNAME[least]} the smallest (ΔE ${shift[least].toFixed(1)}).`,
  ])} ${why[worst]} A ΔE (CIE 1976) under about 10 means two colors are hard to tell apart side by side; above about 25 they look clearly different.</p>
<h2>Colors ${c.name} can be confused with</h2>
<p>These CSS named colors look clearly different from ${c.name} with typical vision, but end up nearly identical in our simulation:</p>
<ul>${confHtml}</ul>
<p>Try one in the "Compare with" picker above to see the ΔE for each type.</p>
<h2>Design tips for ${c.name}</h2>
<ul><li>${tip1}</li><li>${tip2}</li><li>${tip3}</li><li>${tip4}</li></ul>
<p>Check whole palettes with our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a> and the <a href="/color-tools/contrast-checker">contrast checker</a>. To find out how you see ${c.name} yourself, take the free ${T}.</p>
${DISCLAIM}`;
  return {
    url, hub: 'tools', parent: BASE, set: 'colors', kind: 'setpage', icon: 'picker', nav: c.name, scripts: ['/js/pset.mjs'],
    h1: `${c.name} (${c.hex}) for Color Blind Viewers`,
    title: `${c.name} ${c.hex} – How It Looks With Color Blindness`,
    description: `See ${c.name} (${c.hex}) as people with protanopia, deuteranopia, tritanopia and achromatopsia do: live simulation, ${nConf} confusion colors, contrast ${best.toFixed(1)}:1 and design tips.`,
    card: `${c.hex} · ${fam}`,
    intro, body, swatch: c.hex,
    faq: [
      [`What does ${c.name} look like to color blind people?`, `With deuteranopia ${c.name} (${c.hex}) is simulated as ${c.sim.deutan}, with protanopia as ${c.sim.protan} and with tritanopia as ${c.sim.tritan}. The largest change is for ${TNAME[worst]}.`],
      [`What color is ${c.name} most often confused with?`, conf[worst].length ? `For ${TNAME[worst]}, the closest mix-up among CSS named colors is ${conf[worst][0].name} (${conf[worst][0].hex}).` : `No CSS named color is a close mix-up for ${TNAME[worst]} in our simulation, but similar shades with the same lightness can still be hard to tell apart.`],
      [`Is ${c.name} accessible for text?`, `${text[0].toUpperCase() + text.slice(1)} text gives the best contrast on ${c.name}: ${best.toFixed(2)}:1. WCAG AA needs 4.5:1 for normal text and 3:1 for large text.`],
    ],
    related: [...new Set([...(conf[worst] || []).slice(0, 2), ...near].map((o) => urlOf(o.name)))].slice(0, 5),
    relatedTitle: 'Similar and confusable colors',
  };
}

const members = C.map(page);
const index = {
  url: BASE, hub: 'tools', set: 'colors', setIndex: true, extra: true, kind: 'setpage', icon: 'picker', nav: 'Colors for Color Blindness',
  h1: 'Every Named Color, Simulated for Color Blindness',
  title: 'Colors Through Color Blind Eyes – 139 Named Colors Simulated',
  description: 'Browse all 139 CSS named colors and see each one simulated for protanopia, deuteranopia, tritanopia and achromatopsia, with confusion colors and design tips.',
  card: 'All 139 CSS named colors, simulated for each type of color blindness.',
  intro: 'Pick any named color to see how it looks with each type of color blindness, which colors it is easily confused with, and how to use it accessibly.',
  body: `<div class="ps" data-ps="csim" data-hex="#c2410c" data-name="Try any color (start: our orange)" data-cmp="#2e8b57"></div>
<h2>How these pages work</h2><p>Each page runs a live simulation using the Machado, Oliveira and Fernandes (2009) model, the same one in our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a>. We compare colors with the CIE 1976 ΔE color difference: when two colors that look clearly different to typical vision (ΔE above 25) fall below ΔE 9 after simulation, we list them as confusion colors. Contrast figures use the WCAG 2 formula.</p>
<h2>All colors by family</h2>
${(() => { const g = {}; for (const c of C) { const f = family(c).replace(/^(pale|deep) /, ''); (g[f] ||= []).push(c); } return Object.entries(g).sort().map(([f, cs]) => `<h3>${f[0].toUpperCase() + f.slice(1)}</h3><ul class="set-grid">${cs.map((c) => `<li><a href="${urlOf(c.name)}">${sw(c.hex)}${c.name}</a></li>`).join('')}</ul>`).join(''); })()}
${DISCLAIM}`,
  scripts: ['/js/pset.mjs'],
  faq: [['Which colors are hardest for color blind people?', 'For the common red-green types, reds, greens, oranges, browns and some yellows fall on the same confusion lines. Each color page lists the specific named colors that become nearly identical.'],
    ['Are these simulations exact?', 'No simulation shows exactly what one person sees, because severity varies. They are a good guide to which colors are likely to be confused.'],
    ['Can I use these colors in my designs?', 'Yes, they are standard CSS named colors. Use the design tips on each page and never rely on color alone to carry meaning.']],
  related: ['/color-tools/color-blindness-simulator', '/color-tools/contrast-checker', '/color-tests/pairs'],
};
export const colorPages = [index, ...members];
export { urlOf as colorUrl };
