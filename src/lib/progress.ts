export type Level = 'warm' | 'easy' | 'medium' | 'hard' | 'extreme'

/** Challenge slug -> ISO timestamp of the first accepted solution. */
export type Progress = Record<string, string>

export const XP: Record<Level, number> = { warm: 5, easy: 10, medium: 25, hard: 60, extreme: 120 }

/** Union of two progress maps, keeping the earliest solve. Used when a guest signs in. */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const merged = { ...a }
  for (const [slug, solvedAt] of Object.entries(b)) {
    if (!merged[slug] || Date.parse(solvedAt) < Date.parse(merged[slug])) merged[slug] = solvedAt
  }
  return merged
}

export function totalXp(progress: Progress, levels: Record<string, Level>): number {
  return Object.keys(progress).reduce((sum, slug) => sum + (levels[slug] ? XP[levels[slug]] : 0), 0)
}

/** Seven ranks. The climb alone reaches the sixth; the last one needs unexplored challenges. */
export const TOP_RANK = 7
/** Rank n starts at 50 * n * (n - 1) XP: 0, 100, 300, 600, ... */
export function rankFor(xp: number): { rank: number; current: number; needed: number } {
  let rank = 1
  while (rank < TOP_RANK && xp >= 50 * rank * (rank + 1)) rank++
  const start = 50 * rank * (rank - 1)
  return { rank, current: xp - start, needed: 100 * rank }
}

const DAY = 86_400_000
export const dayOf = (ms: number) => Math.floor(ms / DAY)

/** Consecutive UTC days with a solve. A streak survives until a full day has been missed. */
export function streak(days: Iterable<number>, now: Date): number {
  const active = new Set(days)
  let day = dayOf(now.getTime())
  if (!active.has(day)) day--
  let count = 0
  while (active.has(day)) { count++; day-- }
  return count
}

/** The same challenge for everyone on a given day; the prime step visits the whole list before repeating. */
export const daily = <T>(list: readonly T[], day: number) => list[(day * 7919) % list.length]

/** The longest run of consecutive days so far. */
export function longestStreak(days: Iterable<number>): number {
  const active = new Set(days)
  let best = 0
  for (const day of active) {
    if (active.has(day - 1)) continue
    let length = 1
    while (active.has(day + length)) length++
    best = Math.max(best, length)
  }
  return best
}

export const BADGES = ['first', 'easy', 'twenty', 'fifty', 'allskills', 'week', 'explorer', 'summit'] as const
export type Badge = (typeof BADGES)[number]
type Item = { slug: string; level: Level; solution: boolean; skills: readonly string[] }

export function badgesFor(progress: Progress, days: readonly number[], challenges: readonly Item[]): Set<Badge> {
  const solved = challenges.filter(c => progress[c.slug])
  const path = challenges.filter(c => c.solution)
  const every = (list: readonly Item[]) => list.length > 0 && list.every(c => progress[c.slug])
  const skills = new Set(solved.flatMap(c => c.skills))
  const active = [...days, ...solved.map(c => dayOf(Date.parse(progress[c.slug])))]
  const earned: Record<Badge, boolean> = {
    first: solved.length > 0,
    easy: every(path.filter(c => c.level === 'easy')),
    twenty: solved.length >= 20,
    fifty: solved.length >= 50,
    allskills: challenges.flatMap(c => c.skills).every(s => skills.has(s)) && solved.length > 0,
    week: longestStreak(active) >= 7,
    explorer: solved.some(c => !c.solution),
    summit: every(path),
  }
  return new Set(BADGES.filter(b => earned[b]))
}
