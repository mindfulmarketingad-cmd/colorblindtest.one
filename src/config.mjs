export const SITE = {
  name: 'ColorBlindTest.one',
  shortName: 'Color Blind Test',
  url: 'https://colorblindtest.one',
  email: 'contact@colorblindtest.one',
  publisher: 'David F.',
  location: 'Alpharetta, Georgia, USA',
  adsenseClient: 'ca-pub-9332749804326149',
  // Google Analytics 4 measurement ID for this site. Leave empty until a GA4 property is created.
  gaId: '',
  amazonTag: 'mindfulmar026-20',
  locale: 'en_US',
  updated: '2026-12-07',
};
export const HUBS = [
  { key: 'blog', name: 'Blog', url: '/blog', icon: 'blog' },
  { key: 'glasses', name: 'Color Blind Glasses', url: '/color-blind-glasses', icon: 'glasses' },
  { key: 'tests', name: 'Color Tests', url: '/color-tests', icon: 'tests' },
  { key: 'tools', name: 'Color Tools', url: '/color-tools', icon: 'tools' },
];
export const amazonUrl = (asin) => `https://www.amazon.com/dp/${asin}?tag=${SITE.amazonTag}`;
