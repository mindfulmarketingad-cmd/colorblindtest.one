// Original line icons (24x24, stroke = currentColor). Drawn for this site.
const P = {
  ishihara: '<circle cx="12" cy="12" r="9.5"/><circle cx="8" cy="8" r="1.4"/><circle cx="12" cy="7" r="1.1"/><circle cx="16" cy="8.5" r="1.5"/><circle cx="7" cy="12.5" r="1.2"/><circle cx="17" cy="13" r="1.1"/><circle cx="9" cy="16.5" r="1.5"/><circle cx="14.5" cy="17" r="1.2"/><path d="M11 10.5h2.5l-2 5"/>',
  d100: '<rect x="2" y="8" width="4" height="8" rx="1"/><rect x="7" y="8" width="4" height="8" rx="1"/><rect x="13" y="6" width="4" height="8" rx="1" transform="rotate(12 15 10)"/><rect x="18" y="8" width="4" height="8" rx="1"/><path d="M4 19h16"/>',
  lantern: '<rect x="7" y="2.5" width="10" height="19" rx="3"/><circle cx="12" cy="8" r="2.6"/><circle cx="12" cy="16" r="2.6"/><path d="M4 8h1.5M18.5 8H20M4 16h1.5M18.5 16H20"/>',
  reaction: '<circle cx="12" cy="13.5" r="8"/><path d="M12 2.5v3M9.5 2.5h5M12 13.5l3.5-3.5M19 6l1.5-1.5"/>',
  cambridge: '<path d="M17.5 6.5A8 8 0 1 0 17.5 17.5"/><circle cx="5.5" cy="9" r=".9"/><circle cx="18.5" cy="10" r=".9"/><circle cx="18.5" cy="14" r=".9"/><circle cx="7" cy="18.5" r=".9"/>',
  anomaloscope: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M3.5 12h4.2M16.3 12H20.5"/>',
  personality: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.6-.9 1.6-1.7 0-1.4-1.1-1.6-1.1-2.8 0-1 .8-1.6 1.8-1.6H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.2" r="1.2"/>',
  redgreen: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/><path d="M12 7.2v9.6"/>',
  blueyellow: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none" opacity=".25"/>',
  kids: '<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z"/>',
  jobs: '<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M3 12.5h18"/>',
  hue15: '<path d="M4 16a8 8 0 0 1 16 0"/><circle cx="4" cy="16" r="1.6"/><circle cx="6.3" cy="10.3" r="1.6"/><circle cx="12" cy="8" r="1.6"/><circle cx="17.7" cy="10.3" r="1.6"/><circle cx="20" cy="16" r="1.6"/>',
  picker: '<path d="M14.5 4.5l5 5M17 2.5l4.5 4.5-3 3-4.5-4.5z"/><path d="M15 9l-9 9-3 1 1-3 9-9"/>',
  simulator: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3.2"/><path d="M12 8.8v6.4"/>',
  mixer: '<path d="M8.5 3.5s-4.5 5-4.5 8a4.5 4.5 0 0 0 9 0c0-3-4.5-8-4.5-8z"/><path d="M15.5 9.5s-4.5 5-4.5 8a4.5 4.5 0 0 0 9 0c0-3-4.5-8-4.5-8z"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l4.3 4.3M14.1 14.1l4.3 4.3M18.4 5.6l-4.3 4.3M9.9 14.1l-4.3 4.3"/>',
  screen: '<rect x="2.5" y="4" width="19" height="13" rx="1.5"/><path d="M8 21h8M12 17v4"/><path d="M5 7h14v7H5z" fill="currentColor" stroke="none" opacity=".2"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  palette: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="9.5" y="4" width="5" height="16" rx="1"/><rect x="16" y="4" width="5" height="16" rx="1"/><path d="M3 9h5M9.5 13h5M16 16h5"/>',
  hex: '<path d="M9.5 3L7.5 21M16.5 3l-2 18M4 8.5h17M3 15.5h17"/>',
  blog: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 11h7M9 14.5h7M9 18h4"/>',
  glasses: '<circle cx="6.5" cy="14" r="4"/><circle cx="17.5" cy="14" r="4"/><path d="M10.5 14c.8-1 2.2-1 3 0M2.5 13L4 7.5M21.5 13L20 7.5"/>',
  tests: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1.3"/><circle cx="14.5" cy="8.5" r="1"/><circle cx="16" cy="13" r="1.4"/><circle cx="8.5" cy="14.5" r="1"/><circle cx="12.5" cy="16.5" r="1.3"/>',
  tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.3-.6-.6-2.3z"/>',
  step1: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><path d="M14 17.5l2.5 2.5 4.5-5"/>',
  step2: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h2M12 8h2M16 8h0M8 12h2M12 12h2M8 16h2M12 16h2M16 12v4"/>',
  step3: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  step4: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5L16 16"/>',
  dna: '<path d="M7 3c0 6 10 6 10 12s-10 6-10 6"/><path d="M17 3c0 6-10 6-10 12s10 6 10 6"/><path d="M8.5 6h7M9.5 9.5h5M9.5 15h5M8.5 18.5h7"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
};
export const ICON_KEYS = Object.keys(P);
export function icon(name, size = 24, cls = 'icon') {
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name] || P.tests}</svg>`;
}
export const iconPaths = P;
