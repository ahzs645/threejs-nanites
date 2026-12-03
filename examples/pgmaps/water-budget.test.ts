// node --test examples/pgmaps/water-budget.test.ts
/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chooseMirrors, groundHides, levelPixels, pondExtent, pondPixels, type BudgetView } from './water-budget.ts';

const square = (x: number, y: number, side: number): Array<[number, number]> =>
  [[x, y], [x + side, y], [x + side, y + side], [x, y + side]];

const view = (over: Partial<BudgetView> = {}): BudgetView => ({
  eye: { x: 0, y: 110, z: 0 }, focalPx: 1000, pixels: 1600 * 900, inView: () => true, hidden: null, ...over,
});

test('a pond extent is in world metres: package y north is world -z, holes come off the area', () => {
  const p = pondExtent([square(100, 200, 50), square(110, 210, 10)]);
  assert.equal(p.area, 2500 - 100);
  assert.equal(p.x, 125);
  assert.equal(p.z, -225);
  assert.ok(Math.abs(p.radius - Math.hypot(50, 50) / 2) < 1e-9);
  assert.deepEqual(p.corners, [[100, -200], [150, -200], [150, -250], [100, -250]]);
});

test('a pond covers fewer pixels the farther and the more grazing it is, none at or above the eye', () => {
  const pond = pondExtent([square(-50, 950, 100)]); // (1 km off, 100 m across)
  const near = pondPixels(pond, 100, view());
  const far = pondPixels({ ...pond, z: pond.z * 4 }, 100, view());
  assert.ok(near > far * 30, `${near} vs ${far}`); // (4x the distance: 16x for the distance, about 4x again for the slant)
  // its area over d² by the slant: 10000 m² x (10 / 1000) x 1000² / 1000² = 100 px
  assert.ok(Math.abs(near - 100) < 1, `${near}`);
  assert.equal(pondPixels(pond, 110, view()), 0);
  assert.equal(pondPixels(pond, 120, view()), 0);
});

test('a pond under the eye covers at most the picture', () => {
  const lake = pondExtent([square(-500, -500, 1000)]);
  assert.equal(pondPixels(lake, 100, view()), 1600 * 900);
});

test('ponds out of view or behind the ground cover nothing', () => {
  const a = pondExtent([square(-50, 950, 100)]), b = pondExtent([square(-50, 1950, 100)]);
  const levels = [{ level: 100, ponds: [a] }, { level: 100.3, ponds: [b] }];
  assert.deepEqual(levelPixels(levels, view({ inView: (_x, _y, z) => z > -1500 })).map((p) => p > 0), [true, false]);
  // a ridge between the eye and the second pond's middle and corners
  const ridge = (_x: number, z: number) => (z < -1400 && z > -1500 ? 200 : 0);
  const hidden = (x: number, y: number, z: number) => groundHides(ridge, view().eye, x, y, z);
  assert.deepEqual(levelPixels(levels, view({ hidden })).map((p) => p > 0), [true, false]);
});

test('a pond whose middle is hidden but a corner is seen still counts', () => {
  const pond = pondExtent([square(-50, 950, 100)]);
  // ground hiding only the sight lines that end near x 0
  const hidden = (x: number) => Math.abs(x) < 10;
  assert.ok(levelPixels([{ level: 100, ponds: [pond] }], view({ hidden: (x) => hidden(x) }))[0] > 0);
});

test('the mirrors are the levels covering most pixels, none under the minimum, the order stable', () => {
  assert.deepEqual([...chooseMirrors([5, 900, 300, 900, 40], { count: 3, minPx: 50 })], [1, 3, 2]);
  assert.deepEqual([...chooseMirrors([5, 900, 300, 900, 40], { count: 10, minPx: 50 })], [1, 3, 2]);
  assert.deepEqual([...chooseMirrors([5, 900], { count: 0, minPx: 0 })], []);
});

test('a level reflecting now keeps its mirror against a slightly larger one (the live view), not in a capture', () => {
  const pixels = [100, 110];
  assert.deepEqual([...chooseMirrors(pixels, { count: 1, minPx: 0, held: new Set([0]), hold: 1.3 })], [0]);
  assert.deepEqual([...chooseMirrors(pixels, { count: 1, minPx: 0 })], [1]);
  // a level that has grown well past it takes over
  assert.deepEqual([...chooseMirrors([100, 140], { count: 1, minPx: 0, held: new Set([0]), hold: 1.3 })], [1]);
});

test('the ground hides a point only when it rises above the sight line by the clearance', () => {
  const flat = () => 0, hill = (_x: number, z: number) => (z < -40 && z > -60 ? 15 : 0);
  const eye = { x: 0, y: 10, z: 0 };
  assert.equal(groundHides(flat, eye, 0, 0.5, -100), false);
  assert.equal(groundHides(hill, eye, 0, 0.5, -100), true);
  assert.equal(groundHides(() => NaN, eye, 0, 0.5, -100), false);
});
