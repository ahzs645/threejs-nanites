// The package's water (optional): each polygon a flat surface at its elevation (none given: the lowest ground on its
// outer ring; terrain.ts works the levels out and lowers the ground under them), drawn as three's WebGPU WaterMesh draws water (three/addons/objects/WaterMesh.js: a planar reflection
// through TSL's reflector(), rippled by a normal map, with Fresnel), its normal map made here (no image file). One
// reflector per distinct level: its render is the scene again from below the surface (sky, ground, debris and the
// stand's phase-1 clusters: what the eye saw last frame, which is what a lake mirrors). A reflector's render never
// renders the other levels' reflections (`bounces` off, below): with three's default every reflector re-rendered every
// other one inside its own render, up to n! scene renders a frame for n levels: PGMaps' Tabor sample sends 184-241 levels
// a view, the first frame never finished, and the worker's heap (a camera clone a render) filled the tab's shared V8
// cage until the tab crashed (2 Dec 2026). Now each render draws each level's reflection once, and only the levels a
// budget picks (water-budget.ts: those covering most of the picture, a few) reflect the scene: each costs the whole
// scene again (on a synthetic view over 202 ponds, 9M triangles a level, nearly all ground and far forest). The rest
// reflect the horizon probe (water-probe.ts: the scene from the eye without the stand or the water, a cube): the far
// hills and the sky. Reflecting the sky alone, far ponds came out pale where they mirror a dark forested ridge.
import * as THREE from 'three/webgpu';
import {
  Fn, add, cameraPosition, div, normalize, positionWorld, sub, time, texture, vec2, max, dot, reflect, pow, length, float,
  uniform, reflector, mul, mix, vec3, smoothstep, cubeTexture,
} from 'three/tsl';

/** What water.ts uses of three's ReflectorBaseNode (its typings lag the runtime). */
interface MirrorBase { resolutionScale: number; bounces: boolean; renderTargets: Map<unknown, THREE.RenderTarget>; updateBefore: (frame: unknown) => unknown }
import { makeFbm } from '../../src/ground/floor-maps.ts';
import type { ScenePackage, Ring } from './package.ts';
import { shoreDistances } from './shore-distance.ts';
import { chooseMirrors, levelPixels, pondExtent, type PondExtent } from './water-budget.ts';
import type { Vec2, Vec3 } from '../../src/nanite-lib/index.ts';

/** A tileable normal map from fractal noise (as the water's ripples): 256 texels, RepeatWrapping. */
function rippleNormals(): THREE.DataTexture {
  const N = 256, f = makeFbm(7, 8, 4), h = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) h[y * N + x] = f(x / N, y / N);
  const px = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const dx = (h[y * N + ((x + 1) % N)] - h[y * N + ((x + N - 1) % N)]) * 18, dy = (h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]) * 18;
      const l = Math.hypot(dx, dy, 1);
      px.set([(-dx / l * 0.5 + 0.5) * 255, (-dy / l * 0.5 + 0.5) * 255, (1 / l * 0.5 + 0.5) * 255, 255], (y * N + x) * 4);
    }
  const t = new THREE.DataTexture(px, N, N);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

export interface WaterInputs {
  sunDir: THREE.Vector3;
  sunColour: THREE.Color;
  /** The sky's capture (environment.ts, the fog's cube): which of the horizon probe's texels are sky (the photo look's gains). */
  skyCube: THREE.CubeTexture;
  /** The horizon probe (water-probe.ts): what a level out of the budget reflects. */
  horizon: THREE.CubeTexture;
}

/**
 * How many levels reflect the scene: the live view's and a final capture's (`?watermirrors=` both, `all` every level, as
 * before). On 202 levels in view (1600x900): 4 live ~31 fps; a capture at 24 differs from every level reflecting by
 * frame-to-frame noise (48 no closer) at ~0.3 s a frame, every level ~2 s.
 */
