import type { Progress } from './progress'

/** Keeps known challenges with valid timestamps; future dates are clamped to now. Null if the body is malformed. */
export function parseProgress(body: unknown, slugs: ReadonlySet<string>, now: Date): Progress | null {
  const raw = (body as { progress?: unknown } | null)?.progress
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null
  const clean: Progress = {}
  for (const [slug, value] of Object.entries(raw)) {
    const at = typeof value === 'string' ? Date.parse(value) : NaN
    if (slugs.has(slug) && at > 0) clean[slug] = new Date(Math.min(at, now.getTime())).toISOString()
  }
  return clean
}
