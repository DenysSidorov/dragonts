'use client'
import { Dialog } from '@base-ui/react/dialog'
import { Download, IdCard, Share2, X } from 'lucide-react'
import { useCallback, useState } from 'react'
import type { Messages } from '@/lib/messages'
import { HEIGHT, ridgeArea, snow, WIDTH } from '@/lib/mountain'
import { SITE } from '@/lib/site'
import { button } from './ui/button'

/** The size LinkedIn and GitHub show without cropping. */
const W = 1200, H = 630

async function draw(canvas: HTMLCanvasElement, solved: number, total: number, caption: string) {
  const g = canvas.getContext('2d')!
  const family = getComputedStyle(document.body).fontFamily
  const dragon = new Image()
  dragon.src = '/logo.svg'
  await Promise.all([dragon.decode(), document.fonts.load(`600 40px ${family}`, caption)])

  // Right-to-left languages get the same picture mirrored, with the text and the logo the right way round.
  const rtl = getComputedStyle(canvas).direction === 'rtl'
  const side = (left: number, width = 0) => (rtl ? W - left - width : left)
  const write = (text: string, left: number, top: number) => g.fillText(text, side(left), top)
  g.direction = rtl ? 'rtl' : 'ltr'; g.textAlign = rtl ? 'right' : 'left'

  const sky = g.createLinearGradient(0, 0, 0, H)
  sky.addColorStop(0, '#0d1024'); sky.addColorStop(1, '#2b1b45')
  g.fillStyle = sky; g.fillRect(0, 0, W, H)
  g.save()
  g.translate(rtl ? W : 0, H * 0.5); g.scale((rtl ? -W : W) / WIDTH, (H * 0.5) / HEIGHT)
  const rock = g.createLinearGradient(0, 0, 0, HEIGHT)
  rock.addColorStop(0, '#4b72a8'); rock.addColorStop(1, '#0b0f16')
  g.fillStyle = rock; g.fill(new Path2D(ridgeArea))
  g.fillStyle = '#dbe6ff'; for (const d of snow) g.fill(new Path2D(d))
  g.restore()
  g.fillStyle = 'rgb(8 11 20 / .5)'; g.fillRect(0, 0, W, H)

  const size = 430, x = W - size - 64, y = 74
  g.save()
  g.shadowColor = '#ff8a4c'; g.shadowBlur = 90
  g.drawImage(dragon, side(x, size), y, size, size)
  g.restore()

  g.fillStyle = '#ffffff'
  g.font = `600 40px ${family}`; write(SITE, 72, 116)
  g.font = `700 190px ${family}`; write(String(solved), 62, 350)
  const wide = g.measureText(String(solved)).width
  g.fillStyle = '#aab4cc'
  g.font = `500 64px ${family}`; write(`/ ${total}`, 62 + wide + 24, 350)
  g.fillStyle = '#ffffff'
  // Long captions shrink to stay clear of the dragon.
  let px = 34
  do g.font = `500 ${px}px ${family}`; while (g.measureText(caption).width > x - 90 && --px > 18)
  write(caption, 72, 420)
  const bar = x - 130, done = Math.max(16, (bar * solved) / total)
  g.fillStyle = 'rgb(255 255 255 / .18)'; g.beginPath(); g.roundRect(side(72, bar), 470, bar, 16, 8); g.fill()
  g.fillStyle = '#ff7a45'; g.beginPath(); g.roundRect(side(72, done), 470, done, 16, 8); g.fill()
  if (location.hostname !== 'localhost') { g.fillStyle = '#aab4cc'; g.font = `500 28px ${family}`; write(location.host, 72, 560) }
}

export function ShareCard({ solved, total, t, close }: { solved: number; total: number; t: Messages['share']; close: string }) {
  const [file, setFile] = useState<File | null>(null)
  const paint = useCallback((canvas: HTMLCanvasElement | null) => {
    if (!canvas) return
    void draw(canvas, solved, total, t.caption).then(() => canvas.toBlob(blob => blob && setFile(new File([blob], `dragonts-${solved}.png`, { type: 'image/png' }))), console.error)
  }, [solved, total, t.caption])

  function download() {
    const url = URL.createObjectURL(file!)
    Object.assign(document.createElement('a'), { href: url, download: file!.name }).click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
  }
  const canShare = file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })
  return (
    <Dialog.Root>
      <Dialog.Trigger className={button('outline', 'sm')}><IdCard size={16} aria-hidden="true" />{t.open}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="backdrop" />
        <Dialog.Popup className="popup dialog max-w-2xl">
          <Dialog.Close aria-label={close} className={`${button('ghost', 'sm')} absolute top-3 end-3`}><X size={16} aria-hidden="true" /></Dialog.Close>
          <Dialog.Title className="text-xl font-semibold tracking-tight">{t.title}</Dialog.Title>
          <Dialog.Description className="mt-1.5 text-sm text-muted-foreground">{t.text}</Dialog.Description>
          <canvas ref={paint} width={W} height={H} role="img" aria-label={`${SITE}: ${solved} / ${total} ${t.caption}`} className="mt-5 aspect-[1200/630] w-full rounded-xl bg-muted" />
          <div className="mt-5 flex flex-wrap gap-2">
            <button className={button('primary')} disabled={!file} onClick={download}><Download size={16} aria-hidden="true" />{t.download}</button>
            {canShare && <button className={button('outline')} onClick={() => void navigator.share({ files: [file] }).catch(() => { /* closed by the visitor */ })}><Share2 size={16} aria-hidden="true" />{t.share}</button>}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
