import type { Metadata } from 'next'
import { Fragment } from 'react'
import { BackHome } from '@/components/back-home'
import { challengesLicense } from '@/lib/content'
import type { Locale } from '@/lib/locales'
import { messages } from '@/lib/messages'
import { pageMeta } from '@/lib/seo'

type Props = PageProps<'/[lang]/credits'>
const UPSTREAM = 'https://github.com/ghaiklor/type-challenges-solutions'
/** Languages whose own Wikipedia page on TypeScript is not confirmed link to the English one. */
const WIKIPEDIA: Partial<Record<Locale, string>> = { hi: 'en', bn: 'en', ar: 'en', ur: 'en' }
/** Puts links and code in place of {names}, wherever a language has them in the sentence. */
const fill = (text: string, parts: Record<string, React.ReactNode>) => text.split(/\{(\w+)\}/).map((part, i) => <Fragment key={i}>{i % 2 ? parts[part] : part}</Fragment>)
const link = 'underline decoration-primary underline-offset-4'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale
  const t = messages[lang].credits
  return pageMeta({ lang, path: '/credits', title: t.title, description: t.intro })
}

export default async function CreditsPage({ params }: Props) {
  const lang = (await params).lang as Locale
  const t = messages[lang].credits
  const out = (href: string, label: string) => <a className={link} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
  const code = (text: string) => <code className="font-mono">{text}</code>
  const card = 'rounded-xl border bg-card p-5'
  return (
    <div className="wrap py-12">
      <BackHome lang={lang} label={messages[lang].home} />
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{t.title}</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">{t.intro}</p>
      <div className="mt-8 grid max-w-4xl gap-4 text-sm sm:grid-cols-2">
        <section className={`${card} sm:col-span-2`}>
          <h2 className="font-semibold">TypeScript</h2>
          <p className="mt-2">{fill(t.about, { link: out(`https://${WIKIPEDIA[lang] ?? lang}.wikipedia.org/wiki/TypeScript`, t.wikipedia) })}</p>
        </section>
        <section className={card}>
          <h2 className="font-semibold">{t.explanations[0]}</h2>
          <p className="mt-2">{fill(t.explanations[1], { work: out(UPSTREAM, 'Type Challenges Solutions'), license: out('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0') })}</p>
          <p className="mt-2 text-muted-foreground">{fill(t.explanations[2], { alternatives: code('content/alternatives'), origin: code('origin: community') })}</p>
        </section>
        <section className={card}>
          <h2 className="font-semibold">{t.challenges[0]}</h2>
          <p className="mt-2">{fill(t.challenges[1], { work: out('https://github.com/type-challenges/type-challenges', 'Type Challenges') })}</p>
          <details className="mt-2"><summary>MIT License</summary><pre lang="en" className="mt-2 font-mono text-xs whitespace-pre-wrap text-muted-foreground">{challengesLicense()}</pre></details>
        </section>
      </div>
    </div>
  )
}
