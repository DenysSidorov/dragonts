import assert from 'node:assert/strict'
import { test } from 'node:test'
import { jsonLd, pageMeta, SITE_URL, versions } from './seo.ts'

test('language versions are complete addresses with a default', () => {
  assert.deepEqual(versions('/x', ['en', 'ru']), { en: `${SITE_URL}/en/x`, ru: `${SITE_URL}/ru/x`, 'x-default': `${SITE_URL}/en/x` })
})

test('an untranslated page points to the English one and stays out of search', () => {
  const page = { path: '/x', title: 'X', description: 'd', locales: ['en', 'uk'] as const }
  const own = pageMeta({ ...page, lang: 'uk' }), stand = pageMeta({ ...page, lang: 'ja' })
  assert.equal(own.alternates?.canonical, `${SITE_URL}/uk/x`)
  assert.equal(own.robots, undefined)
  assert.equal(stand.alternates?.canonical, `${SITE_URL}/en/x`)
  assert.deepEqual(stand.robots, { index: false, follow: true })
})

test('text cannot close the script tag', () => assert.ok(!jsonLd({ name: '</script><b>' }).__html.includes('<')))
