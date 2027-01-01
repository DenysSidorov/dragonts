// End-to-end check of accounts and progress against a throwaway in-memory Postgres. Run `npm run build` first.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createHmac, randomBytes } from 'node:crypto'
import { PGlite } from '@electric-sql/pglite'
import { PGLiteSocketServer } from '@electric-sql/pglite-socket'

const DB_PORT = 54329, PORT = 3199, base = `http://127.0.0.1:${PORT}`
const secret = randomBytes(32).toString('hex')
const env = {
  ...process.env, DATABASE_URL: `postgres://postgres:postgres@127.0.0.1:${DB_PORT}/postgres`, BETTER_AUTH_SECRET: secret,
  BETTER_AUTH_URL: base, GITHUB_CLIENT_ID: 'test-client', GITHUB_CLIENT_SECRET: 'test-secret', GOOGLE_CLIENT_ID: 'test-google', GOOGLE_CLIENT_SECRET: 'test-secret',
}
const db = await PGlite.create()
const socket = new PGLiteSocketServer({ db, port: DB_PORT, host: '127.0.0.1', maxConnections: 10 })
await socket.start()
let server
try {
  for (let i = 0; i < 2; i++) { // the second run proves the migration is repeatable
    const code = await new Promise(done => spawn('node', ['scripts/migrate.ts'], { env, stdio: 'inherit' }).on('exit', done))
    assert.equal(code, 0)
  }
  server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], { env, stdio: ['ignore', 'ignore', 'inherit'] })
  for (let i = 0; ; i++) {
    try { await fetch(`${base}/api/progress`); break } catch (e) { if (i > 60) throw e; await new Promise(r => setTimeout(r, 250)) }
  }

  const signedIn = async id => {
    const token = randomBytes(16).toString('hex')
    await db.query(`insert into "user" (id, name, email, "emailVerified", "createdAt", "updatedAt") values ($1, $1, $1 || '@example.test', true, now(), now())`, [id])
    await db.query(`insert into session (id, token, "userId", "expiresAt", "createdAt", "updatedAt") values ($1, $2, $1, now() + interval '1 day', now(), now())`, [id, token])
    const signature = createHmac('sha256', secret).update(token).digest('base64')
    return { cookie: `better-auth.session_token=${encodeURIComponent(`${token}.${signature}`)}` }
  }
  const post = (headers, body) => fetch(`${base}/api/progress`, { method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify(body) })
  const save = async (headers, progress) => (await (await post(headers, { progress })).json()).progress

  assert.deepEqual(await (await fetch(`${base}/api/progress`)).json(), { enabled: true, providers: ['google', 'github'], user: null, locale: null })
  assert.equal((await post({}, { progress: {} })).status, 401)
  assert.equal((await post({ cookie: 'better-auth.session_token=forged.signature' }, { progress: {} })).status, 401)

  const ann = await signedIn('ann'), bob = await signedIn('bob')
  assert.equal((await (await fetch(`${base}/api/progress`, { headers: ann })).json()).user.id, 'ann')
  const early = '2026-01-01T00:00:00.000Z', late = '2026-02-01T00:00:00.000Z'
  assert.deepEqual(await save(ann, { 'easy-pick': late, unknown: late }), { 'easy-pick': late })
  assert.deepEqual(await save(ann, { 'easy-pick': early, 'easy-if': late }), { 'easy-pick': early, 'easy-if': late })
  assert.deepEqual(await save(ann, { 'easy-pick': late }), { 'easy-pick': early, 'easy-if': late })
  assert.deepEqual(await save(bob, {}), {})
  assert.equal((await post(ann, { progress: [] })).status, 400)

  // The preferred language belongs to the account.
  const speak = (headers, locale) => fetch(`${base}/api/language`, { method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify({ locale }) })
  const language = async headers => (await (await fetch(`${base}/api/progress`, { headers })).json()).locale
  assert.equal((await speak({}, 'uk')).status, 401)
  assert.equal((await speak(ann, 'xx')).status, 400)
  assert.equal(await language(ann), null)
  for (const l of ['uk', 'es']) assert.equal((await speak(ann, l)).status, 200)
  assert.equal(await language(ann), 'es')
  assert.equal(await language(bob), null)
  // The bare address: the cookie first, then the browser's list, then English.
  const home = async headers => { const r = await fetch(`${base}/?a=1`, { headers, redirect: 'manual' }); assert.equal(r.status, 307); return r.headers.get('location') }
  assert.equal(await home({ 'accept-language': 'de,uk;q=0.8' }), '/uk?a=1')
  assert.equal(await home({ 'accept-language': 'de' }), '/en?a=1')
  assert.equal(await home({ 'accept-language': 'ru', cookie: 'dragonts_lang=es' }), '/es?a=1')

  const auth = (path, body) => fetch(`${base}/api/auth/${path}`, { method: 'POST', headers: { 'content-type': 'application/json', origin: base }, body: JSON.stringify(body) })
  // Only GitHub and Google can create accounts.
  const eve = { name: 'Eve', email: 'eve@example.test', password: randomBytes(12).toString('hex') }
  for (const path of ['sign-up/email', 'sign-in/email']) assert.ok((await auth(path, eve)).status >= 400, `${path} is open`)
  assert.equal((await db.query(`select 1 from "user" where email = $1`, [eve.email])).rows.length, 0)

  // People cannot delete accounts themselves. When the owner deletes one, its progress goes with it and nothing else does.
  const remove = headers => fetch(`${base}/api/auth/delete-user`, { method: 'POST', headers: { ...headers, 'content-type': 'application/json', origin: base }, body: '{}' })
  await save(bob, { 'easy-pick': late })
  for (const headers of [{}, bob]) assert.ok((await remove(headers)).status >= 400, 'delete-user is open')
  assert.equal((await (await fetch(`${base}/api/progress`, { headers: bob })).json()).user.id, 'bob')
  await db.query(`delete from "user" where id = 'bob'`)
  assert.equal((await (await fetch(`${base}/api/progress`, { headers: bob })).json()).user, null)
  assert.deepEqual((await db.query('select distinct user_id from progress')).rows, [{ user_id: 'ann' }])

  const start = await fetch(`${base}/api/auth/sign-in/social`, { method: 'POST', headers: { 'content-type': 'application/json', origin: base }, body: JSON.stringify({ provider: 'github', callbackURL: '/en' }) })
  const target = new URL((await start.json()).url)
  assert.equal(target.origin + target.pathname, 'https://github.com/login/oauth/authorize')
  assert.equal(target.searchParams.get('redirect_uri'), `${base}/api/auth/callback/github`)
  const google = new URL((await (await auth('sign-in/social', { provider: 'google', callbackURL: '/en' })).json()).url)
  assert.equal(google.host, 'accounts.google.com')
  assert.equal(google.searchParams.get('redirect_uri'), `${base}/api/auth/callback/google`)
  console.log('API OK; GitHub scopes:', target.searchParams.get('scope'))
} finally {
  server?.kill()
  await socket.stop()
  await db.close()
}
