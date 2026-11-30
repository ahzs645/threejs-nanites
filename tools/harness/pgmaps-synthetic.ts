// A synthetic PGMaps scene package for timing the engine without PGMaps (--pgmapsbench=synthetic): rolling terrain
// (6 km at 20 m, a far grid of 30 km at 120 m, canopy and cover posts), real stems in front of the eye and aggregate
// far stems (each standing for hundreds of trees) out to `farKm`, one harvested opening. Deterministic (a fixed LCG).
// Not a real scene: real packages come from PGMaps (scratchpad packages, --pgmapsbench=<file>).

export interface SyntheticOptions {
  /** Real stems within 700 m in front of the eye. */
  nearStems: number;
  /** Aggregate stems out to this many km. */
  farKm: number;
  /** Species (the first of pine, spruce, fir, douglasFir, aspen). */
  species: number;
}

/** `synthetic` or `synthetic:near,km,species`. */
export function syntheticOptions(spec: string): SyntheticOptions {
  const [near, km, species] = spec.split(':')[1]?.split(',').map(Number) ?? [];
  return { nearStems: near || 1500, farKm: km || 3, species: Math.min(5, Math.max(1, species || 2)) };
}

export function syntheticPackage(o: SyntheticOptions): Record<string, unknown> {
  let seed = 12345;
  const rnd = (): number => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const H = (x: number, y: number): number => 700 + 180 * Math.sin(x / 1300) * Math.cos(y / 1700) + 60 * Math.sin((x + y) / 450) + 0.04 * Math.hypot(x, y);
  const grid = (half: number, spacing: number) => {
    const n = Math.round((2 * half) / spacing) + 1, heights: number[] = [], canopy: number[] = [], cover: number[] = [];
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        const x = -half + c * spacing, y = -half + r * spacing;
        heights.push(+H(x, y).toFixed(2));
        const open = Math.sin(x / 700 + 1) * Math.cos(y / 900) > 0.75;
        canopy.push(open ? 0 : 0.65);
        cover.push(open ? 3 : 0);
      }
    return { west: -half, south: -half, spacing, columns: n, rows: n, heights, canopy, cover };
  };
  const species = ['pine', 'spruce', 'fir', 'douglasFir', 'aspen'].slice(0, o.species);
  const data: number[] = [];
  let count = 0;
  for (let i = 0; i < o.nearStems; i++) {
    const r = 30 + 670 * Math.sqrt(rnd()), a = (rnd() - 0.5) * Math.PI * 1.2;
    const x = r * Math.sin(a), y = r * Math.cos(a), sp = Math.floor(rnd() * species.length), h = 14 + rnd() * 18;
    data.push(+x.toFixed(2), +y.toFixed(2), +H(x, y).toFixed(2), sp, +h.toFixed(2), +(h * (0.18 + rnd() * 0.25)).toFixed(2), +rnd().toFixed(3));
    count++;
  }
  for (let x = -o.farKm * 1000; x <= o.farKm * 1000; x += 120)
    for (let y = 700; y <= o.farKm * 1000; y += 120) {
      if (Math.hypot(x, y) > o.farKm * 1000 || Math.hypot(x, y) < 700) continue;
      const sp = Math.floor(rnd() * species.length), h = 18 + rnd() * 8;
      data.push(x + (rnd() - 0.5) * 60, y + (rnd() - 0.5) * 60, +H(x, y).toFixed(2), sp, +h.toFixed(2), +(h * 3 + rnd() * 20).toFixed(2), +rnd().toFixed(3));
      count++;
    }
  const ratios: Record<string, number> = { pine: 0.25, spruce: 0.22, fir: 0.2, douglasFir: 0.28, aspen: 0.35 };
  return {
    format: 'pgmaps-forest-scene', version: 1, createdAt: '2026-11-30T00:00:00.000Z',
    origin: { lng: -122.9, lat: 50.85, elevationMeters: H(0, 0) },
    terrain: grid(3000, 20), farTerrain: grid(15000, 120),
    trees: { fields: ['x', 'y', 'z', 'species', 'height', 'crownWidth', 'tone'], species, count, data },
    species: Object.fromEntries(species.map((s) => [s, { crownRatio: ratios[s], ...(s === 'aspen' ? { broadleaf: true } : {}) }])),
    openings: [{ kind: 'harvested', rings: [[[200, 900], [700, 900], [700, 1400], [200, 1400]]], ageYears: 2 }],
    debris: { fields: ['x', 'y', 'z', 'footprint'], count: 0, data: [] },
    roadScars: [],
    camera: { position: [0, -40, +(H(0, -40) + 1.6).toFixed(2)], bearingDegrees: 5, pitchDegrees: 1, verticalFovDegrees: 40 },
    environment: { ground: 'bare', weather: 'clear', utc: '2025-08-15T20:00:00Z', latitude: 50.85, longitude: -122.9 },
    treeRadiusMeters: 700,
  };
}
