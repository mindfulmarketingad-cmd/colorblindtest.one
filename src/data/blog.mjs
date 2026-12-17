import { newPosts, DEEP, EXTRA_SOURCES } from './blog-extra.mjs';
import { hexToRgb, rgbToHex, simulateRgb, deltaE, contrastRatio } from '../../public/js/cvd.mjs';
const T = '<a href="/">color blind test</a>';
export const SOURCES = {
  ...EXTRA_SOURCES,
  nei: ['National Eye Institute – Color Blindness', 'https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/color-blindness'],
  aao: ['American Academy of Ophthalmology – What Is Color Blindness?', 'https://www.aao.org/eye-health/diseases/what-is-color-blindness'],
  cba: ['Colour Blind Awareness – About Colour Blindness', 'https://www.colourblindawareness.org/colour-blindness/'],
  cbaTypes: ['Colour Blind Awareness – Types of Colour Blindness', 'https://www.colourblindawareness.org/colour-blindness/types-of-colour-blindness/'],
  fmcsa: ['eCFR – 49 CFR 391.41 Physical qualifications for drivers', 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-391/subpart-E/section-391.41'],
  faa: ['eCFR – 14 CFR Part 67 Medical Standards and Certification', 'https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-67'],
  gomez: ['Gómez-Robledo et al. (2018), "Do EnChroma glasses improve color vision for colorblind subjects?", Optics Express', 'https://doi.org/10.1364/OE.26.028693'],
  werner: ['Werner, Marsh-Armstrong & Knoblauch (2020), "Adaptive changes in color vision from long-term filter usage in anomalous but not normal trichromacy", Current Biology', 'https://doi.org/10.1016/j.cub.2020.05.054'],
  machado: ['Machado, Oliveira & Fernandes (2009), "A Physiologically-based Model for Simulation of Color Vision Deficiency", IEEE TVCG', 'https://doi.org/10.1109/TVCG.2009.113'],
  wcag: ['W3C – Web Content Accessibility Guidelines (WCAG) 2.2', 'https://www.w3.org/TR/WCAG22/'],
  mancuso: ['Mancuso et al. (2009), "Gene therapy for red–green colour blindness in adult primates", Nature', 'https://doi.org/10.1038/nature08401'],
  cct: ['Regan, Reffin & Mollon (1994), "Luminance noise and the rapid determination of discrimination ellipses in colour deficiency", Vision Research', 'https://doi.org/10.1016/0042-6989(94)90063-9'],
  birch12: ['Birch (2012), "Worldwide prevalence of red–green color deficiency", Journal of the Optical Society of America A', 'https://doi.org/10.1364/JOSAA.29.000313'],
};

// Tritanopia side-by-side, computed at build time with the site's Machado (2009) simulation.
const TRI_PAIRS = [['Blue', '#1E6FD9', 'Green', '#2E9E5B'], ['Dark blue', '#1A237E', 'Black', '#111111'], ['Yellow', '#F2D21B', 'Light pink', '#F7C6D0'], ['Yellow', '#FFE000', 'White', '#FFFFFF']];
const sw = (rgb, label) => { const ink = contrastRatio(rgb, [0, 0, 0]) > contrastRatio(rgb, [255, 255, 255]) ? '#000' : '#fff'; return `<span style="background:${rgbToHex(rgb)};color:${ink}">${label}</span>`; };
const TRITAN_PAIRS = `<table class="tbl pal-tbl"><thead><tr><th>Pair</th><th>Typical color vision</th><th>Simulated tritanopia</th><th>ΔE typical → tritanopia</th></tr></thead><tbody>
${TRI_PAIRS.map(([a, ha, b, hb]) => { const A = hexToRgb(ha), B = hexToRgb(hb), sa = simulateRgb(A, 'tritan'), sb = simulateRgb(B, 'tritan'); return `<tr><th scope="row">${a} and ${b.toLowerCase()}</th><td><div class="swatches">${sw(A, a)}${sw(B, b)}</div></td><td><div class="swatches">${sw(sa, a)}${sw(sb, b)}</div></td><td>${deltaE(A, B).toFixed(1)} → ${deltaE(sa, sb).toFixed(1)}</td></tr>`; }).join('')}
</tbody></table>`;

const fig = (svg, cap) => `<figure class="diagram">${svg}<figcaption>${cap}</figcaption></figure>`;
const coneSvg = `<svg viewBox="0 0 600 260" role="img" aria-labelledby="cone-t"><title id="cone-t">Diagram: approximate sensitivity curves of the S, M and L cones across visible wavelengths, peaking near 420, 530 and 560 nanometres</title>
<rect width="600" height="260" fill="#fff"/><line x1="50" y1="220" x2="580" y2="220" stroke="#000"/><line x1="50" y1="20" x2="50" y2="220" stroke="#000"/>
${[400, 450, 500, 550, 600, 650, 700].map((w) => `<text x="${50 + (w - 380) * 1.6}" y="240" font-size="13" text-anchor="middle" fill="#000">${w}</text>`).join('')}
<text x="315" y="257" font-size="12" text-anchor="middle" fill="#444">wavelength (nm)</text>
${[[420, 'S', '6 4'], [530, 'M', '2 3'], [560, 'L', '']].map(([p, n, d]) => { const pts = []; for (let w = 380; w <= 700; w += 5) { const s = n === 'S' ? 32 : 48; pts.push(`${50 + (w - 380) * 1.6},${220 - 190 * Math.exp(-(((w - p) / s) ** 2))}`); } return `<polyline fill="none" stroke="#000" stroke-width="2.5" ${d ? `stroke-dasharray="${d}"` : ''} points="${pts.join(' ')}"/><text x="${50 + (p - 380) * 1.6}" y="22" font-size="15" font-weight="700" text-anchor="middle">${n}</text>`; }).join('')}
</svg>`;
const plateSvg = `<svg viewBox="0 0 600 240" role="img" aria-labelledby="plate-t"><title id="plate-t">Diagram: a pseudo-isochromatic plate. Dots inside the hidden figure differ from background dots only along one cone axis, while dot brightness is randomized.</title><rect width="600" height="240" fill="#fff"/>
<circle cx="120" cy="120" r="100" fill="none" stroke="#000" stroke-width="2"/>${Array.from({ length: 70 }, (_, i) => { const a = i * 2.4, r = 10 + (i * 1.27) % 85; const x = 120 + r * Math.cos(a), y = 120 + r * Math.sin(a); const inFig = Math.abs(x - 120) < 14 || (Math.abs(y - 75) < 12 && x > 100 && x < 140); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(4 + (i % 4)).toFixed(1)}" fill="${inFig ? '#000' : '#bbb'}"/>`; }).join('')}
<text x="250" y="70" font-size="15" font-weight="700">Figure dots (black here)</text><text x="250" y="92" font-size="13">differ only in what one cone type sees</text>
<text x="250" y="132" font-size="15" font-weight="700">Background dots (grey here)</text><text x="250" y="154" font-size="13">same color for a person missing that cone</text>
<text x="250" y="194" font-size="13" fill="#444">Random dot sizes and brightness hide outlines and shading cues.</text></svg>`;
const hueSvg = `<svg viewBox="0 0 600 160" role="img" aria-labelledby="hue-t"><title id="hue-t">Diagram: a hue arrangement test. A correct row steps smoothly; a color blind arrangement shows crossings between distant caps.</title><rect width="600" height="160" fill="#fff"/>
<text x="10" y="30" font-size="13" font-weight="700">Correct order</text>${Array.from({ length: 12 }, (_, i) => `<rect x="${130 + i * 38}" y="12" width="30" height="30" rx="4" fill="hsl(0,0%,${15 + i * 6}%)"/>`).join('')}
<text x="10" y="100" font-size="13" font-weight="700">Order with crossings</text>${[0, 1, 9, 3, 8, 2, 7, 4, 10, 5, 6, 11].map((v, i) => `<rect x="${130 + i * 38}" y="82" width="30" height="30" rx="4" fill="hsl(0,0%,${15 + v * 6}%)"/>`).join('')}
<text x="130" y="145" font-size="12" fill="#444">Grey stands in for hue here. Large jumps back and forth across the hue circle form the pattern clinicians read.</text></svg>`;

const basePages = [
  {
    url: '/blog', hub: 'blog', kind: 'hub', icon: 'blog', nav: 'Blog',
    h1: 'Color Blindness Blog: Guides, Facts and Research',
    title: 'Color Blindness Blog – Types, Causes, Tests, Glasses and Everyday Life',
    description: 'Clear, sourced articles on color blindness: types, causes, how common it is, how tests work, glasses, driving, jobs, kids and accessible design.',
    intro: 'Plain-English guides to color vision deficiency, sourced from the National Eye Institute, the American Academy of Ophthalmology, Colour Blind Awareness and peer-reviewed research.',
    body: `<h2>Start here</h2>
<p>New to color blindness? Read our cornerstone guide, <a href="/blog/how-does-an-online-color-blind-test-work">How Does an Online Color Blind Test Work?</a>, then take the free ${T}. Our articles cite their sources and are written to inform, not to diagnose.</p>`,
    faq: [['Is this medical advice?', 'No. Our articles are general information. See an eye care professional for diagnosis and advice. Read our <a href="/medical-disclaimer">medical disclaimer</a>.']],
  },
  {
    url: '/blog/how-does-an-online-color-blind-test-work', hub: 'blog', kind: 'article', icon: 'ishihara', cornerstone: true, nav: 'How Does an Online Color Blind Test Work?',
    h1: 'How Does an Online Color Blind Test Work?',
    title: 'How Does an Online Color Blind Test Work? The Complete Guide',
    description: 'How online color blind tests work: cone cells, types of color blindness, Ishihara plates, D-100 hue, lantern and Cambridge tests, screen limits and next steps.',
    card: 'Our complete guide to color vision, test methods and reading your results.',
    intro: 'Online color blind tests use clever color science to reveal differences in how your eyes respond to light. This guide explains the biology, the test methods, their limits, and what to do with your result.',
    toc: true,
    body: `<h2 id="what-is-color-blindness">What is color blindness?</h2>
