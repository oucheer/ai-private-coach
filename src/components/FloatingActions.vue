<script setup lang="ts">
import { computed } from 'vue'
import { useScrollProgress } from '../composables/useScrollProgress'
import GoldIcon from './GoldIcon.vue'

withDefaults(
  defineProps<{
    ctaHref?: string
    ctaLabel?: string
  }>(),
  { ctaHref: '#pricing', ctaLabel: '申请名额' },
)

const { progress } = useScrollProgress()
const circumference = 132
const dashOffset = computed(() => circumference * (1 - progress.value))
const showTop = computed(() => progress.value > 0.06)

function toTop() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}
</script>

<template>
  <div class="floating-actions no-print">
    <Transition name="fade-swap">
      <button v-if="showTop" class="back-top" type="button" aria-label="回到顶部" @click="toTop">
        <svg class="ring" width="46" height="46" viewBox="0 0 46 46">
          <circle cx="23" cy="23" r="21" fill="none" stroke="rgba(198,161,91,0.2)" stroke-width="2" />
          <circle
            cx="23"
            cy="23"
            r="21"
            fill="none"
            stroke="#C6A15B"
            stroke-width="2"
            stroke-linecap="round"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="dashOffset"
          />
        </svg>
        <GoldIcon name="arrow-up" :size="16" />
      </button>
    </Transition>
  </div>

  <div class="mobile-cta-bar no-print">
    <div class="price">¥9,800 <small>/ 人 · 首期创始价</small></div>
    <a :href="ctaHref" class="btn btn-gold btn-sm">{{ ctaLabel }}</a>
  </div>
</template>

<style scoped>
.floating-actions {
  position: fixed;
  right: 26px;
  bottom: 28px;
  z-index: 900;
}

.back-top {
  position: relative;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid var(--gold-line);
  background: rgba(16, 15, 13, 0.92);
  color: var(--gold-300);
  display: grid;
  place-items: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

.back-top .ring {
  position: absolute;
  inset: -1px;
  transform: rotate(-90deg);
  pointer-events: none;
}

.mobile-cta-bar {
  display: none;
}

@media (max-width: 768px) {
  .floating-actions {
    right: 14px;
    bottom: 84px;
  }

  .mobile-cta-bar {
    position: fixed;
    left: 12px;
    right: 12px;
    bottom: 12px;
    z-index: 950;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px 8px 18px;
    background: rgba(14, 14, 15, 0.96);
    backdrop-filter: blur(16px);
    border: 1px solid var(--gold-line-strong);
    border-radius: 999px;
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.55);
  }

  .mobile-cta-bar .price {
    font-family: var(--font-mono);
    font-size: 17px;
    font-weight: 700;
    color: var(--gold-300);
  }

  .mobile-cta-bar .price small {
    display: block;
    font-family: var(--font-sans);
    font-size: 10.5px;
    font-weight: 400;
    color: var(--text-muted);
  }
}
</style>
