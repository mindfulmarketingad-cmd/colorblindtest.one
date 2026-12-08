// GAMES set: verified colorblind settings per game, with an illustrative palette preview.
import { GAMES } from './games-data.mjs';
import { pick, T, list, DISCLAIM } from './util.mjs';
const BASE = '/color-tools/games';
const PAL = {
  shooter: '#e53935:Enemy outline,#1e88e5:Ally,#43a047:Squad marker,#fdd835:Objective',
  moba: '#d32f2f:Enemy team,#1976d2:Your team,#43a047:Health bar,#fb8c00:Low health',
  mmo: '#9e9e9e:Common item,#2ecc40:Uncommon item,#1e6fd9:Rare item,#a335ee:Epic item,#ff8000:Legendary item',
  rpg: '#9e9e9e:Common loot,#2ecc40:Magic loot,#1e6fd9:Rare loot,#ff8000:Legendary loot,#e53935:Enemy',
  strategy: '#e53935:Player 1,#1e88e5:Player 2,#26a69a:Player 3,#8e24aa:Player 4,#43a047:Player 5',
  racing: '#43a047:Racing line (go),#fdd835:Brake soon,#e53935:Brake now,#1e88e5:Checkpoint',
  sports: '#ff7a00:Orange team,#0a6cff:Blue team,#43a047:Pitch,#ffffff:Ball',
  adventure: '#43a047:Health,#e53935:Danger,#fdd835:Treasure,#1e88e5:Water',
  action: '#e53935:Enemy,#fdd835:Interactable,#43a047:Health,#1e88e5:Ally',
};
const GTIP = {
  shooter: ['Pick an enemy color that stays distinct from both your crosshair and the map; test it in a practice range.', 'Change your crosshair to a color that is not on any confusion line with the enemy outline, for example white or cyan against yellow outlines.', 'Turn on audio cues such as footstep visualization if the game offers them.'],
  moba: ['Health bars carry the most important color information; check them first after enabling the mode.', 'Learn ability shapes and sounds, not just their colors.', 'Use ping wheels and text chat to confirm what teammates mean.'],
  mmo: ['Item rarity is color-coded; turn on any option that adds text labels to item quality.', 'Raid markers use shapes as well as colors – call them by shape.', 'Addons that add labels can help where the game allows them.'],
  rpg: ['Loot rarity uses color; compare item names and stats instead of relying on the glow.', 'Choose highlight colors that differ in lightness, not only hue.', 'Raise filter strength gradually; very strong filters can make other colors harder to read.'],
  strategy: ['Choose team colors that differ strongly in lightness, such as blue versus yellow.', 'Use minimap icons and unit portraits to confirm ownership.', 'Avoid red-green and blue-purple team pairings.'],
  racing: ['Racing lines often go green to red; rely on the shape and braking markers too.', 'Use the HUD map and audio cues for upcoming turns.', 'Check the separate UI and world settings if the game offers both.'],
  sports: ['Team colors matter most; a fixed orange-versus-blue pair works for most red-green types.', 'Watch player positions and indicators above players, not just kit colors.', 'Turn off custom car or kit colors that make teams look similar.'],
  adventure: ['Map markers and treasure clues may rely on color; use any high-contrast markers offered.', 'Use the game\'s test image, if there is one, to set filter strength.', 'Saturation sliders can help if colors feel washed out.'],
  action: ['High contrast modes that mute the background help most when the screen gets busy.', 'Assign interactable and hazard colors that differ in lightness.', 'Combine color modes with audio cues where available.'],
};
const KIND = {
  filter: 'A <strong>full-screen filter</strong> shifts colors across the whole image (a technique called daltonization). It can separate confused colors but also changes everything else, so use the strength slider to find a balance.',
  palette: 'A <strong>palette mode</strong> swaps specific game colors – enemy outlines, team colors or UI elements – for colors chosen to stay distinct. The rest of the scene keeps its normal look.',
  custom: '<strong>Custom colors</strong> let you pick exact colors for key elements, which is the most flexible option because you can choose what works for your own eyes.',
  contrast: 'A <strong>high contrast mode</strong> mutes or darkens the background and outlines important objects, which helps with color blindness and low vision.',
};
const recs = (g) => {
  const has = (t) => g.types.includes(t), custom = g.kind.includes('custom');
  const rg = (t) => has(t) ? `use the ${t === 'protan' ? 'Protanopia' : 'Deuteranopia'} option` : custom ? 'set enemies or key elements to blue or yellow and allies to the other, avoiding red–green pairs' : `turn on ${g.modes[0].split(/[:(,]/)[0].trim()} and compare it with the default`;
  const tri = has('tritan') ? 'use the Tritanopia option' : custom ? 'pick red or magenta against cyan or white, and avoid blue–green and yellow–pink pairs' : /Blue-Yellow/.test(g.modes.join(' ')) ? 'try the Blue-Yellow option' : 'check whether the default colors work, since many modes target red-green types';
  return `<ul><li><strong>Protanopia / protanomaly (red-weak):</strong> ${rg('protan')}.</li><li><strong>Deuteranopia / deuteranomaly (green-weak):</strong> ${rg('deutan')}.</li><li><strong>Tritanopia (blue-yellow):</strong> ${tri}.</li></ul>`;
};
// GTA 6: same layout and palette-preview tool as the other game pages, plus release, GTA V context and system-filter sections.
const gta6Page = (g, i) => {
  const url = `${BASE}/${g.slug}`;
  const other = GAMES.filter((x) => x !== g);
  const rel = [other[(i * 5) % other.length], other[(i * 5 + 3) % other.length], other[(i * 5 + 7) % other.length]].map((x) => `${BASE}/${x.slug}`);
  return {
    url, hub: 'tools', parent: BASE, set: 'games', kind: 'setpage', icon: 'screen', nav: g.name, scripts: ['/js/pset.mjs'],
    h1: 'GTA 6 Colorblind Mode: Settings, Accessibility & Tips',
    title: 'GTA 6 Colorblind Mode: Settings, Accessibility & Tips',
    description: 'GTA 6 has a colorblind mode: Color Adjustments (Off, Protan, Deutan, Tritan) on the UI tab. Where to find it, Focus Trail and high contrast shaders, minimap colors, GTA V and system color filters.',
    card: g.where,
    intro: 'Yes, Grand Theft Auto VI has a colorblind mode, and Rockstar lists it in its official accessibility article. Here is where to find the GTA 6 colorblind settings, what each option does, which pick suits protan, deutan and tritan players, how GTA 6 compares with GTA V, and what to do if the in-game options are not enough.',
    body: `<p class="verdict"><strong>Where to find it:</strong> ${g.where}. Choose <strong>Protan</strong>, <strong>Deutan</strong> or <strong>Tritan</strong>.</p>
<h2>Is there a colorblind mode in GTA 6?</h2>
<p>Yes. Rockstar Games Customer Support's official article <em>Grand Theft Auto VI Accessibility Features</em> (updated November 23, 2026) lists <strong>Colorblind mode toggles</strong> under UI-based features. Rockstar says they "adjust the UI colors to predefined alternatives to accommodate for color blindness" and include "the ability to adjust Focus Trails to a predefined alternative to assist tracking while hunting." Rockstar also says all of these options can be set during the first launch and changed at any time in Settings.</p>
<p>Rockstar's list does not name the individual presets or the menu rows. Guides that captured the settings menu at launch report that the row is called <strong>Color Adjustments</strong>, sits in the <strong>Scaling &amp; Readability</strong> section of the <strong>UI</strong> tab, and offers <strong>Off, Protan, Deutan and Tritan</strong>. A separate switch, <strong>Focus Trail Colorblind Mode</strong>, is on the Display tab.</p>
<p><strong>Release status:</strong> Grand Theft Auto VI came out on November 19, 2026 for PlayStation 5 and Xbox Series X|S. Rockstar has not announced a PC version.</p>
<h2>Color blind options in GTA 6</h2><ul>${g.modes.map((m) => `<li>${m}</li>`).join('')}</ul>
<h2>How to turn it on</h2><ol><li>Pause the game and choose <strong>Settings</strong>.</li><li>Move to the <strong>UI</strong> tab with LB/RB (Xbox) or L1/R1 (PS5).</li><li>Under <strong>Scaling &amp; Readability</strong>, select <strong>Color Adjustments</strong>.</li><li>Press left or right to choose <strong>Protan</strong>, <strong>Deutan</strong> or <strong>Tritan</strong>. Check the panel beside the row, which lists the colors used for the player, companions, objectives, enemies and mission types.</li><li>Optional: on the <strong>Display</strong> tab, turn on <strong>Focus Trail Colorblind Mode</strong> for hunting trails, or <strong>High Contrast Shaders</strong> to pick out characters and interactable objects.</li></ol>
<h2>Which option should you pick?</h2><ul><li><strong>Protanopia / protanomaly (red-weak):</strong> start with <strong>Protan</strong>.</li><li><strong>Deuteranopia / deuteranomaly (green-weak):</strong> start with <strong>Deutan</strong>.</li><li><strong>Tritanopia (blue-yellow):</strong> start with <strong>Tritan</strong>.</li></ul>
<p class="small">These are starting points based on what the options are designed for. Color vision varies, so compare the presets on your own screen using the color panel next to the setting.</p>
<h2>Preview: typical GTA-style map and HUD colors with color blindness</h2>
<div class="ps" data-ps="gamesim" data-cols="#ff4fa3:Story route &amp; targets,#00e5ff:Your waypoint,#e53935:Police search area,#43a047:Partner character,#fdd835:Low fuel" data-title="Typical GTA-style map and HUD colors" data-note="Illustrative colors based on colors reported by GTA 6 guides, not taken from the game files. Switch tabs to see how pink, red and green markers can get harder to tell apart."></div>
<h2>Colors that can cause trouble in GTA 6</h2>
<p>GTA 6 relies on colored markers to tell you where to go and who is after you. Guides that catalogue the on-screen icons report these colors:</p>
<ul><li><strong>Pink</strong> GPS line and dots for the route to your story target.</li><li><strong>Cyan</strong> for a waypoint you set yourself.</li><li><strong>Red</strong> for the police: the search area on the minimap and the small red icons under the wanted stars that show what the police know about you.</li><li><strong>Green</strong> dot for the other main character (Jason or Lucia) when the two are together.</li><li><strong>Yellow</strong> fuel gauge when fuel is low.</li></ul>
<p>For red-green color blindness (protan and deutan), pink, red and green markers can look closer to each other than they do to other players, especially small blips on a busy minimap. Two in-game options help beyond Color Adjustments: <strong>HUD size</strong> settings make map, minimap and in-world blips larger, and <strong>High Contrast Shaders</strong> highlight the player, allies, threats and interactions while darkening the world. Rockstar also lists a visual GPS turn indicator with optional voice or tones, and a reticle whose shape and size you can change.</p>
<h2>What these modes do</h2><p>${g.kind.map((k) => KIND[k]).join(' ')}</p>
<h2>GTA V and GTA Online: is there a colorblind mode?</h2>
<p>GTA V and GTA Online do not have a built-in colorblind mode. PCGamingWiki lists GTA V's color blind mode as <strong>no native support</strong>, and accessibility menu reviews of the PS5 edition do not list one either. If you still play GTA V, the system-wide color filters below are the practical workaround.</p>
<h2>Game settings vs system filters</h2>
<p>Each console and PC also has system-wide color filters in its accessibility settings. They apply to everything on screen, so they help in games without a mode of their own, but an in-game option is usually better because it targets the UI colors that matter in play. Avoid stacking a system filter on top of Color Adjustments, because the two corrections can cancel out or exaggerate each other.</p>
<table class="facts"><thead><tr><th>Platform</th><td><strong>System color filter</strong></td></tr></thead><tbody>
<tr><th>PlayStation 5</th><td>Settings &gt; Accessibility &gt; Display and Sound &gt; Color Correction: turn on Enable Color Filter, choose a filter and adjust the Intensity slider.</td></tr>
<tr><th>Xbox Series X|S</th><td>Settings &gt; Accessibility &gt; Color filters. You can also toggle filters from the guide under Profile &amp; system &gt; Quick settings.</td></tr>
<tr><th>Windows PC</th><td>Settings &gt; Accessibility &gt; Color filters (relevant if a GTA 6 PC version is released).</td></tr>
</tbody></table>
<h2>Tips for GTA 6</h2><ul><li>Use the color panel next to Color Adjustments to compare how objectives, enemies and companions look in each preset before you drive off.</li><li>Make minimap blips and in-world markers larger with the HUD size settings if small colored dots are hard to read.</li><li>Turn on the GPS turn indicator, or its voice or tone alerts, so you do not have to rely on the pink route line alone.</li><li>Try High Contrast Shaders in crowded or dark areas, and adjust the fill opacity until characters stand out without hiding the scene.</li></ul>
<p>Not sure which type you have? Take our free ${T} first – it estimates protan, deutan or tritan – then come back and pick the matching setting. See all games in our <a href="${BASE}">color blind game settings guide</a>.</p>
${DISCLAIM}`,
    faq: [
      ['Does GTA 6 have a color blind mode?', 'Yes. Rockstar\'s official GTA VI accessibility article lists colorblind mode toggles that adjust the UI colors to predefined alternatives. In the game, the setting is called Color Adjustments and is under Settings > UI tab > Scaling & Readability, with Off, Protan, Deutan and Tritan options.'],
      ['Where is the colorblind setting in GTA 6?', 'Pause the game, open Settings, go to the UI tab and look under Scaling & Readability for Color Adjustments. Focus Trail Colorblind Mode and High Contrast Shaders are on the Display tab.'],
      ['Does GTA V or GTA Online have a colorblind mode?', 'No built-in colorblind mode is listed for GTA V or GTA Online; PCGamingWiki lists GTA V as having no native color blind support. Use your console\'s or PC\'s system color filters instead.'],
      ['Is GTA 6 on PC?', 'Not yet. GTA 6 launched on November 19, 2026 for PlayStation 5 and Xbox Series X|S, and Rockstar has not announced a PC version.'],
      ['Where does this information come from?', 'From Rockstar Games Customer Support\'s GTA VI accessibility article and Rockstar\'s launch announcement, checked against launch-week settings guides that captured the menus, listed below (last reviewed December 7, 2026). Menus can move after updates.'],
    ],
    sources: g.src, related: rel, relatedTitle: 'Color blind settings in other games',
  };
};
const members = GAMES.map((g, i) => {
  const url = `${BASE}/${g.slug}`;
  const steps = g.where.split('>').map((x) => x.trim());
  const sameGenre = GAMES.filter((x) => x !== g && x.genre === g.genre).slice(0, 2), other = GAMES.filter((x) => x !== g && x.genre !== g.genre);
  const rel = [...sameGenre, other[(i * 5) % other.length], other[(i * 5 + 3) % other.length]].map((x) => `${BASE}/${x.slug}`).slice(0, 4);
  if (g.slug === 'gta-6') return gta6Page(g, i);
  const intro = pick(g.slug, [
    `${g.name} has color blind settings. Here is exactly what they do, where to find them, which option to pick for your type of color blindness, and a preview of how typical game colors look without them.`,
    `How to turn on color blind mode in ${g.name}, what each option changes, and our recommended picks for protanopia, deuteranopia and tritanopia – based on the official documentation.`,
    `A guide to the ${g.name} color blind options: the menu path, the modes available, the best choice for each type of color vision deficiency, and tips for ${g.genre === 'mmo' ? 'MMO' : g.genre} games.`,
  ]);
  return {
    url, hub: 'tools', parent: BASE, set: 'games', kind: 'setpage', icon: 'screen', nav: g.name, scripts: ['/js/pset.mjs'],
    h1: `${g.name} Color Blind Settings`,
    title: `${g.name} Colorblind Mode – Settings, Location & Best Picks`,
    description: `How to turn on colorblind mode in ${g.name}: ${g.where}. What the ${g.modes.length > 1 ? 'options do' : 'option does'}, best picks for protan, deutan and tritan players, and a color preview.`.slice(0, 260),
    card: g.where,
    intro,
    body: `<p class="verdict"><strong>Where to find it:</strong> ${g.where}.</p>
<h2>Color blind options in ${g.name}</h2><ul>${g.modes.map((m) => `<li>${m}</li>`).join('')}</ul>
<h2>How to turn it on</h2><ol>${steps.map((s) => `<li>Open <strong>${s}</strong>.</li>`).join('')}<li>Choose an option, then check it in a practice mode or a quiet area before playing seriously.</li></ol>
<h2>Which option should you pick?</h2><ul><li><strong>Protanopia / protanomaly (red-weak):</strong> start with <strong>Protan</strong>.</li><li><strong>Deuteranopia / deuteranomaly (green-weak):</strong> start with <strong>Deutan</strong>.</li><li><strong>Tritanopia (blue-yellow):</strong> start with <strong>Tritan</strong>.</li></ul>
<p class="small">These are starting points based on what the options are designed for. Color vision varies, so compare options on your own screen.</p>
<h2>Preview: typical ${g.genre === 'mmo' ? 'MMO' : g.genre} colors with color blindness</h2>
<div class="ps" data-ps="gamesim" data-cols="${PAL[g.genre]}" data-title="Typical ${g.genre === 'mmo' ? 'MMO' : g.genre} colors" data-note="Illustrative colors typical of the genre, not taken from ${g.name}. Switch tabs to see why default palettes can be hard to read."></div>
<h2>What these modes do</h2><p>${g.kind.map((k) => KIND[k]).join(' ')}</p>
<h2>Tips for ${g.name}</h2><ul>${GTIP[g.genre].map((t) => `<li>${t}</li>`).join('')}</ul>
<h2>Game settings vs system filters</h2><p>Windows 11 and Xbox consoles also include system-wide color filters in their accessibility settings. These apply to everything on screen, so they are useful for games without a mode of their own, but an in-game option is usually better because it only changes the colors that matter in play. Avoid stacking a system filter on top of an in-game filter – the two corrections can cancel out or exaggerate each other.</p>
<p>Not sure which type you have? Take our free ${T} first – it estimates protan, deutan or tritan – then come back and pick the matching setting. See all games in our <a href="${BASE}">color blind game settings guide</a>.</p>
${DISCLAIM}`,
    faq: [
      [`Does ${g.name} have a color blind mode?`, `Yes. ${g.modes[0]}. You can find it under ${g.where}.`],
      [`What is the best color blind setting in ${g.name}?`, g.types.length ? `Start with the preset that matches your type (${list(g.types.map((t) => ({ protan: 'Protanopia', deutan: 'Deuteranopia', tritan: 'Tritanopia' })[t]))}), then adjust strength or colors if available.` : g.kind.includes('custom') ? 'Choose colors that differ in lightness as well as hue, such as blue against yellow for red-green color blindness.' : 'Turn the mode on and compare it with the default in a practice area; keep whichever makes key elements easiest to see.'],
      ['Where does this information come from?', `From the official support or accessibility documentation listed below (last reviewed December 7, 2026). Menus can move after updates.`],
    ],
    sources: g.src, related: rel, relatedTitle: 'Color blind settings in other games',
  };
});
const index = {
  url: BASE, hub: 'tools', set: 'games', setIndex: true, extra: true, kind: 'setpage', icon: 'screen', nav: 'Color Blind Game Settings', scripts: ['/js/pset.mjs'],
  h1: 'Color Blind Settings in Popular Games',
  title: `Colorblind Modes in Games – Settings for ${GAMES.length} Popular Titles`,
  description: `Where to find colorblind mode in ${GAMES.length} popular games, what each option does and the best pick for protanopia, deuteranopia and tritanopia – all from official sources.`,
  card: `Verified colorblind settings for ${GAMES.length} popular games.`,
  intro: 'Every game below has a color blind option confirmed by its official support pages or accessibility documentation. Pick a game to see the menu path, the options and our recommended settings.',
  body: `<div class="ps" data-ps="gamesim" data-cols="${PAL.shooter}" data-title="Why games need color blind modes" data-note="Illustrative shooter colors. Switch tabs to see how red enemies and green squad markers can merge."></div>
<h2>All games</h2><table class="facts"><thead><tr><th>Game</th><td><strong>Where to find it</strong></td></tr></thead><tbody>${members.map((m) => `<tr><th><a href="${m.url}">${m.nav}</a></th><td>${m.card}</td></tr>`).join('')}</tbody></table>
<h2>How we chose these games</h2><p>We include a game only when its color blind setting is described in official documentation (publisher support, platform accessibility pages) or a named accessibility review. Games we checked but could not confirm – including Marvel Rivals, Dota 2, PUBG: Battlegrounds on PC, Street Fighter 6, Among Us and Minecraft (whose accessibility settings list no color blind mode) – are left out until we can verify them.</p>
<p>Read more in our article on <a href="/blog/color-blindness-and-gaming">color blindness and gaming</a>, or take the ${T} to find your type.</p>${DISCLAIM}`,
  faq: [['Which games have the best color blind modes?', 'Games that combine presets with custom colors, such as Battlefield 6, God of War Ragnarök and Diablo IV, let you tune colors to your own vision.'], ['Is a color blind filter an unfair advantage?', 'The modes are designed to give color blind players the same information as everyone else.'], ['What if my game has no color blind mode?', 'Some operating systems and graphics drivers offer color filters, but they change the whole screen and are not tuned to the game.']],
  related: ['/blog/color-blindness-and-gaming', '/color-tools/color-blindness-simulator', '/'],
};
export const gamePages = [index, ...members];