<p>Color blindness – more precisely, <strong>color vision deficiency (CVD)</strong> – means you see colors differently from most people. The National Eye Institute (NEI) explains that it most often makes it hard to tell certain colors apart, that it usually runs in families, and that most people with it have no problems with everyday activities. Very few color blind people see only in grey.</p>
<h3>The main types</h3>
<ul>
<li><strong>Protan (red-weak):</strong> the long-wavelength "red" cones are missing (protanopia) or shifted (protanomaly). Reds look darker and are confused with greens, browns and oranges.</li>
<li><strong>Deutan (green-weak):</strong> the medium-wavelength "green" cones are missing (deuteranopia) or shifted (deuteranomaly). This is the most common type.</li>
<li><strong>Tritan (blue-weak):</strong> the short-wavelength "blue" cones are missing or faulty. Blues and greens, and yellows and pinks, are confused. Inherited tritan defects are rare.</li>
<li><strong>Monochromacy:</strong> little or no color vision. Achromatopsia, seen in about 1 in 33,000 people according to Colour Blind Awareness, often comes with light sensitivity and reduced sharpness. Blue cone monochromacy is another rare form.</li>
</ul>
<p>Protan and deutan together are called <em>red-green color blindness</em>. See our detailed guide to <a href="/blog/types-of-color-blindness">types of color blindness</a> and <a href="/blog/red-green-color-blindness">protanopia vs deuteranopia</a>.</p>

<h2 id="causes-and-prevalence">Causes and how common it is</h2>
<p>Most color blindness is inherited. The genes for the red and green cone pigments sit on the X chromosome, which is why it is far more common in men: Colour Blind Awareness and NEI both cite about <strong>1 in 12 men (8%)</strong> and <strong>1 in 200 women (0.5%)</strong>. The American Academy of Ophthalmology (AAO) says it is usually passed from mother to son. Rates are higher in populations of Northern European ancestry.</p>
<p>Color vision can also be <strong>acquired</strong> through eye disease (such as glaucoma, macular degeneration or cataracts), diabetes, multiple sclerosis, injury, or medicines such as hydroxychloroquine, according to AAO and NEI. Acquired changes often affect each eye differently and can get worse, so a new change in color vision deserves an eye exam. More in <a href="/blog/what-causes-color-blindness">what causes color blindness</a> and <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>

<h2 id="how-cone-cells-work">How cone cells create color</h2>
<p>Your retina has two kinds of light-sensing cells. <strong>Rods</strong> handle dim light and do not see color. <strong>Cones</strong> work in brighter light and come in three types, each most sensitive to a different part of the spectrum: short (S, peak near 420 nm), medium (M, near 530 nm) and long (L, near 560 nm) wavelengths. Your brain compares the signals from the three types to work out color.</p>
${fig(coneSvg, 'Approximate cone sensitivity curves (illustrative). The M and L curves overlap heavily, which is why red-green differences depend on small signal differences.')}
<p>Because the M and L curves overlap so much, a small shift in one pigment – the cause of anomalous trichromacy – shrinks the difference the brain relies on to separate reds from greens. If one cone type is missing entirely (dichromacy), whole sets of colors become indistinguishable. Those sets lie along <strong>confusion lines</strong>, and that is the key to how tests work.</p>

<h2 id="how-online-tests-work">How online color blind tests work</h2>
<h3 id="ishihara-plates">1. Pseudo-isochromatic plates (Ishihara-style)</h3>
<p>A pseudo-isochromatic plate is a circle of dots. Dots forming a number or shape differ in color from the background dots, but the two sets lie on the same confusion line for one kind of color blindness – so to that person they look alike, and the figure vanishes. Dot sizes and brightness vary randomly so you cannot find the figure by its outline or shading. Dr. Shinobu Ishihara published the best-known set in 1917.</p>
${fig(plateSvg, 'How a pseudo-isochromatic plate hides a figure.')}
<p>Our <a href="/color-tests/ishihara-test">Ishihara test</a> and the main ${T} on our homepage draw original plates in code. We start from a base color, convert it to cone responses, and push the figure and background apart along a single cone axis: L for protan plates, M for deutan plates and S for tritan plates. Smaller pushes make harder plates, which is how severity is estimated. The <a href="/color-tests/red-green-test">red-green</a>, <a href="/color-tests/blue-yellow-test">blue-yellow</a> and <a href="/color-tests/color-blind-test-for-kids">kids</a> versions use the same engine.</p>

<h3 id="hue-arrangement">2. Hue arrangement tests (Farnsworth D-100 and D-15)</h3>
<p>Hue tests ask you to put colored caps in order. The Farnsworth-Munsell 100 Hue test (85 caps, developed by Dean Farnsworth in the 1940s) grades fine discrimination; the 15-cap D-15 separates moderate-to-severe deficiency. Because the caps share the same lightness, the only clue is hue, and errors cluster where your confusion lines cut across the hue circle.</p>
${fig(hueSvg, 'Correct order vs an order with crossings.')}
<p>Try our <a href="/color-tests/farnsworth-d100-hue-test">Farnsworth D-100 hue test</a> (48 chips) or the quick <a href="/color-tests/hue-arrangement-test">15-chip hue arrangement test</a>.</p>

<h3 id="lantern-tests">3. Lantern tests</h3>
<p>Lantern tests such as the Farnsworth Lantern (FALANT), built for the U.S. Navy, show small red, green and white lights in pairs. They ask a practical question: can you recognize signal lights? Many people with mild deficiency pass. Our <a href="/color-tests/farnsworth-lantern-test">lantern test</a> lets you practice, and the <a href="/color-tests/color-vision-test-for-jobs">jobs and driving</a> page explains where such tests are used.</p>

<h3 id="cambridge-test">4. The Cambridge Colour Test</h3>
<p>The Cambridge Colour Test (Regan, Reffin and Mollon, 1994) shows a dotted Landolt C – a ring with a gap – hidden by random brightness noise. A computer adjusts the color difference after each answer to measure your threshold along the protan, deutan and tritan axes. Our <a href="/color-tests/cambridge-color-test">Cambridge-style test</a> uses the same staircase idea and can flag blue-yellow problems that classic plates miss.</p>

<h3 id="other-tests">Other tests you may meet</h3>
<p>Eye clinics may also use an <strong>anomaloscope</strong>, which asks you to match a yellow light by mixing red and green light; it is considered the reference for classifying red-green defects. Practice the task on our <a href="/color-tests/anomaloscope-test">anomaloscope test</a> — a screen cannot replace the clinical instrument. We also offer a <a href="/color-tests/reaction-time-test">reaction time test</a> and a just-for-fun <a href="/color-tests/color-personality-test">color personality test</a>. See them all on the <a href="/color-tests">Color Tests hub</a>.</p>

<h2 id="limitations">Screen and lighting limitations</h2>
<p>Clinical tests use printed plates or calibrated displays under standard daylight. Your phone or laptop is different, so:</p>
<ul>
<li><strong>Screens vary.</strong> Different panels, color profiles and brightness levels change how plates look.</li>
<li><strong>Filters change colors.</strong> Night mode, blue-light filters, True Tone and "reading mode" shift colors toward yellow. Turn them off.</li>
<li><strong>Lighting matters.</strong> Glare and colored room light reduce contrast. Use a well-lit room and screen brightness of 75% or more.</li>
<li><strong>Viewing angle.</strong> Some screens shift color when viewed off-axis. Look straight on, about an arm's length away.</li>
</ul>
<p>Our <a href="/color-tools/colors-screen">colors screen</a> tool can help you spot an unwanted tint before you start.</p>

<h2 id="reading-results">How to read your results</h2>
<ul>
<li><strong>Normal:</strong> you read the plates as people with typical vision usually do. If you still notice color trouble, get checked.</li>
<li><strong>Protan or deutan:</strong> you missed plates designed for red-weak or green-weak vision. Severity (mild, moderate, strong) reflects which difficulty levels you missed.</li>
<li><strong>Red-green, type unclear:</strong> take the <a href="/color-tests/red-green-test">red-green test</a> for more protan and deutan plates.</li>
<li><strong>Tritan hint:</strong> blue-yellow problems are rare when inherited and can be acquired, so see an eye doctor.</li>
<li><strong>Missed the demonstration plate:</strong> almost everyone can read it, so check your screen and retake.</li>
</ul>
<p>To see what your type means visually, upload a photo to the <a href="/color-tools/color-blindness-simulator">color blindness simulator</a>.</p>

<h2 id="screening-not-diagnosis">Online tests are screening, not diagnosis</h2>
<p>No online test can diagnose color blindness. Only an eye care professional – an optometrist or ophthalmologist – can confirm the type and severity and rule out other conditions. NEI notes that an eye doctor can usually tell with a simple test. Book an exam if your result is abnormal, if your color vision has changed, if one eye sees colors differently from the other, or if you need certification for a job.</p>

