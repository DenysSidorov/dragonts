'use client'
import { Footprints } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { TestCase } from '@/lib/content'
import type { Messages } from '@/lib/messages'
import type { Step } from '@/lib/trace'
import type { TraceAnswer, TraceRequest } from '@/lib/trace.worker'
import { button } from './ui/button'

/** An endless type must not keep the tab busy. The first run also downloads the compiler. */
const TIMEOUT = 45_000
type Props = { cases: TestCase[]; code: string; request: Omit<TraceRequest, 'source' | 'expression'>; t: Messages['trace'] }
type State = { kind: 'idle' | 'loading' | 'failed' } | { kind: 'done'; steps: Step[]; code: string }

/** Follows one call from the tests through the visitor's own code. */
export function Trace({ cases, code, request, t }: Props) {
  const calls = [...new Set(cases.map(c => c.got))]
  const [call, setCall] = useState(calls[0])
  const [state, setState] = useState<State>({ kind: 'idle' })
  const worker = useRef<Worker>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const stop = () => { clearTimeout(timer.current); worker.current?.terminate(); worker.current = null }
  useEffect(() => stop, [])

  function run(expression: string) {
    const fail = () => { stop(); setState({ kind: 'failed' }) }
    clearTimeout(timer.current)
    worker.current ??= new Worker(new URL('../lib/trace.worker.ts', import.meta.url), { type: 'module' })
    worker.current.onerror = fail
    worker.current.onmessage = ({ data }: MessageEvent<TraceAnswer>) => {
      if ('failed' in data) return fail()
      clearTimeout(timer.current)
      setState({ kind: 'done', steps: data.steps, code })
    }
    timer.current = setTimeout(fail, TIMEOUT)
    setState({ kind: 'loading' })
    worker.current.postMessage({ ...request, source: code, expression } satisfies TraceRequest)
  }

  const label = (step: Step) => t[step.kind].replace('{name}', step.name ?? '')
  return (
    <section className="border-b p-4" aria-label={t.title}>
      <h2 className="flex items-center gap-2 text-sm font-semibold"><Footprints size={16} className="text-primary" aria-hidden="true" />{t.title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <select value={call} onChange={e => { setCall(e.target.value); if (state.kind === 'done') run(e.target.value) }} disabled={state.kind === 'loading'} aria-label={t.pick} dir="ltr" className="h-9 min-w-0 flex-1 basis-48 rounded-lg border border-input bg-background px-2.5 font-mono text-base sm:text-sm">
          {calls.map(c => <option key={c} value={c}>{c.replace(/\s*\n\s*/g, ' ')}</option>)}
        </select>
        <button className={button('outline')} onClick={() => run(call)} disabled={state.kind === 'loading'}>{state.kind === 'done' ? t.again : t.open}</button>
      </div>
      <p role="status" className="text-sm text-muted-foreground not-empty:mt-3">
        {state.kind === 'loading' ? t.loading : state.kind === 'failed' ? t.failed : state.kind === 'done' && state.code !== code ? t.stale : ''}
      </p>
      {state.kind === 'done' && (
        <ol className="trace mt-4 max-h-112 overflow-y-auto" tabIndex={0} aria-label={t.title}>
          {state.steps.map((step, i) => (
            <li key={i} className={`trace-step trace-${step.kind}`} style={{ animationDelay: `${Math.min(i, 12) * 90}ms` }}>
              <p className="text-sm text-muted-foreground">{label(step)}</p>
              {step.check && <p className="mt-1 font-mono text-xs wrap-anywhere text-muted-foreground"><b className="font-medium text-foreground">{step.check}</b> extends <b className="font-medium text-foreground">{step.against}</b></p>}
              {step.found && step.found.length > 0 && <p className="mt-1.5 flex flex-wrap gap-1.5">{step.found.map(f => <code key={f} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs wrap-anywhere">{f}</code>)}</p>}
              <pre className="mt-1.5 font-mono text-sm wrap-anywhere whitespace-pre-wrap">{step.text}</pre>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
