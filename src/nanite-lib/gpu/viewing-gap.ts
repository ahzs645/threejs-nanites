import type { UniformNode, Vector4 } from 'three/webgpu';
import type { Float } from '../types.ts';

/** World-space X/Z. Wedge is [east, south, range metres, cosine of half angle]. Zero range disables it. */
export function inViewingGap(
  x: Float, z: Float,
  eye: UniformNode<'vec4', Vector4>,
  wedge: UniformNode<'vec4', Vector4>,
) {
  const dx = x.sub(eye.x), dz = z.sub(eye.y);
  const distance2 = dx.mul(dx).add(dz.mul(dz));
  const along = dx.mul(wedge.x).add(dz.mul(wedge.y));
  return wedge.z.greaterThan(0).and(distance2.greaterThanEqual(0.25))
    .and(distance2.lessThanEqual(wedge.z.mul(wedge.z)))
    .and(along.greaterThan(0))
    .and(along.mul(along).greaterThan(distance2.mul(wedge.w.mul(wedge.w))));
}