<h2 id="what-next">What to do next</h2>
<ol>
<li><strong>Confirm with an eye care professional.</strong> Bring your online result as a starting point.</li>
<li><strong>Learn your type.</strong> Read <a href="/blog/types-of-color-blindness">types of color blindness</a>.</li>
<li><strong>Consider glasses, with realistic expectations.</strong> Color blind glasses help some people, especially with mild to moderate red-green deficiency. Start at the <a href="/color-blind-glasses">Color Blind Glasses hub</a>, or jump to <a href="/color-blind-glasses/best-glasses-for-red-green-color-blindness">glasses for red-green color blindness</a>, and read <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a></li>
<li><strong>Use tools.</strong> The <a href="/color-tools/color-picker">color picker</a> names colors from a photo; the simulator helps family and colleagues understand what you see.</li>
<li><strong>Know your rights at work and school.</strong> See <a href="/blog/color-blindness-and-jobs">color blindness and jobs</a> and <a href="/blog/color-blindness-in-children">color blindness in children</a>.</li>
</ol>
<p class="cta-inline"><a class="btn btn-primary" href="/#test">Start the color blind test</a> <a class="btn btn-outline" href="/color-tests">View other tests</a></p>
<h2 id="glasses-after-a-screen">Glasses after a screen, not during it</h2>
<p>Do not wear color blind glasses while you take an online or clinical plate test. They change the colors the test is measuring. Away from the test, some people with mild to moderate red-green deficiency try a lighter indoor lens or an outdoor one. EnChroma’s Eton listing is one frame sold with an indoor lens or an outdoor lens. It is not a cure, and the return window is on the listing. A Philippines licence medical is a different task: see the <a href="/color-tests/lto-color-blind-test">LTO color blind test</a>.</p>
{{disclosure}}
{{product:enchroma-eton}}`,
    faq: [
      ['Are online color blind tests accurate?', 'They are reliable screening tools when you use good screen settings, but they cannot diagnose. Confirm any result with an eye care professional.'],
      ['How long does an online color blind test take?', 'Our main <a href="/">color blind test</a> takes about 2 minutes. Hue tests take longer.'],
      ['Can an online test tell protan from deutan?', 'Yes, roughly: plates that target each cone type reveal which you miss more. The <a href="/color-tests/red-green-test">red-green test</a> adds extra plates for this.'],
      ['Why can\'t the Ishihara test detect blue-yellow color blindness?', 'The original plates were designed only along red-green confusion lines. Tests like our <a href="/color-tests/cambridge-color-test">Cambridge-style test</a> include a tritan axis.'],
      ['Should I buy color blind glasses after an online test?', 'Confirm your type first, and choose a product with a return window. Start with our <a href="/color-blind-glasses">glasses guides</a>.'],
    ],
    sources: ['nei', 'aao', 'cba', 'cbaTypes', 'cct', 'machado'],
    related: ['/color-tests/ishihara-test', '/color-tools/color-blindness-simulator', '/color-blind-glasses'],
  },
  {
    url: '/blog/types-of-color-blindness', hub: 'blog', kind: 'article', icon: 'tests', nav: 'Types of Color Blindness',
    h1: 'Types of Color Blindness: Protan, Deutan, Tritan and More',
    title: 'Types of Color Blindness Explained (Protan, Deutan, Tritan, Achromatopsia)',
    description: 'Every type of color blindness explained: protanomaly, protanopia, deuteranomaly, deuteranopia, tritan types and monochromacy, with how common each is.',
    intro: 'Color blindness is not one condition. It depends on which cone type is affected and whether it is shifted or missing.',
    body: `<h2>Trichromacy, anomalous trichromacy and dichromacy</h2>
<p>People with typical color vision are <strong>trichromats</strong>: all three cone types work. <strong>Anomalous trichromats</strong> have all three, but one is shifted in sensitivity, so color differences shrink. Colour Blind Awareness notes the effect ranges from almost normal to almost total loss of that cone's contribution. <strong>Dichromats</strong> have only two working cone types, so one part of the spectrum cannot be separated at all.</p>
<h2>Red-green types</h2>
<table class="tbl"><thead><tr><th>Type</th><th>What is affected</th><th>Share of men*</th></tr></thead><tbody>
<tr><td>Deuteranomaly</td><td>Green (M) cones shifted</td><td>about 5%</td></tr><tr><td>Deuteranopia</td><td>Green cones missing</td><td>about 1%</td></tr>
<tr><td>Protanomaly</td><td>Red (L) cones shifted</td><td>about 1%</td></tr><tr><td>Protanopia</td><td>Red cones missing</td><td>about 1%</td></tr></tbody></table>
<p class="small">*Approximate breakdown of the ~8% of men with inherited CVD, from Colour Blind Awareness.</p>
<p>Red-green color blind people do not simply swap red and green. Colour Blind Awareness points out that any colors with a red or green component can be confused – for example blue and purple, or pink and grey. Compare the two in <a href="/blog/red-green-color-blindness">protanopia vs deuteranopia</a>. For rates by sex and ancestry, see <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<h2>Blue-yellow types</h2>
<p>Tritanomaly (shifted S cones) and tritanopia (missing S cones) affect blue-yellow discrimination. Inherited tritan defects are very rare; acquired blue-yellow loss is more common with age and eye disease. Read <a href="/blog/tritanopia-blue-yellow-color-blindness">tritanopia: blue-yellow color blindness</a>.</p>
<h2>Monochromacy</h2>
<p>Achromatopsia (rod monochromacy) means seeing in greyscale; AAO notes it often comes with nystagmus, light sensitivity and poor vision. Blue cone monochromacy is another rare form. Colour Blind Awareness warns that people are sometimes wrongly told they are "totally" color blind when they actually have severe red-green deficiency.</p>
<h2>Find your type</h2>
<p>Take our free ${T}, then see your type with the <a href="/color-tools/color-blindness-simulator">color blindness simulator</a>.</p>`,
    faq: [['What is the most common type of color blindness?', 'Deuteranomaly (green-weak), affecting about 5% of men according to Colour Blind Awareness.'], ['Is there a type where you see no color?', 'Yes, achromatopsia, but it is very rare – about 1 in 33,000 people.']],
    sources: ['cbaTypes', 'cba', 'aao', 'nei'],
    related: ['/color-tests/ishihara-test', '/color-tools/color-blindness-simulator', '/color-blind-glasses/best-color-blind-glasses'],
  },
  {
    url: '/blog/how-common-is-color-blindness', hub: 'blog', kind: 'article', icon: 'tests', nav: 'How Common Is Color Blindness?', updated: '2026-12-10',
    h1: 'How Common Is Color Blindness?',
    title: 'How Common Is Color Blindness? 1 in 12 Men, 1 in 200 Women',
    description: 'About 1 in 12 men and 1 in 200 women are color blind. See rates by type, sex and ancestry, why the figures differ, and how many people never find out.',
    intro: 'About 1 in 12 men and about 1 in 200 women have color vision deficiency. In a mixed classroom that is usually one child, and most of the time it is a boy with a mild red-green deficiency he has not noticed.',
    body: `<h2>The short answer</h2>
