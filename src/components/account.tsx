'use client'
import { Dialog } from '@base-ui/react/dialog'
import { Menu } from '@base-ui/react/menu'
import { createAuthClient } from 'better-auth/react'
import { CloudOff, LogOut, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { forgetAccount, syncBeforeSignOut, useProgress } from '@/lib/progress-store'
import type { Messages } from '@/lib/messages'
import { button } from './ui/button'

const client = createAuthClient()
type T = Messages['account']

export function Account({ t }: { t: T }) {
  const { signInEnabled, user, syncFailed } = useProgress()
  const [failed, setFailed] = useState(false)
  const [unsaved, setUnsaved] = useState(false)

  async function signOut(force = false) {
    setFailed(false)
    if (!force) {
      const sync = await syncBeforeSignOut()
      if (sync === 'expired') return // already signed out; unsaved progress waits here for the next sign-in
      setUnsaved(sync === 'failed')
      if (sync === 'failed') return
    }
    const { error } = await client.signOut().catch(() => ({ error: true }))
    setFailed(Boolean(error))
    if (!error) forgetAccount()
  }

  const [asking, setAsking] = useState(false)
  const [deleteFailed, setDeleteFailed] = useState(false)
  async function deleteAccount() {
    const { error } = await client.deleteUser().catch(() => ({ error: true }))
    setDeleteFailed(Boolean(error))
    if (!error) { setAsking(false); forgetAccount() }
  }

  if (!user) return signInEnabled ? <SignIn t={t} /> : null
  return (
    <>
      {syncFailed && <span role="status" title={t.syncError} className="text-warning"><CloudOff size={18} aria-hidden="true" /><span className="sr-only">{t.syncError}</span></span>}
      <Menu.Root modal={false} onOpenChange={() => { setFailed(false); setUnsaved(false) }}>
        <Menu.Trigger aria-label={user.name} className="flex size-9 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary uppercase hover:bg-primary/25">
          {[...user.name.trim()][0] ?? '?'}
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="end" sideOffset={6} collisionPadding={12} className="z-50 outline-none">
            <Menu.Popup className="popup max-w-72 min-w-48 p-1.5">
              <p className="truncate px-2.5 py-2 text-sm font-medium">{user.name}</p>
              {failed && <p role="alert" className="px-2.5 pb-2 text-sm text-primary">{t.failed}</p>}
              {unsaved && !failed && <p role="alert" className="px-2.5 pb-2 text-sm text-primary">{t.unsaved}</p>}
              <Menu.Item closeOnClick={false} onClick={() => signOut()} className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm outline-none data-highlighted:bg-muted">
                <LogOut size={16} aria-hidden="true" />{t.signOut}
              </Menu.Item>
              {unsaved && (
                <Menu.Item closeOnClick={false} onClick={() => signOut(true)} className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-primary outline-none data-highlighted:bg-muted">
                  <LogOut size={16} aria-hidden="true" />{t.signOutAnyway}
                </Menu.Item>
              )}
              <Menu.Item onClick={() => { setDeleteFailed(false); setAsking(true) }} className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-muted-foreground outline-none data-highlighted:bg-muted">
                <Trash2 size={16} aria-hidden="true" />{t.delete}
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <Dialog.Root open={asking} onOpenChange={setAsking}>
        <Dialog.Portal>
          <Dialog.Backdrop className="backdrop" />
          <Dialog.Popup className="popup dialog max-w-sm">
            <Dialog.Title className="text-xl font-semibold tracking-tight">{t.delete}</Dialog.Title>
            <Dialog.Description className="mt-1.5 text-sm text-muted-foreground">{t.confirm}</Dialog.Description>
            {deleteFailed && <p role="alert" className="mt-3 text-sm text-primary">{t.deleteFailed}</p>}
            <div className="mt-5 flex gap-2.5"><button className={button('primary')} onClick={deleteAccount}>{t.yes}</button><Dialog.Close className={button('outline')}>{t.no}</Dialog.Close></div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}

function SignIn({ t }: { t: T }) {
  const { providers } = useProgress()
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const connected = providers.length > 0

  async function social(provider: 'google' | 'github') {
    setBusy(true)
    setFailed(false)
    const result = await client.signIn.social({ provider, callbackURL: location.pathname }).catch(() => ({ error: true }))
    if (result.error) { setFailed(true); setBusy(false) }
  }

  return (
    <Dialog.Root onOpenChange={() => setFailed(false)}>
      <Dialog.Trigger className={button('primary')}>{t.signIn}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="backdrop" />
        <Dialog.Popup className="popup dialog max-w-sm">
          <Dialog.Close aria-label={t.close} className={`${button('ghost', 'sm')} absolute top-3 end-3`}><X size={16} aria-hidden="true" /></Dialog.Close>
          <Dialog.Title className="text-xl font-semibold tracking-tight">{t.signIn}</Dialog.Title>
          <Dialog.Description className="mt-1.5 text-sm text-muted-foreground">{t.lead}</Dialog.Description>
          <div className="mt-5 grid gap-2.5">
            {(connected ? providers : (['github', 'google'] as const)).map(p => <button key={p} type="button" onClick={() => social(p)} disabled={busy || !connected} className={`${button('outline')} h-11 w-full`}>{t[p]}</button>)}
          </div>
          {!connected && <p className="mt-4 text-sm text-muted-foreground">{t.soon}</p>}
          {failed && <p role="alert" className="mt-4 text-sm text-primary">{t.failed}</p>}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
