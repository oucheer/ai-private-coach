<script setup lang="ts">
import { PAIN_QUESTIONS } from '../../data/home'
</script>

<template>
  <section id="questions" class="section pain-section">
    <div class="container">
      <div class="pain-grid">
        <div class="pain-intro">
          <p class="audience">如果您是企业主、创业者、管理者、职业转型探索者……</p>
          <h2 class="section-title">2027年来临之际，<br />您是不是也有以下困惑：</h2>
          <p class="section-lead">这些困惑背后，不是缺一份 AI 工具清单，而是缺一套能落到您行业与生意里的判断框架。</p>
          <div class="pain-tip gold-card">
            <span class="mono tip-num">09 QUESTIONS</span>
            <p>先看清真正困扰自己的经营问题，再拆解它可以被 AI 接管的环节。</p>
          </div>
        </div>

        <ol class="pain-list" v-reveal>
          <li v-for="(item, idx) in PAIN_QUESTIONS" :key="item.index" class="pain-item" v-reveal="{ delay: idx * 55 }">
            <span class="pain-dot" aria-hidden="true"></span>
            <p class="pain-text">{{ item.text }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pain-section {
  background:
    radial-gradient(820px 500px at 8% 18%, rgba(207, 164, 88, 0.09), transparent 66%),
    linear-gradient(180deg, rgba(13, 14, 17, 0.86), rgba(11, 12, 15, 0.78));
  border-top: 1px solid rgba(207, 164, 88, 0.14);
  scroll-margin-top: calc(var(--header-h) + 12px);
}

.pain-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.86fr) minmax(0, 1.14fr);
  gap: 48px;
  align-items: start;
}

.pain-intro {
  position: sticky;
  top: calc(var(--header-h) + 32px);
}

.audience {
  font-size: 14.5px;
  color: var(--gold-300);
  margin-bottom: 16px;
  letter-spacing: 0.03em;
}

.pain-tip {
  margin-top: 34px;
  padding: 20px 22px;
  border-radius: 4px 16px 16px 16px;
}

.tip-num {
  display: block;
  font-size: 11px;
  color: var(--gold-500);
  letter-spacing: 0.14em;
  margin-bottom: 6px;
}

.pain-tip p {
  font-size: 13.5px;
  color: var(--text-body);
}

.pain-list {
  list-style: none;
  margin: 0;
  padding: 10px 26px;
  background: linear-gradient(160deg, rgba(32, 30, 25, 0.78), rgba(14, 14, 17, 0.88));
  border: 1px solid var(--gold-line);
  border-radius: 6px 24px 24px 24px;
  box-shadow:
    0 32px 80px -44px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(233, 208, 154, 0.1);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.pain-item {
  position: relative;
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  align-items: start;
  gap: 18px;
  padding: 20px 12px;
  border-bottom: 1px solid rgba(207, 164, 88, 0.12);
  border-radius: 8px;
  transition: background-color 0.28s ease, transform 0.32s var(--ease-out);
}

.pain-item::before {
  content: "";
  position: absolute;
  left: -6px;
  top: 22px;
  bottom: 22px;
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(180deg, transparent, var(--gold-300), transparent);
  opacity: 0;
  transition: opacity 0.28s ease;
}

.pain-item:hover {
  background: linear-gradient(90deg, rgba(207, 164, 88, 0.1), transparent 85%);
  transform: translateX(4px);
}

.pain-item:hover::before {
  opacity: 1;
}

.pain-item:last-child {
  border-bottom-color: transparent;
}

.pain-dot {
  width: 10px;
  height: 10px;
  margin-top: 13px;
  border-radius: 50%;
  background: var(--gold-400);
  box-shadow: 0 0 8px rgba(207, 164, 88, 0.45);
}

.pain-text {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 18px;
  line-height: 1.65;
  color: var(--text-main);
}

@media (max-width: 960px) {
  .pain-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .pain-intro {
    position: static;
  }
  .pain-tip {
    display: none;
  }
}

@media (max-width: 560px) {
  .pain-list {
    padding: 6px 12px;
  }
  .pain-item {
    grid-template-columns: 20px minmax(0, 1fr);
    gap: 10px;
    padding: 20px 6px;
  }
  .pain-text {
    font-size: 16px;
  }
}
</style>
