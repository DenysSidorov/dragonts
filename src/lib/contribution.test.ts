import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isLogin, newFileUrl, size, solutionFile } from './contribution.ts'

const challenge = { id: 6, slug: 'hard-x', title: 'X: "y"', level: 'hard' as const, tags: ['a', 'b'], statement: 'Do it\n\n## Example\n\n```md\n## kept\n```' }

test('the file has exactly two sections and ends with the code', () => {
  const file = solutionFile(challenge, 'type X = 1\n', '# Idea\nBecause.')
  assert.deepEqual(file.replace(/^```[\s\S]*?^```/gm, '').match(/^## .*$/gm), ['## Challenge', '## Solution'])
  assert.match(file, /^title: "X: \\"y\\""$/m)
  assert.match(file, /### Idea\nBecause\.\n\n```ts\ntype X = 1\n```\n$/)
  assert.match(file, /```md\n## kept\n```/)
})

test('a long file is not put into the address', () => {
  const short = newFileUrl('https://github.com/a/b', 'content/solutions/en/hard-x.md', 'Add', 'text & more')
  assert.equal(new URL(short.url).searchParams.get('value'), 'text & more')
  assert.equal(new URL(short.url).searchParams.get('filename'), 'content/solutions/en/hard-x.md')
  const long = newFileUrl('https://github.com/a/b', 'content/solutions/en/hard-x.md', 'Add', 'x'.repeat(8000))
  assert.equal(long.filled, false)
  assert.ok(long.url.length < 200)
})

test('the author is a plain GitHub login', () => {
  assert.match(solutionFile(challenge, 'type X = 1', '', 'octo-cat'), /^author: "octo-cat"$/m)
  assert.ok(isLogin('octo-cat'))
  for (const bad of ['', '-a', 'a-', 'a--b', '../a', 'a/b', 'a b', 'x'.repeat(40)]) assert.ok(!isLogin(bad), bad)
})

test('size ignores comments and formatting', () => assert.equal(size('type A = // note\n  1 /* two */'), 'typeA=1'.length))
