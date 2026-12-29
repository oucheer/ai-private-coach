<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import AppHeader from '../components/AppHeader.vue'
import FloatingActions from '../components/FloatingActions.vue'
import GoldIcon from '../components/GoldIcon.vue'
import { FAQS } from '../data/site'

const openIndices = shallowRef<number[]>([0])
const activeTopic = shallowRef<string>('all')

const topics = [
  { key: 'all', label: '全部问题' },
  { key: 'base', label: '入门与安排', match: [0, 1] },
  { key: 'cost', label: '地点与费用', match: [2, 3] },
  { key: 'scope', label: '交付与边界', match: [4, 5, 6] },
  { key: 'safe', label: '保密与退改', match: [7] },
]

const visibleIndices = computed<number[]>(() => {
  const found = topics.find((t) => t.key === activeTopic.value)
  if (!found || !found.match) return FAQS.map((_, idx) => idx)
  return found.match
})

function isOpen(idx: number) {
  return openIndices.value.includes(idx)
}

function toggle(idx: number) {
  openIndices.value = isOpen(idx)
    ? openIndices.value.filter((i) => i !== idx)
    : [...openIndices.value, idx]
}

function expandAll() {
  openIndices.value = [...visibleIndices.value]
}

function collapseAll() {
  openIndices.value = []
}

function selectTopic(key: string) {
  activeTopic.value = key
  const found = topics.find((t) => t.key === key)
  openIndices.value = found?.match ? [...found.match] : [0]
}
</script>

<template>
  <AppHeader mode="sub" page-key="faq" />
  <main>
    <section class="faq-hero">
      <div class="container">
        <nav class="crumb" aria-label="面包屑导航">
          <a href="index.html">首页</a>
          <span>/</span>
          <a href="index.html#pricing">价格方案</a>
          <span>/</span>
          <span class="cur">常见疑问</span>
        </nav>
        <span class="eyebrow mono">常见疑问 · FAQ</span>
        <h1>报名前，您可能关心的 8 个问题</h1>
        <p class="lead">关于零基础能否跟上、上门与线上辅导安排、差旅与后续费用、交付边界以及保密与退改规则，这里逐条说明。点击任意问题即可展开详细解答。</p>
        <div class="hero-actions">
          <a class="btn btn-outline btn-sm" href="index.html#pricing">返回首页价格方案</a>
          <a class="btn btn-gold btn-sm" href="interview.html">预约一对一咨询</a>
        </div>
      </div>
    </section>

    <section class="section faq-body">
      <div class="container faq-container">
        <div class="faq-toolbar gold-card">
          <div class="topic-chips" role="tablist" aria-label="按主题筛选常见疑问">
            <button
              v-for="t in topics"
              :key="t.key"
              type="button"
              role="tab"
              class="topic-chip"
              :class="{ 'is-active': activeTopic === t.key }"
              :aria-selected="activeTopic === t.key"
              @click="selectTopic(t.key)"
            >
              {{ t.label }}
            </button>
          </div>
          <div class="expand-btns">
            <button type="button" class="mini-btn" @click="expandAll">全部展开</button>
            <button type="button" class="mini-btn" @click="collapseAll">全部收起</button>
          </div>
        </div>

        <div class="faq-list">
          <details
            v-for="(item, idx) in FAQS"
            v-show="visibleIndices.includes(idx)"
            :key="item.question"
            class="gold-details"
            :open="isOpen(idx)"
          >
            <summary @click.prevent="toggle(idx)">
              <span class="q-line">
                <span class="q-num mono">Q{{ String(idx + 1).padStart(2, '0') }}</span>
                <span>{{ item.question }}</span>
              </span>
            </summary>
            <p class="faq-answer">{{ item.answer }}</p>
          </details>
        </div>

        <div class="faq-foot gold-card">
          <div>
            <h3>还有其他想了解的细节？</h3>
            <p>可以先做一次 60–120 分钟深度需求访谈，把您行业里的具体情况聊透。</p>
          </div>
          <a class="btn btn-gold" href="interview.html">
            了解深度访谈 <GoldIcon name="arrow" :size="16" />
          </a>
        </div>
      </div>
    </section>
  </main>
  <FloatingActions cta-href="index.html#pricing" cta-label="价格方案" />
</template>

<style scoped>
.faq-hero {
  padding: calc(var(--header-h) + 56px) 0 54px;
  background:
    radial-gradient(920px 440px at 82% 8%, rgba(207, 164, 88, 0.18), transparent 66%),
    linear-gradient(180deg, #232125 0%, #17171a 100%);
  border-bottom: 1px solid var(--gold-line);
}

.crumb {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  color: var(--text-muted);
  margin-bottom: 24px;
}

.crumb a:hover {
  color: var(--gold-300);
}

.crumb .cur {
  color: var(--gold-200);
}

.eyebrow {
  font-size: 12px;
  color: var(--gold-400);
  letter-spacing: 0.14em;
}

.faq-hero h1 {
  font-size: clamp(30px, 4.4vw, 50px);
  margin: 14px 0 16px;
  letter-spacing: 0.02em;
}

.lead {
  margin: 0;
  font-size: 16px;
  line-height: 1.85;
  color: var(--text-body);
  max-width: 780px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 26px;
}

.faq-body {
  padding-top: 38px;
  padding-bottom: 110px;
}

.faq-container {
  max-width: 960px;
}

.faq-toolbar {
  padding: 18px 22px;
  border-radius: 4px 16px 16px 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 24px;
}

.topic-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.topic-chip {
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 12.5px;
  background: rgba(198, 161, 91, 0.05);
  border: 1px solid var(--gold-line);
  color: var(--text-body);
  cursor: pointer;
  transition: all 0.2s ease;
}

.topic-chip:hover {
  border-color: var(--gold-400);
}

.topic-chip.is-active {
  background: rgba(198, 161, 91, 0.2);
  border-color: var(--gold-400);
  color: var(--gold-200);
}

.expand-btns {
  display: flex;
  gap: 10px;
}

.mini-btn {
  font-size: 12px;
  color: var(--gold-300);
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px 6px;
}

.mini-btn:hover {
  color: var(--gold-200);
  text-decoration: underline;
}

.faq-list {
  display: grid;
  gap: 2px;
}

.q-line {
  display: inline-flex;
  align-items: baseline;
  gap: 14px;
}

.q-num {
  font-size: 12px;
  color: var(--gold-400);
  flex-shrink: 0;
}

.faq-answer {
  padding: 0 24px 24px 64px;
  font-size: 14.5px;
  line-height: 1.9;
  color: var(--text-body);
}

.faq-foot {
  margin-top: 40px;
  padding: 30px 34px;
  border-radius: 4px 20px 20px 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  background: linear-gradient(120deg, rgba(217, 177, 99, 0.16), rgba(40, 36, 28, 0.95));
}

.faq-foot h3 {
  font-size: 22px;
  margin-bottom: 8px;
}

.faq-foot p {
  margin: 0;
  font-size: 14px;
  color: var(--text-body);
}

@media (max-width: 640px) {
  .faq-body {
    padding-bottom: 136px;
  }
  .faq-answer {
    padding: 0 18px 20px;
  }
  .faq-foot {
    padding: 24px 20px;
  }
}
</style>
