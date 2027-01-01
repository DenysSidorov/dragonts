import { DirectionProvider } from '@base-ui/react/direction-provider'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Account } from '@/components/account'
import { DragonMark } from '@/components/dragon-mark'
import { LanguageSelect } from '@/components/language-select'
import { ThemeToggle } from '@/components/theme-toggle'
import { directionOf, LOCALES, type Locale } from '@/lib/locales'
import { messages } from '@/lib/messages'
import { SITE_URL } from '@/lib/seo'
import { AUTHOR, REPOSITORY, SITE } from '@/lib/site'
import { themeScript } from '@/lib/theme-script'
import '../globals.css'

export const dynamicParams = false
export const generateStaticParams = () => LOCALES.map(lang => ({ lang }))

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE, template: `%s · ${SITE}` },
  // Public: proves to Google Search Console who owns the site. Keep it, or access to the reports is lost.
  verification: { google: 'nmzLkTqua6HZtr4iDpQn8B1GZlRALP_iq3BfOCdiR7g' },
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const lang = (await params).lang as Locale
  const t = messages[lang]
  return (
    <html lang={lang} dir={directionOf(lang)} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <DirectionProvider direction={directionOf(lang)}>
        <div className="app flex min-h-dvh flex-col">
          <header className="sticky top-0 z-40 border-b border-foreground/8 bg-background/60 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 max-[23rem]:gap-1 max-[23rem]:px-3 sm:px-6">
              <Link href={`/${lang}`} className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight whitespace-nowrap max-[23rem]:gap-1.5 max-[23rem]:text-base">
                <DragonMark className="size-10 max-[23rem]:size-9" />
                {SITE}
              </Link>
              <div className="flex items-center gap-1 sm:gap-2">
                <LanguageSelect lang={lang} label={t.language} />
                <ThemeToggle t={t.theme} />
                <Account t={t.account} />
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-x-clip">{children}</main>
          <footer className="border-t">
            <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8 text-sm text-muted-foreground">
              <p className="flex items-center gap-2.5"><DragonMark className="size-8" /><span>{SITE} · {t.madeBy} <b className="font-semibold text-foreground">{AUTHOR}</b></span></p>
              <p className="flex flex-wrap gap-x-6 gap-y-2">
                <a href={REPOSITORY} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">GitHub</a>
                <Link href={`/${lang}/authors`} prefetch={false} className="hover:text-foreground">{t.authors.title}</Link>
                <Link href={`/${lang}/privacy`} prefetch={false} className="hover:text-foreground">{t.privacy.title}</Link>
                <Link href={`/${lang}/credits`} prefetch={false} className="hover:text-foreground">{t.credits.title}</Link>
              </p>
            </div>
          </footer>
        </div>
        </DirectionProvider>
      </body>
    </html>
  )
}
