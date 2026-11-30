// --pgmapsbench=<package.json | synthetic[:near,km,species]>: the PGMaps scene page (examples/pgmaps-scene.html) timed
// as PGMaps drives it, without PGMaps. Each run in --pgmapsruns (default build) prints and saves
// tools/out/pgmaps-<run>.json (and the captures' PNGs):
//   build     the package built once: window.pgmaps.timing's stages (cover, masks, tree growth, bakes, far forest,
//             precompile, first frame), the GPU counters (passes, texture bytes; gpu-counters.ts)
//   capture   then an active capture of the package's view (960 x 540, --pgmapsframes=8 renders): its stages
//   final     then a final capture with a synthetic real-density stand (2 km, 300 stems/ha, 2 samples)
//   relive    a live (tile-streamed) package, a capture's package, the live package again (a new generation): seconds
//             from each post to its next frame (the live view kept across the capture, or rebuilt with keeplive=0)
//   cache     two page loads in one browser profile: the tree types' growth cold and from the IndexedDB cache
// With --swiftshader (no GPU here) every GPU time is SwiftShader's: compare stages, counts, bytes and images, not ms.
import { chromium, type Page } from 'playwright-core';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { gpuCounters, offscreenCanvas } from './gpu-counters.ts';
import { syntheticOptions, syntheticPackage } from './pgmaps-synthetic.ts';
import { browserArgs, browserPath } from './browser.ts';
import { at } from './status.ts';

type Pkg = Record<string, unknown> & { camera: { position: number[] }; liveTreeTiles?: unknown; createdAt?: string };
export interface BenchOptions {
  width: number; height: number; query: string; swiftshader: boolean; runs: string[]; frames: number;
  /** A capture request (or `{ request, environment }`, as a frozen PGMaps capture holds them) in place of the view's own. */
  request: string | null;
  /** Its frames' sizes scaled (SwiftShader: 0.5 keeps a run in minutes). */
  scale: number;
  /** Expressions run in the page before each capture (one capture each, pgmaps-<run>@<k>-<frame>.png): no rebuild between. */
  variants: string[] | null;
}

const TYPED: Record<string, { BYTES_PER_ELEMENT: number; new (b: ArrayBuffer): ArrayLike<number> }> = { Float64Array, Float32Array, Uint8Array, Uint8ClampedArray, Int32Array, Uint32Array, Uint16Array, Int16Array, Int8Array };
/** A frozen file: JSON, gzipped or not; typed arrays saved as { type, base64 } (the Drive's replay kit) back to plain arrays (NaN: null). */
function readFrozen(file: string): Record<string, unknown> {
  const bytes = readFileSync(file);
  const revive = (_k: string, v: unknown): unknown => {
    const o = v as { type?: unknown; base64?: unknown } | null;
    if (!o || typeof o !== 'object' || typeof o.type !== 'string' || typeof o.base64 !== 'string' || !TYPED[o.type]) return v;
    const b = Buffer.from(o.base64, 'base64');
    return Array.from(new TYPED[o.type](b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), (x) => (Number.isNaN(x) ? null : x));
  };
  return JSON.parse((file.endsWith('.gz') ? gunzipSync(bytes) : bytes).toString('utf8'), revive) as Record<string, unknown>;
}
/** A package: synthetic, a package's JSON, or a replay kit's `{ scene, request, environment }` (its scene). */
const loadPackage = (spec: string): Pkg => {
  if (spec.startsWith('synthetic')) return syntheticPackage(syntheticOptions(spec)) as Pkg;
  const raw = readFrozen(spec);
  return (raw.scene ?? raw) as Pkg;
};

