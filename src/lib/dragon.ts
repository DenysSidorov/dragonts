/**
 * Where the dragon flies, and what it leaves in the air. The model is in dragon-model.ts, the drawing in dragon-render.ts.
 * The body follows a curve; `time` only moves the head along it, so any moment can be drawn on its own.
 */
type Vec = { x: number; y: number; z: number }
export type Scene = { width: number; height: number; time: number; dark: boolean; pointer: { x: number; y: number } }
/** The body line from the nose to the tail: page pixels, y down, z towards the viewer. */
export type Spine = { points: Vec[]; directions: Vec[]; ups: Vec[]; unit: number }

/** From the eye to the page, in pixels. */
export const DISTANCE = 1300
export const SAMPLES = 160
const BODY = 42 // LENGTH in dragon-model.ts, repeated here so that this file does not load the model
const START = 4.2, SPEED = 0.3

const minus = (a: Vec, b: Vec): Vec => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z })
const unitary = (v: Vec): Vec => { const l = Math.hypot(v.x, v.y, v.z) || 1; return { x: v.x / l, y: v.y / l, z: v.z / l } }

/** The closed curve the dragon flies along, to the right of the headline. It swings towards the viewer and away. */
function course({ width, height, pointer }: Pick<Scene, 'width' | 'height' | 'pointer'>) {
  const narrow = width < 768
  const unit = narrow ? 13 : Math.min(30, Math.max(18, width / 48))
  const center = narrow ? { x: width * 0.5, y: height - 192 } : { x: width * 0.765 + pointer.x * 18, y: height * 0.365 + pointer.y * 12 }
  const reach = narrow ? { x: width * 0.32, y: 34, z: 120 } : { x: Math.min(width * 0.165, 300), y: height * 0.11, z: Math.min(width * 0.17, 300) }
  const at = (u: number): Vec => ({
    x: center.x + reach.x * Math.sin(u) + reach.x * 0.1 * Math.sin(3 * u + 1),
    y: center.y + reach.y * Math.sin(2 * u + 0.5) + reach.y * 0.35 * Math.cos(u * 3),
    z: reach.z * Math.cos(u) - reach.z * 0.25,
  })
  return { at, unit }
}

/** Lays the body along a curve, nose first. `step` is a tiny move forward in the curve's parameter. */
function along(at: (u: number) => Vec, head: number, step: number, unit: number, time: number): Spine {
  const points: Vec[] = [], gap = (BODY * unit) / (SAMPLES - 1)
  let u = head
  for (let i = 0; i < SAMPLES; i++) {
    const here = at(u), d = minus(at(u + step), here), s = i / (SAMPLES - 1)
    // The body snakes sideways, more so towards the tail.
    const sway = Math.sin(i * 0.13 - time * 2.4) * unit * (0.08 + 1.1 * Math.min(1, s * 1.6))
    const flat = Math.hypot(d.x, d.z) || 1
    points.push({ x: here.x + (-d.z / flat) * sway, y: here.y + Math.cos(i * 0.09 - time * 1.8) * unit * 0.5 * s, z: here.z + (d.x / flat) * sway })
    u -= (gap * step) / Math.hypot(d.x, d.y, d.z)
  }
  const directions = points.map((_, i) => unitary(minus(points[Math.max(0, i - 2)], points[Math.min(SAMPLES - 1, i + 2)])))
  // The back faces up and a little towards the viewer.
  const ups = directions.map(() => ({ x: 0, y: -1, z: 0.3 }))
  return { points, directions, ups, unit }
}

export function flight(scene: Scene) {
  const { at, unit } = course(scene)
  return along(at, START + scene.time * SPEED, 0.004, unit, scene.time)
}
/** Winds down a page around its middle; `head` is how far down it has come. */
export function trail(width: number, head: number, time: number) {
  const narrow = width < 768, reach = Math.min(width * 0.4, 640), deep = narrow ? 160 : 420
  return along(y => ({ x: width / 2 + reach * Math.sin(y / 300), y, z: deep * Math.cos(y / 300) - deep * 1.1 }), head, 1, narrow ? 24 : 44, time * 0.5)
}

