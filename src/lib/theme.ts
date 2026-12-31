'use client'
import { useSyncExternalStore } from 'react'
import { THEME_KEY } from './theme-script'

export type Theme = 'light' | 'dark'

/** Dark unless the visitor picked the light one. */
const current = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

function subscribe(listener: () => void) {
  const observer = new MutationObserver(listener)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}
/** Null while rendering on the server, where the theme is unknown. */
export const useTheme = () => useSyncExternalStore<Theme | null>(subscribe, current, () => null)

/** Switching the language replaces <html> and drops its attributes, so the saved choice is put back. */
export function restoreTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light') document.documentElement.dataset.theme = saved
  } catch { /* storage unavailable */ }
}

export function setTheme(theme: Theme) {
  const apply = () => { document.documentElement.dataset.theme = theme }
  try { localStorage.setItem(THEME_KEY, theme) } catch { /* storage unavailable */ }
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply)
  else apply()
}