/** Serves `packages` (name -> package) at /pgmaps-bench/<name>.json and installs the counters (and the stand-in canvas). */
async function prepare(page: Page, packages: Record<string, Pkg>, swiftshader: boolean): Promise<void> {
  await page.addInitScript(gpuCounters);
  if (swiftshader) await page.addInitScript(offscreenCanvas);
  const bodies = Object.fromEntries(Object.entries(packages).map(([k, v]) => [k, JSON.stringify(v)]));
  await page.route((u) => u.pathname.startsWith('/pgmaps-bench/'), (r) => {
    const name = new URL(r.request().url()).pathname.slice('/pgmaps-bench/'.length, -'.json'.length);
    return bodies[name] ? r.fulfill({ body: bodies[name], contentType: 'application/json' }) : r.fulfill({ status: 404 });
  });
}

const pageUrl = (url: string, scene: string, query: string): string => `${url.replace(/\/$/, '')}/examples/pgmaps-scene.html?scene=/pgmaps-bench/${scene}.json${query ? `&${query}` : ''}`;
/** The drawing at eye x has drawn more than `after` frames (or the page failed). */
const drawnAt = (page: Page, x: number, after: number) => page.waitForFunction(([x, after]) => {
  const p = (window as unknown as { pgmaps?: { error?: string; frames: number; camera?: { position: { x: number } } } }).pgmaps;
  return !!p?.error || (!!p?.camera && Math.abs(p.camera.position.x - x) < 1e-6 && p.frames > after);
}, [x, after] as const, { timeout: 0, polling: 250 });
const post = (page: Page, name: string) => page.evaluate(async (n) => postMessage({ type: 'pgmaps-scene', scene: await (await fetch(`/pgmaps-bench/${n}.json`)).json() }, '*'), name);
const state = (page: Page) => page.evaluate(() => {
  const p = (window as unknown as { pgmaps: Record<string, unknown> & { timing: unknown } }).pgmaps;
  return { error: p.error ?? null, timing: p.timing, counters: (window as unknown as { __gpuCounters: unknown }).__gpuCounters };
});

/** The package's own view as a capture request: one 960 x 540 frame at 60 degrees across (as &captureTest). */
const captureRequest = (page: Page, final: { radius: number; perHa: number; samples: number } | null) => page.evaluate((final) => {
  const p = (window as unknown as { pgmaps: { camera: { position: { x: number; y: number; z: number }; getWorldDirection: (v: unknown) => { x: number; z: number } } & { position: { constructor: new () => unknown } }; syntheticStand: (r: unknown, perHa: number) => unknown } }).pgmaps;
  const e = p.camera.position, d = p.camera.getWorldDirection(new p.camera.position.constructor());
  const width = 960, height = 540, hfov = 60, position = [e.x, -e.z, e.y];
  const frames = [{ bearingDegrees: (Math.atan2(d.x, -d.z) * 180 / Math.PI + 360) % 360, pitchDegrees: 0, horizontalFovDegrees: hfov, verticalFovDegrees: (2 * Math.atan(Math.tan((hfov * Math.PI) / 360) * (height / width)) * 180) / Math.PI, width, height }];
  return {
    type: 'pgmaps-capture', id: `bench-${Date.now().toString(36)}`, position, frames,
    classes: { terrain: [96, 96, 96], layers: [], vegetation: [255, 255, 255], water: [255, 128, 0] },
    ...(final ? { quality: 'final', samples: final.samples, canopyCutoffPx: 4, stand: p.syntheticStand({ position, frames }, final.perHa) } : {}),
  };
}, final);

/** A frozen request's frames scaled, its stand dropped unless `final`; its environment, if it came with one. */
function givenRequest(file: string, scale: number, final: boolean): { request: Record<string, unknown>; environment: unknown } {
  const raw = readFrozen(file) as { request?: Record<string, unknown>; environment?: unknown } & Record<string, unknown>;
  const request = { ...(raw.request ?? raw) } as Record<string, unknown> & { frames: Array<{ width: number; height: number }>; stand?: unknown; quality?: unknown };
  request.frames = request.frames.map((f) => ({ ...f, width: Math.round(f.width * scale), height: Math.round(f.height * scale) }));
  if (!final) (delete request.stand, delete request.quality);
  delete request.timeLeftMs; // (a recorded caller's deadline: long past by the time the bench draws it)
  request.id = `bench-${Date.now().toString(36)}`;
  return { request, environment: raw.environment ?? null };
}

