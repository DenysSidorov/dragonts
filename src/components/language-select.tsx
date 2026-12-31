'use client'
import { Menu } from '@base-ui/react/menu'
import { Check, ChevronDown, Languages } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { saveLanguage, sendLanguage } from '@/lib/language'
import { LOCALES, type Locale } from '@/lib/locales'
import { isSignedIn } from '@/lib/progress-store'
import { LOCALE_NAMES } from '@/translations/locale/names'
import { button } from './ui/button'

export function LanguageSelect({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname()
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger className={`${button('ghost')} max-[23rem]:px-2`} aria-label={`${label}: ${LOCALE_NAMES[lang]}`}>
        <Languages size={16} aria-hidden="true" />
        <span className="max-sm:hidden">{LOCALE_NAMES[lang]}</span>
        <ChevronDown size={14} aria-hidden="true" className="max-[23rem]:hidden" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={6} collisionPadding={12} className="z-50 outline-none">
          <Menu.Popup className="popup max-h-(--available-height) min-w-44 overflow-y-auto p-1.5">
            {LOCALES.map(l => (
              <Menu.LinkItem
                key={l}
                closeOnClick
                onClick={() => { saveLanguage(l); if (isSignedIn()) void sendLanguage(l) }}
                render={<Link href={pathname.replace(/^\/[^/]+/, `/${l}`)} prefetch={false} lang={l} hrefLang={l} aria-current={l === lang ? 'true' : undefined} />}
                className="flex items-center justify-between gap-6 rounded-md px-2.5 py-2 text-sm outline-none data-highlighted:bg-muted"
              >
                {LOCALE_NAMES[l]}
                {l === lang && <Check size={16} className="text-primary" aria-hidden="true" />}
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
