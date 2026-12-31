import type { Metadata } from 'next'
import { BackHome } from '@/components/back-home'
import type { Locale } from '@/lib/locales'
import { messages } from '@/lib/messages'
import { pageMeta } from '@/lib/seo'
import { REPOSITORY } from '@/lib/site'

type Props = PageProps<'/[lang]/privacy'>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale
  const t = messages[lang].privacy
  return pageMeta({ lang, path: '/privacy', title: t.title, description: t.lead })
}

export default async function PrivacyPage({ params }: Props) {
  const lang = (await params).lang as Locale
  const t = messages[lang].privacy
  return (
    <div className="wrap py-12">
      <BackHome lang={lang} label={messages[lang].home} />
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{t.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t.lead}</p>
      <div className="mt-8 grid max-w-2xl gap-7">
        {t.sections.map(([title, text]) => <section key={title}><h2 className="font-semibold">{title}</h2><p className="mt-1.5 text-muted-foreground">{text}</p></section>)}
      </div>
      <a href={REPOSITORY} target="_blank" rel="noopener noreferrer" className="mt-7 inline-block underline decoration-primary underline-offset-4">GitHub</a>
    </div>
  )
}
