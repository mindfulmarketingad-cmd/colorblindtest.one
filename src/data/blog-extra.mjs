// Additional in-depth posts and deep-dive sections for the Blog hub.
// Facts are drawn from the sources listed per post (see SOURCES in blog.mjs). No invented statistics.
const T = '<a href="/">color blind test</a>';

export const EXTRA_SOURCES = {
  medlineCvd: ['MedlinePlus Genetics – Color vision deficiency', 'https://medlineplus.gov/genetics/condition/color-vision-deficiency/'],
  medlineAchro: ['MedlinePlus Genetics – Achromatopsia', 'https://medlineplus.gov/genetics/condition/achromatopsia/'],
  aaoAchro: ['American Academy of Ophthalmology – Achromatopsia', 'https://www.aao.org/eye-health/diseases/achromatopsia'],
  cbaEdu: ['Colour Blind Awareness – Education (information for teachers)', 'https://www.colourblindawareness.org/education/'],
  jordan: ['Jordan, Deeb, Bosten & Mollon (2010), "The dimensionality of color vision in carriers of anomalous trichromacy", Journal of Vision', 'https://doi.org/10.1167/10.8.12'],
  okabe: ['Okabe & Ito – Color Universal Design (CUD): How to make figures and presentations that are friendly to colorblind people', 'https://jfly.uni-koeln.de/color/'],
  aaoKids: ['American Academy of Ophthalmology – Testing Children for Color Blindness (2014)', 'https://www.aao.org/eye-health/news/testing-children-color-blindness'],
  aaposScreen: ['AAPOS – Vision Screening Recommendations', 'https://aapos.org/vision-screening-patients'],
  neiCauses: ['National Eye Institute – Causes of Color Vision Deficiency', 'https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/color-blindness/causes-color-vision-deficiency'],
  medlineSw: ['MedlinePlus Genetics – OPN1SW gene', 'https://medlineplus.gov/genetics/gene/opn1sw/'],
  medlineInherit: ['MedlinePlus Genetics – What are the different ways a genetic condition can be inherited?', 'https://medlineplus.gov/genetics/understanding/inheritance/inheritancepatterns/'],
  medlineSexLinked: ['MedlinePlus Medical Encyclopedia – Sex-linked recessive', 'https://medlineplus.gov/ency/article/002051.htm'],
  gag: ['Game Accessibility Guidelines – Ensure no essential information is conveyed by a fixed colour alone', 'https://gameaccessibilityguidelines.com/ensure-no-essential-information-is-conveyed-by-a-fixed-colour-alone/'],
};

const CONFUSE_TABLE = `<table class="tbl"><thead><tr><th>Protanopes tend to confuse</th><th>Deuteranopes tend to confuse</th></tr></thead><tbody>
<tr><td>Black with many shades of red</td><td>Mid-reds with mid-greens</td></tr>
<tr><td>Dark brown with dark green, orange and red</td><td>Blue-greens with grey and mid-pinks</td></tr>
<tr><td>Some blues with reds, purples and dark pinks</td><td>Bright greens with yellows</td></tr>
<tr><td>Mid-greens with some oranges</td><td>Pale pinks with light grey or white; light blues with lilac</td></tr></tbody></table>
<p class="small">Characteristic confusions as listed by Colour Blind Awareness.</p>`;

