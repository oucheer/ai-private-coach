<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    /** 粒子数量缩放（1 为基准：桌面 64 / 移动 28） */
    density?: number
    /** 视觉层级，纯装饰 */
    opacity?: number
  }>(),
  { density: 1, opacity: 0.7 },
)

const canvasRef = ref<HTMLCanvasElement | null>(null)

let rafId = 0
let cleanup: (() => void) | null = null

onMounted(() => {
  const canvasEl = canvasRef.value
  if (!canvasEl) return
  const canvas: HTMLCanvasElement = canvasEl
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let width = 0
  let height = 0
  let dpr = 1
  let disposed = false
  let isVisible = true
  let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')

  interface Particle {
    x: number
    y: number
    vx: number
    vy: number
    r: number
    baseAlpha: number
    phase: number
    warm: boolean
  }
  let particles: Particle[] = []

  function buildParticles() {
    const mobile = window.innerWidth < 900
    const count = Math.round((mobile ? 28 : 64) * props.density)
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.09,
      vy: -(0.04 + Math.random() * 0.1),
      r: 0.6 + Math.random() * 1.2,
      baseAlpha: 0.16 + Math.random() * 0.32,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() > 0.28,
    }))
  }

  function resize() {
    width = canvas.clientWidth || window.innerWidth
    height = canvas.clientHeight || window.innerHeight
    dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (!particles.length) buildParticles()
    draw(0)
  }

  let mouseX = -9999
  let mouseY = -9999

  function draw(tSec: number) {
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)
    for (const p of particles) {
      let x = p.x
      let y = p.y
      // 鼠标附近的极轻微扰动（<= 10px），非吸引、不夸张
      const dx = x - mouseX
      const dy = y - mouseY
      const distSq = dx * dx + dy * dy
      if (distSq < 19600 && distSq > 1) {
        const dist = Math.sqrt(distSq)
        const force = (1 - dist / 140) * 9
        x += (dx / dist) * force
        y += (dy / dist) * force
      }
      const alpha = p.baseAlpha * (0.62 + 0.38 * Math.sin(tSec * 0.7 + p.phase)) * props.opacity
      ctx.beginPath()
      ctx.arc(x, y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = p.warm ? `rgba(233, 208, 154, ${alpha.toFixed(3)})` : `rgba(232, 229, 223, ${alpha.toFixed(3)})`
      ctx.fill()
    }
  }

  let last = performance.now()
  function tick(now: number) {
    if (disposed || reducedMotion || !isVisible || document.hidden) {
      rafId = 0
      return
    }
    const dt = Math.min((now - last) / 16.67, 3)
    last = now
    for (const p of particles) {
      p.x += p.vx * dt
      p.y += p.vy * dt
      if (p.y < -6) { p.y = height + 6; p.x = Math.random() * width }
      if (p.x < -6) p.x = width + 6
      else if (p.x > width + 6) p.x = -6
    }
    draw(now / 1000)
    rafId = requestAnimationFrame(tick)
  }

  function ensureLoop() {
    if (disposed || reducedMotion || !isVisible || document.hidden || rafId) return
    last = performance.now()
    rafId = requestAnimationFrame(tick)
  }

  function onPointerMove(e: PointerEvent) {
    if (e.pointerType === 'touch') return
    mouseX = e.clientX
    mouseY = e.clientY
  }

  function onVisibility() {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    } else {
      ensureLoop()
    }
  }

  function onReduceChange() {
    reducedMotion = mqReduce.matches
    if (reducedMotion) {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = 0
      draw(0)
    } else {
      ensureLoop()
    }
  }

  const io = new IntersectionObserver((entries) => {
    isVisible = entries[0]?.isIntersecting ?? true
    if (isVisible) ensureLoop()
    else if (rafId) { cancelAnimationFrame(rafId); rafId = 0 }
  })

  resize()
  io.observe(canvas)
  window.addEventListener('resize', resize, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  mqReduce.addEventListener('change', onReduceChange)
  ensureLoop()

  cleanup = () => {
    disposed = true
    if (rafId) cancelAnimationFrame(rafId)
    rafId = 0
    io.disconnect()
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('visibilitychange', onVisibility)
    mqReduce.removeEventListener('change', onReduceChange)
  }
})

onBeforeUnmount(() => {
  cleanup?.()
  cleanup = null
})
</script>

<template>
  <canvas ref="canvasRef" class="particle-field" aria-hidden="true"></canvas>
</template>

<style scoped>
.particle-field {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}

@media print {
  .particle-field {
    display: none !important;
  }
}
</style>
