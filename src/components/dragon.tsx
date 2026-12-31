'use client'
import { useEffect, useRef, type RefObject } from 'react'
import { drawEmbers, drawWords, flight, trail, type Scene } from '@/lib/dragon'
import type { DragonRender } from '@/lib/dragon-render'
import { useTheme } from '@/lib/theme'

type Frame = { canvas: HTMLCanvasElement; dragon: DragonRender; width: number; height: number; time: number; dark: boolean }

/** Right-to-left pages show the scene mirrored: the dragon by CSS, the words by hand, so that they stay readable. */
const mirrored = () => document.documentElement.dir === 'rtl'

/** Paints on every frame while the canvas is on screen; one still picture for people who asked for less motion. */
function useDragon(ref: RefObject<HTMLCanvasElement | null>, paint: (frame: Frame) => void, detail: 'full' | 'light') {
  const dark = useTheme() !== 'light'
  const latest = useRef({ paint, dark })
  const still = useRef(() => {})
  useEffect(() => { latest.current = { paint, dark }; still.current() })

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let stop = () => {}, gone = false
    // The 3D part is heavy, so it loads after the page and only when it is about to be seen.
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      try {
        const { createDragon } = await import('@/lib/dragon-render')
        if (!gone) stop = start(canvas, createDragon(canvas, detail))
      } catch (error) { console.warn('The dragon needs WebGL 2.', error) }
    }, { rootMargin: '300px' })
    near.observe(canvas)

    function start(canvas: HTMLCanvasElement, dragon: DragonRender) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)')
      let frame = 0, visible = false, time = 0, before = 0, width = 0, height = 0
      const draw = () => { if (width && height) latest.current.paint({ canvas, dragon, width, height, time, dark: latest.current.dark }) }
      const tick = (stamp: number) => {
        // A long pause (hidden tab) must not make the dragon jump.
        time += Math.min((stamp - before) / 1000, 0.05)
        before = stamp
        draw()
        frame = requestAnimationFrame(tick)
      }
      const run = () => {
        cancelAnimationFrame(frame)
        if (calm.matches) draw()
        else if (visible) frame = requestAnimationFrame(tick)
      }
      still.current = () => { if (calm.matches) draw() }
      const size = new ResizeObserver(() => { width = canvas.clientWidth; height = canvas.clientHeight; dragon.resize(width, height); draw() })
      const sight = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run() })
      size.observe(canvas)
      sight.observe(canvas)
      calm.addEventListener('change', run)
      return () => {
        cancelAnimationFrame(frame)
        still.current = () => {}
        size.disconnect(); sight.disconnect()
        calm.removeEventListener('change', run)
        dragon.dispose()
      }
    }
    return () => { gone = true; near.disconnect(); stop() }
  }, [ref, detail])
}

/** The dragon over the mountains. Also moves the layers of the scene with the pointer. */
export function Dragon({ progress }: { progress: number }) {
  const ref = useRef<HTMLCanvasElement>(null), air = useRef<HTMLCanvasElement>(null)
  const state = useRef({ target: { x: 0, y: 0 }, pointer: { x: 0, y: 0 }, grown: progress })

  useEffect(() => {
    const scene = ref.current?.closest('section')
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') state.current.target = { x: ((e.clientX / innerWidth) * 2 - 1) * (mirrored() ? -1 : 1), y: (e.clientY / innerHeight) * 2 - 1 }
    }
    scene?.addEventListener('pointermove', move)
    return () => scene?.removeEventListener('pointermove', move)
  }, [])

  useDragon(ref, ({ canvas, dragon, ...frame }) => {
    const s = state.current, sky = air.current, c = sky?.getContext('2d')
    s.grown += (progress - s.grown) * (frame.time ? 0.02 : 1)
    s.pointer.x += (s.target.x - s.pointer.x) * 0.04
    s.pointer.y += (s.target.y - s.pointer.y) * 0.04
    canvas.closest('section')?.style.setProperty('--px', (s.pointer.x * (mirrored() ? -1 : 1)).toFixed(3))
    canvas.closest('section')?.style.setProperty('--py', s.pointer.y.toFixed(3))
    const scene: Scene = { ...frame, pointer: s.pointer }
    dragon.draw(flight(scene), { ...frame, grown: 0.62 + 0.38 * s.grown })
    if (!sky || !c) return
    const ratio = Math.min(devicePixelRatio, 2), w = Math.round(frame.width * ratio), h = Math.round(frame.height * ratio)
    if (sky.width !== w || sky.height !== h) { sky.width = w; sky.height = h }
    c.setTransform(mirrored() ? -ratio : ratio, 0, 0, ratio, mirrored() ? w : 0, 0)
    c.clearRect(0, 0, frame.width, frame.height)
    drawEmbers(c, scene)
    drawWords(c, scene, mirrored())
  }, 'full')
  return [ref, air].map((canvas, i) => <canvas key={i} ref={canvas} aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${i ? '' : 'rtl:-scale-x-100'}`} />)
}

/** A second dragon that winds down behind the page as it scrolls. Its parent sets how far it goes. */
export function TrailDragon() {
  const ref = useRef<HTMLCanvasElement>(null)
  const head = useRef<number | null>(null)
  useDragon(ref, ({ canvas, dragon, width, height, time, dark }) => {
    const box = canvas.parentElement!.getBoundingClientRect(), top = canvas.getBoundingClientRect().top
    const target = height * 0.75 - box.top
    head.current = head.current === null || Math.abs(target - head.current) > height * 2 ? target : head.current + (target - head.current) * 0.06
    const spine = trail(width, head.current, time)
    for (const p of spine.points) p.y += box.top - top
    dragon.draw(spine, { time, dark })
  }, 'light')
  return (
    <div className="pointer-events-none absolute inset-0 -z-1 motion-reduce:hidden" aria-hidden="true">
      <canvas ref={ref} className="sticky top-0 h-screen w-full opacity-45 rtl:-scale-x-100" />
      <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-background to-transparent" />
    </div>
  )
}
