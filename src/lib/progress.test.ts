import assert from 'node:assert/strict'
import { test } from 'node:test'
import { badgesFor, daily, dayOf, longestStreak, mergeProgress, rankFor, streak, totalXp } from './progress.ts'

test('merge keeps everything and the earliest solve', () => {
  assert.deepEqual(
    mergeProgress({ a: '2026-01-02T00:00:00Z', b: '2026-01-01T00:00:00Z' }, { a: '2026-01-01T00:00:00Z', c: '2026-01-03T00:00:00Z' }),
    { a: '2026-01-01T00:00:00Z', b: '2026-01-01T00:00:00Z', c: '2026-01-03T00:00:00Z' },
  )
})

test('xp ignores challenges that no longer exist', () => {
  const at = '2026-01-01T00:00:00Z'
  assert.equal(totalXp({ a: at, b: at, gone: at }, { a: 'easy', b: 'hard' }), 70)
})

test('rank boundaries', () => {
  assert.deepEqual(rankFor(0), { rank: 1, current: 0, needed: 100 })
  assert.deepEqual(rankFor(99), { rank: 1, current: 99, needed: 100 })
  assert.deepEqual(rankFor(100), { rank: 2, current: 0, needed: 200 })
  assert.deepEqual(rankFor(300), { rank: 3, current: 0, needed: 300 })
  assert.equal(rankFor(1e6).rank, 7)
})

test('streak counts consecutive days and allows today to be pending', () => {
  const at = (iso: string) => new Date(iso)
  const days = ['2026-01-01T23:00:00Z', '2026-01-02T01:00:00Z', '2026-01-02T05:00:00Z'].map(iso => dayOf(Date.parse(iso)))
  assert.equal(streak(days, at('2026-01-02T10:00:00Z')), 2)
  assert.equal(streak(days, at('2026-01-03T10:00:00Z')), 2)
  assert.equal(streak(days, at('2026-01-04T10:00:00Z')), 0)
  assert.equal(streak([], at('2026-01-04T10:00:00Z')), 0)
})

test('the challenge of the day visits the whole list before repeating', () => {
  for (const n of [1, 78, 100, 190]) {
    const list = Array.from({ length: n }, (_, i) => i)
    assert.equal(new Set(list.map(day => daily(list, 20000 + day))).size, n)
  }
})

test('longest streak finds the best run', () => {
  assert.equal(longestStreak([]), 0)
  assert.equal(longestStreak([9, 1, 2, 3, 7, 8, 2]), 3)
})

test('badges follow from progress', () => {
  const item = (slug: string, solution = true) => ({ slug, level: 'easy' as const, solution, skills: ['infer'] })
  const list = [item('a'), item('b'), item('new', false)]
  const at = '2026-01-01T00:00:00Z'
  assert.deepEqual([...badgesFor({}, [], list)], [])
  assert.deepEqual([...badgesFor({ a: at }, [], list)], ['first', 'allskills'])
  assert.deepEqual([...badgesFor({ a: at, b: at }, [], list)], ['first', 'easy', 'allskills', 'summit'])
  assert.deepEqual([...badgesFor({ new: at, gone: at }, [1, 2, 3, 4, 5, 6, 7], list)], ['first', 'allskills', 'week', 'explorer'])
})
