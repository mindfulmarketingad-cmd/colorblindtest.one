const T = '<a href="/">color blind test</a>';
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
<p>Wondering whether you see colors normally? Take our ${T}.</p>${local}`,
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
    description: 'Paste up to 8 hex colors to see your palette with protanopia, deuteranopia, tritanopia and achromatopsia, with too-similar pairs flagged.',
    card: 'Paste a palette and see which colors collapse for color blind viewers.',
    intro: 'Paste a palette of 2–8 colors. We simulate each type of color blindness and flag pairs that become hard to tell apart.',
    widget: '<div class="tool-mount" data-tool="palette"></div>', scripts: ['/js/tools.mjs'],
    body: `<h2>How pairs are flagged</h2>
<p>After simulation, every pair of colors is compared in CIELAB. Pairs with a color difference (ΔE76) under 11 are flagged as too similar. That threshold is our practical rule of thumb for small chart elements, not a formal standard; larger areas can get away with less. Make palettes more robust by varying lightness, not just hue, and by adding labels or patterns.</p>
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
