// Unit-height, unit-diameter procedural crowns for stands with individual
// dimensions. Each family shares one mesh per spatial batch. Instancing keeps
// the supplied live-crown base and width independent of the branch profile.
import { BufferGeometry, Float32BufferAttribute, IcosahedronGeometry, Vector3 } from 'three/webgpu';
import type { ComponentStem } from './components.ts';
import { lookOf } from './species.ts';

export function crownFamily({ species, form }: Pick<ComponentStem, 'species' | 'form'>) {
  if (species === 'snag') return 'dead';
  if (form === 2) return 'shrub';
  if (!lookOf(species).conifer) return 'broad';
  if (form === 1) return 'sapling';
  if (species === 'pine' || species === 'douglasFir') return 'open';
  if (species === 'hemlock' || species === 'cedar') return 'draped';
  return 'spire';
}
type Family = ReturnType<typeof crownFamily>;
const goldenAngle = Math.PI * (3 - Math.sqrt(5));
export function branchCrown(family: Family, compact = false): BufferGeometry {
  const vertices: number[] = [];
  const point = (v: Vector3) => vertices.push(v.x, v.y, v.z);
  if (family === 'broad' || family === 'shrub') {
    // Overlapping clumps on an irregular whorl leave visible clefts.
    const unit = new IcosahedronGeometry(1, 0);
    const pos = unit.getAttribute('position');
    const shrub = family === 'shrub';
    for (let i = 0; i < (compact ? 6 : shrub ? 9 : 13); i++) {
      const a = i * goldenAngle,
        level = i / (compact ? 5 : shrub ? 8 : 12);
      const extent = Math.sin(Math.PI * (0.16 + level * 0.84));
      const r = (shrub ? 0.35 : 0.28) * extent;
      for (let j = 0; j < pos.count; j++) {
        const width = 0.19 + Math.sin(i * 31) * 0.045;
        point(
          new Vector3(
            width * pos.getX(j) + r * Math.cos(a),
            0.24 + level * 0.54 + pos.getY(j) * (shrub ? 0.32 : 0.29),
            width * pos.getZ(j) + r * Math.sin(a),
          ),
        );
      }
    }
    unit.dispose();
  } else {
    // Triangular sprays with a high central ridge and split tips. Successive
    // tiers turn independently so the crown never presents a flat skirt.
    const open = family === 'open',
      hanging = family === 'draped',
      young = family === 'sapling';
    const tiers = compact ? 5 : young ? 6 : open ? 9 : hanging ? 11 : 13;
    const branches = compact ? 3 : young ? 4 : 6;
    for (let i = 0; i < tiers; i++) {
      const f = i / tiers;
      for (let j = 0; j < branches; j++) {
        const id = i * branches + j;
        const a = i * goldenAngle + ((j + 0.12 * Math.sin(id * 17)) * 2 * Math.PI) / branches;
        const reach = (0.41 + 0.085 * Math.sin(47 * id)) * (1 - f) ** (open ? 0.55 : 0.83);
        const y = 0.105 + 0.83 * f + 0.024 * Math.sin(29 * id);
        const drop = reach * (hanging ? 0.29 : open ? 0.1 : 0.21);
        const v = (rad: number, dy: number, turn = 0) =>
          new Vector3(Math.cos(a + turn) * rad * reach, y + dy, Math.sin(a + turn) * rad * reach);
        const root = v(0, -0.065),
          ridge = v(0.36, 0.075);
        const rim = [
          v(0.1, 0),
          v(0.7, -drop * 0.6, -0.57),
          v(1, -drop, -0.19),
          v(0.72, -drop * 0.65),
          v(0.93, -drop, 0.21),
          v(0.64, -drop * 0.55, 0.59),
        ];
        for (let k = 0; k < rim.length; k++) {
          const p = rim[k],
            q = rim[(k + 1) % rim.length];
          for (const vertex of [ridge, q, p, root, p, q]) point(vertex);
        }
      }
    }
  }
  // Normalize once for every instance. Rotation preserves the horizontal radius.
  let lo = Infinity,
    hi = -Infinity,
    radius = 0;
  for (let i = 0; i < vertices.length; i += 3) {
    lo = Math.min(lo, vertices[i + 1]);
    hi = Math.max(hi, vertices[i + 1]);
    radius = Math.max(radius, Math.hypot(vertices[i], vertices[i + 2]));
  }
  for (let i = 0; i < vertices.length; i += 3) {
    vertices[i] /= 2 * radius;
    vertices[i + 2] /= 2 * radius;
    vertices[i + 1] = (vertices[i + 1] - lo) / (hi - lo);
  }
  const geometry = new BufferGeometry();
  geometry.name = 'forest-crown-' + family;
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  return geometry;
}
