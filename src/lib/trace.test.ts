import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import ts from 'typescript'
import { createTracer } from './trace.ts'

const dir = 'node_modules/typescript/lib/'
const libs = Object.fromEntries(readdirSync(dir).filter(f => f.endsWith('.d.ts')).map(f => [f, readFileSync(dir + f, 'utf8')]))
const trace = createTracer(ts, libs, '')
const kinds = (steps: { kind: string }[]) => steps.map(s => s.kind).join(' ')

test('a recursive type is followed to the end', () => {
  const steps = trace('type Last<T extends any[]> = T extends [infer A] ? A : T extends [any, ...infer R] ? Last<R> : never', '', 'Last<[1, 2]>')
  assert.equal(kinds(steps), 'start call no yes call yes')
  assert.equal(steps.at(-1)!.text, '2')
  assert.deepEqual(steps[3].found, ['R = [2]'])
})

test('a condition on a union runs for each member, and never gives never', () => {
  const source = "type Skip<T, U> = T extends U ? never : T"
  const steps = trace(source, '', "Skip<'a' | 'b', 'a'>")
  assert.equal(steps[1].kind, 'split')
  assert.equal(steps.at(-1)!.text, "'b'")
  assert.equal(trace(source, '', "Skip<never, 'a'>").at(-1)!.text, 'never')
})

test('spaces inside strings survive', () => {
  const steps = trace('type L<S extends string> = S extends ` ${infer R}` ? L<R> : S', '', "L<'  a  b '>")
  assert.equal(steps.at(-1)!.text, "'a  b '")
})

test('broken code and endless types end quietly', () => {
  assert.ok(trace('type A<T> = ', '', 'A<1>').length)
  assert.ok(trace('type A<T> = T extends 1 ? A<[T]> : A<[T]>', '', 'A<1>').length <= 25)
  assert.ok(trace('type A<T> = Missing<T>', '', 'A<1>').length)
})
