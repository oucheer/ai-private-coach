import { onBeforeUnmount, onMounted, shallowRef, toValue, type MaybeRefOrGetter } from 'vue'

export function useActiveSection(ids: MaybeRefOrGetter<string[]>) {
  const activeId = shallowRef('')
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (!('IntersectionObserver' in window)) return
    const list = toValue(ids)
    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) activeId.value = visible.target.id
      },
      { rootMargin: '-20% 0px -62% 0px', threshold: [0, 0.15, 0.4] },
    )
    list.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer?.observe(el)
    })
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })

  return { activeId }
}
