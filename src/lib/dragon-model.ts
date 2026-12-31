/**
 * The dragon itself: original artwork, modelled in code.
 * It is built once, stretched out straight, with the nose at z = 0 and the tail towards -z; one unit is the half-width of the chest.
 * Every vertex remembers its `anchor`, the distance from the nose to the point of the spine that carries it.
 * dragon-render.ts bends the straight model along any curve on the graphics card.
 */
import { BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, Vector3 } from 'three'

export const LENGTH = 42
/** The head stays rigid and hangs on the spine at this distance from the nose. */
export const HEAD = 2.9

type Tint = (v: Vector3, i: number) => Color
type Piece = { points: Vector3[]; faces: number[]; tint: Tint; glow?: (v: Vector3) => number; anchor: number | ((v: Vector3) => number); swing?: [phase: number, amount: number] }

const rgb = (hex: string) => new Color(hex)
const SKIN = { back: rgb('#26080a'), flank: rgb('#5f130e'), low: rgb('#8a3420'), belly: rgb('#a98558'), edge: rgb('#c0702f') }
const BONE = { root: rgb('#1d1210'), tip: rgb('#b9a582') }
const FLESH = rgb('#5a0f12'), EMBER = rgb('#ff7a22'), DARK = rgb('#0c0405')

const vec = (x: number, y: number, z: number) => new Vector3(x, y, z)
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const noise = (i: number, n = 1) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v) }
const blend = (a: Color, b: Color, t: number) => a.clone().lerp(b, clamp(t))
const signed = (v: number, power: number) => Math.sign(v) * Math.abs(v) ** power

/** A smooth line through [position, value] pairs. */
function profile(keys: [number, number][]) {
  return (at: number) => {
    const i = clamp(keys.findIndex(k => k[0] >= at), 1, keys.length - 1)
    const [p0, p1, p2, p3] = [keys[Math.max(0, i - 2)], keys[i - 1], keys[i], keys[Math.min(keys.length - 1, i + 1)]]
    const t = clamp((at - p1[0]) / (p2[0] - p1[0])), w = p2[0] - p1[0]
    const m1 = p2 === p0 ? 0 : ((p2[1] - p0[1]) / (p2[0] - p0[0])) * w, m2 = p3 === p1 ? 0 : ((p3[1] - p1[1]) / (p3[0] - p1[0])) * w
    return (2 * t ** 3 - 3 * t ** 2 + 1) * p1[1] + (t ** 3 - 2 * t ** 2 + t) * m1 + (3 * t ** 2 - 2 * t ** 3) * p2[1] + (t ** 3 - t ** 2) * m2
  }
}

const girth = profile([[0, 0.5], [3.4, 0.66], [5, 0.66], [9, 1], [13, 0.96], [18, 0.8], [23, 0.86], [28, 0.6], [35, 0.3], [LENGTH - 1, 0.07], [LENGTH, 0.03]])

