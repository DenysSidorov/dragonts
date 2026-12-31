import 'server-only'
import rehypeShiki from '@shikijs/rehype'
import rehypeStringify from 'rehype-stringify'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { directionOf, type Locale } from './locales'

type Node = { type: string; value?: string; tagName?: string; properties?: Record<string, unknown>; children?: Node[] }
/** Links to other sites open in a new tab. Links such as "javascript:" lose their address. */
function openOutside(node: Node) {
  for (const key of ['href', 'src']) if (/^\s*(?!https?:)[a-z][a-z\d+.-]*:/i.test(String(node.properties?.[key] ?? ''))) delete node.properties![key]
  if (node.tagName === 'a' && /^https?:/.test(String(node.properties?.href))) Object.assign(node.properties!, { target: '_blank', rel: 'noopener noreferrer' })
  node.children?.forEach(openOutside)
}

/** Pieces of code and maths outside of code marks: a quoted compiler message, Name<T>, a[i] > b[j], -1, 4.5+, 1, 2, 3. */
const LEFT_TO_RIGHT = /((?<=“)[A-Za-z][^“”\u0600-\u06ff]*(?=[“”])|[A-Za-z_][\w.]*<[^<>\u0600-\u06ff]*>|[\w.]+(?:\[\w*\])?(?: (?:<=|<|>) [\w.]+(?:\[\w*\])?)+|(?<![\w.])-\d+|\d[\d.]*\+|\d+(?:, \d+){2,}(?:, \.\.\.)?)/
/** In right-to-left text these get their own direction, or their signs and brackets change places. */
function isolateCode(node: Node) {
  if (node.tagName === 'code') return
  node.children = node.children?.flatMap((child): Node[] => {
    if (child.type !== 'text') { isolateCode(child); return [child] }
    return child.value!.split(LEFT_TO_RIGHT).map((value, i): Node => (i % 2
      ? { type: 'element', tagName: 'bdi', properties: { dir: 'ltr' }, children: [{ type: 'text', value }] }
      : { type: 'text', value }))
  })
}

/** Markdown takes the end of Parameters<T> for an HTML tag and would drop it. Tags with a capital letter are type parameters. */
function keepTypeParameters(node: Node) {
  node.children = node.children?.reduce<Node[]>((done, child) => {
    const last = done.at(-1)
    if (child.type === 'html' && /^<[A-Z][^<>]*>$/.test(child.value ?? '')) child.type = 'text'
    if (child.type === 'text' && last?.type === 'text') { last.value = `${last.value}${child.value}`; return done }
    keepTypeParameters(child)
    return [...done, child]
  }, [])
}

// Raw HTML in markdown is dropped by remark-rehype, so contributed content cannot inject scripts.
const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(() => keepTypeParameters)
  .use(remarkRehype)
  .use(() => openOutside)
  .use(() => (tree, file) => { if (file.data.rtl) isolateCode(tree) })
  .use(rehypeShiki, {
    themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
    defaultColor: 'light-dark()',
    langs: ['ts', 'js', 'json', 'bash'],
    fallbackLanguage: 'ts',
  })
  .use(rehypeStringify)
  .freeze()

export async function renderMarkdown(source: string, locale: Locale) {
  const linked = source.replace(/\]\((?:\.\/)?((?:warm|easy|medium|hard|extreme)-[\w-]+)\.(?:md|html)\)/g, `](/${locale}/challenges/$1)`)
  return String(await processor.process({ value: linked, data: { rtl: directionOf(locale) === 'rtl' } }))
}
