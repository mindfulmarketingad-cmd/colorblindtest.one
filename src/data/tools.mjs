import { hexToRgb, rgbToHex, simulateRgb, deltaE, contrastRatio } from '../../public/js/cvd.mjs';
import { MOTHERS, FATHERS, inherit } from '../../public/js/inherit.mjs';

// Reference table for the inheritance calculator, computed from the same function the widget uses.
const INHERIT_TABLE = `<table class="tbl"><thead><tr><th>Mother</th><th>Father</th><th>Each son color blind</th><th>Each daughter color blind</th><th>Each daughter a carrier</th></tr></thead><tbody>
${MOTHERS.flatMap(([m, ml]) => FATHERS.map(([f, fl]) => { const r = inherit(m, f); return `<tr><td>${ml}</td><td>${fl}</td><td>${r.sons.blind}%</td><td>${r.daughters.blind}%</td><td>${r.daughters.carrier}%</td></tr>`; })).join('')}
</tbody></table>`;

const T = '<a href="/">color blind test</a>';

// ---- Color blind safe palettes reference (/color-tools/color-blind-safe-palettes) ----------
// Hex codes as published by the palette authors (see PAL_SRC). Measurements below are computed
// at build time with the same code as the palette checker: Machado et al. (2009) full dichromacy
// simulation, then the smallest CIE76 color difference between any two colors in the palette.
const PAL_SRC = {
  okabe: ['Okabe & Ito – Color Universal Design (CUD): How to make figures and presentations that are friendly to colorblind people', 'https://jfly.uni-koeln.de/color/'],
  okabeHex: ['Wilke – colorblindr R package, palette_OkabeIto (hex values of the Okabe-Ito palette)', 'https://rdrr.io/github/clauswilke/colorblindr/src/R/palettes.R'],
  tol: ['Paul Tol – Colour schemes and templates (SRON technical note)', 'https://personal.sron.nl/~pault/'],
  mpl: ['Matplotlib – Choosing colormaps (tab10 and other built-in colormaps)', 'https://matplotlib.org/stable/users/explain/colors/colormaps.html'],
  machado: ['Machado, Oliveira & Fernandes (2009), "A Physiologically-based Model for Simulation of Color Vision Deficiency", IEEE TVCG', 'https://doi.org/10.1109/TVCG.2009.113'],
  nunez: ['Nuñez, Anderton & Renslow (2018), "Optimizing colormaps with consideration for color vision deficiency to enable accurate interpretation of scientific data", PLOS ONE', 'https://doi.org/10.1371/journal.pone.0199239'],
};
const SAFE_PALETTES = [
  { id: 'okabe-ito', name: 'Okabe-Ito (Color Universal Design)', by: 'Masataka Okabe and Kei Ito', use: 'A widely used color blind friendly palette for charts and figures. Eight colors, including black.',
    colors: [['Orange', '#E69F00'], ['Sky blue', '#56B4E9'], ['Bluish green', '#009E73'], ['Yellow', '#F0E442'], ['Blue', '#0072B2'], ['Vermilion', '#D55E00'], ['Reddish purple', '#CC79A7'], ['Black', '#000000']] },
  { id: 'tol-bright', name: 'Paul Tol bright', by: 'Paul Tol (SRON)', use: 'Tol\'s general-purpose qualitative scheme for lines and markers. Seven colors including grey.',
    colors: [['Blue', '#4477AA'], ['Cyan', '#66CCEE'], ['Green', '#228833'], ['Yellow', '#CCBB44'], ['Red', '#EE6677'], ['Purple', '#AA3377'], ['Grey', '#BBBBBB']] },
  { id: 'tol-high-contrast', name: 'Paul Tol high-contrast', by: 'Paul Tol (SRON)', use: 'Three colors plus white and black with large lightness steps, for when only a few categories are needed or a chart may be printed in greyscale.',
    colors: [['White', '#FFFFFF'], ['Yellow', '#DDAA33'], ['Red', '#BB5566'], ['Blue', '#004488'], ['Black', '#000000']] },
  { id: 'tol-vibrant', name: 'Paul Tol vibrant', by: 'Paul Tol (SRON)', use: 'An alternative to the bright scheme with stronger colors. Seven colors including grey.',
    colors: [['Orange', '#EE7733'], ['Blue', '#0077BB'], ['Cyan', '#33BBEE'], ['Magenta', '#EE3377'], ['Red', '#CC3311'], ['Teal', '#009988'], ['Grey', '#BBBBBB']] },
  { id: 'tol-muted', name: 'Paul Tol muted', by: 'Paul Tol (SRON)', use: 'Nine softer colors for charts that need more categories. Tol suggests pale grey (#DDDDDD) for missing data.',
    colors: [['Rose', '#CC6677'], ['Indigo', '#332288'], ['Sand', '#DDCC77'], ['Green', '#117733'], ['Cyan', '#88CCEE'], ['Wine', '#882255'], ['Teal', '#44AA99'], ['Olive', '#999933'], ['Purple', '#AA4499']] },
  { id: 'tol-light', name: 'Paul Tol light', by: 'Paul Tol (SRON)', use: 'Nine pale colors for filling areas that carry text labels, such as table cells or map regions, rather than for thin lines.',
    colors: [['Light blue', '#77AADD'], ['Orange', '#EE8866'], ['Light yellow', '#EEDD88'], ['Pink', '#FFAABB'], ['Light cyan', '#99DDFF'], ['Mint', '#44BB99'], ['Pear', '#BBCC33'], ['Olive', '#AAAA00'], ['Pale grey', '#DDDDDD']] },
];
const BASELINE = { id: 'tab10', name: 'Matplotlib tab10 (a common default, for comparison)', use: 'The default color cycle in Matplotlib, included as a baseline. It is not one of the color blind safe palettes above.', colors: [['Blue', '#1F77B4'], ['Orange', '#FF7F0E'], ['Green', '#2CA02C'], ['Red', '#D62728'], ['Purple', '#9467BD'], ['Brown', '#8C564B'], ['Pink', '#E377C2'], ['Grey', '#7F7F7F'], ['Olive', '#BCBD22'], ['Cyan', '#17BECF']] };
const SIM = [['normal', 'Typical'], ['protan', 'Protanopia'], ['deutan', 'Deuteranopia'], ['tritan', 'Tritanopia']];
const minPair = (pal, type) => {
  const rgb = pal.colors.map(([n, h]) => [n, type === 'normal' ? hexToRgb(h) : simulateRgb(hexToRgb(h), type)]);
  let best = [Infinity, '', ''];
  for (let i = 0; i < rgb.length; i++) for (let j = i + 1; j < rgb.length; j++) { const d = deltaE(rgb[i][1], rgb[j][1]); if (d < best[0]) best = [d, rgb[i][0], rgb[j][0]]; }
  return best;
};
const ink = (rgb) => (contrastRatio(rgb, [0, 0, 0]) > contrastRatio(rgb, [255, 255, 255]) ? '#000' : '#fff');
const swatchRow = (pal, type) => `<div class="swatches">${pal.colors.map(([n, h]) => { const c = type === 'normal' ? hexToRgb(h) : simulateRgb(hexToRgb(h), type); return `<span style="background:${rgbToHex(c)};color:${ink(c)}" title="${n}">${type === 'normal' ? h : '&nbsp;'}</span>`; }).join('')}</div>`;
const checkerLink = (pal) => `/color-tools/color-blind-palette-checker?colors=${pal.colors.map(([, h]) => h.slice(1)).join(',')}`;
const fmt = (d) => d.toFixed(1);
const HC_GREY = minPair(SAFE_PALETTES[2], 'achroma')[0];
const PAL_ROWS = [...SAFE_PALETTES, BASELINE].map((p) => ({ p, worst: SIM.slice(1).map(([t]) => minPair(p, t)) }));
const PALETTE_WIDGET = `<div class="t-card"><h2>How far apart each palette stays</h2>
<p class="small">Smallest color difference (CIE76 ΔE) between any two colors in the palette, after simulating full dichromacy. Higher is better; our <a href="/color-tools/color-blind-palette-checker">palette checker</a> flags pairs under 11.</p>
<table class="tbl"><thead><tr><th>Palette</th><th>Colors</th><th>Protanopia</th><th>Deuteranopia</th><th>Tritanopia</th></tr></thead><tbody>
${PAL_ROWS.map(({ p, worst }) => `<tr><th scope="row"><a href="#${p.id}">${p.name}</a></th><td>${p.colors.length}</td>${worst.map(([d]) => `<td${d < 11 ? ' class="fail"' : ''}>${fmt(d)}</td>`).join('')}</tr>`).join('')}
</tbody></table>
<p class="small muted">Measured on December 12, 2026 with the Machado, Oliveira and Fernandes (2009) simulation used across this site. Real color vision varies, and milder anomalous trichromacy keeps colors further apart than these full-dichromacy figures.</p></div>`;
const palSection = ({ p, worst }) => {
  const hexes = p.colors.map(([, h]) => h).join(', ');
  const tight = SIM.slice(1).map(([t, l], i) => [l, worst[i]]).sort((a, b) => a[1][0] - b[1][0])[0];
  return `<h2 id="${p.id}">${p.name}</h2>
<p>${p.use ? `${p.use} ` : ''}${p.by ? `Published by ${p.by}.` : ''}</p>
<table class="tbl pal-tbl"><tbody>${SIM.map(([t, l]) => `<tr><th scope="row">${l}</th><td>${swatchRow(p, t)}</td></tr>`).join('')}</tbody></table>
<p class="small"><strong>Hex codes:</strong> <code>${hexes}</code></p>
<p class="small"><strong>Closest pair:</strong> ${tight[1][1].toLowerCase()} and ${tight[1][2].toLowerCase()} under ${tight[0].toLowerCase()} (ΔE ${fmt(tight[1][0])}).</p>
<p class="tool-row"><button class="btn btn-outline" type="button" data-copy="${hexes}">Copy hex codes</button> <a class="btn btn-outline" href="${checkerLink(p)}">Check this palette</a></p>`;
};
const PALETTE_BODY = `<h2>Summary</h2>
<ul><li><strong>Best all-round choice:</strong> Okabe-Ito or Tol bright. Neither has two colors closer than ΔE ${fmt(Math.min(...PAL_ROWS.slice(0, 2).flatMap((r) => r.worst.map((w) => w[0]))))} in any of the three simulations.</li>
<li><strong>Fewest colors, most contrast:</strong> Tol high-contrast. Its colors stay at least ΔE ${fmt(HC_GREY)} apart even in our greyscale simulation, so it also survives black-and-white printing.</li>
<li><strong>Many categories:</strong> Tol muted, with nine colors.</li>
<li><strong>Backgrounds and cells:</strong> Tol light, which has the closest pairs of the six and works best with text labels.</li>
<li><strong>For comparison:</strong> the common default tab10 palette has pairs that drop to ΔE ${fmt(PAL_ROWS.at(-1).worst[0][0])} under protanopia and ${fmt(PAL_ROWS.at(-1).worst[1][0])} under deuteranopia, which is why red-green color blind readers struggle with many default charts.</li></ul>
<p>Swatches below show each palette as it looks to typical vision and, approximately, with protanopia, deuteranopia and tritanopia, using the same simulation as our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a>.</p>
${PAL_ROWS.map(palSection).join('\n')}
<h2>How to use these palettes well</h2>
<ul><li><strong>Still label everything.</strong> WCAG 2.2 asks that color is not the only way information is shown. Direct labels, markers and line styles help everyone; see <a href="/blog/designing-for-color-blindness">designing for color blindness</a>.</li><li><strong>Use as few colors as you can.</strong> Every palette here gets harder to read as you add categories. Group or label small series instead of giving each one its own color.</li><li><strong>Check text contrast separately.</strong> A palette that stays distinct for color blind viewers can still fail contrast for text. Use the <a href="/color-tools/contrast-checker">contrast checker</a>.</li><li><strong>For heat maps, use a sequential map.</strong> These are categorical palettes. For continuous data, a colormap that steps evenly in lightness, such as cividis (designed by Nuñez, Anderton and Renslow for viewers with and without color vision deficiency) or viridis, works better than a rainbow.</li></ul>
<h2>How we measured</h2>
<p>For each palette we converted every color with the Machado, Oliveira and Fernandes (2009) model for full protanopia, deuteranopia and tritanopia, then measured the CIE76 color difference (ΔE) between every pair of colors and kept the smallest. Our checker uses 11 as a practical floor for small chart elements; that is our rule of thumb, not a formal standard. Numbers are rounded to one decimal place and recalculated whenever this page is rebuilt. You can reproduce any row in our <a href="/color-tools/color-blind-palette-checker">palette checker</a>. To cite this page, link to it by name.</p>
<p>Not sure how you see these colors yourself? Take our free ${T}.</p>`;
const local = '<p class="note">Everything runs in your browser. Images and colors you use are never uploaded.</p>';

