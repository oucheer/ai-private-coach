<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, shallowRef } from 'vue'
import AppHeader from '../components/AppHeader.vue'
import FloatingActions from '../components/FloatingActions.vue'
import GoldIcon from '../components/GoldIcon.vue'
import { COURSE_POSTERS } from '../data/showcase'

const total = COURSE_POSTERS.length

function initialIndexFromUrl() {
  const n = Number(new URLSearchParams(window.location.search).get('i'))
  if (Number.isInteger(n) && n >= 1 && n <= total) return n - 1
  return 0
}

const activeIndex = shallowRef(initialIndexFromUrl())
const lightboxOpen = shallowRef(false)
const isPaused = shallowRef(false)
const isInteracting = shallowRef(false)
const dragOffset = shallowRef(0)
const stageRef = shallowRef<HTMLElement | null>(null)

let timer: ReturnType<typeof setInterval> | null = null
let reducedMotion = false

const currentPoster = computed(() => COURSE_POSTERS[activeIndex.value])

function posterAt(offset: number) {
  const idx = (activeIndex.value + offset + total) % total
  return { poster: COURSE_POSTERS[idx], index: idx }
}

const prevSlide = computed(() => posterAt(-1))
const nextSlide = computed(() => posterAt(1))

function syncUrl() {
  const url = new URL(window.location.href)
  url.searchParams.set('i', String(activeIndex.value + 1))
  window.history.replaceState(null, '', url)
}

function selectIndex(index: number) {
  activeIndex.value = ((index % total) + total) % total
  syncUrl()
}

function goPrev() {
  selectIndex(activeIndex.value - 1)
}

function goNext() {
  selectIndex(activeIndex.value + 1)
}

function openLightbox(index = activeIndex.value) {
  if (suppressNextClick) return
  selectIndex(index)
  lightboxOpen.value = true
}

function closeLightbox() {
  lightboxOpen.value = false
}

function toggleAutoPlay() {
  isPaused.value = !isPaused.value
}

// —— 左右滑动切换（触屏滑动 + 鼠标拖拽滑动 + 触控板横向滚动）——
let startX = 0
let startY = 0
let tracking = false
let pointerMode: 'touch' | 'mouse' | null = null
let suppressNextClick = false
let lastTouchTime = 0
let suppressTimer: ReturnType<typeof setTimeout> | null = null
let wheelLock = false

function markSwipeSuppress() {
  suppressNextClick = true
  if (suppressTimer) clearTimeout(suppressTimer)
  suppressTimer = setTimeout(() => {
    suppressNextClick = false
  }, 280)
}

function finishSwipe(endX: number, endY: number) {
  const dx = endX - startX
  const dy = endY - startY
  dragOffset.value = 0
  tracking = false
  isInteracting.value = false
  if (Math.abs(dx) >= 46 && Math.abs(dx) > Math.abs(dy) * 1.1) {
    if (dx < 0) goNext()
    else goPrev()
    markSwipeSuppress()
  }
}

function onTouchStart(e: TouchEvent) {
  const t = e.changedTouches[0]
  if (!t) return
  lastTouchTime = Date.now()
  pointerMode = 'touch'
  startX = t.clientX
  startY = t.clientY
  tracking = true
  isInteracting.value = true
}

function onTouchMove(e: TouchEvent) {
  if (!tracking || pointerMode !== 'touch') return
  const t = e.changedTouches[0]
  if (!t) return
  const dx = t.clientX - startX
  const dy = t.clientY - startY
  if (Math.abs(dx) > Math.abs(dy)) {
    dragOffset.value = Math.max(-70, Math.min(70, dx * 0.45))
  }
}

function onTouchEnd(e: TouchEvent) {
  if (!tracking || pointerMode !== 'touch') return
  const t = e.changedTouches[0]
  if (!t) return
  finishSwipe(t.clientX, t.clientY)
  pointerMode = null
}

function onMouseDown(e: MouseEvent & { sourceCapabilities?: { firesTouchEvents?: boolean } }) {
  if (e.sourceCapabilities?.firesTouchEvents) return
  if (e.button !== 0) return
  pointerMode = 'mouse'
  startX = e.clientX
  startY = e.clientY
  tracking = true
  isInteracting.value = true
  window.addEventListener('mousemove', onWindowMouseMove)
  window.addEventListener('mouseup', onWindowMouseUp)
}

