import index from '@/generated/challenges.json'
import type { Level } from './progress'

/** Same names and order as in scripts/prepare.mjs. */
export const SKILLS = ['keyof', 'indexed', 'mapped', 'remap', 'conditional', 'infer', 'tuple', 'template', 'recursion'] as const
export type Skill = (typeof SKILLS)[number]
/** Written the way they look in code, so they need no translation. */
export const SKILL_NAMES: Record<Skill, string> = { keyof: 'keyof', indexed: 'T[K]', mapped: 'K in', remap: 'K in … as', conditional: 'extends ? :', infer: 'infer', tuple: '[...T]', template: '`${T}`', recursion: 'recursion' }
export type ChallengeSummary = { id: number; slug: string; title: string; level: Level; solution: boolean; skills: Skill[] }
/** Every challenge, easiest first. */
export const challenges = index as ChallengeSummary[]
/** The climb: challenges that already have a solution on the site. */
export const path = challenges.filter(c => c.solution)
/** Challenges nobody has solved here yet. */
export const frontier = challenges.filter(c => !c.solution)
export const LEVELS: Level[] = ['warm', 'easy', 'medium', 'hard', 'extreme']