export function buildDragon(detail: 'full' | 'light' = 'full'): BufferGeometry {
  const pieces: Piece[] = []
  const add = (piece: Piece) => { pieces.push(piece) }

  /** Joins rows of equal length into a surface. */
  function sheet(rows: Vector3[][], piece: Omit<Piece, 'points' | 'faces'>, closed = false) {
    const n = rows[0].length, faces: number[] = []
    for (let r = 0; r < rows.length - 1; r++) for (let c = 0; c < (closed ? n : n - 1); c++) {
      const a = r * n + c, b = r * n + ((c + 1) % n), d = a + n, e = b + n
      faces.push(a, d, b, b, d, e)
    }
    add({ ...piece, points: rows.flat(), faces })
  }
  /** A round, bending, tapering form: horns, limbs, claws, whiskers. */
  function sweep(spine: Vector3[], radius: (t: number) => number, piece: Omit<Piece, 'points' | 'faces' | 'tint'> & { tint: (t: number, v: Vector3) => Color }, steps = 14, sides = 10, flat = 1) {
    const curve = new CatmullRomCurve3(spine), rows: Vector3[][] = []
    const seed = Math.abs(curve.getTangent(0).y) > 0.9 ? vec(1, 0, 0) : vec(0, 1, 0)
    for (let i = 0; i <= steps; i++) {
      const at = curve.getPoint(i / steps), along = curve.getTangent(i / steps)
      const side = new Vector3().crossVectors(along, seed).normalize(), up = new Vector3().crossVectors(side, along)
      rows.push(Array.from({ length: sides }, (_, k) => {
        const a = (k / sides) * Math.PI * 2, r = radius(i / steps)
        return at.clone().addScaledVector(side, Math.cos(a) * r * flat).addScaledVector(up, Math.sin(a) * r)
      }))
    }
    sheet(rows, { ...piece, tint: (v, i) => piece.tint(Math.floor(i / sides) / steps, v) }, true)
    return curve
  }
  /** One horny plate, attached at its front edge, with a lifted tip and a ridge down the middle. */
  function plate(at: Vector3, normal: Vector3, back: Vector3, wide: number, long: number, color: Color, seed: number, piece: Pick<Piece, 'anchor' | 'swing'>, lift = 0.16) {
    const side = new Vector3().crossVectors(normal, back).normalize()
    const root = blend(color, DARK, 0.72), body = blend(color, DARK, 0.25 * noise(seed)), tip = blend(color, SKIN.edge, 0.12 + 0.3 * noise(seed, 2) ** 2)
    const rows = [[0, 0.6], [0.4, 1], [0.75, 0.74], [1, 0.1]].map(([v, w]) => [-1, 0, 1].map(u => at.clone()
      .addScaledVector(side, u * w * wide * 0.56)
      .addScaledVector(back, (v - 0.12) * long)
      .addScaledVector(normal, long * lift * (0.25 + v) + (u ? 0 : wide * 0.13 * (1 - v * 0.5)))))
    sheet(rows, { ...piece, tint: (_, i) => [root, body, tip, tip][Math.floor(i / 3)] })
  }
  const back = vec(0, 0, -1)
  const horn = (t: number) => blend(blend(BONE.root, BONE.tip, t ** 1.3), DARK, 0.4 * (0.5 + 0.5 * Math.sin(t * 60)) * (1 - t))

  // ---- Body: dark skin under rows of overlapping plates
  const around = (a: number, angle: number, grow = 1) => { const r = girth(a) * grow; return vec(Math.sin(angle) * r * 0.86, Math.cos(angle) * r, -a) }
  const own = (v: Vector3) => -v.z
  sheet(Array.from({ length: 150 }, (_, i) => { const a = 3.7 + ((LENGTH - 3.7) * i) / 149; return Array.from({ length: 16 }, (_, k) => around(a, (k / 16) * Math.PI * 2, 0.95)) }), { tint: () => DARK, anchor: own }, true)
  const pitch = detail === 'full' ? 0.27 : 0.42
  for (let a = 3.7, ring = 0; a < LENGTH - 0.3; ring++) {
    const r = girth(a), gap = Math.max(0.11, pitch * (0.45 + 0.55 * r))
    const n = Math.max(5, Math.round((detail === 'full' ? 21 : 14) * (0.55 + 0.45 * r)))
    const reach = 2.25 // the plates stop where the belly begins
    for (let k = 0; k < n; k++) {
      const angle = -reach + (2 * reach * (k + (ring % 2 ? 0.5 : 0))) / (n - 0.5), turn = Math.abs(angle) / reach
      const normal = vec(Math.sin(angle) / 0.86, Math.cos(angle), 0).normalize()
      const color = turn < 0.45 ? blend(SKIN.back, SKIN.flank, turn / 0.45) : blend(SKIN.flank, SKIN.low, (turn - 0.45) / 0.55)
      plate(around(a, angle), normal, back, (2 * reach * r) / n * 1.32, gap * 2.1, color, ring * 40 + k, { anchor: a })
    }
    // Broad belly plates
    const lower = [-1, -0.5, 0, 0.5, 1].map(u => Math.PI + u * 0.98)
    const shade = blend(SKIN.belly, SKIN.low, 0.25 * noise(ring, 5))
    sheet([[0, 0.98, -0.08], [0.6, 1.06, 0], [1.25, 1.06, 0], [1.4, 0.99, 0]].map(([v, grow]) => lower.map(angle => { const p = around(a, angle, grow); p.z -= v * gap; return p })), { tint: (_, i) => blend(shade, DARK, [0.75, 0.15, 0, 0.6][Math.floor(i / 5)]), anchor: a })
    a += gap
  }
  // Crest
  for (let a = 3.6, i = 0; a < LENGTH - 0.6; i++) {
    const r = girth(a), size = (0.35 + 0.75 * r) * (i % 2 ? 0.72 : 1) * (0.9 + 0.2 * noise(i, 7)) * (0.75 + 0.35 * smooth(3, 8, a))
    sweep([vec(0, r * 0.82, -a), vec(0, r + size * 0.55, -a - size * 0.35), vec(0, r + size * 0.86, -a - size * 1.05)], t => size * 0.24 * (1 - t) ** 0.8 + 0.004, { tint: t => blend(blend(DARK, SKIN.flank, t * 1.6), SKIN.edge, (t - 0.55) * 1.5), anchor: a }, 7, 8, 0.32)
    a += 0.42 * (0.5 + r * 0.6)
  }
  // Tail blade
  for (const [lift, long, side] of [[0.9, 1.9, 0], [-0.75, 1.6, 0], [0.35, 2.5, 0], [0.1, 1.5, 0.7], [0.1, 1.5, -0.7]]) {
    const a = LENGTH - 1.2
    sweep([vec(0, 0, -a), vec(side * 0.6, lift * 0.8, -a - long * 0.45), vec(side, lift, -a - long)], t => 0.17 * (1 - t) ** 0.7 * (0.5 + Math.sin(t * 3)) + 0.004, { tint: t => blend(SKIN.back, SKIN.edge, t * 0.9), anchor: a }, 10, 8, 0.3)
  }

  // ---- Legs
  function leg(a: number, side: number, size: number, phase: number) {
    const r = girth(a), rig = { anchor: a, swing: [phase, 1] as [number, number] }
    const at = (x: number, y: number, z: number) => vec(side * (r * 0.5 + x * size), -r * 0.3 + y * size, -a + z * size)
    const bones = [at(0, 0.1, 0.1), at(0.45, -0.45, -0.45), at(0.55, -0.95, -0.95), at(0.45, -1.35, -0.45), at(0.42, -1.72, 0.05), at(0.44, -1.9, 0.3)]
    const thick = profile([[0, 0.62], [0.25, 0.5], [0.45, 0.27], [0.6, 0.25], [0.85, 0.14], [1, 0.17]])
    const curve = sweep(bones, t => thick(t) * size, { tint: () => blend(SKIN.back, DARK, 0.5), ...rig }, 18, 12)
    for (let i = 1, k = 0; i < 24; i++) for (let j = 0; j < 9; j++, k++) {
      const t = i / 25, center = curve.getPoint(t), along = curve.getTangent(t), angle = ((j + (i % 2) / 2) / 9) * Math.PI * 2
      const u = new Vector3().crossVectors(along, vec(1, 0, 0)).normalize(), w = new Vector3().crossVectors(u, along)
      const normal = u.multiplyScalar(Math.cos(angle)).addScaledVector(w, Math.sin(angle)), rad = thick(t) * size
      plate(center.addScaledVector(normal, rad * 0.96), normal, along, rad * 0.95, 0.24 * size, blend(SKIN.flank, SKIN.back, 0.3 + 0.7 * noise(k, 9)), k, rig)
    }
    for (const [x, z] of [[-0.34, 0.75], [0, 0.95], [0.36, 0.75], [0.06, -0.55]]) {
      const palm = at(0.44, -1.9, 0.25), knuckle = at(0.44 + x * 0.7, -1.88, 0.25 + z * 0.55), end = at(0.44 + x, -2.12, 0.25 + z * 0.85)
      sweep([palm, knuckle, end], t => size * (0.13 - 0.05 * t + 0.03 * Math.sin(t * 9)), { tint: t => blend(SKIN.back, SKIN.flank, t), ...rig }, 8, 8)
      sweep([end, at(0.44 + x * 1.12, -2.18, 0.25 + z * 1.12), at(0.44 + x * 1.15, -2.46, 0.25 + z * 1.26)], t => size * 0.085 * (1 - t) ** 0.8 + 0.003, { tint: horn, ...rig }, 8, 8)
    }
  }
  leg(8.4, 1, 0.92, 0); leg(8.4, -1, 0.92, 2.4); leg(22.6, 1, 1.02, 3.6); leg(22.6, -1, 1.02, 1.2)

  // ---- Head. Own coordinates: x to the side, y up, z from the neck (-1.4) to the nose (2.6).
  const place = (v: Vector3) => vec(v.x, v.y, v.z - HEAD + 0.3)
  const rigid = { anchor: HEAD }
  type Shape = { top: (z: number) => number; low: (z: number) => number; wide: (z: number) => number }
  const upper: Shape = {
    top: profile([[-1.5, 0.52], [-0.9, 0.72], [-0.3, 0.82], [0.2, 0.74], [0.7, 0.5], [1.3, 0.38], [1.9, 0.4], [2.25, 0.36], [2.5, 0.2], [2.62, 0.02]]),
    low: profile([[-1.5, -0.55], [-0.9, -0.6], [-0.3, -0.42], [0.3, -0.24], [1.2, -0.14], [1.9, -0.2], [2.3, -0.16], [2.62, -0.04]]),
    wide: profile([[-1.5, 0.52], [-0.9, 0.74], [-0.35, 0.86], [0.2, 0.7], [0.8, 0.47], [1.4, 0.38], [1.95, 0.42], [2.3, 0.35], [2.5, 0.22], [2.62, 0.03]]),
  }
  const lower: Shape = {
    top: profile([[-0.7, 0.12], [0.2, 0.06], [1.2, 0], [2, 0.06], [2.35, 0.02]]),
    low: profile([[-0.7, -0.3], [0.1, -0.36], [1, -0.27], [1.8, -0.3], [2.15, -0.22], [2.35, -0.03]]),
    wide: profile([[-0.7, 0.62], [0.1, 0.6], [0.9, 0.41], [1.7, 0.33], [2.1, 0.26], [2.35, 0.03]]),
  }
  /** Soft bumps and dents that turn a tube into a skull: [x, y, z, size x, y, z, push]. */
  const BUMPS = [
    [0.52, 0.72, 0.2, 0.26, 0.16, 0.5, 0.2], [0.7, 0.36, 0.42, 0.24, 0.15, 0.26, -0.17], [0.7, 0.05, -0.2, 0.3, 0.26, 0.45, 0.13],
    [0.24, 0.42, 2.16, 0.13, 0.13, 0.2, 0.1], [0.27, 0.38, 2.24, 0.07, 0.07, 0.09, -0.16], [0.42, 0.02, 1.35, 0.2, 0.14, 0.6, 0.05], [0, 0.6, 1.2, 0.1, 0.4, 0.8, 0.06],
  ]
  function skull(shape: Shape, z: number, angle: number, bumps = false) {
    const top = shape.top(z), low = shape.low(z), s = Math.sin(angle), c = Math.cos(angle)
    const p = vec(signed(s, 0.82) * shape.wide(z), (top + low) / 2 + signed(c, 0.86) * ((top - low) / 2), z)
    if (!bumps) return p
    const push = BUMPS.reduce((sum, [x, y, at, sx, sy, sz, h]) => sum + h * Math.exp(-(((Math.abs(p.x) - x) / sx) ** 2) - ((p.y - y) / sy) ** 2 - ((z - at) / sz) ** 2), 0)
    return p.add(vec(s, c, 0).multiplyScalar(push))
  }
  const JAW = 0.36, hinge = vec(0, -0.42, -0.5)
  const open = (v: Vector3) => v.clone().applyAxisAngle(vec(1, 0, 0), JAW).add(hinge).add(vec(0, 0, 0.42))
  const rows = 64, cols = 48
  const grid = (shape: Shape, from: number, to: number, map: (v: Vector3) => Vector3, bumps: boolean) => Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, k) => map(skull(shape, from + (to - from) * (i / (rows - 1)) ** 0.9, (k / cols) * Math.PI * 2, bumps))))
  const palate = (k: number) => smooth(0.62, 0.8, Math.abs(Math.PI - (k / cols) * Math.PI * 2) < 1.15 ? 1 : 0)
  sheet(grid(upper, -1.5, 2.62, place, true), {
    ...rigid,
    tint: (v, i) => blend(blend(blend(SKIN.back, SKIN.flank, smooth(0.75, 0, v.y)), DARK, 0.35 * noise(i)), FLESH, v.z > -HEAD - 0.2 ? palate(i % cols) : 0),
  }, true)
  const jawRoof = (k: number) => { const a = (k / cols) * Math.PI * 2; return Math.cos(a) > 0.55 ? 1 : 0 }
  sheet(grid(lower, -0.7, 2.35, v => place(open(v)), false), { ...rigid, tint: (_, i) => jawRoof(i % cols) ? FLESH : blend(SKIN.flank, SKIN.belly, 0.45 * smooth(0, 1, (1 - Math.cos(((i % cols) / cols) * Math.PI * 2)) / 2) - 0.1 * noise(i)) }, true)
  // Fire deep in the throat
  const throat = place(vec(0, -0.42, -0.35))
  sheet(Array.from({ length: 9 }, (_, i) => Array.from({ length: 16 }, (_, k) => { const a = (i / 8) * Math.PI, b = (k / 16) * Math.PI * 2; return throat.clone().add(vec(Math.sin(a) * Math.cos(b) * 0.46, Math.sin(a) * Math.sin(b) * 0.22, Math.cos(a) * 0.5)) })), { ...rigid, tint: () => EMBER, glow: v => 0.75 * smooth(-0.3, 0.45, v.z - throat.z) }, true)
  // Skin on the cheeks that closes the corner of the mouth
  for (const s of [-1, 1]) sheet(Array.from({ length: 8 }, (_, i) => Array.from({ length: 5 }, (_, k) => {
    const z = -0.75 + i * 0.15, a = skull(upper, z, s * 2.0, true), b = open(skull(lower, z - 0.1, s * 1.25))
    return place(a.lerp(b, k / 4).add(vec(-s * 0.05 * Math.sin((k / 4) * Math.PI), 0, 0)))
  })), { ...rigid, tint: () => blend(FLESH, SKIN.back, 0.5) })

  // Small plates over the skull
  const step = detail === 'full' ? 0.105 : 0.17
  for (const [shape, from, to, map, bumps, limit] of [[upper, -1.45, 2.45, place, true, [0, 1.95]], [lower, -0.5, 2.15, (v: Vector3) => place(open(v)), false, [1.45, Math.PI]]] as const) {
    for (let z = from, i = 0; z < to; z += step * (z > 0.5 ? 0.85 : 1), i++) {
      const size = shape.wide(z), n = Math.max(3, Math.round(((limit[1] - limit[0]) * size) / step))
      for (const s of [-1, 1]) for (let k = 0; k <= n; k++) {
        const angle = s * (limit[0] + ((limit[1] - limit[0]) * (k + (i % 2) * 0.5)) / n)
        if (Math.abs(angle) > limit[1]) continue
        const p = skull(shape, z, angle, bumps)
        const eye = Math.hypot((Math.abs(p.x) - 0.6) / 1.3, p.y - 0.4, z - 0.46), nostril = Math.hypot(Math.abs(p.x) - 0.27, p.y - 0.42, z - 2.24)
        if (bumps && (eye < 0.2 || nostril < 0.1)) continue
        const q = skull(shape, z + 0.02, angle, bumps), w = skull(shape, z, angle + 0.02, bumps)
        const m = [p, q, w].map(map), forward = m[1].sub(m[0]).normalize()
        const normal = new Vector3().crossVectors(forward, m[2].sub(m[0])).normalize()
        if (normal.dot(map(p).sub(map(vec(0, (shape.top(z) + shape.low(z)) / 2, z)))) < 0) normal.negate()
        const color = bumps ? blend(blend(SKIN.back, SKIN.flank, 0.25 + smooth(0.8, 0.1, p.y)), SKIN.low, smooth(0.15, -0.3, p.y) * 0.7) : blend(SKIN.low, SKIN.belly, smooth(-0.1, -0.35, p.y) * 0.7)
        const large = 1 + 0.5 * smooth(0.2, -1.2, z)
        plate(m[0], normal, forward.negate(), step * 1.45 * large, step * 1.75 * large, color, i * 90 + k + (s > 0 ? 45 : 0), rigid, 0.12)
      }
    }
  }

  for (const s of [-1, 1]) {
    // Eye
    const eye = place(vec(s * 0.6, 0.42, 0.5)), look = vec(s * 0.86, 0.12, 0.42).normalize()
    const across = new Vector3().crossVectors(vec(0, 1, 0), look).normalize(), above = new Vector3().crossVectors(look, across)
    const gaze = (v: Vector3) => { const d = v.clone().sub(eye); return [d.dot(across) / 0.155, d.dot(above) / 0.155] }
    const iris = (v: Vector3) => { const [x, y] = gaze(v), r = Math.hypot(x, y); return Math.abs(x) < 0.16 * (1 - (y / 0.8) ** 2) ? 0 : r < 0.78 ? 1 : 0.12 }
    sheet(Array.from({ length: 28 }, (_, i) => Array.from({ length: 40 }, (_, k) => {
      const a = (i / 27) * Math.PI, b = (k / 40) * Math.PI * 2
      return eye.clone().addScaledVector(look, Math.cos(a) * 0.155).addScaledVector(across, Math.sin(a) * Math.cos(b) * 0.155).addScaledVector(above, Math.sin(a) * Math.sin(b) * 0.155)
    })), { ...rigid, tint: v => { const k = iris(v), [x, y] = gaze(v); return k === 0 ? DARK : blend(rgb('#ffd45a'), rgb('#c2410c'), Math.hypot(x, y) * k) }, glow: v => iris(v) * 1.1 }, true)
    // Lids and brow
    for (const [dy, thick] of [[0.135, 0.05], [-0.125, 0.03]]) sweep([place(vec(s * 0.54, 0.42 + dy * 0.2, 0.74)), place(vec(s * 0.7, 0.42 + dy * 1.02, 0.56)), place(vec(s * 0.73, 0.42 + dy * 0.7, 0.3))], t => thick * (0.35 + Math.sin(t * Math.PI)), { ...rigid, tint: () => SKIN.back }, 12, 8)
    for (let i = 0; i < 5; i++) { const z = 0.72 - i * 0.22, h = 0.16 + i * 0.05; sweep([place(vec(s * (0.42 + i * 0.05), 0.66 + i * 0.03, z)), place(vec(s * (0.5 + i * 0.06), 0.8 + i * 0.04, z - h * 0.7)), place(vec(s * (0.52 + i * 0.07), 0.84 + i * 0.05, z - h * 1.8))], t => 0.055 * (1 - t) + 0.003, { ...rigid, tint: horn }, 7, 7) }
    // Horns: a great pair, a lesser pair, and a frill of spines behind the jaw
    const ridged = (r: number) => (t: number) => r * (1 - t) ** 0.75 * (1 + 0.045 * Math.sin(t * 90) * (1 - t)) + 0.004
    sweep([[0.42, 0.62, -0.7], [0.62, 1.05, -1.25], [0.82, 1.32, -2.05], [0.86, 1.35, -2.9], [0.72, 1.62, -3.7]].map(([x, y, z]) => place(vec(s * x, y, z))), ridged(0.21), { ...rigid, tint: horn }, 60, 14)
    sweep([[0.66, 0.36, -0.85], [0.95, 0.5, -1.3], [1.12, 0.48, -1.95], [1.1, 0.62, -2.5]].map(([x, y, z]) => place(vec(s * x, y, z))), ridged(0.13), { ...rigid, tint: horn }, 40, 10)
    for (let i = 0; i < 7; i++) {
      const y = 0.2 - i * 0.16, long = 1.15 - Math.abs(i - 2) * 0.13, x = 0.72 - Math.max(0, i - 3) * 0.09
      sweep([place(vec(s * (x - 0.12), y, -0.75 + i * 0.04)), place(vec(s * (x + 0.22), y - 0.04 - i * 0.03, -0.75 - long * 0.5)), place(vec(s * (x + 0.28), y - 0.02 - i * 0.07, -0.75 - long))], t => 0.085 * (1 - t) ** 0.8 + 0.003, { ...rigid, tint: horn }, 10, 7)
    }
    for (let i = 0; i < 5; i++) { const z = 1.9 - i * 0.42, p = open(skull(lower, z, s * 2.55)); sweep([place(p), place(p.clone().add(vec(s * 0.05, -0.16, -0.1))), place(p.clone().add(vec(s * 0.06, -0.24 - i * 0.02, -0.3)))], t => 0.055 * (1 - t) + 0.002, { ...rigid, tint: horn }, 6, 6) }
    // Teeth
    for (let i = 0; i < 13; i++) {
      const z = 2.42 - i * 0.17, fang = i === 2 ? 2.3 : i === 6 ? 1.5 : 0.85 + 0.35 * noise(i, 3), p = skull(upper, z, s * 2.2)
      p.x *= 0.93
      sweep([place(p.clone().add(vec(0, 0.07, 0))), place(p.clone().add(vec(s * 0.015, -0.09 * fang, 0.015))), place(p.clone().add(vec(-s * 0.01, -0.2 * fang, -0.05 * fang)))], t => 0.04 * Math.sqrt(fang) * (1 - t) ** 0.7 + 0.002, { ...rigid, tint: t => blend(rgb('#8a6a48'), rgb('#d9ccb0'), t * 2) }, 7, 7)
      if (i > 11) continue
      const low = skull(lower, 2.16 - i * 0.17, s * 0.95), tall = i === 1 ? 2.1 : i === 5 ? 1.4 : 0.75 + 0.35 * noise(i, 4)
      low.x *= 0.93
      sweep([[0, -0.06, 0], [0.01, 0.09 * tall, 0.01], [0, 0.19 * tall, -0.05 * tall]].map(([x, y, w]) => place(open(low.clone().add(vec(s * x, y, w))))), t => 0.036 * Math.sqrt(tall) * (1 - t) ** 0.7 + 0.002, { ...rigid, tint: t => blend(rgb('#8a6a48'), rgb('#d9ccb0'), t * 2) }, 7, 7)
    }
    // Whiskers follow the body: further along, they hang on a later part of the spine
    for (const [y, long, spread] of [[0.18, 7.5, 1.5], [0.05, 5, 1.05]]) sweep([[0.36, y, 2.2], [0.75, y - 0.1, 2.35], [spread * 0.95, y - 0.35, 1.2], [spread * 1.15, y - 0.2, -long * 0.35], [spread * 0.95, y + 0.25, -long * 0.7], [spread * 1.2, y + 0.1, -long]].map(([x, h, z]) => place(vec(s * x, h, z))), t => 0.034 * (1 - t) ** 0.7 + 0.006, { tint: t => blend(SKIN.back, SKIN.edge, t), anchor: v => Math.max(HEAD, -v.z) }, 60, 6)
  }
  // Tongue
  sweep([[0, 0.02, -0.2], [0, 0.12, 0.7], [0, 0.1, 1.4], [0, 0.26, 1.95]].map(([x, y, z]) => place(open(vec(x, y, z)))), t => 0.17 * (1 - t) ** 0.5 + 0.004, { ...rigid, tint: () => rgb('#8d1f1c') }, 14, 10, 1.3)

  return join(pieces)
}

