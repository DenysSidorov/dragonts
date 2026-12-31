import { LEVELS, path as climb } from './challenges'

/** The scene is drawn in a 1000 × 400 box that stretches to the width of the screen. */
export const WIDTH = 1000, HEIGHT = 400
// The first challenge and the summit both stay on screen, with room for their labels.
const START = 0.07, SUMMIT = 0.86
type Point = [x: number, y: number]

const PEAKS: Point[] = [[-20, 352], [48, 312], [92, 334], [170, 268], [226, 306], [318, 228], [382, 276], [474, 176], [540, 232], [640, 136], [704, 196], [860, 34], [936, 152], [972, 126], [1020, 190]]

const between = (points: Point[], x: number) => {
  const i = Math.max(1, points.findIndex(p => p[0] >= x))
  const [a, b] = [points[i - 1], points[i]]
  return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])
}
const wave = (x: number) => Math.abs(((x % 1) + 1) % 1 - 0.5) * 4 - 1
/** Small cracks that fade out at the peaks and valleys, so those stay sharp. */
const rough = (x: number) => {
  const nearest = Math.min(...PEAKS.map(p => Math.abs(p[0] - x)))
  return (wave(x / 17) * 5 + wave(x / 7.3 + 0.3) * 2.6) * Math.min(1, nearest / 22)
}
const height = (x: number) => between(PEAKS, x) + rough(x)
const f = (n: number) => Number(n.toFixed(1))
const path = (points: Point[]) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('')

const xOf = (i: number) => (START + (i / climb.length) * (SUMMIT - START)) * WIDTH
export const step = (i: number): Point => [xOf(i), height(xOf(i))]
/** The stretch of the ridge that belongs to one challenge. */
export const stretch = (i: number) => path([step(i), step(i + 0.5), step(i + 1)])

/** One zone per level, from its first challenge to its last. */
export const zones = LEVELS.filter(level => climb.some(c => c.level === level)).map(level => {
  const first = climb.findIndex(c => c.level === level), last = climb.findLastIndex(c => c.level === level)
  const from = xOf(first), to = xOf(last + 1)
  const edge: Point[] = []
  for (let x = from; x < to; x += 4) edge.push([x, height(x)])
  edge.push([to, height(to)])
  return { level, first: first + 1, last: last + 1, from, to, line: path(edge), area: `${path(edge)}L${f(to)} ${HEIGHT}L${f(from)} ${HEIGHT}Z`, border: `M${f(to)} ${f(height(to))}V${HEIGHT}` }
})

const samples = Array.from({ length: 251 }, (_, i): Point => [i * 4, height(i * 4)])
export const ridgeLine = path(samples)
export const ridgeArea = `${ridgeLine}L${WIDTH} ${HEIGHT}L0 ${HEIGHT}Z`

const tops = PEAKS.filter((p, i) => i > 0 && i < PEAKS.length - 1 && p[1] < PEAKS[i - 1][1] && p[1] < PEAKS[i + 1][1])
/** The side of every peak that faces away from the light. */
export const shades = tops.map(([x, y]) => {
  const valley = PEAKS[PEAKS.findIndex(p => p[0] === x) + 1]
  const edge = Array.from({ length: 12 }, (_, i): Point => { const at = x + ((valley[0] - x) * i) / 11; return [at, height(at)] })
  const h = HEIGHT - y
  return `${path(edge)}L${valley[0] + 20} ${HEIGHT}L${x - 14} ${HEIGHT}L${f(x + 9)} ${f(y + h * 0.62)}L${f(x - 9)} ${f(y + h * 0.4)}L${f(x + 6)} ${f(y + h * 0.2)}Z`
})
export const snow = tops.filter(p => p[1] < 240).map(([x, y]) => {
  const depth = (HEIGHT - y) * 0.2
  const left: Point[] = [], right: Point[] = []
  for (let d = 0; height(x - d) < y + depth; d += 2) left.unshift([x - d, height(x - d)])
  for (let d = 2; height(x + d) < y + depth; d += 2) right.push([x + d, height(x + d)])
  const from = left[0][0], to = right.at(-1)![0], teeth = Math.max(5, Math.round((to - from) / 26) * 2 + 1)
  const hem = Array.from({ length: teeth }, (_, i): Point => [to - ((to - from) * (i + 1)) / (teeth + 1), y + depth * [1.35, 0.6, 1.05, 0.45, 1.6, 0.7, 1.15, 0.5][i % 8]])
  return `${path([...left, ...right, ...hem])}Z`
})

/** Softer ranges in the distance. */
const range = (points: Point[]) => `${path(Array.from({ length: 126 }, (_, i): Point => [i * 8, between(points, i * 8) + wave(i / 3.1) * 2.5 + wave(i / 7.7) * 4]))}L${WIDTH} ${HEIGHT}L0 ${HEIGHT}Z`
export const far = range([[-20, 250], [70, 196], [150, 236], [262, 150], [350, 214], [452, 128], [560, 196], [700, 92], [800, 160], [905, 104], [1020, 176]])
export const middle = range([[-20, 300], [110, 238], [200, 282], [300, 200], [410, 262], [560, 158], [650, 220], [772, 122], [880, 206], [960, 160], [1020, 210]])
