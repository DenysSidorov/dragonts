// Structural checks for content/. Runs in CI on every pull request; no dependencies.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('../content/', import.meta.url).pathname
const hintsRoot = new URL('../src/translations/locale/hints/', import.meta.url).pathname
const LEVELS = ['warm', 'easy', 'medium', 'hard', 'extreme']
const errors = []
const ids = new Map()
const metas = new Map()

for (const slug of readdirSync(join(root, 'challenges'))) {
  const dir = join(root, 'challenges', slug)
  const meta = JSON.parse(readFileSync(join(dir, 'meta.json'), 'utf8'))
  metas.set(slug, meta)
  if (!meta.title) errors.push(`${slug}: missing title`)
  if (!meta.author.name && !meta.author.github) errors.push(`${slug}: missing author`)
  if (!LEVELS.includes(meta.level)) errors.push(`${slug}: unknown level ${meta.level}`)
  // meta.level is authoritative: upstream keeps medium-inordertraversal in a "medium" folder but rates it hard.
  if (meta.slug !== slug) errors.push(`${slug}: slug does not match meta`)
  if (ids.has(meta.id)) errors.push(`${slug}: duplicate id ${meta.id} (${ids.get(meta.id)})`)
  ids.set(meta.id, slug)
  for (const file of ['template.ts', 'test-cases.ts', 'statement.en.md'])
    if (!existsSync(join(dir, file))) errors.push(`${slug}: missing ${file}`)
}
for (const [slug, meta] of metas)
  for (const id of meta.related) if (!ids.has(id)) errors.push(`${slug}: related id ${id} does not exist`)

// Contributions come from strangers: keep files small, plain and in their place.
const LOGIN = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i
function checkText(where, text, limit) {
  if (Buffer.byteLength(text) > limit) errors.push(`${where}: larger than ${limit} bytes`)
  // Control characters and invisible marks that change the direction of text can hide code from a reviewer.
  if (/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(text)) errors.push(`${where}: hidden control characters`)
}
for (const slug of readdirSync(join(root, 'alternatives'))) {
  if (!metas.has(slug)) errors.push(`alternatives/${slug}: no such challenge`)
  for (const file of readdirSync(join(root, 'alternatives', slug))) {
    const where = `alternatives/${slug}/${file}`
    if (file !== '_site.ts' && (!file.endsWith('.ts') || !LOGIN.test(file.slice(0, -3)))) { errors.push(`${where}: name the file after your GitHub login, like octocat.ts`); continue }
    const text = readFileSync(join(root, 'alternatives', slug, file), 'utf8')
    checkText(where, text, 4000)
    if (/@ts-|^\s*(import|export)\b/m.test(text)) errors.push(`${where}: no imports, exports or @ts- comments`)
  }
}

const coverage = {}
for (const locale of readdirSync(join(root, 'solutions'))) {
  const files = readdirSync(join(root, 'solutions', locale))
  coverage[locale] = files.length
  for (const file of files) {
    const where = `solutions/${locale}/${file}`
    const text = readFileSync(join(root, 'solutions', locale, file), 'utf8')
    checkText(where, text, 20000)
    const [, front, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? []
    if (!front) { errors.push(`${where}: missing front matter`); continue }
    const field = key => front.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1].trim()
    const meta = metas.get(file.slice(0, -3))
    if (!meta) { errors.push(`${where}: no such challenge`); continue }
    if (Number(field('id')) !== meta.id) errors.push(`${where}: id should be ${meta.id}`)
    if (field('lang') !== locale) errors.push(`${where}: lang should be ${locale}`)
    if (field('author') && !LOGIN.test(field('author'))) errors.push(`${where}: author should be a GitHub login`)
    const prose = body.replace(/^```[\s\S]*?^```/gm, '')
    if (/\]\(\s*<?(?!https?:)[a-z][a-z\d+.-]*:/i.test(prose)) errors.push(`${where}: only http(s) links are allowed`)
    if (/!\[/.test(prose) && field('origin') === 'community') errors.push(`${where}: no images`)
    if ((body.match(/^```/gm)?.length ?? 0) % 2) errors.push(`${where}: unclosed code block`)
    const headings = body.replace(/^```[\s\S]*?^```/gm, '').match(/^## /gm)?.length ?? 0
    if (headings < 2) errors.push(`${where}: needs a challenge and a solution section`)
  }
}

console.log(`${metas.size} challenges; solutions per locale:`, coverage)
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
for (const file of readdirSync(hintsRoot)) for (const slug of Object.keys(JSON.parse(readFileSync(join(hintsRoot, file), 'utf8')))) if (!metas.has(slug)) { console.error(`hints/${file}: no such challenge ${slug}`); process.exit(1) }
// Untranslated texts are shown in English, so they are listed here but do not fail the check.
const english = readdirSync(join(root, 'solutions', 'en'))
const ideas = Object.keys(JSON.parse(readFileSync(join(hintsRoot, 'en.json'), 'utf8')))
for (const locale of Object.keys(coverage).filter(l => l !== 'en')) {
  const has = (...parts) => existsSync(join(root, ...parts))
  const hints = existsSync(join(hintsRoot, `${locale}.json`)) ? JSON.parse(readFileSync(join(hintsRoot, `${locale}.json`), 'utf8')) : {}
  const waiting = {
    statements: [...metas.keys()].filter(s => !has('challenges', s, `statement.${locale}.md`) && !has('solutions', locale, `${s}.md`)).length,
    explanations: english.filter(f => !has('solutions', locale, f)).length,
    hints: ideas.filter(s => !hints[s]).length,
  }
  console.log(`${locale}: ${Object.values(waiting).some(Boolean) ? `not translated yet: ${Object.entries(waiting).map(([k, n]) => `${n} ${k}`).join(', ')}` : 'complete'}`)
}
console.log('Content OK')