function join(pieces: Piece[]) {
  const count = pieces.reduce((n, p) => n + p.points.length, 0)
  const position = new Float32Array(count * 3), normal = new Float32Array(count * 3), color = new Float32Array(count * 3)
  const extra = new Float32Array(count * 4) // anchor, glow, swing phase, swing amount
  const index = new Uint32Array(pieces.reduce((n, p) => n + p.faces.length, 0))
  const [ab, ac] = [vec(0, 0, 0), vec(0, 0, 0)]
  let start = 0, face = 0
  for (const { points, faces, tint, glow, anchor, swing } of pieces) {
    const normals = points.map(() => vec(0, 0, 0))
    for (let i = 0; i < faces.length; i += 3) {
      const [a, b, c] = [faces[i], faces[i + 1], faces[i + 2]]
      ab.subVectors(points[b], points[a]); ac.subVectors(points[c], points[a])
      const n = ab.cross(ac)
      normals[a].add(n); normals[b].add(n); normals[c].add(n)
    }
    points.forEach((p, i) => {
      const at = typeof anchor === 'number' ? anchor : anchor(p), k = start + i
      position.set([p.x, p.y, p.z + at], k * 3)
      normals[i].normalize().toArray(normal, k * 3)
      tint(p, i).toArray(color, k * 3)
      extra.set([at, glow?.(p) ?? 0, swing?.[0] ?? 0, swing?.[1] ?? 0], k * 4)
    })
    for (const f of faces) index[face++] = f + start
    start += points.length
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(position, 3))
  geometry.setAttribute('normal', new BufferAttribute(normal, 3))
  geometry.setAttribute('color', new BufferAttribute(color, 3))
  geometry.setAttribute('extra', new BufferAttribute(extra, 4))
  geometry.setIndex(new BufferAttribute(index, 1))
  return geometry
}
