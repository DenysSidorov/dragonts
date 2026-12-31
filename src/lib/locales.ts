export const LOCALES = ['en', 'es', 'fr', 'pt', 'hi', 'bn', 'ar', 'ur', 'uk', 'ru', 'zh', 'ja', 'ko'] as const
export type Locale = (typeof LOCALES)[number]
/** Arabic and Urdu are read from right to left. */
export const directionOf = (locale: Locale) => (locale === 'ar' || locale === 'ur' ? 'rtl' : 'ltr')
export const isLocale = (value: unknown): value is Locale => (LOCALES as readonly unknown[]).includes(value)

/** Holds the language picked in the menu. A cookie, because the server needs it before the first page is sent. */
export const LANGUAGE_COOKIE = 'dragonts_lang'

/** The picked language, then the browser's languages in the reader's order, then English. */
export function pickLocale(picked: string | undefined, acceptLanguage: string | null): Locale {
  if (isLocale(picked)) return picked
  const wanted = (acceptLanguage ?? '').split(',').map((part, i) => {
    const [tag, ...params] = part.trim().toLowerCase().split(';')
    const q = Number(params.find(p => p.trim().startsWith('q='))?.trim().slice(2) ?? 1)
    return { lang: tag.split('-')[0], q: Number.isNaN(q) ? 0 : q, i }
  })
  return wanted.filter(w => w.q > 0).sort((a, b) => b.q - a.q || a.i - b.i).map(w => w.lang).find(isLocale) ?? 'en'
}