export const newPosts = [
  {
    url: '/blog/color-blind-test-for-kids', hub: 'blog', kind: 'article', icon: 'kids', nav: 'Color Blind Test for Kids',
    h1: 'Color Blind Test for Kids: A Parent\'s Guide (With a Free Shape Test)',
    title: 'Color Blind Test for Kids – Free Shape Test and Parent\'s Guide',
    description: 'A free color blind test for kids using shapes instead of numbers, plus signs of color blindness in children, the right age to test, school tips and when to see an eye doctor.',
    card: 'A free shape-based test children can take, plus how to run it and what to do next.',
    intro: 'Young children often cannot read numbers yet, so the classic number plates do not work for them. Below is a free color blind test for kids that uses shapes, followed by everything parents need to know: signs to watch for, the right age to test, how to run the test at home, and what to do with the result.',
    scripts: ['/js/cvtest.mjs'],
    body: `<h2>Take the free color blind test for kids</h2>
<p>This short test shows 8 dotted plates. Each hides a <strong>circle, square, triangle or star</strong>. Your child taps the shape they see, or "Nothing" if they see none. There is no timer and the buttons are big enough for small fingers. Plates are generated fresh each time, so you can retake it without your child memorizing answers.</p>
<div class="test-mount kids-embed" data-cvtest data-preset="kids" data-mode="symbol"></div>
<p class="small">Older children who know their numbers can take the full ${T} (14 plates) or the <a href="/color-tests/color-blind-test-for-kids">kids' shape test page</a>, which has the same test on its own page.</p>
<h2>How to run the test with your child</h2>
<ol><li><strong>Set up the screen.</strong> Use a tablet or computer rather than a small phone. Turn brightness up to at least 75% and switch off night mode, Night Shift, True Tone and blue-light filters.</li><li><strong>Get the light right.</strong> Sit in a well-lit room, ideally with daylight or white light. Avoid colored or very warm bulbs and glare on the screen.</li><li><strong>Practice the shapes.</strong> Before you start, check your child can name or point to a circle, square, triangle and star. If not, practice with toys or drawings first.</li><li><strong>Explain the game.</strong> "Each picture is made of dots. Some pictures hide a shape. Tap the shape you see, or tap Nothing if you can't see one."</li><li><strong>Do not help.</strong> Sit beside them but avoid hints, pointing or reactions. It is fine if they say they see nothing – that is useful information.</li><li><strong>Read the result together later.</strong> The result screen explains what the answers suggest and lists next steps.</li></ol>
<h2>What age can children be tested?</h2>
<p>The American Academy of Ophthalmology reported on a study of over 4,000 preschool children (ages 3 to 6) in California which found that color vision testing <strong>can be done successfully starting at about age 4</strong>. Below that age, most children cannot reliably name shapes or follow test instructions.</p>
<p>A practical rule for parents: try the shape test once your child can confidently name the four shapes, usually around 4 years old. If the result is unclear, wait a few months and repeat it. Number plates work once a child reads numbers reliably, usually from about age 6 or 7.</p>
<h2>Signs of color blindness in children</h2>
<ul><li>Coloring things in unexpected colors – purple leaves, brown grass, green faces – and doing it consistently.</li><li>Trouble with color-coded games, worksheets or instructions ("put the red block on the green square").</li><li>Mixing up colors that contain red or green: red and green, brown and green, purple and blue, pink and grey.</li><li>Avoiding coloring activities, or relying on a sibling or friend to pick colors.</li><li>Struggling to see red or green pens and chalk, or colored text on colored backgrounds.</li><li>Learning color names late compared with other skills, while knowing shapes and letters well.</li><li>A color blind relative on the mother's side, such as a grandfather, uncle or brother.</li></ul>
<p>Colour Blind Awareness stresses that problems are not limited to red and green, and that many color blind children go unnoticed: its UK studies found about 80% of color blind pupils were undiagnosed when they reached secondary school. More background in <a href="/blog/color-blindness-in-children">color blindness in children</a>.</p>
<h2>Understanding your child's result</h2>
<ul><li><strong>No deficiency detected</strong> – your child read the plates the way children with typical color vision do. If you still notice color mistakes, ask an eye doctor for a formal test.</li><li><strong>Possible red-green deficiency</strong> – the most common type, especially in boys. The kids' test cannot always tell protan from deutan.</li><li><strong>Possible blue-yellow deficiency</strong> – rare when inherited; worth an eye exam because it can also be caused by eye conditions.</li><li><strong>Missed the first (demonstration) plate</strong> – usually a sign that the task was not understood or the screen setup was off. Fix the setup and try again another day.</li></ul>
<p>Young children get tired and distracted, so a single result is never definitive. A screening result is a reason to talk to an eye doctor, not a diagnosis.</p>
<h2>How common is it in children?</h2>
<p>Among children of Northern European ancestry, about <strong>1 in 12 boys and 1 in 200 girls</strong> have red-green color vision deficiency (MedlinePlus Genetics). In the California preschool study reported by the AAO, about 1 in 20 non-Hispanic white boys tested color blind, with lower rates in other groups and in girls. That means a typical classroom is likely to include at least one color blind child.</p>
<h2>School tips for color blind kids</h2>
<ul><li>Tell the teacher and ask that it is noted in your child's school record.</li><li>Ask for worksheets and displays that use labels, patterns or symbols as well as color.</li><li>Label crayons, colored pencils and paints with their color names.</li><li>Ask teachers to mark work in a high-contrast color and to avoid red or green markers for key information.</li><li>Teach your child a simple phrase: "I'm color blind – can you tell me which one is which?"</li></ul>
<p>Our full guide for teachers and parents is <a href="/blog/color-blindness-at-school">color blindness at school</a>.</p>
<h2>When to see a pediatric eye doctor</h2>
<p>Book an appointment with a pediatric ophthalmologist or an optometrist who sees children if:</p>
<ul><li>The test suggests a color vision deficiency, or the result is unclear after two tries.</li><li>Your child's color mistakes continue even though they know their color names.</li><li>There is a family history of color blindness.</li><li>Your child's color vision seems to <strong>change</strong>, or differs between the eyes – this needs prompt attention.</li><li>You notice other signs such as squinting, eye turning, very poor vision, sensitivity to light or wobbling eye movements (nystagmus).</li></ul>
<p>Color vision is separate from routine vision screening. AAPOS recommends regular vision screening through childhood, but standard sharpness checks do not test color vision, so ask specifically for a color vision test. The AAO article notes that the study leader recommended testing by pediatric eye specialists because home assessments can be unreliable – use this test as a starting point, not a replacement.</p>
<h2>Color blind glasses for kids</h2>
<p>Some children enjoy trying color blind glasses, especially outdoors. They can make some colors look more distinct for many children with mild to moderate red-green deficiency, but they do not cure color blindness, they do not help them pass color vision tests, and results vary. Choose a size made for children and a seller with a return window.</p>
{{product:enchroma-skypark}}
<p>Compare options and sizes in <a href="/color-blind-glasses/best-color-blind-glasses-for-kids">best color blind glasses for kids</a>, and read <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a> for what the research says.</p>
<h2>More tests and tools for families</h2>
<ul><li><a href="/color-tests/red-green-test">Red-green test</a> – for older children who know numbers.</li><li><a href="/color-tests/blue-yellow-test">Blue-yellow test</a> – screens for the rarer tritan type.</li><li><a href="/color-tests/hue-arrangement-test">Hue arrangement test</a> – put colored chips in order; works for older kids and teens.</li><li><a href="/color-tools/color-blindness-simulator">Color blindness simulator</a> – see a photo the way your child might see it.</li><li><a href="/color-tools/color-picker">Color picker</a> – helps older kids name colors in pictures.</li></ul>`,
    faq: [['What is the best color blind test for kids?', 'For children who cannot read numbers yet, a shape-based test like ours works best: dotted plates hide a circle, square, triangle or star. An eye doctor can confirm the result with clinical tests designed for children.'], ['At what age can a child take a color blind test?', 'Usually from about age 4, once they can reliably name shapes. A large study reported by the American Academy of Ophthalmology found successful color vision testing can start at age 4.'], ['Can a 3-year-old be tested for color blindness?', 'It is difficult because most 3-year-olds cannot follow the instructions reliably. Watch for signs, then try a shape test around age 4 or ask a pediatric eye doctor.'], ['Is an online color blind test accurate for children?', 'It is a useful screening tool when the screen and lighting are set up well, but it is not a diagnosis. Young children get tired and distracted, so confirm any concern with a pediatric eye doctor.'], ['Are girls ever color blind?', 'Yes, but it is much less common: about 1 in 200 girls compared with about 1 in 12 boys of Northern European ancestry.'], ['Should I tell my child\'s school?', 'Yes. Teachers can use labels and patterns instead of color alone, which helps your child keep up with color-coded work.']],
    sources: ['aaoKids', 'aaposScreen', 'medlineCvd', 'cbaEdu', 'cba'],
    related: ['/color-tests/color-blind-test-for-kids', '/blog/color-blindness-at-school', '/color-blind-glasses/best-color-blind-glasses-for-kids', '/blog/color-blindness-in-children'],
  },
  {
    url: '/blog/red-green-color-blindness', hub: 'blog', kind: 'article', icon: 'redgreen', nav: 'Red-Green Color Blindness',
    h1: 'Red-Green Color Blindness: Types, Signs and How to Test',
    title: 'Red-Green Color Blindness – Types, Symptoms, Genetics and Tests',
    description: 'Red-green color blindness explained: protan and deutan types, what colors get confused, why it is X-linked, how common it is, how to test and what helps.',
    card: 'The most common form of color blindness, explained from cones to everyday life.',
    intro: 'Red-green color blindness is by far the most common kind of color vision deficiency. Despite the name, it affects far more than red and green.',
    body: `<h2>What red-green color blindness is</h2>
<p>Your retina has three types of cone cell, tuned to long (L, "red"), medium (M, "green") and short (S, "blue") wavelengths. In red-green color blindness, the L or M cones are either <strong>shifted</strong> in sensitivity (anomalous trichromacy) or <strong>missing</strong> (dichromacy). Because the L and M signals are what the brain compares to separate red from green, any change shrinks the differences between a wide band of colors.</p>
<p>MedlinePlus Genetics describes red-green color vision deficiency as the most common form, and among people with Northern European ancestry it affects about <strong>1 in 12 men and 1 in 200 women</strong>. Ancestry changes the percentage — the survey spread is in <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<h2>The four red-green types</h2>
<table class="tbl"><thead><tr><th>Type</th><th>Group</th><th>What changes</th><th>Approx. share of men*</th></tr></thead><tbody>
<tr><td>Deuteranomaly</td><td>Deutan</td><td>M cones shifted toward L</td><td>about 5%</td></tr>
<tr><td>Deuteranopia</td><td>Deutan</td><td>M cones missing</td><td>about 1%</td></tr>
<tr><td>Protanomaly</td><td>Protan</td><td>L cones shifted toward M</td><td>about 1%</td></tr>
<tr><td>Protanopia</td><td>Protan</td><td>L cones missing</td><td>about 1%</td></tr></tbody></table>
<p class="small">*Breakdown from Colour Blind Awareness.</p>
<p>Deep dives: <a href="/blog/deuteranopia">deuteranopia and deuteranomaly</a> and <a href="/blog/protanopia">protanopia and protanomaly</a>.</p>
<h2>Which colors get confused?</h2>
<p>It is a myth that red-green color blind people only swap red and green. Colour Blind Awareness stresses that any colors containing some red or green can be confused, including blue with purple and pink with grey. Typical trouble spots include:</p>
<ul><li>Red, green, brown and orange, especially in dim light or small areas (berries in leaves, LED status lights, wiring).</li><li>Purple versus blue, because the red part of purple is lost.</li><li>Pink versus grey or white, and light green versus yellow or beige.</li><li>Red text on black, which can almost disappear for protans.</li></ul>
${CONFUSE_TABLE}
<h2>Why it is inherited through mothers</h2>
<p>The genes for the L and M pigments (OPN1LW and OPN1MW) sit next to each other on the X chromosome. MedlinePlus explains that red-green deficiency is inherited in an X-linked recessive pattern. Men have one X, so one altered copy is enough; women have two, so they usually also need two altered copies. A color blind father passes the gene to all of his daughters (who become carriers) but none of his sons. Read more in <a href="/blog/what-causes-color-blindness">what causes color blindness</a> and <a href="/blog/can-women-be-color-blind">can women be color blind?</a></p>
<h2>Signs you might be red-green color blind</h2>
<ul><li>People question your color choices in clothes, paint or charts.</li><li>You find red-on-green or green-on-red indicators hard to read.</li><li>Ripe fruit, cooked meat or a sunburn are hard to judge by color.</li><li>Map lines, sports kits or game teams blend together.</li><li>You were surprised by a result in a school or workplace color test.</li></ul>
<h2>How to test</h2>
<p>Start with our free ${T}, which includes red-weak and green-weak plates at four difficulty levels. For a closer look at protan versus deutan, take the <a href="/color-tests/red-green-test">red-green test</a>, then check your arrangement skills with the <a href="/color-tests/farnsworth-d100-hue-test">Farnsworth D-100 style hue test</a>. Our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a> lets friends and family see what you see.</p>
<h2>What helps</h2>
<ul><li><strong>Color blind glasses</strong> can make some colors look more distinct for many people with mild to moderate red-green deficiency, though they do not restore normal color vision – see <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a></li><li><strong>Phone and computer color filters</strong> and color-identifier apps, such as our <a href="/color-tools/color-picker">color picker</a>.</li><li><strong>Labels, patterns and position cues</strong> at home, school and work – see <a href="/blog/living-with-color-blindness">living with color blindness</a>.</li></ul>
<p>If you want to try glasses, two widely available red-green options are below. Pick the protan or deutan lens that matches your result.</p>
{{product:enchroma-california}}
{{product:pilestone-tp012}}
<p>Compare more options in our guide to the <a href="/color-blind-glasses/best-glasses-for-red-green-color-blindness">best glasses for red-green color blindness</a>.</p>`,
    faq: [['Is red-green color blindness the same as seeing in black and white?', 'No. People with red-green color blindness see many colors; they confuse certain ones. Seeing only in greyscale (achromatopsia) is very rare.'], ['Can red-green color blindness get worse?', 'Inherited red-green color blindness is stable throughout life. A change in color vision suggests another cause and should be checked by an eye doctor.'], ['Which is more common, protan or deutan?', 'Deutan types are more common. <a href="/blog/deuteranomaly">Deuteranomaly</a> alone affects about 5% of men, according to Colour Blind Awareness.']],
    sources: ['medlineCvd', 'cbaTypes', 'cba', 'nei'],
    related: ['/color-tests/red-green-test', '/color-blind-glasses/best-glasses-for-red-green-color-blindness', '/color-tools/color-blindness-simulator', '/blog/deuteranopia'],
  },
  {
    url: '/blog/deuteranopia', hub: 'blog', kind: 'article', icon: 'redgreen', nav: 'Deuteranopia and Deuteranomaly',
    h1: 'Deuteranopia and Deuteranomaly: Green-Weak Color Blindness',
    title: 'Deuteranopia vs Deuteranomaly – Green Color Blindness Explained',
    description: 'Deuteranopia (no green cones) and deuteranomaly (shifted green cones): what deutans see, confusing colors, how it differs from protanopia, tests and aids.',
    card: 'The most common type of color blindness – what deutans see and what helps.',
    intro: 'Deutan color vision deficiency – deuteranomaly and deuteranopia – is the single most common type of color blindness.',
    body: `<h2>Definitions</h2>
<p><strong>Deuteranomaly</strong> means your medium-wavelength (M, "green") cones are present but their sensitivity is shifted toward the red cones, so the signals that separate red from green are weaker. <strong>Deuteranopia</strong> means the M cones are missing altogether, leaving two cone types. Both are forms of red-green color blindness and are inherited on the X chromosome. For the milder, far more common form on its own, with how severity is graded, see our <a href="/blog/deuteranomaly">deuteranomaly guide</a>.</p>
<h2>How common is it?</h2>
<p>Colour Blind Awareness estimates that deuteranomaly affects about <strong>5% of men</strong> and deuteranopia about <strong>1% of men</strong>, which makes deutan defects together well over half of all color blindness in men. They are much rarer in women for the reasons explained in <a href="/blog/can-women-be-color-blind">can women be color blind?</a></p>
<h2>What do deutans see?</h2>
<p>Deuteranomaly ranges from barely noticeable to almost as strong as deuteranopia. Common effects:</p>
<ul><li>Mid-reds, mid-greens, browns and oranges look similar, especially when the color patch is small or the light is dim.</li><li>Blue-greens can look grey; pale pinks can look grey or white.</li><li>Bright greens and yellows are confused; lilac and light blue can look the same.</li><li>Unlike protans, deutans usually see red as normally bright.</li></ul>
<p>See it for yourself: upload a photo to our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a> and pick "Deuteranopia", then lower the severity slider to approximate deuteranomaly.</p>
<h2>Deuteranopia vs protanopia</h2>
<p>The two share many confusions, which is why simple screening tests sometimes cannot tell them apart. The most practical difference is brightness: protans lose sensitivity at the long-wavelength end, so reds look darker to them, whereas deutans see red brightness close to normal.</p>
${CONFUSE_TABLE}
<p>More on the other side of the pair in <a href="/blog/protanopia">protanopia and protanomaly</a>.</p>
<h2>Testing for deutan color blindness</h2>
<p>Pseudo-isochromatic plates like those in our ${T} hide figures along the deutan confusion lines; missing those plates suggests a deutan defect. Our <a href="/color-tests/red-green-test">red-green test</a> adds extra protan and deutan plates to help separate the two, and the <a href="/color-tests/cambridge-color-test">Cambridge-style test</a> estimates how large the deficit is along each axis. Clinically, eye doctors may use an anomaloscope to grade severity precisely.</p>
<h2>Everyday tips for deutans</h2>
<ul><li>Ask for labels or patterns on charts, cables and color-coded systems.</li><li>Use a color identifier, such as our <a href="/color-tools/color-picker">color picker</a>, when buying clothes or paint.</li><li>Turn on color-blind modes in games and apps (many offer a specific deuteranopia setting) – see <a href="/blog/color-blindness-and-gaming">color blindness and gaming</a>.</li></ul>
<h2>Glasses for deutans</h2>
<p>Many notch-filter glasses come in deutan-specific lenses. Research suggests they can make some colors look more distinct but do not normalize clinical test results (see <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a>). If you want to try them, choose the deutan lens and a seller with a return window.</p>
{{product:enchroma-eton}}
{{product:pilestone-tp025}}`,
    faq: [['Is deuteranomaly color blindness?', 'Yes. It is a mild-to-strong form of red-green color blindness and the most common type overall.'], ['Can deuteranopes see green?', 'They see the part of the spectrum we call green, but cannot separate it from reds, oranges and browns of similar brightness, because the green-sensitive cones are missing.']],
    sources: ['cbaTypes', 'cba', 'medlineCvd', 'machado'],
    related: ['/color-tests/red-green-test', '/color-tools/color-blindness-simulator', '/color-blind-glasses/best-glasses-for-red-green-color-blindness', '/blog/protanopia'],
  },
  {
    url: '/blog/protanopia', hub: 'blog', kind: 'article', icon: 'redgreen', nav: 'Protanopia and Protanomaly',
    h1: 'Protanopia and Protanomaly: Red-Weak Color Blindness',
    title: 'Protanopia vs Protanomaly – Red Color Blindness Explained',
    description: 'Protanopia (no red cones) and protanomaly (shifted red cones): why reds look dark, confusing colors, protan vs deutan differences, driving, tests and aids.',
    card: 'Why reds look darker to protans, and how to test and adapt.',
    intro: 'Protan color blindness affects the long-wavelength "red" cones. Its tell-tale sign is that reds look dimmer than they do to everyone else.',
    body: `<h2>Definitions</h2>
<p><strong>Protanomaly</strong> means the long-wavelength (L, "red") cones are present but shifted in sensitivity toward the green cones. <strong>Protanopia</strong> means the L cones are missing. Both are forms of inherited, X-linked red-green color blindness.</p>
<h2>How common is it?</h2>
<p>Colour Blind Awareness estimates about <strong>1% of men</strong> have protanopia and about <strong>1%</strong> have protanomaly – less common than the deutan types, but still millions of people worldwide.</p>
<h2>What do protans see?</h2>
<ul><li><strong>Reds look darker.</strong> Because the cones most sensitive to long wavelengths are missing or shifted, deep reds can look close to black, and red lights or red text on dark backgrounds can look dim.</li><li>Reds, greens, browns and oranges are confused, as in all red-green types.</li><li>Some blues are confused with purples, reds and dark pinks, because the red component of purple is lost.</li><li>Mid-greens can look like some oranges.</li></ul>
${CONFUSE_TABLE}
<p>Try the "Protanopia" setting in our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a> on a photo with red flowers or a sunset to see the darkening effect.</p>
<h2>Protanopia vs deuteranopia</h2>
<p>The confusions overlap a lot, but brightness gives protans away: deutans see red brightness close to normal, protans do not. That is why our <a href="/color-tests/red-green-test">red-green test</a> uses separate L-axis (protan) and M-axis (deutan) plates. Read the other side in <a href="/blog/deuteranopia">deuteranopia and deuteranomaly</a>.</p>
<h2>Protan color blindness and driving</h2>
<p>Most protans drive safely using the position of traffic lights (red on top or left in most places). The dimmer appearance of red can matter for brake lights and red signals in poor visibility, so leave extra distance at night and in fog. Commercial and aviation rules are stricter – see <a href="/blog/color-blindness-and-driving">color blindness and driving</a> and <a href="/blog/color-blindness-and-jobs">color blindness and jobs</a>.</p>
<h2>Testing for protan color blindness</h2>
<p>Take our free ${T} and look at the red-weak score in your results. For a more detailed estimate, try the <a href="/color-tests/cambridge-color-test">Cambridge-style test</a>, which measures your threshold along the protan, deutan and tritan axes. An eye doctor can confirm the type and severity with clinical tests.</p>
<h2>Glasses and other aids</h2>
<p>Glasses for protans use protan-specific lenses. They can make some color pairs more distinct for many anomalous trichromats, but they cannot add brightness that the eye does not detect, and they do not cure color blindness. Choose the protan lens option if you try them.</p>
{{product:enchroma-california}}
{{product:pilestone-styles}}
<p>The Pilestone multi-style listing includes Lens D options aimed at red deficiency; availability varies by style. For more choices see <a href="/color-blind-glasses/best-color-blind-glasses">best color blind glasses</a>.</p>`,
    faq: [['Why do reds look dark to protans?', 'The long-wavelength cones that respond most to red light are missing or shifted, so less of that light is registered and reds look dimmer.'], ['Is protanopia worse than deuteranopia?', 'Neither is simply worse. Protans also lose some brightness in reds, which can matter for signal lights; deutans are more common.']],
    sources: ['cbaTypes', 'cba', 'medlineCvd', 'nei'],
    related: ['/color-tests/red-green-test', '/color-tools/color-blindness-simulator', '/color-blind-glasses/best-glasses-for-red-green-color-blindness', '/blog/deuteranopia'],
  },
  {
    url: '/blog/achromatopsia', hub: 'blog', kind: 'article', icon: 'simulator', nav: 'Achromatopsia (Total Color Blindness)',
    h1: 'Achromatopsia: Total Color Blindness Explained',
    title: 'Achromatopsia – Symptoms, Causes, Genetics and Living With It',
    description: 'Achromatopsia (rod monochromacy) explained: seeing in greyscale, light sensitivity, nystagmus, CNGA3/CNGB3 genetics, diagnosis, aids and research.',
    card: 'The rare condition where cones do not work – much more than missing color.',
    intro: 'Achromatopsia is what most people imagine when they hear "color blind" – but it is rare, and it affects much more than color.',
    body: `<h2>What is achromatopsia?</h2>
<p>Achromatopsia is an inherited condition in which the cone cells of the retina do not work properly, so vision relies mostly on rod cells. MedlinePlus Genetics describes it as a condition characterized by a partial or total absence of color vision. It is also called rod monochromacy.</p>
<h2>How common is it?</h2>
<p>MedlinePlus Genetics estimates achromatopsia affects approximately <strong>1 in 30,000 people</strong> worldwide; Colour Blind Awareness gives a similar figure of about 1 in 33,000. Because it is autosomal recessive (not X-linked), it affects men and women equally. Some isolated communities have much higher rates – MedlinePlus notes that on the Pacific island of Pingelap, between 4 and 10 percent of people have total absence of color vision.</p>
<h2>Symptoms</h2>
<p>According to MedlinePlus and the American Academy of Ophthalmology, people with achromatopsia may have:</p>
<ul><li><strong>Little or no color vision</strong> – complete achromatopsia means seeing in shades of grey; incomplete achromatopsia leaves some color perception.</li><li><strong>Photophobia</strong> – strong sensitivity to light and glare, because rods are designed for dim light and saturate in daylight.</li><li><strong>Nystagmus</strong> – involuntary back-and-forth eye movements, often noticed in infancy.</li><li><strong>Low visual acuity</strong> – significantly reduced sharpness of vision.</li></ul>
<p>This is very different from red-green color blindness, where sharpness and light tolerance are normal.</p>
<h2>Causes and genetics</h2>
<p>MedlinePlus lists variants in the <strong>CNGA3</strong> and <strong>CNGB3</strong> genes as the most common causes; these genes make parts of a channel that cones need to turn light into electrical signals. Variants in GNAT2, PDE6C, PDE6H and ATF6 are less common causes. Inheritance is autosomal recessive: both copies of the gene must carry a variant, so parents are usually unaffected carriers.</p>
<h2>Blue cone monochromacy</h2>
<p>A related but different condition, blue cone monochromacy, leaves only the S cones working. MedlinePlus notes it occurs in fewer than 1 in 10,000 people worldwide and, being X-linked, mainly affects males. It also brings reduced acuity, light sensitivity and nystagmus.</p>
<h2>Diagnosis</h2>
<p>An online ${T} cannot diagnose achromatopsia – and people with it usually know from childhood that their vision is different. Diagnosis is made by an eye specialist using clinical history, color vision tests, an electroretinogram (which measures how rods and cones respond to light) and, often, genetic testing. Colour Blind Awareness notes that people with severe red-green deficiency are sometimes wrongly told they are totally color blind, which is one reason a proper exam matters.</p>
<h2>Living with achromatopsia</h2>
<ul><li><strong>Tinted or filtered lenses</strong> (often deep red or amber) and wide-brimmed hats reduce glare. These are prescribed by low-vision specialists and are different from consumer "color blind glasses", which are designed for red-green deficiency and do not help achromatopsia.</li><li><strong>Low-vision aids</strong> such as magnifiers and screen zoom.</li><li><strong>Dimmed or dark-mode screens</strong> and high-contrast settings.</li><li>School and workplace adjustments – see <a href="/blog/color-blindness-at-school">color blindness at school</a>.</li></ul>
<h2>Research</h2>
<p>Gene therapy trials targeting CNGA3 and CNGB3 achromatopsia have taken place, and NEI describes gene therapy as promising for severe color vision deficiency, but these remain research rather than routine treatment. See <a href="/blog/is-color-blindness-curable">is color blindness curable?</a></p>
<h2>See it in a simulator</h2>
<p>Our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a> includes an achromatopsia setting that shows a picture in greyscale. It cannot show the glare and reduced sharpness that come with the condition.</p>`,
    faq: [['Do people with achromatopsia see only black and white?', 'Those with complete achromatopsia see in shades of grey. Incomplete achromatopsia leaves some color vision. Light sensitivity and reduced sharpness are also common.'], ['Do color blind glasses work for achromatopsia?', 'No. Consumer color blind glasses are designed for red-green deficiency. Achromatopsia is usually managed with prescribed tinted lenses and low-vision aids.']],
    sources: ['medlineAchro', 'aaoAchro', 'medlineCvd', 'cbaTypes', 'nei'],
    related: ['/color-tools/color-blindness-simulator', '/color-tests/ishihara-test', '/blog/types-of-color-blindness'],
  },
  {
    url: '/blog/color-blindness-and-gaming', hub: 'blog', kind: 'article', icon: 'reaction', nav: 'Color Blindness and Gaming',
    h1: 'Color Blindness and Gaming: Color Blind Modes and Tips',
    title: 'Color Blindness and Gaming – Color Blind Modes, Settings and Tips',
    description: 'Gaming with color blindness: how color blind modes and filters work, system color filters on phones, PCs and consoles, choosing settings and tips for designers.',
    card: 'How color blind modes work and how to set up your games and devices.',
    intro: 'With roughly 1 in 12 men color blind, almost every multiplayer lobby has a color blind player. Games have become much better at supporting them.',
    body: `<h2>Why color matters in games</h2>
<p>Games use color to carry critical information: friend versus foe, item rarity, health bars, map zones, damage numbers, puzzle pieces. If two of those colors fall on a confusion line – for example the red and green of team markers for a deutan – the information can be lost. The Game Accessibility Guidelines therefore recommend that <strong>no essential information is conveyed by a fixed color alone</strong>.</p>
<h2>Types of color blind settings</h2>
<ul><li><strong>Remapped palettes ("color blind modes")</strong>: the game swaps its key colors for ones that stay distinct for protan, deutan or tritan players. This is the most effective approach because only the important colors change.</li><li><strong>Full-screen filters</strong>: a post-processing filter shifts every color on screen. These can help, but they change the whole image and can make other things harder to read.</li><li><strong>Custom colors</strong>: let you pick the color of enemy outlines, crosshairs or UI elements yourself.</li><li><strong>Redundant cues</strong>: shapes, icons, patterns, text labels and sound that duplicate color information. These help everyone.</li></ul>
<h2>Picking the right mode</h2>
<p>Many games label their options by type – protanopia, deuteranopia, tritanopia. If you do not know your type, take our free ${T} first; the result tells you whether you are likely protan, deutan or tritan. If you are anomalous (mild), you may prefer a lower strength setting where the game offers one. Compare a screenshot in our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a> to see which setting keeps your key colors apart.</p>
<h2>System-wide color filters</h2>
<p>If a game has no color blind mode, an operating-system filter can help:</p>
<ul><li><strong>Windows</strong>: Settings › Accessibility › Color filters, with red-green and blue-yellow options.</li><li><strong>macOS</strong>: System Settings › Accessibility › Display › Color filters.</li><li><strong>iPhone and iPad</strong>: Settings › Accessibility › Display &amp; Text Size › Color Filters.</li><li><strong>Android</strong>: Settings › Accessibility › Color correction (wording varies by manufacturer).</li></ul>
<p>Menu names change between versions, so search your device settings for "color filter" or "color correction" if you cannot find them.</p>
<h2>Practical tips for players</h2>
<ul><li>Change crosshair and enemy highlight colors to ones you see clearly – bright yellow, cyan or magenta often work well for red-green players.</li><li>Turn on damage numbers, shape-coded pings and on-screen text where available.</li><li>Raise brightness and contrast slightly, and avoid "cinematic" color grading presets.</li><li>Tell your team: "I'm color blind, call out positions, not colors" saves a lot of confusion.</li><li>Color blind glasses are generally not recommended for gaming at a screen; the lenses are tuned for natural light and can tint the display. Settings and filters are the better first step.</li></ul>
<h2>For game and app designers</h2>
<p>Design with redundancy: pair every color with a shape, icon, position or label, check contrast, and test with a simulator. Our <a href="/color-tools/color-blind-palette-checker">color blind palette checker</a> and <a href="/color-tools/contrast-checker">contrast checker</a> help, and <a href="/blog/designing-for-color-blindness">designing for color blindness</a> covers the principles in more depth.</p>
<h2>Test your reaction speed</h2>
<p>Curious how color affects your speed? Try our <a href="/color-tests/reaction-time-test">reaction time test</a>, then the <a href="/color-tests/cambridge-color-test">Cambridge-style color test</a> to see how large your color differences need to be.</p>`,
    faq: [['Should I use a game\'s color blind mode or a system filter?', 'Try the game\'s own mode first: it changes only the colors that matter. Use a system filter for games or apps without built-in support.'], ['Which color blind mode should I pick?', 'Pick the one matching your type (protanopia, deuteranopia or tritanopia). If unsure, take a color blind test first, then compare settings.']],
    sources: ['gag', 'cba', 'machado'],
    related: ['/color-tests/reaction-time-test', '/color-tools/color-blindness-simulator', '/color-tools/color-blind-palette-checker', '/blog/designing-for-color-blindness'],
  },
  {
    url: '/blog/living-with-color-blindness', hub: 'blog', kind: 'article', icon: 'check', nav: 'Living With Color Blindness: Tips',
    h1: 'Living With Color Blindness: 25 Practical Tips',
    title: 'Living With Color Blindness – Practical Tips for Home, Food, Clothes and Work',
    description: 'Practical tips for living with color blindness: clothes, cooking, phones and apps, maps, driving, work and money, plus glasses and when to see an eye doctor.',
    card: 'Everyday tricks for clothes, food, tech, travel and work.',
    intro: 'The National Eye Institute notes that most people with color blindness adjust and have no problems with everyday activities. These tips make the tricky moments easier.',
    body: `<h2>Know your type first</h2>
<p>Tips work better when you know which colors trouble you. Take our free ${T}, then use the <a href="/color-tools/color-blindness-simulator">color blindness simulator</a> to see photos of your home or wardrobe the way you see them – and show family what you see.</p>
<h2>Clothes and shopping</h2>
<ul><li>Ask a store or friend to label clothes by color, or use small tags or embroidery-thread codes inside garments.</li><li>Buy outfits as sets, or build a wardrobe around neutrals (black, white, grey, navy) that combine safely.</li><li>Check colors with a phone color identifier or our <a href="/color-tools/color-picker">color picker</a>, which names the color of any pixel in a photo.</li><li>Keep matching socks together in pairs as soon as they come out of the wash.</li></ul>
<h2>Food and cooking</h2>
<ul><li>Use a meat thermometer rather than judging doneness by color – food-safety agencies advise this for everyone anyway.</li><li>Judge ripeness by firmness and smell as well as color (bananas, avocados, tomatoes).</li><li>Watch for mold by texture, and check "best by" dates rather than color.</li></ul>
<h2>Phones, computers and TV</h2>
<ul><li>Turn on system color filters: Windows and macOS have Color filters in Accessibility settings; iPhone has Color Filters; Android has Color correction.</li><li>Use dark-mode and high-contrast themes if you find colored text hard to read.</li><li>In spreadsheets and charts, add data labels and patterns instead of relying on colors – our <a href="/color-tools/color-blind-palette-checker">palette checker</a> helps.</li><li>Use game color blind modes – see <a href="/blog/color-blindness-and-gaming">color blindness and gaming</a>.</li></ul>
<h2>Getting around</h2>
<ul><li>Learn traffic light positions: red is usually on top (or on the left for horizontal lights).</li><li>Leave extra distance at night and in fog if reds look dim to you – common with protan types.</li><li>On transit maps, follow line names and numbers rather than colors.</li><li>Read more in <a href="/blog/color-blindness-and-driving">color blindness and driving</a>.</li></ul>
<h2>At home</h2>
<ul><li>Label electrical cables, chargers and paint tins.</li><li>For DIY wiring, confirm wire colors with a second person or a color identifier – or call an electrician.</li><li>LED indicators (charging, battery, router status): check the manual for blink patterns, which are often more reliable than color.</li><li>Choose medication organizers with printed days, not color codes.</li></ul>
<h2>Work and school</h2>
<ul><li>Tell colleagues or teachers – a simple "please don't rely on color alone" makes charts and slides accessible.</li><li>Check color vision requirements before you commit to a career path – see <a href="/blog/color-blindness-and-jobs">color blindness and jobs</a>.</li><li>Parents and teachers: see <a href="/blog/color-blindness-at-school">color blindness at school</a>.</li></ul>
<h2>Health and sun</h2>
<ul><li>Sunburn, rashes and blood in stool or urine can be hard to spot – look for other signs and ask someone if unsure.</li><li>Any <strong>change</strong> in your color vision, or a difference between your eyes, needs an eye exam: acquired changes can be a sign of eye or general health problems.</li></ul>
<h2>Color blind glasses</h2>
<p>Many people with mild to moderate red-green deficiency find that notch-filter glasses make colors look richer, especially outdoors. They do not cure color blindness. Read <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a> before buying, and choose a lens that matches your type.</p>
{{product:enchroma-eton}}
{{product:enchroma-avalon}}
<p>Wear prescription glasses? The fitover style above sits over them – see <a href="/color-blind-glasses/color-blind-glasses-over-prescription-glasses">color blind glasses over prescription glasses</a>.</p>`,
    faq: [['Can color blind people live a normal life?', 'Yes. NEI notes that most people with color blindness adjust and have no problems with everyday activities. Some careers have color vision standards.'], ['What is the best app for color blind people?', 'Any reliable color identifier helps. Our free online color picker names the color of any point in a photo, and phones have built-in color filters.']],
    sources: ['nei', 'cba', 'aao'],
    related: ['/color-tools/color-picker', '/color-blind-glasses', '/color-tools/color-blindness-simulator', '/blog/color-blindness-and-driving'],
  },
  {
    url: '/blog/color-blindness-at-school', hub: 'blog', kind: 'article', icon: 'kids', nav: 'Color Blindness at School',
    h1: 'Color Blindness at School: A Guide for Teachers and Parents',
    title: 'Color Blindness at School – Signs, Classroom Tips and Support',
    description: 'Color blindness in the classroom: why it matters, signs teachers can spot, simple classroom adjustments, exams and worksheets, and how parents can help.',
    card: 'At least one color blind child in most classrooms – how to spot and support them.',
    intro: 'Colour Blind Awareness points out that, statistically, there is at least one color blind child in every mixed classroom – and most teachers have never been trained to spot it.',
    body: `<h2>Why it matters</h2>
<p>Classrooms run on color: color-coded worksheets, colored pens for marking, maps, graphs, science indicators, reading schemes and "put the red block on the green mat". Colour Blind Awareness explains that color is used for contrast, interest, marking, classification and highlighting – which creates many problems for color blind pupils, and not just with reds and greens.</p>
<p>The charity also reports that about <strong>80% of color blind students</strong> in its UK studies were undiagnosed when they started secondary school, even though 75% had had an eye test with an optometrist. Without support, some children lose confidence or are wrongly assumed to be struggling with learning.</p>
<h2>Signs a child may be color blind</h2>
<ul><li>Uses unusual colors in drawings (purple skies, brown grass) or avoids coloring tasks.</li><li>Struggles with color-coded instructions or games, or copies a neighbour's color choices.</li><li>Finds certain pens, chalk or highlighters hard to read.</li><li>Confuses colors consistently, for example purple and blue, or green and brown.</li><li>Has a color blind brother, maternal grandfather or uncle.</li></ul>
<p>See also <a href="/blog/color-blindness-in-children">color blindness in children</a> for younger ages.</p>
<h2>Screening</h2>
<p>Our <a href="/blog/color-blind-test-for-kids">color blind test for kids</a> uses shapes instead of numbers, so pre-readers can take it with an adult. Older children can take the main ${T}. A screening result is a reason to book an eye exam and tell the school – not a diagnosis.</p>
<h2>Classroom adjustments that help everyone</h2>
<ul><li><strong>Never rely on color alone</strong>: add labels, patterns, symbols or numbers to worksheets, charts and displays.</li><li><strong>Name the color and the position</strong>: "the red circle at the top left".</li><li><strong>Use strong contrast</strong>: black or dark blue marker on white boards; white or yellow chalk on dark boards. Avoid red and green markers for key information.</li><li><strong>Mark in a color the child can see</strong>, or use ticks and symbols with a consistent meaning.</li><li><strong>Label colored pencils and paints</strong> with their color names.</li><li><strong>Check printed and on-screen materials</strong> with a simulator such as our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a> or the <a href="/color-tools/color-blind-palette-checker">palette checker</a>.</li></ul>
<h2>Exams and assessments</h2>
<p>Exams increasingly include color-dependent questions in geography, science and maths. Ask whether the exam board allows modified papers or a reader who can name colors, and make sure the diagnosis is on the pupil's record well before exam season.</p>
<h2>Careers advice</h2>
<p>Some careers have color vision standards – for example commercial driving, aviation, some electrical and armed forces roles. Older students should know their status early so they are not surprised later. See <a href="/blog/color-blindness-and-jobs">color blindness and jobs</a>.</p>
<h2>How parents can help</h2>
<ul><li>Tell the teacher and school nurse, and ask that it is recorded.</li><li>Label art supplies and clothes at home.</li><li>Teach the child to say "I'm color blind – can you tell me which one?" with confidence.</li><li>Consider kids' color blind glasses for outdoor activities if the child is interested – they do not cure color blindness and results vary, so buy with a return window.</li></ul>
{{product:enchroma-skypark}}
<p>More options in <a href="/color-blind-glasses/best-color-blind-glasses-for-kids">best color blind glasses for kids</a>.</p>`,
    faq: [['Are schools required to test for color blindness?', 'Rules vary by country and state, and many schools no longer screen routinely. Ask your eye care professional for a color vision test if you are unsure.'], ['How many children are color blind?', 'About 1 in 12 boys and 1 in 200 girls with Northern European ancestry, according to MedlinePlus Genetics and Colour Blind Awareness.']],
    sources: ['cbaEdu', 'cba', 'medlineCvd'],
    related: ['/color-tests/color-blind-test-for-kids', '/color-blind-glasses/best-color-blind-glasses-for-kids', '/color-tools/color-blindness-simulator', '/blog/color-blindness-in-children'],
  },
  {
    url: '/blog/color-vision-tests-at-the-eye-doctor', hub: 'blog', kind: 'article', icon: 'ishihara', nav: 'Color Vision Tests at the Eye Doctor',
    h1: 'Color Vision Tests at the Eye Doctor: What to Expect',
    title: 'Color Vision Tests at the Eye Doctor – Ishihara, HRR, D-15, Anomaloscope',
    description: 'What happens in a clinical color blind test: Ishihara and HRR plates, the Farnsworth D-15 and 100-Hue, the Cambridge Colour Test and the anomaloscope – and how they differ from online tests.',
    card: 'The clinical tests eye doctors use, and what each one shows.',
    intro: 'An online color blind test is a good first step, but a diagnosis comes from an eye care professional. Here is what the main clinical color vision tests involve, what each can and cannot tell you, and how to prepare.',
    body: `<h2>Why more than one test?</h2>
<p>There are several types of color vision deficiency and no single test measures everything. Cleveland Clinic notes that most people need more than one test to pin down the type and severity. A typical visit starts with a quick plate test and adds others only if the first one suggests a problem.</p>
<h2>Plate tests</h2>
<p><strong>Ishihara.</strong> The most common screening test for adults: you name the number hidden in each plate of colored dots. Clinics use editions of different lengths. It is designed for red-green deficiency and does not test blue-yellow (tritan) vision. Read more in <a href="/blog/ishihara-test-explained">the Ishihara test explained</a>.</p>
<p><strong>Richmond HRR (Hardy-Rand-Rittler).</strong> Plates with simple symbols – circles, crosses and triangles – that you locate on the plate. Unlike Ishihara it covers both red-green and blue-yellow deficiency and grades severity from mild to strong.</p>
<p><strong>Children's plate tests.</strong> Tests such as Color Vision Testing Made Easy use shapes and pictures instead of numbers, so children who cannot read numbers yet can be screened. Our <a href="/color-tests/color-blind-test-for-kids">shape-based kids test</a> works the same way.</p>
<h2>Arrangement (ordering) tests</h2>
<p><strong>Farnsworth D-15.</strong> You place 15 colored caps in order of hue. People with a color vision deficiency make characteristic crossings across the color circle, which reveal the type. It may miss very mild deficiencies, so it is often used to separate milder from more severe cases – some occupations use it this way. Try our version: the <a href="/color-tests/hue-arrangement-test">hue arrangement test</a>.</p>
<p><strong>Farnsworth-Munsell 100-Hue.</strong> A longer version with 85 caps in four trays. It measures how finely you can tell hues apart, not just whether you have a deficiency. See our <a href="/color-tests/farnsworth-d100-hue-test">100-hue style test</a>.</p>
<h2>Computer tests</h2>
<p>The <strong>Cambridge Colour Test</strong> shows a "C" shape in dots with random brightness; you report which way the gap faces. It adapts to your answers to measure thresholds for red-green and blue-yellow discrimination, and its luminance-noise idea is also used in our own plates (see <a href="/methodology">how our tests work</a>). Some occupations also use computerised tests designed for their own standards.</p>
<h2>The anomaloscope</h2>
<p>An anomaloscope shows a split circle. You adjust a mixture of red and green light in one half until it matches a yellow in the other half. People with red-green deficiency accept matches that look wrong to everyone else, and the settings show whether the deficiency is protan or deutan and how strong it is. It is considered the most accurate test for red-green deficiency but is expensive and mostly found in specialist clinics and research. Our <a href="/color-tests/anomaloscope-test">anomaloscope test</a> lets you practice the Rayleigh match and explains why the result on a screen is not the clinical one.</p>
<h2>How to prepare</h2>
<ul><li>Bring your usual glasses or contact lenses, but not tinted or color-correcting glasses.</li><li>Tell the examiner about any online test you took and any colors you find hard to tell apart.</li><li>Mention new symptoms, medicines or eye conditions: color vision that changes later in life can have medical causes (NEI).</li><li>Answer honestly – there are no "good" or "bad" answers, and guessing makes the result less useful.</li></ul>
<h2>Online test vs clinical test</h2>
<p>Online tests depend on your screen and lighting, so they cannot be calibrated the way printed plates under standard light or an anomaloscope can. They are best used to decide whether a clinical test is worth booking. Start with our free ${T}, then take the result to your eye doctor.</p>`,
    faq: [['Which color blind test do eye doctors use?', 'Usually a plate test such as Ishihara or HRR first, then arrangement tests like the D-15 or an anomaloscope if more detail is needed.'], ['Does the Ishihara test detect blue-yellow color blindness?', 'No. It is designed for red-green deficiency. The HRR and arrangement tests also cover blue-yellow (tritan) defects.'], ['How long does a color vision test take?', 'A plate test takes a few minutes. Arrangement tests and anomaloscope testing take longer.'], ['Can I fail a color vision test?', 'There are no good or bad answers. The test simply describes how you see color; some jobs set their own pass standards.']],
    sources: [['Cleveland Clinic – Color Blind Test (Color Vision Test)', 'https://my.clevelandclinic.org/health/diagnostics/color-blind-test'], ['MedlinePlus – Color vision test', 'https://medlineplus.gov/ency/article/003387.htm'], ['Fanlo Zarazaga, Gutiérrez Vásquez & Pueyo Royo (2019), "Review of the main colour vision clinical assessment tests", Arch Soc Esp Oftalmol', 'https://pubmed.ncbi.nlm.nih.gov/30361001/'], 'cct', 'nei'],
    related: ['/blog/ishihara-test-explained', '/blog/how-does-an-online-color-blind-test-work', '/color-tests/hue-arrangement-test', '/methodology'],
  },
  {
    url: '/blog/tetrachromacy', hub: 'blog', kind: 'article', icon: 'anomaloscope', nav: 'Tetrachromacy', published: '2026-12-11', updated: '2026-12-11',
    h1: 'Tetrachromacy: Four-Cone Color Vision Explained',
    title: 'Tetrachromacy – Four-Cone Vision and Why No Online Test Can Detect It',
    description: 'What tetrachromacy is, why it is linked to carriers of red-green color blindness, what the research found, and why a phone or computer screen cannot test for it.',
    card: 'Four cone types, the carrier connection, and why screen tests for "super vision" do not work.',
    intro: 'Tetrachromacy means color vision built on four kinds of cone instead of the usual three. It is real in many animals and has been studied in a small number of women, but no online quiz can tell you whether you have it.',
    body: `<h2>Three cones, three channels</h2>
<p>Most people are trichromats. The retina has three kinds of cone cell, sensitive to short (S), medium (M) and long (L) wavelengths of light, and every color you see comes from comparing their signals (NEI). That is why a mix of just three primary lights can match almost any color for a typical observer, and why screens, cameras and printers are built around three channels. How the three cones work, and what happens when one is missing or shifted, is covered in <a href="/blog/types-of-color-blindness">types of color blindness</a>.</p>
<h2>What tetrachromacy means</h2>
<p>A tetrachromat has four independent color channels, so three primary lights are no longer enough to match every color they see. Many birds, fish and reptiles have four cone types, often including one sensitive to ultraviolet light. In people, the question is whether a fourth cone type can exist and whether the brain can actually use it.</p>
<h2>The link to color blindness carriers</h2>
<p>The genes for the L and M cone pigments sit on the X chromosome (MedlinePlus Genetics). A woman who carries an altered L or M gene on one X and a typical gene on the other can, because only one X is active in each cone cell, end up with some cones using the typical pigment and some using the shifted one. In principle that gives her four cone types: S, M, L and the shifted variant. Men have one X chromosome, so this route to a fourth cone type applies to women. Why carriers are common and how the genes pass down is explained in <a href="/blog/can-women-be-color-blind">can women be color blind?</a></p>
<h2>Four cones is not the same as four-dimensional vision</h2>
<p>Having a fourth pigment does not guarantee seeing extra colors. The shifted pigment may sit close to a typical one, and the brain must keep its signal separate rather than merging it with the other cones. In a 2010 <em>Journal of Vision</em> study, Jordan, Deeb, Bosten and Mollon tested women who carry genes for anomalous trichromacy using color matches designed to reveal a fourth dimension. Most behaved like trichromats; one woman made matches consistent with functional four-dimensional color vision. The authors' work suggests that strong tetrachromacy, where it exists, is rare.</p>
<h2>Why no online test can detect it</h2>
<ul><li><strong>Screens only have three primaries.</strong> Every color on a phone or monitor is a mix of red, green and blue sub-pixels. A tetrachromacy test needs pairs of lights that look identical to a trichromat but different to a tetrachromat, and a three-primary display cannot reliably produce those pairs.</li><li><strong>Screens differ.</strong> Brightness, color settings, night mode and panel type change every image, so "how many bands do you see in this spectrum?" quizzes mostly measure the screen and the viewer's patience, not their cones.</li><li><strong>Labs use special light sources.</strong> Research tests use narrow-band lights and careful color mixing, similar in spirit to the matching done on an anomaloscope. Our <a href="/color-tests/anomaloscope-test">anomaloscope practice test</a> shows how that kind of matching works, but it runs on a normal screen and is a demonstration, not a lab measurement.</li></ul>
<h2>What our tests can and cannot tell you</h2>
<p>Our ${T} and the other <a href="/color-tests">color tests</a> screen for missing or weak color channels, such as red-green and blue-yellow color blindness. They cannot measure an extra channel, and a perfect score does not mean you are a tetrachromat. If you are curious because color blindness runs in your family, the practical step is the same as for anyone: take a screening test, and see an eye doctor for a clinical color vision exam.</p>`,
    faq: [
      ['Is tetrachromacy real in humans?', 'Research has found at least one woman, among carriers of anomalous trichromacy tested by Jordan and colleagues in 2010, whose color matches fit four-dimensional color vision. Such cases appear to be rare.'],
      ['Can men be tetrachromats?', 'The known route depends on having two X chromosomes with different L or M pigment genes, which applies to women. Men have one X chromosome.'],
      ['Can an online test tell me if I am a tetrachromat?', 'No. Phone and computer screens mix only three primary colors, so they cannot show the color pairs a tetrachromacy test needs. Spectrum-counting quizzes measure your screen and settings, not your cones.'],
      ['Does having a color blind father or son make tetrachromacy more likely?', 'It makes it more likely that a woman carries an altered L or M gene, which is the starting point. Most carriers still see like typical trichromats.'],
    ],
    sources: ['jordan', 'medlineCvd', 'nei'],
    related: ['/blog/can-women-be-color-blind', '/color-tests/anomaloscope-test', '/blog/types-of-color-blindness'],
  },
  {
    url: '/blog/deuteranomaly', hub: 'blog', kind: 'article', icon: 'redgreen', nav: 'Deuteranomaly', published: '2026-12-12', updated: '2026-12-12',
    h1: 'Deuteranomaly: The Most Common Type of Color Blindness',
    title: 'Deuteranomaly – Symptoms, Severity, Tests and What Helps',
    description: 'Deuteranomaly is a green-weak form of red-green color blindness and the most common type. What it looks like, mild to severe, how it is tested, and what helps.',
    card: 'Green-weak color vision: what changes, how severity is measured, and what actually helps.',
    intro: 'Deuteranomaly is a green-weak form of red-green color blindness. It is the most common type of color vision deficiency, and it ranges from barely noticeable to almost as strong as having no green cones at all.',
    body: `<h2>What deuteranomaly is</h2>
<p>Typical color vision uses three kinds of cone cell, sensitive to short (S), medium (M) and long (L) wavelengths of light. In deuteranomaly all three are present, but the pigment in the M ("green") cones is shifted toward the L ("red") cones. The two cone types then respond more alike, so the signal the brain uses to tell red from green is weaker. People with deuteranomaly are called anomalous trichromats: they still have three cone types, unlike people with <a href="/blog/deuteranopia">deuteranopia</a>, who have no working M cones.</p>
<p>It is inherited on the X chromosome through the genes for the L and M cone pigments (MedlinePlus Genetics), which is why it is far more common in men. Women are usually carriers; how that works is explained in <a href="/blog/can-women-be-color-blind">can women be color blind?</a></p>
<h2>How common is it?</h2>
<p>Colour Blind Awareness estimates that deuteranomaly affects about <strong>5% of men</strong>, compared with about 1% each for deuteranopia, protanopia and protanomaly. By those estimates it is more common than all the other types put together. Figures differ between populations; the survey data are in <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<h2>What people with deuteranomaly see</h2>
<p>Deuteranomaly does not remove colors. It makes some of them closer together, mostly along the red-green direction. Typical effects:</p>
<ul><li>Reds, greens, browns and oranges of similar lightness can look alike, especially in small areas or dim light.</li><li>Greens look less vivid, and yellow-greens can be hard to tell from yellows.</li><li>Pale pinks can look grey, and blue-greens can look grey or blue.</li><li>Purple can look more like blue, because the red part of it is weaker.</li><li>Reds keep close to normal brightness, which separates deutan from protan types, where reds look darker (Colour Blind Awareness).</li></ul>
<p>Because the change is partial, many people with mild deuteranomaly only find out from a school, job or driving test. To see an approximation, open our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a>, choose "Deuteranopia" and lower the severity slider. The simulator uses the Machado, Oliveira and Fernandes (2009) model, which treats anomalous trichromacy as a partial shift toward dichromacy.</p>
<h2>Mild, moderate or severe</h2>
<p>Severity depends on how far the shifted M pigment sits from the L pigment. A small shift leaves most colors intact; a large one behaves almost like deuteranopia. Screening plates mostly give a pass or fail, so clinics that need a grade use other tests:</p>
<ul><li><strong>Anomaloscope.</strong> You adjust a mix of red and green light until it matches a yellow. People with deuteranomaly set the mix with more green than typical observers do, and the width of the range they accept shows how strong the deficiency is. Our <a href="/color-tests/anomaloscope-test">anomaloscope practice test</a> shows how the match works on a screen.</li><li><strong>Arrangement tests.</strong> The D-15 and 100-hue tests show a pattern of crossings along the deutan axis. Try our <a href="/color-tests/hue-arrangement-test">hue arrangement test</a>.</li><li><strong>Threshold tests.</strong> The Cambridge Colour Test measures how large a color difference you need along each axis. See our <a href="/color-tests/cambridge-color-test">Cambridge-style test</a>.</li></ul>
<h2>Deuteranomaly vs deuteranopia</h2>
<table class="tbl"><thead><tr><th></th><th>Deuteranomaly</th><th>Deuteranopia</th></tr></thead><tbody>
<tr><td>M ("green") cones</td><td>Present but shifted toward L</td><td>Missing or not working</td></tr>
<tr><td>Cone types in use</td><td>Three (anomalous trichromacy)</td><td>Two (dichromacy)</td></tr>
<tr><td>Severity</td><td>Mild to severe</td><td>Always strong</td></tr>
<tr><td>Share of men (Colour Blind Awareness)</td><td>About 5%</td><td>About 1%</td></tr>
<tr><td>Notch-filter glasses</td><td>Mainly designed for this group</td><td>Usually less benefit</td></tr></tbody></table>
<h2>How to test for it</h2>
<p>Start with our free ${T}, which uses deutan plates at four difficulty levels; missing the harder ones fits a mild deficiency, missing all of them a strong one. The <a href="/color-tests/red-green-test">red-green test</a> adds extra plates to separate deutan from protan. Online results depend on your screen, so treat them as screening. An eye doctor can confirm the type and grade with clinical tests; see <a href="/blog/color-vision-tests-at-the-eye-doctor">color vision tests at the eye doctor</a>.</p>
<h2>Does it change over time?</h2>
<p>Inherited deuteranomaly is present from birth, affects both eyes equally and stays the same through life. Color vision that changes later, or differs between the eyes, points to another cause and should be checked by an eye doctor (National Eye Institute).</p>
<h2>What helps</h2>
<ul><li><strong>Labels over color.</strong> Ask for labels or patterns on charts, maps, wiring and status lights, and use the color-blind mode in games and apps; many have a deuteranomaly or deuteranopia setting.</li><li><strong>A color identifier.</strong> Our <a href="/color-tools/color-picker">color picker</a> names colors from a photo, which helps with clothes, paint and ripe fruit.</li><li><strong>Better light.</strong> Small or dim color patches are the hardest. Good daylight-type lighting helps.</li><li><strong>Glasses, with realistic expectations.</strong> Notch-filter lenses are mainly aimed at anomalous trichromats like people with deuteranomaly. A 2018 study in <em>Optics Express</em> found they did not normalize color vision test results, while a 2020 study in <em>Current Biology</em> found that anomalous trichromats who wore them for some days showed changes in color perception even when tested without them. Read <a href="/blog/do-color-blind-glasses-work">do color blind glasses work?</a> before buying, and choose the deutan lens and a seller with a return window.</li></ul>
{{product:enchroma-eton}}
{{product:pilestone-tp025}}`,
    faq: [
      ['Is deuteranomaly the same as being color blind?', 'Yes. It is a form of red-green color blindness, usually mild to moderate, and the most common type of color vision deficiency.'],
      ['What is the difference between deuteranomaly and deuteranopia?', 'In deuteranomaly the green-sensitive cones are present but shifted toward the red cones, so red-green differences are weaker. In deuteranopia those cones are missing, so the deficiency is always strong.'],
      ['Can deuteranomaly get worse?', 'Inherited deuteranomaly stays the same through life. A change in color vision suggests another cause and should be checked by an eye doctor.'],
      ['Can women have deuteranomaly?', 'Yes, but it is much rarer, because the gene is on the X chromosome and a woman needs the altered gene on both X chromosomes to be affected.'],
      ['Do color blind glasses work for deuteranomaly?', 'They are designed mainly for anomalous trichromats, and some people with deuteranomaly report clearer color differences. Research shows they do not cure it or make people pass clinical color vision tests.'],
    ],
    sources: ['cbaTypes', 'medlineCvd', 'nei', 'machado', 'gomez', 'werner'],
    related: ['/blog/deuteranopia', '/color-tests/red-green-test', '/color-tests/anomaloscope-test', '/color-tools/color-blindness-simulator'],
  },
  {
    url: '/blog/is-color-blindness-genetic', hub: 'blog', kind: 'article', icon: 'dna', nav: 'Is Color Blindness Genetic?', published: '2026-12-13', updated: '2026-12-13',
    h1: 'Is Color Blindness Genetic? How It Is Inherited',
    title: 'Is Color Blindness Genetic? Hereditary, Dominant or Recessive?',
    description: 'Yes, most color blindness is genetic. Which genes are involved, whether it is dominant or recessive, why it passes from mother to son, and how to work out the odds in your family.',
    card: 'The genes behind color blindness, why it runs from mother to son, and the odds for each child.',
    intro: 'Yes. Most color blindness is inherited, and the common red-green type follows a pattern that explains why it shows up in sons, seems to skip generations, and is rare in women. This guide covers the genes involved, whether each type is dominant or recessive, and how to work out the chances for a child.',
    body: `<h2>The short answer</h2>
<p>The National Eye Institute says the most common kinds of color vision deficiency are genetic, passed down from parents to their children, and the American Academy of Ophthalmology says color blindness is usually something you have from birth. It can also develop later from an eye disease, another health condition, an injury or a medicine; that kind is not inherited and is covered in <a href="/blog/what-causes-color-blindness">what causes color blindness</a>.</p>
<p>Inherited color blindness comes from changes in the genes that build the light-sensitive pigments in your cone cells. Which gene is changed decides the type, and where that gene sits decides how it is passed on.</p>
<h2>The genes behind each type</h2>
<p>MedlinePlus Genetics names variants in three genes as common causes of color vision deficiency:</p>
<ul><li><strong>OPN1LW and OPN1MW</strong> make the pigments in the long-wavelength (red) and medium-wavelength (green) cones. Both are on the X chromosome. Changes here cause <a href="/blog/red-green-color-blindness">red-green color blindness</a>, the common kind.</li><li><strong>OPN1SW</strong> makes the pigment in the short-wavelength (blue) cones and is on chromosome 7. Changes here cause <a href="/blog/tritanopia-blue-yellow-color-blindness">blue-yellow (tritan) color blindness</a>.</li></ul>
<p>Total color blindness, <a href="/blog/achromatopsia">achromatopsia</a>, is different again: it involves genes that cones need to work at all, most often CNGA3 or CNGB3, according to MedlinePlus.</p>
<h2>Is color blindness dominant or recessive?</h2>
<p>It depends on the type.</p>
<table class="tbl"><thead><tr><th>Type</th><th>Gene location</th><th>Inheritance pattern</th><th>Who is affected</th></tr></thead><tbody>
<tr><td>Red-green (protan and deutan)</td><td>X chromosome</td><td>X-linked (recessive pattern)</td><td>Mostly men</td></tr>
<tr><td>Blue cone monochromacy</td><td>X chromosome</td><td>X-linked</td><td>Mostly men; rare</td></tr>
<tr><td>Blue-yellow (tritan)</td><td>Chromosome 7</td><td>Autosomal dominant</td><td>Men and women equally; rare</td></tr>
<tr><td>Achromatopsia</td><td>Several genes, not on the X</td><td>Autosomal recessive</td><td>Men and women equally; rare</td></tr></tbody></table>
<p class="small">Patterns as described by MedlinePlus Genetics.</p>
<p>In plain terms: for red-green color blindness, a man needs one altered copy and a woman needs two. For blue-yellow color blindness, one altered copy is enough for anyone. For achromatopsia, a person needs two altered copies, one from each parent.</p>
<h2>Why red-green color blindness is mostly in men</h2>
<p>Men have one X chromosome and women have two. MedlinePlus explains that in X-linked conditions one altered copy is enough to cause the condition in males, while females need altered copies on both X chromosomes. Because it is unlikely that a woman inherits two, men are affected much more often. Among people with Northern European ancestry, MedlinePlus puts red-green color vision deficiency at about 1 in 12 men and about 1 in 200 women. More figures are in <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<p>A woman with one altered copy is a <strong>carrier</strong>. She usually has typical color vision on standard tests but can pass the gene on. See <a href="/blog/can-women-be-color-blind">can women be color blind</a> for more on carriers.</p>
<h2>Who passes it on: mother or father?</h2>
<ul><li><strong>Sons get their X chromosome from their mother.</strong> A father gives his son a Y chromosome, and MedlinePlus notes that fathers cannot pass X-linked traits to their sons. So a color blind man's sons do not inherit red-green color blindness from him.</li><li><strong>Daughters get one X from each parent.</strong> A color blind father passes his only X to every daughter, so each of his daughters carries the gene.</li><li><strong>A carrier mother</strong> passes the altered X to each child half the time. Each son has a 50% chance of being color blind; each daughter has a 50% chance of being a carrier.</li></ul>
<p>That is why it often looks as if it skips a generation: a color blind grandfather has carrier daughters with typical color vision, and their sons may be color blind. MedlinePlus describes the same pattern, with the trait passing to grandsons.</p>
<h2>The odds for each child</h2>
<table class="tbl"><thead><tr><th>Parents</th><th>Each son</th><th>Each daughter</th></tr></thead><tbody>
<tr><td>Carrier mother, father with typical color vision</td><td>50% color blind</td><td>50% carrier, none color blind</td></tr>
<tr><td>Mother not a carrier, color blind father</td><td>Not affected</td><td>All carriers</td></tr>
<tr><td>Carrier mother, color blind father</td><td>50% color blind</td><td>50% color blind, 50% carrier</td></tr>
<tr><td>Color blind mother, father with typical color vision</td><td>All color blind</td><td>All carriers</td></tr></tbody></table>
<p>These apply to each pregnancy separately, so a family can have several color blind sons or none. To check any combination, use our <a href="/color-tools/color-blindness-inheritance-calculator">color blindness inheritance calculator</a>, which shows the Punnett square.</p>
<h2>Inherited or acquired: how to tell</h2>
<p>The National Eye Institute says genetic color vision deficiency does not get better or worse over time, and the American Academy of Ophthalmology says color blindness usually affects both eyes equally and stays stable throughout life. The AAO adds that a change in color vision can signify a more serious condition. So a change in your color vision, or a difference between your eyes, is a reason to see an eye doctor promptly, whatever your family history.</p>
<h2>Finding out if you have it</h2>
<p>A family history makes it worth checking, especially for boys and for women whose father or brother is color blind. Start with our free ${T} and the <a href="/color-tests/red-green-test">red-green test</a>, then see an optometrist or ophthalmologist, who can confirm the result and the type with clinical tests. If you have questions about passing it on, a genetic counselor can explain what applies to your family.</p>`,
    faq: [
      ['Is color blindness genetic?', 'Most of it is. The National Eye Institute says the most common kinds of color vision deficiency are genetic, passed down from parents to their children. It can also be acquired later from eye disease, other health conditions, injury or medicines, and that kind is not inherited.'],
      ['Is color blindness dominant or recessive?', 'Red-green color blindness is X-linked: a man needs one altered copy and a woman needs two, which is why it is usually called X-linked recessive. Blue-yellow color blindness is autosomal dominant, so one altered copy is enough. Achromatopsia is autosomal recessive.'],
      ['Does color blindness come from the mother or the father?', 'For red-green color blindness, sons inherit it from their mother, because fathers pass a Y chromosome to sons. A color blind father passes the gene to all his daughters, who become carriers. Blue-yellow color blindness can come from either parent.'],
      ['Can two parents with normal color vision have a color blind child?', 'Yes. If the mother is a carrier, each son has a 50% chance of red-green color blindness, even though neither parent is color blind.'],
      ['Can color blindness skip a generation?', 'It often appears to. A color blind man\'s daughters are carriers with typical color vision, and each of their sons has a 50% chance of being color blind.'],
    ],
    sources: ['medlineCvd', 'medlineSw', 'medlineInherit', 'medlineSexLinked', 'medlineAchro', 'nei', 'aao'],
    related: ['/color-tools/color-blindness-inheritance-calculator', '/blog/can-women-be-color-blind', '/blog/what-causes-color-blindness'],
  },
];

