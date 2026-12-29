<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, shallowRef } from 'vue'
import AppHeader from '../components/AppHeader.vue'
import FloatingActions from '../components/FloatingActions.vue'
import GoldIcon from '../components/GoldIcon.vue'
import { WORKSPACE_INTERFACES } from '../data/showcase'

const items = WORKSPACE_INTERFACES

function initialIndexFromUrl() {
  const params = new URLSearchParams(window.location.search)
  const id = params.get('id')
  if (id) {
    const found = items.findIndex((item) => item.id === id)
    if (found >= 0) return found
  }
  return 0
}

const activeIndex = shallowRef(initialIndexFromUrl())
const lightboxOpen = shallowRef(false)
const viewerAnchor = shallowRef<HTMLElement | null>(null)

const currentItem = computed(() => items[activeIndex.value])

function syncUrl() {
  const url = new URL(window.location.href)
  url.searchParams.set('id', currentItem.value.id)
  window.history.replaceState(null, '', url)
}

function selectIndex(index: number, scrollToViewer = false) {
  activeIndex.value = (index + items.length) % items.length
  syncUrl()
  if (scrollToViewer && viewerAnchor.value) {
    const top = viewerAnchor.value.getBoundingClientRect().top + window.scrollY - 96
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

function goPrev() {
  selectIndex(activeIndex.value - 1)
}

function goNext() {
  selectIndex(activeIndex.value + 1)
}

function openLightbox() {
  lightboxOpen.value = true
}

function closeLightbox() {
  lightboxOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && lightboxOpen.value) closeLightbox()
  if (e.key === 'ArrowLeft') goPrev()
  if (e.key === 'ArrowRight') goNext()
}

// 触屏左右滑动切换（纵向滚动不受影响）
let touchStartX = 0
let touchStartY = 0

function onTouchStart(e: TouchEvent) {
  const t = e.changedTouches[0]
  if (!t) return
  touchStartX = t.clientX
  touchStartY = t.clientY
}

function onTouchEnd(e: TouchEvent) {
  const t = e.changedTouches[0]
  if (!t) return
  const dx = t.clientX - touchStartX
  const dy = t.clientY - touchStartY
  if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    if (dx < 0) goNext()
    else goPrev()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <AppHeader mode="sub" page-key="interfaces" />
  <main>
    <section class="iface-hero">
      <div class="container">
        <nav class="crumb" aria-label="面包屑导航">
          <a href="index.html">首页</a>
          <span>/</span>
          <a href="index.html#pricing">价格方案</a>
          <span>/</span>
          <span class="cur">成果展示</span>
        </nav>
        <span class="eyebrow mono">成果展示 · 完整界面</span>
        <h1>专属 AI 工作台与技能市场 · 完整界面展示</h1>
      </div>
    </section>

    <section class="section iface-body">
      <div class="container narrow">
        <div class="toolbar gold-card">
          <div class="iface-tabs" role="tablist" aria-label="选择工作台界面">
            <button
              v-for="(item, idx) in items"
              :key="item.id"
              type="button"
              role="tab"
              class="iface-tab"
              :class="{ 'is-active': idx === activeIndex }"
              :aria-selected="idx === activeIndex"
              @click="selectIndex(idx)"
            >
              <span class="it-num mono">0{{ idx + 1 }}</span>
              <span>{{ item.tag }}</span>
            </button>
          </div>
          <div class="tb-nav">
            <span class="tb-counter mono">{{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(items.length).padStart(2, '0') }}</span>
            <button type="button" class="nav-circle" aria-label="上一套界面" @click="goPrev">
              <GoldIcon name="arrow" :size="17" class="flip" />
            </button>
            <button type="button" class="nav-circle" aria-label="下一套界面" @click="goNext">
              <GoldIcon name="arrow" :size="17" />
            </button>
          </div>
        </div>

        <div ref="viewerAnchor" class="viewer-shell gold-card" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
          <div class="viewer-bar">
            <div>
              <span class="tag-gold">0{{ activeIndex + 1 }} · {{ currentItem.tag }}</span>
              <h2>{{ currentItem.title }}</h2>
            </div>
            <div class="vb-actions">
              <button type="button" class="btn btn-outline btn-sm" @click="openLightbox">全屏沉浸查看</button>
              <a :href="currentItem.image" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
                原图新窗口打开 ↗
              </a>
            </div>
          </div>

          <div class="viewer-image-wrap">
            <Transition name="fade-swap" mode="out-in">
              <img
                :key="currentItem.id"
                :src="currentItem.image"
                :alt="currentItem.title"
                class="viewer-full-img"
                decoding="async"
                @click="openLightbox"
              />
            </Transition>
          </div>

          <div class="viewer-tip">
            <span>左右滑动或按键盘 ← → 可切换上下套界面 · 点击图片可全屏放大</span>
            <span class="mono">完整长图 · 随页面自然滚动</span>
          </div>
        </div>

        <div class="back-zone">
          <a class="back-large" href="index.html#pricing">
            <GoldIcon name="arrow" :size="20" class="back-arrow" />
            <span>返回首页价格方案</span>
          </a>
        </div>
      </div>
    </section>
  </main>

  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="lightboxOpen"
        class="iface-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="currentItem.title"
        @click.self="closeLightbox"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <div class="il-toolbar">
          <span>{{ currentItem.title }}（{{ activeIndex + 1 }} / {{ items.length }}）</span>
          <div class="il-actions">
            <button type="button" class="il-btn" aria-label="上一张" @click="goPrev"><GoldIcon name="arrow" :size="18" class="flip" /></button>
            <button type="button" class="il-btn" aria-label="下一张" @click="goNext"><GoldIcon name="arrow" :size="18" /></button>
            <button type="button" class="il-btn" aria-label="关闭全屏" @click="closeLightbox"><GoldIcon name="close" :size="20" /></button>
          </div>
        </div>
        <div class="il-scroll">
          <img :src="currentItem.image" :alt="currentItem.title" class="il-img" />
        </div>
      </div>
    </Transition>
  </Teleport>

  <FloatingActions cta-href="index.html#pricing" cta-label="价格方案" />
</template>

<style scoped>
.iface-hero {
  padding: calc(var(--header-h) + 64px) 0 62px;
  background:
    radial-gradient(980px 480px at 82% 12%, rgba(207, 164, 88, 0.14), transparent 66%),
    linear-gradient(180deg, rgba(10, 11, 14, 0.88) 0%, rgba(8, 9, 11, 0.66) 100%);
  border-bottom: 1px solid rgba(207, 164, 88, 0.18);
}

.iface-hero h1 {
  animation: heroRise 0.8s var(--ease-out) both;
}

.iface-body {
  background: linear-gradient(180deg, rgba(13, 14, 17, 0.62), rgba(8, 9, 11, 0.78));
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

.iface-hero h1 {
  font-size: clamp(30px, 4.4vw, 50px);
  margin: 14px 0 16px;
  letter-spacing: 0.02em;
}

.iface-body {
  padding-top: 36px;
  padding-bottom: 110px;
}

.container.narrow {
  max-width: 1220px;
}

.toolbar {
  padding: 20px 24px;
  border-radius: 4px 16px 16px 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;
}

.iface-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.iface-tab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 15px;
  border-radius: 999px;
  border: 1px solid var(--gold-line);
  background: rgba(198, 161, 91, 0.05);
  color: var(--text-body);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.iface-tab:hover {
  border-color: var(--gold-400);
}

.iface-tab.is-active {
  background: rgba(198, 161, 91, 0.2);
  border-color: var(--gold-400);
  color: var(--gold-200);
}

.it-num {
  font-size: 11px;
  color: var(--gold-400);
}

.tb-nav {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tb-counter {
  font-size: 13px;
  color: var(--gold-200);
  margin-right: 6px;
}

.nav-circle {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(198, 161, 91, 0.08);
  border: 1px solid var(--gold-line);
  color: var(--gold-200);
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
}

.nav-circle:hover {
  background: rgba(198, 161, 91, 0.2);
  border-color: var(--gold-400);
}

.flip {
  transform: rotate(180deg);
}

.viewer-shell {
  padding: 26px 28px 18px;
  border-radius: 6px 22px 22px 22px;
  scroll-margin-top: 96px;
  touch-action: pan-y;
}

.viewer-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.viewer-bar h2 {
  font-size: clamp(21px, 2.4vw, 28px);
  margin: 10px 0 0;
}

.vb-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.viewer-image-wrap {
  border: 1px solid rgba(207, 164, 88, 0.36);
  border-radius: 12px;
  overflow: hidden;
  background: #0d0e11;
  box-shadow: 0 24px 60px -34px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(233, 208, 154, 0.12);
}

.viewer-full-img {
  display: block;
  width: 100%;
  height: auto;
  cursor: zoom-in;
  transition: transform 0.5s var(--ease-out), filter 0.35s ease;
}

.viewer-image-wrap:hover .viewer-full-img {
  filter: brightness(1.03);
}

.viewer-tip {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  padding-top: 14px;
  font-size: 12px;
  color: var(--text-muted);
}

.back-zone {
  display: flex;
  justify-content: center;
  margin-top: 34px;
}

.back-large {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 58px;
  padding: 14px 42px;
  border-radius: 999px;
  border: 1px solid rgba(207, 164, 88, 0.42);
  background: linear-gradient(145deg, rgba(48, 40, 25, 0.9), rgba(18, 18, 21, 0.9));
  color: var(--gold-100);
  font-family: var(--font-serif);
  font-size: 17px;
  letter-spacing: 0.06em;
  box-shadow: inset 0 1px 0 rgba(255, 238, 196, 0.12), 0 22px 50px -26px rgba(0, 0, 0, 0.8);
  transition: border-color 0.28s ease, background-color 0.28s ease, transform 0.3s var(--ease-out), box-shadow 0.3s ease;
}

.back-large:hover {
  border-color: var(--gold-300);
  background: linear-gradient(145deg, rgba(64, 52, 30, 0.95), rgba(24, 23, 20, 0.94));
  transform: translateY(-2px);
  box-shadow: 0 26px 56px -26px rgba(207, 164, 88, 0.35), inset 0 1px 0 rgba(255, 238, 196, 0.2);
}

.back-arrow {
  transform: rotate(180deg);
  transition: transform 0.25s var(--ease-standard);
}

.back-large:hover .back-arrow {
  transform: rotate(180deg) translateX(-4px);
}

.iface-lightbox {
  position: fixed;
  inset: 0;
  z-index: 2200;
  background: rgba(6, 6, 7, 0.96);
  display: flex;
  flex-direction: column;
  touch-action: pan-y;
}

.il-toolbar {
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 24px;
  border-bottom: 1px solid var(--gold-line);
  background: rgba(14, 13, 12, 0.95);
  font-family: var(--font-serif);
  color: var(--text-main);
}

.il-actions {
  display: flex;
  gap: 8px;
}

.il-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(198, 161, 91, 0.12);
  border: 1px solid var(--gold-line-strong);
  color: var(--gold-200);
  cursor: pointer;
}

.il-scroll {
  flex: 1;
  overflow: auto;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 20px;
}

.il-img {
  max-width: min(100%, 1200px);
  width: 100%;
  height: auto;
  display: block;
  border-radius: 8px;
}

@media (max-width: 1024px) {
  .all-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .iface-body {
    padding-bottom: 136px;
  }
  .toolbar,
  .viewer-shell {
    padding: 18px 14px;
  }
  .iface-tab {
    padding: 7px 11px;
    font-size: 12px;
  }
  .il-scroll {
    padding: 10px;
  }
}
</style>