<p>Inherited color blindness is common, uneven, and easy to miss. The figures below come from population surveys and from the summaries published by the National Eye Institute (NEI), the American Academy of Ophthalmology (AAO) and Colour Blind Awareness. They are not identical, because the surveys did not test the same people.</p>
<ul>
<li><strong>About 1 in 12 men (8%)</strong> and <strong>about 1 in 200 women (0.5%)</strong> — Colour Blind Awareness, for red-green deficiency. NEI also cites 1 in 12 men.</li>
<li><strong>About 8% of men and about 0.4% of women</strong> of European Caucasian ancestry — Jennifer Birch’s 2012 review of large population surveys in the <em>Journal of the Optical Society of America A</em>. 0.4% is about 1 in 250, close to the “1 in 200” round number, not a second disease.</li>
<li><strong>About 1 in 10 males</strong> — the AAO’s round estimate for some form of color deficiency. That is the same ballpark as 8%, stated more loosely.</li>
<li><strong>About 300 million people worldwide</strong> — Colour Blind Awareness. Do not multiply 8% by the world population. Rates are lower in many ancestry groups, so a single percentage does not travel.</li>
</ul>
<p>Take those as a range, not a leaderboard. The useful fact is the shape of the numbers: several men in a hundred, a much smaller share of women, and a large majority of cases that are mild and red-green.</p>
<h2>How common is it in men and women?</h2>
<p>The red and green cone genes sit on the X chromosome. Men have one X chromosome, so one altered copy is enough. Women have two, and usually need altered copies on both. That is why the male rate is an order of magnitude higher, and why AAO describes red-green color blindness as usually passed from mother to son. The inheritance table, including the case of a color blind father and a carrier mother, is in <a href="/blog/can-women-be-color-blind">can women be color blind?</a> and <a href="/blog/what-causes-color-blindness">what causes color blindness</a>.</p>
<p>A classroom sketch, using the 8% and 0.5% figures and assuming a class of 30 that is half boys: 15 × 0.08 is about 1.2 boys, and 15 × 0.005 is under 0.1 girls. So you expect about one color blind child, almost always a boy, in a class of Northern European ancestry. Colour Blind Awareness puts it the same way: there is likely a color blind child in every mixed classroom. The sketch is arithmetic from those rates, not a separate study, and it moves if the class has a different ancestry mix.</p>
<h2>How common is each type?</h2>
<p>Colour Blind Awareness splits the roughly 8% of men like this. The names link to a fuller page on each type.</p>
<table class="tbl"><thead><tr><th>Type</th><th>What it is</th><th>About this share of men</th></tr></thead><tbody>
<tr><td><a href="/blog/deuteranopia">Deuteranomaly</a></td><td>Green cones shifted. The mild form is the most common color blindness of all.</td><td>5%</td></tr>
<tr><td><a href="/blog/deuteranopia">Deuteranopia</a></td><td>Green cones missing.</td><td>1%</td></tr>
<tr><td><a href="/blog/protanopia">Protanomaly</a></td><td>Red cones shifted. Reds also look darker.</td><td>1%</td></tr>
<tr><td><a href="/blog/protanopia">Protanopia</a></td><td>Red cones missing.</td><td>1%</td></tr>
</tbody></table>
<p class="small">Approximate shares of all men, from Colour Blind Awareness, not shares of people who are already color blind. 5% + 1% + 1% + 1% is the familiar 8%.</p>
<p>Put another way: of men with inherited red-green deficiency, about 5 in 8 have deuteranomaly. Most “color blind” people see a lot of color. They have a smaller difference between red and green, not a black-and-white world. The comparisons are in <a href="/blog/red-green-color-blindness">red-green color blindness</a> and <a href="/blog/types-of-color-blindness">types of color blindness</a>.</p>
<h3>The rare types</h3>
<ul>
<li><strong>Blue-yellow (tritan) defects</strong> are not X-linked, so they do not follow the male-female gap. Colour Blind Awareness groups tritan defects with total color blindness at perhaps 1 in 30,000 to 1 in 50,000 people. See <a href="/blog/tritanopia-blue-yellow-color-blindness">tritanopia</a>.</li>
<li><strong>Achromatopsia</strong>, in which the cones do not work and vision is much more than “missing color”, is about 1 in 30,000 people according to MedlinePlus Genetics. See <a href="/blog/achromatopsia">achromatopsia</a>.</li>
<li><strong>Blue cone monochromacy</strong> is rarer still. MedlinePlus puts it at fewer than 1 in 10,000 people, and it mainly affects males.</li>
</ul>
<p>People with severe red-green deficiency are sometimes told they are “totally” color blind. Colour Blind Awareness warns that this is often wrong. Total color blindness is the rare row in the list, not the 8%.</p>
<h2>How common is it in children?</h2>
<p>Children have the same inherited rates as adults. What changes is whether anyone checks. MedlinePlus Genetics cites about 1 in 12 males and 1 in 200 females of Northern European ancestry. In the Multi-Ethnic Pediatric Eye Disease Study of California preschoolers, reported by the AAO, about 1 in 20 non-Hispanic white boys tested as color blind, with lower rates in other groups and in girls. The study also found that shape-based testing can work from about age 4.</p>
<p>Colour Blind Awareness estimates that about 40% of color blind pupils leave school not knowing. Its UK work has found an even higher share still undiagnosed at the start of secondary school. A child who mixes red and green, or brown and green, and has a maternal grandfather or uncle with the same pattern, is the usual story. Our <a href="/color-tests/color-blind-test-for-kids">shape test for kids</a> and the age-by-age notes in <a href="/color-tests/kids">kids’ tests by age</a> are a home screen. The school side is in <a href="/blog/color-blindness-at-school">color blindness at school</a> and <a href="/blog/color-blindness-in-children">color blindness in children</a>.</p>
<h2>Does the rate change by ancestry?</h2>
<p>Yes. Birch’s 2012 review is the cleanest single summary:</p>
<figure class="diagram"><svg viewBox="0 0 640 250" role="img" aria-labelledby="prev-t"><title id="prev-t">Bar chart of red-green color deficiency in men: about 8 percent in European Caucasians, 4 to 6.5 percent in Chinese and Japanese men, about 4 percent in African men in older surveys, and under 2 percent in indigenous American, Australian and Polynesian groups.</title>
<rect width="640" height="250" fill="#fff"/>
<text x="24" y="28" font-size="15" font-weight="700">Men with red-green deficiency (Birch, 2012)</text>
${[['European Caucasian', 8, 'about 8%'], ['Chinese and Japanese', 6.5, '4–6.5%'], ['African (pre-1960 surveys)', 4, 'about 4%'], ['Indigenous American, Australian, Polynesian', 2, 'under 2%']].map(([label, pct, note], i) => { const y = 52 + i * 46; const w = pct / 8 * 280; return `<text x="24" y="${y + 16}" font-size="13">${label}</text><rect x="300" y="${y}" width="${w}" height="22" fill="#000"/><text x="${308 + w}" y="${y + 16}" font-size="13">${note}</text>`; }).join('')}
</svg><figcaption>Male prevalence summarized by Birch (2012). The Chinese and Japanese bar is drawn at the top of the 4–6.5% range. The bottom two rows are Birch’s summary of surveys from before 1960, not new measurements.</figcaption></figure>
<ul>
<li><strong>European Caucasian:</strong> about 8% of men and about 0.4% of women in large random surveys.</li>
<li><strong>Chinese and Japanese:</strong> between 4% and 6.5% of men. Birch notes that the male-to-female ratio is not the same as in European data, so you should not assume “1 in 200 women” everywhere.</li>
<li><strong>Older surveys</strong> of African men found about 4%, and surveys of indigenous American, Australian and Polynesian populations found under 2% of men. Birch treats these as the historical picture.</li>
<li><strong>More recent surveys</strong>, Birch writes, suggest the prevalence is rising in men of African ethnicity and in places settled by incoming migrants. The paper’s explanation is founder effects and genetic drift, not natural selection, and not a claim that color blindness is suddenly spreading inside one unchanged population.</li>
</ul>
<p>Colour Blind Awareness adds a northern-European high end of about 10–11% of men in Scandinavia, and lower rates in sub-Saharan Africa. NEI lists white ancestry as a risk factor for the common inherited forms. Use the local figure when you have one, and say which survey it came from.</p>
<h2>Is color blindness becoming more common?</h2>
<p>Inside a large population that is not being changed by migration, an inherited rate stays roughly steady from one generation to the next. Birch cites that (the Hardy–Weinberg expectation) and then points at the exception: when people from a higher-prevalence group join a lower-prevalence group, later surveys of the mixed population come out higher. That is a change in who was measured, not a new mutation sweeping through. There is no good evidence of a global surge in inherited color blindness.</p>
<p>Acquired color vision loss is a different tally. Colour Blind Awareness suggests that as many as 3% of people could have an acquired deficiency, in part because the lens yellows and other age-related eye changes are common after 65. Eye disease, diabetes, multiple sclerosis and some medicines (hydroxychloroquine is the example AAO gives) can also shift color vision, often in one eye more than the other. Those cases are not part of the “1 in 12 men” inherited figure. A new change belongs with an eye doctor, not with a prevalence chart. More causes are in <a href="/blog/what-causes-color-blindness">what causes color blindness</a>.</p>
<h2>Why so many people never find out</h2>
<p>NEI notes that the symptoms are often mild enough that people do not notice. Deuteranomaly, the 5% group, can look like “I am bad at naming colors” rather than a vision condition. Schools that drop color screening, and eye exams that check sharpness but not color, leave it unmeasured. The 40% of pupils who leave school unaware, on the Colour Blind Awareness estimate, are the result.</p>
<p>Finding out is a short screen plus, if the screen is positive, a proper test. Our free ${T} and the <a href="/color-tests/ishihara-test">Ishihara-style plates</a> look for the common red-green pattern. They do not measure how common it is, and they are not a diagnosis. Clinics that need a precise red-green classification use an anomaloscope; you can practice the matching task on the <a href="/color-tests/anomaloscope-test">anomaloscope test</a>, which explains why a screen cannot give the clinical numbers.</p>
<h2>What the numbers mean if they include you</h2>
<p>Being in the 8% is ordinary. Most of that group adapt, which is what NEI says about inherited deficiency in general. A few careers and licences test color vision — see <a href="/blog/color-blindness-and-jobs">jobs</a> and <a href="/blog/color-blindness-and-driving">driving</a> — and everyday tasks get easier with labels, patterns and a <a href="/color-tools/color-picker">color picker</a>.</p>
<p>Glasses are a separate, optional step for some people with mild to moderate red-green deficiency. They do not change these statistics, they do not cure color blindness, and they do not help you pass a color vision exam. One outdoor listing we checked, for everyday wear rather than for testing:</p>
{{disclosure}}
{{product:enchroma-california}}
<p>Read <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a> before you buy, and compare frames on the <a href="/color-blind-glasses">glasses guides</a>.</p>`,
    faq: [
      ['What percentage of people are color blind?', 'Among men of European ancestry, about 8% (1 in 12). Among women in the same groups, about 0.4% to 0.5% (roughly 1 in 200 to 1 in 250). The percentage is lower in many other ancestry groups, so there is no single world percentage.'],
      ['Why are men more likely to be color blind?', 'The common red-green types are caused by genes on the X chromosome. Men have one X, so one altered copy is enough. Women usually need altered copies on both X chromosomes.'],
      ['What is the most common type of color blindness?', 'Deuteranomaly, a shifted green cone. Colour Blind Awareness estimates it in about 5% of men, which is most of the 8% who have any inherited color blindness.'],
      ['How many people in the world are color blind?', 'Colour Blind Awareness estimates about 300 million. Applying 8% to the whole world overcounts, because many populations have lower rates.'],
      ['Is color blindness more common than it used to be?', 'In a stable population the inherited rate stays roughly constant. Birch (2012) notes higher figures in later surveys where migration has mixed groups that started with different rates. That is not the same as a new worldwide increase.'],
      ['How common is blue-yellow color blindness?', 'Much rarer than red-green. Colour Blind Awareness puts tritan defects and total color blindness together at perhaps 1 in 30,000 to 1 in 50,000 people, and it affects men and women about equally.'],
    ],
    sources: ['cba', 'cbaTypes', 'nei', 'aao', 'birch12', 'medlineCvd', 'aaoKids'],
    related: ['/blog/can-women-be-color-blind', '/blog/types-of-color-blindness', '/blog/red-green-color-blindness', '/color-tests/ishihara-test'],
  },
  {
    url: '/blog/what-causes-color-blindness', hub: 'blog', kind: 'article', icon: 'tests', nav: 'What Causes Color Blindness?',
    h1: 'What Causes Color Blindness? Genetics, Disease and Medicines',
    title: 'What Causes Color Blindness? Inherited and Acquired Causes',
    description: 'What causes color blindness: X-linked genes, cone pigment changes, eye and brain conditions, diabetes, MS, aging and medicines such as hydroxychloroquine.',
    intro: 'Most color blindness is inherited, but it can also develop later in life. The cause changes what you should do about it.',
    body: `<h2>Inherited color blindness</h2>
