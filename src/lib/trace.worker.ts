import ts from 'typescript'
import { createTracer, type Step } from './trace'

export type TraceRequest = { source: string; tests: string; expression: string; utils: string; options?: Record<string, boolean> }
export type TraceAnswer = { steps: Step[] } | { failed: true }

let ready: Promise<ReturnType<typeof createTracer>> | undefined
addEventListener('message', async ({ data }: MessageEvent<TraceRequest>) => {
  let answer: TraceAnswer
  try {
    ready ??= fetch('/ts-libs.json').then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() }).then(libs => createTracer(ts, libs, data.utils))
    answer = { steps: (await ready)(data.source, data.tests, data.expression, data.options) }
  } catch {
    answer = { failed: true }
  }
  postMessage(answer)
})