/** Runs a capture in the page; returns its reply's numbers and each frame's picture as PNG bytes. */
async function capture(page: Page, request: unknown): Promise<{ result: Record<string, unknown>; pngs: Buffer[]; depths: Buffer[]; screened: Buffer[] }> {
  const r = await page.evaluate(async (request) => {
    const p = (window as unknown as { pgmaps: { capture: (r: unknown) => Promise<{ frames: Array<{ image: Blob }>; timings: unknown; final: unknown }>; timing: unknown } }).pgmaps;
    const t = performance.now();
    const reply = await p.capture(request) as unknown as { frames: Array<{ image: Blob; depth: Float32Array; screened: Uint8ClampedArray }>; timings: unknown; final: unknown };
    const b64 = (bytes: Uint8Array): string => {
      let b = '';
      for (let i = 0; i < bytes.length; i += 0x8000) b += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      return btoa(b);
    };
    const pngs: string[] = [], depths: string[] = [], screened: string[] = [];
    for (const f of reply.frames) {
      pngs.push(b64(new Uint8Array(await f.image.arrayBuffer())));
      depths.push(b64(new Uint8Array(f.depth.buffer, f.depth.byteOffset, f.depth.byteLength)));
      screened.push(b64(new Uint8Array(f.screened.buffer, f.screened.byteOffset, f.screened.byteLength)));
    }
    return { ms: Math.round(performance.now() - t), timings: reply.timings, final: reply.final, timing: p.timing, counters: (window as unknown as { __gpuCounters: unknown }).__gpuCounters, pngs, depths, screened };
  }, request);
  const { pngs, depths, screened, ...result } = r;
  const buf = (list: string[]): Buffer[] => list.map((p) => Buffer.from(p, 'base64'));
  return { result, pngs: buf(pngs), depths: buf(depths), screened: buf(screened) };
}

