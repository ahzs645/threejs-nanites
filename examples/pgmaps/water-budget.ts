// Which water levels get a live reflection this frame (water.ts). Every level's reflector renders the whole scene again
// from below its surface, so a view over a hundred-odd ponds paid a hundred-odd scene renders a frame. As Ghost Recon
// Wildlands' screen-space planar reflections do (Rémi Genin, 2017: the water pixels counted per plane, the most
// visible few planes reflected), the levels are ranked by how much of the picture their water covers and only the
// first few reflect the scene; the rest reflect the horizon probe (water-probe.ts: the far hills and the sky from the
// eye), which is most of what a small or far pond at a grazing angle shows anyway. Plain TypeScript (no three): the ranking is tested in Node.

/** One water body: its area (m²), its middle and reach in world metres (y up), and the level it lies at. */
export interface PondExtent { area: number; x: number; z: number; radius: number; corners: Array<[number, number]> }

/** The camera as the ranking needs it. */
export interface BudgetView {
  eye: { x: number; y: number; z: number };
  /** The focal length in pixels (picture height / (2 tan(vfov / 2))). */
  focalPx: number;
  /** The picture's pixel count: a pond's share is capped at the whole picture. */
  pixels: number;
  /** Whether a sphere touches the view frustum. */
  inView: (x: number, y: number, z: number, radius: number) => boolean;
  /** Whether the ground hides `to` from the eye (null: nothing hides anything). */
  hidden: ((x: number, y: number, z: number) => boolean) | null;
}

export interface BudgetOptions {
  /** At most this many levels reflect the scene. */
  count: number;
  /** A level covering fewer pixels than this reflects the sky whatever the count. */
  minPx: number;
  /** Levels reflecting the scene now: their share is raised by `hold`, so a level near the cut does not flip a frame at a time (the live view; none in a capture). */
  held?: ReadonlySet<number>;
  hold?: number;
}

/**
 * About how many pixels a flat pond covers: its area foreshortened by the sight line's slant (sin of the angle down to
 * it), over the distance squared, times the focal length squared. That holds while the pond is small beside its
 * distance; nearer than its own reach (the eye over it or by its shore) its water runs from under the eye to its far
 * shore, so it is counted as the whole picture and ranked first, which is what it needs. Capped at the picture.
 */
export function pondPixels(p: PondExtent, level: number, view: BudgetView): number {
  const dx = p.x - view.eye.x, dz = p.z - view.eye.z, dy = view.eye.y - level;
  if (dy <= 0) return 0; // (water at or above the eye: its mirror faces away, three draws none)
  const [[west, south], , [east, north]] = p.corners; // (world x and z: south is the larger z)
  const outside = Math.hypot(Math.max(west - view.eye.x, 0, view.eye.x - east), Math.max(north - view.eye.z, 0, view.eye.z - south));
  if (outside < p.radius) return view.pixels;
  const d = Math.hypot(dx, dy, dz);
  const slant = Math.min(1, dy / d);
  return Math.min(view.pixels, (p.area * slant * view.focalPx * view.focalPx) / (d * d));
}

/** Whether any of the pond's middle and corners can be seen (half a metre above the water: the bank's own lip hides none). */
function seen(p: PondExtent, level: number, view: BudgetView): boolean {
  if (!view.hidden) return true;
  if (!view.hidden(p.x, level + 0.5, p.z)) return true;
  return p.corners.some(([x, z]) => !view.hidden!(x, level + 0.5, z));
}

/** Each level's covered pixels (by index), the ponds out of view or behind the ground left out. */
export function levelPixels(levels: ReadonlyArray<{ level: number; ponds: PondExtent[] }>, view: BudgetView): number[] {
  return levels.map(({ level, ponds }) => {
    let px = 0;
    for (const p of ponds) {
      if (!view.inView(p.x, level, p.z, p.radius)) continue;
      const share = pondPixels(p, level, view);
      if (share > 0 && seen(p, level, view)) px += share;
    }
    return Math.min(px, view.pixels);
  });
}

/** The levels (indices) that reflect the scene: the `count` covering most pixels, each at least `minPx`. */
export function chooseMirrors(pixels: readonly number[], o: BudgetOptions): Set<number> {
  const hold = o.hold ?? 1;
  const ranked = pixels
    .map((px, i) => ({ i, score: px * (o.held?.has(i) ? hold : 1), px }))
    .filter((l) => l.px >= o.minPx)
    .sort((a, b) => b.score - a.score || a.i - b.i);
  return new Set(ranked.slice(0, Math.max(0, o.count)).map((l) => l.i));
}

/**
 * A ring's extent in world metres: package x east and y north are world x and −z (water.ts turns the shapes flat).
 * The area is the outer ring's less its holes (shoelace).
 */
export function pondExtent(rings: Array<Array<[number, number]>>): PondExtent {
  const shoelace = (r: Array<[number, number]>) => {
    let s = 0;
    for (let i = 0; i < r.length; i++) {
      const [x0, y0] = r[i], [x1, y1] = r[(i + 1) % r.length];
      s += x0 * y1 - x1 * y0;
    }
    return Math.abs(s) / 2;
  };
  const outer = rings[0];
  let west = Infinity, east = -Infinity, south = Infinity, north = -Infinity;
  for (const [x, y] of outer) {
    west = Math.min(west, x); east = Math.max(east, x);
    south = Math.min(south, y); north = Math.max(north, y);
  }
  const area = Math.max(0, shoelace(outer) - rings.slice(1).reduce((s, h) => s + shoelace(h), 0));
  const cx = (west + east) / 2, cy = (south + north) / 2;
  return {
    area,
    x: cx,
    z: -cy,
    radius: Math.hypot(east - west, north - south) / 2,
    corners: [[west, -south], [east, -south], [east, -north], [west, -north]],
  };
}

/**
 * Whether the ground rises above the sight line from `eye` to the point (more than `clearance` metres, over `steps`
 * samples between them): a pond behind a ridge takes no mirror. The planet's curve is left out (2 m at 5 km), which
 * only ever calls a far pond seen.
 */
export function groundHides(heightAt: (x: number, z: number) => number, eye: { x: number; y: number; z: number },
  x: number, y: number, z: number, steps = 24, clearance = 1): boolean {
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const ground = heightAt(eye.x + (x - eye.x) * t, eye.z + (z - eye.z) * t);
    if (Number.isFinite(ground) && ground > eye.y + (y - eye.y) * t + clearance) return true;
  }
  return false;
}