function onWindowMouseMove(e: MouseEvent) {
  if (!tracking || pointerMode !== 'mouse') return
  const dx = e.clientX - startX
  const dy = e.clientY - startY
  if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
    dragOffset.value = Math.max(-80, Math.min(80, dx * 0.5))
  }
}

function onWindowMouseUp(e: MouseEvent) {
  window.removeEventListener('mousemove', onWindowMouseMove)
  window.removeEventListener('mouseup', onWindowMouseUp)
  if (!tracking || pointerMode !== 'mouse') return
  finishSwipe(e.clientX, e.clientY)
  pointerMode = null
}

function onStageClickCapture(e: MouseEvent) {
  if (suppressNextClick) {
    e.preventDefault()
    e.stopPropagation()
    suppressNextClick = false
  }
}

function onWheel(e: WheelEvent) {
  if (Math.abs(e.deltaX) < 28 || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
  if (wheelLock) return
  wheelLock = true
  if (e.deltaX > 0) goNext()
  else goPrev()
  setTimeout(() => {
    wheelLock = false
  }, 700)
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && lightboxOpen.value) {
    closeLightbox()
    return
  }
  if (e.key === 'ArrowLeft') goPrev()
  if (e.key === 'ArrowRight') goNext()
}

let wheelEl: HTMLElement | null = null

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  timer = setInterval(() => {
    if (!reducedMotion && !isPaused.value && !isInteracting.value && !lightboxOpen.value && !document.hidden) {
      goNext()
    }
  }, 5000)

  window.addEventListener('keydown', onKeydown)
  wheelEl = stageRef.value
  wheelEl?.addEventListener('wheel', onWheel, { passive: true })
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
  if (suppressTimer) clearTimeout(suppressTimer)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('mousemove', onWindowMouseMove)
  window.removeEventListener('mouseup', onWindowMouseUp)
  wheelEl?.removeEventListener('wheel', onWheel)
  document.body.style.overflow = ''
})
</script>