<p>NEI and AAO agree that most people with color blindness are born with it. Red-green color blindness comes from changes in the genes for the red (L) and green (M) cone pigments, which sit next to each other on the X chromosome. Men have one X chromosome, so a single altered copy is enough; women need altered copies on both. That is why it is usually passed from mother to son (AAO). Inherited color blindness affects both eyes equally and stays stable through life.</p>
<p>Tritan (blue-yellow) defects involve the blue cone pigment gene, which is not on the X chromosome, so they affect men and women at similar rates – but they are rare.</p>
<h2>Acquired color blindness</h2>
<p>Color vision can change because of:</p>
<ul><li><strong>Eye disease:</strong> glaucoma, macular degeneration, cataracts, retinal detachment (AAO, NEI).</li><li><strong>Other health conditions:</strong> diabetes, multiple sclerosis, Alzheimer's and Parkinson's disease, chronic alcoholism, leukemia and sickle cell anemia (AAO, NEI).</li><li><strong>Injury:</strong> damage to the retina, optic nerve or brain, including laser injuries and some tumors (NEI).</li><li><strong>Medicines:</strong> hydroxychloroquine (Plaquenil) is a known example (AAO).</li><li><strong>Aging:</strong> often because of cataracts (NEI).</li></ul>
<p>AAO notes acquired defects often affect the eyes differently and can worsen, and that anyone who notices a significant change in color perception should see an ophthalmologist.</p>
<h2>Can it be fixed?</h2>
<p>There is no cure for inherited color blindness, though gene therapy research is promising (see <a href="/blog/is-color-blindness-curable">is color blindness curable?</a>). Acquired forms may improve if the cause is treated. Screen yourself with our ${T}.</p>`,
    faq: [['Can color blindness skip a generation?', 'Red-green color blindness often appears to: a color blind man passes the gene to all his daughters, who are usually carriers, and each of their sons has a 50% chance of being color blind.']],
    sources: ['nei', 'aao', 'cba'],
    related: ['/color-tests/ishihara-test', '/blog/types-of-color-blindness', '/color-tools/color-blindness-simulator'],
  },
  {
    url: '/blog/do-color-blind-glasses-work', hub: 'blog', kind: 'article', icon: 'glasses', nav: 'Do Color Blind Glasses Work?',
    h1: 'Do Color Blind Glasses Work? What the Research Says',
    title: 'Do Color Blind Glasses Work? Evidence, Limits and Who They Help',
    description: 'Do color blind glasses work? How notch-filter lenses work, what studies found, who benefits most, and why they do not cure color blindness.',
    intro: 'Viral videos show people seeing color "for the first time". The science is more nuanced.',
    body: `<h2>How they work</h2>
<p>Most color blind glasses use notch filters that block narrow bands of light where the red and green cone responses overlap. That increases the difference between the two signals, which can make some colors look more saturated and easier to separate. NEI describes special glasses and contacts as working "by increasing the contrast between colors".</p>
<h2>What the research says</h2>
<ul><li>A 2018 study in <em>Optics Express</em> (Gómez-Robledo and colleagues) tested EnChroma glasses with standard clinical color vision tests and found they did not make wearers perform like people with normal color vision on those tests.</li><li>A 2020 study in <em>Current Biology</em> (Werner, Marsh-Armstrong and Knoblauch) found that anomalous trichromats who wore notch-filter glasses for some days showed changes in their color perception even when tested without the glasses, suggesting the visual system can adapt.</li></ul>
<p>Put simply: glasses do not restore normal color vision or help you pass clinical tests, but many people – especially with mild to moderate red-green deficiency – report that colors look richer and some pairs are easier to tell apart.</p>
<h2>Who they help most</h2>
<p>Anomalous trichromats (protanomaly, deuteranomaly) usually benefit more than dichromats. EnChroma's Amazon listings say its glasses are designed for anomalous trichromacy, which it estimates is four out of five cases. Pilestone's listing warns there is a 10–15% chance its glasses will not work for a given person.</p>
<h2>Limits</h2>
<ul><li>Not a cure; effects end when you take them off (apart from possible adaptation).</li><li>Generally not accepted for occupational color vision tests.</li><li>Outdoor lenses are as dark as sunglasses – not for night driving.</li></ul>
<h2>If you want to try them</h2>
<p>Confirm your type with our ${T}, then compare options in <a href="/color-blind-glasses/best-color-blind-glasses">best color blind glasses</a> and <a href="/color-blind-glasses/enchroma-vs-pilestone">EnChroma vs Pilestone</a>. Choose a product with a return window.</p>`,
    faq: [['Can color blind glasses help me pass a color vision test?', 'They are not designed for that and are usually not permitted. The 2018 Optics Express study found they did not normalize clinical test results.']],
    sources: ['nei', 'gomez', 'werner'],
    related: ['/color-blind-glasses/best-color-blind-glasses', '/color-blind-glasses/enchroma-vs-pilestone', '/color-tests/ishihara-test'],
  },
  {
    url: '/blog/color-blindness-and-driving', hub: 'blog', kind: 'article', icon: 'lantern', nav: 'Color Blindness and Driving',
    h1: 'Color Blindness and Driving: Can Color Blind People Drive?',
    title: 'Color Blindness and Driving – Rules, Traffic Lights and Safety Tips',
    description: 'Can color blind people drive? Standard and commercial licence rules, how color blind drivers read traffic lights, and practical safety tips.',
    intro: 'Most color blind people drive every day. Here is how they manage traffic lights, and where the rules get stricter.',
    body: `<h2>Standard driver's licences</h2>
<p>In the United States, licensing is set by each state, and many states do not require normal color vision for a standard licence. Check with your state's licensing authority for current rules.</p>
<h2>Commercial drivers</h2>
<p>For interstate commercial motor vehicle drivers, federal rules (49 CFR 391.41(b)(10)) require the ability to recognize the colors of traffic signals and devices showing standard red, green and amber. Our <a href="/color-tests/color-vision-test-for-jobs">color vision test for jobs and driving</a> summarizes this and other standards.</p>
<h2>How color blind drivers read signals</h2>
<ul><li><strong>Position:</strong> in vertical signals red is on top and green on the bottom; in horizontal ones red is usually on the left.</li><li><strong>Brightness:</strong> protans may see red lights as dim, so they rely on position.</li><li><strong>Signal design:</strong> signal greens are often blue-tinted, which helps red-green color blind drivers separate them.</li></ul>
<h2>Safety tips</h2>
<ul><li>Take extra care with single flashing lights and brake lights in bright sun.</li><li>Do not wear dark outdoor color blind glasses at night.</li><li>Know your type: take our ${T} and the <a href="/color-tests/farnsworth-lantern-test">lantern test</a>.</li></ul>
<p>Rules differ by place. The <a href="/blog/driving">driving rules index</a> covers US states and other countries. For a Philippines licence medical, the practice plates and the sourced certificate rules are on the <a href="/color-tests/lto-color-blind-test">LTO color blind test</a> page.</p>`,
    faq: [['Can I get a CDL if I am color blind?', 'You must be able to recognize red, green and amber traffic signal colors under federal rules. A medical examiner decides; mild deficiency may still meet the standard.']],
    sources: ['fmcsa', 'nei'],
    related: ['/color-tests/farnsworth-lantern-test', '/color-tests/color-vision-test-for-jobs', '/color-blind-glasses/best-outdoor-and-indoor-color-blind-glasses'],
  },
  {
    url: '/blog/color-blindness-and-jobs', hub: 'blog', kind: 'article', icon: 'jobs', nav: 'Color Blindness and Jobs',
    h1: 'Color Blindness and Jobs: Careers, Restrictions and Accommodations',
    title: 'Color Blindness and Jobs – Which Careers Test Color Vision?',
    description: 'Which jobs test color vision (pilots, electricians, military, transport), what the rules say, and how color blind people succeed at work.',
    intro: 'Color blindness rarely stops anyone working, but a few careers test color vision. Know before you apply.',
    body: `<h2>Jobs that often check color vision</h2>
