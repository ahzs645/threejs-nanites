// The far forest's texture in distance bands, as the engine-library comparison (results.md, metrics.py) measures it,
// on a capture's own frames: each pixel's distance from the capture's linear depth (pgmaps-bench.ts writes
// <frame>.depth.f32 beside <frame>.png), land only (no sky: depth 0; no water: the screened pass's water class), the
// band's mask eroded 2 px. Per band: VER (mean |dL/dx| / mean |dL/dy| of luma: spiky conifer texture > 1), shadow
// (share darker than half the band's median luma), sat (mean HSV saturation), canopy (green-dominant or dark: G >= R
// and G >= 0.85 B, or V < 0.16), mean RGB. Unlike metrics.py, no resampling to a reference's angular resolution: compare
// the engine with itself (before / after) at one size, and with the references' figures loosely.
import { PNG } from 'pngjs';

export const BANDS: Array<[number, number]> = [[0.3, 1], [1, 2], [2, 3.5], [3.5, 6.5], [6.5, 10], [10, 25]];
const WATER = [255, 128, 0];

export interface Frame { png: Buffer; depth: Buffer; screened: Buffer | null }

export function bandStats(frames: Frame[], bands = BANDS) {
  const rows: Record<string, unknown>[] = [];
  const acc = bands.map(() => ({ n: 0, gx: 0, gy: 0, sat: 0, canopy: 0, rgb: [0, 0, 0], lumas: [] as number[] }));
  for (const f of frames) {
    const img = PNG.sync.read(f.png), w = img.width, h = img.height;
    const depth = new Float32Array(f.depth.buffer.slice(f.depth.byteOffset, f.depth.byteOffset + f.depth.byteLength));
    const luma = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) luma[i] = 0.2126 * img.data[i * 4] + 0.7152 * img.data[i * 4 + 1] + 0.0722 * img.data[i * 4 + 2];
    const bandOf = new Int8Array(w * h).fill(-1);
    for (let i = 0; i < w * h; i++) {
      const d = depth[i] / 1000;
      if (!(d > 0)) continue;
      if (f.screened && WATER.every((v, c) => f.screened![i * 4 + c] === v)) continue;
      bandOf[i] = bands.findIndex(([a, b]) => d >= a && d < b);
    }
    // (eroded 2 px: a pixel counts when its 5 x 5 neighbourhood is all in its band)
    const inner = (x: number, y: number, b: number): boolean => {
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h || bandOf[yy * w + xx] !== b) return false;
      }
      return true;
    };
    for (let y = 2; y < h - 2; y++)
      for (let x = 2; x < w - 2; x++) {
        const i = y * w + x, b = bandOf[i];
        if (b < 0 || !inner(x, y, b)) continue;
        const a = acc[b], r = img.data[i * 4] / 255, g = img.data[i * 4 + 1] / 255, bl = img.data[i * 4 + 2] / 255;
        const v = Math.max(r, g, bl), mn = Math.min(r, g, bl);
        a.n++;
        a.gx += Math.abs(luma[i + 1] - luma[i]);
        a.gy += Math.abs(luma[i + w] - luma[i]);
        a.sat += v > 0 ? (v - mn) / v : 0;
        a.canopy += (g >= r && g >= 0.85 * bl) || v < 0.16 ? 1 : 0;
        a.rgb[0] += img.data[i * 4], a.rgb[1] += img.data[i * 4 + 1], a.rgb[2] += img.data[i * 4 + 2];
        a.lumas.push(luma[i]);
      }
  }
  const r3 = (v: number): number => Math.round(v * 1000) / 1000;
  bands.forEach(([lo, hi], k) => {
    const a = acc[k];
    if (a.n < 50) return void rows.push({ band: `${lo}-${hi} km`, px: a.n });
    const sorted = [...a.lumas].sort((x, y) => x - y), median = sorted[sorted.length >> 1];
    rows.push({
      band: `${lo}-${hi} km`, px: a.n, VER: r3(a.gx / Math.max(1e-6, a.gy)), shadow: r3(a.lumas.filter((l) => l < median / 2).length / a.n),
      sat: r3(a.sat / a.n), canopy: r3(a.canopy / a.n), luma: Math.round(a.lumas.reduce((s, l) => s + l, 0) / a.n),
      colour: '#' + a.rgb.map((c) => Math.round(c / a.n).toString(16).padStart(2, '0')).join(''),
    });
  });
  return rows;
}