<template>
  <AppHeader mode="sub" page-key="course-carousel" />
  <main>
    <section class="cc-hero">
      <div class="container">
        <nav class="crumb" aria-label="面包屑导航">
          <a href="index.html">首页</a>
          <span>/</span>
          <a href="index.html#scenarios">应用场景</a>
          <span>/</span>
          <span class="cur">课程轮播</span>
        </nav>
        <span class="eyebrow mono">课程轮播 · 宣传海报</span>
        <h1>从一个人的工作室，到一座工厂的 AI 试点</h1>
        <p class="lead">左右滑动即可切换上一张 / 下一张海报，支持触屏滑动、鼠标左右拖动、触控板横滑与键盘方向键；点击中间海报可全屏放大查看。</p>
        <div class="hero-actions">
          <a class="btn btn-outline btn-sm" href="index.html#scenarios">返回首页应用场景</a>
          <a class="btn btn-gold btn-sm" href="interfaces.html">查看完整界面大图</a>
        </div>
      </div>
    </section>

    <section class="section cc-body">
      <div class="container">
        <div
          class="carousel-box gold-card"
          @mouseenter="isPaused = true"
          @mouseleave="isPaused = false"
        >
          <div class="cc-head">
            <div>
              <span class="cc-kicker mono">课程轮播 · 左右滑动切换</span>
              <h2>{{ currentPoster.title }}</h2>
            </div>
            <div class="cc-controls">
              <span class="cc-counter mono">{{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(total).padStart(2, '0') }}</span>
              <button type="button" class="auto-btn" :class="{ 'is-paused': isPaused }" @click="toggleAutoPlay">
                {{ isPaused ? '开启自动轮播' : '暂停自动轮播' }}
              </button>
              <button type="button" class="cc-arrow" aria-label="上一张海报" @click="goPrev">
                <GoldIcon name="arrow" :size="18" />
              </button>
              <button type="button" class="cc-arrow is-next" aria-label="下一张海报" @click="goNext">
                <GoldIcon name="arrow" :size="18" />
              </button>
            </div>
          </div>

          <div
            class="cc-stage"
            ref="stageRef"
            :class="{ 'is-dragging': isInteracting }"
            @click.capture="onStageClickCapture"
            @touchstart.passive="onTouchStart"
            @touchmove.passive="onTouchMove"
            @touchend.passive="onTouchEnd"
            @mousedown="onMouseDown"
          >
            <button
              type="button"
              class="cc-slide is-side"
              :aria-label="'切换到 ' + prevSlide.poster.title"
              @click="selectIndex(prevSlide.index)"
            >
              <img :src="prevSlide.poster.image" :alt="prevSlide.poster.title" draggable="false" loading="lazy" decoding="async" />
              <span class="cc-slide-caption">{{ prevSlide.poster.tag }}</span>
            </button>

            <div class="cc-slide is-active" :style="{ transform: dragOffset ? `translateX(${dragOffset}px)` : undefined }">
              <div class="cc-poster-btn" role="button" tabindex="0" :aria-label="'放大查看 ' + currentPoster.title" @click="openLightbox()" @keydown.enter="openLightbox()">
                <Transition name="poster-fade" mode="out-in">
                  <img :key="currentPoster.id" :src="currentPoster.image" :alt="currentPoster.title" draggable="false" decoding="async" />
                </Transition>
                <span class="cc-zoom-hint">点击放大 · 左右滑动切换</span>
              </div>
              <div class="cc-active-caption">
                <span class="cc-tag">{{ currentPoster.tag }}</span>
                <strong>{{ currentPoster.title }}</strong>
              </div>
            </div>

            <button
              type="button"
              class="cc-slide is-side"
              :aria-label="'切换到 ' + nextSlide.poster.title"
              @click="selectIndex(nextSlide.index)"
            >
              <img :src="nextSlide.poster.image" :alt="nextSlide.poster.title" draggable="false" loading="lazy" decoding="async" />
              <span class="cc-slide-caption">{{ nextSlide.poster.tag }}</span>
            </button>

            <!-- 移动端两侧快捷切换按钮 -->
            <button type="button" class="mobile-nav mn-prev" aria-label="上一张" @click.stop="goPrev">
              <GoldIcon name="arrow" :size="16" />
            </button>
            <button type="button" class="mobile-nav mn-next" aria-label="下一张" @click.stop="goNext">
              <GoldIcon name="arrow" :size="18" />
            </button>
          </div>

          <div class="cc-dots" role="tablist" aria-label="选择课程海报">
            <button
              v-for="(item, idx) in COURSE_POSTERS"
              :key="item.id"
              type="button"
              class="cc-dot"
              :class="{ 'is-active': idx === activeIndex }"
              :aria-label="'第 ' + (idx + 1) + ' 张：' + item.title"
              :aria-selected="idx === activeIndex"
              role="tab"
              @click="selectIndex(idx)"
            ></button>
          </div>
        </div>

        <section class="thumb-strip-section">
          <h3 class="sub-title">全部海报索引</h3>
          <div class="thumb-strip">
            <button
              v-for="(item, idx) in COURSE_POSTERS"
              :key="item.id"
              type="button"
              class="ts-item"
              :class="{ 'is-active': idx === activeIndex }"
              @click="selectIndex(idx)"
            >
              <img :src="item.image" :alt="item.title" loading="lazy" decoding="async" />
              <span>0{{ idx + 1 }} · {{ item.tag }}</span>
            </button>
          </div>
        </section>

        <div class="bottom-cta">
          <a class="btn btn-outline" href="interfaces.html">查看 5 套工作台完整界面 <GoldIcon name="arrow" :size="16" /></a>
          <a class="btn btn-gold" href="interview.html">预约一对一深度访谈 <GoldIcon name="arrow" :size="16" /></a>
        </div>
      </div>
    </section>
  </main>

  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="lightboxOpen"
        class="poster-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="currentPoster.title"
        @click.self="closeLightbox"
        @touchstart.passive="onTouchStart"
        @touchmove.passive="onTouchMove"
        @touchend.passive="onTouchEnd"
        @mousedown="onMouseDown"
        @click.capture="onStageClickCapture"
      >
        <div class="pl-toolbar">
          <span>{{ currentPoster.title }}（{{ activeIndex + 1 }} / {{ total }}）</span>
          <div class="pl-actions">
            <button type="button" class="pl-btn" aria-label="上一张" @click="goPrev"><GoldIcon name="arrow" :size="18" /></button>
            <button type="button" class="pl-btn is-next" aria-label="下一张" @click="goNext"><GoldIcon name="arrow" :size="18" /></button>
            <button type="button" class="pl-btn" aria-label="关闭大图预览" @click="closeLightbox"><GoldIcon name="close" :size="20" /></button>
          </div>
        </div>
        <img class="pl-image" :src="currentPoster.image" :alt="currentPoster.title" draggable="false" />
        <p class="pl-tip">支持左右滑动、鼠标拖动或键盘 ← → 切换上一张 / 下一张</p>
      </div>
    </Transition>
  </Teleport>

  <FloatingActions cta-href="index.html#pricing" cta-label="价格方案" />
