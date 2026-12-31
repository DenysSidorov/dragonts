// Runs the site locally, accounts included. Usage: node scripts/local.mjs dev|start [-p PORT]
// Without DATABASE_URL in .env it keeps a private Postgres (PGlite) in .data/, so nothing has to be installed.
import { spawn } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const [mode = 'dev', ...rest] = process.argv.slice(2)
const at = rest.findIndex(a => a === '-p' || a === '--port')
const port = at >= 0 ? Number(rest[at + 1]) : 3000
if (existsSync('.env')) process.loadEnvFile('.env')
const env = { ...process.env }
const node = (...args) => spawn(process.execPath, args, { env, stdio: 'inherit' })
let close = async () => {}

if (!env.DATABASE_URL) {
  const { PGlite } = await import('@electric-sql/pglite')
  const { PGLiteSocketServer } = await import('@electric-sql/pglite-socket')
  mkdirSync('.data', { recursive: true })
  if (!existsSync('.data/secret')) writeFileSync('.data/secret', randomBytes(32).toString('hex'), { mode: 0o600 })
  const db = await PGlite.create('.data/postgres')
  const dbPort = port + 20000
  const socket = new PGLiteSocketServer({ db, port: dbPort, host: '127.0.0.1', maxConnections: 10 })
  await socket.start()
  close = async () => { await socket.stop(); await db.close() }
  env.DATABASE_URL = `postgres://postgres:postgres@127.0.0.1:${dbPort}/postgres`
  env.BETTER_AUTH_SECRET ||= readFileSync('.data/secret', 'utf8')
  env.BETTER_AUTH_URL ||= `http://localhost:${port}`
  const code = await new Promise(done => node('scripts/migrate.ts').on('exit', done))
  if (code !== 0) { await close(); process.exit(1) }
}

const server = node('node_modules/next/dist/bin/next', mode, ...rest)
let stopping = false
const stop = async code => { if (stopping) return; stopping = true; server.kill(); await close(); process.exit(code) }
server.on('exit', code => stop(code ?? 0))
process.on('SIGINT', () => stop(0))
process.on('SIGTERM', () => stop(0))
