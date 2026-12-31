import type { Level } from './progress'

export type Contribution = { id: number; slug: string; title: string; level: Level; tags: string[]; statement: string }

/** GitHub refuses very long addresses, so a longer file goes through the clipboard. */
const LONGEST_URL = 7000
const outsideCode = (text: string, change: (part: string) => string) => text.split(/(^```[\s\S]*?^```)/m).map((part, i) => (i % 2 ? part : change(part))).join('')
/** Headings go one level below the two that split the file. */
const nest = (text: string) => outsideCode(text, part => part.replace(/^#{1,2} /gm, '### '))

/** The explanation file for a challenge nobody has solved here yet, ready for a pull request. */
export function solutionFile({ id, title, level, tags, statement }: Contribution, code: string, explanation: string, author = '') {
  const front = [`id: ${id}`, `title: ${JSON.stringify(title)}`, 'lang: en', `level: ${level}`, `tags: ${JSON.stringify(tags.join(' '))}`, 'origin: community', ...(author ? [`author: ${JSON.stringify(author)}`] : [])]
  const text = nest(explanation.trim())
  return `---\n${front.join('\n')}\n---\n\n## Challenge\n\n${nest(statement.trim())}\n\n## Solution\n\n${text ? `${text}\n\n` : ''}\`\`\`ts\n${code.trim()}\n\`\`\`\n`
}

export const isLogin = (text: string) => /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(text)
export const MAX_EXPLANATION = 6000
export const MAX_CODE = 4000

/** Length of an answer without comments and spaces: names count, formatting does not. */
export const size = (code: string) => code.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '').replace(/\s+/g, '').length

/** GitHub's "new file" page. For people without write access GitHub makes a fork and offers a pull request. */
export function newFileUrl(repository: string, path: string, message: string, content: string) {
  const page = `${repository}/new/main?filename=${encodeURIComponent(path)}`
  const filled = `${page}&message=${encodeURIComponent(message)}&value=${encodeURIComponent(content)}`
  return filled.length <= LONGEST_URL ? { url: filled, filled: true } : { url: page, filled: false }
}
