import { AmbientLight, DataTexture, DirectionalLight, DoubleSide, FloatType, Mesh, MeshStandardMaterial, NearestFilter, PerspectiveCamera, PMREMGenerator, RGBAFormat, Scene as Stage, SRGBColorSpace, ACESFilmicToneMapping, WebGLRenderer } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { buildDragon, LENGTH } from './dragon-model'
import { DISTANCE, SAMPLES, type Spine } from './dragon'

const LIGHT = {
  dark: { key: ['#ffd2a0', 4.6], rim: ['#ff7a48', 5], fill: ['#7f9bff', 1.2], ambient: 0.2, room: 0.4, exposure: 1.2 },
  light: { key: ['#fff0d6', 5.6], rim: ['#ffb27a', 2.6], fill: ['#b9d2ff', 2.2], ambient: 0.7, room: 0.75, exposure: 1.1 },
} as const

/** Bends the straight model along the spine, which arrives as a small texture: positions, directions and upward sides. */
const BEND = /* glsl */ `
attribute vec4 extra;
uniform highp sampler2D spine;
uniform float unit, grown, clock;
varying float vGlow;
vec3 atSpine(float a, int row) {
  float f = clamp(a / ${LENGTH.toFixed(1)}, 0., 1.) * ${(SAMPLES - 1).toFixed(1)};
  int i = min(int(f), ${SAMPLES - 2});
  return mix(texelFetch(spine, ivec2(i, row), 0).xyz, texelFetch(spine, ivec2(i + 1, row), 0).xyz, f - float(i));
}
mat3 frame; vec3 center; float swung;
void bend() {
  float a = extra.x > 4. ? 4. + (extra.x - 4.) * grown : extra.x;
  center = atSpine(a, 0);
  vec3 t = normalize(atSpine(a, 1));
  vec3 u = atSpine(a, 2); u = normalize(u - t * dot(u, t));
  frame = mat3(cross(u, t), u, t);
  swung = extra.w * (.22 * sin(clock * 1.7 + extra.z) - .1);
}
vec3 swingBy(vec3 v) { float s = sin(swung), c = cos(swung); return vec3(v.x, v.y * c - v.z * s, v.y * s + v.z * c); }
`

export type DragonRender = ReturnType<typeof createDragon>
/** Throws when the browser has no WebGL 2. */
export function createDragon(canvas: HTMLCanvasElement, detail: 'full' | 'light' = 'full') {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  const stage = new Stage(), camera = new PerspectiveCamera()
  const generator = new PMREMGenerator(renderer)
  const room = generator.fromScene(new RoomEnvironment(), 0.04)
  generator.dispose()
  stage.environment = room.texture

  const data = new Float32Array(SAMPLES * 3 * 4)
  const spine = new DataTexture(data, SAMPLES, 3, RGBAFormat, FloatType)
  spine.minFilter = spine.magFilter = NearestFilter
  const uniforms = { spine: { value: spine }, unit: { value: 1 }, grown: { value: 1 }, clock: { value: 0 } }
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.46, metalness: 0.15, side: DoubleSide })
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = BEND + shader.vertexShader
      .replace('#include <beginnormal_vertex>', 'bend(); vGlow = extra.y; vec3 objectNormal = frame * swingBy(normal);')
      .replace('#include <begin_vertex>', 'vec3 transformed = center + frame * swingBy(position) * unit;')
    shader.fragmentShader = `varying float vGlow;\n${shader.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * vGlow;')}`
  }
  const geometry = buildDragon(detail)
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  const key = new DirectionalLight(), rim = new DirectionalLight(), fill = new DirectionalLight(), ambient = new AmbientLight()
  key.position.set(-0.55, 0.9, 0.55); rim.position.set(0.7, 0.35, -0.9); fill.position.set(0.5, -0.6, 0.7)
  stage.add(mesh, key, rim, fill, ambient)

  let width = 0, height = 0
  return {
    resize(w: number, h: number, ratio = Math.min(devicePixelRatio, 2)) {
      width = w; height = h
      renderer.setPixelRatio(ratio)
      renderer.setSize(w, h, false)
      // At depth 0 one unit of the stage is one pixel of the page.
      camera.fov = (2 * Math.atan(h / 2 / DISTANCE) * 180) / Math.PI
      camera.aspect = w / h
      camera.near = 40; camera.far = DISTANCE * 4
      camera.position.set(w / 2, -h / 2, DISTANCE)
      camera.updateProjectionMatrix()
    },
    draw({ points, directions, ups, unit }: Spine, { time, dark, grown = 1 }: { time: number; dark: boolean; grown?: number }) {
      if (!width || !height) return
      const mood = LIGHT[dark ? 'dark' : 'light']
      key.color.set(mood.key[0]); key.intensity = mood.key[1]
      rim.color.set(mood.rim[0]); rim.intensity = mood.rim[1]
      fill.color.set(mood.fill[0]); fill.intensity = mood.fill[1]
      ambient.intensity = mood.ambient; stage.environmentIntensity = mood.room; renderer.toneMappingExposure = mood.exposure
      // The page counts y downwards, the stage upwards.
      ;[points, directions, ups].forEach((row, r) => row.forEach((v, i) => data.set([v.x, -v.y, v.z, 0], (r * SAMPLES + i) * 4)))
      spine.needsUpdate = true
      uniforms.unit.value = unit; uniforms.grown.value = grown; uniforms.clock.value = time
      renderer.render(stage, camera)
    },
    dispose() { geometry.dispose(); material.dispose(); spine.dispose(); room.dispose(); renderer.dispose() },
  }
}
