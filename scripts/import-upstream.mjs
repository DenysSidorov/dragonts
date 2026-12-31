// One-off importer. Usage: node scripts/import-upstream.mjs <type-challenges dir> <type-challenges-solutions dir>
// Overwrites content/challenges; never overwrites an existing content/solutions file.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [challengesDir, solutionsDir] = process.argv.slice(2)
if (!challengesDir || !solutionsDir) {
  console.error('Usage: node scripts/import-upstream.mjs <type-challenges> <type-challenges-solutions>')
  process.exit(1)
}

const out = new URL('../content/', import.meta.url).pathname
const README_LOCALES = { en: 'README.md', zh: 'README.zh-CN.md', ja: 'README.ja.md', ko: 'README.ko.md' }
const SOLUTION_LOCALES = ['en', 'uk', 'zh', 'ja', 'ko', 'ru']

const scalar = (yml, key) => {
  const raw = yml.match(new RegExp(`^\\s*${key}:[ \\t]*(.+)$`, 'm'))?.[1].trim()
  return raw?.replace(/^(['"])(.*)\1$/, '$2')
}
const list = value => (value ?? '').split(',').map(s => s.trim()).filter(Boolean)
const stripChrome = md => md
  .replace(/<!--info-header-start-->[\s\S]*?<!--info-header-end-->/, '')
  .replace(/<!--info-footer-start-->[\s\S]*?<!--info-footer-end-->/, '')
  .trim() + '\n'

let challenges = 0
writeFileSync(join(out, 'challenges-utils.d.ts'), readFileSync(join(challengesDir, 'utils/index.d.ts'), 'utf8'))
for (const dir of readdirSync(join(challengesDir, 'questions')).sort()) {
  const [, id, slug] = dir.match(/^(\d+)-(.+)$/)
  const src = join(challengesDir, 'questions', dir)
  const dest = join(out, 'challenges', slug)
  mkdirSync(dest, { recursive: true })
  const yml = readFileSync(join(src, 'info.yml'), 'utf8')
  const meta = {
    id: Number(id),
    slug,
    title: scalar(yml, 'title'),
    level: scalar(yml, 'difficulty'),
    tags: list(scalar(yml, 'tags')),
    related: list(scalar(yml, 'related')).map(Number),
    author: { name: scalar(yml, 'name'), github: scalar(yml, 'github') },
    ...(/noUncheckedIndexedAccess: true/.test(yml) && { compilerOptions: { noUncheckedIndexedAccess: true } }),
  }
  writeFileSync(join(dest, 'meta.json'), JSON.stringify(meta, null, 2) + '\n')
  for (const file of ['template.ts', 'test-cases.ts'])
    writeFileSync(join(dest, file), readFileSync(join(src, file), 'utf8'))
  for (const [locale, file] of Object.entries(README_LOCALES)) {
    if (existsSync(join(src, file)))
      writeFileSync(join(dest, `statement.${locale}.md`), stripChrome(readFileSync(join(src, file), 'utf8')))
  }
  challenges++
}

let imported = 0
let kept = 0
for (const locale of SOLUTION_LOCALES) {
  mkdirSync(join(out, 'solutions', locale), { recursive: true })
  for (const file of readdirSync(join(solutionsDir, locale))) {
    if (!file.endsWith('.md') || file === 'index.md') continue
    const dest = join(out, 'solutions', locale, file)
    if (existsSync(dest)) { kept++; continue }
    const text = readFileSync(join(solutionsDir, locale, file), 'utf8')
    // `origin` drives the per-page credit line required by CC BY 4.0.
    writeFileSync(dest, text.replace(/^---\n([\s\S]*?)\n---/, '---\n$1\norigin: ghaiklor\n---'))
    imported++
  }
}
console.log({ challenges, imported, kept })
