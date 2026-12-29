import type { Directive } from 'vue'

interface RevealBinding {
  delay?: number
}

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const vReveal: Directive<HTMLElement, number | RevealBinding | undefined> = {
  mounted(el, binding) {
    el.classList.add('motion-reveal')
    const delay = typeof binding.value === 'number' ? binding.value : binding.value?.delay
    if (delay) el.style.transitionDelay = `${delay}ms`

    if (prefersReduced() || !('IntersectionObserver' in window)) {
      el.classList.add('is-revealed')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-revealed')
            observer.disconnect()
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
    )
    observer.observe(el)
    el.__revealObserver = observer
  },
  unmounted(el) {
    el.__revealObserver?.disconnect()
    delete el.__revealObserver
  },
}

declare global {
  interface HTMLElement {
    __revealObserver?: IntersectionObserver
  }
}

/**
 * 鼠标金色追光：直接写 CSS 自定义属性，不触发 Vue 组件重渲染
 */
export const vSpotlight: Directive<HTMLElement> = {
  mounted(el) {
    el.classList.add('has-spotlight')
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
      el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
    }
    const onLeave = () => el.classList.remove('is-spotlit')
    const onEnter = () => el.classList.add('is-spotlit')
    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerenter', onEnter, { passive: true })
    el.addEventListener('pointerleave', onLeave, { passive: true })
    el.__spotlightCleanup = () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
    }
  },
  unmounted(el) {
    el.__spotlightCleanup?.()
    delete el.__spotlightCleanup
  },
}

declare global {
  interface HTMLElement {
    __spotlightCleanup?: () => void
  }
}
