import { isLocale, LANGUAGE_COOKIE, type Locale } from './locales'

const YEAR = 60 * 60 * 24 * 365

export function savedLanguage(): Locale | null {
  const value = document.cookie.split('; ').find(c => c.startsWith(`${LANGUAGE_COOKIE}=`))?.slice(LANGUAGE_COOKIE.length + 1)
  return isLocale(value) ? value : null
}
export function saveLanguage(locale: Locale) {
  document.cookie = `${LANGUAGE_COOKIE}=${locale}; path=/; max-age=${YEAR}; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`
}
/** Best effort: the choice already works in this browser. */
export const sendLanguage = (locale: Locale) => fetch('/api/language', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ locale }) }).catch(() => {})

/**
 * Brings the browser and the account together. The account wins; without a choice there, it takes this browser's.
 * Only signing in moves the open page: a link to another language must stay readable later on.
 */
export function syncLanguage(account: Locale | null, justSignedIn: boolean) {
  if (!account) {
    const picked = savedLanguage()
    if (picked) void sendLanguage(picked)
    return
  }
  saveLanguage(account)
  const path = location.pathname.replace(/^\/[^/]+/, `/${account}`)
  if (justSignedIn && path !== location.pathname) location.replace(path + location.search + location.hash)
}
