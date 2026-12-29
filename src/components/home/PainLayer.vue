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

        <ol class="pain-list">
          <li v-for="item in PAIN_QUESTIONS" :key="item.index" class="pain-item">
            <span class="pain-index mono">{{ item.index }}</span>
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
    radial-gradient(780px 460px at 8% 18%, rgba(207, 164, 88, 0.09), transparent 66%),
    var(--bg-surface);
  border-top: 1px solid rgba(217, 177, 99, 0.14);
  scroll-margin-top: calc(var(--header-h) + 12px);
}

.pain-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.86fr) minmax(0, 1.14fr);
  gap: 72px;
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
  background: linear-gradient(160deg, rgba(44, 40, 34, 0.74), rgba(29, 28, 31, 0.88));
  border: 1px solid var(--gold-line);
  border-radius: 8px 24px 24px 24px;
  box-shadow:
    0 30px 80px -44px rgba(0, 0, 0, 0.72),
    inset 0 1px 0 rgba(255, 236, 190, 0.1);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.pain-item {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  align-items: start;
  gap: 18px;
  padding: 19px 10px;
  border-bottom: 1px solid rgba(217, 177, 99, 0.13);
  border-radius: 8px;
  transition: background-color 0.25s ease;
}

.pain-item:hover {
  background: linear-gradient(90deg, rgba(198, 161, 91, 0.08), transparent 85%);
}

.pain-item:last-child {
  border-bottom-color: transparent;
}

.pain-index {
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--gold-400);
  padding-top: 6px;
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
    grid-template-columns: 32px minmax(0, 1fr);
    gap: 10px;
    padding: 20px 6px;
  }
  .pain-text {
    font-size: 16px;
  }
}
</style>
