'use client'
import Editor, { loader, type Monaco } from '@monaco-editor/react'
import type { editor } from 'monaco-editor'
import { ArrowRight, CircleCheck, Medal, RotateCcw, Trophy } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { markSolved, useProgress } from '@/lib/progress-store'
import type { Gain } from '@/lib/rewards'
import { useTheme } from '@/lib/theme'
import type { Answer, TestCase } from '@/lib/content'
import type { Contribution } from '@/lib/contribution'
import type { Messages } from '@/lib/messages'
import { Celebration, prizesOf, type Prize } from './celebration'
import { Compare } from './compare'
import { Contribute } from './contribute'
import { Trace } from './trace'
import { button } from './ui/button'

loader.config({ paths: { vs: '/monaco/vs' } })

type Props = {
  slug: string
  template: string
  tests: string
  utils: string
  compilerOptions?: Record<string, boolean>
  next: { href: string; title: string } | null
  /** The site already has a solution of this challenge. */
  solved: boolean
  cases: TestCase[]
  answers: Answer[]
  challenge: Contribution
  texts: Pick<Messages, 'rewards' | 'contribute' | 'trace' | 'mismatch' | 'compare'>
  t: Record<'yourCode' | 'tests' | 'loading' | 'checking' | 'pass' | 'untouched' | 'errors' | 'failed' | 'reset' | 'next' | 'solved' | 'auto' | 'check' | 'edited' | 'checkedBy', string>
}
type Status = { kind: 'loading' | 'checking' | 'untouched' | 'edited' | 'failed' } | { kind: 'pass'; code: string } | { kind: 'errors'; count: number; mismatches: Mismatch[] }
type Mismatch = { call: string; want: string; got: string }

const TONE: Record<Status['kind'], string> = {
  loading: 'text-muted-foreground', checking: 'text-muted-foreground', untouched: 'text-muted-foreground', edited: 'text-muted-foreground',
  errors: 'bg-primary/8 text-primary', failed: 'bg-primary/8 text-primary', pass: 'bg-success/10 text-success',
}
const AUTO_KEY = 'typeclimb:autocheck'
const OWNER = 'typeclimb'
const editorOptions: editor.IStandaloneEditorConstructionOptions = {
  minimap: { enabled: false }, fontSize: 14, renderLineHighlight: 'none', overviewRulerBorder: false, overviewRulerLanes: 0, hideCursorInOverviewRuler: true, tabSize: 2, scrollBeyondLastLine: false, automaticLayout: true,
  lineNumbersMinChars: 3, padding: { top: 12, bottom: 12 }, scrollbar: { alwaysConsumeMouseWheel: false, verticalScrollbarSize: 8, horizontalScrollbarSize: 8 }, wordWrap: 'on', fixedOverflowWidgets: true,
}

const readDraft = (key: string) => { try { return localStorage.getItem(key) } catch { return null } }
const writeDraft = (key: string, value: string | null) => {
  try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value) } catch { /* storage unavailable */ }
}

function configure(monaco: Monaco, utils: string, compilerOptions: Props['compilerOptions']) {
  for (const [name, base, card] of [['climb-light', 'vs', '#ffffff'], ['climb-dark', 'vs-dark', '#121820']] as const) {
    monaco.editor.defineTheme(name, { base, inherit: true, rules: [], colors: { 'editor.background': card, 'editorGutter.background': card } }) // --card
  }
  const { typescriptDefaults: ts } = monaco.typescript
  // Same options as scripts/check-solutions.mjs.
  ts.setCompilerOptions({
    target: monaco.typescript.ScriptTarget.ESNext,
    module: monaco.typescript.ModuleKind.ESNext,
    moduleResolution: 100, // Bundler
    moduleDetection: 3, // Force
    strict: true, noEmit: true, allowNonTsExtensions: true, types: [],
    ...compilerOptions,
  })
  // The two visible editors are halves of one file, so errors come from the combined check below.
  ts.setDiagnosticsOptions({ noSemanticValidation: true, noSyntaxValidation: true, noSuggestionDiagnostics: true })
  ts.setExtraLibs([{ content: utils, filePath: 'file:///node_modules/@type-challenges/utils/index.d.ts' }])
}

