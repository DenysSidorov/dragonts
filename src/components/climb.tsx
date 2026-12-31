'use client'
import { ArrowDown, ArrowRight, Telescope } from 'lucide-react'
import Link from 'next/link'
import { frontier, path as challenges } from '@/lib/challenges'
import type { Locale } from '@/lib/locales'
import { far, HEIGHT, middle, ridgeArea, ridgeLine, shades, snow, step, stretch, WIDTH, zones } from '@/lib/mountain'
import type { Level } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import type { Messages } from '@/lib/messages'
import { Dragon } from './dragon'
import { LevelBadge } from './level-badge'
import { Rewards } from './rewards'
import { Today } from './today'
import { button } from './ui/button'

const count = challenges.length
const percent = ([x, y]: [number, number]) => ({ insetInlineStart: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` })
type Props = { lang: Locale; t: Record<'tagline' | 'intro' | 'start' | 'resume' | 'solvedOf' | 'guest' | 'dragon' | 'here' | 'top' | 'foot' | 'left' | 'done' | 'more', string> & { levels: Record<Level, string>; today: Messages['today']; share: Messages['share']; rewards: Messages['rewards']; close: string } }

const Range = ({ className, children }: { className: string; children: React.ReactNode }) => (
  <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true" className={`scene-range ${className}`}>{children}</svg>
)

export function Climb({ lang, t }: Props) {
  const { progress, ready, user } = useProgress()
  const solved = challenges.filter(c => progress[c.slug]).length
  const firstOpen = challenges.findIndex(c => !progress[c.slug])
  const next = Math.max(firstOpen, 0)
  const camp = step(firstOpen < 0 ? count : next)
  return (
    <section className="scene">
      <div className="scene-view">
      <div className="scene-moon" aria-hidden="true" />
      <Range className="scene-far"><path d={far} fill="var(--range-far)" /></Range>
      <Range className="scene-middle"><path d={middle} fill="var(--range-middle)" /></Range>
      <Dragon progress={solved / count} />
      <Range className="scene-front">
        <defs>
          <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--rock-top)" /><stop offset="1" stopColor="var(--background)" /></linearGradient>
          <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--rock-shade)" /><stop offset="1" stopColor="var(--rock-shade)" stopOpacity="0" /></linearGradient>
        </defs>
        <path d={ridgeArea} fill="url(#rock)" />
        {shades.map(d => <path key={d} d={d} fill="url(#shade)" />)}
        {snow.map(d => <path key={d} d={d} fill="var(--snow)" />)}
        <path d={ridgeLine} fill="none" stroke="var(--rock-edge)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        {zones.map(z => (
          <g key={z.level} className={`level-${z.level}`}>
            <linearGradient id={`zone-${z.level}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--level)" stopOpacity=".5" /><stop offset="1" stopColor="var(--level)" stopOpacity=".12" /></linearGradient>
            <path d={z.area} fill={`url(#zone-${z.level})`} />
            {z.level !== 'warm' && <path d={z.border} stroke="var(--level)" strokeWidth="1.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />}
            <path d={z.line} fill="none" stroke="var(--level)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
        {challenges.map((c, i) => progress[c.slug] && <path key={c.slug} d={stretch(i)} fill="none" stroke="var(--primary)" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />)}
      </Range>
      <div className="scene-range scene-front z-1" aria-hidden="true">
        {zones.filter(z => z.level !== 'warm').map(z => (
          <p key={z.level} className={`level-${z.level} scene-zone`} style={z.to - z.from < 90 ? { insetInlineStart: `${z.to / 10 + 0.4}%`, translate: 'none', justifyItems: 'start' } : { insetInlineStart: `${(z.from + z.to) / 20}%` }}>
            <b>{t.levels[z.level]}</b><span dir="ltr">{z.level === 'easy' ? 1 : z.first}{z.last > z.first && `–${z.last}`}</span>
          </p>
        ))}
        {firstOpen >= 0 && <p className="scene-tag -translate-x-3/4 md:-translate-x-1/2 rtl:translate-x-3/4 rtl:md:translate-x-1/2 -translate-y-[calc(100%+.6rem)]" style={percent(step(count))}>{t.top}<b>{count}</b></p>}
        {ready && (
          <div className="absolute" style={percent(camp)}>
            <i className="scene-ping" />
            <svg viewBox="0 0 24 40" className="absolute bottom-0 h-13 w-8 rtl:-scale-x-100">
              <path d="M1.5 40V1" stroke="var(--foreground)" strokeWidth="2.5" /><path className="scene-flag" d="M3 2q5-2 10 1t10 1l-4 6 4 6q-5 2-10-1T3 14z" fill="var(--primary)" />
            </svg>
            <p className={`scene-tag scene-here bottom-4 ${solved > count * 0.6 ? 'end-2.5' : 'start-10'}`}>{firstOpen < 0 ? t.top : t.here}<b dir="ltr">{solved} / {count}</b></p>
          </div>
        )}
      </div>

      <div className="wrap relative z-1 pt-32 pb-104 md:pb-44">
        {/* A Bengali ending stays on the line of the word it belongs to. */}
        <h1 className="rise max-w-3xl md:max-w-[52vw] xl:max-w-3xl text-[2.6rem] leading-[1.03] font-semibold tracking-[-.035em] sm:text-5xl xl:text-6xl">{t.tagline.replace(/-(?=\p{Script=Bengali})/u, '-\u2060')}</h1>
        <p className="rise mt-6 max-w-lg text-lg text-(--scene-text) [--delay:.1s]">{t.intro}</p>
        <div className="rise mt-8 [--delay:.2s]">
          <Link className={`${button('primary', 'lg')} shadow-lg shadow-primary/30`} href={`/${lang}/challenges/${challenges[next].slug}`}>
            {solved ? t.resume : t.start}<ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      </div>

      <div className="scene-panel">
        <div className="wrap"><div className="rounded-2xl border border-foreground/10 bg-card shadow-xl shadow-black/5">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 px-5 pt-5 sm:px-6">
            <p className={`tabular-nums transition-opacity ${ready ? '' : 'opacity-0'}`}>
              <span className="text-5xl font-semibold tracking-tight">{solved}</span>
              <span className="text-lg text-muted-foreground"> / {count} {t.solvedOf}</span>
            </p>
            <div className="min-w-0 flex-1 basis-80 sm:text-end">
              <p className={`font-medium transition-opacity ${ready ? '' : 'opacity-0'}`}>{solved === 0 ? t.foot : solved === count ? t.done : `${t.left} ${count - solved}`}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{t.dragon}{!user && ` ${t.guest}`}</p>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 p-5 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none sm:p-6">
            {zones.map(({ level }) => {
              const all = challenges.filter(c => c.level === level)
              const done = all.filter(c => progress[c.slug]).length
              return (
                <li key={level} className={`level-${level} max-sm:last:odd:col-span-2`}>
                  <div className="flex items-center justify-between gap-2">
                    <LevelBadge level={level} label={t.levels[level]} />
                    <span className="text-sm text-muted-foreground tabular-nums">{done}/{all.length}</span>
                  </div>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-foreground/10"><div className="h-full rounded-full bg-(--level) transition-[width] duration-700" style={{ width: `${(done / all.length) * 100}%` }} /></div>
                </li>
              )
            })}
          </ul>
          <Rewards t={t.rewards} close={t.close} />
          <Today lang={lang} solved={solved} t={t.today} share={t.share} close={t.close} />
          {frontier.length > 0 && <a href="#frontier" className="flex items-center gap-2 border-t border-foreground/10 px-5 py-3 text-sm text-muted-foreground hover:text-foreground sm:px-6"><Telescope size={16} aria-hidden="true" />{t.more}<ArrowDown size={14} aria-hidden="true" /></a>}
        </div></div>
      </div>
    </section>
  )
}
