import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pickLocale } from './locales.ts'

test('the picked language wins over the browser', () => {
  assert.equal(pickLocale('uk', 'ru,en;q=0.5'), 'uk')
  assert.equal(pickLocale('xx', 'ru'), 'ru')
})
test('browser languages are tried in the order the reader set', () => {
  assert.equal(pickLocale(undefined, 'ru-RU,ru;q=0.9,en;q=0.8'), 'ru')
  assert.equal(pickLocale(undefined, 'de-DE,de;q=0.9,uk;q=0.8,en;q=0.7'), 'uk')
  assert.equal(pickLocale(undefined, 'en;q=0.3, es-MX;q=0.9'), 'es')
  assert.equal(pickLocale(undefined, 'zh-Hant-TW'), 'zh')
})
test('English when nothing fits', () => {
  for (const header of [null, '', '*', 'de', 'ru;q=0', ';;,,q=']) assert.equal(pickLocale(undefined, header), 'en')
})
