import { onBeforeUnmount, onMounted, type Ref } from 'vue'

interface ParallaxOptions {
  /** 位移系数：正值随页面下滚向下/负值反向，建议 0.04 ~ 0.12 */
  speed?: number
  /** 最大位移绝对值（px），防止过度偏移 */
  max?: number
  /** 写入的 CSS 变量名 */
  variable?: string
}

/**
 * 轻量滚动视差：RAF 节流 + 离屏 IntersectionObserver 跳过计算 + 直接写 CSS 变量，不触发 Vue 重渲染。
 * 保持正常浏览器滚动，不做滚动锁定。
 */
export function useParallax(target: Ref<HTMLElement | null>, options: ParallaxOptions = {}) {
  const speed = options.speed ?? 0.06
  const max = options.max ?? 48
  const variable = options.variable ?? '--parallax-y'

  let rafId = 0
  let observer: IntersectionObserver | null = null
  let inView = false
  let reduced = false
  let mqReduce: MediaQueryList | null = null

  function apply() {
    rafId = 0
    const el = target.value
    if (!el || reduced || !inView) return
    const rect = el.getBoundingClientRect()
    const vh = Math.max(window.innerHeight, 1)
    const centerOffset = rect.top + rect.height / 2 - vh / 2
    const shift = Math.max(-max, Math.min(max, -centerOffset * speed))
    el.style.setProperty(variable, `${shift.toFixed(2)}px`)
  }

  function schedule() {
    if (!rafId) rafId = requestAnimationFrame(apply)
  }

  onMounted(() => {
    const el = target.value
    mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced = mqReduce.matches
    if (!el || reduced) return

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? false
          if (inView) schedule()
        },
        { rootMargin: '80px 0px' },
      )
      observer.observe(el)
    } else {
      inView = true
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    schedule()
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    if (rafId) cancelAnimationFrame(rafId)
    observer?.disconnect()
    target.value?.style.removeProperty(variable)
  })
}
