import { ArrowLeft, BookOpen, ChevronDown, Lightbulb, TriangleAlert, Wrench } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { LevelBadge } from '@/components/level-badge'
import { button } from '@/components/ui/button'
import { Workbench } from '@/components/workbench'
import { challenges, frontier, path, SKILL_NAMES } from '@/lib/challenges'
import { challengeUtils, getChallenge, getDetails, getIdea, translatedLocales } from '@/lib/content'
import { directionOf, type Locale } from '@/lib/locales'
import { renderMarkdown } from '@/lib/markdown'
import { messages } from '@/lib/messages'
import { jsonLd, pageMeta, SITE_URL } from '@/lib/seo'
import { SITE } from '@/lib/site'

type Props = PageProps<'/[lang]/challenges/[slug]'>

export const dynamicParams = false
export const generateStaticParams = () => challenges.map(({ slug }) => ({ slug }))

/** The task as plain text, short enough for a search result. */
function summary(statement: string) {
  const text = statement.replace(/```[\s\S]*?```/g, ' ').replace(/^>\s?/gm, '').replace(/[`*#]|\[|\]\([^)]*\)/g, '').replace(/[\u2066\u2069]/g, '').replace(/\s+/g, ' ').trim()
  return text.length > 155 ? `${text.slice(0, 154)}…` : text
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = (await params) as { lang: Locale; slug: string }
  const { meta, statement, solution } = getChallenge(slug, lang)
  const { seo } = messages[lang]
  return pageMeta({
    lang, path: `/challenges/${slug}`, image: slug, locales: translatedLocales(slug),
    title: (solution ? seo.solved : seo.open).replace('{title}', () => meta.title),
    description: summary(statement),
  })
}

export default async function ChallengePage({ params }: Props) {
  const { lang, slug } = (await params) as { lang: Locale; slug: string }
  const t = messages[lang]
  const { meta, template, tests, statement, statementEn, statementLocale, solution } = getChallenge(slug, lang)
  const order = [...path, ...frontier]
  const next = order[order.findIndex(c => c.slug === slug) + 1]
  const { skills } = challenges.find(c => c.slug === slug)!
  const { cases, answers } = getDetails(slug)
  const idea = getIdea(slug, lang)
  const related = challenges.filter(c => meta.related.includes(c.id))

  return (
    <div className="wrap grid items-start gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        '@graph': [
          { '@type': 'LearningResource', name: meta.title, description: summary(statement), url: `${SITE_URL}/${lang}/challenges/${slug}`, inLanguage: statementLocale, learningResourceType: 'Exercise', educationalLevel: messages.en.levels[meta.level], teaches: 'TypeScript type system', isAccessibleForFree: true, image: `${SITE_URL}/og/${slug}.png` },
          { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: SITE, item: `${SITE_URL}/${lang}` }, { '@type': 'ListItem', position: 2, name: meta.title }] },
        ],
      })} />
      <article className="min-w-0">
        <Link href={`/${lang}`} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={14} aria-hidden="true" />{t.all}</Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight wrap-anywhere sm:text-4xl">{meta.title}</h1>
        <p className="mt-3 flex items-center gap-3"><LevelBadge level={meta.level} label={t.levels[meta.level]} /></p>
        <h2 className="sr-only">{t.task}</h2>
        <div className="prose mt-6" lang={statementLocale} dir={directionOf(statementLocale)} dangerouslySetInnerHTML={{ __html: await renderMarkdown(statement, lang) }} />

        <h2 className="mt-10 text-lg font-semibold">{t.solution}</h2>
        {solution ? (
          <>
            {solution.locale !== lang && <p className="mt-2 text-sm text-muted-foreground">{t.fallback}</p>}
            {idea && <Hint icon={<Lightbulb size={16} />} title={t.hints.idea}><p lang={idea.lang} dir={directionOf(idea.lang)}>{idea.text}</p></Hint>}
            {skills.length > 0 && (
              <Hint icon={<Wrench size={16} />} title={t.hints.technique}>
                <ul className="grid gap-2.5">{skills.map(s => <li key={s}><code className="mr-2 rounded-md rtl:mr-0 rtl:ml-2 bg-muted px-1.5 py-0.5 font-mono text-xs">{SKILL_NAMES[s]}</code>{t.skill[s]}</li>)}</ul>
              </Hint>
            )}
            <Hint icon={<BookOpen size={16} />} title={t.hints.full}>
                {solution.outdated && <p className="mb-4 flex gap-2.5 rounded-lg bg-warning/10 p-3 text-sm"><TriangleAlert size={16} className="mt-0.5 shrink-0 text-warning" aria-hidden="true" />{t.outdated}</p>}
                <div className="prose" lang={solution.locale} dir={directionOf(solution.locale)} dangerouslySetInnerHTML={{ __html: await renderMarkdown(solution.explanation, lang) }} />
            </Hint>
          </>
        ) : <p className="mt-3 rounded-xl border border-dashed p-4 text-sm text-muted-foreground">{t.noSolution}</p>}

        {related.length > 0 && (
          <>
            <h2 className="mt-10 text-lg font-semibold">{t.related}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">{related.map(c => <li key={c.slug}><Link href={`/${lang}/challenges/${c.slug}`} className={button('outline', 'sm')}>{c.title}</Link></li>)}</ul>
          </>
        )}
      </article>
      <Workbench
        key={slug}
        slug={slug}
        template={template}
        tests={tests}
        utils={challengeUtils}
        compilerOptions={meta.compilerOptions}
        next={next ? { href: `/${lang}/challenges/${next.slug}`, title: next.title } : null}
        solved={Boolean(solution)}
        cases={cases}
        answers={answers}
        challenge={{ id: meta.id, slug, title: meta.title, level: meta.level, tags: meta.tags, statement: statementEn }}
        texts={{ rewards: t.rewards, contribute: t.contribute, trace: t.trace, mismatch: t.mismatch, compare: t.compare }}
        t={{ yourCode: t.yourCode, tests: t.tests, loading: t.loading, checking: t.checking, pass: t.pass, untouched: t.untouched, errors: t.errors, failed: t.failed, reset: t.reset, next: t.next, solved: t.solved, auto: t.auto, check: t.check, edited: t.edited, checkedBy: t.checkedBy }}
      />
    </div>
  )
}

const Hint = ({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) => (
  <details className="group mt-2.5 rounded-xl border bg-card">
    <summary className="flex list-none items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
      <span className="text-primary" aria-hidden="true">{icon}</span>{title}
      <ChevronDown size={16} className="ms-auto text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
    </summary>
    <div className="border-t p-4 text-sm">{children}</div>
  </details>
)
