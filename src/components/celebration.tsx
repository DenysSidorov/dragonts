'use client'
import { Dialog } from '@base-ui/react/dialog'
import { ArrowRight, Compass, Crown, Flame, Footprints, Lock, Medal, Mountain, Sprout, Wrench, X, type LucideIcon } from 'lucide-react'
import { useRef, useState, type CSSProperties } from 'react'
import type { Messages } from '@/lib/messages'
import { TOP_RANK, type Badge } from '@/lib/progress'
import type { Gain } from '@/lib/rewards'
import { button } from './ui/button'

export const ICONS: Record<Badge, LucideIcon> = { first: Footprints, easy: Sprout, twenty: Medal, fifty: Mountain, allskills: Wrench, week: Flame, explorer: Compass, summit: Crown }

/** A reward, or a rank by its number. */
export type Prize = Badge | number
/** What deserves the full screen: XP alone does not. */
export const prizesOf = (gain: Gain): Prize[] => [...gain.badges, ...(gain.rank ? [gain.rank] : [])]

const SPARKS = Array.from({ length: 18 }, (_, i) => ({ '--angle': `${i * 20 + (i % 3) * 6}deg`, '--far': `${8 + (i * 5) % 7}rem`, '--wait': `${(i % 5) * 0.06}s` }) as CSSProperties)

/** Full-screen moment for rewards and ranks, one at a time. Closed while `prizes` is null. `own` and `locked` are for looking at one reward later. */
export function Celebration({ prizes, onClose, t, mode = 'new' }: { prizes: Prize[] | null; onClose: () => void; t: Messages['rewards']; mode?: 'new' | 'own' | 'locked' }) {
  const [shown, setShown] = useState(prizes) // kept while the window fades out
  const [step, setStep] = useState(0)
  const popup = useRef<HTMLDivElement>(null)
  if (prizes && prizes !== shown) { setShown(prizes); setStep(0) }
  const prize = shown?.[step]
  if (!shown || prize === undefined) return null

  const isRank = typeof prize === 'number'
  const Icon = isRank ? null : ICONS[prize]
  const last = step === shown.length - 1
  return (
    <Dialog.Root open={prizes !== null} onOpenChange={open => { if (!open) onClose() }}>
      <Dialog.Portal>
        {/* Focus goes to the window, not to a button: the check runs while people type, and Enter must not dismiss it. */}
        <Dialog.Popup ref={popup} initialFocus={popup} className="celebration">
          <div className="flex items-center justify-between">
            <span dir="ltr" className="px-2 text-sm text-muted-foreground tabular-nums">{shown.length > 1 && `${step + 1} / ${shown.length}`}</span>
            <Dialog.Close aria-label={t.close} className="flex size-12 items-center justify-center rounded-full bg-foreground/10 hover:bg-foreground/20"><X size={24} aria-hidden="true" /></Dialog.Close>
          </div>
          {/* A stray tap on a phone must not skip a reward, so only a mouse closes it by clicking the empty space. */}
          <div className="celebration-stage" onClick={e => { if (e.target === e.currentTarget && (e.nativeEvent as PointerEvent).pointerType === 'mouse') onClose() }}>
            <div key={step} className="celebration-prize">
              <div className={`celebration-medal ${mode === 'locked' ? 'celebration-locked' : ''}`} aria-hidden="true">
                {mode !== 'locked' && SPARKS.map((style, i) => <i key={i} style={style} />)}
                <span>{Icon ? <Icon strokeWidth={1.5} /> : <img src="/logo-cutout.svg" alt="" />}</span>
              </div>
              <div>
                <p className={`flex items-center justify-center gap-1.5 text-sm font-medium [@media(max-height:30rem)_and_(min-width:30rem)]:justify-start ${mode === 'locked' ? 'text-muted-foreground' : 'text-primary'}`}>
                  {mode === 'locked' && <Lock size={14} aria-hidden="true" />}{isRank ? t.rankTitle : { new: t.badgeTitle, own: t.ownBadge, locked: t.lockedBadge }[mode]}
                </p>
                <Dialog.Title className="mt-1 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{isRank ? t.ranks[prize - 1] : t.badges[prize].name}</Dialog.Title>
                <Dialog.Description className="mt-2 text-base text-balance text-muted-foreground sm:text-lg">{isRank ? (prize === TOP_RANK ? t.top : <bdi dir="ltr">{prize} / {TOP_RANK}</bdi>) : t.badges[prize].how}</Dialog.Description>
              </div>
            </div>
          </div>
          <button type="button" onClick={() => { if (last) onClose(); else setStep(step + 1) }} className={`${button('primary', 'lg')} h-12 w-full sm:mx-auto sm:w-64`}>
            {last ? (mode === 'new' ? t.done : t.close) : <>{t.more}<ArrowRight size={18} aria-hidden="true" /></>}
          </button>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
