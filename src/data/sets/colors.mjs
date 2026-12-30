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

// Keep standalone pages for colors that received Google Search impressions (checked December 30, 2026).
// Other colors are combined on the hub, and vercel.json permanently redirects their former URLs.
const RETAINED = new Set(['Purple', 'Teal', 'Dark Cyan', 'Medium Orchid', 'Rebecca Purple']);
const anchor = (c) => 'color-' + slugify(c.name);
const standaloneLink = (o) => `<a href="${urlOf(o.name)}">${sw(o.hex)}${o.name}</a>`;
const link = (o) => RETAINED.has(o.name) ? standaloneLink(o) : `${sw(o.hex)}${o.name}`;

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

const retainedColors = C.filter((c) => RETAINED.has(c.name));
const members = retainedColors.map((c) => {
  const m = page(c);
  const candidates = [...new Set([...TYPES.slice(0, 3).flatMap((t) => confusions(c, t)), ...C.filter((o) => o !== c).sort((a, b) => dE(a.hex, c.hex) - dE(b.hex, c.hex))])];
  m.related = [...candidates.filter((o) => RETAINED.has(o.name)).map((o) => urlOf(o.name)), BASE, '/color-tools/color-blindness-simulator', '/color-tests/pairs'].slice(0, 5);
  m.body = m.body.replace(DISCLAIM, '<p>Compare every named color, including those mentioned above, in our <a href="' + BASE + '#' + anchor(c) + '">complete color blindness color chart</a>.</p>' + DISCLAIM);
  return m;
});

const purple = members.find((m) => m.url === BASE + '/purple');
const purpleColor = C.find((c) => c.name === 'Purple');
const shades = ['Purple', 'Indigo', 'Rebecca Purple', 'Blue Violet', 'Medium Purple', 'Plum', 'Blue'].map((n) => C.find((c) => c.name === n)).filter(Boolean);
const cell = (hex) => sw(hex) + '<code>' + hex + '</code>';
const protanConf = confusions(purpleColor, 'protan');
const cap = (s) => s[0].toUpperCase() + s.slice(1);

purple.title = 'What Does Purple Look Like to Color Blind People? | Swatches';
purple.h1 = 'What Does Purple Look Like to Color Blind People?';
purple.description = 'In our simulation, purple (#800080) looks blue with protanopia and deuteranopia and dark red with tritanopia. Compare swatches for purple and other shades.';
purple.intro = 'With red-green color blindness, purple can look blue or grayish blue. In our simulation, Purple (' + purpleColor.hex + ') becomes dark blue for protanopia, a muted blue for deuteranopia and a dark red for tritanopia. The exact appearance varies from person to person.';
purple.updated = '2026-12-30';
purple.medNote = true;
purple.body = purple.body.replace('<h2>Purple at a glance</h2>', `<h2>Purple under each type of color blindness</h2>
<ul>
<li><strong>Protanopia:</strong> Purple shifts toward dark blue (${cell(purpleColor.sim.protan)}). Read more about <a href="/blog/protanopia">protanopia</a>.</li>
<li><strong>Deuteranopia:</strong> Purple shifts toward a muted dark blue (${cell(purpleColor.sim.deutan)}). Read more about <a href="/blog/deuteranopia">deuteranopia</a>.</li>
<li><strong>Tritanopia:</strong> Purple shifts toward dark red (${cell(purpleColor.sim.tritan)}). Read more about <a href="/blog/tritanopia-blue-yellow-color-blindness">tritanopia</a>.</li>
<li><strong>Achromatopsia:</strong> Purple is shown as a dark gray (${cell(purpleColor.sim.achroma)}).</li>
</ul>
<h2>How other shades of purple change</h2>
<p>Lighter and more blue-leaning purples also change. The values below use the same simulation model at full severity:</p>
<table class="color-shade-table"><thead><tr><th scope="col">Color</th><th scope="col">Original</th><th scope="col">Protanopia</th><th scope="col">Deuteranopia</th><th scope="col">Tritanopia</th></tr></thead><tbody>
${shades.map((c) => '<tr><th scope="row">' + (c === purpleColor ? c.name : '<a href="' + (RETAINED.has(c.name) ? urlOf(c.name) : BASE + '#' + anchor(c)) + '">' + c.name + '</a>') + '</th><td data-label="Original">' + cell(c.hex) + '</td>' + ['protan', 'deutan', 'tritan'].map((t) => '<td data-label="' + cap(TNAME[t]) + '">' + cell(c.sim[t]) + '</td>').join('') + '</tr>').join('\n')}
</tbody></table>
<h2>Purple and blue</h2>
<p>Purple combines red and blue light. When red is harder to distinguish, purple and some dark blues can look alike. In our protanopia simulation, ${list(protanConf.map((o) => o.name + ' (' + o.hex + ')'))} come close to Purple. Try the <a href="/color-tests/pairs/blue-vs-purple">blue vs purple test</a> to compare the two colors yourself. If you design charts or labels, pair these colors with names, patterns or a clear difference in lightness.</p>
<h2>Purple at a glance</h2>`);

purple.faq = [
 ['What does Purple look like to color blind people?', 'In our full-severity simulations, Purple (' + purpleColor.hex + ') becomes ' + purpleColor.sim.protan + ' (dark blue) with protanopia, ' + purpleColor.sim.deutan + ' (muted blue) with deuteranopia, ' + purpleColor.sim.tritan + ' (dark red) with tritanopia and ' + purpleColor.sim.achroma + ' (dark gray) with achromatopsia. Appearance varies with the type and severity of color vision deficiency.'],
 ['Which colors can look similar to Purple?', 'In our protanopia simulation, the closest mix-ups are ' + list(protanConf.map((o) => o.name)) + '. Our deuteranopia and tritanopia simulations did not put any other clearly different CSS named color below our confusion threshold.'],
 ...purple.faq.filter(([q]) => q.startsWith('Is Purple accessible')),
 ['Can this page tell me if I am color blind?', 'No. These images are simulations. Our online color blind tests are screening tools, not a diagnosis. See an optometrist or ophthalmologist for a diagnosis.'],
];

