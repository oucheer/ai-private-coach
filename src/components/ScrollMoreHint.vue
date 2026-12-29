<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const hasMoreBelow = ref(false)
const modalOpen = ref(false)
let rafId = 0
let resizeObserver: ResizeObserver | null = null
let mutationObserver: MutationObserver | null = null

function check() {
  rafId = 0
  const doc = document.documentElement
  const scrollTop = window.scrollY || doc.scrollTop || 0
  const viewport = window.innerHeight || doc.clientHeight || 0
  const fullHeight = Math.max(doc.scrollHeight, document.body?.scrollHeight || 0)
  // 距页面底部仍超过约 96px 时，视为下方还有内容
  hasMoreBelow.value = fullHeight - (scrollTop + viewport) > 96
  // 全屏灯箱 / 弹窗打开时隐藏，避免遮挡或误触
  modalOpen.value = Boolean(
    document.querySelector('[role="dialog"][aria-modal="true"], .iface-lightbox, .poster-lightbox, .modal-backdrop'),
  )
}

function scheduleCheck() {
  if (!rafId) rafId = requestAnimationFrame(check)
}

function scrollDown() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  const target = Math.min(window.scrollY + Math.round(window.innerHeight * 0.82), maxScroll)
  window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' })
}

onMounted(() => {
  check()
  window.addEventListener('scroll', scheduleCheck, { passive: true })
  window.addEventListener('resize', scheduleCheck, { passive: true })
  window.addEventListener('load', scheduleCheck)
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(scheduleCheck)
    resizeObserver.observe(document.documentElement)
    if (document.body) resizeObserver.observe(document.body)
  }
  if (typeof MutationObserver !== 'undefined' && document.body) {
    mutationObserver = new MutationObserver(scheduleCheck)
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['open', 'class'],
    })
  }
  // 字体或异步图片加载后再校正一次
  document.fonts?.ready.then(scheduleCheck).catch(() => {})
  window.setTimeout(scheduleCheck, 800)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleCheck)
  window.removeEventListener('resize', scheduleCheck)
  window.removeEventListener('load', scheduleCheck)
  resizeObserver?.disconnect()
  mutationObserver?.disconnect()
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <Transition name="scroll-hint-fade">
    <button
      v-if="hasMoreBelow && !modalOpen"
      type="button"
      class="scroll-more-hint no-print"
      aria-label="向下滚动查看更多内容"
      title="下方还有内容，点击向下滚动"
      @click="scrollDown"
    >
      <span class="hint-chevrons" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
      <span class="hint-text">向下滚动</span>
    </button>
  </Transition>
</template>

<style scoped>
.scroll-more-hint {
  position: fixed;
  left: 50%;
  bottom: 22px;
  transform: translateX(-50%);
  z-index: 890;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 16px 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(229, 197, 126, 0.42);
  background: linear-gradient(160deg, rgba(46, 41, 32, 0.88), rgba(26, 25, 28, 0.88));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow:
    0 12px 32px rgba(0, 0, 0, 0.45),
    0 0 22px rgba(212, 168, 87, 0.12),
    inset 0 1px 0 rgba(255, 238, 196, 0.16);
  color: var(--gold-300);
  cursor: pointer;
  transition: border-color 0.25s, box-shadow 0.25s, background-color 0.25s;
}

.scroll-more-hint:hover {
  border-color: rgba(241, 220, 168, 0.75);
  box-shadow:
    0 14px 36px rgba(0, 0, 0, 0.5),
    0 0 30px rgba(212, 168, 87, 0.24),
    inset 0 1px 0 rgba(255, 238, 196, 0.24);
}

.hint-chevrons {
  display: inline-grid;
  place-items: center;
  animation: hintBob 1.9s ease-in-out infinite;
}

.hint-text {
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: 0.08em;
  color: #f1dca8;
  white-space: nowrap;
}

@keyframes hintBob {
  0%, 100% { transform: translateY(-2px); }
  50% { transform: translateY(3px); }
}

.scroll-hint-fade-enter-active,
.scroll-hint-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.scroll-hint-fade-enter-from,
.scroll-hint-fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(8px);
}

@media (max-width: 768px) {
  .scroll-more-hint {
    bottom: 86px;
    height: 34px;
    padding: 0 13px 0 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hint-chevrons {
    animation: none;
  }
}
</style>