const MIRRORS_PARAM = new URLSearchParams(location.search).get('watermirrors');
export const MIRRORS = {
  live: MIRRORS_PARAM === 'all' ? Infinity : Number(MIRRORS_PARAM ?? 4),
  final: MIRRORS_PARAM === 'all' ? Infinity : Number(MIRRORS_PARAM ?? 24),
};
/**
 * A level covering fewer pixels than this reflects the horizon probe whatever the count: the live view's (8 x 8 px), a
 * final capture's (16 x 16: a pond that small shows its shore's reflection as a few pixels).
 */
export const MIRROR_MIN_PX = { live: 64, final: 256 };
/** The live view's hold on a level reflecting now (water-budget.ts `hold`), and how long out before its render targets are let go (ms). */
const MIRROR_HOLD = 1.3, MIRROR_RELEASE_MS = 3000;

/** What the budget did last: shown in the engine's state and trace. */
export interface MirrorReport { levels: number; mirrored: number; inView: number; pixels: number[] }

/**
 * Cox–Munk's mean-square slope for a wind (m/s): σ² = 0.003 + 0.00512 U (Cox & Munk 1954; an open-ocean fit, a lake's
 * fetch keeps it lower: here the same law, the parent's wind the only input). No wind: 0, a mirror.
 */
/** Which way down the reflection's image is (its v). */
const BLUR_SIGN = Number(new URLSearchParams(location.search).get('blursign') ?? 1);

export const coxMunkSlope2 = (windMs: number): number => (windMs > 0 ? 0.003 + 0.00512 * windMs : 0);

/** The water's look: wind (m/s) and the preset (`via`: a crisp mirror darkened toward slate, a thin tan shore). */
export interface WaterLook { windMs: number; look: 'via' | 'photo'; full: boolean }

/** A body's shore distance over its bounding box (package metres): texels of metres to the nearest edge, capped (shore-distance.ts). */
function shoreTexture(shapes: Ring[][], cap = 30): { texture: THREE.DataTexture; west: number; south: number; east: number; north: number } {
  const { px, size, west, south, east, north } = shoreDistances(shapes, cap);
  const texture = new THREE.DataTexture(px, size, size);
  texture.magFilter = texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return { texture, west, south, east, north };
}

/** The water meshes (each at its level, on layer 0), or null when the package has none. */
export interface BuiltWater {
  group: THREE.Group;
  levels: number;
  update: () => void;
  setLook: (l: WaterLook) => void;
  /**
   * Chooses the levels that reflect the scene for this camera (before it renders): `live`, the live view's (the levels
   * reflecting now held, out-of-budget render targets let go after a while), else a capture's (from this camera alone,
   * so the same request draws the same picture). `hidden` says whether the ground hides a point from the eye.
   */
  choose: (camera: THREE.PerspectiveCamera, heightPx: number, widthPx: number, live: boolean, hidden: ((x: number, y: number, z: number) => boolean) | null) => MirrorReport;
  u: WaterUniforms;
}

