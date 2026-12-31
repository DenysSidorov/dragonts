import type { Metadata } from 'next'
import { ChallengeList } from '@/components/challenge-list'
import { Climb } from '@/components/climb'
import { TrailDragon } from '@/components/dragon'
import { StarCall } from '@/components/star-call'
import { Summit } from '@/components/summit'
import { TypeSteps } from '@/components/type-steps'
import { hasExplanation } from '@/lib/content'
import { challenges, frontier, path } from '@/lib/challenges'
import type { Locale } from '@/lib/locales'
import { messages } from '@/lib/messages'
import { jsonLd, pageMeta, SITE_URL } from '@/lib/seo'
import { SITE } from '@/lib/site'

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const lang = (await params).lang as Locale
  const t = messages[lang]
  return pageMeta({ lang, path: '', title: `${SITE}: ${t.tagline}`, description: t.intro })
}

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const lang = (await params).lang as Locale
  const t = messages[lang]
  const fill = (text: string, n = path.length) => text.replace('{n}', String(n))
  const journey = { here: t.journey.here, top: t.journey.top, foot: fill(t.journey.foot), left: t.journey.left, done: t.journey.done, more: fill(t.frontier.more, frontier.length) }
  const items = challenges.map(c => ({ ...c, explained: hasExplanation(c.slug, lang) }))
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ '@type': 'WebSite', name: SITE, url: `${SITE_URL}/${lang}`, description: t.intro, inLanguage: lang })} />
      <Climb lang={lang} t={{ tagline: t.tagline, intro: t.intro, start: t.start, resume: t.resume, solvedOf: t.solvedOf, guest: t.guest, dragon: t.dragon, ...journey, levels: t.levels, today: t.today, share: t.share, rewards: t.rewards, close: t.account.close }} />
      <div className="relative isolate">
        <TrailDragon />
        <TypeSteps lang={lang} t={t.steps} />
        <StarCall t={t.star} />
        <ChallengeList
          lang={lang}
          items={items}
          t={{ all: t.filterAll, todo: t.filterTodo, explained: t.filterExplained, search: t.search, nothing: t.nothing, solved: t.solved, frontier: t.frontier.title, frontierText: fill(t.frontier.text, frontier.length), levels: t.levels, skills: t.skills }}
        />
      </div>
      <Summit lang={lang} t={{ ...t.summit, title: fill(t.summit.title), start: t.start, resume: t.resume }} />
    </>
  )
}
