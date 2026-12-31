import { ar } from '@/translations/locale/ar'
import { bn } from '@/translations/locale/bn'
import { en } from '@/translations/locale/en'
import { es } from '@/translations/locale/es'
import { fr } from '@/translations/locale/fr'
import { hi } from '@/translations/locale/hi'
import { ja } from '@/translations/locale/ja'
import { ko } from '@/translations/locale/ko'
import { pt } from '@/translations/locale/pt'
import { ru } from '@/translations/locale/ru'
import { uk } from '@/translations/locale/uk'
import { ur } from '@/translations/locale/ur'
import { zh } from '@/translations/locale/zh'
import type { Locale } from './locales'

/** English sets the shape: the compiler reports every text another language misses. */
export type Messages = typeof en
export const messages: Record<Locale, Messages> = { en, es, fr, pt, hi, bn, ar, ur, uk, ru, zh, ja, ko }
