import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ACCEPTS, readNarrow, unpackArrays } from './packed-arrays.ts';

/** What PGMaps' packScene does to a long array: the same doubles, NaN for null. */
const packed = (values: Array<number | null>): Float64Array => Float64Array.from(values, (v) => (v === null ? Number.NaN : v));

test('packed arrays come back as the plain arrays they were, nulls and all, wherever they sit', () => {
  const heights = Array.from({ length: 2000 }, (_, i) => (i % 97 === 0 ? null : 700 + Math.sin(i) * 80.123456789));
  const cover = Array.from({ length: 2000 }, (_, i) => i % 8);
  const data = Array.from({ length: 2100 }, (_, i) => -0.5 + i * 0.731);
  const plain = {
    format: 'pgmaps-forest-scene',
    terrain: { columns: 40, heights, cover, burntYear: heights.map(() => null) },
    trees: { fields: ['x', 'y'], count: 300, data },
    models: { fir: { positions: data.slice(0, 1500) } },
    water: [{ rings: [[[0, 1], [2, 3]]], elevationMeters: null }],
    notes: ['a note'],
  };
  const sent = structuredClone(plain) as Record<string, any>;
  sent.terrain.heights = packed(heights);
  sent.terrain.cover = packed(cover);
  sent.terrain.burntYear = packed(plain.terrain.burntYear);
  sent.trees.data = packed(data);
  sent.models.fir.positions = packed(plain.models.fir.positions);
  assert.equal(unpackArrays(sent), 5);
  assert.deepEqual(sent, plain);
  assert.ok(Array.isArray(sent.terrain.heights) && sent.terrain.heights[0] === null);
});

test('a plain package is left exactly as it is', () => {
  const plain = { terrain: { heights: [1, null, 3] }, openings: [{ rings: [[[0, 0]]] }], notes: [] };
  const copy = structuredClone(plain);
  assert.equal(unpackArrays(copy), 0);
  assert.deepEqual(copy, plain);
  assert.equal(unpackArrays(null), 0);
});

test('the hello advertises additive stand and render option contracts', () => {
  assert.deepEqual([...ACCEPTS], ['packed-arrays', 'packed-arrays-v2', 'capture-bearings-v1', 'scene-keys', 'stand-components-v1', 'stand-fields-v1', 'render-options-v1']);
});

test('narrowed arrays (packed-arrays-v2) read back the doubles they stand for, nulls by their null value or NaN', () => {
  assert.deepEqual(readNarrow({ $packed: 'uint8', data: Uint8Array.from([0, 7, 255]), nullValue: 255 }), [0, 7, null]);
  assert.deepEqual(readNarrow({ $packed: 'int16', data: Int16Array.from([-3, 12345, -32768]), nullValue: -32768, divisor: 100 }), [-3 / 100, 12345 / 100, null]);
  assert.deepEqual(readNarrow({ $packed: 'float32', data: Float32Array.from([0.5, Number.NaN]), nullValue: Number.NaN }), [0.5, null]);
  const sent: Record<string, any> = { terrain: { cover: { $packed: 'uint8', data: Uint8Array.from([0, 3, 255]), nullValue: 255 }, heights: Float64Array.from([1.5, Number.NaN]) }, stand: { data: { $packed: 'int32', data: Int32Array.from([7]), nullValue: -1 } } };
  assert.equal(unpackArrays(sent), 3);
  assert.deepEqual(sent, { terrain: { cover: [0, 3, null], heights: [1.5, null] }, stand: { data: [7] } });
});

/**
 * PGMaps' own encoder (PGMAPS_REPO: its checkout) on a real package (PGMAPS_PACKAGE: a recorded live.json.gz or
 * capture.json.gz, typed arrays as { type, base64 }), posted (structuredClone) and read back here: every value the same.
 * Skipped unless both are given.
 */
const repo = process.env.PGMAPS_REPO, pkgFile = process.env.PGMAPS_PACKAGE;
test('a real package narrowed by PGMaps comes back value for value', { skip: !(repo && pkgFile && existsSync(pkgFile)) && 'set PGMAPS_REPO and PGMAPS_PACKAGE' }, async () => {
  const typed: Record<string, new (b: ArrayBuffer) => ArrayLike<number>> = { Float64Array, Float32Array, Uint8Array, Int32Array, Uint32Array, Uint16Array, Int16Array, Int8Array };
  const raw = JSON.parse(gunzipSync(readFileSync(pkgFile!)).toString('utf8'), (_k, v) => {
    if (!v || typeof v !== 'object' || typeof v.type !== 'string' || typeof v.base64 !== 'string' || !typed[v.type]) return v;
    const b = Buffer.from(v.base64, 'base64');
    return Array.from(new typed[v.type](b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), (x) => (Number.isNaN(x) ? null : x));
  });
  const plain = raw.scene ?? raw;
  const { packScene } = await import(`${repo}/src/pages/dev-forestry/scenePosting.ts`);
  const packed = packScene(structuredClone(plain), { narrow: true });
  const narrowed = JSON.stringify(packed.scene, (_k, v) => (v && v.$packed ? `narrow:${v.$packed}` : ArrayBuffer.isView(v) ? 'f64' : v)).match(/narrow:/g)?.length ?? 0;
  assert.ok(narrowed > 0, 'PGMaps narrowed none of its arrays');
  const sent = structuredClone(packed.scene);
  assert.ok(unpackArrays(sent) >= narrowed);
  // (value for value, -0 read back as 0 as the JSON package writes it; the first few differences named, not a diff of
  // millions of numbers)
  const diffs: string[] = [];
  const walk = (a: unknown, b: unknown, path: string): void => {
    if (diffs.length > 5) return;
    if (Array.isArray(a) || Array.isArray(b)) {
      if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return void diffs.push(`${path}: shape`);
      for (let i = 0; i < a.length; i++) walk(a[i], b[i], `${path}[${i}]`);
    } else if (a && typeof a === 'object' && b && typeof b === 'object') {
      for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) walk((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], `${path}.${k}`);
    } else if (!(a === b || (Number.isNaN(a) && Number.isNaN(b)))) diffs.push(`${path}: ${String(a)} != ${String(b)}`);
  };
  walk(sent, plain, 'scene');
  assert.deepEqual(diffs, []);
});