export function Workbench({ slug, template, tests, utils, compilerOptions, next, solved: published, cases, answers, challenge, texts, t }: Props) {
  const draftKey = `typeclimb:draft:${slug}`
  const { progress } = useProgress()
  const [auto, setAuto] = useState(true)
  const live = useRef(true) // `auto` for callbacks the editor keeps
  const [gain, setGain] = useState<Gain | null>(null)
  const [prizes, setPrizes] = useState<Prize[] | null>(null)
  const [draft, setDraft] = useState(template)
  const [status, setStatus] = useState<Status>({ kind: 'loading' })
  const theme = useTheme() === 'dark' ? 'climb-dark' : 'climb-light'
  const monacoRef = useRef<Monaco>(null)
  const code = useRef<editor.IStandaloneCodeEditor>(null)
  const testView = useRef<editor.IStandaloneCodeEditor>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const run = useRef(0)

  useEffect(() => {
    live.current = readDraft(AUTO_KEY) !== 'off'
    setAuto(live.current)
    loader.init().catch((error: { type?: string }) => { if (error?.type !== 'cancelation') setStatus({ kind: 'failed' }) })
    return () => {
      clearTimeout(timer.current)
      run.current = -1
      const monaco = monacoRef.current
      for (const part of ['check', 'values']) monaco?.editor.getModel(monaco.Uri.parse(`file:///${part}/${slug}.ts`))?.dispose()
    }
  }, [slug])

  async function verify() {
    const monaco = monacoRef.current
    const answer = code.current?.getModel()
    const testModel = testView.current?.getModel()
    if (!monaco || !answer || !testModel || run.current < 0) return
    const id = ++run.current
    const source = answer.getValue()
    // @ts-nocheck would silence the tests as well; same length keeps the offsets right.
    const head = `${source.replaceAll('@ts-nocheck', '           ')}\n`
    const uri = monaco.Uri.parse(`file:///check/${slug}.ts`)
    const combined = monaco.editor.getModel(uri) ?? monaco.editor.createModel('', 'typescript', uri)
    // One fixed line ending, so that offsets match in all three models.
    combined.setEOL(monaco.editor.EndOfLineSequence.LF)
    combined.setValue(head + tests)
    try {
      const worker = await (await monaco.typescript.getTypeScriptWorker())(uri)
      const found: Diagnostic[] = (await Promise.all([worker.getSyntacticDiagnostics(uri.toString()), worker.getSemanticDiagnostics(uri.toString())])).flat()
      if (id !== run.current) return
      const markers = (model: editor.ITextModel, from: number, to: number) => found
        .filter(d => (d.start ?? 0) >= from && (d.start ?? 0) < to)
        .map(d => {
          const start = model.getPositionAt((d.start ?? 0) - from)
          const end = model.getPositionAt((d.start ?? 0) - from + (d.length ?? 1))
          return {
            severity: monaco.MarkerSeverity.Error,
            message: flatten(d.messageText),
            startLineNumber: start.lineNumber, startColumn: start.column, endLineNumber: end.lineNumber, endColumn: end.column,
          }
        })
      monaco.editor.setModelMarkers(answer, OWNER, markers(answer, 0, head.length))
      monaco.editor.setModelMarkers(testModel, OWNER, markers(testModel, head.length, Infinity))
      if (source.trim() === template.trim()) setStatus({ kind: 'untouched' })
      else if (found.length) {
        const broken = cases.filter(c => found.some(d => (d.start ?? 0) - head.length >= c.from && (d.start ?? 0) - head.length < c.to)).slice(0, 3)
        const mismatches = await compareValues(monaco, slug, head + tests, broken).catch(() => [])
        if (id === run.current) setStatus({ kind: 'errors', count: found.length, mismatches })
      }
      else { setStatus({ kind: 'pass', code: source })
        const won = markSolved(slug)
        if (won) { // a later check of the same answer must not hide it
          setGain(won)
          if (prizesOf(won).length) setPrizes(prizesOf(won))
        }
      }
    } catch {
      if (id === run.current) setStatus({ kind: 'failed' })
    }
  }

  /** The last result stays until the new one is ready, so nothing flickers while typing. */
  function changed() {
    clearTimeout(timer.current)
    if (live.current) { timer.current = setTimeout(verify, 700); return }
    run.current++ // drop a check that is still under way
    const monaco = monacoRef.current
    for (const view of [code, testView]) { const model = view.current?.getModel(); if (model) monaco?.editor.setModelMarkers(model, OWNER, []) }
    setStatus({ kind: 'edited' })
  }
  function toggleAuto() {
    clearTimeout(timer.current)
    live.current = !auto
    writeDraft(AUTO_KEY, auto ? 'off' : null)
    setAuto(!auto)
    if (!auto) void verify()
  }

  function onMount(which: typeof code) {
    return (instance: editor.IStandaloneCodeEditor, monaco: Monaco) => {
      which.current = instance
      monacoRef.current = monaco
      run.current = Math.max(run.current, 0)
      if (code.current && testView.current) { setStatus({ kind: 'checking' }); void verify() }
    }
  }

  const solved = Boolean(progress[slug])
  const message = status.kind === 'errors' ? `${t.errors} ${status.count}` : t[status.kind]
  return (
    <section aria-label={t.yourCode} className="overflow-hidden rounded-xl border bg-card shadow-sm lg:sticky lg:top-20">
      <Celebration prizes={prizes} onClose={() => setPrizes(null)} t={texts.rewards} />
      <div className="flex min-h-12 flex-wrap items-center gap-x-3 border-b px-4 max-sm:py-1.5">
        <h2 className="me-auto text-sm font-medium">{t.yourCode}</h2>
        {solved && <span className="flex items-center gap-1.5 text-sm font-medium text-success"><CircleCheck size={16} aria-hidden="true" />{t.solved}</span>}
        <button role="switch" aria-checked={auto} onClick={toggleAuto} className="group flex h-8 items-center gap-2 text-sm">
          <span className="flex h-5 w-9 items-center rounded-full bg-input p-0.5 transition-colors group-aria-checked:bg-success"><span className="size-4 rounded-full bg-white shadow-sm transition-transform group-aria-checked:translate-x-4 rtl:group-aria-checked:-translate-x-4" /></span>
          {t.auto}
        </button>
        <button className={button('ghost', 'sm')} onClick={() => { code.current?.setValue(template); writeDraft(draftKey, null) }}><RotateCcw size={14} aria-hidden="true" />{t.reset}</button>
      </div>
      <div dir="ltr" className="h-[max(15rem,36vh)]">
        <Editor
          path={`file:///answer/${slug}.ts`}
          language="typescript"
          defaultValue={template}
          theme={theme}
          options={editorOptions}
          loading={t.loading}
          beforeMount={monaco => configure(monaco, utils, compilerOptions)}
          onMount={(instance, monaco) => {
            const saved = readDraft(draftKey) ?? template
            instance.setValue(saved)
            setDraft(saved)
            instance.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => void verify())
            onMount(code)(instance, monaco)
          }}
          onChange={value => {
            setDraft(value ?? '')
            writeDraft(draftKey, value === undefined || value === template ? null : value)
            if (testView.current) changed()
          }}
        />
      </div>
      <div role="status" className={`flex min-h-14 flex-wrap items-center justify-between gap-3 border-y px-4 py-2.5 text-sm font-medium ${TONE[status.kind]}`}>
        <span>{message}</span>
        {status.kind === 'pass' && gain && (
          <span className="me-auto flex flex-wrap items-center gap-x-3 gap-y-1">
            {gain.xp > 0 && <b className="rounded-full bg-success/15 px-2.5 py-0.5 text-xs" dir="ltr">+{gain.xp} XP</b>}
            {gain.rank && <span className="flex items-center gap-1.5"><Trophy size={15} aria-hidden="true" />{texts.rewards.newRank.replace('{name}', texts.rewards.ranks[gain.rank - 1])}</span>}
            {gain.badges.map(b => <span key={b} className="flex items-center gap-1.5"><Medal size={15} aria-hidden="true" />{texts.rewards.newBadge.replace('{name}', texts.rewards.badges[b].name)}</span>)}
          </span>
        )}
        {!auto && status.kind !== 'pass' && <button className={button('primary', 'sm')} title="Ctrl/⌘ + Enter" onClick={() => void verify()}>{t.check}</button>}
        {status.kind === 'pass' && next && <Link className={button('primary', 'sm')} href={next.href}>{t.next}: {next.title}<ArrowRight size={14} aria-hidden="true" /></Link>}
      </div>
      {status.kind === 'errors' && status.mismatches.length > 0 && (
        <section className="border-b p-4 text-sm" aria-label={texts.mismatch.title}>
          <h2 className="font-semibold">{texts.mismatch.title}</h2>
          <ul className="mt-3 grid gap-3">
            {status.mismatches.map(m => (
              <li key={m.call} className="rounded-lg border p-3">
                <code className="font-mono text-xs wrap-anywhere whitespace-pre-wrap">{m.call}</code>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                  <dt className="text-muted-foreground">{texts.mismatch.want}</dt><dd className="font-mono text-xs/5 wrap-anywhere whitespace-pre-wrap text-success">{m.want}</dd>
                  <dt className="text-muted-foreground">{texts.mismatch.got}</dt><dd className="font-mono text-xs/5 wrap-anywhere whitespace-pre-wrap text-primary">{m.got}</dd>
                </dl>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">{texts.mismatch.more}</p>
        </section>
      )}
      {status.kind === 'pass' && (published
        ? <Compare code={status.code} answers={answers} challenge={challenge} t={texts.compare} send={texts.contribute} />
        : <Contribute kind="first" code={status.code} challenge={challenge} t={texts.contribute} />)}
      {cases.length > 0 && draft.trim() !== template.trim() && <Trace cases={cases} code={draft} request={{ tests, utils, options: compilerOptions }} t={texts.trace} />}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b px-4 py-3"><h2 className="text-sm font-medium">{t.tests}</h2><p className="text-xs text-muted-foreground">{t.checkedBy}</p></div>
      <div dir="ltr" className="h-[max(12rem,28vh)]">
        <Editor
          path={`file:///tests/${slug}.ts`}
          language="typescript"
          defaultValue={tests}
          theme={theme}
          options={{ ...editorOptions, readOnly: true, domReadOnly: true }}
          loading=""
          beforeMount={monaco => configure(monaco, utils, compilerOptions)}
          onMount={onMount(testView)}
        />
      </div>
    </section>
  )
}

/** Asks the compiler what the failing tests expected and what they got. */
async function compareValues(monaco: Monaco, slug: string, source: string, cases: TestCase[]): Promise<Mismatch[]> {
  if (!cases.length) return []
  const uri = monaco.Uri.parse(`file:///values/${slug}.ts`)
  const names = cases.flatMap((_, i) => [`__want${i}`, `__got${i}`])
  const text = `${source}\n;${cases.map((c, i) => `type __want${i} = ${c.want}\ntype __got${i} = ${c.got}\n`).join('')}`
  const model = monaco.editor.getModel(uri) ?? monaco.editor.createModel('', 'typescript', uri)
  model.setEOL(monaco.editor.EndOfLineSequence.LF)
  model.setValue(text)
  const worker = await (await monaco.typescript.getTypeScriptWorker())(uri)
  const shown = await Promise.all(names.map(async name => {
    const info = (await worker.getQuickInfoAtPosition(uri.toString(), text.lastIndexOf(`type ${name} `) + 6)) as { displayParts?: { text: string }[] } | undefined
    return info?.displayParts?.map(p => p.text).join('').replace(/^type \w+ = /, '') ?? ''
  }))
  // The same words on both sides explain nothing; the compiler message stays in the tests.
  return cases.map((c, i) => ({ call: c.got, want: shown[i * 2], got: shown[i * 2 + 1] })).filter(m => m.want && m.got && m.want !== m.got)
}

type Diagnostic = { start?: number; length?: number; messageText: Chain }
type Chain = string | { messageText: string; next?: Chain[] }
const flatten = (m: Chain, depth = 0): string =>
  typeof m === 'string' ? m : [`${'  '.repeat(depth)}${m.messageText}`, ...(m.next ?? []).map(n => flatten(n, depth + 1))].join('\n')
