<script setup lang="ts">
import ParticleField from './ParticleField.vue'
</script>

<template>
  <div class="space-backdrop" aria-hidden="true">
    <div class="space-aurora space-aurora--a"></div>
    <div class="space-aurora space-aurora--b"></div>
    <div class="space-beam"></div>
    <ParticleField :density="1" :opacity="0.72" />
    <div class="space-vignette"></div>
  </div>
</template>

<style scoped>
.space-backdrop {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  background:
    radial-gradient(1200px 760px at 84% -6%, rgba(207, 164, 88, 0.075), transparent 64%),
    radial-gradient(900px 680px at -6% 96%, rgba(207, 164, 88, 0.05), transparent 62%),
    linear-gradient(180deg, #08090b 0%, #0c0d10 48%, #08090b 100%);
  contain: strict;
}

.space-aurora {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  pointer-events: none;
}

.space-aurora--a {
  top: -18%;
  right: -8%;
  width: 56vw;
  height: 52vw;
  max-height: 780px;
  background: radial-gradient(circle, rgba(207, 164, 88, 0.075), rgba(207, 164, 88, 0.018) 52%, transparent 72%);
  animation: ambientDrift 28s ease-in-out infinite;
}

.space-aurora--b {
  bottom: -24%;
  left: -12%;
  width: 48vw;
  height: 48vw;
  max-height: 700px;
  background: radial-gradient(circle, rgba(233, 208, 154, 0.045), rgba(207, 164, 88, 0.012) 50%, transparent 70%);
  animation: ambientDrift 34s ease-in-out infinite reverse;
}

.space-beam {
  position: absolute;
  top: 8%;
  left: -12%;
  width: 124%;
  height: 1px;
  transform: rotate(-11deg);
  background: linear-gradient(90deg, transparent, rgba(207, 164, 88, 0.08) 45%, transparent);
  pointer-events: none;
}

.space-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(4, 5, 6, 0.42) 100%);
}

@keyframes ambientDrift {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(-3%, 3%, 0) scale(1.05); }
}

@media (prefers-reduced-motion: reduce) {
  .space-aurora {
    animation: none !important;
  }
}

@media print {
  .space-backdrop {
    display: none !important;
  }
}
</style>
