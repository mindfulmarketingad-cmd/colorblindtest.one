// Descriptive alt text for generated featured images (black-and-white artwork).
const PHOTO_ALT = {
  '/color-blind-glasses/best-color-blind-glasses': 'Color blind corrective glasses with tinted lenses on a desk overlooking vibrant autumn foliage',
};
const MOTIF = {
  ishihara: 'a dotted test plate with a hidden number', d100: 'rows of color chips being put in order', lantern: 'two signal lights in a lantern',
  reaction: 'a stopwatch', cambridge: 'a dotted ring with a gap like the letter C', personality: 'an artist\'s palette', redgreen: 'two overlapping circles',
  blueyellow: 'a half-filled circle', kids: 'a star shape', jobs: 'a briefcase', hue15: 'an arc of color chips', picker: 'an eyedropper',
  simulator: 'an eye', mixer: 'two overlapping paint drops', wheel: 'a color wheel', screen: 'a computer monitor', contrast: 'a half black, half white circle',
  palette: 'swatch strips', hex: 'a hash symbol', blog: 'a document', glasses: 'a pair of glasses', tests: 'a dotted circle', tools: 'a wrench', check: 'a check mark',
};
export function altFor(p) {
  if (PHOTO_ALT[p.url]) return PHOTO_ALT[p.url];
  const m = MOTIF[p.icon] || 'abstract dots';
  return `Black-and-white illustration for "${p.nav || p.h1}": ${m} beside a dotted circle pattern`;
}
