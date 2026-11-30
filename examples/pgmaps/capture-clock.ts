// A capture's clock, free of three.js and the DOM (`node --test examples/pgmaps/capture-clock.test.ts`): the frames
// it keeps on the GPU, each stage's watchdog, and the samples a caller's deadline leaves room for.
//
// A capture used to wait for the GPU to go idle after every render (`onSubmittedWorkDone`), or 2 s, whichever came
// first: the CPU never encoded a frame while the GPU drew the one before, and on a GPU slower than 2 s a frame the
// timeout let renders pile up without bound. A final render once hung for 15 minutes (PGMaps' batch limit) with nothing
// saying where. Now at most MAX_IN_FLIGHT frames are on the GPU, every wait has a stage and a limit, and a request that
// says how long its caller still waits (`timeLeftMs`, PGMaps' `capture-time-left-v1`) gets its samples cut to reply in
// time rather than run past it.

/** Frames a capture keeps submitted and unfinished (the live loop's default, frame-pacing.ts). */
export const MAX_IN_FLIGHT = 2;

/** Each stage's own limit (ms): past it the capture fails, naming the stage. Generous: a slow iGPU at 2400 px. */
export const STAGE_LIMIT_MS = {
  /** The final stand: stems merged, types grown, a second Nanite renderer and its impostor bake. */
  finalStand: 300_000,
  /** One render to finish on the GPU (the oldest of those in flight). */
  frame: 60_000,
  /** A pass read back (picture, flat passes, depth). */
  read: 60_000,
  /** The picture's PNG. */
  encode: 30_000,
} as const;
export type Stage = keyof typeof STAGE_LIMIT_MS;

/** What a capture keeps back for the frames' flat passes, read-backs and the reply, from the caller's deadline (ms). */
export const REPLY_RESERVE_MS = 4_000;
/** ... and per frame still to come after the one sampling now. */
export const RESERVE_PER_FRAME_MS = 3_000;

/** A stage that did not finish in its limit. */
export class StageTimeout extends Error {
  readonly stage: string;
  readonly limitMs: number;
  constructor(stage: string, limitMs: number) {
    super(`The capture's ${stage} stage did not finish in ${Math.round(limitMs / 1000)} s.`);
    this.stage = stage;
    this.limitMs = limitMs;
  }
}

/** `p`, or a StageTimeout once `ms` have passed (the timer cleared either way). */
export function watchdog<T>(p: Promise<T>, stage: string, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new StageTimeout(stage, ms)), ms);
  });
  return Promise.race([p, late]).finally(() => clearTimeout(timer));
}

/** The caller's deadline on this clock (`performance.now()`), from a request's `timeLeftMs` as it arrived; null: none. */
export function replyDeadline(arrivedAt: number, timeLeftMs: unknown): number | null {
  return typeof timeLeftMs === 'number' && Number.isFinite(timeLeftMs) && timeLeftMs > 0 ? arrivedAt + timeLeftMs : null;
}

/** A stage's limit now: its own, or less when the caller's deadline (less the reply's reserve) comes first; at least 1 s. */
export function stageLimit(stage: Stage, now: number, deadline: number | null): number {
  const own = STAGE_LIMIT_MS[stage];
  return deadline === null ? own : Math.max(1_000, Math.min(own, deadline - now - REPLY_RESERVE_MS));
}

/**
 * Whether a frame takes one more sample: always the first; else while the next one, at the mean of those taken so far,
 * ends before the deadline less the reserve for this frame's passes and the frames after it.
 */
export function anotherSample(o: { taken: number; startedAt: number; now: number; deadline: number | null; framesAfter: number }): boolean {
  if (o.taken < 1 || o.deadline === null) return true;
  const each = (o.now - o.startedAt) / o.taken;
  return o.now + each <= o.deadline - REPLY_RESERVE_MS - o.framesAfter * RESERVE_PER_FRAME_MS;
}

/**
 * At most `max` frames on the GPU: `add` a frame's completion as it is submitted, and it waits (under `wait`'s
 * watchdog) for the oldest when there are more; `drain` waits for them all. `done` counts the frames finished.
 */
export class FramesInFlight {
  private queue: Promise<unknown>[] = [];
  private readonly wait: (p: Promise<unknown>) => Promise<unknown>;
  private readonly max: number;
  done = 0;
  constructor(wait: (p: Promise<unknown>) => Promise<unknown>, max = MAX_IN_FLIGHT) {
    this.wait = wait;
    this.max = max;
  }
  get size(): number {
    return this.queue.length;
  }
  async add(finished: Promise<unknown>): Promise<void> {
    this.queue.push(finished);
    while (this.queue.length > this.max) await this.oldest();
  }
  async drain(): Promise<void> {
    while (this.queue.length) await this.oldest();
  }
  private async oldest(): Promise<void> {
    await this.wait(this.queue.shift()!);
    this.done++;
  }
}
