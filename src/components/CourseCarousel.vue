<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, shallowRef, watch } from 'vue'
import { COURSE_POSTERS } from '../data/showcase'
import GoldIcon from './GoldIcon.vue'

const activeIndex = shallowRef(0)
const lightboxOpen = shallowRef(false)
const isPaused = shallowRef(false)
let timer: ReturnType<typeof setInterval> | null = null

const total = COURSE_POSTERS.length

const currentPoster = computed(() => COURSE_POSTERS[activeIndex.value])

function posterAt(offset: number) {
  const idx = (activeIndex.value + offset + total) % total
  return { poster: COURSE_POSTERS[idx], index: idx }
}

const prevSlide = computed(() => posterAt(-1))
const nextSlide = computed(() => posterAt(1))

function goPrev() {
  activeIndex.value = (activeIndex.value - 1 + total) % total
}

function goNext() {
  activeIndex.value = (activeIndex.value + 1) % total
}

function openLightbox(index = activeIndex.value) {
  activeIndex.value = index
  lightboxOpen.value = true
}

function closeLightbox() {
  lightboxOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (!lightboxOpen.value) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') goPrev()
  if (e.key === 'ArrowRight') goNext()
}

watch(lightboxOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduced) {
    timer = setInterval(() => {
      if (!isPaused.value && !lightboxOpen.value && !document.hidden) goNext()
    }, 5000)
  }
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div
    class="course-carousel"
    role="region"
    aria-label="课程轮播"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
  >
    <div class="cc-head">
      <div>
        <span class="cc-kicker mono">课程轮播</span>
        <h3 class="cc-title">从一个人的工作室，到一座工厂的 AI 试点</h3>
      </div>
      <div class="cc-controls">
        <span class="cc-counter mono">{{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(total).padStart(2, '0') }}</span>
        <button type="button" class="cc-arrow" aria-label="上一张海报" @click="goPrev">
          <GoldIcon name="arrow" :size="17" />
        </button>
        <button type="button" class="cc-arrow" aria-label="下一张海报" @click="goNext">
          <GoldIcon name="arrow" :size="17" />
        </button>
      </div>
    </div>

    <div class="cc-stage">
      <button
        type="button"
        class="cc-slide is-side"
        :aria-label="'切换到 ' + prevSlide.poster.title"
        @click="activeIndex = prevSlide.index"
      >
        <img :src="prevSlide.poster.image" :alt="prevSlide.poster.title" loading="lazy" decoding="async" />
        <span class="cc-slide-caption">{{ prevSlide.poster.tag }}</span>
      </button>

      <div class="cc-slide is-active">
        <Transition name="poster-fade" mode="out-in">
          <button
            :key="currentPoster.id"
            type="button"
            class="cc-poster-btn"
            :aria-label="'放大查看 ' + currentPoster.title"
            @click="openLightbox()"
          >
            <img :src="currentPoster.image" :alt="currentPoster.title" decoding="async" />
            <span class="cc-zoom-hint">点击放大查看</span>
          </button>
        </Transition>
        <div class="cc-active-caption">
          <span class="cc-tag">{{ currentPoster.tag }}</span>
          <strong>{{ currentPoster.title }}</strong>
        </div>
      </div>

      <button
        type="button"
        class="cc-slide is-side"
        :aria-label="'切换到 ' + nextSlide.poster.title"
        @click="activeIndex = nextSlide.index"
      >
        <img :src="nextSlide.poster.image" :alt="nextSlide.poster.title" loading="lazy" decoding="async" />
        <span class="cc-slide-caption">{{ nextSlide.poster.tag }}</span>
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
        @click="activeIndex = idx"
      ></button>
    </div>

    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="lightboxOpen" class="poster-lightbox" role="dialog" aria-modal="true" :aria-label="currentPoster.title" @click.self="closeLightbox">
          <div class="pl-toolbar">
            <span>{{ currentPoster.title }}</span>
            <div class="pl-actions">
              <button type="button" class="pl-nav" aria-label="上一张" @click="goPrev"><GoldIcon name="arrow" :size="18" /></button>
              <button type="button" class="pl-nav" aria-label="下一张" @click="goNext"><GoldIcon name="arrow" :size="18" /></button>
              <button type="button" class="pl-close" aria-label="关闭大图预览" @click="closeLightbox"><GoldIcon name="close" :size="20" /></button>
            </div>
          </div>
          <img class="pl-image" :src="currentPoster.image" :alt="currentPoster.title" />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.course-carousel {
  margin-top: 40px;
  padding: 32px 34px 28px;
  background: linear-gradient(160deg, rgba(24, 22, 18, 0.92), rgba(13, 12, 11, 0.96));
  border: 1px solid var(--gold-line);
  border-radius: 10px;
}

