<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef } from 'vue'

// MPA 安全的页面内部进入过渡：仅覆盖纯装饰遮罩，绝不拦截 a 点击或延迟跳转。
const visible = shallowRef(true)
let timer = 0

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    visible.value = false
    return
  }
  timer = window.setTimeout(() => {
    visible.value = false
  }, 760)
})

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div v-if="visible" class="page-veil" aria-hidden="true"></div>
</template>
