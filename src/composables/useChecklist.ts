import { computed, shallowRef } from 'vue'

export function useChecklist(storageKey: string, items: readonly string[]) {
  function readInitial(): number[] {
    try {
      const raw = localStorage.getItem(storageKey)
      if (!raw) return []
      const parsed: unknown = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < items.length) : []
    } catch {
      return []
    }
  }

  const checked = shallowRef<number[]>(readInitial())

  const doneCount = computed(() => checked.value.length)
  const percent = computed(() => (items.length ? Math.round((checked.value.length / items.length) * 100) : 0))

  function toggle(index: number) {
    checked.value = checked.value.includes(index)
      ? checked.value.filter((i) => i !== index)
      : [...checked.value, index].sort((a, b) => a - b)
    try {
      localStorage.setItem(storageKey, JSON.stringify(checked.value))
    } catch {
      // 隐私模式或禁用本地存储时静默降级为仅内存状态
    }
  }

  function isChecked(index: number) {
    return checked.value.includes(index)
  }

  return { doneCount, percent, toggle, isChecked }
}