.cc-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px;
  margin-bottom: 26px;
}

.cc-kicker {
  display: block;
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--gold-400);
  margin-bottom: 8px;
}

.cc-title {
  font-size: clamp(19px, 2.2vw, 24px);
  margin: 0;
}

.cc-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cc-counter {
  font-size: 13px;
  color: var(--gold-200);
  margin-right: 6px;
}

.cc-arrow {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(198, 161, 91, 0.08);
  border: 1px solid var(--gold-line);
  color: var(--gold-200);
  transition: background-color 0.2s, border-color 0.2s;
}

.cc-arrow:hover {
  background: rgba(198, 161, 91, 0.2);
  border-color: var(--gold-400);
}

.cc-arrow:first-of-type svg {
  transform: rotate(180deg);
}

.cc-stage {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  align-items: center;
}

.cc-slide {
  position: relative;
  padding: 0;
  background: #0d0c0b;
  border: 1px solid var(--gold-line);
  border-radius: 12px;
  overflow: hidden;
  text-align: center;
  transition: opacity 0.3s ease, transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.cc-slide.is-side {
  opacity: 0.52;
  transform: scale(0.92);
  cursor: pointer;
}

.cc-slide.is-side:hover {
  opacity: 0.85;
  border-color: var(--gold-400);
}

.cc-slide.is-side img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
}

.cc-slide-caption {
  display: block;
  padding: 10px 8px;
  font-size: 12.5px;
  color: var(--text-muted);
  border-top: 1px solid rgba(198, 161, 91, 0.12);
}

.cc-slide.is-active {
  border-color: var(--gold-400);
  box-shadow: 0 24px 60px -24px rgba(198, 161, 91, 0.35);
  cursor: default;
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
}

.cc-zoom-hint {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(10, 10, 11, 0.78);
  border: 1px solid rgba(232, 205, 146, 0.35);
  color: var(--gold-200);
  font-size: 11.5px;
  backdrop-filter: blur(6px);
}

.cc-active-caption {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 14px 16px;
  border-top: 1px solid var(--gold-line);
}

.cc-active-caption .cc-tag {
  font-size: 11.5px;
  color: var(--gold-400);
}

.cc-active-caption strong {
  font-family: var(--font-serif);
  font-size: 16px;
  color: var(--text-main);
}

.cc-dots {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 22px;
}

.cc-dot {
  width: 22px;
  height: 4px;
  padding: 0;
  border: none;
  border-radius: 2px;
  background: rgba(198, 161, 91, 0.2);
  transition: background-color 0.2s, width 0.2s;
}

.cc-dot.is-active {
  width: 40px;
  background: var(--gold-300);
}

.poster-lightbox {
  position: fixed;
  inset: 0;
  z-index: 2200;
  background: rgba(5, 5, 6, 0.92);
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 24px 28px;
  gap: 16px;
}

.pl-toolbar {
  width: 100%;
  max-width: 900px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  color: var(--text-main);
  font-family: var(--font-serif);
  font-size: 18px;
}

.pl-actions {
  display: flex;
  gap: 10px;
}

.pl-nav,
.pl-close {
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

.pl-nav:first-child svg {
  transform: rotate(180deg);
}

.pl-image {
  max-height: calc(100vh - 120px);
  max-width: min(92vw, 760px);
  width: auto;
  height: auto;
  object-fit: contain;
  border: 1px solid var(--gold-line-strong);
  border-radius: 8px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.6);
}

.poster-fade-enter-active,
.poster-fade-leave-active {
  transition: opacity 0.2s ease;
}
.poster-fade-enter-from,
.poster-fade-leave-to {
  opacity: 0;
}

@media (max-width: 860px) {
  .course-carousel {
    padding: 24px 18px 22px;
  }
  .cc-stage {
    grid-template-columns: minmax(0, 1fr);
    max-width: 420px;
    margin: 0 auto;
  }
  .cc-slide.is-side {
    display: none;
  }
}
</style>