export function buildWater(scene: ScenePackage, levels: number[], o: WaterInputs): BuiltWater | null {
  const bodies = (scene.water ?? []).filter((w) => Array.isArray(w?.rings) && w.rings[0]?.length >= 3);
  if (!bodies.length) return null;
  const normals = rippleNormals();
  const byLevel = new Map<number, { shapes: THREE.Shape[]; rings: Ring[][]; ponds: PondExtent[] }>();
  for (const [k, w] of bodies.entries()) {
    const outer = w.rings[0];
    const key = Math.round(levels[k] * 10) / 10; // (terrain.ts: the given level, or the lowest ground on the ring)
    const toPath = <T extends THREE.Path>(r: Ring, path: T): T => {
      r.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
      return path;
    };
    const shape = toPath(outer, new THREE.Shape());
    for (const hole of w.rings.slice(1)) if (hole.length >= 3) shape.holes.push(toPath(hole, new THREE.Path()));
    if (!byLevel.has(key)) byLevel.set(key, { shapes: [], rings: [], ponds: [] });
    const at = byLevel.get(key)!;
    at.shapes.push(shape);
    at.rings.push(w.rings.filter((r) => r.length >= 3));
    at.ponds.push(pondExtent(at.rings[at.rings.length - 1].map((r) => r.map(([x, y]) => [x, y] as [number, number]))));
  }
  const group = new THREE.Group();
  group.name = 'water';
  const sunDirection = uniform(o.sunDir.clone()), sunColor = uniform(new THREE.Vector3(o.sunColour.r, o.sunColour.g, o.sunColour.b));
  const deep = new THREE.Color(0x0d2a2a), waterColor = uniform(new THREE.Vector3(deep.r, deep.g, deep.b));
  const u: WaterUniforms = {
    slope: uniform(0), via: uniform(1),
    photoGain: uniform(PHOTO.gain), photoSkyGain: uniform(PHOTO.skyGain), photoOffset: uniform(new THREE.Vector3(...PHOTO.offset)), photoDiffuse: uniform(PHOTO.diffuse),
    photoScatter: uniform(PHOTO.scatter), photoDistortion: uniform(PHOTO.distortion),
  };
  const mirrors: Array<{ resolutionScale: number }> = [];
  /** Per level: its ponds, whether it reflects the scene (`on`, read by its material), its reflectors and when it went out. */
  const budgeted: Array<{ level: number; ponds: PondExtent[]; on: THREE.UniformNode<'float', number>; reflectors: MirrorBase[]; outSince: number; released: boolean }> = [];
  const skyCube = o.skyCube;
  for (const [level, { shapes, rings, ponds }] of byLevel) {
    const entry = { level, ponds, on: uniform(1), reflectors: [] as MirrorBase[], outSince: 0, released: false };
    budgeted.push(entry);
    // (shape x east, y north; turned flat: local +z, the reflector's normal, up)
    const geometry = new THREE.ShapeGeometry(shapes, 4);
    const shore = shoreTexture(rings);
    const mesh = new THREE.Mesh(geometry, waterMaterial(normals, sunDirection, sunColor, waterColor, u, shore, (m) => mesh.add(m), (r) => {
      mirrors.push(r);
      entry.reflectors.push(r); // (one a build of the material: a node builder per render context runs the colour's Fn)
      // (out of the budget: no render of its own; the material reads the horizon probe instead, `on`)
      const render = r.updateBefore.bind(r);
      r.updateBefore = (frame: unknown) => (entry.on.value > 0 ? render(frame) : false);
    }, skyCube, o.horizon, entry.on));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = level;
    mesh.receiveShadow = true;
    mesh.name = `water-${level}`;
    // (layer 0, the first phase: its reflection's render then draws what that phase does, the stand's clusters seen
    // last frame included. A reflector drawn in the second phase rendered black: none of the scene but a few leaves)
    group.add(mesh);
  }
  const frustum = new THREE.Frustum(), projScreen = new THREE.Matrix4(), sphere = new THREE.Sphere();
  const held = new Set<number>();
  const choose: BuiltWater['choose'] = (camera, heightPx, widthPx, live, hidden) => {
    camera.updateMatrixWorld();
    projScreen.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(projScreen);
    const focalPx = heightPx / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
    const inView = (x: number, y: number, z: number, radius: number) => frustum.intersectsSphere(sphere.set(sphere.center.set(x, y, z), radius));
    const pixels = levelPixels(budgeted, { eye: camera.position, focalPx, pixels: heightPx * widthPx, inView, hidden });
    const count = live ? MIRRORS.live : MIRRORS.final;
    // (`?watermirrors=all`: every level reflects the scene, as before the budget)
    const chosen = count === Infinity ? new Set(budgeted.map((_, i) => i))
      : chooseMirrors(pixels, { count, minPx: live ? MIRROR_MIN_PX.live : MIRROR_MIN_PX.final, held: live ? held : undefined, hold: MIRROR_HOLD });
    const now = performance.now();
    held.clear();
    budgeted.forEach((b, i) => {
      const on = chosen.has(i);
      if (on) {
        held.add(i);
        b.released = false;
      } else if (b.on.value > 0) b.outSince = now;
      b.on.value = on ? 1 : 0;
      // (let a level's render targets go once it has been out a while: half-float colour and depth at the picture's
      // size, each; back in, its next render makes them again)
      if (!on && live && !b.released && now - b.outSince > MIRROR_RELEASE_MS) {
        for (const r of b.reflectors) for (const target of r.renderTargets.values()) target.setSize(1, 1);
        b.released = true;
      }
    });
    return { levels: budgeted.length, mirrored: chosen.size, inView: pixels.filter((p) => p > 0).length, pixels: pixels.map((p) => Math.round(p)) };
  };
  return {
    group,
    u,
    choose,
    levels: byLevel.size,
    update: () => {
      sunDirection.value.copy(o.sunDir);
      sunColor.value.set(o.sunColour.r, o.sunColour.g, o.sunColour.b);
    },
    setLook: (l) => {
      u.slope.value = Math.sqrt(coxMunkSlope2(l.windMs));
      u.via.value = l.look === 'via' ? 1 : 0;
      for (const m of mirrors) m.resolutionScale = l.full ? 1 : 0.5;
    },
  };
}

