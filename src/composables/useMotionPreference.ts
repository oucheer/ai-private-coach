import { onBeforeUnmount, onMounted, readonly, shallowRef } from 'vue'

/**
 * 统一动效偏好：尊重 prefers-reduced-motion，识别移动端与粗指针（触屏）设备，
 * 供粒子、3D 倾斜、磁吸、视差与 WebGL 场景统一做降级判断。
 */
export function useMotionPreference() {
  const reducedMotion = shallowRef(false)
  const isCompact = shallowRef(false)
  const isCoarsePointer = shallowRef(false)

  let mqReduce: MediaQueryList | null = null
  let mqCompact: MediaQueryList | null = null
  let mqCoarse: MediaQueryList | null = null

  const sync = () => {
    reducedMotion.value = mqReduce?.matches ?? false
    isCompact.value = mqCompact?.matches ?? false
    isCoarsePointer.value = mqCoarse?.matches ?? false
  }

  onMounted(() => {
    mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    mqCompact = window.matchMedia('(max-width: 900px)')
    mqCoarse = window.matchMedia('(pointer: coarse)')
    sync()
    mqReduce.addEventListener('change', sync)
    mqCompact.addEventListener('change', sync)
    mqCoarse.addEventListener('change', sync)
  })

  onBeforeUnmount(() => {
    mqReduce?.removeEventListener('change', sync)
    mqCompact?.removeEventListener('change', sync)
    mqCoarse?.removeEventListener('change', sync)
  })

  return {
    reducedMotion: readonly(reducedMotion),
    isCompact: readonly(isCompact),
    isCoarsePointer: readonly(isCoarsePointer),
  }
}
