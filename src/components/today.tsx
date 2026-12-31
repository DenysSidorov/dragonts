'use client'
import { ArrowRight, CalendarCheck, Flame } from 'lucide-react'
import Link from 'next/link'
import { path } from '@/lib/challenges'
import type { Locale } from '@/lib/locales'
import type { Messages } from '@/lib/messages'
import { daily, dayOf, streak } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { ShareCard } from './share-card'

/** One challenge a day, the same for everyone, and the current run of days. Needs no server: the date picks the challenge. */
export function Today({ lang, solved, t, share, close }: { lang: Locale; solved: number; t: Messages['today']; share: Messages['share']; close: string }) {
  const { progress, days, ready } = useProgress()
  if (!ready) return <div className="h-14 border-t border-foreground/10" />
  const now = new Date()
  const today = dayOf(now.getTime())
  const challenge = daily(path, today)
  const run = streak([...days, ...Object.values(progress).map(at => dayOf(Date.parse(at)))], now)
  const done = days.includes(today)
  return (
    <div className="flex min-h-14 flex-wrap items-center gap-x-6 gap-y-2 border-t border-foreground/10 px-5 py-2.5 text-sm sm:px-6">
      <Link href={`/${lang}/challenges/${challenge.slug}`} className="group flex items-center gap-2">
        <CalendarCheck size={16} className="text-primary" aria-hidden="true" />
        <span className="text-muted-foreground">{t.title}:</span><b className="font-medium group-hover:underline">{challenge.title}</b><ArrowRight size={14} aria-hidden="true" />
      </Link>
      {(run > 0 || done) && (
        <p className="flex items-center gap-2 text-muted-foreground"><Flame size={16} className="text-primary" aria-hidden="true" />{t.streak}: <b className="font-medium text-foreground tabular-nums">{run}</b>{done && <span className="text-success">{t.done}</span>}</p>
      )}
      {solved > 0 && <div className="sm:ms-auto"><ShareCard solved={solved} total={path.length} t={share} close={close} /></div>}
    </div>
  )
}
