'use client'
import { Scale } from 'lucide-react'
import { useState } from 'react'
import type { Answer } from '@/lib/content'
import { size, type Contribution } from '@/lib/contribution'
import type { Messages } from '@/lib/messages'
import { Contribute } from './contribute'
import { button } from './ui/button'

/** Shown after a pass: the visitor's answer next to the published ones, shortest first. */
export function Compare({ code, answers, challenge, t, send }: { code: string; answers: Answer[]; challenge: Contribution; t: Messages['compare']; send: Messages['contribute'] }) {
  const [adding, setAdding] = useState(false)
  const mine = size(code)
  const rows = [{ name: t.you, code: '', length: mine }, ...answers.map(a => ({ name: a.by ?? t.explained, code: a.code, length: size(a.code) }))].sort((a, b) => a.length - b.length)
  const best = rows[0].length
  // The same text again adds nothing for other readers.
  const known = answers.some(a => a.code.replace(/\s+/g, '') === code.replace(/\s+/g, ''))
  const line = (row: (typeof rows)[number]) => (
    <>
      <span className="min-w-0 truncate font-medium">{row.name}</span>
      {row.length === best && <span className="rounded-full bg-success/12 px-2 py-0.5 text-xs font-medium text-success">{t.shortest}</span>}
      <span className="ms-auto shrink-0 text-muted-foreground tabular-nums">{row.length} {t.chars}</span>
    </>
  )
  return (
    <section className="border-b p-4" aria-label={t.title}>
      <h2 className="flex items-center gap-2 text-sm font-semibold"><Scale size={16} className="text-primary" aria-hidden="true" />{t.title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{answers.every(a => mine < size(a.code)) ? t.win : t.text}</p>
      <ul className="mt-3 grid gap-1.5 text-sm">
        {rows.map((row, i) => (
          <li key={i} className={`rounded-lg border ${row.code ? '' : 'border-primary/40 bg-primary/6'}`}>
            {row.code ? (
              <details>
                <summary className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-muted">{line(row)}</summary>
                <pre className="overflow-x-auto border-t p-3 font-mono text-xs leading-relaxed">{row.code}</pre>
              </details>
            ) : <p className="flex items-center gap-2 px-3 py-2">{line(row)}</p>}
          </li>
        ))}
      </ul>
      {!known && !adding && <button className={`${button('outline', 'sm')} mt-3`} onClick={() => setAdding(true)}>{send.other}</button>}
      {!known && adding && <div className="mt-4"><Contribute kind="another" challenge={challenge} code={code} t={send} /></div>}
    </section>
  )
}
