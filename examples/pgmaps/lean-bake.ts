// A bake into render targets in fewer GPU passes, the same texels: the stand's impostor atlas (pgmaps-scene.ts) and
// the far forest's patch atlas (stand-patches.ts). Both bakes render one tile at a time into big atlases, and two
// things each of those renders did are done once here:
//   - three.js makes a render target's mipmaps at the end of every render into it (WebGPUBackend.finishRender): a
//     chain of the whole atlas per tile. The targets' textures are made first (with their mip levels), their
//     `generateMipmaps` is off while the tiles are drawn, and one chain is made at the end from the same level 0;
//   - the bakes clear the depth before each tile with `renderer.clearDepth()`, a render pass of its own. The clear is
//     held and done by the tile's own render (its depth attachment's load, the colour kept).
// For the impostor atlas this was 0.4 s and 0.6-1 s of GPU time a build on the Hwy 31 scene (the atlases' bytes and
// coverage scales the same, `&atlasdigest`). `&bake=plain`: the bakes as they were.
import * as THREE from 'three/webgpu';

const PLAIN = new URLSearchParams(location.search).get('bake') === 'plain';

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
