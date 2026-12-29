<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const wrapRef = ref<HTMLDivElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)

let cleanup: (() => void) | null = null

onMounted(() => {
  let cancelled = false

  async function init() {
    const wrap = wrapRef.value
    const canvas = canvasRef.value
    if (!wrap || !canvas) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth < 900

    let THREE: typeof import('three')
    let RoomEnvironmentClass: typeof import('three/examples/jsm/environments/RoomEnvironment.js').RoomEnvironment
    try {
      const [threeMod, envMod] = await Promise.all([
        import('three'),
        import('three/examples/jsm/environments/RoomEnvironment.js'),
      ])
      THREE = threeMod
      RoomEnvironmentClass = envMod.RoomEnvironment
    } catch {
      wrap.dataset.webgl = 'fallback'
      return
    }
    if (cancelled) return

    let renderer: InstanceType<typeof THREE.WebGLRenderer>
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      wrap.dataset.webgl = 'fallback'
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.5))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const roomEnv = new RoomEnvironmentClass()
    const envRT = pmrem.fromScene(roomEnv, 0.04)
    scene.environment = envRT.texture
    roomEnv.dispose()

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
    camera.position.set(0, 0, 11)

    const keyLight = new THREE.PointLight(0xffd28a, 62, 40)
    keyLight.position.set(6, 5, 6)
    scene.add(keyLight)
    // 冷铂银轮廓光 + 暖香槟主光形成金属明暗与冷暖层次，避免单色黄铜感
    const rimLight = new THREE.DirectionalLight(0xfff3d6, 2.2)
    rimLight.position.set(-4, 3, -5)
    scene.add(rimLight)
    const coolRim = new THREE.DirectionalLight(0xd9e6ff, 1.15)
    coolRim.position.set(5, -2, -4)
    scene.add(coolRim)
    const underLight = new THREE.PointLight(0xc48d35, 24, 30)
    underLight.position.set(2, -5, 3)
    scene.add(underLight)

    const heroGroup = new THREE.Group()
    scene.add(heroGroup)

    const goldPhysical = new THREE.MeshPhysicalMaterial({
      color: 0xd8b263,
      metalness: 1.0,
      roughness: 0.16,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      reflectivity: 1,
      envMapIntensity: 1.12,
    })
    const paleGold = new THREE.MeshPhysicalMaterial({
      color: 0xf0d598,
      metalness: 1.0,
      roughness: 0.2,
      clearcoat: 0.6,
      envMapIntensity: 1.05,
    })
    const deepGold = new THREE.MeshPhysicalMaterial({
      color: 0xb8893d,
      metalness: 1.0,
      roughness: 0.24,
      envMapIntensity: 0.95,
    })
    const glowGold = new THREE.MeshBasicMaterial({
      color: 0xffe3a3,
      transparent: true,
      opacity: 0.85,
    })

    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.12, 0.235, isMobile ? 200 : 320, 48, 2, 3), goldPhysical)
    heroGroup.add(knot)

    // 三颗悬浮小金属球（丰富空间前后纵深层次）
    const floatBalls = [
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.15, 40, 40), paleGold), radius: 2.05, speed: 0.23, phase: 0.4, yAmp: 1.25 },
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.095, 32, 32), deepGold), radius: 1.68, speed: -0.31, phase: 2.5, yAmp: -1.45 },
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.075, 28, 28), goldPhysical), radius: 2.75, speed: 0.17, phase: 4.3, yAmp: 1.85 },
    ]
    floatBalls.forEach((b) => heroGroup.add(b.mesh))

    // 主轨道环 + 6 颗金属卫星球（呼应 6 位 AI 员工席位）
    const ringOrbitGroup = new THREE.Group()
    ringOrbitGroup.rotation.set(Math.PI * 0.38, Math.PI * 0.16, 0)
    heroGroup.add(ringOrbitGroup)
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.015, 16, 180), paleGold)
    ringOrbitGroup.add(ring1)

    const satellites: { mesh: InstanceType<typeof THREE.Mesh>; phase: number }[] = []
    const satGeo = new THREE.SphereGeometry(0.062, 32, 32)
    for (let i = 0; i < 6; i++) {
      const s = new THREE.Mesh(satGeo, paleGold)
      ringOrbitGroup.add(s)
      satellites.push({ mesh: s, phase: (Math.PI * 2 * i) / 6 })
    }

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.52, 0.01, 16, 180), goldPhysical)
    ring2.rotation.set(-Math.PI * 0.3, -Math.PI * 0.26, 0)
    heroGroup.add(ring2)

    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.006, 14, 180), paleGold)
    ring3.rotation.set(Math.PI * 0.56, Math.PI * 0.34, 0)
    heroGroup.add(ring3)

    // 沿主轨道的细碎微光粒子流（克制的局部粒子，非全屏密集）
    const dustCount = isMobile ? 110 : 240
    const dustPos = new Float32Array(dustCount * 3)
    for (let i = 0; i < dustCount; i++) {
      const a = (i / dustCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.06
      const rr = 2.08 + (Math.random() - 0.5) * 0.09
      dustPos[i * 3] = Math.cos(a) * rr
      dustPos[i * 3 + 1] = Math.sin(a) * rr
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 0.04
    }
    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
    const dustMat = new THREE.PointsMaterial({
      size: 0.045,
      color: 0xf7dca0,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const orbitDust = new THREE.Points(dustGeo, dustMat)
    ringOrbitGroup.add(orbitDust)

    // 沿不同轨道掠过的短弧流光（模拟动态光带，不做大面积发光）
    const streak1 = new THREE.Mesh(new THREE.TorusGeometry(2.52, 0.011, 12, 96, 1.15), glowGold)
    const streakGroup1 = new THREE.Group()
    streakGroup1.rotation.copy(ring2.rotation)
    streakGroup1.add(streak1)
    heroGroup.add(streakGroup1)

    const streak2 = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.007, 12, 80, 0.85), glowGold)
    const streakGroup2 = new THREE.Group()
    streakGroup2.rotation.copy(ring3.rotation)
    streakGroup2.add(streak2)
    heroGroup.add(streakGroup2)

    function makeRadialTexture(size: number, stops: [number, string][]) {
      const c = document.createElement('canvas')
      c.width = c.height = size
      const ctx = c.getContext('2d')
      if (ctx) {
        const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
        stops.forEach(([offset, color]) => g.addColorStop(offset, color))
        ctx.fillStyle = g
        ctx.fillRect(0, 0, size, size)
      }
      const tex = new THREE.CanvasTexture(c)
      tex.colorSpace = THREE.SRGBColorSpace
      return tex
    }

    const haloTex = makeRadialTexture(512, [
      [0, 'rgba(255,214,130,0.52)'],
      [0.25, 'rgba(198,150,62,0.18)'],
      [1, 'rgba(0,0,0,0)'],
    ])
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      }),
    )
    halo.scale.set(11, 11, 1)
    halo.position.set(0, 0, -2)
    heroGroup.add(halo)

    const pTex = makeRadialTexture(64, [
      [0, 'rgba(255,246,220,1)'],
      [0.3, 'rgba(240,205,130,0.85)'],
      [1, 'rgba(240,205,130,0)'],
    ])
    orbitDust.material.map = pTex
    orbitDust.material.needsUpdate = true
    const count = isMobile ? 700 : 1700
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const cPalette = [
      new THREE.Color(0xffe7b3),
      new THREE.Color(0xcfa04e),
      new THREE.Color(0x9c7533),
      new THREE.Color(0xfff5dc),
    ]
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.pow(Math.random(), 0.75) * 13
      const theta = Math.random() * Math.PI * 2
      positions[i * 3] = Math.cos(theta) * r * 1.25
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11
      positions[i * 3 + 2] = Math.sin(theta) * r * 0.7 - 3
      const col = cPalette[i % cPalette.length]
      colors[i * 3] = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const pMat = new THREE.PointsMaterial({
      size: 0.075,
      map: pTex,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.85,
    })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    const bokehTex = makeRadialTexture(128, [
      [0, 'rgba(255,228,170,0.55)'],
      [0.3, 'rgba(220,175,90,0.12)'],
      [1, 'rgba(0,0,0,0)'],
    ])
    const bokehGroup = new THREE.Group()
    for (let i = 0; i < (isMobile ? 12 : 24); i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: bokehTex,
          blending: THREE.AdditiveBlending,
          transparent: true,
          opacity: 0.22 + Math.random() * 0.32,
          depthWrite: false,
        }),
      )
      sp.position.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10, 2 + Math.random() * 4)
      const s = 0.18 + Math.random() * 0.4
      sp.scale.set(s, s, 1)
      bokehGroup.add(sp)
    }
    scene.add(bokehGroup)

    // 6 颗卫星之间的极细空间几何连线（随卫星位置每帧更新顶点，克制低透明）
    const linkPairs: [number, number][] = [[0, 2], [1, 4], [3, 5], [0, 5]]
    const linkPos = new Float32Array(linkPairs.length * 6)
    const linkGeo = new THREE.BufferGeometry()
    linkGeo.setAttribute('position', new THREE.BufferAttribute(linkPos, 3))
    const linkLines = new THREE.LineSegments(
      linkGeo,
      new THREE.LineBasicMaterial({
        color: 0xe9d09a,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    )
    ringOrbitGroup.add(linkLines)

    const basePos = { x: 3.65, y: 0.05, z: 0, scale: 0.88 }
    function layout() {
      if (!wrap || !canvas) return
      const w = wrap.clientWidth || window.innerWidth
      const h = wrap.clientHeight || window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      if (w < 900) {
        basePos.x = 0.75
        basePos.y = -2.5
        basePos.z = -2.1
        basePos.scale = 0.82
        heroGroup.scale.setScalar(0.82)
      } else {
        basePos.x = 3.55
        basePos.y = 0.05
        basePos.z = 0
        basePos.scale = 0.94
        heroGroup.scale.setScalar(0.94)
      }
    }
    layout()

    let mouseX = 0
    let mouseY = 0
    let smoothX = 0
    let smoothY = 0
    let scrollY = window.scrollY || 0

    function onMouseMove(e: MouseEvent) {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    function onScroll() {
      scrollY = window.scrollY || 0
    }

    let rafId = 0
    let isVisible = true
    let disposed = false
    const startTime = performance.now()
    let frameCount = 0

    function renderFrame() {
      const t = (performance.now() - startTime) / 1000
      const vh = Math.max(window.innerHeight, 1)
      const progress = Math.min(Math.max(scrollY / vh, 0), 1.4)

      smoothX += (mouseX - smoothX) * 0.05
      smoothY += (mouseY - smoothY) * 0.05

      knot.rotation.y = t * 0.19 + 0.6 + progress * 1.15
      knot.rotation.x = Math.sin(t * 0.28) * 0.22 + 0.35 + progress * 0.25
      ring1.rotation.z = t * 0.12
      ring2.rotation.z = -t * 0.09
      ring3.rotation.z = t * 0.07

      satellites.forEach((s) => {
        const a = s.phase + t * 0.2
        s.mesh.position.set(Math.cos(a) * 2.08, Math.sin(a) * 2.08, 0)
      })

      const linkAttr = linkGeo.getAttribute('position') as InstanceType<typeof THREE.BufferAttribute>
      linkPairs.forEach(([i, j], idx) => {
        const a = satellites[i].mesh.position
        const b = satellites[j].mesh.position
        linkAttr.setXYZ(idx * 2, a.x, a.y, a.z)
        linkAttr.setXYZ(idx * 2 + 1, b.x, b.y, b.z)
      })
      linkAttr.needsUpdate = true

      floatBalls.forEach((b) => {
        const a = b.phase + t * b.speed
        b.mesh.position.set(
          Math.cos(a) * b.radius,
          b.yAmp * 0.72 + Math.sin(a * 1.3) * 0.42,
          Math.sin(a) * (b.radius * 0.65) + 0.4,
        )
      })

      // 流光沿轨道掠过，随鼠标交互轻微加速
      streak1.rotation.z = t * 0.62 + smoothX * 0.5
      streak2.rotation.z = -t * 0.45 + smoothY * 0.5
      orbitDust.rotation.z = -t * 0.05

      // 主光源随鼠标微移，金属表面高光随之流动
      keyLight.position.x += ((6 + smoothX * 3.2) - keyLight.position.x) * 0.06
      keyLight.position.y += ((5 - smoothY * 2.4) - keyLight.position.y) * 0.06

      heroGroup.position.set(
        basePos.x - smoothX * 0.24,
        basePos.y + Math.sin(t * 0.7) * 0.1 + progress * 0.85,
        basePos.z - progress * 2.9,
      )
      heroGroup.rotation.y = smoothX * 0.2 + progress * 1.05
      heroGroup.rotation.x = smoothY * 0.12 + progress * 0.24

      particles.rotation.y = t * 0.018 + scrollY * 0.00025
      particles.position.x = -smoothX * 0.25
      bokehGroup.position.x = -smoothX * 0.5

      renderer.render(scene, camera)
      frameCount++
      if (frameCount >= 1 && wrap) {
        wrap.dataset.rendered = 'true'
        wrap.dataset.webgl = 'ok'
      }
    }

    function loop() {
      if (disposed || reducedMotion || !isVisible || document.hidden) {
        rafId = 0
        return
      }
      renderFrame()
      rafId = requestAnimationFrame(loop)
    }

    function ensureLoop() {
      if (disposed || reducedMotion) return
      if (isVisible && !document.hidden && !rafId) {
        rafId = requestAnimationFrame(loop)
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible) ensureLoop()
        else if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0 },
    )
    io.observe(wrap)

    function onVisibility() {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      } else {
        ensureLoop()
      }
    }

    function onContextLost(e: Event) {
      e.preventDefault()
      if (rafId) cancelAnimationFrame(rafId)
      rafId = 0
      if (wrap) wrap.dataset.webgl = 'lost'
    }
    function onContextRestored() {
      if (wrap) wrap.dataset.webgl = 'ok'
      renderFrame()
      ensureLoop()
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', layout, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    canvas.addEventListener('webglcontextlost', onContextLost)
    canvas.addEventListener('webglcontextrestored', onContextRestored)

    cleanup = () => {
      disposed = true
      if (rafId) cancelAnimationFrame(rafId)
      rafId = 0
      io.disconnect()
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', layout)
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('webglcontextrestored', onContextRestored)

      scene.traverse((obj) => {
        const mesh = obj as unknown as { geometry?: { dispose: () => void }; material?: { dispose: () => void } | { dispose: () => void }[] }
        mesh.geometry?.dispose()
        if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose())
        else mesh.material?.dispose()
      })
      haloTex.dispose()
      pTex.dispose()
      bokehTex.dispose()
      envRT.dispose()
      pmrem.dispose()
      renderer.dispose()
    }

    // 优先异步并行编译着色器，避免首屏编译 PBR 材质时阻塞主线程交互与滚动观察器
    try {
      if (typeof renderer.compileAsync === 'function') {
        await renderer.compileAsync(scene, camera)
      }
    } catch {
      // 不支持并行编译时回退到首帧同步编译
    }
    if (cancelled || disposed) {
      cleanup?.()
      cleanup = null
      return
    }

    // 首帧渲染，确保静态与减少动态模式下都有完整金属画面
    renderFrame()
    if (!reducedMotion) ensureLoop()
  }

  init().catch(() => {
    cleanup?.()
    cleanup = null
    if (wrapRef.value) wrapRef.value.dataset.webgl = 'fallback'
  })
  onBeforeUnmount(() => {
    cancelled = true
    cleanup?.()
    cleanup = null
  })
})
</script>

<template>
  <div ref="wrapRef" class="aurum-scene" aria-hidden="true" data-webgl="loading">
    <canvas ref="canvasRef" class="aurum-canvas"></canvas>
  </div>
</template>

<style scoped>
.aurum-scene {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

.aurum-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
