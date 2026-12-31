import type TS from 'typescript'

export type StepKind = 'start' | 'call' | 'split' | 'yes' | 'no' | 'both' | 'loop' | 'result'
export type Step = { kind: StepKind; text: string; name?: string; check?: string; against?: string; found?: string[] }
type Env = Map<string, { text: string; parts: string[] | null }>

const UTILS = '/utils.d.ts'
const MAX_STEPS = 24, MAX_PARTS = 8, MAX_TEXT = 1200

/** Works a type out the way the compiler does, one move at a time. The compiler answers every question and confirms every move. */
export function createTracer(ts: typeof TS, libs: Record<string, string>, utils: string) {
  const K = ts.SyntaxKind
  const options: TS.CompilerOptions = {
    target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, moduleDetection: ts.ModuleDetectionKind.Force,
    strict: true, noEmit: true, types: [], lib: ['lib.esnext.d.ts'],
  }
  const parsed = new Map<string, TS.SourceFile>()
  let last: TS.Program | undefined

  return function trace(source: string, tests: string, expression: string, extra: TS.CompilerOptions = {}): Step[] {
    const base = `${source}\n${tests}\n;type __Same<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false\n`

    /** Asks the compiler for several types at once. */
    function ask(texts: string[]) {
      // The tuple keeps the compiler from naming the answer after the probe itself.
      const file = ts.createSourceFile('/main.ts', base + texts.map((t, i) => `type __P${i} = [${t}\n]\n`).join(''), ts.ScriptTarget.ESNext, true)
      const lib = (name: string) => {
        const text = name === UTILS ? utils : libs[name.replace('/lib/', '')]
        if (text === undefined) return undefined
        if (!parsed.has(name)) parsed.set(name, ts.createSourceFile(name, text, ts.ScriptTarget.ESNext))
        return parsed.get(name)
      }
      const program = ts.createProgram(['/main.ts'], { ...options, ...extra }, {
        getSourceFile: name => (name === '/main.ts' ? file : lib(name)),
        getDefaultLibFileName: () => '/lib/lib.esnext.d.ts', getDefaultLibLocation: () => '/lib',
        getCurrentDirectory: () => '/', getCanonicalFileName: name => name, useCaseSensitiveFileNames: () => true, getNewLine: () => '\n',
        fileExists: name => name === '/main.ts' || lib(name) !== undefined, readFile: () => undefined, writeFile: () => {},
        resolveModuleNameLiterals: names => names.map(n => ({ resolvedModule: n.text === '@type-challenges/utils' ? { resolvedFileName: UTILS, extension: '.d.ts', isExternalLibraryImport: false } : undefined })),
      }, last)
      last = program
      const checker = program.getTypeChecker()
      const probes = file.statements.filter(ts.isTypeAliasDeclaration).filter(s => /^__P\d+$/.test(s.name.text))
      const show = (type: TS.Type) => {
        // A name such as MyPick<…> would hide the answer; names of plain data stay.
        const expand = type.aliasTypeArguments?.length ? ts.TypeFormatFlags.InTypeAlias : 0
        return checker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType | expand)
      }
      return probes.map(p => {
        const type = checker.getTypeArguments(checker.getTypeAtLocation(p.type) as TS.TypeReference)[0]
        const parts = !type ? null : type.flags & ts.TypeFlags.Never ? [] : type.isUnion() ? type.types.map(show) : null
        return { text: type ? show(type) : 'any', parts }
      })
    }

    const parse = (text: string) => {
      const file = ts.createSourceFile('/x.ts', `type __ = ${text}`, ts.ScriptTarget.ESNext, true)
      return (file.statements[0] as TS.TypeAliasDeclaration).type
    }
    const aliases = new Map(ts.createSourceFile('/s.ts', source, ts.ScriptTarget.ESNext, true).statements
      .filter(ts.isTypeAliasDeclaration).filter(a => a.typeParameters?.length).map(a => [a.name.text, a]))

    const splice = (node: TS.Node, edits: [TS.Node, string][]) => {
      const from = node.getStart()
      let text = node.getText()
      for (const [n, by] of edits.sort((a, b) => b[0].getStart() - a[0].getStart())) text = text.slice(0, n.getStart() - from) + by + text.slice(n.getEnd() - from)
      return text
    }
    const loose = new Set([K.UnionType, K.IntersectionType, K.FunctionType, K.ConstructorType, K.ConditionalType, K.TypeOperator, K.InferType])
    const wrap = (text: string, parent?: TS.Node) =>
      loose.has(parse(text).kind) && parent && !ts.isParenthesizedTypeNode(parent) && !(ts.isTypeReferenceNode(parent)) && !ts.isTypeAliasDeclaration(parent) ? `(${text})` : text
    const inferred = (node: TS.Node): string[] => {
      const names: string[] = []
      const visit = (n: TS.Node) => { if (ts.isInferTypeNode(n)) names.push(n.typeParameter.name.text); ts.forEachChild(n, visit) }
      visit(node)
      return [...new Set(names)]
    }
    const nakedParam = (node: TS.ConditionalTypeNode, env: Env) => {
      const c = node.checkType
      return ts.isTypeReferenceNode(c) && ts.isIdentifier(c.typeName) && !c.typeArguments ? env.get(c.typeName.text) && c.typeName.text : undefined
    }

    /** The node's text with its parameters filled in. A condition on a bare parameter runs once per union member. */
    function fill(node: TS.Node, env: Env): string {
      if (ts.isTypeReferenceNode(node) && ts.isIdentifier(node.typeName) && !node.typeArguments) {
        const value = env.get(node.typeName.text)
        return value ? wrap(value.text, node.parent) : node.getText()
      }
      if (ts.isConditionalTypeNode(node)) {
        const name = nakedParam(node, env)
        const parts = name && env.get(name)!.parts
        if (parts) {
          if (parts.length > MAX_PARTS) throw new Error('too many parts')
          return parts.length ? wrap(parts.map(p => `(${fill(node, new Map(env).set(name, { text: p, parts: null }))})`).join(' | '), node.parent) : 'never'
        }
        const inner = new Map(env)
        inferred(node.extendsType).forEach(n => inner.delete(n))
        return splice(node, [[node.checkType, fill(node.checkType, env)], [node.extendsType, fill(node.extendsType, inner)], [node.trueType, fill(node.trueType, inner)], [node.falseType, fill(node.falseType, env)]])
      }
      let scope = env
      if (ts.isMappedTypeNode(node)) { scope = new Map(env); scope.delete(node.typeParameter.name.text) }
      if (ts.isFunctionTypeNode(node) && node.typeParameters) { scope = new Map(env); node.typeParameters.forEach(p => scope.delete(p.name.text)) }
      const edits: [TS.Node, string][] = []
      ts.forEachChild(node, child => { const text = fill(child, scope); if (text !== child.getText()) edits.push([child, text]) })
      return splice(node, edits)
    }

    /** The outermost piece that can still be worked out. */
    function reducible(node: TS.Node): TS.Node | undefined {
      if (ts.isConditionalTypeNode(node) || ts.isMappedTypeNode(node)) return node
      if (ts.isTypeReferenceNode(node) && ts.isIdentifier(node.typeName) && aliases.has(node.typeName.text)) return node
      if (ts.isFunctionTypeNode(node) && node.typeParameters) return undefined
      return ts.forEachChild(node, reducible)
    }

    function move(root: TS.TypeNode): Step | null {
      const target = reducible(root)
      if (!target) return null
      const put = (text: string) => (target === root ? text : splice(root, [[target, wrap(text, target.parent)]]))

      if (ts.isTypeReferenceNode(target)) {
        const alias = aliases.get((target.typeName as TS.Identifier).text)!
        const env: Env = new Map()
        const given = target.typeArguments ?? []
        const answers = ask(given.map(a => a.getText()))
        alias.typeParameters!.forEach((p, i) => {
          if (given[i]) env.set(p.name.text, { text: reducible(given[i]) ? answers[i].text : given[i].getText(), parts: answers[i].parts })
          else if (p.default) { const text = fill(p.default, env); env.set(p.name.text, { text, parts: ask([text])[0].parts }) }
        })
        const name = ts.isConditionalTypeNode(alias.type) ? nakedParam(alias.type, env) : undefined
        const split = Boolean(name && env.get(name)!.parts)
        return { kind: split ? 'split' : 'call', name: alias.name.text, text: put(fill(alias.type, env)) }
      }
      if (ts.isMappedTypeNode(target)) {
        const [keys, answer] = ask([target.typeParameter.constraint!.getText(), target.getText()])
        const list = keys.parts ?? [keys.text]
        return { kind: 'loop', name: target.typeParameter.name.text, found: list.length > 6 ? [...list.slice(0, 6), '…'] : list, text: put(answer.text) }
      }
      const { checkType, extendsType, trueType, falseType } = target as TS.ConditionalTypeNode
      const question = `${checkType.getText()} extends ${extendsType.getText()}`
      const names = inferred(extendsType)
      const [branch, ...values] = ask([`${question} ? 1 : 2`, ...names.map(n => `${question} ? ${n} : never`)])
      const env: Env = new Map(names.map((n, i) => [n, values[i]]))
      const yes = () => fill(trueType, env), no = () => falseType.getText()
      const step = { check: checkType.getText(), against: extendsType.getText(), found: names.map((n, i) => `${n} = ${values[i].text}`) }
      if (branch.text === '1') return { ...step, kind: 'yes', text: put(yes()) }
      if (branch.text === '2') return { ...step, kind: 'no', found: [], text: put(no()) }
      return { ...step, kind: 'both', text: put(`(${yes()}) | (${no()})`) }
    }

    const steps: Step[] = [{ kind: 'start', text: expression }]
    const squeeze = (text: string) => text.replace(/\s+/g, '')
    try {
      while (steps.length < MAX_STEPS) {
        const step = move(parse(steps.at(-1)!.text))
        // Never show a move the compiler does not agree with, or one too long to read.
        if (!step || step.text.length > MAX_TEXT || ask([`__Same<${expression}, ${step.text}>`])[0].text !== 'true') break
        steps.push(step)
      }
    } catch { /* what is worked out so far still holds; the answer follows */ }
    const [{ text }] = ask([expression])
    if (squeeze(text) !== squeeze(steps.at(-1)!.text)) steps.push({ kind: 'result', text })
    return steps
  }
}
