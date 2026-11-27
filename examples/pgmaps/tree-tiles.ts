import * as THREE from 'three/webgpu';
import { float, texture, vec2 } from 'three/tsl';
import type { Float } from '../../src/nanite-lib/types.ts';

const SIDE = 128;
const CENTRE = SIDE / 2;

export type TreeTile = { x: number; y: number; data: Float64Array };
export type TreeTileUpdate = {
  type: 'pgmaps-tree-tiles';
  generation: number;
  fields: readonly string[];
  species: readonly string[];
  add: TreeTile[];
  remove: string[];
};

export const tileKey = (x: number, y: number): string => `${x}/${y}`;

/** Texture lives for the scene. A cell switches only when its detailed stand can draw. */
export function treeTileMask(size = 0) {
  const pixels = new Uint8Array(SIDE * SIDE);
  const image = new THREE.DataTexture(pixels, SIDE, SIDE, THREE.RedFormat);
  image.needsUpdate = true;
  return {
    covers(x: Float, y: Float) {
      const uv = vec2(x, y).div((size || 256) * SIDE).add(0.5);
      const inside = uv.x.greaterThanEqual(0).and(uv.x.lessThan(1)).and(uv.y.greaterThanEqual(0)).and(uv.y.lessThan(1));
      return inside.and(texture(image, uv).level(float(0)).r.greaterThan(0.5));
    },
    set(cells: Iterable<Pick<TreeTile, 'x' | 'y'>>) {
      pixels.fill(0);
      for (const { x, y } of cells) {
        if (x >= -CENTRE && x < CENTRE && y >= -CENTRE && y < CENTRE) pixels[(y + CENTRE) * SIDE + x + CENTRE] = 255;
      }
      image.needsUpdate = true;
    },
    dispose: () => image.dispose(),
  };
}

export const LIVE_TREE_CAPACITY = 100_000;
export const LIVE_RATIOS = [0.16, 0.28, 0.47, 0.65] as const;

export type TileInstances = { x: number; y: number; a: Float32Array; b: Float32Array };

export function tileInstances(
  tile: Pick<TreeTile, 'x' | 'y'>,
  table: { fields: readonly string[]; count: number; data: ArrayLike<number>; species: readonly string[] },
  rungs: ReadonlyMap<string, readonly { ratio: number; type: number }[]>,
  heightAt: (x: number, y: number) => number,
  onWater: (x: number, y: number) => boolean,
): TileInstances {
  const { fields, data, count } = table;
  const [ix, iy, is, ih, iw, it] = ['x', 'y', 'species', 'height', 'crownWidth', 'tone'].map((f) => fields.indexOf(f));
  const a = new Float32Array(count * 4), b = new Float32Array(count * 4);
  let used = 0;
  for (let i = 0; i < count; i++) {
    const base = i * fields.length;
    const x = data[base + ix], y = data[base + iy], h = data[base + ih];
    const z = heightAt(x, y);
    if (!(h > 0) || !Number.isFinite(z) || onWater(x, y)) continue;
    const ratio = data[base + iw] / h;
    const candidates = rungs.get(table.species[data[base + is]]);
    if (!candidates?.length) continue;
    let nearest = candidates[0];
    for (const rung of candidates) if (Math.abs(rung.ratio - ratio) < Math.abs(nearest.ratio - ratio)) nearest = rung;
    const yaw = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 * Math.PI * 2;
    a.set([x, z, -y, h / 20], used);
    b.set([Math.cos(yaw), Math.sin(yaw), nearest.type, data[base + it] ?? 0.5], used);
    used += 4;
  }
  return { ...tile, a: a.subarray(0, used), b: b.subarray(0, used) };
}
