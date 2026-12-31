import { Star } from 'lucide-react'
import type { Messages } from '@/lib/messages'
import { REPOSITORY } from '@/lib/site'
import { button } from './ui/button'

/** Asks for a star on GitHub and says why it matters. */
export function StarCall({ t }: { t: Messages['star'] }) {
  return (
    <section className="wrap pb-20 lg:pb-28">
      <div className="flex flex-col items-start gap-6 rounded-2xl border border-primary/30 bg-card p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10">
        <Star size={56} strokeWidth={1.5} className="shrink-0 fill-(--warning)/20 text-warning" aria-hidden="true" />
        <div className="flex-1">
          <h2 className="text-2xl font-semibold tracking-tight">{t.title}</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">{t.text}</p>
        </div>
        <a className={`${button('primary', 'lg')} max-w-full shrink-0`} href={REPOSITORY} target="_blank" rel="noopener noreferrer">
          <Star size={18} aria-hidden="true" />{t.button}
        </a>
      </div>
    </section>
  )
}
