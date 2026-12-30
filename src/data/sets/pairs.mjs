// PAIRS set: color pairs that people with color vision deficiency commonly confuse. Numbers computed with cvd.mjs.
import { hexToRgb, simHex, dE, cr, sw, slugify, pick, T, TYPES, TNAME, TLONG, list, DISCLAIM } from './util.mjs';
import { rgbToLab } from '../../../public/js/cvd.mjs';

const BASE = '/color-tests/pairs';
// [name A, hex A, name B, hex B, real-life examples (plain facts about where the pair appears), practical cue]
const P = [
  ['Red', '#e8231c', 'Green', '#2e9e3a', 'traffic and rail signals, charger and router status LEDs (red = fault, green = OK), stock and finance charts, ripe versus unripe tomatoes and strawberries, and red/green team colors in sports and games', 'position (red is on top or on the left of most traffic signals), labels, and the icon or text next to an LED'],
  ['Dark Red', '#8b0000', 'Dark Green', '#006400', 'Christmas decorations, holly berries among leaves, school uniforms and football kits, and dark map lines for different routes', 'texture and context, plus asking someone or using a color-identifier app when it matters'],
  ['Red', '#d62828', 'Brown', '#8b4513', 'rare versus well-done meat, rust on metal, autumn leaves, wood stains and brown versus red hair', 'a food thermometer for meat (color is not a reliable doneness guide) and comparing items side by side in daylight'],
  ['Green', '#3c8d2f', 'Brown', '#8b5a2b', 'dead versus healthy grass and houseplants, khaki and olive clothing, camouflage, and moldy versus fresh food', 'checking texture and smell for food and plants, and clothing labels for color names'],
  ['Green', '#4caf50', 'Orange', '#ff8c00', 'battery and charging indicators, ripe versus unripe oranges and bananas, sports bibs and safety vests, and chart series in reports', 'brightness (orange is usually lighter for protans), shape icons and charge percentages'],
  ['Green', '#7cb342', 'Yellow', '#fdd835', 'traffic-light style status dashboards, tennis balls on grass, highlighter pens, and unripe versus ripe bananas', 'the lightness difference and text labels; yellow is usually lighter'],
  ['Red', '#e53935', 'Orange', '#fb8c00', 'warning versus caution labels, hot and warm zones on heat maps and weather maps, citrus fruit, and brake versus indicator lights', 'flashing pattern and position on vehicles, and legend values on heat maps'],
  ['Orange', '#ff9800', 'Yellow', '#ffeb3b', 'amber versus yellow warning lights, highlighters, school buses and taxis, and severity levels on dashboards', 'labels and the order of items in a legend'],
  ['Red', '#c62828', 'Black', '#111111', 'red text on dark backgrounds, red ink on black-and-red forms, laser pointers on dark screens, and red and black playing cards or checkers', 'card suit shapes, bold text or underline instead of red-only emphasis'],
  ['Blue', '#1e40af', 'Purple', '#6b21a8', 'hyperlinks versus visited links, purple and blue clothing, flower colors, and blue versus purple chart series', 'labels; protans and deutans see purple as blue because the red part of purple is weakened'],
  ['Pink', '#f48fb1', 'Gray', 'auto:deutan', 'pink versus gray clothing and towels, faded red stains, skin flush, and pastel chart colors', 'compare against a known white or gray reference'],
  ['Pink', '#ffc0cb', 'Turquoise', '#40e0d0', 'pastel UI themes, baby clothing, children\'s toys and swimming pool tiles', 'naming apps and labels; this pair falls on a protan and deutan confusion line'],
  ['Teal', '#008080', 'Gray', '#808080', 'map water versus land shading, teal accents in apps, scrubs and uniforms, and stone or slate colors', 'saturation cues and labels; for protans teal can look neutral gray'],
  ['Blue', '#1e88e5', 'Green', '#43a047', 'tritan confusion in bus and metro line maps, recycling bins, sports kits and blue versus green charts', 'line numbers and names on maps, and bin labels'],
  ['Yellow', '#fdd835', 'Pink', '#f8bbd0', 'tritan confusion with highlighters, sticky notes, baby clothes and pastel charts', 'labels; tritans can see yellow as pale pink'],
  ['Yellow', '#ffeb3b', 'Light Gray', '#d6d6d6', 'tritan confusion with highlighted text, caution tape against concrete, and pale yellow paper', 'contrast checks; for tritans yellow can lose most of its color'],
  ['Dark Green', '#1b5e20', 'Black', '#121212', 'dark green cars and clothing, chalkboards, dark green text on black, and forest areas on dark maps', 'lighting; look under a bright, neutral light'],
  ['Navy', '#000080', 'Black', '#111111', 'navy versus black socks, suits and school uniforms', 'daylight and labels; this is hard for many people with typical vision too, and harder with achromatopsia'],
  ['Pale Violet Red', '#db7093', 'Gray', '#808080', 'dusty pink and rose clothing, rose-colored status badges in apps, and flushed skin in photos', 'labels and color names; for protans and deutans this dusty pink can look neutral gray'],
  ['Orange', '#ef6c00', 'Brown', '#795548', 'fall colors, wood finishes, rust, and orange versus brown chart series', 'lightness: orange is usually lighter'],
  ['Lime', '#9ccc65', 'Yellow', '#ffee58', 'tennis balls, highlighters, neon safety clothing and fruit such as limes and lemons', 'labels and context'],
  ['Olive', '#808000', 'Brown', '#8b4513', 'military clothing, olive oil, khaki and brown leather goods', 'labels; both are dark, muddy tones of similar lightness, which merge in dim light'],
  ['Red', '#e53935', 'Pink', '#f48fb1', 'lipstick and nail polish shades, red versus pink roses, blush in photos, and pink versus red labels', 'lightness: pink is much lighter'],
  ['Red', '#d32f2f', 'Magenta', '#c2185b', 'brand colors, red versus magenta inks, berry colors and dashboard alerts', 'labels; for tritans both shift toward similar pinkish reds'],
  ['Lavender', '#e6e6fa', 'Lemon Chiffon', '#fffacd', 'pastel stationery and sticky notes, nursery paint colors and pale UI backgrounds', 'labels; for tritans pale lavender and pale yellow can look the same off-white'],
  ['Hot Pink', '#ff69b4', 'Dark Gray', '#a9a9a9', 'pink versus gray clothing, pink highlighter on gray paper and pink chart series', 'labels; for deutans hot pink can look like a neutral gray of the same lightness'],
  ['Gold', '#ffd700', 'Lime Green', '#32cd32', 'trophies and medals, ripe versus unripe fruit and gold versus green ribbons', 'reflections and labels'],
  ['Beige', '#f5f5dc', 'Pale Green', '#c8e6c9', 'paint swatches, bed linen, light walls and pale UI backgrounds', 'paint codes and labels'],
  ['Orange Red', '#ff4500', 'Olive', '#808000', 'warning orange versus olive drab equipment, autumn leaves and orange versus olive chart series', 'labels; for protans orange-red darkens and lines up with olive'],
  ['White', '#ffffff', 'Cream', '#fff8dc', 'tritan and age-related yellowing with paper, paint and white goods', 'comparing to a known white reference'],
  ['Brown', '#6d4c41', 'Dark Gray', '#555555', 'hair colors, shoes and belts, furniture and soil', 'labels and daylight'],
  ['Red', '#e53935', 'Dark Olive', '#5d6b2f', 'red versus olive or khaki clothing, red warning text on olive equipment, and red berries among dark foliage', 'brightness and labels; protans see red as much darker, so it lines up with dark olive'],
  ['Purple', '#6a1b9a', 'Navy', '#1a237e', 'school and sports uniforms, ink colors and evening clothing', 'labels and daylight'],
  ['Light Blue', '#90caf9', 'Lavender', '#d1c4e9', 'pastel clothing, nursery colors and calendar event colors', 'labels in calendars and naming apps'],
  ['Teal', '#00897b', 'Green', '#43a047', 'map and transit lines, hospital scrubs and chart series', 'line names and labels'],
  ['Orange', '#fb8c00', 'Pink', '#f06292', 'highlighters, sticky notes and charts', 'labels'],
  ['Yellow', '#fff176', 'Light Green', '#aed581', 'highlighters, sticky notes and fruit ripeness', 'lightness and labels'],
  ['Blue', '#1565c0', 'Black', '#111111', 'blue versus black pens and ink, dark clothing and dark-mode links', 'underlines on links and pen labels'],
  ['Dark Orange', '#ef6c00', 'Light Green', '#7cb342', 'in-game health bars and minimaps, spreadsheet conditional formatting and pass/fail indicators', 'icons (✓/✗) and numbers next to the color'],
  ['Cyan', '#00bcd4', 'White', '#ffffff', 'cyan text on white, water on maps and light UI accents', 'contrast checks; cyan on white has low contrast for everyone'],
];