/** Repeatable noise: the same numbers always give the same value from 0 to 1. */
const noise = (i: number, n: number) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v) }

const WORDS = ['infer', 'keyof', 'extends', '<T>', 'never', 'as const', 'unknown', '=>', 'typeof', 'readonly', 'T[K]', 'in', 'satisfies', '?:', 'any', '{ }', 'string', '...T', 'is', '| &', 'type', 'Pick<T, K>']
const EVERY = 0.4, LIFE = 3.6
/** Words breathed out of the mouth. Each one starts where the head was when it left. */
export function drawWords(c: CanvasRenderingContext2D, scene: Scene, mirrored = false) {
  const { width, height, time, dark } = scene
  const { at, unit } = course(scene)
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'ltr'
  for (let k = Math.floor(time / EVERY); time - k * EVERY < LIFE; k--) {
    const age = time - k * EVERY, u = START + k * EVERY * SPEED
    const [from, ahead] = [at(u), at(u + 0.03)].map(({ x, y, z }) => { const near = DISTANCE / (DISTANCE - z); return { x: width / 2 + (x - width / 2) * near, y: height / 2 + (y - height / 2) * near } })
    const angle = Math.atan2(ahead.y - from.y, ahead.x - from.x) + [0, -0.62, 0.36, -0.3, 0.68][((k % 5) + 5) % 5]
    const far = unit * (1 + (6 + 3 * noise(k, 2)) * (1 - Math.exp(-age * 1.1)))
    const x = from.x + Math.cos(angle) * far, y = from.y + Math.sin(angle) * far - age * 12
    // They fade before they reach the headline.
    const clear = width < 768 ? 1 : Math.min(1, Math.max(0, (x - width * 0.54) / (width * 0.05)))
    c.globalAlpha = Math.min(1, age * 5) * (1 - (age / LIFE) ** 2) * clear
    c.font = `600 ${((15 + noise(k, 3) * 9) * Math.min(1, 0.45 + age) * Math.max(unit / 24, 0.75)).toFixed(1)}px "Geist Mono Variable", ui-monospace, monospace`
    const text = WORDS[((k * 7) % WORDS.length + WORDS.length) % WORDS.length]
    c.shadowColor = dark ? 'rgba(255,110,40,.9)' : 'rgba(255,250,240,1)'; c.shadowBlur = 14
    c.fillStyle = (dark ? ['#ffe08a', '#ffb35c', '#ff8a5c'] : ['#a8320f', '#c8431d', '#8f1f3f'])[Math.floor(noise(k, 4) * 3)]
    c.save(); c.translate(x, y); if (mirrored) c.scale(-1, 1)
    c.fillText(text, 0, 0)
    c.restore()
  }
  c.globalAlpha = 1; c.shadowBlur = 0
}

const SPARKS = Array.from({ length: 40 }, (_, i) => ({ x: noise(i, 1), y: noise(i, 2), speed: 0.35 + noise(i, 3), size: 0.7 + noise(i, 4) * 1.7 }))
/** Embers rising from the mountain. */
export function drawEmbers(c: CanvasRenderingContext2D, { width, height, time, dark }: Scene) {
  c.fillStyle = dark ? '#ffb46a' : '#c8431d'
  for (const s of SPARKS) {
    const life = (s.y + time * 0.035 * s.speed) % 1
    c.globalAlpha = Math.sin(life * Math.PI) * 0.8
    c.beginPath(); c.arc(width * s.x + Math.sin(time * 0.6 + s.y * 9) * 22, height * (0.98 - life * 0.9), s.size, 0, 7); c.fill()
  }
  c.globalAlpha = 1
}
