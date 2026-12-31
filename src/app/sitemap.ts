import type { MetadataRoute } from 'next'
import { challenges } from '@/lib/challenges'
import { translatedLocales } from '@/lib/content'
import { LOCALES, type Locale } from '@/lib/locales'
import { SITE_URL, versions } from '@/lib/seo'

/** Every page in every language it really exists in. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries = (path: string, locales: readonly Locale[] = LOCALES) =>
    locales.map(l => ({ url: `${SITE_URL}/${l}${path}`, alternates: { languages: versions(path, locales) } }))
  return [
    ...['', '/authors', '/credits', '/privacy'].flatMap(path => entries(path)),
    ...challenges.flatMap(c => entries(`/challenges/${c.slug}`, translatedLocales(c.slug))),
  ]
}
