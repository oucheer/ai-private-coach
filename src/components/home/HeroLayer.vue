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
        <p class="hero-sub hero-rise hero-rise--2">用30天，为自己搭建一套专属的AI工作体系。<br />为您的真实业务，提供一对一的AI应用指导。</p>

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
  min-height: min(960px, 100svh);
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: calc(var(--header-h) + 76px) 0 96px;
  background:
    radial-gradient(980px 660px at 80% 44%, rgba(207, 164, 88, 0.15), transparent 68%),
    radial-gradient(680px 460px at 12% 12%, rgba(223, 185, 110, 0.07), transparent 66%),
    linear-gradient(180deg, #1c1b1f 0%, #17171a 100%);
  border-bottom: 1px solid rgba(217, 177, 99, 0.14);
}

.hero-grid-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(217, 177, 99, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(217, 177, 99, 0.04) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(ellipse at 40% 45%, #000 10%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 40% 45%, #000 10%, transparent 70%);
}

.hero-vignette {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgba(23, 23, 26, 0.94) 0%, rgba(23, 23, 26, 0.78) 38%, rgba(23, 23, 26, 0.1) 64%, rgba(23, 23, 26, 0.22) 100%),
    linear-gradient(180deg, rgba(23, 23, 26, 0.42) 0%, transparent 22%, transparent 78%, #17171a 100%);
}

.hero-glow {
  position: absolute;
  left: 50%;
  bottom: -160px;
  transform: translate(-50%, var(--hero-glow-shift, 0px));
  width: 760px;
  height: 340px;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(223, 185, 110, 0.14), transparent 70%);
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
  font-size: clamp(40px, 4.6vw, 66px);
  line-height: 1.28;
  letter-spacing: 0.035em;
  margin-bottom: 26px;
  color: var(--text-main);
  text-shadow: 0 10px 40px rgba(0, 0, 0, 0.45);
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
  padding: 18px 28px 18px 24px;
  border: 1px solid rgba(217, 177, 99, 0.26);
  border-left: 2px solid var(--gold-300);
  border-radius: 4px 18px 18px 18px;
  background: linear-gradient(125deg, rgba(52, 45, 32, 0.72), rgba(31, 29, 30, 0.62));
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow:
    0 24px 60px -28px rgba(0, 0, 0, 0.75),
    inset 0 1px 0 rgba(255, 236, 190, 0.14);
  margin-bottom: 30px;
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
      linear-gradient(180deg, rgba(23, 23, 26, 0.72) 0%, rgba(23, 23, 26, 0.9) 36%, rgba(23, 23, 26, 0.78) 68%, rgba(23, 23, 26, 0.45) 100%);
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
