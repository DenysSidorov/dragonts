'use client'
import { Copy, GitPullRequest, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { isLogin, MAX_CODE, MAX_EXPLANATION, newFileUrl, solutionFile, type Contribution } from '@/lib/contribution'
import type { Messages } from '@/lib/messages'
import { REPOSITORY } from '@/lib/site'
import { button } from './ui/button'

const LOGIN = 'typeclimb:github'
const field = 'mt-1.5 block w-full rounded-lg border border-input bg-background px-3 text-base font-normal placeholder:text-muted-foreground sm:text-sm'
const remember = (key: string, value: string) => { try { localStorage.setItem(key, value) } catch { /* storage unavailable */ } }

/** Offers a solution to the project: the first one with its explanation page, another one as a single file. Nothing is sent from here: GitHub opens with the file filled in. */
export function Contribute({ kind, challenge, code, t }: { kind: 'first' | 'another'; challenge: Contribution; code: string; t: Messages['contribute'] }) {
  const sentKey = `typeclimb:sent:${challenge.slug}`
  const [text, setText] = useState('')
  const [login, setLogin] = useState('')
  const [sent, setSent] = useState(false)
  const [asked, setAsked] = useState(false)
  const [copied, setCopied] = useState<'no' | 'yes' | 'refused'>('no')
  useEffect(() => { try { setLogin(localStorage.getItem(LOGIN) ?? ''); setSent(localStorage.getItem(sentKey) !== null) } catch { /* storage unavailable */ } }, [sentKey])

  const first = kind === 'first'
  const named = isLogin(login)
  const tooLong = code.length > MAX_CODE
  const file = first ? solutionFile(challenge, code, text, named ? login : '') : `${code.trim()}\n`
  const { url, filled } = newFileUrl(
    REPOSITORY,
    first ? `content/solutions/en/${challenge.slug}.md` : `content/alternatives/${challenge.slug}/${login}.ts`,
    `${first ? 'Add a solution' : 'Add another solution'} for ${challenge.slug}`,
    file,
  )
  const copy = () => navigator.clipboard.writeText(file).then(() => setCopied('yes'), () => setCopied('refused'))
  function open(event: React.MouseEvent) {
    if (!named) { event.preventDefault(); setAsked(true); return }
    if (!filled) void copy()
    remember(LOGIN, login)
    remember(sentKey, new Date().toISOString())
    setSent(true)
  }

  return (
    <div className={first ? 'border-b p-4' : ''}>
      {first && <><h2 className="font-semibold">{t.title}</h2><p className="mt-1 text-sm text-muted-foreground">{t.text}</p></>}
      <ol className="mt-3 grid gap-2 text-sm">
        {t.steps.map((step, i) => <li key={step} className="flex gap-2.5"><span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary" aria-hidden="true">{i + 1}</span>{step}</li>)}
      </ol>
      <label className="mt-4 block text-sm font-medium">
        {t.login} <span className="font-normal text-muted-foreground">· {t.loginHint}</span>
        <input value={login} onChange={e => setLogin(e.target.value.trim().replace(/^@/, ''))} maxLength={39} autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="octocat" dir="ltr" aria-invalid={asked && !named} className={`${field} h-10`} />
      </label>
      {asked && !named && <p role="alert" className="mt-1.5 text-sm text-primary">{t.badLogin}</p>}
      {first && <textarea value={text} onChange={e => { setText(e.target.value); setCopied('no') }} rows={3} dir="auto" maxLength={MAX_EXPLANATION} placeholder={t.how} aria-label={t.how} className={`${field} mt-3 resize-y py-2`} />}
      {tooLong ? <p role="alert" className="mt-3 text-sm text-primary">{t.tooLong}</p> : (
        <>
          {!filled && <p className="mt-2 text-sm text-warning">{t.long}</p>}
          {sent && <p className="mt-3 text-sm text-warning">{t.sent}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <a className={button('primary')} href={url} target="_blank" rel="noopener noreferrer" onClick={open}><GitPullRequest size={16} aria-hidden="true" />{t.send}</a>
            <button className={button('outline')} onClick={() => void copy()}><Copy size={16} aria-hidden="true" />{copied === 'yes' ? t.copied : t.copy}</button>
          </div>
        </>
      )}
      {/* The browser refused the clipboard: show the file so it can be copied by hand. */}
      {copied === 'refused' && <textarea readOnly dir="ltr" value={file} rows={8} aria-label={t.copy} onFocus={e => e.target.select()} className={`${field} mt-3 py-2 font-mono text-xs`} />}
      <p className="mt-3 flex gap-2 text-xs text-muted-foreground"><ShieldCheck size={14} className="mt-px shrink-0" aria-hidden="true" /><span>{t.safe} {t.license}</span></p>
    </div>
  )
}
