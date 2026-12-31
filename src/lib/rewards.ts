import { challenges } from './challenges'
import { BADGES, badgesFor, rankFor, totalXp, XP, type Badge, type Level, type Progress } from './progress'

const KEY = 'typeclimb:badges'
const levels: Record<string, Level> = Object.fromEntries(challenges.map(c => [c.slug, c.level]))
const levelOf = (slug: string): Level | undefined => levels[slug]

/** Rewards are never taken back: "explorer" would vanish once the solution is published, "summit" once the climb grows. */
function kept(): Badge[] {
  try { const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(saved) ? BADGES.filter(b => saved.includes(b)) : [] } catch { return [] }
}
export function rewardsOf(progress: Progress, days: readonly number[]) {
  return { ...rankFor(totalXp(progress, levels)), badges: new Set([...kept(), ...badgesFor(progress, days, challenges)]) }
}
export const forgetRewards = () => { try { localStorage.removeItem(KEY) } catch { /* storage unavailable */ } }

export type Gain = { xp: number; rank: number | null; badges: Badge[] }
type Snapshot = { progress: Progress; days: readonly number[] }
/** What one solve brought; null when it brought nothing. */
export function gainOf(slug: string, before: Snapshot, after: Snapshot): Gain | null {
  const a = rewardsOf(before.progress, before.days), b = rewardsOf(after.progress, after.days)
  try { localStorage.setItem(KEY, JSON.stringify([...b.badges])) } catch { /* storage unavailable */ }
  const level = levelOf(slug)
  const gain = { xp: before.progress[slug] || !level ? 0 : XP[level], rank: b.rank > a.rank ? b.rank : null, badges: [...b.badges].filter(x => !a.badges.has(x)) }
  return gain.xp || gain.badges.length ? gain : null
}