const lab = (h) => rgbToLab(hexToRgb(h));
// 'auto:<type>' = the neutral gray that a viewer with that type is most likely to confuse with color A.
for (const row of P) if (row[3].startsWith('auto:')) {
  const t = row[3].slice(5); let best = null;
  for (let v = 16; v < 240; v++) { const g = '#' + v.toString(16).padStart(2, '0').repeat(3); const x = dE(simHex(row[1], t), simHex(g, t)); if (!best || x < best[0]) best = [x, g]; }
  row[3] = best[1];
}
function page([an, a, bn, b, ex, cue], i, all) {
  const slug = `${slugify(an)}-vs-${slugify(bn)}`, url = `${BASE}/${slug}`;
  const base = dE(a, b);
  const d = Object.fromEntries(TYPES.map((t) => [t, dE(simHex(a, t), simHex(b, t))]));
  const hard = TYPES.filter((t) => d[t] < 15 || d[t] < base * 0.35), worst = TYPES.slice(0, 3).sort((x, y) => d[x] - d[y])[0];
  const dl = lab(a)[0] - lab(b)[0], lighter = dl > 0 ? an : bn, contrast = cr(a, b);
  const level = (x, t) => (x < 10 ? 'very hard to tell apart' : x < 20 ? 'hard to tell apart' : x < 30 ? 'noticeably closer' : 'still distinct');
  const why = {
    protan: 'Protans have missing or shifted long-wavelength (red) cones. Colors that differ mainly in how much they stimulate those cones fall on the same "confusion line", and reds also look darker.',
    deutan: 'Deutans have missing or shifted medium-wavelength (green) cones. Colors along the deutan confusion line – greens, yellows, oranges, reds and browns of similar lightness – merge.',
    tritan: 'Tritans have missing or shifted short-wavelength (blue) cones, so blue–green and yellow–pink differences shrink. Tritan defects are rare and are often acquired with age or eye disease.',
    achroma: 'People with achromatopsia see no hue at all, only lightness, so any two colors of similar lightness look the same.',
  };
  const intro = pick(slug, [
    `${an} and ${bn} are one of the color pairs people with color vision deficiency most often mix up. Take the mini test, then see the pair through simulated protan, deutan, tritan and achromat eyes.`,
    `Can you tell ${an.toLowerCase()} from ${bn.toLowerCase()}? This quick side-by-side test shrinks the difference over five rounds, and the simulation shows why some people find this pair hard.`,
    `This page tests how well you separate ${an.toLowerCase()} and ${bn.toLowerCase()}, and explains which types of color blindness struggle with the pair and where it causes trouble in daily life.`,
  ]);
  const sibs = all.filter((q) => q !== all[i] && (q[0] === an || q[2] === bn || q[0] === bn || q[2] === an)).slice(0, 3).map((q) => `${BASE}/${slugify(q[0])}-vs-${slugify(q[2])}`);
  const fill = all.filter((_, j) => j !== i).map((q) => `${BASE}/${slugify(q[0])}-vs-${slugify(q[2])}`).filter((u) => !sibs.includes(u));
  const rel = [...sibs, ...fill.slice((i * 3) % fill.length).concat(fill)].filter((u, k, arr) => arr.indexOf(u) === k).slice(0, 4);
  const body = `<div class="ps" data-ps="pairtest" data-a="${a}" data-b="${b}" data-an="${an}" data-bn="${bn}"></div>
<h2>The two colors</h2>
<table class="facts"><tbody><tr><th>${an}</th><td>${sw(a)}<code>${a}</code></td></tr><tr><th>${bn}</th><td>${sw(b)}<code>${b}</code></td></tr>
<tr><th>Difference with typical vision</th><td>ΔE ${base.toFixed(1)} · contrast ${contrast.toFixed(2)}:1</td></tr></tbody></table>
<h2>Which types of color blindness struggle with ${an.toLowerCase()} and ${bn.toLowerCase()}</h2>
<table class="facts"><thead><tr><th>Vision type</th><td><strong>Simulated difference</strong></td></tr></thead><tbody>
${TYPES.map((t) => `<tr><th>${TLONG[t]}</th><td>${sw(simHex(a, t))}${sw(simHex(b, t))} ΔE ${d[t].toFixed(1)} – ${level(d[t])}</td></tr>`).join('\n')}
</tbody></table>
<p>${hard.length ? `In our simulation the pair becomes hard to separate for ${list(hard.map((t) => TNAME[t]))}.` : `No type brings this pair below our "hard" threshold at full severity, but it gets much closer for ${TNAME[worst]}, especially on dim screens or in poor light.`} ${why[worst]}${hard.includes('achroma') && worst !== 'achroma' ? ' ' + why.achroma : ''}</p>
<p>${Math.abs(dl) < 8 ? `The two colors have almost the same lightness (L* differs by ${Math.abs(dl).toFixed(0)}), which is why the pair is risky: once hue is lost, nothing is left to tell them apart.` : `${lighter} is lighter by about ${Math.abs(dl).toFixed(0)} L* units. That lightness gap is the most useful cue for anyone who struggles with the hue difference.`}</p>
<h2>Where this pair causes problems</h2>
<p>${an} and ${bn.toLowerCase()} show up in ${ex}.</p>
<h2>Tips for telling ${an.toLowerCase()} and ${bn.toLowerCase()} apart</h2>
<ul><li>Use ${cue}.</li><li>Good, even lighting helps: dim light and warm bulbs make both colors look more alike.</li><li>Phone camera apps that name colors can confirm a guess. Our <a href="/color-tools/color-picker">color picker</a> gives the name of any color you pick.</li><li>Designers: never let ${an.toLowerCase()} versus ${bn.toLowerCase()} be the only signal; add text, icons or patterns, and check the pair in our <a href="/color-tools/color-blindness-simulator">simulator</a>.</li></ul>
${an === 'Blue' && bn === 'Purple' ? '<p>See <a href="/color-tools/colors/purple">what purple looks like to color blind people</a> for a comparison of several shades of purple.</p>' : ''}
<p>The mini test above is a quick check for one pair. For a proper screening of red-green and blue-yellow color vision, take the full ${T}.</p>
${DISCLAIM}`;
  return {
    url, hub: 'tests', parent: BASE, set: 'pairs', kind: 'setpage', icon: 'redgreen', nav: `${an} vs ${bn}`, scripts: ['/js/pset.mjs'],
    h1: `${an} vs ${bn}: Color Blind Pair Test`,
    title: `${an} vs ${bn} Test – Can You Tell These Colors Apart?`,
    description: `Mini test: can you tell ${an.toLowerCase()} from ${bn.toLowerCase()}? See the pair simulated for protan, deutan, tritan and achromat vision (ΔE ${d[worst].toFixed(0)} for ${TNAME[worst]}) and learn why it is hard.`,
    card: `${hard.length ? 'Hard for ' + list(hard.map((t) => TNAME[t])) : 'Closer for ' + TNAME[worst]}`,
    intro, body, pair: [a, b],
    faq: [
      [`Why do color blind people confuse ${an.toLowerCase()} and ${bn.toLowerCase()}?`, `${why[worst]} In our simulation the difference shrinks from ΔE ${base.toFixed(0)} to ΔE ${d[worst].toFixed(0)} for ${TNAME[worst]}.`],
      [`Is this mini test a diagnosis?`, 'No. It checks one pair on your screen. Take the full color blind test for a broader screen and see an eye care professional for a diagnosis.'],
      [`How can I tell ${an.toLowerCase()} and ${bn.toLowerCase()} apart?`, `Use ${cue}.`],
    ],
    related: rel, relatedTitle: 'More color pair tests',
  };
}
const members = P.map(page);
const index = {
  url: BASE, hub: 'tests', set: 'pairs', setIndex: true, extra: true, kind: 'setpage', icon: 'redgreen', nav: 'Color Pair Tests',
  h1: 'Color Pair Tests: Can You Tell These Colors Apart?',
  title: 'Color Pair Tests – 40 Commonly Confused Color Combinations',
  description: '40 quick side-by-side tests for color pairs that color blind people often confuse, from red vs green to blue vs purple, with simulations and real-life tips.',
  card: '40 quick tests for commonly confused color pairs.',
  intro: 'Each pair test takes about 20 seconds: spot the odd tile as the difference shrinks, then see why the pair is hard for protan, deutan, tritan or achromat vision.',
  body: `<div class="ps" data-ps="pairtest" data-a="#e8231c" data-b="#2e9e3a" data-an="Red" data-bn="Green"></div>
<h2>All pair tests</h2><ul class="set-grid">${members.map((m) => `<li><a href="${m.url}">${sw(m.pair[0])}${sw(m.pair[1])}${m.nav}</a></li>`).join('')}</ul>
<h2>Why color pairs matter</h2><p>Most people with color blindness can still see many colors – what fails is telling particular pairs apart. Red and green are the best known, but everyday problems also come from brown and green, pink and gray, or blue and purple. Testing one pair at a time shows exactly which combinations need a second cue such as a label, pattern or difference in lightness. Designers can use the same pages to check whether a palette works for everyone.</p>
<h2>How the pair tests work</h2><p>Each round shows nine tiles. One tile is shifted toward the second color, and the shift gets smaller each round (100%, 60%, 40%, 25% and 15% of the full difference). Simulations use the Machado et al. (2009) model and differences are CIE 1976 ΔE. A pair test checks just one combination; the main ${T} screens your color vision as a whole.</p>${DISCLAIM}`,
  scripts: ['/js/pset.mjs'],
  faq: [['Which color pairs are hardest for color blind people?', 'For the common red-green types: red/green, green/brown, red/brown, green/orange and blue/purple. For the rare tritan type: blue/green and yellow/pink.'], ['Are pair tests accurate?', 'They are informal checks that depend on your screen. Use the full test and an eye exam for a reliable answer.'], ['Why does blue vs purple appear?', 'Purple mixes red and blue. With weak red cones the red part fades, so purple looks blue.']],
  related: ['/', '/color-tests/red-green-test', '/color-tools/colors'],
};
export const pairPages = [index, ...members];
