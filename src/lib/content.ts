import 'server-only'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'
import details from '@/generated/details.json'
import { path } from './challenges'
import { LOCALES, type Locale } from './locales'
import type { Level } from './progress'

const root = join(process.cwd(), 'content')
const read = (...parts: string[]) => readFileSync(join(root, ...parts), 'utf8')
const has = (...parts: string[]) => existsSync(join(root, ...parts))
const outdated = JSON.parse(read('known-failures.json')) as Record<string, string[] | undefined>

export type Meta = {
  id: number; slug: string; title: string; level: Level; tags: string[]; related: number[]
  author: { name?: string; github?: string }
  compilerOptions?: Record<string, boolean>
}

/** Solution files hold two parts: "## Challenge" first, then the explanation. */
function readSolution(slug: string, locale: Locale) {
  if (!has('solutions', locale, `${slug}.md`)) return null
  const { data, content } = matter(read('solutions', locale, `${slug}.md`))
  // Hide code before looking for headings; offsets stay the same.
  const masked = content.replace(/^```[\s\S]*?^```/gm, block => block.replace(/#/g, ' '))
  const [first, second] = [...masked.matchAll(/^## .*$/gm)]
  return {
    challenge: content.slice(first.index + first[0].length, second.index),
    explanation: content.slice(second.index + second[0].length),
    origin: data.origin as string | undefined,
    outdated: outdated[locale]?.includes(slug) ?? false,
    locale,
  }
}

/** A test that compares two types, with its place in the test file. */
export type TestCase = { from: number; to: number; got: string; want: string }
/** `by` is null for the code from the explanation. */
export type Answer = { by: string | null; code: string }
export const getDetails = (slug: string) => (details as Record<string, { cases: TestCase[]; answers: Answer[] }>)[slug]

/** First hint: the idea in one sentence. Languages without their own file show the English one. */
export function getIdea(slug: string, locale: Locale) {
  const file = (l: Locale) => join(process.cwd(), 'src/translations/locale/hints', `${l}.json`)
  const lang = existsSync(file(locale)) ? locale : ('en' as const)
  const text = (JSON.parse(readFileSync(file(lang), 'utf8')) as Record<string, string | undefined>)[slug]
  return text ? { text, lang } : null
}

export type Contributor = { login: string; first: { slug: string; title: string }[]; others: number }
/** People who sent solutions, most first solutions on top. */
export function getContributors(): Contributor[] {
  const people = new Map<string, Contributor>()
  const person = (login: string) => people.get(login) ?? people.set(login, { login, first: [], others: 0 }).get(login)!
  for (const { slug, title } of path) {
    const { author } = matter(read('solutions', 'en', `${slug}.md`)).data as { author?: string }
    if (author) person(author).first.push({ slug, title })
    if (has('alternatives', slug)) for (const file of readdirSync(join(root, 'alternatives', slug))) if (file !== '_site.ts') person(file.slice(0, -3)).others++
  }
  return [...people.values()].sort((a, b) => b.first.length - a.first.length || b.others - a.others)
}

export const hasExplanation = (slug: string, locale: Locale) => has('solutions', locale, `${slug}.md`)

export function getChallenge(slug: string, locale: Locale) {
  const local = readSolution(slug, locale)
  const own = has('challenges', slug, `statement.${locale}.md`) ? read('challenges', slug, `statement.${locale}.md`) : local?.challenge
  return {
    statementEn: read('challenges', slug, 'statement.en.md'),
    meta: JSON.parse(read('challenges', slug, 'meta.json')) as Meta,
    template: read('challenges', slug, 'template.ts'),
    tests: read('challenges', slug, 'test-cases.ts'),
    statement: own ?? read('challenges', slug, 'statement.en.md'),
    statementLocale: own ? locale : ('en' as const),
    solution: local ?? readSolution(slug, 'en'),
  }
}

/** Languages in which a challenge has its own text, not the English stand-in. */
export const translatedLocales = (slug: string) => LOCALES.filter(l => { const c = getChallenge(slug, l); return c.statementLocale === l || c.solution?.locale === l })

export const challengesLicense = () => readFileSync(join(process.cwd(), 'LICENSES/type-challenges-MIT.txt'), 'utf8')

export const challengeUtils = read('challenges-utils.d.ts')
