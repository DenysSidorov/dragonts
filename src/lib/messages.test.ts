import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import ts from 'typescript'

// Node cannot load messages.ts itself (its imports have no extension), so the files are joined and compiled here.
const folder = '../translations/locale/'
const files = readdirSync(new URL(folder, import.meta.url)).filter(f => /^\w\w\.ts$/.test(f)).map(f => folder + f)
const source = [...files, './messages.ts'].map(f => readFileSync(new URL(f, import.meta.url), 'utf8').replace(/^import .*$/gm, '')).join('\n')
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ESNext } })
const { messages } = new Function('exports', `${outputText}\nreturn exports`)({}) as { messages: Record<string, unknown> }

/** Every text with its place, so that languages can be compared one by one. */
const texts = (value: unknown, at = ''): [string, string][] =>
  typeof value === 'string' ? [[at, value]] : Object.entries(value as object).flatMap(([k, v]) => texts(v, `${at}.${k}`))
const slots = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join()

const english = texts(messages.en)
for (const [lang, own] of Object.entries(messages)) {
  test(`${lang} has every interface text of the English version`, () => {
    const mine = new Map(texts(own))
    assert.deepEqual([...mine.keys()].sort(), english.map(([at]) => at).sort())
    for (const [at, text] of english) {
      assert.ok(mine.get(at)!.trim(), `${at} is empty`)
      assert.equal(slots(mine.get(at)!), slots(text), `${at} has other placeholders`)
    }
  })
}
