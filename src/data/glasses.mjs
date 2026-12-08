const T = '<a href="/">color blind test</a>';
const how = `<h2>How we chose these glasses</h2>
<p>We only list products we could verify on Amazon, and the details come from the listings themselves (frame size, lens types, return terms). We do not show prices or star ratings because they change constantly – use the "Check price on Amazon" buttons for current details. We have not run our own wear tests, and nobody paid for placement.</p>`;
const caveat = `<p class="note"><strong>Important:</strong> color blind glasses do not cure color blindness, and they do not help everyone. They tend to work best for anomalous trichromats (mild to moderate red-green deficiency). Most are not accepted for occupational color vision tests. Read <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a> first.</p>`;

export const glassesPages = [
  {
    url: '/color-blind-glasses', hub: 'glasses', kind: 'hub', icon: 'glasses', nav: 'Color Blind Glasses',
    h1: 'Color Blind Glasses: Buying Guides and Reviews',
    title: 'Color Blind Glasses – Buying Guides, Comparisons and Top Picks',
    description: 'Independent guides to color blind glasses: best overall, best for red-green, kids, indoor vs outdoor, over prescription glasses, and EnChroma vs Pilestone.',
    intro: 'Color blind glasses use special filters to make some colors easier to tell apart. They are not a cure, and they do not work for everyone – these guides help you choose wisely.',
    body: `{{disclosure}}
<h2>Start with your type</h2>
<p>The single most useful thing you can do before buying is find out whether you are protan or deutan, and how strong your deficiency is. Many lenses come in separate versions. Take our free ${T} or the focused <a href="/color-tests/red-green-test">red-green test</a> first.</p>
<h2>How color blind glasses work</h2>
<p>Most color blind glasses use a multi-notch filter that removes narrow bands of light where the red and green cone responses overlap most. That exaggerates the difference between what the two cone types report, which can make reds and greens look more saturated and distinct. The National Eye Institute describes such glasses and contacts as working "by increasing the contrast between colors". If you are missing a cone type entirely (dichromacy), there is less for the filter to work with.</p>
${caveat}`,
    faq: [
      ['Do color blind glasses work?', 'For some people, especially with mild to moderate red-green deficiency, they make some colors easier to distinguish. They do not restore normal color vision. See <a href="/blog/do-color-blind-glasses-work">our evidence review</a>.'],
      ['Which brand is best?', 'EnChroma and Pilestone are the best-known. Compare them in <a href="/color-blind-glasses/enchroma-vs-pilestone">EnChroma vs Pilestone</a>.'],
      ['Do I need my type before buying?', 'Yes, ideally. Protan and deutan lenses differ. Take the <a href="/">color blind test</a> first.'],
    ],
  },
  {
    url: '/color-blind-glasses/best-color-blind-glasses', hub: 'glasses', kind: 'guide', icon: 'glasses', nav: 'Best Color Blind Glasses',
    h1: 'Best Color Blind Glasses (2026 Buying Guide)',
    title: 'Best Color Blind Glasses 2026 – Top Picks for Every Type',
    description: 'Our picks for the best color blind glasses in 2026, from EnChroma and Pilestone, for red-green, blue-yellow, kids, indoor use and over prescription glasses.',
    card: 'Top picks for every type and budget.',
    intro: 'The best color blind glasses are the ones matched to your type and to where you will wear them. Here are our picks, chosen from listings we verified.',
    body: `{{disclosure}}
<h2>Quick picks</h2>
<ul><li><strong>Best everyday outdoor:</strong> EnChroma California</li><li><strong>Best indoor or outdoor in one frame style:</strong> EnChroma Eton</li><li><strong>Best budget for mild to moderate red-green:</strong> Pilestone TP-012</li><li><strong>Best for strong red-green:</strong> Pilestone TP-025</li><li><strong>Best for kids:</strong> EnChroma Skypark</li><li><strong>Best over prescription glasses:</strong> EnChroma Avalon</li><li><strong>Blue-yellow and clip-on options:</strong> Pilestone multi-style listing</li></ul>
{{product:enchroma-california}}
{{product:enchroma-eton}}
{{product:pilestone-tp012}}
{{product:pilestone-tp025}}
{{product:enchroma-skypark}}
{{product:enchroma-avalon}}
{{product:pilestone-styles}}
<h2>How to choose</h2>
<ol><li><strong>Know your type.</strong> Take the ${T}. Deutan is the most common type; protan lenses differ.</li><li><strong>Pick indoor or outdoor.</strong> Outdoor lenses are dark sunglasses; indoor lenses let more light through. See <a href="/color-blind-glasses/best-outdoor-and-indoor-color-blind-glasses">indoor vs outdoor</a>.</li><li><strong>Check the return policy.</strong> Results vary from person to person. EnChroma's listings state a 60-day money-back guarantee; Pilestone states a 60-day US return policy.</li></ol>
${how}
${caveat}`,
    faq: [['Are cheaper color blind glasses worth it?', 'Budget lenses can help some people with milder deficiencies. A good return policy matters more than price, because results are individual.'], ['Can I get prescription color blind glasses?', 'Some brands offer prescription versions, and fitover frames like the <a href="/color-blind-glasses/color-blind-glasses-over-prescription-glasses">EnChroma Avalon</a> go over your glasses.']],
    related: ['/blog/do-color-blind-glasses-work', '/color-tests/ishihara-test', '/blog/types-of-color-blindness'],
  },
  {
    url: '/color-blind-glasses/best-glasses-for-red-green-color-blindness', hub: 'glasses', kind: 'guide', icon: 'redgreen', nav: 'Best for Red-Green',
    h1: 'Best Glasses for Red-Green Color Blindness',
    title: 'Best Glasses for Red-Green Color Blindness (Protan & Deutan) 2026',
    description: 'The best glasses for red-green color blindness, with separate advice for deutan and protan types and for mild versus strong deficiency.',
    card: 'Deutan and protan picks for mild to strong deficiency.',
    intro: 'Red-green color blindness covers four inherited conditions – protanomaly, protanopia, deuteranomaly and deuteranopia. The right lens depends on which you have and how strong it is.',
    body: `{{disclosure}}
<h2>Deutan or protan?</h2>
<p>Colour Blind Awareness estimates that of the roughly 8% of men with inherited color vision deficiency, about 5% are deuteranomalous, 1% deuteranopes, 1% protanomalous and 1% protanopes. So deutan lenses suit most buyers, but if you are protan – reds look dark to you – choose a protan lens where the brand offers one. Unsure? Take the <a href="/color-tests/red-green-test">red-green test</a> or the main ${T}.</p>
<h2>For deutan or protan (choose the lens)</h2>
{{product:enchroma-california}}
{{product:enchroma-eton}}
<h2>For mild to moderate red-green, on a budget</h2>
{{product:pilestone-tp012}}
<h2>For strong or severe red-green</h2>
{{product:pilestone-tp025}}
<h2>What to expect</h2>
<p>Expect some colors to look more saturated and some pairs easier to separate, not "normal" color vision. Many people notice the most difference outdoors in bright light. Learn about the evidence in <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a> and the differences between types in <a href="/blog/red-green-color-blindness">protanopia vs deuteranopia</a>.</p>
${how}${caveat}`,
    faq: [['Do glasses work for deuteranopia?', 'Results are usually weaker for dichromats (missing a cone type) than for anomalous trichromats, but some people still notice a difference.']],
    related: ['/blog/red-green-color-blindness', '/color-tests/red-green-test', '/color-tools/color-blindness-simulator'],
  },
  {
    url: '/color-blind-glasses/best-color-blind-glasses-for-kids', hub: 'glasses', kind: 'guide', icon: 'kids', nav: 'Best for Kids',
    h1: 'Best Color Blind Glasses for Kids',
    title: 'Best Color Blind Glasses for Kids (2026) – Sizes, Ages and Tips',
    description: 'Color blind glasses for children: kid-sized frames, how to confirm your child\'s type first, and what to expect at school and outdoors.',
    card: 'Kid-sized frames and tips for parents.',
    intro: 'Kids need smaller frames, durable materials and a confirmed color vision type. Here is what to look for and our pick.',
    body: `{{disclosure}}
<h2>Before you buy: confirm the type</h2>
<p>Have your child's color vision checked by an eye care professional, and try our <a href="/color-tests/color-blind-test-for-kids">shape-based color blind test for kids</a> at home. The National Eye Institute suggests testing if there is a family history or a child seems to struggle with learning colors.</p>
<h2>Our pick</h2>
{{product:enchroma-skypark}}
<h2>Smaller faces and prescription wearers</h2>
<p>If your child already wears prescription glasses, a small fitover may work – check the fit limits on the listing.</p>
{{product:enchroma-avalon}}
<h2>Tips for parents</h2>
<ul><li>Outdoor lenses are sunglasses; they are not meant for classrooms.</li><li>Tell teachers about your child's color vision – glasses or not, color-coded worksheets can be a problem. See <a href="/blog/color-blindness-in-children">color blindness in children</a>.</li><li>Keep expectations realistic: glasses help some kids enjoy color more, but they are not a cure.</li></ul>
${how}${caveat}`,
    faq: [['What age can kids wear color blind glasses?', 'The EnChroma Skypark listing says it is designed for children 8+ and teens. Check each product\'s sizing.']],
    related: ['/blog/color-blind-test-for-kids', '/blog/color-blindness-in-children', '/color-tests/color-blind-test-for-kids', '/blog/how-common-is-color-blindness'],
  },
  {
    url: '/color-blind-glasses/best-outdoor-and-indoor-color-blind-glasses', hub: 'glasses', kind: 'guide', icon: 'screen', nav: 'Best Outdoor & Indoor',
    h1: 'Best Outdoor and Indoor Color Blind Glasses',
    title: 'Indoor vs Outdoor Color Blind Glasses – Best Picks for Each (2026)',
    description: 'Outdoor color blind glasses are sunglasses; indoor lenses let more light through for screens and rooms. Our picks for each and how to choose.',
    card: 'Sunglass-strength vs indoor lenses, and picks for each.',
    intro: 'The filters in color blind glasses absorb light. Outdoors that is fine; indoors you need a lighter lens. Here is how to choose.',
    body: `{{disclosure}}
<h2>Why indoor and outdoor lenses differ</h2>
<p>EnChroma explains that its Cx1 lenses are Category 1 filters (about 44–80% light transmission) for indoor and lower light, while Cx3 lenses are Category 3 (about 9–18%), typical of sunglasses. A sunglass-strength lens indoors makes everything too dark; an indoor lens outdoors may not give the best effect in bright sun.</p>
<h2>Best outdoor</h2>
{{product:enchroma-california}}
<h2>Indoor or outdoor in the same frame style</h2>
{{product:enchroma-eton}}
<h2>Indoor and outdoor, budget</h2>
{{product:pilestone-tp012}}
<p>Pilestone also lists an indoor Lens C model (TP-021) in its multi-style listing:</p>
{{product:pilestone-styles}}
<h2>Tips</h2>
<ul><li>For screens and gaming, choose an indoor lens. You can also check designs with our <a href="/color-tools/color-blindness-simulator">simulator</a>.</li><li>Never wear sunglass-strength lenses for night driving.</li></ul>
${how}${caveat}`,
    faq: [['Can I wear outdoor color blind glasses inside?', 'You can, but they are as dark as sunglasses, so most people find them too dim indoors.']],
    related: ['/blog/do-color-blind-glasses-work', '/color-tools/color-blindness-simulator', '/blog/color-blindness-and-driving'],
  },
  {
    url: '/color-blind-glasses/enchroma-vs-pilestone', hub: 'glasses', kind: 'guide', icon: 'glasses', nav: 'EnChroma vs Pilestone',
    h1: 'EnChroma vs Pilestone: Which Color Blind Glasses Are Better?',
    title: 'EnChroma vs Pilestone – Color Blind Glasses Compared (2026)',
    description: 'EnChroma vs Pilestone compared: lens technology, protan/deutan options, indoor vs outdoor, blue-yellow lenses, returns and who each brand suits.',
    card: 'The two best-known brands, compared side by side.',
    intro: 'EnChroma and Pilestone are the two names most people meet first. They take different approaches to lens choice and price.',
    body: `{{disclosure}}
<h2>At a glance</h2>
<table class="tbl"><thead><tr><th></th><th>EnChroma</th><th>Pilestone</th></tr></thead><tbody>
<tr><td>How lenses are chosen</td><td>By type: Outdoor Deutan, Outdoor Protan, Indoor Universal</td><td>By lens letter: A (mild/moderate red-green), B (strong red-green), C (indoor), D (red deficiency), E (blue-yellow)</td></tr>
<tr><td>Blue-yellow option</td><td>Not offered in the listings we checked</td><td>Yes, Lens E and other blue/yellow models in its multi-style listing</td></tr>
<tr><td>Kids frames</td><td>Yes (e.g. Skypark, 8+)</td><td>Pilestone lists a kids model (TP-022) on its listings</td></tr>
<tr><td>Fitover for prescription glasses</td><td>Yes (e.g. Avalon)</td><td>Clip-on models</td></tr>
<tr><td>Returns (per Amazon listings)</td><td>60-day money-back guarantee, 2-year limited warranty</td><td>60-day return policy in the US</td></tr>
<tr><td>Price</td><td colspan="2">Generally higher for EnChroma; check current prices on Amazon</td></tr>
</tbody></table>
<h2>EnChroma picks</h2>
{{product:enchroma-california}}
{{product:enchroma-eton}}
<h2>Pilestone picks</h2>
{{product:pilestone-tp012}}
{{product:pilestone-tp025}}
<h2>Which should you choose?</h2>
<p>If you know you are deutan or protan and want type-specific lenses with a long trial period, EnChroma is the safer bet. If you want to spend less, have blue-yellow deficiency, or want a clip-on, Pilestone's range is wider. Pilestone's own listing says there is a 10–15% chance its glasses will not work for a given person even with the recommended lens – a reminder that results are individual. Take our ${T} first and read <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a></p>
${how}${caveat}`,
    faq: [['Are Pilestone glasses as good as EnChroma?', 'They use different lens designs and prices. Some users prefer one, some the other; a return window lets you find out.']],
    related: ['/blog/do-color-blind-glasses-work', '/color-tests/red-green-test', '/blog/red-green-color-blindness'],
  },
  {
    url: '/color-blind-glasses/color-blind-glasses-over-prescription-glasses', hub: 'glasses', kind: 'guide', icon: 'glasses', nav: 'Over Prescription Glasses',
    h1: 'Color Blind Glasses Over Prescription Glasses',
    title: 'Color Blind Glasses Over Prescription Glasses – Fitovers & Clip-Ons',
    description: 'Wear glasses already? Your options for color blind lenses: fitover frames, clip-ons and prescription color blind lenses, with fit tips.',
    card: 'Fitovers, clip-ons and prescription options.',
    intro: 'If you already wear prescription glasses you have three options: a fitover frame, a clip-on, or prescription color blind lenses.',
    body: `{{disclosure}}
<h2>Option 1: Fitover frames</h2>
<p>Fitovers are larger wrap frames that sit over your glasses. Measure your current frame width and lens height and compare with the listing.</p>
{{product:enchroma-avalon}}
<h2>Option 2: Clip-ons</h2>
<p>Clip-ons attach to the front of your glasses. Pilestone lists several clip-on models (for example TP-018, TP-029 and blue-yellow TP-047) in its multi-style listing.</p>
{{product:pilestone-styles}}
<h2>Option 3: Prescription color blind lenses</h2>
<p>EnChroma says its lenses can be made with single-vision or progressive prescriptions. That is the most comfortable long-term option, usually ordered through the brand or an optician.</p>
<p>Not sure of your type? Take our ${T} first, and see <a href="/color-blind-glasses/best-color-blind-glasses">best color blind glasses</a> for more picks.</p>
${how}${caveat}`,
    faq: [['Will a fitover fit my glasses?', 'Check the maximum frame width and height on the product listing; the Avalon listing gives about 124 mm by 38 mm.']],
    related: ['/color-blind-glasses/best-color-blind-glasses', '/blog/do-color-blind-glasses-work', '/color-tests/ishihara-test'],
  },
];