<ul><li><strong>Aviation:</strong> FAA medical standards (14 CFR Part 67) require the ability to perceive the colors needed to perform airman duties safely; alternative testing is available.</li><li><strong>Commercial driving:</strong> must recognize red, green and amber traffic signals (49 CFR 391.41).</li><li><strong>Electrical and electronics work:</strong> color-coded wiring and components.</li><li><strong>Military, police, fire and maritime roles:</strong> often screen with plates or lanterns; standards vary.</li><li><strong>Some lab, print and design roles:</strong> color matching may be part of the job.</li></ul>
<h2>Accommodations</h2>
<p>NEI notes that adults with color vision deficiency may need accommodations for color-dependent jobs. Practical examples include labels and patterns alongside color, color-identification apps, and accessible software themes. Our <a href="/color-tools/color-picker">color picker</a> names colors from a photo.</p>
<h2>Plan ahead</h2>
<p>If a career interests you, ask which test is used and what counts as a pass. Practice with our ${T}, the <a href="/color-tests/farnsworth-lantern-test">lantern test</a> and the <a href="/color-tests/cambridge-color-test">Cambridge-style test</a>, then get an official exam. Remember that color blind glasses are generally not accepted for occupational tests (<a href="/blog/do-color-blind-glasses-work">why</a>).</p>`,
    faq: [['Can a color blind person become a pilot?', 'Often yes, depending on severity and on passing the FAA\'s color vision requirements, which allow alternative tests. An aviation medical examiner can advise.']],
    sources: ['faa', 'fmcsa', 'nei'],
    related: ['/color-tests/color-vision-test-for-jobs', '/color-tests/farnsworth-lantern-test', '/color-tools/color-picker'],
  },
  {
    url: '/blog/ishihara-test-explained', hub: 'blog', kind: 'article', icon: 'ishihara', nav: 'Ishihara Color Blind Test', updated: '2026-12-17',
    h1: 'The Ishihara Test: How the Ishihara Color Blind Test Works',
    title: 'Ishihara Test – How the Ishihara Color Blind Test Works',
    description: 'The Ishihara color blind test screens red-green deficiency with dotted plates. Plate types, the 14-plate scoring rule, what it misses, and online tests versus a clinic.',
    intro: 'The Ishihara test is the dotted-plate color blind test used in clinics, schools and job medicals. It is a fast screen for red-green color blindness. Here is how the plates work, how a score is read, and what a screen cannot tell you.',
    leadCta: { href: '/color-tests/ishihara-test', label: 'Take the free Ishihara-style test' },
    body: `<p>If you want to try the task now, take our <a href="/color-tests/ishihara-test">free Ishihara-style color blind test</a>. Those plates are original and drawn in your browser. They are not copies of Ishihara’s book, and a result on a screen is not a clinical score.</p>
<h2>What the Ishihara test is</h2>
<p>The Ishihara test is a book of plates made of colored dots. Each plate hides a number, or on some plates a winding line, in one set of dots among background dots of another color. People with typical color vision read the figure the key expects. People with red-green color blindness may read a different number, or no number at all. Japanese ophthalmologist Shinobu Ishihara first published the plates in 1917. Editions with 14, 24 and 38 plates are still used in clinics, schools and workplace screening. The National Eye Institute describes color vision deficiency as trouble telling certain colors apart, which is the difference these plates are built to reveal.</p>
<h2>How Ishihara plates work</h2>
<p>The figure dots and the background dots are chosen so that, for someone missing or weak in one cone type, both sets fall on the same confusion line and look like one color. The number vanishes because the color difference that would outline it is the difference that person cannot see. Dot size and lightness are varied on purpose, so you cannot trace the figure by its edge or by which dots are lighter. That is the whole trick: brightness is noise, and hue along one cone axis is the only signal.</p>
<p>Our guide to <a href="/blog/how-does-an-online-color-blind-test-work">how an online color blind test works</a> shows the cone curves behind that idea. On our own plates the program pushes the figure and the background apart along a single cone axis: the long-wavelength (L) cones for a protan plate, the medium-wavelength (M) cones for a deutan plate, and, as an extra the printed book does not include, the short-wavelength (S) cones for a tritan plate. A smaller push makes a harder plate. That is how an online test estimates severity. The printed book is not built to grade severity that way.</p>
<h2>The five plate types</h2>
<p>The instructions supplied with the 14-plate edition sort the plates by what they are for. The names below are the usual clinical names for those jobs:</p>
<ul>
<li><strong>Demonstration plate.</strong> Almost everyone can read it, including many people with red-green deficiency. It checks that you understand the task and that the light is good enough to try the rest. In the 14-plate instructions the first plate is the one both groups are expected to read.</li>
<li><strong>Transformation plates.</strong> Typical color vision and red-green deficiency read different numbers. A “wrong” number is information, not a misread digit.</li>
<li><strong>Vanishing plates.</strong> A number that typical color vision can read disappears for red-green deficiency.</li>
<li><strong>Hidden-digit plates.</strong> A number that people with red-green deficiency are more likely to see than people with typical color vision. Seeing it is not a better score. It is the pattern the key expects from deficiency.</li>
<li><strong>Classification plates.</strong> Used to separate protan (red-weak) from deutan (green-weak). Longer books also include plates where you trace a winding path instead of naming a number, which is how the test is given to people who do not read digits.</li>
</ul>
<p>A 14-plate book is a short screen. A 38-plate book repeats each job more times. The scoring table further down is the rule printed with the 14-plate edition, not a rule we invented for every edition.</p>
<h2>How the test is given</h2>
<p>The test is meant to be done in a fixed way, because lighting and timing change which dots you can separate. The instructions that come with the 14-plate edition say:</p>
<ul>
<li><strong>Light:</strong> a room lit adequately by daylight. Direct sunlight, or ordinary electric light, can change how the plate colors look.</li>
<li><strong>Distance:</strong> the plates held about 75 cm (around 30 inches) from the eyes, at a right angle to the line of vision.</li>
<li><strong>Time:</strong> an answer for each plate within about three seconds. The instructions say the examiner should not allow more than about three seconds of delay.</li>
</ul>
<p>Wear your usual clear glasses or contact lenses if you need them to see the page sharply. Do not wear tinted lenses or color-filtering glasses. Answer with your first impression, and do not let someone trace the number for you. The same conditions are why an online test asks you to turn night mode off and sit about an arm’s length from the screen.</p>
<h2>How the Ishihara test is scored</h2>
<p>Scoring counts how many of the screening plates you read the way a person with typical color vision would. It does not count how confident you felt. The 14-plate edition’s instructions give this rule:</p>
<table class="tbl"><thead><tr><th>Plates read as a person with typical color vision would</th><th>How the instructions read it</th></tr></thead><tbody>
<tr><td>10 or more</td><td>Color vision regarded as normal</td></tr>
<tr><td>8 or 9</td><td>Rare; other tests, such as an anomaloscope, are needed</td></tr>
<tr><td>7 or fewer</td><td>Color vision regarded as deficient</td></tr>
</tbody></table>
<p>Longer editions use the same idea with more plates and their own cut-offs. Some employers require more correct plates than the booklet’s “normal” line. A plate score can suggest a red-green deficiency and, from the classification plates, whether it looks protan or deutan. It does not grade severity well. Mild <a href="/blog/deuteranomaly">deuteranomaly</a>, the most common type, and a strong deficiency can miss many of the same plates. Severity is what an <a href="/color-tests/anomaloscope-test">anomaloscope</a> or a hue-arrangement test is for. What a clinic visit looks like is in <a href="/blog/color-vision-tests-at-the-eye-doctor">color vision tests at the eye doctor</a>.</p>
<h2>What the Ishihara test cannot tell you</h2>
<ul>
<li><strong>Blue-yellow color blindness.</strong> The plates are designed for red-green deficiency. The 14-plate instructions say the test is not designed to diagnose blue-yellow (tritan) defects. See <a href="/blog/tritanopia-blue-yellow-color-blindness">tritanopia</a> and the <a href="/color-tests/blue-yellow-test">blue-yellow test</a>.</li>
<li><strong>Severity.</strong> A fail is a fail. It does not say mild, moderate or strong. Deuteranomaly in particular runs from barely noticeable to nearly as strong as deuteranopia.</li>
<li><strong>Total color blindness.</strong> Colour Blind Awareness notes that people screened only with plates are sometimes told they are “totally” color blind. That label is usually wrong. Total color blindness is <a href="/blog/achromatopsia">achromatopsia</a>, which is rare and affects sharpness and glare as well as color.</li>
<li><strong>Acquired changes.</strong> A new difficulty with colors, or a difference between the two eyes, needs an eye exam rather than another pass through the book. The National Eye Institute lists eye disease, some medicines and injury among the causes of acquired color vision loss.</li>
<li><strong>A licence or a job decision.</strong> The booklet’s 10-out-of-14 rule is not a driving or hiring standard. In the Philippines, the LTO orders we could read require a medical certificate that says the applicant is not colorblind, but they do not name Ishihara or a pass mark. Practice plates and that sourcing are on the <a href="/color-tests/lto-color-blind-test">LTO color blind test</a> page.</li>
</ul>
<h2>Online Ishihara test vs a clinical book</h2>
<p>A clinic uses a printed book in daylight, at a set distance, with about three seconds a plate, and compares your answers with the key in the instructions. An online Ishihara-style test uses a phone or laptop that is not color-calibrated. Night mode, brightness, the panel and the room light all move the dots. That is why an online result is a screen you use to decide whether to book an exam, not the number an examiner writes down.</p>
<p>Our <a href="/color-tests/ishihara-test">Ishihara-style test</a> and the main <a href="/">color blind test</a> generate new plates each time, so there is no key to memorize. They add tritan plates the printed book leaves out. They still are not a substitute for the book under standard light. If a school, an employer or a licensing clinic wants a result, ask which edition it uses and which score it accepts. Other ways to look at the same question are the <a href="/color-tests/cambridge-color-test">Cambridge-style test</a>, the <a href="/color-tests/farnsworth-d100-hue-test">D-100 hue test</a> and the <a href="/color-tests/red-green-test">red-green test</a>. How often each type shows up is in <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<h2>If the plates suggest a deficiency</h2>
<p>The next step is an eye exam, not a purchase. Color-filtering glasses do not make Ishihara plates readable in a way an examiner will accept, and you should take them off for any plate test, online or printed. After an eye doctor has told you the type, some people with mild to moderate red-green deficiency compare an outdoor lens for everyday color. Pilestone’s TP-012 listing is Lens A, which that listing recommends for mild to moderate red-green deficiency. It is not a cure and it is not for this test. Read <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a> before you buy, and check the return window on the listing.</p>
{{disclosure}}
{{product:pilestone-tp012}}`,
    faq: [
      ['What does the Ishihara test check for?', 'Red-green color blindness: protan (red-weak) and deutan (green-weak) types. It is not designed to diagnose blue-yellow (tritan) color blindness.'],
      ['How many plates are in the Ishihara test?', 'Editions with 14, 24 and 38 plates are in use. Shorter editions are quicker screens; the 38-plate edition has more plates of each type.'],
      ['What is a passing score on the Ishihara test?', 'For the 14-plate edition, the instructions regard reading 10 or more plates normally as normal color vision and 7 or fewer as deficient. Other editions have their own cut-offs, and some jobs set their own standards.'],
      ['Is an online Ishihara test accurate?', 'It is a useful screen, but screens and room lighting vary, so it cannot be calibrated like printed plates under daylight. Confirm any result with an eye doctor.'],
      ['Can you cheat the Ishihara test?', 'Not reliably, and there is no point: the goal is to understand your vision so you can adapt or get support. Glasses that change colors are not allowed in clinical or job testing.'],
    ],
    sources: [['Ishihara, Tests for Colour-Blindness: instructions for the 14-plate edition (copy hosted by Stanford VISTA Lab)', 'https://web.stanford.edu/group/vista/wikiupload/0/0a/Ishihara.14.Plate.Instructions.pdf'], 'cbaTypes', 'aao', 'nei'],
    related: ['/color-tests/ishihara-test', '/color-tests/lto-color-blind-test', '/blog/color-vision-tests-at-the-eye-doctor', '/blog/deuteranomaly', '/color-tests/anomaloscope-test'],
  },
  {
    url: '/blog/tritanopia-blue-yellow-color-blindness', hub: 'blog', kind: 'article', icon: 'blueyellow', nav: 'Tritanopia (Blue-Yellow)', updated: '2026-12-13',
    h1: 'Blue-Yellow Color Blindness: Tritanopia and Tritanomaly Explained',
    title: 'Blue-Yellow Color Blindness – Tritanopia and Tritanomaly Explained',
    description: 'Blue-yellow color blindness (tritanopia and tritanomaly): which colors get confused, a simulated side-by-side, how rare it is, how it is inherited, and which tests can find it.',
    intro: 'Blue-yellow color blindness affects the short-wavelength (blue) cones. Despite the name, the main trouble is telling blue from green and dark blue from black. It is rare when inherited, affects men and women equally, and standard Ishihara plates miss it.',
    body: `<h2>What blue-yellow color blindness is</h2>