export interface WaterUniforms {
  /** Cox–Munk's rms slope (0: a mirror). */
  slope: THREE.UniformNode<'float', number>;
  /** 1: the VIA renders' look (slate-darkened mirror, tan shore band); 0: a photo's. */
  via: THREE.UniformNode<'float', number>;
  /** The photo look's water (PHOTO). */
  photoGain: THREE.UniformNode<'float', number>;
  photoSkyGain: THREE.UniformNode<'float', number>;
  photoOffset: THREE.UniformNode<'vec3', THREE.Vector3>;
  photoDiffuse: THREE.UniformNode<'float', number>;
  photoScatter: THREE.UniformNode<'float', number>;
  photoDistortion: THREE.UniformNode<'float', number>;
}

/**
 * The photo look's water, tuned on Captain Island p27 against the 2020 VNS render (the water trial's boxes,
 * scratchpad water.md: central luma 85.4, RGB [58, 92, 103], row contrast 5.5). From a 4.5 m eye nearly all the water in
 * frame is at grazing incidence, where the Fresnel reflectance nears 1, so the water was the mirrored sky: x 0.85 it came
 * out near white (central luma 240). A rippled sea reflects higher, darker sky from its tilted facets, and much of what
 * reaches the eye is the water's own blue-green. So the mirrored sky (its depth cleared in the mirror) takes `skyGain`,
 * the mirrored shore `gain` (its image kept, as the renders keep it), `offset` the sea's own light (linear), `diffuse`
 * and `scatter` the sunlit and the scattered light's weights, `distortion` the far water's ripple distortion (the
 * water trial's v4 value). The trial's own patch got the mean by scaling the whole reflection to 1.5%, which removed
 * the island's image. Photo look only: the VIA look's slate mirror is unchanged.
 */
export const PHOTO = { gain: 0.85, skyGain: 0.027, offset: [0.014, 0.033, 0.003] as [number, number, number], diffuse: 0.087, scatter: 2.5, distortion: 0.017 };

/**
 * WaterMesh's material (three/addons/objects/WaterMesh.js, MIT), reworked: Fresnel with water's F0 (0.02, IOR 1.333;
 * WaterMesh's 0.3 greys the near water), the ripples' slope from Cox–Munk (the wind), the reflection blurred up and
 * down in proportion to it (a lake's streaked shore), the shore band darker (and, in the VIA look, a thin tan beach).
 */
