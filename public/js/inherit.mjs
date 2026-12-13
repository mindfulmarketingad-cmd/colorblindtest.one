// Red-green color blindness inheritance calculator (X-linked pattern).
// Shared by the build (reference table) and the browser (interactive widget).
// X = typical allele, x = altered red-green allele. Each parent passes one allele at random.
export const MOTHERS = [
  ['none', 'Not a carrier, normal color vision', ['X', 'X']],
  ['carrier', 'Carrier, normal color vision', ['X', 'x']],
  ['affected', 'Red-green color blind', ['x', 'x']],
];
export const FATHERS = [
  ['none', 'Normal color vision', 'X'],
  ['affected', 'Red-green color blind', 'x'],
];

export function inherit(mother, father) {
  const m = MOTHERS.find((r) => r[0] === mother)?.[2];
  const f = FATHERS.find((r) => r[0] === father)?.[2];
  if (!m || !f) return null;
  const sons = { blind: 0, normal: 0 };
  const daughters = { blind: 0, carrier: 0, normal: 0 };
  const grid = m.map((a) => [`${a}Y`, `${a}${f}`]);
  for (const a of m) {
    sons[a === 'x' ? 'blind' : 'normal'] += 50;
    const n = (a === 'x') + (f === 'x');
    daughters[n === 2 ? 'blind' : n === 1 ? 'carrier' : 'normal'] += 50;
  }
  return { sons, daughters, grid, m, f };
}

const label = (g) => (g.endsWith('Y') ? (g[0] === 'x' ? 'Son, color blind' : 'Son, not color blind') : g === 'xx' ? 'Daughter, color blind' : g.includes('x') ? 'Daughter, carrier' : 'Daughter, not a carrier');

export function resultHtml(r) {
  const pct = (n) => `<strong>${n}%</strong>`;
  return `<div class="inh-out">
<p><span class="inh-k">Each son:</span> ${pct(r.sons.blind)} chance of red-green color blindness, ${pct(r.sons.normal)} chance of typical color vision.</p>
<p><span class="inh-k">Each daughter:</span> ${pct(r.daughters.blind)} color blind, ${pct(r.daughters.carrier)} carrier with typical color vision, ${pct(r.daughters.normal)} not a carrier.</p>
<table class="tbl inh-grid"><caption>Punnett square (rows: mother's X chromosomes; columns: father's Y and X)</caption><thead><tr><th scope="col"></th><th scope="col">Father's Y</th><th scope="col">Father's X (${r.f === 'x' ? 'altered' : 'typical'})</th></tr></thead><tbody>
${r.grid.map((row, i) => `<tr><th scope="row">Mother's X (${r.m[i] === 'x' ? 'altered' : 'typical'})</th>${row.map((g) => `<td>${label(g)}</td>`).join('')}</tr>`).join('')}
</tbody></table></div>`;
}

function widget(root) {
  const q = new URLSearchParams(location.search);
  const pick = (name, rows, fallback) => { const v = q.get(name); return rows.some((r) => r[0] === v) ? v : fallback; };
  let mother = pick('mother', MOTHERS, 'carrier'), father = pick('father', FATHERS, 'none'), touched = false;
  const group = (name, legend, rows, cur) => `<fieldset class="inh-f"><legend>${legend}</legend>${rows.map(([k, l]) => `<label><input type="radio" name="${name}" value="${k}"${k === cur ? ' checked' : ''}> ${l}</label>`).join('')}</fieldset>`;
  root.innerHTML = `<div class="t-card"><form class="inh-form">${group('mother', 'Biological mother', MOTHERS, mother)}${group('father', 'Biological father', FATHERS, father)}</form>
<div class="inh-res" aria-live="polite"></div>
<p class="tool-row"><button type="button" class="btn btn-outline inh-share">Copy link to this result</button> <span class="small muted inh-msg" aria-live="polite"></span></p>
<p class="small muted">For red-green color blindness (X-linked). Chances apply to each child separately. Not for blue-yellow color blindness or achromatopsia, which are inherited differently.</p></div>`;
  const res = root.querySelector('.inh-res'), msg = root.querySelector('.inh-msg');
  const draw = () => {
    res.innerHTML = resultHtml(inherit(mother, father));
    if (touched) { const u = new URL(location.href); u.searchParams.set('mother', mother); u.searchParams.set('father', father); history.replaceState(null, '', u); }
  };
  root.querySelector('form').addEventListener('change', (e) => { if (e.target.name === 'mother') mother = e.target.value; if (e.target.name === 'father') father = e.target.value; touched = true; draw(); });
  root.querySelector('.inh-share').addEventListener('click', async () => {
    const u = new URL(location.href); u.searchParams.set('mother', mother); u.searchParams.set('father', father);
    try { await navigator.clipboard.writeText(u.href); msg.textContent = 'Link copied.'; } catch { window.prompt('Copy this link:', u.href); }
  });
  draw();
}

if (typeof document !== 'undefined') document.querySelectorAll('[data-inherit]').forEach(widget);