<p>Your eyes have three kinds of cone cells. Blue-yellow color blindness, also called tritan color vision deficiency, affects the short-wavelength (S) cones that respond most strongly to blue light. MedlinePlus Genetics describes two forms:</p>
<ul><li><strong>Tritanomaly:</strong> the S cones work abnormally. This is the milder form.</li><li><strong>Tritanopia:</strong> S cone function is lost completely, so color vision relies on the other two cone types.</li></ul>
<p>It is a different condition from <a href="/blog/red-green-color-blindness">red-green color blindness</a>, which affects the red and green cones and is far more common.</p>
<table class="tbl"><thead><tr><th></th><th>Tritanomaly</th><th>Tritanopia</th><th>Red-green types</th></tr></thead><tbody>
<tr><th scope="row">Cones affected</th><td>Blue (S) cones work abnormally</td><td>Blue (S) cones do not work</td><td>Red (L) or green (M) cones</td></tr>
<tr><th scope="row">Severity</th><td>Milder</td><td>Complete</td><td>Mild to complete</td></tr>
<tr><th scope="row">Gene</th><td colspan="2">OPN1SW, chromosome 7</td><td>OPN1LW or OPN1MW, X chromosome</td></tr>
<tr><th scope="row">Who is affected</th><td colspan="2">Men and women equally</td><td>Mostly men</td></tr>
<tr><th scope="row">Found by Ishihara plates</th><td colspan="2">No</td><td>Designed to screen for them</td></tr></tbody></table>
<p class="small">Gene and inheritance details from MedlinePlus Genetics.</p>
<h2>Which colors get confused</h2>
<p>MedlinePlus says people with blue-yellow color vision deficiency have problems telling shades of blue and green apart and find it hard to distinguish dark blue from black. Colour Blind Awareness lists light blues with greys, dark purples with black, mid-greens with blues, and oranges with reds. In the simulation below, yellow also shifts toward pink and pale tones.</p>
<h2>What it looks like: a simulated comparison</h2>
<p>The swatches below show four color pairs as most people see them and as simulated for full tritanopia, using the Machado, Oliveira and Fernandes (2009) model that runs our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a>. The last column is the color difference between the two swatches (CIE76 ΔE): the bigger the drop, the harder the pair becomes to tell apart.</p>
${TRITAN_PAIRS}
<p class="small">Simulation is an approximation. Tritanomaly is milder than this, and real experience varies from person to person. To see your own photos this way, upload them to the simulator and choose tritanopia.</p>
<h2>How rare is it?</h2>
<p>MedlinePlus Genetics says blue-yellow color vision deficiency occurs in fewer than 1 in 10,000 people worldwide. Colour Blind Awareness estimates tritan defects and achromatopsia together at perhaps 1 in 30,000 to 50,000 people. Either way it is far rarer than red-green deficiency; the wider numbers are in <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<h2>Is it inherited?</h2>
<p>Inherited blue-yellow color blindness comes from changes in the OPN1SW gene, which makes the pigment in the blue cones and sits on chromosome 7, not on the X chromosome. MedlinePlus explains that it is autosomal dominant: one altered copy is enough to cause it. That is why it affects men and women equally and can come from either parent, unlike red-green color blindness. The full picture is in <a href="/blog/is-color-blindness-genetic">is color blindness genetic?</a></p>
<h2>Blue-yellow changes later in life</h2>
<p>Color vision can also change after birth. The National Eye Institute lists aging, eye diseases such as glaucoma and age-related macular degeneration, some medicines such as Plaquenil, and eye or brain injuries among the causes. If blues, greens or yellows start to look different, or one eye sees colors differently from the other, see an eye doctor rather than assume it is inherited. More in <a href="/blog/what-causes-color-blindness">what causes color blindness</a>.</p>
<h2>Testing for blue-yellow color blindness</h2>
<p>Classic Ishihara plates are designed to screen for red-green deficiency, so they will not pick up a tritan defect. You can screen yourself with our <a href="/color-tests/blue-yellow-test">blue-yellow test</a> and the <a href="/color-tests/cambridge-color-test">Cambridge-style test</a>, which checks color discrimination along the blue-yellow line as well as the red-green ones, or start with the main ${T}. A result that suggests a tritan defect is a reason to see an optometrist or ophthalmologist, who can confirm it with clinical tests and check for eye conditions.</p>`,
    faq: [
      ['Is tritanopia the same as blue color blindness?', 'Broadly, yes. Tritanopia means the blue (S) cones do not work, and tritanomaly is the milder form where they work abnormally. Both are called blue-yellow or tritan color blindness.'],
      ['What colors can people with tritanopia not see?', 'They still see color, but some pairs look alike. MedlinePlus lists shades of blue and green, and dark blue with black. Colour Blind Awareness adds light blues with greys, dark purples with black, mid-greens with blues and oranges with reds.'],
      ['How rare is blue-yellow color blindness?', 'Rare. MedlinePlus Genetics puts it at fewer than 1 in 10,000 people worldwide, compared with about 1 in 12 men of Northern European ancestry for red-green color blindness.'],
      ['Can women have tritanopia?', 'Yes. The gene is on chromosome 7 rather than the X chromosome, and the condition is autosomal dominant, so it affects men and women equally.'],
      ['Can the Ishihara test detect tritanopia?', 'No. Ishihara plates screen for red-green deficiency. Blue-yellow defects need other tests, such as arrangement tests or a Cambridge-style test, and an eye doctor can confirm the result.'],
    ],
    sources: ['medlineSw', 'medlineCvd', 'cbaTypes', 'neiCauses', 'machado', 'cct', 'aao'],
    related: ['/color-tests/blue-yellow-test', '/blog/is-color-blindness-genetic', '/color-tools/color-blindness-simulator'],
  },
  {
    url: '/blog/color-blindness-in-children', hub: 'blog', kind: 'article', icon: 'kids', nav: 'Color Blindness in Children',
    h1: 'Color Blindness in Children: Signs, Testing and School Tips',
    title: 'Color Blindness in Children – Signs, When to Test and School Tips',
    description: 'Signs of color blindness in kids, when to get them tested, how to support them at school, and kid-friendly tests and glasses.',
    intro: 'Many color blind children are not identified until well into school. Here is what to watch for and how to help.',
    body: `<h2>Signs to look for</h2>
