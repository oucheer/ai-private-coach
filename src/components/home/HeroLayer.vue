<script setup lang="ts">
import { BRAND } from '../../data/site'
</script>

<template>
  <section id="top" class="hero">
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
  overflow: hidden;
  padding: calc(var(--header-h) + 108px) 0 112px;
  background: radial-gradient(980px 560px at 50% 18%, rgba(198, 161, 91, 0.13), transparent 68%), var(--bg-void);
}

.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(198, 161, 91, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(198, 161, 91, 0.035) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(ellipse at 50% 30%, #000 10%, transparent 68%);
}

.hero-glow {
  position: absolute;
  left: 50%;
  bottom: -120px;
  transform: translateX(-50%);
  width: 520px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(198, 161, 91, 0.1), transparent 70%);
  pointer-events: none;
}

.hero-inner {
  position: relative;
}

.hero-copy {
  max-width: 920px;
  margin: 0 auto;
  text-align: center;
}

.hero h1 {
  font-size: clamp(38px, 5.6vw, 70px);
  line-height: 1.24;
  letter-spacing: 0.025em;
  margin-bottom: 28px;
}

.gold-word {
  color: var(--gold-300);
  background: linear-gradient(115deg, #f3e0b3 10%, #c6a15b 85%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-sub {
  font-size: clamp(17px, 1.7vw, 21px);
  line-height: 1.85;
  color: var(--text-body);
  margin-bottom: 34px;
}

.formula-card {
  display: inline-block;
  text-align: left;
  padding: 16px 28px;
  border: 1px solid rgba(198, 161, 91, 0.2);
  border-left: 2px solid var(--gold-500);
  border-radius: 4px 14px 14px 14px;
  background: linear-gradient(90deg, rgba(198, 161, 91, 0.09), rgba(198, 161, 91, 0.03));
  margin-bottom: 38px;
}

.formula-line {
  font-size: 14px;
  letter-spacing: 0.06em;
  color: var(--text-body);
  line-height: 1.9;
}

.formula-line.gold {
  color: var(--gold-200);
  font-weight: 500;
}

.hero-price-note {
  margin-top: 28px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 14px;
  font-size: 13px;
  color: var(--text-muted);
}

.p-orig {
  text-decoration: line-through;
  color: var(--text-dim);
}

.p-now {
  color: var(--gold-300);
  font-size: 20px;
  font-weight: 700;
}

.p-now small {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 400;
}

@media (max-width: 640px) {
  .hero {
    padding: calc(var(--header-h) + 64px) 0 76px;
  }
  .formula-card {
    padding: 14px 18px;
  }
  .formula-line {
    font-size: 12.5px;
  }
}
</style>