const groups = {};
for (const c of C) { const f = family(c).replace(/^(pale|deep) /, ''); (groups[f] ||= []).push(c); }
const families = Object.entries(groups).sort();
const chart = families.map(([f, cs]) => '<h3 id="family-' + slugify(f) + '">' + cap(f) + '</h3>\n<ul class="color-ref">' + cs.map((c) => {
 const cw = cr(c.hex, '#ffffff'), cb = cr(c.hex, '#000000');
 const confs = TYPES.slice(0, 3).map((t) => [t, confusions(c, t)]).filter(([, xs]) => xs.length);
 const swatches = [['Original', c.hex], ...TYPES.map((t) => [t === 'achroma' ? 'Grayscale' : cap(TNAME[t]), c.sim[t]])];
 return '<li class="color-ref-row" id="' + anchor(c) + '"><h4>' + (RETAINED.has(c.name) ? '<a href="' + urlOf(c.name) + '">' + c.name + '</a>' : c.name) + ' <span class="color-ref-rgb">RGB ' + c.rgb.join(', ') + '</span></h4><div class="color-ref-cells">' +
 swatches.map(([label, hex]) => '<div><span class="color-block" style="background:' + hex + '" aria-hidden="true"></span><span class="color-label">' + label + '</span><code>' + hex + '</code></div>').join('') +
 '</div><p class="color-ref-details">' + (confs.length ? 'Possible mix-ups – ' + confs.map(([t, xs]) => TNAME[t] + ': ' + xs.map((o) => o.name).join(', ')).join('; ') + '.' : 'No close mix-ups among the other named colors.') +
 ' Highest text contrast: ' + (cw >= cb ? 'white' : 'black') + ' (' + Math.max(cw, cb).toFixed(2) + ':1).</p></li>';
}).join('\n') + '</ul>').join('\n');

const index = {
  url: BASE, hub: 'tools', set: 'colors', setIndex: true, extra: true, kind: 'setpage', icon: 'picker', nav: 'Colors for Color Blindness',
  h1: 'Colors Through Color Blind Eyes: 139 Named Colors',
  title: 'Colors Through Color Blind Eyes – 139 Named Colors Simulated',
  description: 'Compare all 139 CSS named colors as simulated for protanopia, deuteranopia, tritanopia and achromatopsia, with possible mix-ups and text contrast.',
  card: 'All 139 CSS named colors, simulated for each type of color blindness.',
  intro: 'Compare any named color in its original form and as simulated for each main type of color blindness. Every entry lists the colors it can be confused with and the text color with the highest contrast.',
  updated: '2026-12-30',
  body: '<div class="ps" data-ps="csim" data-hex="#c2410c" data-name="Try any color (start: our orange)" data-cmp="#2e8b57"></div>' +
 '<p>Jump to a color family: ' + families.map(([f]) => '<a href="#family-' + slugify(f) + '">' + cap(f) + '</a>').join(' · ') + '</p>' +
 '<h2>Detailed color guides</h2><ul class="set-grid">' + retainedColors.map((c) => '<li>' + standaloneLink(c) + '</li>').join('') + '</ul>' +
 '<h2>How this chart works</h2><p>Each simulation uses the Machado, Oliveira and Fernandes (2009) model at full severity, the same one in our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a>. We compare colors with the CIE 1976 ΔE color difference: when two colors that look clearly different to typical vision (ΔE above 25) fall below ΔE 9 after simulation, we list them as possible mix-ups. Contrast figures use the WCAG 2 formula.</p>' +
 '<h2>How to use these colors in a design</h2><ul><li>Do not use color as the only way to communicate information. Add labels, icons, patterns or different line styles.</li><li>Pair colors that differ clearly in lightness, and check the pair with the <a href="/color-tools/contrast-checker">contrast checker</a>.</li><li>For a complete set of colors chosen to remain distinguishable, see our <a href="/color-tools/color-blind-safe-palettes">color blind safe palettes</a>.</li></ul>' +
 '<h2>All colors by family</h2>' + chart +
 '<p>Want to check your own color vision? Take our free ' + T + '. It is a screening tool, not a medical diagnosis; an optometrist or ophthalmologist can diagnose color vision deficiency.</p>' + DISCLAIM,
  scripts: ['/js/pset.mjs'],
  faq: [
    ['Which colors are hardest for color blind people?', 'For the common red-green types, reds, greens, oranges, browns and some yellows fall on the same confusion lines. Each entry in the chart lists the specific named colors that become nearly identical.'],
    ['Are these simulations exact?', 'No simulation shows exactly what one person sees, because severity varies. They are a good guide to which colors are likely to be confused.'],
    ['Can I use these colors in my designs?', 'Yes, they are standard CSS named colors. Check the contrast of text against its background and never rely on color alone to carry meaning.'],
  ],
  related: ['/color-tools/color-blindness-simulator', '/color-tools/contrast-checker', '/color-tests/pairs'],
};
export const colorPages = [index, ...members];
export const colorRedirects = C.filter((c) => !RETAINED.has(c.name)).map((c) => [urlOf(c.name), BASE + '#' + anchor(c)]);
export { urlOf as colorUrl };
