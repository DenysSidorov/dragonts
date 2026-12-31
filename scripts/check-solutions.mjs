// Type-checks every published solution against its test cases, with the same TypeScript version and
// options as the in-browser editor: the answer and the tests are one file, answer first.
// Usage: node scripts/check-solutions.mjs [--verbose] [--update]   (--update rewrites known-failures.json)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'

const root = new URL('../content/', import.meta.url).pathname
const verbose = process.argv.includes('--verbose')
const update = process.argv.includes('--update')
const read = (...parts) => readFileSync(join(root, ...parts), 'utf8')
const known = JSON.parse(read('known-failures.json'))
const utils = read('challenges-utils.d.ts')
const UTILS = '/utils.d.ts'
const FILE = '/challenge.ts'

const baseOptions = {
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  moduleDetection: ts.ModuleDetectionKind.Force,
  strict: true,
  noEmit: true,
  types: [],
}
const baseHost = ts.createCompilerHost(baseOptions)
const libs = new Map()

function check(solution, challenge) {
  const files = { [FILE]: `${solution}\n${challenge.tests}`, [UTILS]: utils }
  const host = {
    ...baseHost,
    getSourceFile(name, target) {
      if (name in files) return ts.createSourceFile(name, files[name], target)
      if (!libs.has(name)) libs.set(name, baseHost.getSourceFile(name, target))
      return libs.get(name)
    },
    fileExists: name => name in files || baseHost.fileExists(name),
    readFile: name => files[name] ?? baseHost.readFile(name),
    resolveModuleNameLiterals: names => names.map(n => ({
      resolvedModule: n.text === '@type-challenges/utils'
        ? { resolvedFileName: UTILS, extension: '.d.ts', isExternalLibraryImport: false }
        : undefined,
    })),
  }
  const program = ts.createProgram([FILE], { ...baseOptions, ...challenge.compilerOptions }, host)
  const file = program.getSourceFile(FILE)
  return [...program.getSyntacticDiagnostics(file), ...program.getSemanticDiagnostics(file)]
    .map(d => ts.flattenDiagnosticMessageText(d.messageText, ' '))
}

/** Latest declaration of every name across all blocks: articles often refine one helper at a time. */
function assemble(blocks) {
  const latest = new Map()
  for (const block of blocks) {
    const file = ts.createSourceFile('block.ts', block, ts.ScriptTarget.ESNext, true)
    if (file.parseDiagnostics.length) continue
    for (const node of file.statements) if (node.name) { latest.delete(node.name.text); latest.set(node.name.text, node.getText()) }
  }
  return [...latest.values()].join('\n')
}

const challenges = Object.fromEntries(readdirSync(join(root, 'challenges')).map(slug => [slug, {
  template: read('challenges', slug, 'template.ts'),
  tests: read('challenges', slug, 'test-cases.ts'),
  compilerOptions: JSON.parse(read('challenges', slug, 'meta.json')).compilerOptions,
}]))
let failed = 0
const solvedByTemplate = Object.keys(challenges).filter(slug => !check(challenges[slug].template, challenges[slug]).length)
if (solvedByTemplate.length) { console.error('Untouched template passes:', solvedByTemplate); failed++ }

const failures = {}
const cache = new Map()
for (const locale of readdirSync(join(root, 'solutions'))) {
  const bad = []
  for (const name of readdirSync(join(root, 'solutions', locale))) {
    const slug = name.slice(0, -3)
    const masked = read('solutions', locale, name)
    const sections = masked.replace(/^```[\s\S]*?^```/gm, m => m.replace(/#/g, ' '))
    const start = sections.indexOf('\n## ', sections.indexOf('\n## ') + 1)
    const blocks = [...masked.slice(start).matchAll(/^```(?:ts|typescript)[^\n]*\n([\s\S]*?)^```/gm)].map(m => m[1])
    const candidates = [...blocks].reverse()
    for (let i = blocks.length - 2; i >= 0; i--) candidates.push(blocks.slice(i).join('\n'))
    candidates.push(assemble(blocks), assemble([challenges[slug].template, ...blocks]))
    let first
    const passes = candidates.some(code => {
      const key = slug + code
      if (!cache.has(key)) cache.set(key, check(code, challenges[slug]))
      first ??= cache.get(key)
      return !cache.get(key).length
    })
    if (!passes) bad.push([slug, first])
  }
  failures[locale] = bad.map(([slug]) => slug)
  const fresh = bad.filter(([slug]) => !known[locale]?.includes(slug))
  const fixed = (known[locale] ?? []).filter(slug => !failures[locale].includes(slug))
  if (!update) failed += fresh.length + fixed.length
  console.log(`${locale}: ${bad.length} outdated, ${fresh.length} new, ${fixed.length} fixed but still listed`)
  for (const [slug, errors] of verbose ? bad : fresh) console.log(`  ${slug}: ${errors?.[0]?.slice(0, 140) ?? 'no code block'}`)
}
// Alternative solutions are one file each and must always pass.
for (const slug of readdirSync(join(root, 'alternatives'))) {
  if (!challenges[slug]) { console.error(`alternatives/${slug}: no such challenge`); failed++; continue }
  for (const name of readdirSync(join(root, 'alternatives', slug))) {
    const errors = check(read('alternatives', slug, name), challenges[slug])
    if (errors.length) { console.error(`alternatives/${slug}/${name}: ${errors.length} errors, first: ${errors[0].slice(0, 200)}`); failed++ }
  }
}
if (update) writeFileSync(join(root, 'known-failures.json'), JSON.stringify(failures, null, 2) + '\n')
process.exit(failed ? 1 : 0)