</template>

<style scoped>
.cc-hero {
  padding: calc(var(--header-h) + 64px) 0 62px;
  background:
    radial-gradient(980px 480px at 82% 12%, rgba(207, 164, 88, 0.14), transparent 66%),
    linear-gradient(180deg, rgba(10, 11, 14, 0.88) 0%, rgba(8, 9, 11, 0.66) 100%);
  border-bottom: 1px solid rgba(207, 164, 88, 0.18);
}

.cc-hero h1 {
  animation: heroRise 0.8s var(--ease-out) both;
}

.cc-body {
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

.cc-hero h1 {
  font-size: clamp(28px, 4.2vw, 48px);
  margin: 14px 0 16px;
  letter-spacing: 0.02em;
}

.lead {
  margin: 0;
  font-size: 16px;
  line-height: 1.85;
  color: var(--text-body);
  max-width: 820px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 26px;
}

.cc-body {
  padding-top: 38px;
  padding-bottom: 110px;
}

.carousel-box {
  padding: 34px 38px 32px;
  border-radius: 6px 24px 24px 24px;
  background:
    radial-gradient(820px 340px at 50% 0%, rgba(207, 164, 88, 0.11), transparent 70%),
    linear-gradient(160deg, rgba(28, 26, 22, 0.94), rgba(12, 12, 15, 0.97));
  box-shadow: 0 40px 96px -44px rgba(0, 0, 0, 0.86), inset 0 1px 0 rgba(233, 208, 154, 0.12);
}

.cc-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px;
  margin-bottom: 28px;
}

.cc-kicker {
  display: block;
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--gold-400);
  margin-bottom: 8px;
}

.cc-head h2 {
  font-size: clamp(20px, 2.4vw, 28px);
  margin: 0;
}

.cc-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.cc-counter {
  font-size: 13px;
  color: var(--gold-200);
  margin-right: 6px;
}

.auto-btn {
  height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  background: rgba(198, 161, 91, 0.08);
  border: 1px solid var(--gold-line);
  color: var(--gold-200);
  font-size: 12px;
  cursor: pointer;
}

.auto-btn:hover {
  border-color: var(--gold-400);
}

.cc-arrow,
.pl-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(198, 161, 91, 0.08);
  border: 1px solid var(--gold-line);
  color: var(--gold-200);
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
}

.cc-arrow:hover,
.pl-btn:hover {
  background: rgba(198, 161, 91, 0.2);
  border-color: var(--gold-400);
}

.cc-arrow:not(.is-next) svg,
.pl-btn:not(.is-next) svg {
  transform: rotate(180deg);
}

.cc-stage {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
  align-items: center;
  touch-action: pan-y;
  user-select: none;
  cursor: grab;
  perspective: 1400px;
}

.cc-stage.is-dragging {
  cursor: grabbing;
}

.cc-slide {
  position: relative;
  padding: 0;
  background: linear-gradient(160deg, #1c1b1f, #111114);
  border: 1px solid var(--gold-line);
  border-radius: 12px;
  overflow: hidden;
  text-align: center;
  transition: opacity 0.35s ease, transform 0.35s var(--ease-out), border-color 0.3s ease, box-shadow 0.35s ease, filter 0.35s ease;
}

.cc-slide.is-side {
  opacity: 0.54;
  filter: saturate(0.8) brightness(0.82);
  transform: scale(0.9);
  cursor: pointer;
  box-shadow: 0 20px 50px -30px rgba(0, 0, 0, 0.9);
}

.cc-slide.is-side:hover {
  opacity: 0.88;
  filter: saturate(0.95) brightness(0.95);
  border-color: var(--gold-400);
}

.cc-slide.is-side img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  pointer-events: none;
}

