import Link from 'next/link'
import type { Contributor } from '@/lib/content'
import type { Locale } from '@/lib/locales'
import type { Messages } from '@/lib/messages'

export const AuthorList = ({ people, lang, t }: { people: Contributor[]; lang: Locale; t: Messages['authors'] }) => (
  <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {people.map(p => (
      <li key={p.login} className="min-w-0 rounded-xl border bg-card p-5">
        <a href={`https://github.com/${p.login}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold hover:underline">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary uppercase" aria-hidden="true">{p.login[0]}</span><span className="truncate">{p.login}</span>
        </a>
        {p.first.length > 0 && <p className="mt-4 text-sm text-muted-foreground">{t.first}: <b className="text-foreground">{p.first.length}</b></p>}
        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">{p.first.map(c => <Link key={c.slug} href={`/${lang}/challenges/${c.slug}`} prefetch={false} className="underline decoration-primary underline-offset-4">{c.title}</Link>)}</p>
        {p.others > 0 && <p className="mt-2 text-sm text-muted-foreground">{t.others}: <b className="text-foreground">{p.others}</b></p>}
      </li>
    ))}
  </ul>
)
