// KIDS set: one page per age 3–10 using the shapes (kids) preset of our plate test.
import { T, DISCLAIM } from './util.mjs';
const BASE = '/color-tests/kids';
const SRC = {
  cdc4: ['CDC – Milestones by 4 Years ("Names a few colors of items")', 'https://www.cdc.gov/act-early/milestones/4-years.html'],
  aao: ['American Academy of Ophthalmology – Testing Children for Color Blindness (2014)', 'https://www.aao.org/eye-health/news/testing-children-color-blindness'],
  mepeds: ['Xie JZ et al. Color vision deficiency in preschool children: the Multi-Ethnic Pediatric Eye Disease Study. Ophthalmology 2014;121(7):1469–74', 'https://doi.org/10.1016/j.ophtha.2014.01.018'],
  nei: ['National Eye Institute – Color Blindness', 'https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/color-blindness'],
};
// age, stage, how to run it, what to watch for at this age, school angle, extra FAQ
const A = [
  [3, 'Most 3-year-olds are still learning color words, and many cannot yet name colors reliably. That is normal: knowing color names is a language skill, not a sign of how well a child sees color. By age 4, the CDC lists "names a few colors of items" as something most children (75% or more) can do.',
    'Use shape mode only and keep it playful: sit together, let your child trace the shape with a finger or point to the matching picture on the answer buttons, and stop if they get bored. Do not time it. If your child answers "nothing" a lot, try again another day – at this age attention, not color vision, is the usual reason.',
    'Hints worth noting (not proof): consistently picking the "wrong" crayon for grass or a fire truck after they know the words, or confusing red/green and brown/green toys that siblings sort easily.',
    'Preschool activities use lots of color sorting. If you suspect a problem, ask staff to also describe items by shape, size or position ("the big block", "the one on top").',
    ['Is 3 too young for a color blind test?', 'Home screening at 3 is unreliable because many children cannot yet follow the task. Researchers in the Multi-Ethnic Pediatric Eye Disease Study found testing could be done successfully from about age 4. Use this page as a game and repeat it later.']],
  [4, 'By 4, most children name a few colors (CDC), can match shapes and can follow a simple two-step instruction, which makes a shape-based plate test possible. A large study of 4,005 preschoolers in California (MEPEDS) reported that color vision testing could be done successfully starting at age 4.',
    'Choose shape mode and play it like a game. Ask your child to point to the shape they see; you tap the button. Praise effort, not right answers, and let them say "nothing". Run it once with you, then once more on another day for consistency.',
    'Signs to note: mixing up red and green, or green and brown, in drawings and toys; naming colors confidently but differently from siblings; difficulty with color-matching board games.',
    'Pre-K and kindergarten teachers often color-code letters, cubbies and groups. If your child is color blind, ask for labels with symbols or names as well as colors.',
    ['Can a 4-year-old be tested by an eye doctor?', 'Yes. Pediatric eye care professionals use plates with shapes or simple paths designed for young children. The AAO notes home assessments often give unreliable results, so book an exam if you have concerns.']],
  [5, 'At 5, children usually know the common color names, recognize basic shapes well, and are starting to learn numbers. Shape plates still work best, but some children enjoy trying number plates with single digits.',
    'Start with shape mode. If your child knows digits 1–9 well, try the number mode of the main test afterwards for comparison. Sit at arm\'s length from the screen, with brightness up and night mode off.',
    'Signs to note: trouble with color-coded worksheets, coloring skies purple or leaves brown consistently, or frustration in games that rely on red versus green pieces.',
    'Kindergarten work is full of color instructions ("circle the red apple"). Teachers can add a written word or symbol so every child can follow along.',
    ['Should a 5-year-old use numbers or shapes?', 'Shapes, unless your child reads digits easily. A missed number can mean "I don\'t know this number", not "I can\'t see it", which makes results harder to interpret.']],
  [6, 'Most 6-year-olds read single and double digits, so both shape and number plates are possible. This is also an age when school work starts to rely more on colored materials, so a screening result is useful for planning.',
    'Try shape mode first, then the number version of the main test. If the two disagree, trust neither completely – screens and attention vary – and arrange a professional exam.',
    'Signs to note: confusing colors on maps or graphs, mislabeling colored pencils, choosing unusual color combinations, or saying colors "look the same" when others see a clear difference.',
    'Early grades use color-coded reading levels, math manipulatives and charts. Ask teachers to add patterns, numbers or names, and to avoid red pen on green paper (or the reverse).',
    ['Is color blindness more common in boys?', 'Yes. Red-green color blindness is inherited on the X chromosome, so it affects far more boys than girls; the NEI notes it is most common in men. In MEPEDS about 1 in 20 non-Hispanic white boys tested positive.']],
  [7, 'At 7, children can usually concentrate long enough for a full plate test and explain what they see. That makes results more trustworthy than at younger ages – though still only a screening.',
    'Use number mode on the main test, or shapes if your child prefers. Turn off night mode and blue-light filters, use full brightness, and avoid hints. Note which plates were missed: red-green plates or blue-yellow plates.',
    'Signs to note: difficulty reading colored text on colored backgrounds, struggling with color-coded timetables, or being teased about clothing color choices.',
    'Color is common in science and art classes. A child who knows they are color blind can ask for labels and is less likely to feel "bad at" a subject.',
    ['Can my child grow out of color blindness?', 'No. Inherited color blindness is present from birth and does not change, according to the NEI. A change in color vision later in life should be checked by an eye doctor.']],
  [8, 'By 8, children can take the same online tests as adults, including the hue arrangement and lantern tests. Comparing two or three different tests gives a clearer picture than one.',
    'Use the main test in number mode, then try the red-green or blue-yellow test depending on the result. Keep sessions short, and let your child read the results with you.',
    'Signs to note: mistakes reading graphs, maps and color-coded diagrams, difficulty with color-based sports bibs, or confusion with some traffic and status lights.',
    'Upper elementary work uses many charts and maps. Teachers can label chart lines directly instead of relying on a color legend.',
    ['What should I tell my child about a positive result?', 'Keep it simple and positive: they see some colors differently, it is common, and there are easy ways to work around it. Then confirm it with an eye care professional.']],
  [9, 'Nine-year-olds can understand what color vision deficiency is and start to use simple strategies themselves, like asking for labels or using a color-naming app with a parent\'s help.',
    'Take the main test, then explore our simulator together so your child can see how other people\'s vision compares. This can make a result feel less mysterious.',
    'Signs to note: difficulties with subjects that use color keys (geography, science), choosing clothes that clash, or confusion in video games that rely on red/green teams.',
    'Many games now offer color blind settings; see our <a href="/color-tools/games">color blind game settings</a> guide.',
    ['Do color blind glasses work for kids?', 'They can make some colors easier to tell apart for some people with red-green deficiency, but they do not cure color blindness and are not needed for school. Talk to an eye care professional first.']],
  [10, 'At 10, children can take every test on this site and understand what results mean. If they have not had a formal color vision check, this is a good time, before subjects and hobbies that rely heavily on color.',
    'Use the main test and at least one other test. If results suggest a deficiency, book an exam to confirm the type and severity.',
    'Signs to note: trouble with color-coded charts, chemistry indicators, maps or electronics kits, or misreading LEDs and status lights.',
    'It is never too early to know: some careers and licenses have color vision standards. Our <a href="/blog/jobs">color blindness and jobs</a> guide explains which ones and why.',
    ['Should my 10-year-old be tested by a professional?', 'If your child has never had a color vision test, or a home screen suggests a problem, yes. Eye care professionals use standardized plates and lighting.']],
];
const word = (n) => ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n];
const members = A.map(([age, stage, how, signs, school, xfaq], i) => {
  const url = `${BASE}/color-blind-test-for-${age}-year-olds`;
  const near = A.filter((_, j) => j !== i).sort((a, b) => Math.abs(a[0] - age) - Math.abs(b[0] - age)).slice(0, 3).map((a) => `${BASE}/color-blind-test-for-${a[0]}-year-olds`);
  return {
    url, hub: 'tests', parent: BASE, set: 'kids', kind: 'setpage', icon: 'kids', nav: `Ages ${age}`, scripts: ['/js/cvtest.mjs'], medNote: true,
    h1: `Color Blind Test for ${age}-Year-Olds`,
    title: `Color Blind Test for ${age} Year Olds – Free Shape Test & Age Guide`,
    description: `A free, picture-based color blind test for ${age}-year-old children, with age-specific tips on how to run it, signs to watch for, school advice and when to see an eye doctor.`,
    card: `Shape plates and age ${age} guidance.`,
    intro: `A gentle, shape-based color vision screening for ${word(age)}-year-olds, with guidance written for this age. Sit with your child, read the tips first, and treat it as a game – not a diagnosis.`,
    body: `<div class="test-mount ps" data-cvtest data-preset="kids"></div>
<h2>What to expect at age ${age}</h2><p>${stage}</p>
<h2>How to run the test with a ${age}-year-old</h2><p>${how}</p>
<ul><li>Use a tablet or computer if you can, with brightness at maximum and night mode or blue-light filters off.</li><li>Do it in good daylight or bright white light, not in a dim room.</li><li>Let your child answer in their own way, and do not suggest answers.</li></ul>
<h2>Signs of color blindness at this age</h2><p>${signs}</p>
<h2>At preschool or school</h2><p>${school}</p>
<h2>What to do with the result</h2><p>If your child misses several plates, or you have noticed the signs above, book an eye exam with an optometrist or pediatric ophthalmologist. They use standardized plates under controlled light. If the result looks normal but you still have concerns, trust your instincts and ask anyway. Adults in the family can take the full ${T} too – inherited color blindness often runs through the mother's side.</p>
<h2>After the test</h2><p>Whatever the result, keep the session short and positive. A single result on a home screen is not a diagnosis: lighting, screen settings, tiredness and simply not knowing colour names can all change answers at this age. If the result suggests a colour vision difference, or you keep noticing colour mix-ups, book an eye examination and mention it to your child's teacher so colour-coded classroom materials can be labelled too.</p>
${age >= 8 ? `<h2>Glasses, if a doctor has confirmed it</h2>
<p>Glasses are optional and they are not a school requirement. EnChroma’s Skypark listing is a small outdoor frame described for children 8 and older and for teens, so it can fit this age. It does not cure color blindness, and you should not buy it from a single home screening. Check the size and the return window on the listing, and read <a href="/color-blind-glasses/best-color-blind-glasses-for-kids">best color blind glasses for kids</a>.</p>
{{disclosure}}
{{product:enchroma-skypark}}` : `<h2>A colour-sorting toy, not a test</h2>
<p>Naming colours is a language skill as well as a vision skill. If your child is still learning colour words, a sorting set gives them something to match by eye. It cannot tell you whether they are colour blind. A child who confuses red and green may find the matching frustrating. That is a reason to use the plates above and, if you are worried, to see an eye doctor, not a reason to drill the toy.</p>
<p>Learning Resources’ Mini Muffin Match Up listing says the set is for ages 3 and up, and the manufacturer age on the listing is 36 months to 7 years. It describes the set for colour recognition, matching, sorting and counting. The listing includes a muffin pan, 60 mini muffin counters, squeezy tweezers, two dice, 12 double-sided sorting inserts and an activity guide. The activity guide warns of small parts and says the set is not for children under 3. It is not a colour vision test and it does not treat colour blindness.</p>
{{disclosure}}
{{product:muffin-match}}`}
${DISCLAIM}`,
    faq: [xfaq, ['How long does the kids test take?', 'About two to three minutes. There is no time limit per plate in the kids version.'], ['Is the result a diagnosis?', 'No. It is a screening on your screen at home. Only an eye care professional can diagnose color vision deficiency.']],
    sources: [SRC.cdc4, SRC.aao, SRC.mepeds, SRC.nei],
    related: [...near, '/color-tests/color-blind-test-for-kids'].slice(0, 4), relatedTitle: 'Tests for other ages',
  };
});
const index = {
  url: BASE, hub: 'tests', set: 'kids', setIndex: true, extra: true, kind: 'setpage', icon: 'kids', nav: 'Kids Tests by Age', updated: '2026-12-30', medNote: true, scripts: ['/js/cvtest.mjs'],
  h1: 'Color Blind Tests for Kids, by Age (3–10)',
  title: 'Color Blind Test for Kids by Age – Ages 3 to 10',
  description: 'Free shape-based color blind tests for children aged 3 to 10, with age-by-age guidance for parents on how to test, what to look for and when to see an eye doctor.',
  card: 'Shape plate tests with age-by-age guidance for ages 3–10.',
  intro: 'Use our shape plate test with your child and read the guidance for their age, from playful pointing at 3 to full tests at 10. This is a screening tool, not a diagnosis.',
  body: `<ul class="set-grid">${A.map(([age]) => '<li><a href="#age-' + age + '">Age ' + age + '</a></li>').join('')}</ul>
<h2>Try the shape test now</h2><div class="test-mount ps" data-cvtest data-preset="kids"></div>
<h2>Before you start</h2>
<ul><li>Use a tablet or computer if you can, with brightness at maximum and night mode or blue-light filters off.</li><li>Do it in good daylight or bright white light, not in a dim room.</li><li>Let your child answer in their own way, and do not suggest answers.</li></ul>
<h2>Guidance for each age</h2>
${A.map(([age, stage, how, signs, school, xfaq]) => '<section id="age-' + age + '" class="age-guide"><h3>Color blind test for ' + age + '-year-olds</h3><p>' + stage + '</p><p><strong>How to run the test:</strong> ' + how + '</p><p><strong>Signs to watch for:</strong> ' + signs + '</p><p><strong>At preschool or school:</strong> ' + school + '</p><p><strong>' + xfaq[0] + '</strong> ' + xfaq[1] + '</p></section>').join('\n')}
<h2>Why test by age?</h2><p>Children develop the skills a test needs – naming colors, recognizing shapes and numbers, concentrating – at different ages. The CDC lists "names a few colors of items" as a 4-year milestone, and the Multi-Ethnic Pediatric Eye Disease Study found color vision testing could be done successfully from about age 4. The guidance above explains what is realistic at each stage.</p>
<h2>Which version should you use?</h2><p>Younger children (3–5) do best with very short sessions and shapes they can point to; the guidance for these ages focuses on naming shapes and keeping attention. Children of 6–8 can usually trace or describe shapes and follow simple instructions. From about 9–10, many children can manage the standard number plates in our main test as well as the shape version.</p>
<h2>When to see an eye doctor</h2><p>An online screening cannot diagnose colour blindness. If any version suggests a colour vision difference, if your child regularly mixes up colours they otherwise know, or if colour blindness runs in the family (especially on the mother's side, since the common types are inherited on the X chromosome), ask an optometrist or ophthalmologist for a proper colour vision test. Early awareness helps teachers adapt colour-coded work.</p>
<p>All versions use the same shape plates as our <a href="/color-tests/color-blind-test-for-kids">color blind test for kids</a>. Older children can also take the main ${T}. How often color blindness shows up at school is in <a href="/blog/how-common-is-color-blindness">how common is color blindness</a>.</p>
<h2>Glasses for older children</h2>
<p>This guide is about screening, not shopping. If an eye doctor has confirmed red-green deficiency and your child is about 8 or older, EnChroma’s Skypark listing is a small outdoor frame described for kids 8+ and teens. Younger children are not the size that listing describes. Glasses do not cure color blindness.</p>
{{disclosure}}
{{product:enchroma-skypark}}
${DISCLAIM}`,
  faq: [['Is the result a diagnosis?', 'No. It is a screening on your screen at home. Only an eye care professional can diagnose color vision deficiency.'], ['What age can a child be tested for color blindness?', 'Researchers have tested children successfully from about age 4, using shape plates. Home tests at 3 are often unreliable because of attention and language.'], ['Is color blindness in children common?', 'Red-green color blindness affects far more boys than girls. In the MEPEDS study about 1 in 20 non-Hispanic white boys tested positive.'], ['Do schools test for color blindness?', 'Practices vary by country, state and school. Ask your school nurse or pediatrician.']],
  sources: [SRC.cdc4, SRC.aao, SRC.mepeds, SRC.nei],
  related: ['/color-tests/color-blind-test-for-kids', '/', '/blog/color-blindness-in-children'],
};
export const kidPages = [index];
export const kidRedirects = members.map((m, i) => [m.url, BASE + '#age-' + A[i][0]]);
