import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { challenges, path } from '@/lib/challenges'
import { messages } from '@/lib/messages'
import { HEIGHT, ridgeArea, snow, WIDTH } from '@/lib/mountain'
import { SITE } from '@/lib/site'

/** Pictures shown when a link is shared: one for the site and one per challenge, all made at build time. */
export const dynamicParams = false
export const generateStaticParams = () => ['home', ...challenges.map(c => c.slug)].map(name => ({ file: `${name}.png` }))

const W = 1200, H = 630
const COLORS = { warm: '#95a3b2', easy: '#4cc38a', medium: '#64a8f0', hard: '#e9ab4c', extreme: '#f07aa5' }
const uri = (type: string, data: Buffer | string) => `data:${type};base64,${Buffer.from(data).toString('base64')}`
const dragon = uri('image/png', readFileSync(join(process.cwd(), 'src/lib/dragon-portrait.png')))
const mountains = uri('image/svg+xml', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${W}" height="315" preserveAspectRatio="none"><defs><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#33507c"/><stop offset="1" stop-color="#0b0f16"/></linearGradient></defs><path d="${ridgeArea}" fill="url(#r)"/>${snow.map(d => `<path d="${d}" fill="#8fa3cc"/>`).join('')}</svg>`)

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const slug = (await params).file.replace(/\.png$/, '')
  const challenge = challenges.find(c => c.slug === slug)
  // The font has no Cyrillic or CJK letters, so the pictures are in English; challenge names are English everywhere.
  const title = challenge?.title ?? 'Climb the TypeScript type system'
  const note = challenge ? 'TypeScript type challenge' : `${path.length} challenges, checked right in your browser`
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', color: '#fff', background: 'linear-gradient(#0d1024, #2b1b45)' }}>
      <img src={mountains} width={W} height={315} style={{ position: 'absolute', left: 0, bottom: 0, opacity: 0.55 }} />
      <img src={dragon} width={400} height={400} style={{ position: 'absolute', right: 60, top: 115, borderRadius: 200 }} />
      <div style={{ display: 'flex', flexDirection: 'column', padding: '64px 72px', width: 760 }}>
        <div style={{ display: 'flex', fontSize: 38 }}>{SITE}</div>
        <div style={{ display: 'flex', flexGrow: 1, flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'flex', fontSize: title.length > 24 ? 66 : 88, lineHeight: 1.08, letterSpacing: -2 }}>{title}</div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 32, color: '#c5cde0' }}>{note}</div>
        </div>
        <div style={{ display: 'flex', height: 48 }}>
          {challenge && <div style={{ display: 'flex', alignItems: 'center', padding: '0 24px', borderRadius: 24, fontSize: 26, color: '#0b0f14', background: COLORS[challenge.level] }}>{messages.en.levels[challenge.level]}</div>}
        </div>
      </div>
    </div>,
    { width: W, height: H },
  )
}
