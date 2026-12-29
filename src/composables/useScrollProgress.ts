import { onBeforeUnmount, onMounted, readonly, shallowRef } from 'vue'

export function useScrollProgress() {
  const progress = shallowRef(0)
  const scrolled = shallowRef(false)
  let ticking = false

  function update() {
    ticking = false
    const y = window.scrollY || document.documentElement.scrollTop
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    progress.value = Math.min(1, Math.max(0, y / max))
    scrolled.value = y > 24
  }

  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(update)
  }

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    update()
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  return {
    progress: readonly(progress),
    scrolled: readonly(scrolled),
  }
}
