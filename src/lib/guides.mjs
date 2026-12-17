// Topic pools for the "Related tests and guides" block on blog posts.
// Each list is tests and guides, not sibling pages inside a set.

const POOLS = {
  driving: [
    '/color-tests/farnsworth-lantern-test',
    '/color-tests/color-vision-test-for-jobs',
    '/blog/color-blindness-and-driving',
    '/color-tests/ishihara-test',
    '/blog/ishihara-test-explained',
  ],
  jobs: [
    '/color-tests/color-vision-test-for-jobs',
    '/color-tests/farnsworth-lantern-test',
    '/color-tests/ishihara-test',
    '/blog/color-blindness-and-jobs',
    '/blog/ishihara-test-explained',
    '/color-tests/anomaloscope-test',
  ],
  kids: [
    '/color-tests/color-blind-test-for-kids',
    '/color-tests/kids',
    '/blog/color-blindness-in-children',
    '/blog/color-blind-test-for-kids',
    '/blog/color-blindness-at-school',
    '/color-tests/ishihara-test',
  ],
  genetics: [
    '/color-tools/color-blindness-inheritance-calculator',
    '/blog/is-color-blindness-genetic',
    '/blog/can-women-be-color-blind',
    '/blog/what-causes-color-blindness',
    '/blog/tetrachromacy',
    '/color-tests/ishihara-test',
  ],
  glasses: [
    '/blog/do-color-blind-glasses-work',
    '/color-blind-glasses/best-color-blind-glasses',
    '/color-tests/ishihara-test',
    '/blog/is-color-blindness-curable',
    '/color-tools/color-blindness-simulator',
  ],
  design: [
    '/color-tools/color-blind-palette-checker',
    '/color-tools/color-blind-safe-palettes',
    '/color-tools/contrast-checker',
    '/blog/designing-for-color-blindness',
    '/color-tools/color-blindness-simulator',
    '/blog/color-blindness-and-gaming',
  ],
  tests: [
    '/color-tests/ishihara-test',
    '/blog/ishihara-test-explained',
    '/color-tests/anomaloscope-test',
    '/color-tests/cambridge-color-test',
    '/blog/color-vision-tests-at-the-eye-doctor',
    '/blog/how-does-an-online-color-blind-test-work',
    '/color-tests/lto-color-blind-test',
  ],
  types: [
    '/blog/types-of-color-blindness',
    '/blog/red-green-color-blindness',
    '/blog/deuteranomaly',
    '/color-tests/red-green-test',
    '/color-tools/color-blindness-simulator',
    '/color-tests/ishihara-test',
  ],
};

export function topicFor(url) {
  if (url.includes('/blog/driving') || url.includes('color-blindness-and-driving')) return 'driving';
  if (url.includes('/blog/jobs') || url.includes('color-blindness-and-jobs')) return 'jobs';
  if (url.includes('kid') || url.includes('children') || url.includes('school')) return 'kids';
  if (url.includes('genetic') || url.includes('women') || url.includes('tetrachromacy') || url.includes('what-causes')) return 'genetics';
  if (url.includes('glass') || url.includes('curable')) return 'glasses';
  if (url.includes('design') || url.includes('gaming')) return 'design';
  if (url.includes('ishihara') || url.includes('color-vision-tests') || url.includes('how-does-an-online') || url.includes('lto-color')) return 'tests';
  if (/deuter|protan|tritan|achromat|types-of|red-green|how-common|living-with/.test(url)) return 'types';
  return 'tests';
}

/** 3–5 test and guide URLs for a blog post, using its own related links first when those are the page's main links. */
export function guideUrlsFor(page) {
  const topic = topicFor(page.url);
  let pool = [...(POOLS[topic] || POOLS.tests)];
  if (page.url === '/blog/driving' || page.url.includes('/blog/driving/philippines')) {
    pool = ['/color-tests/lto-color-blind-test', ...pool];
  }
  const out = [];
  const push = (u) => {
    if (!u || u === page.url || out.includes(u)) return;
    out.push(u);
  };
  // Hand-picked related links, unless this page already uses them for a different block (sibling states, careers).
  if (!page.relatedTitle) for (const u of page.related || []) push(u);
  for (const u of pool) push(u);
  return out.slice(0, 5);
}
