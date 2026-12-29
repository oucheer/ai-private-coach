<script setup lang="ts">
import { computed } from 'vue'
import { useActiveSection } from '../composables/useActiveSection'
import AppHeader from './AppHeader.vue'
import FloatingActions from './FloatingActions.vue'
import GoldIcon from './GoldIcon.vue'

const props = defineProps<{
  pageKey: string
  eyebrow: string
  title: string
  lead: string
  crumb: string
  chips: string[]
  ghost: string
  toc: { id: string; label: string }[]
}>()

const tocIds = computed(() => props.toc.map((item) => item.id))
const { activeId } = useActiveSection(tocIds)
</script>

<template>
  <AppHeader mode="sub" :page-key="pageKey" />
  <main>
    <section class="detail-hero">
      <div class="container detail-hero-grid">
        <div>
          <nav class="breadcrumb" aria-label="面包屑导航">
            <a href="index.html">首页</a>
            <span aria-hidden="true">/</span>
            <a href="index.html#method">服务设计</a>
            <span aria-hidden="true">/</span>
            <span class="current">{{ crumb }}</span>
          </nav>
          <div class="layer-marker">{{ eyebrow }}</div>
          <h1>{{ title }}</h1>
          <p class="hero-lead">{{ lead }}</p>
          <div class="chip-row">
            <span v-for="chip in chips" :key="chip" class="tag-gold">{{ chip }}</span>
          </div>
        </div>
        <div class="ghost-mark" aria-hidden="true">{{ ghost }}</div>
      </div>
    </section>

    <section class="section detail-body">
      <div class="container detail-layout">
        <aside class="detail-sidebar">
          <div class="side-card toc-card">
            <h4>本页内容导航</h4>
            <ul>
              <li v-for="item in toc" :key="item.id">
                <a :href="`#${item.id}`" :class="{ 'is-active': activeId === item.id }">{{ item.label }}</a>
              </li>
            </ul>
          </div>

          <div class="side-card price-card">
            <div class="pc-label">首期创始客户计划</div>
            <div class="pc-price mono">¥9,800 <small>/ 人</small></div>
            <div class="pc-orig">标准课程价 ¥12,800</div>
            <p>1 个月集中教学 + 90 天陪跑服务</p>
            <a class="btn btn-gold btn-sm" href="index.html#pricing">咨询与报名</a>
          </div>
        </aside>

        <div class="detail-content">
          <slot />
        </div>
      </div>
    </section>
  </main>
  <FloatingActions cta-href="index.html#pricing" />
</template>

<style scoped>
.detail-hero {
  padding: calc(var(--header-h) + 64px) 0 68px;
  background:
    radial-gradient(900px 440px at 84% 10%, rgba(207, 164, 88, 0.17), transparent 66%),
    linear-gradient(180deg, #232125 0%, #17171a 100%);
  border-bottom: 1px solid var(--gold-line);
}

.detail-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 40px;
  align-items: center;
}

.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  color: var(--text-muted);
  margin-bottom: 28px;
}

.breadcrumb a:hover {
  color: var(--gold-300);
}

.breadcrumb .current {
  color: var(--gold-200);
}

.detail-hero h1 {
  font-size: clamp(34px, 4.8vw, 56px);
  margin-bottom: 18px;
  letter-spacing: 0.03em;
}

.hero-lead {
  font-size: 17px;
  line-height: 1.85;
  color: var(--text-body);
  max-width: 760px;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;
}

.ghost-mark {
  font-family: var(--font-en-brand);
  font-weight: 500;
  font-size: clamp(90px, 11vw, 150px);
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1px rgba(229, 197, 126, 0.32);
  user-select: none;
}

.detail-body {
  padding-top: 56px;
  padding-bottom: 96px;
}

.detail-layout {
  display: grid;
  grid-template-columns: 264px minmax(0, 1fr);
  gap: 40px;
  align-items: start;
}

.detail-sidebar {
  position: sticky;
  top: calc(var(--header-h) + 22px);
  display: grid;
  gap: 16px;
}

.side-card {
  background: rgba(38, 35, 30, 0.86);
  backdrop-filter: blur(12px);
  border: 1px solid var(--gold-line);
  border-radius: 4px 16px 16px 16px;
  padding: 20px;
}

