// Creates or updates the database schema. Usage: DATABASE_URL=... (and the other .env variables) npm run db:migrate
import { getMigrations } from 'better-auth/db/migration'
import { authOptions, pool } from '../src/lib/auth-options.ts'

if (!authOptions || !pool) {
  // Preview builds on Vercel have no database and run without accounts.
  if (process.argv.includes('--if-configured')) { console.log('No database configured, skipping'); process.exit(0) }
  console.error('Set every variable from .env.example first.')
  process.exit(1)
}
await (await getMigrations(authOptions)).runMigrations()
await pool.query(`
  create table if not exists progress (
    user_id text not null references "user" (id) on delete cascade,
    slug text not null,
    solved_at timestamptz not null,
    primary key (user_id, slug)
  )
`)
await pool.query(`
  create table if not exists preference (
    user_id text primary key references "user" (id) on delete cascade,
    locale text not null
  )
`)
await pool.end()
console.log('Database is up to date')
