// Color personality quiz (for fun). Each answer adds points to one of six original color "types".
const TYPES = {
  red: { name: 'The Spark', color: '#d7263d', text: 'You are drawn to bold, warm colors. People who pick these often describe themselves as energetic, direct and quick to act.' },
  orange: { name: 'The Connector', color: '#f4842b', text: 'You like friendly, sociable colors. Your picks suggest warmth, humor and a love of bringing people together.' },
  yellow: { name: 'The Optimist', color: '#f2c94c', text: 'Bright, sunny choices. You may enjoy new ideas, conversation and looking on the bright side.' },
  green: { name: 'The Steady One', color: '#3a9d5d', text: 'Balanced, natural colors. Your picks lean toward calm, patience and a practical streak.' },
  blue: { name: 'The Thinker', color: '#2d6cdf', text: 'Cool, deep colors. You may value trust, focus and thinking things through before you act.' },
  purple: { name: 'The Dreamer', color: '#7d4cdb', text: 'Rich, imaginative colors. Your picks suggest creativity, curiosity and an eye for the unusual.' },
};
const QS = [
  ['Pick the color you would paint a room you relax in', ['blue', 'green', 'purple', 'yellow']],
  ['Pick the color of your ideal car', ['red', 'blue', 'orange', 'green']],
  ['Pick a color for a party invitation', ['orange', 'yellow', 'red', 'purple']],
  ['Pick the color that feels most like "you" today', ['purple', 'red', 'green', 'blue']],
  ['Pick a color for a new notebook', ['yellow', 'blue', 'orange', 'purple']],
  ['Pick the sunset color you like best', ['orange', 'red', 'purple', 'yellow']],
  ['Pick a color for your favorite mug', ['green', 'yellow', 'blue', 'red']],
];
function mount(root) {
  let i = 0, score = {};
  function q() {
    const [text, opts] = QS[i];
    root.innerHTML = `<div class="t-card t-run"><div class="t-top"><span>Question ${i + 1} of ${QS.length}</span></div><div class="t-bar"><span style="width:${(i / QS.length) * 100}%"></span></div>
      <p class="t-q">${text}</p><div class="pers-grid">${opts.map((k) => `<button class="pers-sw" type="button" data-k="${k}" style="background:${TYPES[k].color}" aria-label="${k}"></button>`).join('')}</div></div>`;
    root.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => { score[b.dataset.k] = (score[b.dataset.k] || 0) + 1; i++; i < QS.length ? q() : done(); }));
  }
  function done() {
    const [top, second] = Object.entries(score).sort((a, b) => b[1] - a[1]);
    const t = TYPES[top[0]];
    root.innerHTML = `<div class="t-card t-result" tabindex="-1"><p class="eyebrow">Your color personality</p>
      <div class="n-main"><span class="n-sw" style="background:${t.color}"></span><div><h2 class="t-h">${t.name}</h2><p>${t.text}</p>${second ? `<p class="small muted">Runner-up: ${TYPES[second[0]].name}</p>` : ''}</div></div>
      <p class="small muted">Just for fun: this quiz is entertainment, not a psychological assessment, and it says nothing about your color vision.</p>
      <ul class="t-links"><li><a href="/">Check your color vision with the color blind test</a></li><li><a href="/color-tools/color-wheel">Explore palettes on the color wheel</a></li></ul>
      <button class="btn btn-primary" type="button">Take it again</button></div>`;
    root.querySelector('button').onclick = () => { i = 0; score = {}; q(); }; root.querySelector('.t-result').focus();
  }
  root.innerHTML = `<div class="t-card"><p>Seven quick questions. Tap the color you like best each time; there are no wrong answers.</p><button class="btn btn-primary" type="button">Start the quiz</button></div>`;
  root.querySelector('button').onclick = q;
}
document.querySelectorAll('[data-personality]').forEach(mount);