.side-card h4 {
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.toc-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 3px;
}

.toc-card a {
  display: block;
  padding: 8px 11px;
  font-size: 13px;
  border-radius: 8px;
  color: var(--text-body);
  transition: background-color 0.2s, color 0.2s;
}

.toc-card a:hover,
.toc-card a.is-active {
  background: rgba(198, 161, 91, 0.1);
  color: var(--gold-200);
}

.price-card {
  background: linear-gradient(160deg, rgba(207, 164, 88, 0.18), rgba(38, 33, 25, 0.96));
  border-color: var(--gold-line-strong);
}

.pc-label {
  font-size: 12px;
  color: var(--gold-300);
}

.pc-price {
  margin-top: 6px;
  font-size: 30px;
  font-weight: 700;
  color: var(--gold-200);
}

.pc-price small {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 400;
  color: var(--text-body);
}

.pc-orig {
  font-size: 12px;
  color: var(--text-muted);
  text-decoration: line-through;
}

.price-card p {
  margin: 8px 0 16px;
  font-size: 12px;
  color: var(--text-body);
}

.price-card .btn {
  width: 100%;
}

.detail-content {
  min-width: 0;
}

/* 供插槽内子页面统一使用的局部样式（非 scoped 隔离由 :deep 控制） */
.detail-content :deep(.panel) {
  background: linear-gradient(162deg, rgba(44, 41, 35, 0.88), rgba(29, 28, 31, 0.94));
  border: 1px solid var(--gold-line);
  box-shadow: 0 28px 70px -42px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 238, 196, 0.09);
  border-radius: 6px 22px 22px 22px;
  padding: 36px;
  margin-bottom: 28px;
  scroll-margin-top: 104px;
}

.detail-content :deep(.panel > h2) {
  font-size: 26px;
  margin-bottom: 12px;
}

.detail-content :deep(.panel-lead) {
  color: var(--text-muted);
  font-size: 15px;
  margin-bottom: 26px;
}

.detail-content :deep(.grid-2) {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.detail-content :deep(.grid-3) {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.detail-content :deep(.sub-card) {
  background: rgba(255, 255, 255, 0.022);
  border: 1px solid rgba(198, 161, 91, 0.16);
  border-radius: 12px;
  padding: 22px;
}

.detail-content :deep(.sub-card h3) {
  font-size: 19px;
  margin-bottom: 10px;
}

.detail-content :deep(.sub-card p) {
  font-size: 14px;
  color: var(--text-body);
  line-height: 1.8;
}

.detail-content :deep(.sub-card .code) {
  display: block;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--gold-400);
  margin-bottom: 10px;
}

.detail-content :deep(.callout) {
  margin-top: 20px;
  padding: 16px 20px;
  background: rgba(198, 161, 91, 0.07);
  border-left: 2px solid var(--gold-400);
  border-radius: 0 10px 10px 0;
  font-size: 14px;
  color: var(--text-body);
}

.detail-content :deep(.kv-list) {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 10px;
}

.detail-content :deep(.kv-list li) {
  padding: 15px 18px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(198, 161, 91, 0.14);
  border-radius: 10px;
  font-size: 14px;
  color: var(--text-body);
}

.detail-content :deep(.kv-list b) {
  color: var(--gold-300);
  margin-right: 10px;
}

@media (max-width: 1024px) {
  .detail-layout {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .detail-sidebar {
    position: static;
  }
  .detail-sidebar {
    display: none;
  }
  .price-card {
    display: none;
  }
  .detail-content {
    order: -1;
  }
  .detail-sidebar {
    order: 2;
  }
}

@media (max-width: 640px) {
  .detail-body {
    padding-bottom: 132px;
  }
  .detail-hero {
    padding-top: calc(var(--header-h) + 40px);
  }
  .ghost-mark {
    display: none;
  }
  .detail-content :deep(.panel) {
    padding: 24px 18px;
  }
  .detail-content :deep(.grid-2),
  .detail-content :deep(.grid-3) {
    grid-template-columns: 1fr;
  }
}
</style>
