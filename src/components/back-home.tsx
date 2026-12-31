import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { Locale } from '@/lib/locales'

export const BackHome = ({ lang, label }: { lang: Locale; label: string }) => (
  <Link href={`/${lang}`} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={14} aria-hidden="true" />{label}</Link>
)
