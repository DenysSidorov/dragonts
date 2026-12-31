import type { BetterAuthOptions } from 'better-auth'
import pg from 'pg'

const { DATABASE_URL, BETTER_AUTH_SECRET, BETTER_AUTH_URL, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env

export const pool = DATABASE_URL ? new pg.Pool({ connectionString: DATABASE_URL, max: 3 }) : null

const socialProviders = {
  ...(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET && { google: { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET } }),
  ...(GITHUB_CLIENT_ID && GITHUB_CLIENT_SECRET && { github: { clientId: GITHUB_CLIENT_ID, clientSecret: GITHUB_CLIENT_SECRET } }),
}
/** Sign-in buttons that work. Each needs its own pair of keys; there are no passwords and no mail server. */
export const providers = Object.keys(socialProviders) as ('google' | 'github')[]

/** Null until the database, secret and address are set: the site then runs without accounts. */
export const authOptions =
  pool && BETTER_AUTH_SECRET && BETTER_AUTH_URL
    ? ({
        database: pool,
        secret: BETTER_AUTH_SECRET,
        baseURL: BETTER_AUTH_URL,
        socialProviders,
        // Saved progress goes with the account ("on delete cascade" in scripts/migrate.ts).
        user: { deleteUser: { enabled: true } },
        account: { encryptOAuthTokens: true },
        // Serverless instances share no memory, so attempts are counted in the database.
        rateLimit: { storage: 'database' },
        telemetry: { enabled: false },
      } satisfies BetterAuthOptions)
    : null