<ul><li>Trouble learning or naming colors, especially reds, greens, browns and purples.</li><li>Unusual color choices in drawings (for example purple leaves).</li><li>Difficulty with color-coded worksheets, maps or games.</li><li>Frustration or hiding the problem – NEI notes kids may try to hide it.</li></ul>
<h2>When to test</h2>
<p>NEI recommends testing if there is a family history of color vision deficiency or a child seems to have trouble learning colors. Ask your child's eye doctor, or check whether testing is offered at school. At home, try our <a href="/color-tests/color-blind-test-for-kids">shape-based color blind test for kids</a>.</p>
<h2>Support at school</h2>
<p>NEI notes children may need help with some classroom activities. Colour Blind Awareness estimates about 40% of color blind pupils leave school unaware of their condition, so tell teachers. Helpful steps: label colored materials, use patterns as well as colors, avoid red pen on green boards, and choose high-contrast resources (our <a href="/color-tools/contrast-checker">contrast checker</a> can help).</p>
<h2>Glasses for kids?</h2>
<p>Some children enjoy color blind glasses outdoors; they are not a cure. See <a href="/color-blind-glasses/best-color-blind-glasses-for-kids">best color blind glasses for kids</a>. Adults can take the full ${T}.</p>`,
    faq: [['At what age can color blindness be detected?', 'Once a child can name shapes or numbers reliably, simple tests are possible; eye care professionals have methods for younger children.']],
    sources: ['nei', 'cba'],
    related: ['/color-tests/color-blind-test-for-kids', '/color-blind-glasses/best-color-blind-glasses-for-kids', '/color-tools/contrast-checker'],
  },
  {
    url: '/blog/can-women-be-color-blind', hub: 'blog', kind: 'article', icon: 'tests', nav: 'Can Women Be Color Blind?', updated: '2026-12-11',
    h1: 'Can Women Be Color Blind? Genetics Explained',
    title: 'Can Women Be Color Blind? Odds, Carriers and Inheritance',
    description: 'Yes, about 1 in 200 women are color blind. How X-linked inheritance works, when a daughter can be color blind, what carriers pass to sons, and the tetrachromat question.',
    intro: 'Yes – about 1 in 200 women are color blind. Here is why it is so much rarer than in men.',
    body: `<h2>The X chromosome explains it</h2>
<p>The genes for the red and green cone pigments sit on the X chromosome. Men have one X; women have two. A man with one altered copy is color blind. A woman usually needs altered copies on both X chromosomes, which is much less likely. That is why Colour Blind Awareness reports about 8% of men but 0.5% of women with red-green deficiency, and why AAO says it is usually passed from mother to son. The survey figures, including Birch’s 2012 review, are collected in <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<h2>Carriers</h2>
<p>A woman with one altered copy is a carrier. She usually has typical color vision, but each of her sons has a 50% chance of being color blind and each daughter a 50% chance of being a carrier. A color blind father passes the gene to all of his daughters (making them carriers or, if their mother also passes it on, color blind) and to none of his sons.</p>
<h2>Blue-yellow is different</h2>
<p>Tritan defects involve a gene that is not on the X chromosome, so they affect women and men about equally – though they are rare. Acquired color vision loss also affects both sexes.</p>
<h2>Check your vision</h2>
<p>To see the odds for your own family, use the <a href="/color-tools/color-blindness-inheritance-calculator">color blindness inheritance calculator</a>. Take our ${T}. If you are a carrier, consider testing your children with the <a href="/color-tests/color-blind-test-for-kids">kids test</a>.</p>`,
    faq: [
      ['How common is color blindness in women?', 'Colour Blind Awareness reports red-green color vision deficiency in about 0.5% of women (roughly 1 in 200), compared with about 8% of men.'],
      ['Can a woman be color blind if her father is not?', 'Inherited red-green color blindness usually needs an altered gene from both parents, and a father passes his only X chromosome to every daughter, so this is uncommon. Blue-yellow (tritan) defects and achromatopsia are not X-linked, and color vision can also change because of eye disease or medicines.'],
      ['If I am a carrier, will my children be color blind?', 'Each son has a 50% chance of being color blind and each daughter a 50% chance of being a carrier. A daughter is color blind only if she also inherits an altered gene from her father.'],
      ['Do color blind women see the same as color blind men?', 'Yes. The types (protan, deutan, tritan) and severities are the same, and so are the practical options such as labeling, apps and, for some people, color blind glasses.'],
      ['Can a woman have extra color vision instead?', 'Some carriers may have four cone types, but research has found functional four-color vision only rarely, and no online test can detect it. See <a href="/blog/tetrachromacy">tetrachromacy</a>.'],
    ],
    sources: ['cba', 'aao', 'nei', 'jordan'],
    related: ['/blog/how-common-is-color-blindness', '/blog/tetrachromacy', '/color-tests/ishihara-test', '/color-blind-glasses'],
  },
  {
    url: '/blog/designing-for-color-blindness', hub: 'blog', kind: 'article', icon: 'palette', nav: 'Designing for Color Blindness',
    h1: 'Designing for Color Blindness: Accessible Color in Practice',
    title: 'Designing for Color Blindness – Accessible Charts, UI and Print',
    description: 'How to design for color blind users: never rely on color alone, use contrast and lightness, choose safe palettes, and test with simulators.',
    intro: 'With about 1 in 12 men color blind, accessible color is not an edge case. These principles make charts, apps and print work for everyone.',
    body: `<h2>1. Never rely on color alone</h2>
<p>WCAG 2.2 success criterion 1.4.1 says color must not be the only visual means of conveying information. Add text labels, icons, patterns or position. A red/green "status dot" should also say "Error" or "OK".</p>
<h2>2. Use lightness contrast</h2>
<p>Color blind users still see lightness well. Palettes that step in lightness as well as hue survive every type of color blindness. Check text with our <a href="/color-tools/contrast-checker">contrast checker</a> (4.5:1 for normal text under WCAG AA).</p>
<h2>3. Pick robust hue pairs</h2>
<p>Blue and orange work well for red-green color blind viewers; red/green, green/brown and blue/purple pairs are risky (Colour Blind Awareness lists these among common confusions). Build palettes on the <a href="/color-tools/color-wheel">color wheel</a>, then check them in the <a href="/color-tools/color-blind-palette-checker">palette checker</a>.</p>
<h2>4. Test with simulation</h2>
<p>Run screenshots through the <a href="/color-tools/color-blindness-simulator">color blindness simulator</a>, which uses the Machado, Oliveira and Fernandes (2009) model. Better still, ask color blind users for feedback – and invite your team to take the ${T}.</p>
<h2>5. Charts and maps</h2>
<ul><li>Label lines directly instead of using a color legend.</li><li>Use different markers and dash styles.</li><li>For heat maps, use a sequential palette that changes in lightness.</li></ul>`,
    faq: [['What colors are safest for color blind users?', 'Combinations that differ in lightness, such as dark blue with light orange. Always pair color with another cue.']],
    sources: ['wcag', 'machado', 'cbaTypes', 'nei', 'okabe'],
    related: ['/color-tools/color-blind-palette-checker', '/color-tools/contrast-checker', '/color-tools/color-blindness-simulator'],
  },
  {
    url: '/blog/is-color-blindness-curable', hub: 'blog', kind: 'article', icon: 'simulator', nav: 'Is Color Blindness Curable?',
    h1: 'Is Color Blindness Curable? Treatments and Research',
    title: 'Is Color Blindness Curable? Treatments, Aids and Gene Therapy',
    description: 'Is there a cure for color blindness? What NEI and AAO say about treatment, aids like glasses and apps, acquired causes, and gene therapy research.',
    intro: 'There is no cure for inherited color blindness today, but there are useful aids – and active research.',
    body: `<h2>Inherited color blindness</h2>
<p>AAO states there is no treatment for congenital color blindness and that it usually does not cause significant disability. NEI says there is no cure for inherited color vision deficiency, but most people adjust to it.</p>
<h2>Aids that help</h2>
<ul><li><strong>Glasses and contact lenses</strong> that increase contrast between colors (NEI). See <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a> and our <a href="/color-blind-glasses">glasses guides</a>.</li><li><strong>Apps</strong> that identify colors in photos (NEI) – try our <a href="/color-tools/color-picker">color picker</a>.</li><li><strong>Accessible design</strong> at work and school.</li></ul>
<h2>Acquired color blindness</h2>
<p>If color vision loss comes from another condition or a medicine, treating the cause or adjusting the medicine may help (NEI, AAO).</p>
<h2>Gene therapy research</h2>
<p>In 2009, researchers reported in <em>Nature</em> (Mancuso and colleagues) that gene therapy gave adult squirrel monkeys born with red-green color blindness the ability to distinguish red and green. NEI notes gene therapies are promising for a severe type of color vision deficiency. These are research results, not available treatments.</p>
<p>Know where you stand: take our ${T}.</p>`,
    faq: [['Will color blindness get worse?', 'Inherited color blindness stays stable for life (AAO). Acquired forms can change, so report any change to an eye doctor.']],
    sources: ['aao', 'nei', 'mancuso'],
    related: ['/color-blind-glasses', '/color-tools/color-picker', '/color-tests/ishihara-test'],
  },
];

// Merge: cornerstone first, then posts in a reader-friendly order; deep-dive sections appended before the end.
const order = ['/blog', '/blog/how-does-an-online-color-blind-test-work', '/blog/types-of-color-blindness', '/blog/red-green-color-blindness', '/blog/deuteranopia', '/blog/deuteranomaly', '/blog/protanopia', '/blog/tritanopia-blue-yellow-color-blindness', '/blog/achromatopsia', '/blog/what-causes-color-blindness', '/blog/is-color-blindness-genetic', '/blog/can-women-be-color-blind', '/blog/tetrachromacy', '/blog/color-blind-test-for-kids', '/blog/color-blindness-in-children', '/blog/how-common-is-color-blindness', '/blog/do-color-blind-glasses-work', '/blog/color-blindness-and-driving', '/blog/color-blindness-and-jobs', '/blog/color-blindness-and-gaming', '/blog/living-with-color-blindness', '/blog/ishihara-test-explained', '/blog/color-vision-tests-at-the-eye-doctor', '/blog/is-color-blindness-curable', '/blog/color-blindness-at-school', '/blog/designing-for-color-blindness'];
const all = [...basePages, ...newPosts].map((p) => (DEEP[p.url] ? { ...p, body: p.body + '\n' + DEEP[p.url] } : p));
export const blogPages = order.map((u) => { const p = all.find((x) => x.url === u); if (!p) throw new Error('missing ' + u); return p; });
if (blogPages.length !== all.length) throw new Error('blog order mismatch');
