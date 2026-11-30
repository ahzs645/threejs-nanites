// A capture's frames as the comparison sheets measure them: joined left to right, resized (Lanczos-3, as Pillow does)
// to a fixed size, then boxes measured on 8-bit sRGB codes: mean Rec.709 luma, row contrast (mean |vertical first
// difference| of luma), mean RGB and luma percentiles. The water boxes are the Captain Island p27 water trial's
// (900 x 268; scratchpad shared/water.md): the page-27 render reads central 85.4 / 5.55, near 81.5 / 3.06,
// reflected shore 95.0 / 13.5, RGB [58, 92, 103].
import { PNG } from 'pngjs';

export interface Image { width: number; height: number; rgb: Float32Array }

/** Frames (PNG buffers, the same height) joined left to right. */
export function joinFrames(pngs: Buffer[]): Image {
  const frames = pngs.map((b) => PNG.sync.read(b));
  const height = frames[0].height, width = frames.reduce((w, f) => w + f.width, 0);
  const rgb = new Float32Array(width * height * 3);
  let x0 = 0;
  for (const f of frames) {
    for (let y = 0; y < height; y++)
      for (let x = 0; x < f.width; x++)
        for (let c = 0; c < 3; c++) rgb[(y * width + x0 + x) * 3 + c] = f.data[(y * f.width + x) * 4 + c];
    x0 += f.width;
  }
  return { width, height, rgb };
}

const lanczos = (x: number, a = 3): number => (x === 0 ? 1 : Math.abs(x) >= a ? 0 : (a * Math.sin(Math.PI * x) * Math.sin((Math.PI * x) / a)) / (Math.PI * Math.PI * x * x));

/** One axis of a separable Lanczos-3 resize (support widened by the scale when shrinking, as Pillow's). */
function resizeAxis(src: Float32Array, w: number, h: number, size: number, horizontal: boolean): Float32Array {
  const from = horizontal ? w : h, scale = from / size, support = 3 * Math.max(1, scale);
  const out = new Float32Array(horizontal ? size * h * 3 : w * size * 3);
  const lines = horizontal ? h : w;
  for (let i = 0; i < size; i++) {
    const centre = (i + 0.5) * scale, lo = Math.max(0, Math.floor(centre - support)), hi = Math.min(from, Math.ceil(centre + support));
    const weights: number[] = [];
    let sum = 0;
    for (let j = lo; j < hi; j++) sum += weights[j - lo] = lanczos((j + 0.5 - centre) / Math.max(1, scale));
    for (let line = 0; line < lines; line++)
      for (let c = 0; c < 3; c++) {
        let v = 0;
        for (let j = lo; j < hi; j++) v += weights[j - lo] * src[(horizontal ? line * w + j : j * w + line) * 3 + c];
        out[(horizontal ? line * size + i : i * w + line) * 3 + c] = Math.min(255, Math.max(0, Math.round(v / sum)));
      }
  }
  return out;
}

export function resize(img: Image, width: number, height: number): Image {
  const across = resizeAxis(img.rgb, img.width, img.height, width, true);
  return { width, height, rgb: resizeAxis(across, width, img.height, height, false) };
}

export type Box = [number, number, number, number];
/** The water trial's boxes on the 900 x 268 panorama, half-open [x0, y0, x1, y1]. */
export const WATER_BOXES: Record<string, Box> = {
  central: [108, 193, 792, 242], left: [18, 197, 103, 250], right: [799, 197, 882, 250], near: [120, 244, 780, 263], reflectedShore: [160, 143, 675, 169],
};

/** A box's luma (mean, row contrast, p10 / p90 / p99) and mean RGB. */
export function boxStats(img: Image, [x0, y0, x1, y1]: Box) {
  const luma = (x: number, y: number): number => {
    const i = (y * img.width + x) * 3;
    return 0.2126 * img.rgb[i] + 0.7152 * img.rgb[i + 1] + 0.0722 * img.rgb[i + 2];
  };
  const values: number[] = [], rgb = [0, 0, 0];
  let rc = 0, rcn = 0;
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) {
      values.push(luma(x, y));
      for (let c = 0; c < 3; c++) rgb[c] += img.rgb[(y * img.width + x) * 3 + c];
      if (y + 1 < y1) (rc += Math.abs(luma(x, y + 1) - luma(x, y))), rcn++;
    }
  const n = values.length, sorted = [...values].sort((a, b) => a - b), at = (q: number): number => sorted[Math.min(n - 1, Math.floor(q * n))];
  const r1 = (v: number): number => Math.round(v * 10) / 10;
  return { luma: r1(values.reduce((a, b) => a + b, 0) / n), rowContrast: r1(rc / Math.max(1, rcn)), rgb: rgb.map((v) => Math.round(v / n)), p10: r1(at(0.1)), p90: r1(at(0.9)), p99: r1(at(0.99)) };
}