function waterMaterial(normals: THREE.Texture, sunDirection: THREE.UniformNode<'vec3', THREE.Vector3>, sunColor: THREE.UniformNode<'vec3', THREE.Vector3>,
  waterColor: THREE.UniformNode<'vec3', THREE.Vector3>, u: WaterUniforms, shore: ReturnType<typeof shoreTexture>, adopt: (o: THREE.Object3D) => void,
  register: (r: MirrorBase) => void, skyCube: THREE.CubeTexture, horizon: THREE.CubeTexture, on: THREE.UniformNode<'float', number>): THREE.NodeMaterial {
  const material = new THREE.NodeMaterial(); // (unlit, as WaterMesh's: the light is in its colour)
  const size = 1.4;
  const waterNormals = texture(normals);
  const sunC = sunColor, waterC = waterColor;
  const noiseAt = (p: Vec2) => {
    const uv0 = add(div(p, 103), vec2(div(time, 17), div(time, 29)));
    const uv1 = div(p, 107).sub(vec2(div(time, -19), div(time, 31)));
    const uv2 = add(div(p, vec2(897.0, 983.0)), vec2(div(time, 101), div(time, 97)));
    const uv3 = sub(div(p, vec2(1091.0, 1027.0)), vec2(div(time, 109), div(time, -113)));
    return waterNormals.sample(uv0).add(waterNormals.sample(uv1)).add(waterNormals.sample(uv2)).add(waterNormals.sample(uv3)).mul(0.5).sub(1);
  };
  const noise = noiseAt(positionWorld.xz.mul(size * 40));
  // (the noise's tilt is about 0.35 rms: scaled to the wind's slope)
  const surfaceNormal = normalize(vec3(noise.x.mul(u.slope.div(0.35)), 1, noise.y.mul(u.slope.div(0.35))));
  const worldToEye = cameraPosition.sub(positionWorld);
  const eyeDirection = normalize(worldToEye);
  const reflection = normalize(reflect(sunDirection.negate(), surfaceNormal));
  const direction = max(0.0, dot(eyeDirection, reflection));
  // (the sun's glitter: sharper the calmer)
  const specularLight = sunC.mul(pow(direction, max(float(60), float(2).div(max(u.slope.mul(u.slope), 1e-4))))).mul(u.slope.greaterThan(0).select(float(2), float(0.6)));
  const diffuseLight = sunC.mul(max(dot(sunDirection, surfaceNormal), 0.0)).mul(0.5);
  const distance = length(worldToEye);
  // (the photo look's far water keeps some of the ripples' distortion: PHOTO.distortion, as the water trial's v4)
  const distortion = surfaceNormal.xz.mul(mix(u.photoDistortion, float(0.001), u.via).add(float(1.0).div(distance))).mul(u.slope.mul(4));
  // the shore: metres from the edge (package x east, y north = -world z)
  const suv = vec2(positionWorld.x.sub(shore.west).div(shore.east - shore.west), positionWorld.z.negate().sub(shore.south).div(shore.north - shore.south));
  const toShore = texture(shore.texture, suv).r.mul(30);
  material.colorNode = Fn(() => {
    const mirror = reflector({ resolutionScale: 0.5, depth: true } as never);
    // No reflections inside a reflection: inside another level's render this one keeps its last texture. Set on the
    // node rather than passed as `bounces: false`, which would also update it once a frame rather than once a render,
    // and a capture's frames, its class pass and the live view render from different cameras in one frame.
    (mirror.reflector as unknown as { bounces: boolean }).bounces = false;
    register(mirror.reflector as unknown as MirrorBase);
    mirror.uvNode = mirror.uvNode!.add(distortion);
    adopt(mirror.target);
    // the reflection streaked down the image by the slope (5 taps along its vertical, one way: the other reached past
    // the shoreline into the reflection's empty texels, a white band along the shore), none on a mirror
    const blur = u.slope.mul(BLUR_SIGN * 0.05).div(max(distance.div(400), 1));
    // the photo look's gain on each tap by what it shows: the mirrored sky (its depth cleared) darkened far more than
    // the mirrored shore (one gain for the 5 taps by the centre's depth left a bright seam along the shore's image)
    const depth = (mirror as unknown as { getDepthNode: () => THREE.TextureNode }).getDepthNode();
    const tap = (k: number): { rgb: Vec3; photo: Vec3 } => {
      const m = k ? reflector({ reflector: mirror.reflector } as never) : mirror; // (the same render: three's getDepthNode does this)
      const uv = k ? mirror.uvNode!.add(vec2(0, blur.mul(k))) : mirror.uvNode!;
      if (k) m.uvNode = uv;
      // (a texel that blends the sky into the shore's edge is bright: by its brightness too, or the edge shone)
      const sky = (k ? depth.sample(uv) : depth).r.greaterThanEqual(0.99999);
      const bright = smoothstep(0.8, 2, dot(m.rgb, vec3(0.2126, 0.7152, 0.0722)));
      return { rgb: m.rgb as unknown as Vec3, photo: m.rgb.mul(sky.select(u.photoSkyGain, mix(u.photoGain, u.photoSkyGain, bright))) as unknown as Vec3 };
    };
    const taps = [tap(0), tap(1), tap(2), tap(3), tap(4)], weights = [0.3, 0.25, 0.2, 0.15, 0.1];
    const sum = (part: 'rgb' | 'photo'): Vec3 => taps.reduce((acc: Vec3 | null, t, i) => (acc ? acc.add(t[part].mul(weights[i])) : t[part].mul(weights[i])), null) as Vec3;
    // out of the budget (`on` 0): the horizon probe in the mirrored direction (the mirror's taps still sampled, their
    // texture left as it was, and not used); for the photo look's gains its texels as bright as the sky's capture
    // there are sky, the darker ones the far shore (as the mirror's depth tells them apart)
    const skyward = reflect(eyeDirection.negate(), surfaceNormal).toVar();
    const awayDir = vec3(skyward.x, max(skyward.y, 0.002), skyward.z).normalize();
    const farRgb = cubeTexture(horizon, awayDir).rgb;
    const luma = (c: Vec3) => dot(c, vec3(0.2126, 0.7152, 0.0722));
    const skyness = smoothstep(0.45, 0.8, luma(farRgb as unknown as Vec3).div(max(luma(cubeTexture(skyCube, awayDir).level(float(1)).rgb as unknown as Vec3), 1e-4)));
    const farPhoto = farRgb.mul(mix(u.photoGain, u.photoSkyGain, skyness));
    const reflected = mix(farRgb as unknown as Vec3, sum('rgb'), on);
    const theta = max(dot(eyeDirection, surfaceNormal), 0.0);
    const rf0 = float(0.02);
    const reflectance = mul(pow(float(1.0).sub(theta), 5.0), float(1.0).sub(rf0)).add(rf0);
    const scatter = waterC.mul(max(0.0, dot(surfaceNormal, eyeDirection)));
    const base: Vec3 = diffuseLight.mul(mix(u.photoDiffuse, float(0.3), u.via)).add(scatter.mul(mix(u.photoScatter, float(1), u.via)));
    // the VIA renders: the mirror darkened toward slate blue
    const slate = vec3(0.16, 0.2, 0.25);
    const photo = mix(farPhoto as unknown as Vec3, sum('photo'), on).add(u.photoOffset);
    const mirrored = mix(photo, mix(reflected.mul(0.78), slate.mul(dot(reflected, vec3(0.3, 0.59, 0.11)).mul(1.4)), 0.3), u.via);
    const colour = base.mul(float(1).sub(reflectance)).add(mirrored.add(specularLight).mul(reflectance)).toVar();
    // the shore: darker within a few metres (shallow water over a dark bed), in the VIA look a thin tan band at the edge
    const nearShore = float(1).sub(smoothstep(0, 6, toShore));
    colour.assign(colour.mul(mix(float(1), float(0.72), nearShore)));
    const tan = vec3(0.42, 0.35, 0.25).mul(sunC.mul(max(sunDirection.y, 0.2)).mul(0.35).add(0.25));
    colour.assign(mix(colour, tan, float(1).sub(smoothstep(0.6, 2.2, toShore)).mul(u.via)));
    return colour;
  })();
  return material;
}
