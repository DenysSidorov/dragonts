// Runs before dev and build: self-hosts Monaco and builds the challenge index used by pages and the API.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import ts from 'typescript'

const root = new URL('../', import.meta.url).pathname
rmSync(`${root}public/monaco`, { recursive: true, force: true })
cpSync(`${root}node_modules/monaco-editor/min/vs`, `${root}public/monaco/vs`, { recursive: true })

// The step-by-step view runs the compiler in the browser and needs the standard library, without the DOM part.
const LIB = `${root}node_modules/typescript/lib/`
const libs = readdirSync(LIB).filter(f => /^lib\.(es|decorators)[\w.]*\.d\.ts$/.test(f) && !f.includes('.full.'))
writeFileSync(`${root}public/ts-libs.json`, JSON.stringify(Object.fromEntries(libs.map(f => [f, readFileSync(LIB + f, 'utf8')]))))

const read = path => readFileSync(`${root}content/${path}`, 'utf8')
const parse = text => ts.createSourceFile('x.ts', text, ts.ScriptTarget.ESNext, true)
const walk = (node, visit) => { visit(node); ts.forEachChild(node, child => walk(child, visit)) }
const outdated = JSON.parse(read('known-failures.json')).en

/** Working solutions of a challenge: the one from the explanation, if it still passes, and the files in content/alternatives. */
function answersOf(slug) {
  const dir = `${root}content/alternatives/${slug}`
  const others = existsSync(dir) ? readdirSync(dir).map(f => ({ by: f === '_site.ts' ? 'DragonTS' : f.slice(0, -3), code: read(`alternatives/${slug}/${f}`).trim() })) : []
  // Where the last block of an explanation is not a complete answer, alternatives/<slug>/_site.ts holds one. No GitHub login begins with an underscore, so the name is nobody's.
  if (outdated.includes(slug) || existsSync(`${dir}/_site.ts`)) return others
  const blocks = [...read(`solutions/en/${slug}.md`).matchAll(/^```(?:ts|typescript)[^\n]*\n([\s\S]*?)^```/gm)]
  return blocks.length ? [{ by: null, code: blocks.at(-1)[1].trim() }, ...others] : others
}

/** Techniques a solution uses, read from its syntax. */
function skillsOf(code) {
  const found = new Set()
  walk(parse(code), n => {
    if (ts.isConditionalTypeNode(n)) found.add('conditional')
    if (ts.isInferTypeNode(n)) found.add('infer')
    if (ts.isMappedTypeNode(n)) found.add(n.nameType ? 'remap' : 'mapped')
    if (ts.isTypeOperatorNode(n) && n.operator === ts.SyntaxKind.KeyOfKeyword) found.add('keyof')
    if (ts.isIndexedAccessTypeNode(n)) found.add('indexed')
    if (ts.isTemplateLiteralTypeNode(n)) found.add('template')
    if (ts.isTupleTypeNode(n) && n.elements.some(e => ts.isRestTypeNode(e))) found.add('tuple')
    if (ts.isTypeAliasDeclaration(n)) walk(n.type, m => { if (ts.isTypeReferenceNode(m) && m.typeName.getText() === n.name.text) found.add('recursion') })
  })
  return SKILLS.filter(s => found.has(s))
}
const SKILLS = ['keyof', 'indexed', 'mapped', 'remap', 'conditional', 'infer', 'tuple', 'template', 'recursion']

/** Tests that compare two types: which one is the visitor's answer and which one is expected. */
function casesOf(slug) {
  const own = parse(read(`challenges/${slug}/template.ts`)).statements.map(s => s.name?.text).filter(Boolean)
  const cases = []
  walk(parse(read(`challenges/${slug}/test-cases.ts`)), n => {
    if (!ts.isTypeReferenceNode(n) || !/^(Equal|Alike)$/.test(n.typeName.getText()) || n.typeArguments?.length !== 2) return
    const [a, b] = n.typeArguments.map(x => x.getText())
    const uses = text => own.some(name => new RegExp(`\\b${name}\\b`).test(text))
    if (uses(a) || uses(b)) cases.push({ from: n.getStart(), to: n.getEnd(), ...(uses(a) ? { got: a, want: b } : { got: b, want: a }) })
  })
  return cases
}

const ORDER = ['warm', 'easy', 'medium', 'hard', 'extreme']
const details = {}
const index = readdirSync(`${root}content/challenges`)
  .map(slug => JSON.parse(readFileSync(`${root}content/challenges/${slug}/meta.json`, 'utf8')))
  // A merged solution moves its challenge from the unexplored part onto the path.
  .map(({ id, slug, title, level }) => {
    const solution = existsSync(`${root}content/solutions/en/${slug}.md`)
    const answers = solution ? answersOf(slug) : []
    details[slug] = { cases: casesOf(slug), answers }
    return { id, slug, title, level, solution, skills: skillsOf(answers[0]?.code ?? '') }
  })
  .sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level) || a.id - b.id)
mkdirSync(`${root}src/generated`, { recursive: true })
writeFileSync(`${root}src/generated/challenges.json`, JSON.stringify(index))
writeFileSync(`${root}src/generated/details.json`, JSON.stringify(details))
