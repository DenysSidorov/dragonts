// Points a reviewer to what deserves a careful look in a pull request. Runs in CI on the merge commit.
// Usage: PR_AUTHOR=login REPO_OWNER=login node scripts/check-pr.mjs [base]
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const { PR_AUTHOR = '', REPO_OWNER = '' } = process.env
const base = process.argv[2] ?? 'HEAD^1'
const changes = execFileSync('git', ['diff', '--name-status', '--no-renames', '-z', base, 'HEAD'], { encoding: 'utf8' }).split('\0').filter(Boolean)
const same = (a, b) => a.toLowerCase() === b.toLowerCase()
if (same(PR_AUTHOR, REPO_OWNER)) { console.log('Sent by the owner'); process.exit(0) }

const errors = [], outside = []
for (let i = 0; i < changes.length; i += 2) {
  const [status, file] = [changes[i], changes[i + 1]]
  if (!/^(content\/(solutions|alternatives)|src\/translations\/locale\/hints)\//.test(file) && file !== 'content/known-failures.json') outside.push(file)
  // Names on the wall of authors must belong to the people who sent them.
  const other = file.match(/^content\/alternatives\/[^/]+\/(.+)\.ts$/)?.[1]
  if (other && !same(other, PR_AUTHOR)) errors.push(`${file}: only ${other} can change this file. Name yours ${PR_AUTHOR}.ts`)
  if (status !== 'D' && /^content\/solutions\/.*\.md$/.test(file)) {
    const authorOf = text => text.match(/^---\n[\s\S]*?\n---/)?.[0].match(/^author:\s*"?([^"\n]+?)"?\s*$/m)?.[1] ?? ''
    const now = authorOf(readFileSync(file, 'utf8'))
    const was = status === 'A' ? '' : authorOf(execFileSync('git', ['show', `${base}:${file}`], { encoding: 'utf8' }))
    if (!same(now, was) && !same(now, PR_AUTHOR)) errors.push(`${file}: the author should stay "${was}" or be "${PR_AUTHOR}"`)
  }
}
// Shown on the pull request page. Line breaks would end the message early.
const plain = text => text.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A')
if (outside.length) console.log(`::warning title=Changes outside solutions::Read these files carefully: ${plain(outside.slice(0, 20).join(', '))}${outside.length > 20 ? ` and ${outside.length - 20} more` : ''}`)
for (const error of errors) console.log(`::error title=Author::${plain(error)}`)
if (!errors.length) console.log(`${changes.length / 2} files changed, authors OK`)
process.exit(errors.length ? 1 : 0)
