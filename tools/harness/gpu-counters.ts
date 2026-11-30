// Page-side GPU counters and a stand-in canvas, installed before the page's scripts (page.addInitScript):
//   - `window.__gpuCounters`: render and compute passes begun, queue submits, pipelines made, the bytes of the textures alive
//     (`live`, `peak`, `made`: width x height x layers x samples x texel, mip levels counted; as described to WebGPU,
//     not what a driver holds). Work counts and bytes are real anywhere, GPU times only on a GPU.
//   - `offscreenCanvas`: the WebGPU canvas draws into a plain texture that is never shown. For browsers that cannot
//     make a canvas swap chain (SwiftShader without a surface: `Could not find SharedImageBackingFactory ...
//     WebgpuSwapChainTexture`, then every onSubmittedWorkDone rejects with "A valid external Instance reference no
//     longer exists"). Nothing that is measured reads the canvas.
// Both are plain functions: Playwright sends their source, so they may use nothing outside themselves.

export function gpuCounters(): void {
  const texel: Record<string, number> = {
    rgba16float: 8, rgba8unorm: 4, 'rgba8unorm-srgb': 4, bgra8unorm: 4, depth24plus: 4, 'depth24plus-stencil8': 4, depth32float: 4,
    r32float: 4, rgba32float: 16, r16float: 2, rg16float: 4, r8unorm: 1, rg8unorm: 2, rgba32uint: 16, r32uint: 4,
  };
  const c = { render: 0, compute: 0, submits: 0, live: 0, peak: 0, made: 0, renderPipelines: 0, computePipelines: 0 };
  (window as unknown as { __gpuCounters: typeof c }).__gpuCounters = c;
  const bytes = new WeakMap<GPUTexture, number>();
  const E = GPUCommandEncoder.prototype, beginRender = E.beginRenderPass, beginCompute = E.beginComputePass;
  E.beginRenderPass = function (this: GPUCommandEncoder, d: GPURenderPassDescriptor) { c.render++; return beginRender.call(this, d); };
  E.beginComputePass = function (this: GPUCommandEncoder, d?: GPUComputePassDescriptor) { c.compute++; return beginCompute.call(this, d); };
  const Q = GPUQueue.prototype, submit = Q.submit;
  Q.submit = function (this: GPUQueue, b: Iterable<GPUCommandBuffer>) { c.submits++; return submit.call(this, b); };
  const D = GPUDevice.prototype, create = D.createTexture, T = GPUTexture.prototype, destroy = T.destroy;
  // (pipelines made, at once or async: what a build compiles)
  for (const [name, key] of [['createRenderPipeline', 'renderPipelines'], ['createRenderPipelineAsync', 'renderPipelines'], ['createComputePipeline', 'computePipelines'], ['createComputePipelineAsync', 'computePipelines']] as const) {
    const made = (D as unknown as Record<string, (...a: unknown[]) => unknown>)[name];
    (D as unknown as Record<string, (...a: unknown[]) => unknown>)[name] = function (this: GPUDevice, ...a: unknown[]) {
      c[key]++;
      return made.apply(this, a);
    };
  }
  D.createTexture = function (this: GPUDevice, d: GPUTextureDescriptor) {
    const t = create.call(this, d);
    const s = d.size as unknown as number[] | GPUExtent3DDict;
    const [w, h, layers] = Array.isArray(s) ? [s[0], s[1] ?? 1, s[2] ?? 1] : [s.width, s.height ?? 1, s.depthOrArrayLayers ?? 1];
    let texels = 0;
    for (let l = 0; l < (d.mipLevelCount ?? 1); l++) texels += Math.max(1, w >> l) * Math.max(1, h >> l);
    const b = texels * layers * (d.sampleCount ?? 1) * (texel[d.format] ?? 4);
    bytes.set(t, b);
    c.live += b, c.made += b, c.peak = Math.max(c.peak, c.live);
    return t;
  };
  T.destroy = function (this: GPUTexture) {
    const b = bytes.get(this);
    if (b) (c.live -= b), bytes.delete(this);
    return destroy.call(this);
  };
}

export function offscreenCanvas(): void {
  const state = new WeakMap<GPUCanvasContext, { c: GPUCanvasConfiguration; tex: GPUTexture | null }>();
  const P = GPUCanvasContext.prototype;
  P.configure = function (this: GPUCanvasContext, c: GPUCanvasConfiguration) {
    state.get(this)?.tex?.destroy();
    state.set(this, { c, tex: null });
  };
  P.unconfigure = function (this: GPUCanvasContext) {
    state.get(this)?.tex?.destroy();
    state.delete(this);
  };
  P.getConfiguration = function (this: GPUCanvasContext) {
    return (state.get(this)?.c ?? null) as ReturnType<GPUCanvasContext['getConfiguration']>;
  };
  P.getCurrentTexture = function (this: GPUCanvasContext) {
    const s = state.get(this)!, w = this.canvas.width, h = this.canvas.height;
    if (!s.tex || s.tex.width !== w || s.tex.height !== h) {
      s.tex?.destroy();
      s.tex = s.c.device.createTexture({ size: [w, h], format: s.c.format, usage: (s.c.usage ?? GPUTextureUsage.RENDER_ATTACHMENT) | GPUTextureUsage.COPY_SRC });
    }
    return s.tex;
  };
}
