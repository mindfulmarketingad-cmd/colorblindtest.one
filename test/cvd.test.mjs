import test from 'node:test';
import assert from 'node:assert/strict';
import * as m from '../public/js/cvd.mjs';

test('hex/rgb round trip', () => { assert.deepEqual(m.hexToRgb('#1f77b4'), [31, 119, 180]); assert.equal(m.rgbToHex([31, 119, 180]), '#1f77b4'); assert.deepEqual(m.hexToRgb('0af'), [0, 170, 255]); });
test('WCAG contrast black/white is 21', () => assert.equal(m.contrastRatio([0, 0, 0], [255, 255, 255]).toFixed(0), '21'));
test('confusion pairs are invisible to the matching dichromat but visible otherwise', () => {
  for (const [axis, type, other] of [['L', 'protan', 'deutan'], ['M', 'deutan', 'protan']]) {
    const [f, g] = m.confusionPair([176, 160, 112], axis, 0.14);
    assert.ok(m.deltaE(f, g) > 15, `${axis} pair visible to normal`);
    assert.ok(m.deltaE(m.simulateRgb(f, type), m.simulateRgb(g, type)) < 4, `${axis} pair hidden for ${type}`);
    assert.ok(m.deltaE(m.simulateRgb(f, other), m.simulateRgb(g, other)) > 8, `${axis} pair visible for ${other}`);
  }
});
test('scoring', () => {
  const plates = (miss) => [{ axis: 'C', level: 1, correct: true }, ...[1, 2, 3, 4].flatMap((l) => [{ axis: 'L', level: l, correct: !miss.L?.includes(l) }, { axis: 'M', level: l, correct: !miss.M?.includes(l) }]), ...[1, 2, 3].map((l) => ({ axis: 'S', level: l, correct: !miss.S?.includes(l) }))];
  assert.equal(m.scoreTest(plates({})).type, 'normal');
  assert.equal(m.scoreTest(plates({ L: [4] })).type, 'normal');
  const d = m.scoreTest(plates({ M: [1, 2, 3, 4], L: [4] })); assert.equal(d.type, 'deutan'); assert.equal(d.severity, 'strong');
  assert.equal(m.scoreTest(plates({ L: [2, 3, 4] })).type, 'protan');
  assert.equal(m.scoreTest(plates({ S: [1, 2, 3] })).type, 'tritan');
});
test('hue arrangement classifier recognises simulated dichromat orders', () => {
  const caps = m.hueCaps();
  for (const t of ['protan', 'deutan', 'tritan']) assert.equal(m.classifyArrangement(caps, m.chainOrder(caps, t)).type, t);
  assert.equal(m.classifyArrangement(caps, caps.map((_, i) => i).slice(1)).type, 'normal');
});
