'use client'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { path as challenges } from '@/lib/challenges'
import type { Locale } from '@/lib/locales'
import type { Messages } from '@/lib/messages'
import { HEIGHT, ridgeArea, shades, snow, step, WIDTH } from '@/lib/mountain'
import { useProgress } from '@/lib/progress-store'
import { DragonMark } from './dragon-mark'
import { button } from './ui/button'

const top = step(challenges.length)

/** Closing call: the same mountain, seen as the goal. */
export function Summit({ lang, t }: { lang: Locale; t: Messages['summit'] & { start: string; resume: string } }) {
  const { progress } = useProgress()
  const next = challenges.find(c => !progress[c.slug])
  return (
    <section className="finale">
      <div className="wrap relative z-1 text-center">
        <DragonMark className="mx-auto size-32" />
        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.05]">{next ? t.title : t.done}</h2>
        {next && <p className="mx-auto mt-5 max-w-xl text-lg text-(--scene-text)">{t.text}</p>}
        {next && (
          <Link className={`${button('primary', 'lg')} mt-8 shadow-lg shadow-primary/30`} href={`/${lang}/challenges/${next.slug}`}>
            {Object.keys(progress).length ? t.resume : t.start}<ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-72" aria-hidden="true">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="size-full rtl:-scale-x-100">
          <path d={ridgeArea} fill="url(#rock)" />
          {shades.map(d => <path key={d} d={d} fill="url(#shade)" />)}
          {snow.map(d => <path key={d} d={d} fill="var(--snow)" />)}
        </svg>
        <svg viewBox="0 0 24 40" className="absolute h-14 w-8 -translate-y-full rtl:-scale-x-100" style={{ insetInlineStart: `${(top[0] / WIDTH) * 100}%`, top: `${(top[1] / HEIGHT) * 100}%` }}>
          <path d="M1.5 40V1" stroke="var(--foreground)" strokeWidth="2.5" /><path className="scene-flag" d="M3 2q5-2 10 1t10 1l-4 6 4 6q-5 2-10-1T3 14z" fill="var(--primary)" />
        </svg>
      </div>
    </section>
  )
}
