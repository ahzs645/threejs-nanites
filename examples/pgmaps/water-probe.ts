// The water's horizon probe: a small cube capture of the scene from the eye without the stand and the water (ground,
// far forest, sky), what a level out of the reflection budget reflects (water.ts, water-budget.ts). A far or small pond
// mirrors the far hills and the sky beyond it; from the eye the same directions show nearly the same far hills (the
// eye stands a pond's own distance off, small beside theirs), so one capture serves every pond. The stand is left
// out so that a stem by the road does not stand in for a far shore. The live view draws a face a frame once the eye
// has moved; a capture draws all six for its camera before its first frame.
import * as THREE from 'three/webgpu';

/** Faces 256 px (0.35 degrees a texel; half-float colour, 3 MB), redrawn once the eye has moved this far (m). */
const PROBE_SIZE = 256, PROBE_MOVE = 20;

export interface HorizonProbe {
  texture: THREE.CubeTexture;
  /**
   * Brings the capture up to `eye`: all faces now (`now`, a capture's camera), else one face a call while it is
   * behind (the live view); nothing while it is current. `hide` draws with the stand and the water hidden.
   */
  update: (renderer: THREE.WebGPURenderer, scene: THREE.Scene, eye: THREE.Vector3, now: boolean, hide: (draw: () => void) => void) => void;
  /** Redraw on the next update (the environment changed). */
  invalidate: () => void;
}

export function createHorizonProbe(): HorizonProbe {
  const target = new THREE.CubeRenderTarget(PROBE_SIZE, { type: THREE.HalfFloatType, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const cube = new THREE.CubeCamera(0.5, 60000, target);
  const at = new THREE.Vector3(Infinity, 0, 0);
  /** The faces still to draw for `at` (live: one a call), and whether every face has been drawn once. */
  let pending: number[] = [], filled = false;
  const face = (renderer: THREE.WebGPURenderer, scene: THREE.Scene, k: number): void => {
    const previous = renderer.getRenderTarget(), previousFace = renderer.getActiveCubeFace(), previousLevel = renderer.getActiveMipmapLevel();
    renderer.setRenderTarget(target, k);
    renderer.render(scene, cube.children[k] as THREE.Camera);
    renderer.setRenderTarget(previous, previousFace, previousLevel);
  };
  return {
    texture: target.texture as unknown as THREE.CubeTexture,
    invalidate: () => { at.set(Infinity, 0, 0); },
    update: (renderer, scene, eye, now, hide) => {
      if (at.distanceTo(eye) > (now ? 1 : PROBE_MOVE)) {
        at.copy(eye);
        pending = [0, 1, 2, 3, 4, 5];
      }
      if (!pending.length) return;
      cube.position.copy(at);
      cube.updateMatrixWorld();
      if (cube.coordinateSystem !== renderer.coordinateSystem) {
        cube.coordinateSystem = renderer.coordinateSystem;
        cube.updateCoordinateSystem();
      }
      // (live, before the first fill: all six, or the water reads an empty cube for five frames)
      const faces = now || !filled ? pending.splice(0) : pending.splice(0, 1);
      hide(() => { for (const k of faces) face(renderer, scene, k); });
      if (!pending.length) filled = true;
    },
  };
}
