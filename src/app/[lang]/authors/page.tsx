import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthorList } from '@/components/author-list'
import { BackHome } from '@/components/back-home'
import { button } from '@/components/ui/button'
import { frontier } from '@/lib/challenges'
import { getContributors } from '@/lib/content'
import type { Locale } from '@/lib/locales'
import { messages } from '@/lib/messages'
import { pageMeta } from '@/lib/seo'

type Props = PageProps<'/[lang]/authors'>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale
  const t = messages[lang].authors
  return pageMeta({ lang, path: '/authors', title: t.title, description: t.intro })
}

export default async function AuthorsPage({ params }: Props) {
  const lang = (await params).lang as Locale
  const t = messages[lang].authors
  const people = getContributors()
  return (
    <div className="wrap py-12">
      <BackHome lang={lang} label={messages[lang].home} />
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{t.title}</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">{t.intro}</p>
      {people.length
        ? <AuthorList people={people} lang={lang} t={t} />
        : <p className="mt-8 rounded-xl border border-dashed p-10 text-center text-muted-foreground">{t.empty.replace('{n}', String(frontier.length))}</p>}
      <Link href={`/${lang}#frontier`} className={`${button('primary')} mt-8`}>{t.cta}</Link>
    </div>
  )
}
