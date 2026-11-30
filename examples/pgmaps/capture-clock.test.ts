import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FramesInFlight, REPLY_RESERVE_MS, RESERVE_PER_FRAME_MS, STAGE_LIMIT_MS, StageTimeout, anotherSample, replyDeadline, stageLimit, watchdog } from './capture-clock.ts'

test('at most two frames on the GPU: the third waits for the first', async () => {
  const resolvers: Array<() => void> = []
  const frame = () => new Promise<void>((resolve) => resolvers.push(resolve))
  const waited: number[] = []
  const q = new FramesInFlight((p) => p.then(() => waited.push(waited.length)))
  await q.add(frame())
  await q.add(frame())
  assert.equal(q.size, 2)
  let third = false
  const adding = q.add(frame()).then(() => (third = true))
  await Promise.resolve()
  assert.equal(third, false) // (the first is still on the GPU)
  resolvers[0]()
  await adding
  assert.equal(third, true)
  assert.equal(q.size, 2)
  assert.equal(q.done, 1)
  resolvers[1](), resolvers[2]()
  await q.drain()
  assert.equal(q.size, 0)
  assert.equal(q.done, 3)
})

test('a stage past its limit fails naming the stage; one in time passes its value', async () => {
  await assert.rejects(watchdog(new Promise(() => {}), 'frame', 20), (e: unknown) => e instanceof StageTimeout && e.stage === 'frame' && /frame stage/.test(e.message))
  assert.equal(await watchdog(Promise.resolve(7), 'read', 20), 7)
  // (a frame that never finishes holds the queue only as long as its watchdog)
  const q = new FramesInFlight((p) => watchdog(p, 'frame', 20), 1)
  await q.add(new Promise(() => {}))
  await assert.rejects(q.add(Promise.resolve()), StageTimeout)
})

test('the caller\'s time left shortens stage limits and cuts samples, never below the first', () => {
  assert.equal(replyDeadline(1000, 5000), 6000)
  assert.equal(replyDeadline(1000, undefined), null)
  assert.equal(replyDeadline(1000, -1), null)
  assert.equal(stageLimit('frame', 0, null), STAGE_LIMIT_MS.frame)
  assert.equal(stageLimit('finalStand', 0, 30_000), 30_000 - REPLY_RESERVE_MS)
  assert.equal(stageLimit('frame', 50_000, 30_000), 1_000) // (past the deadline: a second, then it fails)
  // samples of 1 s each, a deadline at 20 s: the reserve and two frames after this one leave room until 10 s
  const at = (taken: number) => anotherSample({ taken, startedAt: 0, now: taken * 1000, deadline: 20_000, framesAfter: 2 })
  assert.equal(at(0), true)
  const room = 20_000 - REPLY_RESERVE_MS - 2 * RESERVE_PER_FRAME_MS
  assert.equal(at(room / 1000 - 1), true)
  assert.equal(at(room / 1000), false)
  assert.equal(anotherSample({ taken: 100, startedAt: 0, now: 1e9, deadline: null, framesAfter: 0 }), true)
})