export const toolPages = [
  {
    url: '/color-tools', hub: 'tools', kind: 'hub', icon: 'tools', nav: 'Color Tools',
    h1: 'Color Tools: Picker, Simulator, Mixer, Wheel and More',
    title: 'Color Tools – Free Color Picker, Color Blindness Simulator & More',
    description: 'Free color tools: color picker, color blindness simulator, color mixer, color wheel, full-screen colors, contrast and palette checkers, hex to RGB.',
    intro: 'Free tools for designers, teachers, parents and anyone curious about color. Several of them show how colors look to people with color blindness.',
    body: `<h2>Tools built with color blindness in mind</h2>
<p>The <a href="/color-tools/color-blindness-simulator">color blindness simulator</a> uses published simulation matrices to show how an image looks with protanopia, deuteranopia or tritanopia. The <a href="/color-tools/color-wheel">color wheel</a> and <a href="/color-tools/color-blind-palette-checker">palette checker</a> preview every palette for color blind viewers, and the <a href="/color-tools/contrast-checker">contrast checker</a> tests text against WCAG 2.2. Not sure about your own color vision? Take the free ${T}.</p>
${local}`,
    faq: [
      ['Are these tools free?', 'Yes. They are free, need no account and run entirely in your browser.'],
      ['How accurate is the color blindness simulator?', 'It uses the Machado, Oliveira and Fernandes (2009) model, a widely used method. Real experiences vary from person to person.'],
    ],
  },
  {
    url: '/color-tools/color-picker', hub: 'tools', kind: 'tool', icon: 'picker', nav: 'Color Picker',
    h1: 'Color Picker (with Color Names and Image Eyedropper)',
    title: 'Color Picker – Pick Colors, Get HEX, RGB, HSL and Color Names',
    description: 'Free online color picker: choose a color or pick one from your own image, then get its HEX, RGB and HSL values and the nearest color name.',
    card: 'Pick from a palette or an image and get HEX, RGB, HSL and the color name.',
    intro: 'Choose a color, type a hex code, or upload a photo and tap anywhere on it. You get the codes plus the nearest named color – handy if you are color blind and want to know what a color is called.',
    widget: '<div class="tool-mount" data-tool="namer"></div>', scripts: ['/js/tools.mjs'],
    body: `<h2>How it names colors</h2>
<p>The picker converts your color to the CIELAB color space and finds the closest of the 148 named colors in the CSS Color specification, measured by color difference (ΔE). If the difference is under 2, it is effectively an exact match. Color names are a practical aid: the National Eye Institute notes that apps which identify colors from photos can help people with color vision deficiency.</p>
<h2>Uses</h2>
<ul><li>Check a clothing or paint color from a photo.</li><li>Grab exact HEX codes for design work.</li><li>Pair with the <a href="/color-tools/color-mixer">color mixer</a> or <a href="/color-tools/color-wheel">color wheel</a> to build palettes.</li></ul>
<p>Wondering whether you see colors normally? Take our ${T}.</p>
<h2>Naming a color is separate from filtering one</h2>
<p>This picker works whether or not you own glasses. If you already know you have mild to moderate red-green deficiency and you also want to try a lighter indoor lens for rooms and screens, EnChroma’s Eton listing includes an Indoor Universal option as well as outdoor lenses. The lens does not name colors for you, it is not for a color vision exam, and it is not a cure.</p>
{{disclosure}}
{{product:enchroma-eton}}
${local}`,
    faq: [['Can I pick a color from a screenshot?', 'Yes. Upload the image, then tap or click the pixel you want.']],
    related: ['/color-tools/hex-to-rgb', '/blog/designing-for-color-blindness', '/color-tests/color-personality-test'],
  },
  {
    url: '/color-tools/color-blindness-simulator', hub: 'tools', kind: 'tool', icon: 'simulator', nav: 'Color Blindness Simulator',
    h1: 'Color Blindness Simulator (Upload an Image)',
    title: 'Color Blindness Simulator – See Images as Color Blind People Do',
    description: 'Upload any image and see it with protanopia, deuteranopia, tritanopia or achromatopsia. Adjustable severity, private and free.',
    card: 'Upload an image and see it with protanopia, deuteranopia or tritanopia.',
    intro: 'Upload a photo, chart or design and view it side by side as someone with protanopia, deuteranopia, tritanopia or achromatopsia might see it. Use the severity slider for milder, anomalous types.',
    widget: '<div class="tool-mount" data-tool="simulator"></div>', scripts: ['/js/tools.mjs'],
    body: `<h2>How the simulation works</h2>
<p>Each pixel is converted from sRGB to linear light and multiplied by a 3×3 matrix from the physiologically based model of Machado, Oliveira and Fernandes (2009). Their matrices model what happens when one cone type is missing (dichromacy). For milder anomalous trichromacy, the slider blends between normal and full simulation – an approximation, but a useful one. Achromatopsia is simulated with luminance only.</p>
<h2>What to look for</h2>
<ul><li><strong>Protanopia and deuteranopia</strong> – reds, greens, oranges and browns collapse toward olive and yellow-brown; protanopia also darkens reds.</li><li><strong>Tritanopia</strong> – blues and greens merge, and yellows shift toward pink.</li></ul>
<p>Colour Blind Awareness stresses that red-green color blind people do not just "swap" red and green: any colors containing red or green can be confused, such as blue and purple. Read <a href="/blog/types-of-color-blindness">types of color blindness</a> or take our ${T}.</p>
<h2>Simulation is not what glasses do</h2>
<p>This tool removes a cone signal in software so you can preview a picture. Color blind glasses are physical filters for a person who already has a deficiency, and they do not make a design accessible to everyone else. If you have mild to moderate red-green deficiency and want an outdoor lens for the real world, rather than a simulation, this is one listing we checked.</p>
{{disclosure}}
{{product:enchroma-california}}
${local}`,
    faq: [
      ['Is my image uploaded?', 'No. The image is processed on your device and never leaves your browser.'],
      ['Is this exactly what color blind people see?', 'No simulation is exact; color perception varies. It is a good guide for design and for understanding common confusions.'],
    ],
    related: ['/blog/red-green-color-blindness', '/color-blind-glasses/best-color-blind-glasses', '/color-tests/ishihara-test'],
  },
  {
    url: '/color-tools/color-mixer', hub: 'tools', kind: 'tool', icon: 'mixer', nav: 'Color Mixer',
    h1: 'Color Mixer (Paint and Light)',
    title: 'Color Mixer – Mix Colors Online Like Paint or Light',
    description: 'Mix up to six colors in any ratio. Switch between paint (subtractive) and light (additive) mixing and get the HEX and RGB result.',
    card: 'Blend colors in any ratio as paint or as light.',
    intro: 'Pick two or more colors, set the parts of each, and see the mix. Paint mode trends blue + yellow toward green; light mode makes red + green look yellow.',
    widget: '<div class="tool-mount" data-tool="mixer"></div>', scripts: ['/js/tools.mjs'],
    body: `<h2>Paint vs light</h2>
<p><strong>Additive mixing</strong> is how screens and stage lights work: adding red, green and blue light together makes white. <strong>Subtractive mixing</strong> is how pigments work: each paint absorbs some wavelengths, so mixing paints removes light and tends to darken. Our paint mode uses a weighted geometric mean of each color's reflectance per channel, a simple approximation of how pigments combine. Real paints vary.</p>
<h2>Mixing and color blindness</h2>
<p>Mixes of red and green often look similar to people with red-green color blindness. Try a mix, then paste its HEX code into the <a href="/color-tools/color-blindness-simulator">simulator</a> or <a href="/color-tools/color-blind-palette-checker">palette checker</a>. Curious about your own vision? Take the ${T}.</p>${local}`,
    faq: [['Why does red + green make brown in paint mode but yellow in light mode?', 'Pigments subtract light while light sources add it, so the same two colors mix very differently.']],
    related: ['/color-tools/color-wheel', '/color-tools/color-picker', '/blog/designing-for-color-blindness'],
  },
  {
    url: '/color-tools/color-wheel', hub: 'tools', kind: 'tool', icon: 'wheel', nav: 'Color Wheel',
    h1: 'Color Wheel (Harmonies with Color Blind Preview)',
    title: 'Color Wheel – Complementary, Triadic & Analogous Colors Online',
    description: 'Interactive color wheel: pick a hue and get complementary, analogous, triadic, split-complementary and tetradic palettes, previewed for color blindness.',
    card: 'Build harmonies on an interactive wheel with a color blind preview.',
    intro: 'Tap the wheel to choose a base hue, pick a harmony, and get a palette – plus how that palette looks with protanopia, deuteranopia and tritanopia.',
    widget: '<div class="tool-mount" data-tool="wheel"></div>', scripts: ['/js/tools.mjs'],
    body: `<h2>Color harmonies</h2>
<ul><li><strong>Complementary</strong> – opposite hues (180° apart). High contrast.</li><li><strong>Analogous</strong> – neighbors within ±30°. Calm and cohesive.</li><li><strong>Triadic</strong> – three hues 120° apart. Balanced and lively.</li><li><strong>Split-complementary</strong> – a hue plus the two neighbors of its complement.</li><li><strong>Tetradic</strong> – four hues 90° apart.</li></ul>
<p>A palette that looks perfect to you may not work for the roughly 1 in 12 men with color vision deficiency (National Eye Institute). The preview rows show where palette colors collapse together. Pair the wheel with the <a href="/color-tools/contrast-checker">contrast checker</a>, and read <a href="/blog/designing-for-color-blindness">designing for color blindness</a>. Test your own vision with our ${T}.</p>${local}`,
    faq: [['Which harmony is most color-blind friendly?', 'Palettes that vary in lightness as well as hue hold up best. Blue/orange complementary pairs usually survive red-green simulation well.']],
    related: ['/color-tools/color-blind-palette-checker', '/color-tests/farnsworth-d100-hue-test', '/blog/designing-for-color-blindness'],
  },
  {
    url: '/color-tools/colors-screen', hub: 'tools', kind: 'tool', icon: 'screen', nav: 'Colors Screen',
    h1: 'Colors Screen (Full-Screen Solid Color)',
    title: 'Colors Screen – Full-Screen White, Black, Red, Green & Blue Screen',
    description: 'Fill your screen with a solid color: white, black, red, green, blue or any custom color. For dead pixel checks, cleaning or a soft light.',
    card: 'Fill your whole screen with a solid color, in one tap.',
    intro: 'Choose a color and go full screen. Tap or use the arrow keys to cycle through colors; press Esc to exit.',
    widget: '<div class="tool-mount" data-tool="screen"></div>', scripts: ['/js/tools.mjs'],
    body: `<h2>Uses for a solid color screen</h2>
<ul><li><strong>Dead or stuck pixels</strong> – cycle through black, white, red, green and blue and look for dots that do not change.</li><li><strong>Screen cleaning</strong> – black shows dust and smudges clearly.</li><li><strong>Soft light</strong> – white or warm white makes a simple fill light for video calls.</li><li><strong>Checking color filters</strong> – before you take our ${T}, a white screen makes it easy to spot a yellow night-mode tint.</li></ul>
<p class="note"><strong>Photosensitivity warning:</strong> the auto-cycle option changes colors every 3 seconds. Avoid it if flashing colors affect you.</p>`,
    faq: [['How do I exit full screen?', 'Press Esc on a keyboard, or use your browser or phone\'s back gesture.']],
    related: ['/color-tests/reaction-time-test', '/color-tools/color-picker', '/blog/how-does-an-online-color-blind-test-work'],
  },
  {
    url: '/color-tools/contrast-checker', hub: 'tools', kind: 'tool', icon: 'contrast', nav: 'Contrast Checker', extra: true,
    h1: 'Color Contrast Checker (WCAG 2.2 + Color Blind View)',
    title: 'Color Contrast Checker – WCAG 2.2 AA/AAA with Color Blind Preview',
    description: 'Check text and background contrast against WCAG 2.2 AA and AAA, and preview the pair with protanopia, deuteranopia, tritanopia and achromatopsia.',
    card: 'WCAG AA/AAA contrast plus how the pair looks to color blind users.',
    intro: 'Enter a text color and a background color to get the WCAG contrast ratio and a color blind preview.',
    widget: '<div class="tool-mount" data-tool="contrast"></div>', scripts: ['/js/tools.mjs'],
    body: `<h2>WCAG contrast requirements</h2>
<p>WCAG 2.2 success criterion 1.4.3 asks for a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text (AA); 1.4.6 raises that to 7:1 and 4.5:1 (AAA). Non-text UI components and graphics need 3:1 (1.4.11). WCAG also says color must not be the only way information is conveyed (1.4.1) – which is exactly the problem color blind users run into.</p>
<p>Use this tool with the <a href="/color-tools/color-blind-palette-checker">palette checker</a> and read <a href="/blog/designing-for-color-blindness">designing for color blindness</a>. Check your own vision with our ${T}.</p>
<h2>Do not rely on glasses to pass contrast</h2>
<p>A passing ratio has to work for the reader as they are, including people who will never wear color blind glasses. Glasses are a personal aid for some people with mild to moderate red-green deficiency, not a way to skip the ratio. Indoor lenses are the ones made for screens; this listing offers an indoor option among others.</p>
{{disclosure}}
{{product:enchroma-eton}}
${local}`,
    faq: [['Does high contrast guarantee color blind accessibility?', 'It helps a lot, but also avoid relying on color alone: add labels, icons or patterns.']],
    related: ['/blog/designing-for-color-blindness', '/color-tools/color-wheel', '/accessibility'],
  },
  {
    url: '/color-tools/color-blind-palette-checker', hub: 'tools', kind: 'tool', icon: 'palette', nav: 'Color Blind Palette Checker', extra: true,
    h1: 'Color Blind Safe Palette Checker',
    title: 'Color Blind Palette Checker – Is Your Palette Color Blind Safe?',
    description: 'Paste up to 10 hex colors to see your palette with protanopia, deuteranopia, tritanopia and achromatopsia, with too-similar pairs flagged and a link you can share.',
    card: 'Paste a palette and see which colors collapse for color blind viewers.',
    intro: 'Paste a palette of 2–10 colors. We simulate each type of color blindness and flag pairs that become hard to tell apart. Copy the link to share the result.',
    widget: '<div class="tool-mount" data-tool="palette"></div>', scripts: ['/js/tools.mjs'],
    body: `<h2>How pairs are flagged</h2>
<p>After simulation, every pair of colors is compared in CIELAB. Pairs with a color difference (ΔE76) under 11 are flagged as too similar. That threshold is our practical rule of thumb for small chart elements, not a formal standard; larger areas can get away with less. Make palettes more robust by varying lightness, not just hue, and by adding labels or patterns.</p>
<h2>Share a palette check</h2>
<p>After you check a palette, the page address updates to include its colors, for example <code>?colors=E69F00,56B4E9,009E73</code>. Use <strong>Copy link to this palette</strong> to send a teammate or client the exact check, or link to it from a style guide. Need a starting point? Our <a href="/color-tools/color-blind-safe-palettes">color blind safe palettes</a> page lists six published palettes with hex codes and a one-click check for each.</p>
<p>Try building palettes on the <a href="/color-tools/color-wheel">color wheel</a>, then test them here. Read <a href="/blog/designing-for-color-blindness">designing for color blindness</a>, or take our ${T}. The query “color blind accessibility checker” is this kind of check: pairs that stay distinct, plus labels, not a filter on the visitor.</p>
<h2>A lens does not repair a palette</h2>
<p>If two colors collapse in the simulation, fix the palette. Glasses change one wearer’s view and leave everyone else with the original colors. For your own screen, if you have mild to moderate red-green deficiency, an indoor lens is a separate personal choice.</p>
{{disclosure}}
{{product:enchroma-eton}}
${local}`,
    faq: [['What is a color blind safe palette?', 'One where every color stays distinguishable under common color vision deficiencies, usually by combining hue and lightness differences.']],
    related: ['/blog/designing-for-color-blindness', '/color-tools/color-blindness-simulator', '/color-tools/contrast-checker'],
  },
  {
    url: '/color-tools/color-blind-safe-palettes', hub: 'tools', kind: 'tool', icon: 'palette', nav: 'Color Blind Safe Palettes', updated: '2026-12-12',
    h1: 'Color Blind Safe Palettes: 6 Tested Palettes With Hex Codes',
    title: 'Color Blind Safe Palettes – 6 Tested Color Palettes With Hex Codes',
    description: 'Six published color blind friendly palettes (Okabe-Ito and Paul Tol) with hex codes, simulated protan, deutan and tritan views, and how far apart each palette stays.',
    card: 'Okabe-Ito and Paul Tol palettes with hex codes, tested under color blindness simulation.',
    intro: 'Six published palettes designed for color vision deficiency, with copy-ready hex codes. We ran each one through the same simulation as our palette checker and measured how close its two most similar colors get. For red-green color blindness, all six keep their colors far more distinct than a common default chart palette.',
    widget: PALETTE_WIDGET, scripts: ['/js/tools.mjs'],
    body: PALETTE_BODY,
    faq: [
      ['What is the best color blind friendly palette?', 'For most charts, the Okabe-Ito palette or Paul Tol\'s bright palette. Both were designed for color vision deficiency, and in our simulation neither has two colors closer than a ΔE of about 13. Use Tol\'s high-contrast palette when you need only three colors or the chart may be printed in greyscale.'],
      ['What are the Okabe-Ito hex codes?', 'Orange #E69F00, sky blue #56B4E9, bluish green #009E73, yellow #F0E442, blue #0072B2, vermilion #D55E00, reddish purple #CC79A7 and black #000000. Some software packages use grey #999999 in place of black.'],
      ['Are these palettes safe for every type of color blindness?', 'They are designed for the common red-green types and also hold up in our blue-yellow (tritan) simulation, but no palette works for total color blindness, where only lightness is left. Always add labels, patterns or direct annotations.'],
    ],
    sources: [PAL_SRC.okabe, PAL_SRC.okabeHex, PAL_SRC.tol, PAL_SRC.mpl, PAL_SRC.machado, PAL_SRC.nunez],
    related: ['/color-tools/color-blind-palette-checker', '/blog/designing-for-color-blindness', '/color-tools/color-blindness-simulator'],
  },
  {
    url: '/color-tools/color-blindness-inheritance-calculator', hub: 'tools', kind: 'tool', icon: 'dna', nav: 'Color Blindness Inheritance Calculator', published: '2026-12-13', updated: '2026-12-13',
    h1: 'Color Blindness Inheritance Calculator (With Punnett Square)',
    title: 'Color Blindness Inheritance Calculator – Odds for Sons and Daughters',
    description: 'Free red-green color blindness inheritance calculator. Pick each parent\'s color vision to see the chance for each son and daughter, with the Punnett square and a table of every combination.',
    card: 'Pick each parent\'s color vision and see the odds for sons and daughters, with the Punnett square.',
    intro: 'Choose the biological mother\'s and father\'s color vision to see the chance that each son or daughter will be red-green color blind or a carrier. The calculator follows the X-linked pattern described by MedlinePlus Genetics and shows the Punnett square behind each answer.',
    widget: '<div class="tool-mount" data-inherit></div><noscript><p>Turn on JavaScript to use the calculator. The table below lists every combination.</p></noscript>', scripts: ['/js/inherit.mjs'],
    body: `<h2>Every combination at a glance</h2>
<p>Red-green color blindness is passed on through the X chromosome, so the odds depend on each parent and differ for sons and daughters. This table lists all six combinations the calculator covers. Each figure is the chance for one child; it resets with every pregnancy.</p>
${INHERIT_TABLE}
<p class="small">"Carrier" means one altered copy of the gene with typical color vision on standard tests. Figures follow the X-linked inheritance pattern described by MedlinePlus Genetics.</p>
<h2>How to use the calculator</h2>
<ol><li>Pick the biological mother's status. A woman whose father has red-green color blindness inherits his X chromosome, so she carries the gene even if her own color vision is typical.</li><li>Pick the biological father's status.</li><li>Read the chances for each son and each daughter, then the Punnett square that produces them. Use "Copy link to this result" to share the exact combination.</li></ol>
<h2>Why sons and daughters differ</h2>
<p>MedlinePlus Genetics explains that the OPN1LW and OPN1MW genes, which cause red-green color blindness when altered, sit on the X chromosome. A son gets his only X from his mother and a Y from his father, so one altered copy from her is enough. MedlinePlus notes that fathers cannot pass X-linked traits to their sons. A daughter gets an X from each parent and needs two altered copies to be color blind, which is why far more men than women are affected. For the full explanation, read <a href="/blog/is-color-blindness-genetic">is color blindness genetic?</a></p>
<h2>What the calculator does not cover</h2>
<ul><li><strong>Blue-yellow (tritan) color blindness</strong> comes from the OPN1SW gene on chromosome 7 and is autosomal dominant, so it affects men and women equally. See <a href="/blog/tritanopia-blue-yellow-color-blindness">tritanopia and tritanomaly</a>.</li><li><strong>Achromatopsia</strong> (total color blindness) is autosomal recessive. See <a href="/blog/achromatopsia">achromatopsia</a>.</li><li><strong>Acquired color vision loss</strong> from eye disease, medicines or injury is not inherited at all.</li><li><strong>Mixed red-green types.</strong> The calculator treats red-green color blindness as one condition. If the parents have different red-green types, or a carrier's status is unknown, a genetic counselor can explain what applies to your family.</li></ul>
<p>These are probabilities, not a diagnosis. To check a child's color vision, start with our <a href="/blog/color-blind-test-for-kids">color blind test for kids</a> or the main ${T}, then see an eye care professional to confirm the result.</p>`,
    faq: [
      ['Can a color blind father have a color blind son?', 'Not by passing it on himself. Fathers give sons a Y chromosome, and MedlinePlus notes that fathers cannot pass X-linked traits to their sons. A son can still be color blind if his mother carries the gene.'],
      ['Can two parents with normal color vision have a color blind child?', 'Yes. If the mother is a carrier, each son has a 50% chance of red-green color blindness. Daughters will not be color blind, but each has a 50% chance of being a carrier.'],
      ['When can a daughter be red-green color blind?', 'Only when she inherits an altered X from both parents. That means the father is red-green color blind and the mother is a carrier or color blind herself.'],
    ],
    sources: ['medlineCvd', 'medlineInherit', 'medlineSexLinked', 'medlineSw'],
    related: ['/blog/is-color-blindness-genetic', '/blog/can-women-be-color-blind', '/blog/color-blind-test-for-kids'],
  },
  {
    url: '/color-tools/hex-to-rgb', hub: 'tools', kind: 'tool', icon: 'hex', nav: 'HEX to RGB Converter', extra: true,
    h1: 'HEX to RGB Converter (and RGB to HEX)',
    title: 'HEX to RGB Converter – Convert HEX, RGB and HSL Colors',
    description: 'Convert HEX color codes to RGB and HSL, or RGB back to HEX, instantly. Includes contrast against white and black.',
    card: 'Convert between HEX, RGB and HSL instantly.',
    intro: 'Type a HEX code or RGB values and the other formats update instantly.',
    widget: '<div class="tool-mount" data-tool="converter"></div>', scripts: ['/js/tools.mjs'],
    body: `<h2>How HEX codes work</h2>
<p>A HEX color like <code>#1F77B4</code> is three pairs of hexadecimal digits for red, green and blue, each from 00 to FF (0–255). So <code>1F</code> = 31, <code>77</code> = 119 and <code>B4</code> = 180, giving rgb(31, 119, 180). Three-digit shorthand like <code>#0AF</code> doubles each digit: <code>#00AAFF</code>.</p>
<p>Need the name of a color? Use the <a href="/color-tools/color-picker">color picker</a>. Checking accessibility? Try the <a href="/color-tools/contrast-checker">contrast checker</a>. Test your color vision with our ${T}.</p>${local}`,
    faq: [['What is HSL?', 'Hue (0–360°), saturation and lightness (percentages). It is often easier to adjust than RGB.']],
    related: ['/color-tools/color-picker', '/color-tools/contrast-checker', '/blog/designing-for-color-blindness'],
  },
];
