'use client'
import { useSyncExternalStore } from 'react'
import { syncLanguage } from './language'
import type { Locale } from './locales'
import { forgetRewards, gainOf, type Gain } from './rewards'
import { dayOf, mergeProgress, type Progress } from './progress'

const KEY = 'typeclimb:progress'
/** Days on which something was solved here, repeats included. Stays in this browser. */
const DAYS = 'typeclimb:days'
/** Id of the account this browser's progress belongs to; absent for guests. */
const OWNER = 'typeclimb:owner'
/** A stuck request counts as failed after this many milliseconds. */
const TIMEOUT = 10_000

export type User = { id: string; name: string; image?: string | null }
type State = { progress: Progress; days: number[]; ready: boolean; signInEnabled: boolean; providers: ('google' | 'github')[]; user: User | null; syncFailed: boolean }

const initial: State = { progress: {}, days: [], ready: false, signInEnabled: false, providers: [], user: null, syncFailed: false }
let state = initial
let started = false
const listeners = new Set<() => void>()
const set = (patch: Partial<State>) => { state = { ...state, ...patch }; listeners.forEach(l => l()) }

function load(): Progress {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') } catch { return {} }
}
function loadDays(): number[] {
  try { const days: unknown = JSON.parse(localStorage.getItem(DAYS) ?? '[]'); return Array.isArray(days) ? days.filter(d => Number.isInteger(d)) : [] } catch { return [] }
}
function save(progress: Progress) {
  try { localStorage.setItem(KEY, JSON.stringify(progress)) } catch { /* private mode: keep it in memory */ }
  set({ progress })
}

/** Reads who is signed in and merges this browser's progress with the account. */
export async function refreshAccount() {
  try {
    const session = await fetch('/api/progress', { signal: AbortSignal.timeout(TIMEOUT) })
    if (!session.ok) throw new Error(String(session.status))
    const { enabled, providers, user, locale } = (await session.json()) as { enabled: boolean; providers: State['providers']; user: User | null; locale: Locale | null }
    set({ signInEnabled: enabled, providers, user })
    if (!user) return
    // Another account used this browser: never mix its progress into this one.
    const owner = localStorage.getItem(OWNER)
    const local = owner && owner !== user.id ? {} : load()
    const response = await fetch('/api/progress', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ progress: local }), signal: AbortSignal.timeout(TIMEOUT) })
    if (!response.ok) throw new Error(String(response.status))
    const remote = ((await response.json()) as { progress: Progress }).progress
    localStorage.setItem(OWNER, user.id)
    // Keep anything solved while the request was in flight.
    save(mergeProgress(remote, owner && owner !== user.id ? {} : load()))
    set({ syncFailed: false })
    syncLanguage(locale, owner !== user.id)
  } catch {
    set({ syncFailed: true })
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (!started) {
    started = true
    set({ progress: load(), days: loadDays(), ready: true })
    void refreshAccount()
    addEventListener('storage', e => { if (e.key === KEY || e.key === DAYS) set({ progress: load(), days: loadDays() }) })
  }
  return () => { listeners.delete(listener) }
}

export function useProgress(): State {
  return useSyncExternalStore(subscribe, () => state, () => initial)
}

/** For event handlers; components read `useProgress`. */
export const isSignedIn = () => state.user !== null

/** Records a solve and tells what it brought. */
export function markSolved(slug: string): Gain | null {
  const before = { progress: state.progress, days: state.days }
  const today = dayOf(Date.now())
  if (!state.days.includes(today)) {
    const days = [...loadDays(), today]
    try { localStorage.setItem(DAYS, JSON.stringify(days)) } catch { /* private mode */ }
    set({ days })
  }
  if (!state.progress[slug]) {
    save({ ...load(), [slug]: new Date().toISOString() })
    if (state.user) void refreshAccount()
  }
  return gainOf(slug, before, state)
}

/** Last sync before signing out, because signing out clears this browser. `expired`: the session is already over. */
export async function syncBeforeSignOut(): Promise<'synced' | 'failed' | 'expired'> {
  await refreshAccount()
  if (!state.user) return 'expired'
  return state.syncFailed ? 'failed' : 'synced'
}

/** Signed-out browsers forget the account's progress; it stays on the server. */
export function forgetAccount() {
  localStorage.removeItem(OWNER)
  localStorage.removeItem(DAYS)
  forgetRewards()
  save({})
  set({ user: null, days: [] })
}
