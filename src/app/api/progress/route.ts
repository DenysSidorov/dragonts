import { auth } from '@/lib/auth'
import { pool, providers } from '@/lib/auth-options'
import { challenges } from '@/lib/challenges'
import { isLocale } from '@/lib/locales'
import { parseProgress } from '@/lib/parse-progress'

const slugs = new Set(challenges.map(c => c.slug))
const headers = { 'cache-control': 'private, no-store' }

export async function GET(request: Request) {
  const session = await auth?.api.getSession({ headers: request.headers })
  const user = session ? { id: session.user.id, name: session.user.name, image: session.user.image } : null
  const { rows } = user && pool ? await pool.query<{ locale: string }>('select locale from preference where user_id = $1', [user.id]) : { rows: [] }
  const locale = isLocale(rows[0]?.locale) ? rows[0].locale : null
  return Response.json({ enabled: Boolean(auth), providers, user, locale }, { headers })
}

/** Merges the browser's progress into the account and returns the result. */
export async function POST(request: Request) {
  const session = await auth?.api.getSession({ headers: request.headers })
  if (!session || !pool) return Response.json({ error: 'Not signed in' }, { status: 401, headers })
  const progress = parseProgress(await request.json().catch(() => null), slugs, new Date())
  if (!progress) return Response.json({ error: 'Invalid progress' }, { status: 400, headers })

  if (Object.keys(progress).length) {
    await pool.query(
      `insert into progress (user_id, slug, solved_at)
       select $1, * from unnest($2::text[], $3::timestamptz[])
       on conflict (user_id, slug) do update set solved_at = least(progress.solved_at, excluded.solved_at)`,
      [session.user.id, Object.keys(progress), Object.values(progress)],
    )
  }
  const { rows } = await pool.query<{ slug: string; solved_at: Date }>('select slug, solved_at from progress where user_id = $1', [session.user.id])
  return Response.json({ progress: Object.fromEntries(rows.map(r => [r.slug, r.solved_at.toISOString()])) }, { headers })
}
