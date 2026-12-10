// JOBS set: color vision rules by job. Data in jobs-data.mjs (sourced); copy assembled here.
import { JOBS, SRC } from './jobs-data.mjs';
import { pick, T, DISCLAIM } from './util.mjs';
const BASE = '/blog/jobs';
const STATUS = { regulated: 'Official color vision standard', agency: 'Depends on employer or agency', none: 'No licensing standard found' };
const CAT = { aviation: 'aviation', road: 'driving', rail: 'railroad', maritime: 'maritime', emergency: 'emergency services', military: 'military', medicine: 'medical', food: 'food service', trades: 'skilled trades', design: 'design and tech', science: 'science' };
const NEXT = {
  regulated: 'If you fail the first screening, do not assume the door is closed. The rules above describe further tests, limited certificates or appeal routes. Get your type and severity confirmed by an eye care professional, keep copies of every result, and ask the certifying body which follow-up tests it accepts.',
  agency: 'Because the standard depends on who hires you, ask for the written medical standard before you apply. An eye care professional can document your type and severity, which helps the employer judge you against the actual job tasks rather than a single screening plate.',
  none: 'Because we found no licensing standard, the question is practical: which tasks rely on color, and what tools replace guesswork? Talk to the employer if a role involves color coding, and ask for reasonable adjustments such as labels or instruments.',
};
const members = JOBS.map((j, i) => {
  const url = `${BASE}/${j.slug}`;
  const intro = pick(j.slug, [
    `Can you be a ${j.name.toLowerCase()} if you are color blind? Here is what the official rules say, which tests are used, what happens if you fail and how to manage color-based tasks on the job.`,
    `Color blindness and working as a ${j.name.toLowerCase()}: the requirements, the tests, alternatives if you fail, and practical tips – with every rule linked to its source.`,
    `This guide explains the color vision requirements for a ${j.name.toLowerCase()}, the tests you may face, your options if you do not pass, and the color tasks you will meet day to day.`,
  ]);
  return {
    url, hub: 'blog', parent: BASE, set: 'jobs', kind: 'article', icon: 'jobs', nav: j.name, scripts: ['/js/cvtest.mjs'], medNote: true,
    h1: `Can You Be a ${j.name} If You Are Color Blind?`,
    title: `Color Blind ${j.name}: Rules, Tests & Options`,
    description: (() => { const d = `${j.name} with color blindness? ${j.short}`; return d.length <= 200 ? d : d.slice(0, 197).replace(/\s+\S*$/, '') + '…'; })(),
    card: STATUS[j.status],
    intro,
    body: `<p class="verdict"><strong>Short answer:</strong> ${j.short}</p>
<table class="facts"><tbody><tr><th>Status</th><td>${STATUS[j.status]}</td></tr><tr><th>Field</th><td>${CAT[j.cat]}</td></tr></tbody></table>
<h2>What the rules say</h2><p>${j.rules}</p>
<h2>Tests used</h2>${j.tests}
<h2>Alternatives, limits and waivers</h2><p>${j.alt}</p>
<h2>Color tasks in this job</h2><p>${j.tasks}</p>
<h2>Quick self-check</h2><p>This short screening uses a few of our plates. It cannot replace the official test, but it shows whether a full assessment is worth booking.</p>
<div class="test-mount ps" data-cvtest data-preset="quick"></div>
<h2>Tips for color blind ${j.name.toLowerCase()}s</h2><ul>${j.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
<h2>If you do not pass</h2><p>${NEXT[j.status]}</p>
<h2>Getting a result employers accept</h2><p>Online screenings, including ours, are a first step only. Employers and regulators normally want a result from a recognised clinical test recorded by an optometrist, ophthalmologist or approved medical examiner. Ask the examiner to note which test was used, your score, and – if known – your type and severity. Keep a copy, and ask the employer in advance which test they use, since passing one test does not guarantee passing another. If a rule on this page is not listed as official, check with the employer before you apply.</p>
<p>Take the full ${T} for a broader screen, or browse other careers in our <a href="${BASE}">color blindness and jobs guide</a>.</p>
<h2>Glasses for everyday color, not for the exam</h2>
<p>The rules on this page do not accept color-correcting lenses during the test, and a pair of glasses will not turn a fail into a pass. Away from the exam, some people with mild to moderate red-green deficiency use them for clothes, maps and other ordinary color tasks. This listing is one we checked; match the lens to your type and read the return policy. It is not part of any job standard.</p>
{{disclosure}}
{{product:pilestone-tp012}}
${DISCLAIM}`,
    faq: [
      [`Can a color blind person be a ${j.name.toLowerCase()}?`, j.short],
      [`What color vision test is used for ${j.name.toLowerCase()}s?`, j.tests.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300)],
      ['Is this information official?', 'Each rule links to its source and was last reviewed on December 7, 2026. Requirements change, so confirm with the certifying body or employer.'],
    ],
    sources: j.src.map((k) => SRC[k]),
    related: [...j.rel.map((s) => `${BASE}/${s}`), '/blog/color-blindness-and-jobs'].slice(0, 4), relatedTitle: 'Related careers', status: j.status,
  };
});
const groups = Object.entries(CAT).map(([k, v]) => [v, members.filter((m, i) => JOBS[i].cat === k)]).filter(([, ms]) => ms.length);
const index = {
  url: BASE, hub: 'blog', set: 'jobs', setIndex: true, extra: true, kind: 'article', icon: 'jobs', nav: 'Jobs and Color Blindness', scripts: ['/js/cvtest.mjs'],
  h1: 'Color Blindness and Jobs: Requirements by Career',
  title: 'Color Blind Jobs – Color Vision Requirements for 26 Careers',
  description: 'Which jobs need normal color vision? Official color vision rules for pilots, drivers, rail, mariners, police, firefighters, the military and more, with tests and sources.',
  card: 'Color vision rules and tests for 26 careers, with sources.',
  intro: 'Pick a career to see the official color vision rule, the tests used and your options if you fail. Where we found no licensing standard, we say so and explain the color tasks you will meet.',
  body: `${groups.map(([g, ms]) => `<h2>${g[0].toUpperCase() + g.slice(1)}</h2><table class="facts"><tbody>${ms.map((m) => `<tr><th><a href="${m.url}">${m.nav}</a></th><td>${STATUS[m.status]}</td></tr>`).join('')}</tbody></table>`).join('')}
<h2>How we research these pages</h2><p>We quote the regulation or official guidance and link to it. When we could not find or access an official standard (for example the current US military instruction), we say so instead of guessing. Many careers have no color vision rule at all; for those we describe the color tasks and practical tools.</p>
<div class="test-mount ps" data-cvtest data-preset="quick"></div>
<h2>Glasses are not how you pass</h2>
<p>Across these careers, color-correcting glasses are either banned on the test or irrelevant to it. Off duty, some people with mild to moderate red-green deficiency still try a lens for everyday tasks. One listing we checked:</p>
{{disclosure}}
{{product:pilestone-tp012}}
${DISCLAIM}`,
  faq: [['Which jobs require normal color vision?', 'Jobs with signal or display safety tasks usually test color vision: commercial pilots, railroad engineers and conductors, ship deck officers, and some police and military roles. Many test for "color safe" vision rather than perfectly normal vision.'], ['Can I be a pilot if I am color blind?', 'Possibly. In the US you must pass an FAA-approved test; failing all of them limits a third-class certificate to daytime VFR flying.'], ['Do color blind glasses help pass job tests?', 'No. Most standards, including the FAA, rail and mariner rules, ban color-correcting or tinted lenses during testing.']],
  sources: [SRC.faa52, SRC.cfr391, SRC.cfr240, SRC.cfr10305],
  related: ['/blog/color-blindness-and-jobs', '/blog/driving', '/color-tests/farnsworth-lantern-test'],
};
export const jobPages = [index, ...members];