// Extra in-depth sections appended to existing posts (keyed by URL).
export const DEEP = {
  '/blog/types-of-color-blindness': `<h2>How the types compare at a glance</h2>
<table class="tbl"><thead><tr><th>Group</th><th>Cone affected</th><th>Main confusions</th><th>Inheritance</th></tr></thead><tbody>
<tr><td>Protan</td><td>L ("red")</td><td>Red/green/brown/orange; reds look dark</td><td>X-linked</td></tr>
<tr><td>Deutan</td><td>M ("green")</td><td>Red/green/brown/orange; pink/grey</td><td>X-linked</td></tr>
<tr><td>Tritan</td><td>S ("blue")</td><td>Blue/green, yellow/pink or violet</td><td>Not X-linked; also acquired</td></tr>
<tr><td>Achromatopsia</td><td>All cones</td><td>Little or no color; glare, low acuity</td><td>Autosomal recessive</td></tr></tbody></table>
<h2>Inherited vs acquired</h2>
<p>Inherited types are present from birth, affect both eyes equally and do not change. Acquired color vision loss – from eye disease, other health conditions, medicines or aging – can affect one eye more than the other and can progress, which is why any change deserves an eye exam (AAO). Read <a href="/blog/what-causes-color-blindness">what causes color blindness</a>.</p>
<h2>Deep dives by type</h2>
<ul><li><a href="/blog/red-green-color-blindness">Red-green color blindness</a></li><li><a href="/blog/deuteranopia">Deuteranopia and deuteranomaly</a></li><li><a href="/blog/deuteranomaly">Deuteranomaly, the most common type</a></li><li><a href="/blog/protanopia">Protanopia and protanomaly</a></li><li><a href="/blog/tritanopia-blue-yellow-color-blindness">Tritanopia</a></li><li><a href="/blog/achromatopsia">Achromatopsia</a></li></ul>
<p>How often each type shows up is a separate question from what it looks like. The survey figures are in <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<h2>Glasses and the common types</h2>
<p>The common types are red-green. Some people with mild to moderate deuteranomaly or protanomaly try notch-filter glasses for everyday color. They do nothing for achromatopsia, they are a poor match for tritan defects unless the lens is made for blue-yellow deficiency, and they are not a cure. One outdoor listing we checked:</p>
{{disclosure}}
{{product:enchroma-california}}`,
  '/blog/what-causes-color-blindness': `<h2>How X-linked inheritance works</h2>
<table class="tbl"><thead><tr><th>Parents</th><th>Sons</th><th>Daughters</th></tr></thead><tbody>
<tr><td>Color blind father, non-carrier mother</td><td>Not affected</td><td>All carriers</td></tr>
<tr><td>Carrier mother, unaffected father</td><td>50% chance color blind</td><td>50% chance carrier</td></tr>
<tr><td>Carrier mother, color blind father</td><td>50% chance color blind</td><td>50% color blind, 50% carrier</td></tr></tbody></table>
<p class="small">Based on the X-linked recessive pattern described by MedlinePlus Genetics.</p>
<p>For which genes are involved, whether each type is dominant or recessive, and why it passes from mother to son, read <a href="/blog/is-color-blindness-genetic">is color blindness genetic?</a> To work out the odds for any pair of parents, try the <a href="/color-tools/color-blindness-inheritance-calculator">color blindness inheritance calculator</a>.</p>
<h2>Other inherited types</h2>
<p>Tritan defects involve the OPN1SW gene on chromosome 7 and are autosomal dominant; achromatopsia is autosomal recessive and most often involves CNGA3 or CNGB3 (MedlinePlus). See <a href="/blog/achromatopsia">achromatopsia</a>.</p>
<h2>Warning signs of acquired loss</h2>
<ul><li>Colors look faded or different in one eye compared with the other.</li><li>A change after starting a new medicine.</li><li>Color change with blurred vision, pain, or loss of part of your vision.</li></ul>
<p>These need prompt attention from an eye doctor. Inherited red-green deficiency, the common kind, has no cure. Some people with mild to moderate cases try glasses for everyday color tasks; they do not repair the gene and they are not a treatment.</p>
{{disclosure}}
{{product:pilestone-tp012}}`,
  '/blog/do-color-blind-glasses-work': `<h2>Indoor vs outdoor lenses</h2>
<p>Outdoor lenses are tinted like sunglasses and are designed for daylight. Indoor lenses are lighter and tuned for artificial light and screens. Using an outdoor lens indoors often makes everything too dark, and no tinted lens should be worn for night driving. Read <a href="/color-blind-glasses/best-outdoor-and-indoor-color-blind-glasses">best outdoor and indoor color blind glasses</a>.</p>
<h2>Setting realistic expectations</h2>
<ul><li>Effects vary: Pilestone's own listing warns there is a 10–15% chance its glasses will not work for a given person.</li><li>Give your eyes time: the Werner (2020) study suggests changes can build over days of wear.</li><li>Dichromats (protanopia, deuteranopia) usually see less benefit than anomalous trichromats.</li><li>Buy from a seller with a clear return policy.</li></ul>
<h2>Two popular starting points</h2>
{{product:enchroma-california}}
{{product:pilestone-tp012}}
<p>Full comparison: <a href="/color-blind-glasses/best-color-blind-glasses">best color blind glasses</a>.</p>`,
  '/blog/color-blindness-and-driving': `<h2>Practical driving tips</h2>
<ul><li>Learn light positions: red is usually on top (or left on horizontal signals), green at the bottom (or right).</li><li>Watch for brightness and timing changes, and the behavior of other traffic.</li><li>Protans: reds can look dim, so leave extra distance behind brake lights at night and in fog.</li><li>Flashing lights on emergency vehicles and school buses: use the sound and the flash pattern.</li><li>Never wear tinted color blind glasses for night driving.</li></ul>
<p>Unsure where you stand? Take the ${T} and the <a href="/color-tests/farnsworth-lantern-test">lantern-style test</a>, which mimics signal-light naming.</p>
<h2>Shape helps as much as color</h2>
<p>Road signs are designed so that shape carries meaning too: a stop sign is an octagon, a yield sign is a downward triangle and warning signs are diamonds in the US. Learning shapes means you rarely need color to read signs. Lane markings follow a pattern as well – in the US, yellow lines separate opposing traffic and white lines separate lanes going the same way, so position on the road is a reliable cue.</p>
<h2>Glasses and driving</h2>
<p>Outdoor color blind lenses are tinted like sunglasses. Some drivers like them in daylight, but they are not for night or low-light driving, and they do not change licence requirements. If you try a pair, start as a passenger to see how signals look.</p>
{{product:enchroma-california}}`,
  '/blog/color-blindness-and-jobs': `<h2>Planning a career with color blindness</h2>
<ul><li>Find out your type and severity early – take the ${T} and confirm with an eye doctor.</li><li>Check the official medical standards for the specific role and country; requirements change and vary between employers.</li><li>Ask which test is used (plates, lantern, anomaloscope, practical test). Some roles accept a practical or secondary test.</li><li>Many color-heavy jobs (design, photography) are done successfully by color blind people using tools such as our <a href="/color-tools/color-picker">color picker</a> and <a href="/color-tools/contrast-checker">contrast checker</a>.</li></ul>
<p>Students and parents: see <a href="/blog/color-blindness-at-school">color blindness at school</a>. If a standard names an anomaloscope, practice the matching task on our <a href="/color-tests/anomaloscope-test">anomaloscope test</a> before the appointment — the score on that page is not accepted by any employer.</p>
<h2>Glasses do not change a job test</h2>
<p>Color-correcting lenses are banned by most of the standards above. Off duty, some people with mild to moderate red-green deficiency still use them for clothes, wiring labels and maps. The listing is a budget lens described for mild to moderate red-green deficiency, not a way to pass an exam.</p>
{{disclosure}}
{{product:pilestone-tp012}}
<h2>Talking to an employer</h2>
<ul><li>Ask what the job actually requires: naming signal colors, matching paint, reading color-coded wiring or simply reading charts.</li><li>Ask whether reasonable adjustments are possible, such as labelled cables, pattern-coded charts or a colleague double-checking critical color tasks.</li><li>Keep a copy of any clinical color vision report – it is more useful than an online screening result.</li></ul>
<h2>Plan early</h2>
<p>What matters most is knowing your type and severity before you invest in training for a regulated job. A quick online screening is a good first step; a clinical color vision exam gives you the documentation employers and regulators ask for.</p>`,
  '/blog/ishihara-test-explained': `<h2>Try an Ishihara-style test online</h2>
<p>We do not reproduce Ishihara's plates. Our <a href="/color-tests/ishihara-test">Ishihara-style test</a> and the main ${T} generate new plates in your browser each time, using cone-response math to place the figure on protan, deutan or tritan confusion lines and randomizing dot brightness so outlines cannot be read from shading. Fresh plates also mean you cannot memorize the answers, and the tritan plates cover the blue-yellow defects the printed book leaves out.</p>
<h2>Getting an accurate result online</h2>
<ul><li>Brightness at 75% or more, night mode and blue-light filters off.</li><li>Good white light in the room; avoid colored bulbs.</li><li>Sit about an arm's length away and answer with your first impression.</li></ul>
<p>For other approaches, try the <a href="/color-tests/farnsworth-d100-hue-test">D-100 style hue test</a>, the <a href="/color-tests/cambridge-color-test">Cambridge-style test</a> and the <a href="/color-tests/anomaloscope-test">anomaloscope practice test</a>, which shows how clinics grade severity. How often each type turns up is in <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<h2>If plates suggest a deficiency</h2>
<p>The next step is an eye exam, not a purchase. Glasses do not make Ishihara plates readable in any way an examiner will accept. For everyday color, after you know your type, some people with mild to moderate red-green deficiency compare outdoor lenses.</p>
{{disclosure}}
{{product:pilestone-tp012}}`,
  '/blog/tritanopia-blue-yellow-color-blindness': `<h2>Living with blue-yellow deficiency</h2>
<ul><li>Use a color identifier, such as our <a href="/color-tools/color-picker">color picker</a>, for blues, greens and purples.</li><li>Turn on tritanopia modes in games and apps – see <a href="/blog/color-blindness-and-gaming">color blindness and gaming</a>.</li><li>Because blue-yellow changes can be acquired, report any new difficulty to an eye doctor.</li></ul>
<h2>Glasses for blue-yellow deficiency</h2>
<p>Most color blind glasses target red-green deficiency. Pilestone offers Lens E options for blue-yellow deficiency in its multi-style listing; availability varies by style.</p>
{{product:pilestone-styles}}`,
  '/blog/color-blindness-in-children': `<h2>Testing your child</h2>
<p>Our <a href="/blog/color-blind-test-for-kids">color blind test for kids</a> guide includes a free shape-based test for children who cannot read numbers yet, plus step-by-step instructions for parents.</p>
<h2>Talking to your child about it</h2>
<ul><li>Keep it matter-of-fact: it is common, it is not their fault, and it does not affect intelligence.</li><li>Give them a simple phrase for asking for help with colors.</li><li>Label crayons, pens and clothes so they can be independent.</li></ul>
<h2>Kids' color blind glasses</h2>
<p>Some children enjoy trying color blind glasses outdoors. They do not cure color blindness and do not work for everyone, so choose a seller with a return policy.</p>
{{product:enchroma-skypark}}
<p>For teachers and school life, read <a href="/blog/color-blindness-at-school">color blindness at school</a>.</p>`,
  '/blog/can-women-be-color-blind': `<h2>Carriers and color vision</h2>
<p>Women who carry one altered L or M gene usually have normal color vision on standard tests. Some carriers show subtle differences on sensitive lab tests, but this does not count as color blindness.</p>
<h2>Testing women</h2>
<p>Because it is rarer, color blindness in women is often missed. If you suspect it – especially if your father or brothers are color blind – take the ${T} and the <a href="/color-tests/red-green-test">red-green test</a>, then see an eye doctor. Women and men are affected equally by tritan defects and <a href="/blog/achromatopsia">achromatopsia</a>.</p>
<h2>What about "tetrachromat" women?</h2>
<p>Because carriers can have one normal and one shifted L or M gene, some women may have four cone types. In a 2010 <em>Journal of Vision</em> study, Jordan and colleagues tested carriers of anomalous trichromacy and found one woman whose results were consistent with functional four-dimensional color vision. Such cases appear to be rare, and there is no reliable online test for them – <a href="/blog/tetrachromacy">tetrachromacy</a> explains why.</p>
<h2>Signs worth checking</h2>
<ul><li>A close male relative (father, brother, son) is color blind.</li><li>You have trouble with the same color pairs as red-green color blind men.</li><li>Your color vision has changed – this suggests an acquired cause and needs an eye exam.</li></ul>
<h2>If you are in the smaller group</h2>
<p>Women who do have red-green deficiency have the same practical options as men. Glasses are optional, they do not cure it, and the useful lens depends on protan versus deutan. A mild-to-moderate red-green listing we checked:</p>
{{disclosure}}
{{product:pilestone-tp012}}`,
  '/blog/designing-for-color-blindness': `<h2>A quick accessibility checklist</h2>
<ol><li>Every color-coded item also has a label, icon, pattern or position cue.</li><li>Text meets WCAG contrast (4.5:1 for normal text) – test with our <a href="/color-tools/contrast-checker">contrast checker</a>.</li><li>Links are underlined or otherwise distinguishable without color.</li><li>Charts use direct labels and distinct line styles.</li><li>Form errors use text and icons, not just red borders.</li><li>Palettes are checked under protan, deutan and tritan simulation with our <a href="/color-tools/color-blind-palette-checker">palette checker</a>.</li></ol>
<p>Games have their own guidance – see <a href="/blog/color-blindness-and-gaming">color blindness and gaming</a>.</p>
<h2>Palettes that work</h2>
<p>Blue and orange stay distinct for most kinds of red-green color blindness, while red and green, green and brown, and blue and purple often do not. Okabe and Ito's Color Universal Design guide offers an eight-color palette (black, orange, sky blue, bluish green, yellow, blue, vermilion and reddish purple) chosen to remain distinguishable for common types of color vision deficiency. We list it with hex codes, alongside five of Paul Tol's palettes and how far apart each stays under simulation, on our <a href="/color-tools/color-blind-safe-palettes">color blind safe palettes</a> page. Still pair colors with labels – no palette works for everyone, and <a href="/blog/achromatopsia">achromatopsia</a> removes hue entirely.</p>
<h2>Test before you ship</h2>
<p>Run screenshots through our <a href="/color-tools/color-blindness-simulator">color blindness simulator</a>, print a page in greyscale, and ask a color blind colleague to try the key task. If they can complete it, you are in good shape. Prevalence by group, which is why this is ordinary rather than an edge case, is in <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<h2>Glasses are not an accessibility fix</h2>
<p>A notch-filter lens changes what one wearer sees. It does not fix a palette for everyone else, and many visitors will not own a pair. Design the screen so it works without them. If you yourself have mild to moderate red-green deficiency and want to try an indoor lens for your own monitor, that is a personal aid, separate from the checklist above.</p>
{{disclosure}}
{{product:enchroma-eton}}`,
  '/blog/is-color-blindness-curable': `<h2>What you can do today</h2>
<ul><li>Know your type with the ${T}.</li><li>Use color filters and identifier apps – see <a href="/blog/living-with-color-blindness">living with color blindness</a>.</li><li>Consider glasses if your deficiency is mild to moderate red-green, with realistic expectations.</li></ul>
{{product:pilestone-tp012}}
<p>Beware of products or clinics promising a cure for inherited color blindness: no approved treatment does that today.</p>`,
};
