'use client'
import { Dialog } from '@base-ui/react/dialog'
import { Lock, Medal, Trophy, X } from 'lucide-react'
import { useState } from 'react'
import type { Messages } from '@/lib/messages'
import { BADGES, TOP_RANK } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { rewardsOf } from '@/lib/rewards'
import { Celebration, ICONS, type Prize } from './celebration'
import { button } from './ui/button'

/** The dragon's rank with the way to the next one, and the rewards earned so far. */
export function Rewards({ t, close }: { t: Messages['rewards']; close: string }) {
  const { progress, days, ready } = useProgress()
  const [viewed, setViewed] = useState<Prize[] | null>(null)
  const [mode, setMode] = useState<'own' | 'locked'>('own') // outlives `viewed` while the window fades out
  if (!ready) return <div className="h-14 border-t border-foreground/10" />
  const { rank, current, needed, badges } = rewardsOf(progress, days)
  const top = rank === TOP_RANK
  return (
    <div className="flex min-h-14 flex-wrap items-center gap-x-6 gap-y-2 border-t border-foreground/10 px-5 py-2.5 text-sm sm:px-6">
      <p className="flex items-center gap-2"><Trophy size={16} className="text-primary" aria-hidden="true" /><b className="font-medium">{t.ranks[rank - 1]}</b></p>
      <div className="flex min-w-48 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
        <span className="h-1.5 min-w-24 flex-1 overflow-hidden rounded-full bg-foreground/10"><span className="block h-full rounded-full bg-primary transition-[width] duration-700" style={{ width: `${top ? 100 : (current / needed) * 100}%` }} /></span>
        <span className="text-muted-foreground tabular-nums">{top ? t.top : `${needed - current} ${t.next.replace('{name}', t.ranks[rank])}`}</span>
      </div>
      <Dialog.Root>
        <Dialog.Trigger className={button('outline', 'sm')}><Medal size={16} aria-hidden="true" />{t.title} <span className="text-muted-foreground tabular-nums">{badges.size}/{BADGES.length}</span></Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop className="backdrop" />
          <Dialog.Popup className="popup dialog max-w-2xl">
            <Dialog.Close aria-label={close} className={`${button('ghost', 'sm')} absolute top-3 end-3`}><X size={16} aria-hidden="true" /></Dialog.Close>
            <Dialog.Title className="text-xl font-semibold tracking-tight">{t.title}</Dialog.Title>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {BADGES.map(b => {
                const Icon = ICONS[b], own = badges.has(b)
                return (
                  <li key={b}>
                    <button type="button" onClick={() => { setMode(own ? 'own' : 'locked'); setViewed([b]) }} className={`flex h-full w-full items-center gap-3 rounded-xl border p-3 text-start transition-colors ${own ? 'border-primary/40 bg-primary/8 hover:bg-primary/15' : 'hover:bg-muted'}`}>
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${own ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}><Icon size={20} aria-hidden="true" /></span>
                    <span className="min-w-0"><b className="block text-sm font-medium">{t.badges[b].name}</b><span className="block text-sm text-muted-foreground">{t.badges[b].how}</span></span>
                    {!own && <Lock size={14} className="ms-auto shrink-0 text-muted-foreground" aria-hidden="true" />}
                    </button>
                  </li>
                )
              })}
            </ul>
            <Celebration prizes={viewed} onClose={() => setViewed(null)} t={t} mode={mode} />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