export async function runPgmapsBench(url: string, spec: string, o: BenchOptions, outDir: string, root: string): Promise<void> {
  const pkg = loadPackage(spec);
  const save = (name: string, value: unknown): void => {
    writeFileSync(join(outDir, `pgmaps-${name}.json`), JSON.stringify(value, null, 2));
    console.log(`pgmaps ${name}:`, JSON.stringify(value, null, 1));
  };
  const launch = { headless: true, executablePath: browserPath(), args: browserArgs(o.swiftshader) };
  const query = [o.query, `captureFrames=${o.frames}`].filter(Boolean).join('&');
  const x0 = pkg.camera.position[0];
  for (const run of o.runs) {
    at(`pgmaps ${run}`);
    if (run === 'cache') {
      const dir = join(root, 'tools', 'tmp', 'pgmaps-cache-profile');
      rmSync(dir, { recursive: true, force: true });
      const ctx = await chromium.launchPersistentContext(dir, { ...launch, viewport: { width: o.width, height: o.height } });
      const page = ctx.pages()[0] ?? (await ctx.newPage());
      await prepare(page, { pkg }, o.swiftshader);
      const visits: unknown[] = [];
      for (const visit of ['cold', 'warm']) {
        const t = Date.now();
        await page.goto(pageUrl(url, 'pkg', query), { waitUntil: 'commit', timeout: 0 });
        await page.waitForFunction(() => (window as unknown as { pgmaps?: { timing?: { build?: { farForest?: number } }; error?: string } }).pgmaps?.timing?.build?.farForest !== undefined, undefined, { timeout: 0, polling: 500 });
        await page.waitForTimeout(3000); // (the cache's writes)
        const trees = await page.evaluate(() => (window as unknown as { pgmapsTrees: { stats: () => Promise<unknown> } }).pgmapsTrees.stats());
        visits.push({ visit, seconds: (Date.now() - t) / 1000, trees, ...(await state(page)) });
      }
      save(run, visits);
      await ctx.close();
      continue;
    }
    const browser = await chromium.launch(launch);
    const page = await browser.newPage({ viewport: { width: o.width, height: o.height } });
    page.on('pageerror', (e) => console.log('  [pageerror]', e.message));
    if (run === 'relive') {
      const live = (generation: number): Pkg => ({ ...pkg, createdAt: `2026-12-0${generation}T00:00:00.000Z`, liveTreeTiles: { generation, size: 250 } });
      const camera = { ...pkg.camera, position: [x0 + 30, ...pkg.camera.position.slice(1)] };
      await prepare(page, { live1: live(1), live2: live(2), capture: { ...pkg, camera } }, o.swiftshader);
      const t0 = Date.now();
      await page.goto(pageUrl(url, 'live1', query), { waitUntil: 'commit', timeout: 0 });
      await drawnAt(page, x0, 2);
      const out: Record<string, unknown> = { live1: (Date.now() - t0) / 1000 };
      let t = Date.now();
      await post(page, 'capture');
      await drawnAt(page, x0 + 30, 2);
      out.capture = (Date.now() - t) / 1000;
      t = Date.now();
      await post(page, 'live2');
      await page.waitForFunction((x) => {
        const p = (window as unknown as { pgmaps?: { error?: string; frames: number; resumed?: number; camera?: { position: { x: number } } } }).pgmaps;
        return !!p?.error || (!!p?.camera && Math.abs(p.camera.position.x - x) < 1e-6 && ((p.resumed ?? 0) > 0 || p.frames > 2));
      }, x0, { timeout: 0, polling: 250 });
      const f = await page.evaluate(() => (window as unknown as { pgmaps: { frames: number } }).pgmaps.frames);
      await page.waitForFunction((f) => (window as unknown as { pgmaps: { frames: number } }).pgmaps.frames > f, f, { timeout: 0, polling: 100 });
      out.live2 = (Date.now() - t) / 1000;
      save(run, { ...out, ...(await state(page)), resumed: await page.evaluate(() => (window as unknown as { pgmaps: { resumed?: number } }).pgmaps.resumed ?? 0) });
    } else {
      await prepare(page, { pkg }, o.swiftshader);
      const t0 = Date.now();
      await page.goto(pageUrl(url, 'pkg', run === 'final' ? `${query}&standRadius=2000` : query), { waitUntil: 'commit', timeout: 0 });
      await drawnAt(page, x0, run === 'build' ? 1 : 10);
      const built = { seconds: (Date.now() - t0) / 1000, ...(await state(page)) };
      if (built.error) throw new Error(`the package did not build: ${String(built.error)}`);
      if (run === 'build') save(run, built);
      else {
        const final = run === 'final' ? { radius: 2000, perHa: 300, samples: 2 } : null;
        const given = o.request ? givenRequest(o.request, o.scale, run === 'final') : null;
        if (given?.environment) await page.evaluate((e) => postMessage({ ...(e as object), type: 'pgmaps-environment' }, '*'), given.environment);
        const results: unknown[] = [];
        for (const [k, variant] of (o.variants ?? [null]).entries()) {
          if (variant) await page.evaluate(async (src) => await (0, eval)(src), variant);
          const { result, pngs, depths, screened } = await capture(page, given ? { ...given.request, id: `bench-${k}` } : await captureRequest(page, final));
          mkdirSync(outDir, { recursive: true });
          // (each frame's picture, its linear depth in metres (float32, 0 sky) and screened class pass (RGBA): bands.ts)
          const name = (i: number, ext: string): string => join(outDir, `pgmaps-${run}${o.variants ? `@${k}` : ''}-${i}.${ext}`);
          pngs.forEach((png, i) => (writeFileSync(name(i, 'png'), png), writeFileSync(name(i, 'depth.f32'), depths[i]), writeFileSync(name(i, 'screened.rgba'), screened[i])));
          results.push({ variant, ...result });
        }
        save(run, { built: built.seconds, captures: results });
      }
    }
    await browser.close();
  }
}
