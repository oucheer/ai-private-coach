<script setup lang="ts">
import { computed } from 'vue'
import { useActiveSection } from '../composables/useActiveSection'
import AppHeader from './AppHeader.vue'
import FloatingActions from './FloatingActions.vue'
import GoldIcon from './GoldIcon.vue'
import GoldLight from './effects/GoldLight.vue'

const props = defineProps<{
  pageKey: string
  eyebrow: string
  title: string
  lead: string
  crumb: string
  chips: string[]
  ghost: string
  toc: { id: string; label: string }[]
  /** 隐藏侧边栏（TOC + 价格卡），内容区独占整行 */
  hideSidebar?: boolean
  /** 隐藏顶部大标题区（保留固定导航），页面直接从内容开始 */
  hideHero?: boolean
}>()

const tocIds = computed(() => props.toc.map((item) => item.id))
const { activeId } = useActiveSection(tocIds)
</script>

<template>
  <AppHeader mode="sub" :page-key="pageKey" />
  <main>
    <section v-if="!hideHero" class="detail-hero">
      <div class="detail-hero-gridlines" aria-hidden="true"></div>
      <GoldLight :angle="-16" :intensity="0.75" :box-style="{ top: '-34%', right: '-4%' }" />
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

    <section class="section detail-body" :class="{ 'no-hero': hideHero }">
      <div class="container detail-layout" :class="{ 'is-full': hideSidebar }">
        <aside v-if="!hideSidebar" class="detail-sidebar">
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
  position: relative;
  overflow: hidden;
  padding: calc(var(--header-h) + 56px) 0 56px;
  background:
    radial-gradient(980px 480px at 82% 12%, rgba(207, 164, 88, 0.13), transparent 66%),
    radial-gradient(680px 380px at 8% 90%, rgba(207, 164, 88, 0.05), transparent 68%),
    linear-gradient(180deg, rgba(10, 11, 14, 0.86) 0%, rgba(8, 9, 11, 0.62) 100%);
  border-bottom: 1px solid rgba(207, 164, 88, 0.16);
}

.detail-hero-gridlines {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(207, 164, 88, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(207, 164, 88, 0.035) 1px, transparent 1px);
  background-size: 84px 84px;
  mask-image: radial-gradient(ellipse at 70% 35%, #000 0%, transparent 68%);
  -webkit-mask-image: radial-gradient(ellipse at 70% 35%, #000 0%, transparent 68%);
}

.detail-hero-grid {
  position: relative;
  z-index: 2;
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
  font-size: clamp(34px, 4.8vw, 58px);
  line-height: 1.22;
  margin-bottom: 20px;
  letter-spacing: 0.03em;
  color: var(--text-main);
  text-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
  animation: heroRise 0.85s var(--ease-out) both;
}

.hero-lead {
  font-size: 17px;
  line-height: 1.88;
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
  font-size: clamp(90px, 11vw, 160px);
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1px rgba(233, 208, 154, 0.28);
  background: linear-gradient(180deg, rgba(233, 208, 154, 0.07), transparent 80%);
  -webkit-background-clip: text;
  background-clip: text;
  user-select: none;
  pointer-events: none;
}

.detail-body {
  padding-top: 44px;
  padding-bottom: 72px;
  background: linear-gradient(180deg, rgba(13, 14, 17, 0.64), rgba(8, 9, 11, 0.72));
}

/* 无 hero 时为固定导航留出空间 */
.detail-body.no-hero {
  padding-top: calc(var(--header-h) + 40px);
}

.detail-layout {
  display: grid;
  grid-template-columns: 264px minmax(0, 1fr);
  gap: 40px;
  align-items: start;
}

.detail-layout.is-full {
  grid-template-columns: minmax(0, 1fr);
}

.detail-sidebar {
  position: sticky;
  top: calc(var(--header-h) + 24px);
  display: grid;
  gap: 16px;
}

.side-card {
  background: linear-gradient(155deg, rgba(32, 30, 26, 0.8), rgba(17, 17, 20, 0.88));
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--gold-line);
  border-radius: 6px 18px 18px 18px;
  padding: 20px;
  box-shadow: inset 0 1px 0 rgba(233, 208, 154, 0.08), 0 24px 50px -34px rgba(0, 0, 0, 0.8);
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
  border-left: 2px solid transparent;
  transition: background-color 0.22s, color 0.22s, border-color 0.22s;
}

.toc-card a:hover {
  background: rgba(207, 164, 88, 0.08);
  color: var(--gold-200);
}

.toc-card a.is-active {
  background: linear-gradient(90deg, rgba(207, 164, 88, 0.14), rgba(207, 164, 88, 0.03));
  color: var(--gold-200);
  border-left-color: var(--gold-400);
}

.price-card {
  background:
    radial-gradient(280px 160px at 90% 0%, rgba(233, 208, 154, 0.16), transparent 72%),
    linear-gradient(160deg, rgba(52, 43, 27, 0.88), rgba(20, 19, 18, 0.96));
  border-color: rgba(207, 164, 88, 0.36);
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
  position: relative;
  background: linear-gradient(158deg, rgba(34, 32, 27, 0.84), rgba(15, 15, 18, 0.92));
  border: 1px solid rgba(207, 164, 88, 0.18);
  box-shadow: 0 32px 76px -44px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(233, 208, 154, 0.09);
  border-radius: 6px 22px 22px 22px;
  padding: 32px;
  margin-bottom: 20px;
  scroll-margin-top: 104px;
}

.detail-content :deep(.panel > h2) {
  font-size: 26px;
  margin-bottom: 12px;
  color: var(--text-main);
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
  position: relative;
  background: linear-gradient(150deg, rgba(255, 255, 255, 0.032), rgba(255, 255, 255, 0.012));
  border: 1px solid rgba(207, 164, 88, 0.15);
  border-radius: 12px;
  padding: 22px;
  transition: border-color 0.28s ease, background-color 0.28s ease, transform 0.32s var(--ease-out), box-shadow 0.32s ease;
}

.detail-content :deep(.sub-card:hover) {
  border-color: rgba(233, 208, 154, 0.34);
  background: linear-gradient(150deg, rgba(207, 164, 88, 0.08), rgba(255, 255, 255, 0.016));
  transform: translateY(-2px);
  box-shadow: 0 20px 40px -28px rgba(0, 0, 0, 0.75);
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
  background: linear-gradient(90deg, rgba(207, 164, 88, 0.12), rgba(207, 164, 88, 0.03));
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
  background: linear-gradient(120deg, rgba(255, 255, 255, 0.028), rgba(255, 255, 255, 0.012));
  border: 1px solid rgba(207, 164, 88, 0.15);
  border-radius: 10px;
  font-size: 14px;
  color: var(--text-body);
  transition: border-color 0.24s ease, background-color 0.24s ease;
}

.detail-content :deep(.kv-list li:hover) {
  border-color: rgba(233, 208, 154, 0.3);
  background: rgba(207, 164, 88, 0.05);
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
