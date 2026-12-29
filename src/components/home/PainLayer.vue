<script setup lang="ts">
import { FAQS } from '../../data/site'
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

      <!-- 常见疑问融合进困惑章节，以常见疑问折叠形式展示 -->
      <div id="faq" class="faq-block">
        <div class="faq-head">
          <h3>常见疑问</h3>
          <p>报名前，您可能关心的 8 个问题。</p>
        </div>
        <div class="faq-list">
          <details v-for="(item, idx) in FAQS" :key="item.question" class="gold-details" :open="idx === 0">
            <summary><span>{{ item.question }}</span></summary>
            <p class="faq-answer">{{ item.answer }}</p>
          </details>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pain-section {
  background: var(--bg-surface);
  border-top: 1px solid rgba(198, 161, 91, 0.12);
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
  padding: 0;
  border-top: 1px solid var(--gold-line);
}

.pain-item {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  align-items: start;
  gap: 18px;
  padding: 24px 14px;
  border-bottom: 1px solid rgba(198, 161, 91, 0.16);
  transition: background-color 0.25s ease;
}

.pain-item:hover {
  background: linear-gradient(90deg, rgba(198, 161, 91, 0.08), transparent 85%);
}

.pain-index {
  font-size: 13px;
  color: var(--gold-500);
  padding-top: 5px;
}

.pain-text {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 18px;
  line-height: 1.65;
  color: var(--text-main);
}

.faq-block {
  margin-top: 88px;
  padding-top: 64px;
  border-top: 1px solid var(--gold-line-strong);
  scroll-margin-top: calc(var(--header-h) + 16px);
}

.faq-head {
  margin-bottom: 28px;
}

.faq-head h3 {
  font-size: clamp(26px, 3vw, 34px);
  color: var(--text-main);
}

.faq-head p {
  margin-top: 10px;
  font-size: 14.5px;
  color: var(--text-muted);
}

.faq-answer {
  padding: 0 24px 22px;
  font-size: 14.5px;
  line-height: 1.85;
  color: var(--text-body);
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
  .faq-block {
    margin-top: 64px;
    padding-top: 44px;
  }
}

@media (max-width: 560px) {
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
