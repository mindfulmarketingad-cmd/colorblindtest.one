// Color Tests hub. Order = order on the hub page and homepage grid. `extra: true` marks tests beyond the user's core list.
const T = '<a href="/">color blind test</a>';
const disclaimer = '<p class="note"><strong>Screening only, not a medical diagnosis.</strong> Online results depend on your screen and lighting. If you are worried about your color vision, or it has changed, see an optometrist or ophthalmologist.</p>';

export const testPages = [
  {
    url: '/color-tests', hub: 'tests', kind: 'hub', icon: 'tests', nav: 'Color Tests',
    h1: 'Color Tests: Free Online Color Vision Tests',
    title: 'Color Tests – Free Online Color Vision & Color Blindness Tests',
    description: 'Free, interactive color vision tests: Ishihara-style plates, Farnsworth D-100 hue test, lantern test, Cambridge-style test, reaction time and more.',
    intro: 'Every test here runs in your browser, is free, and needs no sign-up. Start with the Ishihara-style test for a quick screen, then use the others to look at your color vision from different angles.',
    body: `<h2>Which test should I take?</h2>
<p>If you only take one, take the <a href="/color-tests/ishihara-test">Ishihara test</a> or the main ${T} on our homepage. It is the fastest way to screen for red-green color blindness, the most common type. The <a href="/color-tests/farnsworth-d100-hue-test">Farnsworth D-100 hue test</a> and the <a href="/color-tests/cambridge-color-test">Cambridge color test</a> look at finer color discrimination and can hint at blue-yellow problems that plate tests miss. The <a href="/color-tests/farnsworth-lantern-test">lantern test</a> mimics the signal-light checks used for some jobs.</p>
<p>Want to know how these methods work? Read our guide: <a href="/blog/how-does-an-online-color-blind-test-work">How does an online color blind test work?</a></p>
${disclaimer}`,
    faq: [
      ['Are online color tests accurate?', 'They are good screening tools, but screens differ in color and brightness, so they cannot replace a clinical exam. Use them to decide whether to book an eye exam, not as a diagnosis.'],
      ['Which test is best for red-green color blindness?', 'Pseudo-isochromatic plate tests such as the <a href="/color-tests/ishihara-test">Ishihara test</a> and our <a href="/color-tests/red-green-test">red-green test</a> are designed for it.'],
      ['Do I need to sign up?', 'No. All tests are free, run in your browser and do not send your answers anywhere.'],
    ],
  },
  {
    url: '/color-tests/ishihara-test', hub: 'tests', kind: 'test', icon: 'ishihara', nav: 'Ishihara Test',
    h1: 'Ishihara Color Blind Test (Free Online Plates)',
    title: 'Ishihara Test – Free Online Ishihara Color Blind Test',
    description: 'Take a free Ishihara-style color blind test with original dot plates. Screens for protan, deutan and tritan color blindness with instant results.',
    card: 'Classic dotted number plates that screen for red-green color blindness.',
    intro: 'Read the number (or shape) hidden in each dotted circle. Our plates are drawn fresh by code every time, in the style of the Ishihara test, and include extra blue-yellow plates.',
    widget: '<div class="test-mount" id="test" data-cvtest data-preset="full"></div>', scripts: ['/js/cvtest.mjs'],
    body: `<h2>What is the Ishihara test?</h2>
<p>The Ishihara test is a set of pseudo-isochromatic plates designed by Japanese ophthalmologist Dr. Shinobu Ishihara and first published in 1917. Each plate is a circle of colored dots. A number is hidden among dots whose colors people with typical vision can tell apart, but which look alike to someone with red-green color blindness. It is still the most widely used screening test for red-green color vision deficiency.</p>
<h2>How our version works</h2>
<p>Our plates are original: the program packs a circle with random dots, then colors the dots inside the figure and outside it so they differ only along one cone's "confusion line". A figure that varies only in what the long-wavelength (red) cones see is invisible to someone without working red cones (protan); one that varies only for the green cones targets deutans; and one that varies for the blue cones targets tritans. Plates come in four difficulty levels, which is how the test estimates severity.</p>
<ul><li><strong>Number or shape mode</strong> – shapes work well for children or anyone who prefers not to read numbers.</li><li><strong>Time limit</strong> – 3, 5 or 7 seconds per plate, or none. Clinical plate tests usually allow about 3 seconds per plate.</li><li><strong>Nothing / Not sure</strong> – please use them instead of guessing.</li></ul>
<h2>Reading your result</h2>
<p>The results screen estimates a type (normal, protan, deutan or a tritan hint) and a severity (mild, moderate or strong). The real Ishihara book cannot detect blue-yellow defects, and neither can most clinicians' plate tests, which is why we add tritan plates. For a second opinion, try the <a href="/color-tests/cambridge-color-test">Cambridge color test</a> or the <a href="/color-tests/farnsworth-d100-hue-test">D-100 hue test</a>, and read <a href="/blog/ishihara-test-explained">the Ishihara test explained</a>.</p>
${disclaimer}`,
    faq: [
      ['How many plates does the real Ishihara test have?', 'Published editions come in 14-, 24- and 38-plate versions. Our online version uses 14 original plates.'],
      ['Can the Ishihara test detect blue-yellow color blindness?', 'No. The original plates target red-green deficiency. Our version adds blue-yellow (tritan) plates as an extra screen.'],
      ['What if I can see every number?', 'That is consistent with typical color vision. Screens vary, so see an eye care professional if you notice color problems in daily life.'],
    ],
    related: ['/blog/ishihara-test-explained', '/color-blind-glasses/best-glasses-for-red-green-color-blindness', '/color-tools/color-blindness-simulator'],
  },
  {
    url: '/color-tests/farnsworth-d100-hue-test', hub: 'tests', kind: 'test', icon: 'd100', nav: 'Farnsworth D-100 Hue Test',
    h1: 'Farnsworth D-100 Hue Test (Online Hue Arrangement)',
    title: 'Farnsworth D-100 Hue Test – Free Online Hue Arrangement Test',
    description: 'Arrange colored chips in hue order in this free online test inspired by the Farnsworth-Munsell 100 Hue test. Get an error score and pattern.',
    card: 'Put rows of colored chips in hue order and get an error score.',
    intro: 'Sort four rows of colored chips into a smooth hue sequence. Your mistakes form a pattern that can point toward protan, deutan or tritan color vision.',
    widget: '<div class="test-mount" data-hue100></div>', scripts: ['/js/hue100.mjs'],
    body: `<h2>About the 100 hue test</h2>
<p>The Farnsworth-Munsell 100 Hue test was developed by Dean Farnsworth in the 1940s. Despite the name, the clinical test uses 85 colored caps of similar lightness and saturation, split across four trays. You place the caps in order between two fixed caps in each tray. People search the name as the "D-100" or "FM-100" test.</p>
<p>Because every cap has about the same lightness, the only way to sort them is by hue. That makes the test more sensitive to subtle color discrimination than plate tests. It is used to grade color discrimination and to monitor acquired color vision changes, not only inherited color blindness.</p>
<h2>How our online version works</h2>
<p>We use 48 on-screen chips with equal CIELAB lightness and chroma, in 4 rows of 11 loose chips. Each chip gets the classic error score: the difference between its number and each neighbor's, minus 2. A perfect row scores 0. The program then compares where your errors cluster with where a simulated protan, deutan or tritan observer would struggle, and reports the closest pattern.</p>
<p>Phones and laptop screens are not color-calibrated, so small error scores are common even with typical vision. For a faster screen, take the main ${T}, or try the shorter <a href="/color-tests/hue-arrangement-test">15-chip hue arrangement test</a>.</p>
${disclaimer}`,
    faq: [
      ['What is a normal score on the 100 hue test?', 'In the clinic, scores depend on age and test conditions. On our simplified 48-chip version, a total error score close to 0 means a near-perfect arrangement.'],
      ['Is the D-100 the same as the D-15?', 'No. The D-15 uses 15 caps and is a quick pass/fail screen for moderate to severe defects; the 100 hue test grades finer discrimination.'],
    ],
    related: ['/blog/how-does-an-online-color-blind-test-work', '/color-tools/color-wheel', '/blog/types-of-color-blindness'],
  },
  {
    url: '/color-tests/farnsworth-lantern-test', hub: 'tests', kind: 'test', icon: 'lantern', nav: 'Farnsworth Lantern Test',
    h1: 'Farnsworth Lantern Test (Signal Light Practice Test)',
    title: 'Farnsworth Lantern Test – Free Online Signal Light Color Test',
    description: 'Practice naming red, green and white signal lights in this free online test inspired by the Farnsworth Lantern (FALANT) used for aviation and maritime jobs.',
    card: 'Name pairs of red, green and white signal lights, like occupational lantern tests.',
    intro: 'Two small lights flash for about two seconds. Name the color of each one: red, green or white. Nine pairs in total.',
    widget: '<div class="test-mount" data-lantern></div>', scripts: ['/js/lantern.mjs'],
    body: `<h2>What is the Farnsworth Lantern Test?</h2>
<p>The Farnsworth Lantern Test (often called FALANT) was developed by Dean Farnsworth for the U.S. Navy in the 1940s. It shows pairs of small lights, one above the other, in red, green or white. The person being tested names both colors. It is designed to answer a practical question: can this person reliably recognize signal lights? Many people with mild red-green color blindness pass it, while people with more severe deficiencies usually do not.</p>
<p>Lantern tests have been used for military, aviation and maritime color vision screening. Rules change and differ by employer and country, so always check the current standard for the job you are applying for. See our overview of <a href="/color-tests/color-vision-test-for-jobs">color vision tests for jobs and driving</a>.</p>
<h2>How our version works</h2>
<p>Our lights use saturated signal-style red, a blue-tinted green and a warm white, shown small on black for two seconds. That copies the idea, not the exact optics: a real lantern uses filtered lamps at a set distance in a darkened room. A perfect score here is encouraging but not proof that you would pass an official lantern test.</p>
<p>For a broader screen, take the main ${T}. If you already know you are color blind, our guide to <a href="/blog/color-blindness-and-driving">color blindness and driving</a> covers how people cope with traffic lights.</p>
${disclaimer}`,
    faq: [
      ['Can I fail a lantern test and still drive?', 'Lantern tests are occupational screens. Standard driver licensing rules are separate; check with your licensing authority.'],
      ['Why is the green light bluish?', 'Signal greens are usually blue-green so that people with red-green color blindness can tell them from red and yellow more easily.'],
    ],
    related: ['/color-tests/color-vision-test-for-jobs', '/blog/color-blindness-and-jobs', '/color-tests/reaction-time-test'],
  },
  {
    url: '/color-tests/reaction-time-test', hub: 'tests', kind: 'test', icon: 'reaction', nav: 'Reaction Time Test',
    h1: 'Reaction Time Test (Visual Reaction Speed)',
    title: 'Reaction Time Test – Check Your Visual Reaction Speed Online',
    description: 'Free visual reaction time test: wait for the panel to change color, tap as fast as you can, and get your average over five rounds in milliseconds.',
    card: 'Tap the moment the panel changes color and see your speed in ms.',
    intro: 'Tap to start, wait for the panel to turn green, then tap as fast as you can. Five rounds, averaged.',
    widget: '<div class="test-mount" data-reaction></div>', scripts: ['/js/reaction.mjs'],
    body: `<h2>What this test measures</h2>
<p>Simple visual reaction time is the delay between something appearing and you responding to it. Your score combines the time your eyes and brain need to detect the change, the time to send a signal to your hand, and your device's display and input delay. That last part can add tens of milliseconds, so compare scores on the same device rather than with friends on different phones.</p>
<h2>Tips for a fair score</h2>
<ul><li>Sit comfortably with your finger or mouse ready.</li><li>Do not anticipate: tapping early restarts the round.</li><li>Take the test a few times; the first round is often slower.</li></ul>
<h2>Reaction time and color</h2>
<p>We use a dark panel that switches to bright green because a large, high-contrast change is easy for everyone to see, including people with color blindness. Color-coded alerts that rely only on hue can be slower or harder to notice for color blind people, which is one reason accessible design uses brightness and shape as well as color. Learn more in <a href="/blog/designing-for-color-blindness">designing for color blindness</a>, or check your color vision with our ${T}.</p>
<p class="note">This is a casual speed test, not a medical or driving fitness assessment.</p>`,
    faq: [['Why is my score different on my phone and computer?', 'Screens and touch or mouse hardware add different amounts of delay, so scores are only comparable on the same device.']],
    related: ['/color-tests/farnsworth-lantern-test', '/blog/designing-for-color-blindness', '/color-tools/colors-screen'],
  },
  {
    url: '/color-tests/cambridge-color-test', hub: 'tests', kind: 'test', icon: 'cambridge', nav: 'Cambridge Color Test',
    h1: 'Cambridge Color Test (Online, Cambridge-Style)',
    title: 'Cambridge Color Test – Free Online Cambridge-Style Color Vision Test',
    description: 'Find the gap in a dotted C in this free Cambridge-style color test. An adaptive staircase estimates your red, green and blue color thresholds.',
    card: 'Find the gap in a dotted C; it adapts to measure your color thresholds.',
    intro: 'A ring of dots with a gap, like the letter C, hides in a field of dots. Tap the arrow that points to the gap. The test gets harder or easier depending on your answers.',
    widget: '<div class="test-mount" data-cct></div>', scripts: ['/js/cct.mjs'],
    body: `<h2>About the Cambridge Colour Test</h2>
<p>The Cambridge Colour Test was developed at the University of Cambridge by John Mollon and colleagues, and described in the scientific literature in the 1990s (Regan, Reffin and Mollon, <em>Vision Research</em>, 1994). It shows a Landolt C – a ring with a gap – made of dots that vary randomly in size and brightness, so only color can reveal the C. The computer changes the color difference after every answer to find the smallest difference you can see along the protan, deutan and tritan axes.</p>
<h2>How our version works</h2>
<p>Our test is an original, simplified version of the same idea. The C and the background differ only in what one cone type sees, and dot brightness is randomized to hide brightness cues. Three interleaved staircases (one per cone axis) lower the difference after two correct answers in a row and raise it after a miss. Your threshold is the average at the last few turning points. Unlike plate tests, it can pick up <a href="/blog/tritanopia-blue-yellow-color-blindness">blue-yellow (tritan) problems</a>.</p>
<p>Because your screen is not calibrated, compare the three axes with each other rather than reading the numbers as clinical values. Take the main ${T} too, and see <a href="/blog/how-does-an-online-color-blind-test-work">how online color blind tests work</a>.</p>
${disclaimer}`,
    faq: [
      ['Why do I have to guess sometimes?', 'Adaptive tests deliberately push to the edge of what you can see. Guessing is expected and the staircase accounts for it.'],
      ['Can this test detect tritan color blindness?', 'It includes a tritan axis, so it can flag raised blue-yellow thresholds, but only a clinical exam can confirm it.'],
    ],
    related: ['/blog/tritanopia-blue-yellow-color-blindness', '/color-tests/blue-yellow-test', '/color-blind-glasses/best-color-blind-glasses'],
  },
  {
    url: '/color-tests/color-personality-test', hub: 'tests', kind: 'test', icon: 'personality', nav: 'Color Personality Test',
    h1: 'Color Personality Test (Just for Fun)',
    title: 'Color Personality Test – What Do Your Favorite Colors Say?',
    description: 'A quick, fun color personality quiz: pick your favorite colors in 7 questions and discover your color type. Entertainment only.',
    card: 'Pick favorite colors in 7 quick questions and get your color type.',
    intro: 'Seven quick picks, six color types. This quiz is entertainment – it is not a psychological test and says nothing about your color vision.',
    widget: '<div class="test-mount" data-personality></div>', scripts: ['/js/personality.mjs'],
    body: `<h2>Is color personality real?</h2>
<p>Color preferences are real and partly personal, partly cultural, and they change with mood and context. Color psychology research has found some links between colors and feelings, but there is no scientific evidence that a favorite color determines your personality. Treat the result as a conversation starter, not a label.</p>
<h2>The six color types</h2>
<ul><li><strong>The Spark</strong> (red) – bold, warm picks.</li><li><strong>The Connector</strong> (orange) – sociable, friendly picks.</li><li><strong>The Optimist</strong> (yellow) – bright, sunny picks.</li><li><strong>The Steady One</strong> (green) – calm, natural picks.</li><li><strong>The Thinker</strong> (blue) – cool, deep picks.</li><li><strong>The Dreamer</strong> (purple) – rich, imaginative picks.</li></ul>
<h2>What if I am color blind?</h2>
<p>You can still enjoy the quiz: pick whatever you like the look of. If some swatches look alike, that can be a sign of color vision deficiency – take our ${T} to check, or try the <a href="/color-tools/color-blindness-simulator">color blindness simulator</a> to see how colors shift for others.</p>`,
    faq: [['Does this test check color blindness?', 'No. For that, take the <a href="/">color blind test</a> on our homepage.']],
    related: ['/color-tools/color-wheel', '/color-tools/color-picker', '/blog/types-of-color-blindness'],
  },
  {
    url: '/color-tests/red-green-test', hub: 'tests', kind: 'test', icon: 'redgreen', nav: 'Red-Green Color Blind Test', extra: true,
    h1: 'Red-Green Color Blind Test',
    title: 'Red-Green Color Blind Test – Protan vs Deutan Online Test',
    description: 'A focused red-green color blind test with protan and deutan plates at four difficulty levels to estimate your type and severity.',
    card: 'Extra protan and deutan plates to tell red-weak from green-weak.',
    intro: 'This version skips most blue-yellow plates and doubles up on red-weak and green-weak plates, which helps separate protan from deutan.',
    widget: '<div class="test-mount" data-cvtest data-preset="redgreen"></div>', scripts: ['/js/cvtest.mjs'],
    body: `<h2>Who should take this test</h2>
<p>Take it if the main ${T} said "red-green, type unclear", or if you already know you are red-green color blind and want to know whether you are protan or deutan. That matters when choosing <a href="/color-blind-glasses/best-glasses-for-red-green-color-blindness">color blind glasses</a>, because some lenses come in separate protan and deutan versions.</p>
<h2>Protan vs deutan in brief</h2>
<p>About 8% of men and 0.5% of women have red-green color vision deficiency, according to Colour Blind Awareness. Of affected men, roughly 5 in 8 are deuteranomalous (green-weak). Protans (red-weak) also see reds as darker. Read the full comparison: <a href="/blog/red-green-color-blindness">protanopia vs deuteranopia</a>.</p>
${disclaimer}`,
    faq: [['Can I be both protan and deutan?', 'Inherited red-green deficiency is normally one or the other. If results are mixed, screen conditions are often the reason; see an eye care professional.']],
    related: ['/blog/red-green-color-blindness', '/color-blind-glasses/enchroma-vs-pilestone', '/color-tools/color-blindness-simulator'],
  },
  {
    url: '/color-tests/blue-yellow-test', hub: 'tests', kind: 'test', icon: 'blueyellow', nav: 'Blue-Yellow (Tritan) Test', extra: true,
    h1: 'Blue-Yellow Color Blind Test (Tritan Test)',
    title: 'Blue-Yellow Color Blind Test – Free Online Tritan Test',
    description: 'Screen for blue-yellow (tritan) color blindness with original dot plates that target the short-wavelength blue cones.',
    card: 'Plates aimed at the blue cones to screen for tritan deficiency.',
    intro: 'Most plates in this test vary only for the blue (short-wavelength) cones, which is what tritan color vision deficiency affects.',
    widget: '<div class="test-mount" data-cvtest data-preset="tritan"></div>', scripts: ['/js/cvtest.mjs'],
    body: `<h2>About tritan color blindness</h2>
<p>Blue-yellow color vision deficiency comes from missing or faulty short-wavelength (S, or "blue") cones. Inherited tritan defects are rare – Colour Blind Awareness puts tritan and total color blindness at perhaps 1 in 30,000–50,000 people. Blue-yellow changes can also be acquired, for example with some eye diseases or medicines, so a new problem with blues and yellows is a reason to see an eye doctor promptly.</p>
<p>The classic Ishihara plates cannot detect tritan defects, which is why this separate test exists. Learn more in <a href="/blog/tritanopia-blue-yellow-color-blindness">tritanopia: blue-yellow color blindness</a>, or take the full ${T}.</p>
${disclaimer}`,
    faq: [['Can glasses help blue-yellow color blindness?', 'Some brands sell lenses for blue-yellow deficiency; see our <a href="/color-blind-glasses/best-color-blind-glasses">best color blind glasses</a> guide. Results vary.']],
    related: ['/blog/tritanopia-blue-yellow-color-blindness', '/color-tests/cambridge-color-test', '/color-blind-glasses/best-color-blind-glasses'],
  },
  {
    url: '/color-tests/color-blind-test-for-kids', hub: 'tests', kind: 'test', icon: 'kids', nav: 'Kids\' Shape Test', extra: true,
    h1: 'Kids\' Color Vision Test (Shapes)',
    title: 'Kids\' Color Vision Test – Interactive Shape Plates, No Numbers',
    description: 'An interactive color vision screener for young children: 8 dotted plates with hidden shapes instead of numbers, no timer and big buttons.',
    card: 'Shapes instead of numbers, big buttons and no timer.',
    intro: 'Children who cannot read numbers yet can name a circle, square, triangle or star. This short test uses only the clearest plates and has no timer.',
    widget: '<div class="test-mount" data-cvtest data-preset="kids" data-mode="symbol"></div>', scripts: ['/js/cvtest.mjs'],
    body: `<h2>Tips for parents</h2>
<ul><li>Sit next to your child, but let them answer without hints.</li><li>Check they know the four shape names before you start.</li><li>Use a tablet or computer at full brightness rather than a small phone.</li></ul>
<p>The National Eye Institute notes that kids with color vision deficiency may try to hide it, and recommends getting a child's eyes tested if there is a family history or they seem to have trouble learning colors. Read our guide to <a href="/blog/color-blindness-in-children">color blindness in children</a>, and see <a href="/color-blind-glasses/best-color-blind-glasses-for-kids">color blind glasses for kids</a>. Adults can take the full ${T}.</p>
${disclaimer}`,
    faq: [['At what age can kids take this test?', 'Most children who can reliably name the four shapes can try it. Clinical testing is available for younger children through an eye care professional.']],
    related: ['/blog/color-blind-test-for-kids', '/blog/color-blindness-in-children', '/color-blind-glasses/best-color-blind-glasses-for-kids', '/blog/how-common-is-color-blindness'],
  },
  {
    url: '/color-tests/hue-arrangement-test', hub: 'tests', kind: 'test', icon: 'hue15', nav: '15-Chip Hue Arrangement Test', extra: true,
    h1: 'Hue Arrangement Test (15 Chips)',
    title: 'Hue Arrangement Test – Free 15-Chip Color Ordering Test',
    description: 'A quick color ordering test with 15 chips, in the style of the Farnsworth D-15. Arrange chips by hue and see your error pattern.',
    card: 'A quick D-15-style ordering test with 15 color chips.',
    intro: 'Starting from the fixed chip, tap the chip closest in color to the last one placed until all 15 are in a row.',
    widget: '<div class="test-mount" data-huetest></div>', scripts: ['/js/hue.mjs'],
    body: `<h2>About 15-cap hue tests</h2>
<p>Short hue arrangement tests such as the Farnsworth D-15 use 15 caps spanning the hue circle. They are quick and are designed to separate moderate-to-severe color vision deficiency from milder forms. People with protan, deutan or tritan defects tend to make characteristic "crossings" across the hue circle. Our version compares your order with the order a simulated dichromat would produce.</p>
<p>For a more detailed version with 48 chips, try the <a href="/color-tests/farnsworth-d100-hue-test">Farnsworth D-100 hue test</a>. For a quick screen, take the main ${T}.</p>
${disclaimer}`,
    faq: [['Is a perfect order a pass?', 'A near-perfect order is consistent with typical color vision, but an online version is only a screen.']],
    related: ['/color-tests/farnsworth-d100-hue-test', '/blog/types-of-color-blindness', '/color-tools/color-wheel'],
  },
  {
    url: '/color-tests/color-vision-test-for-jobs', hub: 'tests', kind: 'test', icon: 'jobs', nav: 'Color Vision Test for Jobs & Driving', extra: true,
    h1: 'Color Vision Test for Jobs and Driving',
    title: 'Color Vision Test for Jobs & Driving – Standards and Free Practice Test',
    description: 'Which jobs require a color vision test, what commercial driving and aviation rules say, and a free quick practice color test.',
    card: 'What jobs and licences ask for, plus a quick practice test.',
    intro: 'Some jobs need reliable color recognition. Here is what common standards ask for, plus a quick practice screen.',
    widget: '<div class="test-mount" data-cvtest data-preset="quick"></div>', scripts: ['/js/cvtest.mjs'],
    body: `<h2>Common standards (United States)</h2>
<table class="tbl"><thead><tr><th>Area</th><th>What the rule asks</th><th>Source</th></tr></thead><tbody>
<tr><td>Commercial motor vehicle drivers (interstate)</td><td>The ability to recognize the colors of traffic signals and devices showing standard red, green and amber.</td><td>49 CFR 391.41(b)(10), FMCSA</td></tr>
<tr><td>Pilots</td><td>FAA medical standards require the ability to perceive the colors necessary for safe performance of airman duties; alternative tests are available.</td><td>14 CFR Part 67, FAA</td></tr>
<tr><td>Standard driver's licence</td><td>Rules vary by state; many do not require normal color vision for a standard licence. Check your DMV.</td><td>State licensing authorities</td></tr>
</tbody></table>
<p>Other fields that often screen color vision include electrical and electronics work (color-coded wiring), the military, policing and firefighting, maritime work, and some laboratory and design roles. Employers set their own policies, and the test used (plates, lantern or anomaloscope) matters. Read <a href="/blog/color-blindness-and-jobs">color blindness and jobs</a> and <a href="/blog/color-blindness-and-driving">color blindness and driving</a>.</p>
<h2>Practice is not certification</h2>
<p>This quick screen and our <a href="/color-tests/farnsworth-lantern-test">lantern test</a> can help you see where you stand, but only an authorized examiner can certify you. Color blind glasses are generally <strong>not</strong> accepted for occupational color vision tests – see <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a> For a fuller screen, take the main ${T}.</p>
${disclaimer}`,
    faq: [['Can I wear color blind glasses during a job color vision test?', 'Generally no – tinted lenses can distort plate tests, and many standards prohibit them. Check with the examiner.']],
    related: ['/blog/color-blindness-and-jobs', '/blog/color-blindness-and-driving', '/color-tests/farnsworth-lantern-test'],
  },
];
