import type { Metadata } from 'next'
import { LOCALES, type Locale } from './locales.ts'
import { SITE } from './site.ts'

/** Public address of the site. On Vercel it falls back to the production domain. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
export const SITE_URL = new URL(process.env.BETTER_AUTH_URL || (host ? `https://${host}` : 'http://localhost:3000')).origin

/** Language versions of a page; "x-default" is for everyone else. */
export const versions = (path: string, locales: readonly Locale[] = LOCALES) => ({
  ...Object.fromEntries(locales.map(l => [l, `${SITE_URL}/${l}${path}`])),
  'x-default': `${SITE_URL}/en${path}`,
})

const OG_LOCALE: Record<Locale, string> = { en: 'en_US', es: 'es_ES', fr: 'fr_FR', pt: 'pt_BR', hi: 'hi_IN', bn: 'bn_BD', ar: 'ar_AR', ur: 'ur_PK', uk: 'uk_UA', ru: 'ru_RU', zh: 'zh_CN', ja: 'ja_JP', ko: 'ko_KR' }
type Page = { lang: Locale; path: string; title: string; description: string; image?: string; locales?: readonly Locale[] }

/** Title, description, language versions and the preview shown when a link is shared. */
export function pageMeta({ lang, path, title, description, image = 'home', locales = LOCALES }: Page): Metadata {
  const own = locales.includes(lang)
  const url = `${SITE_URL}/${own ? lang : 'en'}${path}`
  const images = [{ url: `${SITE_URL}/og/${image}.png`, width: 1200, height: 630, alt: title }]
  return {
    title: { absolute: title.includes(SITE) ? title : `${title} · ${SITE}` },
    description,
    alternates: { canonical: url, languages: versions(path, locales) },
    openGraph: { type: 'website', siteName: SITE, title, description, url, locale: OG_LOCALE[lang], images },
    twitter: { card: 'summary_large_image', title, description, images },
    // An untranslated page would only duplicate the English one.
    ...(!own && { robots: { index: false, follow: true } }),
  }
}

/** Facts for search engines. "<" is escaped so that text can never close the script. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') })