.cc-slide-caption {
  display: block;
  padding: 12px 8px;
  font-size: 12.5px;
  color: var(--text-muted);
  border-top: 1px solid rgba(198, 161, 91, 0.12);
}

.cc-slide.is-active {
  border-color: var(--gold-400);
  box-shadow: 0 28px 70px -24px rgba(198, 161, 91, 0.38);
  transition: transform 0.16s ease-out, border-color 0.25s, box-shadow 0.25s;
}

.cc-stage.is-dragging .cc-slide.is-active {
  transition: none;
}

.cc-poster-btn {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  cursor: zoom-in;
}

.cc-poster-btn img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  pointer-events: none;
}

.cc-zoom-hint {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(10, 10, 11, 0.8);
  border: 1px solid rgba(232, 205, 146, 0.35);
  color: var(--gold-200);
  font-size: 11.5px;
  backdrop-filter: blur(6px);
}

.cc-active-caption {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px 16px;
  border-top: 1px solid var(--gold-line);
}

.cc-active-caption .cc-tag {
  font-size: 11.5px;
  color: var(--gold-400);
}

.cc-active-caption strong {
  font-family: var(--font-serif);
  font-size: 17px;
  color: var(--text-main);
}

.mobile-nav {
  display: none;
}

.cc-dots {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 26px;
}

.cc-dot {
  width: 24px;
  height: 4px;
  padding: 0;
  border: none;
  border-radius: 2px;
  background: rgba(198, 161, 91, 0.2);
  cursor: pointer;
  transition: background-color 0.2s, width 0.2s;
}

.cc-dot.is-active {
  width: 44px;
  background: var(--gold-300);
}

.thumb-strip-section {
  margin-top: 52px;
}

.sub-title {
  font-size: 24px;
  margin-bottom: 20px;
}

.thumb-strip {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 14px;
}

.ts-item {
  padding: 0 0 10px;
  border-radius: 10px;
  overflow: hidden;
  background: rgba(38, 35, 30, 0.92);
  border: 1px solid var(--gold-line);
  color: var(--text-muted);
  font-size: 12px;
  cursor: pointer;
  transition: border-color 0.2s, transform 0.2s;
}

.ts-item img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  margin-bottom: 8px;
}

.ts-item:hover,
.ts-item.is-active {
  border-color: var(--gold-400);
  color: var(--gold-200);
  transform: translateY(-3px);
}

.bottom-cta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-top: 56px;
}

.poster-lightbox {
  position: fixed;
  inset: 0;
  z-index: 2200;
  background: rgba(5, 5, 6, 0.95);
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 24px 24px;
  gap: 14px;
  touch-action: pan-y;
}

.pl-toolbar {
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  color: var(--text-main);
  font-family: var(--font-serif);
  font-size: 18px;
}

.pl-actions {
  display: flex;
  gap: 10px;
}

.pl-image {
  max-height: calc(100vh - 150px);
  max-width: min(92vw, 760px);
  width: auto;
  height: auto;
  object-fit: contain;
  border: 1px solid var(--gold-line-strong);
  border-radius: 8px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.6);
  user-select: none;
}

.pl-tip {
  margin: 0;
  font-size: 12px;
  color: var(--text-muted);
}

.poster-fade-enter-active,
.poster-fade-leave-active {
  transition: opacity 0.2s ease;
}
.poster-fade-enter-from,
.poster-fade-leave-to {
  opacity: 0;
}

@media (max-width: 1024px) {
  .thumb-strip {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .carousel-box {
    padding: 22px 18px 24px;
  }
  .cc-stage {
    grid-template-columns: minmax(0, 1fr);
    max-width: 420px;
    margin: 0 auto;
  }
  .cc-slide.is-side {
    display: none;
  }
  .mobile-nav {
    display: grid;
    place-items: center;
    position: absolute;
    top: 42%;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: rgba(10, 10, 11, 0.86);
    border: 1px solid var(--gold-line-strong);
    color: var(--gold-200);
    z-index: 5;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
  }
  .mn-prev {
    left: 10px;
  }
  .mn-prev svg {
    transform: rotate(180deg);
  }
  .mn-next {
    right: 10px;
  }
  .cc-body {
    padding-bottom: 136px;
  }
}
</style>
