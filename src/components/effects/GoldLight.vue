<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'

const props = withDefaults(
  defineProps<{
    /** 光带方向角度（deg） */
    angle?: number
    /** 强度系数（0.3 ~ 1），默认克制 */
    intensity?: number
    /** 自定义内联位置，如 { top: '-10%', right: '0%' } */
    boxStyle?: CSSProperties
  }>(),
  { angle: -22, intensity: 0.6, boxStyle: () => ({ top: '-12%', right: '-6%' }) },
)

const lightStyle = computed<CSSProperties>(() => ({
  ...props.boxStyle,
  transform: `rotate(${props.angle}deg)`,
  '--light-op': props.intensity,
} as CSSProperties))
</script>

<template>
  <div class="gold-light" aria-hidden="true" :style="lightStyle"></div>
</template>

<style scoped>
.gold-light {
  position: absolute;
  width: 68vw;
  height: 320px;
  pointer-events: none;
  border-radius: 50%;
  opacity: var(--light-op, 0.6);
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(207, 164, 88, 0.03) 24%,
    rgba(233, 208, 154, 0.12) 50%,
    rgba(207, 164, 88, 0.03) 76%,
    transparent 100%
  );
  filter: blur(34px);
  animation: goldLightBreath 18s ease-in-out infinite;
}

@keyframes goldLightBreath {
  0%, 100% { translate: 0 0; opacity: var(--light-op, 0.6); }
  50% { translate: -2% 6px; opacity: calc(var(--light-op, 0.6) * 1.45); }
}

@media (prefers-reduced-motion: reduce) {
  .gold-light {
    animation: none !important;
  }
}

@media print {
  .gold-light {
    display: none !important;
  }
}
</style>
