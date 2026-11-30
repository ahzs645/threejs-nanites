// A bake into render targets in fewer GPU passes, the same texels: the stand's impostor atlas (pgmaps-scene.ts) and
// the far forest's patch atlas (stand-patches.ts). Both bakes render one tile at a time into big atlases, and two
// things each of those renders did are done once here:
//   - three.js makes a render target's mipmaps at the end of every render into it (WebGPUBackend.finishRender): a
//     chain of the whole atlas per tile. The targets' textures are made first (with their mip levels), their
//     `generateMipmaps` is off while the tiles are drawn, and one chain is made at the end from the same level 0;
//   - the bakes clear the depth before each tile with `renderer.clearDepth()`, a render pass of its own. The clear is
//     held and done by the tile's own render (its depth attachment's load, the colour kept).
// For the impostor atlas this was 0.4 s and 0.6-1 s of GPU time a build on the Hwy 31 scene (the atlases' bytes and
// coverage scales the same, `&atlasdigest`). `&bake=plain`: the bakes as they were. `releaseBake` then frees what only the
// bake drew with (`&bakememory=keep` keeps it).
import * as THREE from 'three/webgpu';

const params = new URLSearchParams(location.search);
const PLAIN = params.get('bake') === 'plain';
/** `&bakememory=keep`: the bakes' targets as before `withBakeDepth` and `releaseBake` (everything kept). */
const KEEP = params.get('bakememory') === 'keep';

/** Runs `bake` (synchronous renders into `targets`) with one mip chain a target at the end and no depth-clear passes. */
export function leanBake(renderer: THREE.WebGPURenderer, targets: THREE.RenderTarget[], bake: () => void): void {
  if (PLAIN) return bake();
  const was = { target: renderer.getRenderTarget(), colour: renderer.getClearColor(new THREE.Color()), alpha: renderer.getClearAlpha() };
  renderer.setClearColor(0x000000, 0);
  for (const t of targets) {
    renderer.setRenderTarget(t);
    renderer.clear(); // (makes the target's textures; the bake clears them again)
  }
  renderer.setRenderTarget(was.target);
  renderer.setClearColor(was.colour, was.alpha);
  const mipped = targets.filter((t) => t.texture.generateMipmaps);
  for (const t of mipped) t.texture.generateMipmaps = false;
  // (the renderer's own methods, put back after: `delete` uncovers the class's)
  const own = renderer as unknown as { clearDepth?: () => void; render?: (scene: THREE.Object3D, camera: THREE.Camera) => unknown };
  const render = renderer.render.bind(renderer) as (scene: THREE.Object3D, camera: THREE.Camera) => unknown;
  let depthDue = false;
  own.clearDepth = () => {
    depthDue = true;
  };
  own.render = (scene, camera) => {
    if (!depthDue) return render(scene, camera);
    depthDue = false;
    const auto = [renderer.autoClear, renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil];
    (renderer.autoClear = true), (renderer.autoClearColor = false), (renderer.autoClearDepth = true), (renderer.autoClearStencil = false);
    try {
      return render(scene, camera);
    } finally {
      [renderer.autoClear, renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil] = auto;
    }
  };
  try {
    bake();
  } finally {
    delete own.clearDepth;
    delete own.render;
    const backend = renderer.backend as unknown as { generateMipmaps: (texture: THREE.Texture) => void };
    for (const t of mipped) {
      t.texture.generateMipmaps = true;
      backend.generateMipmaps(t.texture);
    }
  }
}

/** Bytes a texel of the formats the bakes use (a depth24plus counted as 4). */
const TEXEL_BYTES: Record<string, number> = { rgba16float: 8, rgba8unorm: 4, 'rgba8unorm-srgb': 4, depth24plus: 4, 'depth24plus-stencil8': 4, depth32float: 4, depth16unorm: 2 };

/**
 * Gives an atlas's render targets an explicit depth texture before its bake, so `releaseBake` can free it after.
 * (The same format and sample count three.js would make for `depthBuffer: true`: the same pipelines.)
 */
export function withBakeDepth(...targets: THREE.RenderTarget[]): void {
  if (KEEP) return;
  for (const t of targets) if (!t.depthTexture) t.depthTexture = new THREE.DepthTexture(t.width, t.height);
}

/**
 * After a bake (and its readbacks): frees what only the bake drew with, the targets' multisampled colour and their
 * depth, and keeps the resolved, mipmapped colour the impostors and patches sample. A stand's impostor atlas is two
 * 8192 x 3584-4096 half-float targets at 4 samples: per target about 0.9-1.1 GB of multisampled colour and 0.45-0.5 GB
 * of multisampled depth next to its 0.3 GB of resolved colour and mips, and the live and a final stand's atlases are
 * held at once through a final capture. The targets are never drawn into again (a new bake makes a new atlas).
 * Returns the bytes freed (as the textures were described: what the driver holds may differ).
 */
export function releaseBake(renderer: THREE.WebGPURenderer, targets: THREE.RenderTarget[]): number {
  if (KEEP) return 0;
  const backend = renderer.backend as unknown as { get: (o: object) => { msaaTexture?: GPUTexture; texture?: GPUTexture } };
  const size = (g: GPUTexture): number => g.width * g.height * g.depthOrArrayLayers * g.sampleCount * (TEXEL_BYTES[g.format] ?? 4);
  let freed = 0;
  for (const t of targets) {
    for (const tex of t.textures) {
      const data = backend.get(tex);
      if (!data.msaaTexture) continue;
      freed += size(data.msaaTexture);
      data.msaaTexture.destroy();
      delete data.msaaTexture;
    }
    const depth = t.depthTexture;
    if (depth) {
      const g = backend.get(depth).texture;
      if (g) freed += size(g);
      depth.dispose();
    }
  }
  return freed;
}
