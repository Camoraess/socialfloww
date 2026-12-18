import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  calculateGrowthPercentage,
  clampValue,
  computeBackgroundBlend,
  computeHorizontalScrollProgress,
  computeMagneticOffset,
  computeScrollTimelineProgress,
  computeTilt,
  formatFollowerCountPtBr,
  interpolateColor,
  nextCatalogPage,
  prevCatalogPage,
} from './portfolioMath';

test('calculateGrowthPercentage matches Sua Festa na Caixa case (1760 -> 5424 = +208%)', () => {
  assert.equal(calculateGrowthPercentage(1760, 5424), 208);
  assert.equal(calculateGrowthPercentage(0, 100), 0);
  assert.equal(calculateGrowthPercentage(100, 150), 50);
});

test('formatFollowerCountPtBr formats thousands with dots', () => {
  assert.equal(formatFollowerCountPtBr(1760), '1.760');
  assert.equal(formatFollowerCountPtBr(5424), '5.424');
  assert.equal(formatFollowerCountPtBr(208), '208');
});

test('clampValue bounds numbers safely', () => {
  assert.equal(clampValue(1.5, 0, 1), 1);
  assert.equal(clampValue(-2, 0, 1), 0);
  assert.equal(clampValue(0.4, 0, 1), 0.4);
});

test('computeTilt calculates inverted X and direct Y rotation within limits', () => {
  assert.deepEqual(computeTilt(0, 0, 14), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeTilt(1, -1, 12), { rotateX: 12, rotateY: 12 });
  assert.deepEqual(computeTilt(-2, 2, 10), { rotateX: -10, rotateY: -10 });
});

test('computeHorizontalScrollProgress maps scroll offset to 0..1', () => {
  assert.equal(computeHorizontalScrollProgress(100, 1000), 0);
  assert.equal(computeHorizontalScrollProgress(-500, 1000), 0.5);
  assert.equal(computeHorizontalScrollProgress(-1400, 1000), 1);
  assert.equal(computeHorizontalScrollProgress(-100, 0), 0);
});

test('computeScrollTimelineProgress tracks vertical timeline draw', () => {
  assert.equal(computeScrollTimelineProgress(900, 600, 1000), 0);
  const mid = computeScrollTimelineProgress(300, 600, 1000);
  assert.ok(mid > 0.5 && mid < 0.7);
  assert.equal(computeScrollTimelineProgress(-400, 600, 1000), 1);
});

test('interpolateColor blends cream #F7F1ED to terracotta #C4604F', () => {
  assert.equal(interpolateColor('#F7F1ED', '#C4604F', 0), 'rgb(247, 241, 237)');
  assert.equal(interpolateColor('#F7F1ED', '#C4604F', 1), 'rgb(196, 96, 79)');
  assert.equal(interpolateColor('#F7F1ED', '#C4604F', 0.5), 'rgb(222, 169, 158)');
});

test('computeBackgroundBlend eases transition when section nears viewport', () => {
  assert.equal(computeBackgroundBlend(1000, 1000), 0);
  assert.equal(computeBackgroundBlend(200, 1000), 1);
  const mid = computeBackgroundBlend(600, 1000);
  assert.ok(mid > 0.45 && mid < 0.55);
});

test('catalog page navigation respects bounds', () => {
  assert.equal(nextCatalogPage(0, 4), 1);
  assert.equal(nextCatalogPage(3, 4), 3);
  assert.equal(prevCatalogPage(2, 4), 1);
  assert.equal(prevCatalogPage(0, 4), 0);
});

test('computeMagneticOffset clamps button pull distance', () => {
  assert.deepEqual(computeMagneticOffset(10, -10, 0.3, 10), { x: 3, y: -3 });
  assert.deepEqual(computeMagneticOffset(100, -100, 0.3, 8), { x: 8, y: -8 });
});

test('buildWhatsAppUrl creates clean wa.me link', () => {
  assert.equal(buildWhatsAppUrl('(11) 94538-8077'), 'https://wa.me/11945388077');
  assert.equal(buildWhatsAppUrl('5511945388077'), 'https://wa.me/5511945388077');
  assert.equal(
    buildWhatsAppUrl('5511945388077', 'Oi Camila!'),
    'https://wa.me/5511945388077?text=Oi%20Camila!'
  );
});
