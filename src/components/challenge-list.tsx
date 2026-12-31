'use client'
import { BookOpen, CircleCheck, Search, Telescope } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { LEVELS, SKILL_NAMES, SKILLS, type ChallengeSummary, type Skill } from '@/lib/challenges'
import type { Locale } from '@/lib/locales'
import type { Messages } from '@/lib/messages'
import type { Level } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { LevelBadge } from './level-badge'

type Filter = 'all' | 'todo' | 'explained'
type Props = {
  lang: Locale
  items: (ChallengeSummary & { explained: boolean })[]
  t: Record<Filter | 'search' | 'nothing' | 'solved' | 'frontier' | 'frontierText', string> & { levels: Record<Level, string>; skills: Messages['skills'] }
}

export function ChallengeList({ lang, items, t }: Props) {
  const { progress } = useProgress()
  const [filter, setFilter] = useState<Filter>('all')
  const [skill, setSkill] = useState<Skill | null>(null)
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = items.filter(c =>
    (!skill || c.skills.includes(skill)) &&
    (!q || c.title.toLowerCase().includes(q)) &&
    (filter === 'all' || (filter === 'todo' ? !progress[c.slug] : c.explained)))

  const groups = (part: typeof items) => LEVELS.map(level => {
    const group = part.filter(c => c.level === level)
    return group.length > 0 && (
      <section key={level} className="mt-10">
        <h3 className="flex items-center gap-3"><LevelBadge level={level} label={t.levels[level]} /><span className="text-sm text-muted-foreground tabular-nums">{group.length}</span></h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {group.map(c => (
            <li key={c.slug}>
              <Link href={`/${lang}/challenges/${c.slug}`} prefetch={false} className={`level-${level} relative flex h-full min-h-9 items-center justify-between gap-3 overflow-hidden rounded-lg border px-3.5 py-1.5 text-sm transition hover:border-(--level) hover:shadow-md ${progress[c.slug] ? 'solved-card' : 'bg-card/85'}`}>
                {progress[c.slug] && <img src="/logo-cutout.svg" alt="" loading="lazy" className="absolute end-16 -bottom-6 size-16 -scale-x-100 rtl:scale-x-100 opacity-45" />}
                <span className="relative min-w-0 font-medium wrap-anywhere">{c.title}</span>
                <span className="relative flex shrink-0 gap-2 text-muted-foreground">
                  {c.explained && <span title={t.explained}><BookOpen size={16} aria-hidden="true" /><span className="sr-only">{t.explained}</span></span>}
                  {progress[c.slug] && <span title={t.solved} className="text-success"><CircleCheck size={16} aria-hidden="true" /><span className="sr-only">{t.solved}</span></span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    )
  })
  const climb = shown.filter(c => c.solution), open = shown.filter(c => !c.solution)

  return (
    <section id="challenges" className="wrap">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-56 flex-1 sm:max-w-sm">
          <Search size={16} className="pointer-events-none absolute top-1/2 start-3 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search} className="h-10 w-full rounded-lg border border-input bg-card ps-9 pe-3 text-base placeholder:text-muted-foreground sm:text-sm" />
        </div>
        <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
          {(['all', 'todo', 'explained'] as const).map(f => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className="h-8 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm">{t[f]}</button>
          ))}
        </div>
      </div>
      <div className="mt-6">
        <h2 className="text-sm font-semibold">{t.skills.title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t.skills.text}</p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9">
          {SKILLS.map(s => {
            const all = items.filter(c => c.skills.includes(s))
            const done = all.filter(c => progress[c.slug]).length
            return (
              <button key={s} aria-pressed={skill === s} onClick={() => setSkill(skill === s ? null : s)} className="rounded-lg border bg-card/85 px-3 py-2 text-start text-sm transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary/10">
                <span className="flex items-baseline justify-between gap-2"><span className="truncate font-mono text-xs font-medium">{SKILL_NAMES[s]}</span><span className="text-xs text-muted-foreground tabular-nums">{done}/{all.length}</span></span>
                <span className="mt-2 block h-1 overflow-hidden rounded-full bg-foreground/10"><span className="block h-full rounded-full bg-success transition-[width] duration-700" style={{ width: `${(done / all.length) * 100}%` }} /></span>
              </button>
            )
          })}
        </div>
      </div>
      {shown.length === 0 && <p className="mt-8 rounded-xl border border-dashed p-10 text-center text-muted-foreground" role="status">{t.nothing}</p>}
      {groups(climb)}
      {open.length > 0 && (
        <section id="frontier" className="mt-20 scroll-mt-24 border-t border-dashed border-input pt-12">
          <h2 className="flex items-center gap-3 text-3xl font-semibold tracking-tight"><Telescope size={28} className="text-primary" aria-hidden="true" />{t.frontier}</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{t.frontierText}</p>
          {groups(open)}
        </section>
      )}
    </section>
  )
}
