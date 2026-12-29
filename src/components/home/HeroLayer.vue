<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { BRAND } from '../../data/site'
import AurumHeroScene from '../AurumHeroScene.vue'

const sectionRef = ref<HTMLElement | null>(null)
let rafId = 0

function syncParallax() {
  rafId = 0
  const el = sectionRef.value
  if (!el) return
  const vh = Math.max(window.innerHeight, 1)
  const offset = Math.min(window.scrollY || 0, vh) * 0.14
  el.style.setProperty('--hero-copy-shift', `${offset.toFixed(1)}px`)
  el.style.setProperty('--hero-glow-shift', `${(-offset * 0.6).toFixed(1)}px`)
}

function onScroll() {
  if (!rafId) rafId = requestAnimationFrame(syncParallax)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <section id="top" ref="sectionRef" class="hero">
    <AurumHeroScene />
    <div class="hero-grid-overlay" aria-hidden="true"></div>
    <div class="hero-vignette" aria-hidden="true"></div>
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="container hero-inner">
      <div class="hero-copy">
        <h1 class="hero-rise">商务人士身边的<br />专属一对一 <span class="gold-word">AI 私教</span></h1>
        <p class="hero-sub hero-rise hero-rise--2">用30天，为自己搭建一套专属的AI工作体系<br />为您的真实业务，提供一对一的AI应用指导</p>

        <div class="formula-card hero-rise hero-rise--3">
          <div class="formula-line">一对一上门教学 × 个性化定制 × 实际业务应用</div>
          <div class="formula-line gold">AI技术导师 × 商业应用导师</div>
        </div>

        <div class="hero-price-note hero-rise hero-rise--4">
          <span class="p-label">2027专属AI私教课</span>
          <span class="p-orig mono">¥{{ BRAND.priceStandard.toLocaleString() }}</span>
          <span class="p-now mono">首期 ¥{{ BRAND.priceFounder.toLocaleString() }} <small>/ 人</small></span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: min(880px, 100svh);
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: calc(var(--header-h) + 56px) 0 72px;
  background:
    radial-gradient(1080px 700px at 78% 44%, rgba(207, 164, 88, 0.14), transparent 66%),
    radial-gradient(680px 460px at 12% 12%, rgba(207, 164, 88, 0.05), transparent 66%),
    linear-gradient(180deg, rgba(9, 10, 13, 0.88) 0%, rgba(8, 9, 11, 0.72) 100%);
  border-bottom: 1px solid rgba(207, 164, 88, 0.14);
}

.hero-grid-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(207, 164, 88, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(207, 164, 88, 0.04) 1px, transparent 1px);
  background-size: 80px 80px;
  mask-image: radial-gradient(ellipse at 36% 45%, #000 8%, transparent 68%);
  -webkit-mask-image: radial-gradient(ellipse at 36% 45%, #000 8%, transparent 68%);
}

.hero-vignette {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgba(8, 9, 11, 0.94) 0%, rgba(8, 9, 11, 0.78) 36%, rgba(8, 9, 11, 0.12) 62%, rgba(8, 9, 11, 0.18) 100%),
    linear-gradient(180deg, rgba(8, 9, 11, 0.5) 0%, transparent 20%, transparent 76%, rgba(8, 9, 11, 0.96) 100%);
}

.hero-glow {
  position: absolute;
  left: 50%;
  bottom: -160px;
  transform: translate(-50%, var(--hero-glow-shift, 0px));
  width: 820px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(207, 164, 88, 0.14), transparent 70%);
  pointer-events: none;
  z-index: 2;
}

.hero-inner {
  position: relative;
  z-index: 4;
}

.hero-copy {
  max-width: 690px;
  transform: translateY(var(--hero-copy-shift, 0px));
  will-change: transform;
}

.hero h1 {
  font-family: var(--font-serif);
  font-weight: 600;
  font-size: clamp(42px, 4.7vw, 68px);
  line-height: 1.26;
  letter-spacing: 0.035em;
  margin-bottom: 28px;
  color: var(--text-main);
  text-shadow: 0 14px 48px rgba(0, 0, 0, 0.55);
}

.gold-word {
  font-family: var(--font-serif);
  background: var(--gradient-gold-text);
  background-size: 180% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 4px 22px rgba(218, 174, 92, 0.3));
  animation: goldSheen 9s ease-in-out infinite;
}

@keyframes goldSheen {
  0%, 100% { background-position: 0% center; }
  50% { background-position: 100% center; }
}

.hero-sub {
  font-family: var(--font-sans);
  font-size: clamp(16.5px, 1.5vw, 20px);
  line-height: 1.95;
  color: #ded7c9;
  letter-spacing: 0.03em;
  margin-bottom: 32px;
}

.formula-card {
  display: inline-block;
  text-align: left;
  padding: 20px 30px 20px 26px;
  border: 1px solid rgba(207, 164, 88, 0.24);
  border-left: 2px solid var(--gold-300);
  border-radius: 4px 18px 18px 18px;
  background: linear-gradient(125deg, rgba(40, 35, 24, 0.76), rgba(14, 14, 17, 0.72));
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow:
    0 28px 70px -30px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(233, 208, 154, 0.12);
  margin-bottom: 32px;
}

.formula-line {
  font-family: var(--font-sans);
  font-size: 14px;
  letter-spacing: 0.08em;
  color: var(--text-body);
  line-height: 2.05;
}

.formula-line.gold {
  font-weight: 500;
  background: linear-gradient(90deg, #f8e6bd, #d2a856);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-price-note {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 16px;
  font-size: 13px;
  color: var(--text-muted);
}

.p-label {
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.p-orig {
  font-family: var(--font-en);
  font-size: 15px;
  text-decoration: line-through;
  color: var(--text-dim);
}

.p-now {
  font-family: var(--font-en);
  font-size: 30px;
  font-weight: 700;
  letter-spacing: 0.01em;
  background: linear-gradient(115deg, #fcefc9, #d4ab5b);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.p-now small {
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 400;
  -webkit-text-fill-color: var(--gold-300);
}

@media (max-width: 960px) {
  .hero {
    min-height: 840px;
    padding: calc(var(--header-h) + 52px) 0 76px;
    align-items: flex-start;
  }

  .hero-copy {
    max-width: 100%;
  }

  .hero-vignette {
    background:
      linear-gradient(180deg, rgba(8, 9, 11, 0.72) 0%, rgba(8, 9, 11, 0.88) 34%, rgba(8, 9, 11, 0.32) 56%, rgba(8, 9, 11, 0.3) 80%, rgba(8, 9, 11, 0.58) 100%);
  }
}

@media (max-width: 640px) {
  .hero {
    min-height: 820px;
    padding: calc(var(--header-h) + 46px) 0 68px;
  }

  .hero h1 {
    font-size: 37px;
    line-height: 1.3;
  }

  .hero-sub {
    font-size: 15.5px;
    margin-bottom: 26px;
  }

  .formula-card {
    display: block;
    width: 100%;
    padding: 14px 16px;
  }

  .formula-line {
    font-size: 12.5px;
    letter-spacing: 0.03em;
  }

  .p-now {
    font-size: 25px;
  }
}

@media print {
  .hero-copy {
    transform: none !important;
  }
  .gold-word,
  .p-now,
  .formula-line.gold {
    color: #8a6420 !important;
    -webkit-text-fill-color: #8a6420 !important;
    background: none !important;
    filter: none !important;
  }
}
</style>
