import type { Level } from '@/lib/progress'

export function LevelBadge({ level, label }: { level: Level; label: string }) {
  return (
    <span className={`level-${level} inline-flex items-center gap-1.5 rounded-full bg-(--level)/12 px-2.5 py-0.5 text-xs font-medium text-(--level)`}>
      <svg viewBox="0 0 10 9" className="size-2" aria-hidden="true"><path d="M5 0l5 9H0z" fill="currentColor" /></svg>
      {label}
    </span>
  )
}
