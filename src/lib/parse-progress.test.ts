import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseProgress } from './parse-progress.ts'

const slugs = new Set(['easy-pick', 'easy-if'])
const now = new Date('2026-06-01T00:00:00Z')

test('drops unknown challenges and bad dates, clamps the future', () => {
  assert.deepEqual(
    parseProgress({ progress: { 'easy-pick': '2030-01-01T00:00:00Z', 'easy-if': 'nope', other: '2026-01-01T00:00:00Z' } }, slugs, now),
    { 'easy-pick': now.toISOString() },
  )
})
test('rejects malformed bodies', () => {
  for (const body of [null, 1, {}, { progress: [] }, { progress: 'x' }]) assert.equal(parseProgress(body, slugs, now), null)
})
