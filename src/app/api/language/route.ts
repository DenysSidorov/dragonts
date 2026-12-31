import { auth } from '@/lib/auth'
import { pool } from '@/lib/auth-options'
import { isLocale } from '@/lib/locales'

const headers = { 'cache-control': 'private, no-store' }

/** Saves the preferred language in the account. */
export async function POST(request: Request) {
  const session = await auth?.api.getSession({ headers: request.headers })
  if (!session || !pool) return Response.json({ error: 'Not signed in' }, { status: 401, headers })
  const locale = ((await request.json().catch(() => null)) as { locale?: unknown } | null)?.locale
  if (!isLocale(locale)) return Response.json({ error: 'Unknown language' }, { status: 400, headers })
  await pool.query('insert into preference (user_id, locale) values ($1, $2) on conflict (user_id) do update set locale = excluded.locale', [session.user.id, locale])
  return Response.json({ locale }, { headers })
}
