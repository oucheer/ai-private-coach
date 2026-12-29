<script setup lang="ts">
import { computed } from 'vue'
import GoldIcon from './GoldIcon.vue'

const props = withDefaults(
  defineProps<{
    kicker: string
    title: string
    description: string
    href: string
    ctaLabel?: string
    badge?: string
    tags?: string[]
    images?: { src: string; alt: string }[]
    previewLines?: string[]
  }>(),
  {
    ctaLabel: '点击进入查看',
    badge: '',
    tags: () => [],
    images: () => [],
    previewLines: () => [],
  },
)

const stackImages = computed(() => props.images.slice(0, 3))
</script>

<template>
  <a :href="href" class="link-feature-card">
    <div class="lfc-main">
      <div class="lfc-kicker-row">
        <span class="lfc-kicker mono">{{ kicker }}</span>
        <span v-if="badge" class="lfc-badge">{{ badge }}</span>
      </div>
      <h3 class="lfc-title">{{ title }}</h3>
      <p class="lfc-desc">{{ description }}</p>

      <div v-if="tags.length" class="lfc-tags">
        <span v-for="tag in tags" :key="tag">{{ tag }}</span>
      </div>

      <div class="lfc-cta">
        <span>{{ ctaLabel }}</span>
        <GoldIcon name="arrow" :size="18" />
      </div>
    </div>

    <div class="lfc-visual" aria-hidden="true">
      <template v-if="stackImages.length">
        <div class="lfc-stack">
          <div
            v-for="(img, idx) in stackImages"
            :key="img.src + idx"
            class="lfc-thumb"
            :class="'pos-' + idx"
          >
            <img :src="img.src" :alt="img.alt" loading="lazy" decoding="async" />
          </div>
        </div>
      </template>

      <div v-else-if="previewLines.length" class="lfc-preview-panel">
        <div class="lfc-preview-top">
          <span class="mono">Q &amp; A</span>
          <span class="lfc-preview-dots"><i></i><i></i><i></i></span>
        </div>
        <ul>
          <li v-for="line in previewLines.slice(0, 3)" :key="line">
            <span class="lfc-q-mark">Q</span>
            <span class="lfc-q-text">{{ line }}</span>
          </li>
        </ul>
      </div>
    </div>
  </a>
</template>

<style scoped>
.link-feature-card {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  align-items: center;
  gap: 36px;
  width: 100%;
  padding: 36px 40px;
  background:
    radial-gradient(520px 260px at 96% 0%, rgba(198, 161, 91, 0.14), transparent 70%),
    linear-gradient(145deg, rgba(26, 23, 18, 0.96), rgba(14, 13, 11, 0.98));
  border: 1px solid var(--gold-line);
  border-radius: 4px 20px 20px 20px;
  color: var(--text-body);
  overflow: hidden;
  transition: transform 0.25s var(--ease-out), border-color 0.25s ease, box-shadow 0.25s ease;
}

.link-feature-card:hover {
  transform: translateY(-3px);
  border-color: var(--gold-400);
  box-shadow: 0 26px 60px -30px rgba(198, 161, 91, 0.32);
}

.lfc-kicker-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.lfc-kicker {
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--gold-400);
}

.lfc-badge {
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11.5px;
  color: var(--gold-200);
  background: rgba(198, 161, 91, 0.12);
  border: 1px solid rgba(198, 161, 91, 0.28);
}

.lfc-title {
  font-family: var(--font-serif);
  font-size: clamp(21px, 2.4vw, 28px);
  line-height: 1.35;
  color: var(--text-main);
  margin: 0 0 12px;
}

.link-feature-card:hover .lfc-title {
  color: var(--gold-200);
}

.lfc-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-body);
  max-width: 560px;
}

.lfc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.lfc-tags span {
  font-size: 11.5px;
  color: var(--text-muted);
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(198, 161, 91, 0.16);
  background: rgba(255, 255, 255, 0.02);
}

.lfc-cta {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-top: 24px;
  padding: 9px 18px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 600;
  color: #18140d;
  background: linear-gradient(120deg, #e8cd92, #c6a15b);
  transition: transform 0.2s ease;
}

.link-feature-card:hover .lfc-cta {
  transform: translateX(3px);
}

.lfc-visual {
  min-width: 0;
  display: flex;
  justify-content: center;
}

.lfc-stack {
  position: relative;
  width: 100%;
  max-width: 340px;
  aspect-ratio: 16 / 11;
}

.lfc-thumb {
  position: absolute;
  width: 72%;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--gold-line-strong);
  background: #0d0c0b;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
  transition: transform 0.3s var(--ease-out);
}

.lfc-thumb img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: top center;
}

.lfc-thumb.pos-0 {
  left: 0;
  top: 22px;
  transform: rotate(-7deg) scale(0.88);
  opacity: 0.62;
}

.lfc-thumb.pos-1 {
  left: 14%;
  top: 8px;
  z-index: 2;
  transform: rotate(-1deg);
}

.lfc-thumb.pos-2 {
  right: -4px;
  top: 26px;
  transform: rotate(7deg) scale(0.88);
  opacity: 0.68;
}

.link-feature-card:hover .lfc-thumb.pos-0 {
  transform: rotate(-10deg) scale(0.9) translateX(-8px);
}

.link-feature-card:hover .lfc-thumb.pos-2 {
  transform: rotate(10deg) scale(0.9) translateX(8px);
}

.lfc-preview-panel {
  width: 100%;
  max-width: 340px;
  padding: 18px 18px 14px;
  background: rgba(10, 10, 11, 0.72);
  border: 1px solid var(--gold-line);
  border-radius: 14px;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.38);
}

.lfc-preview-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--gold-500);
  letter-spacing: 0.12em;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(198, 161, 91, 0.14);
  margin-bottom: 10px;
}

.lfc-preview-dots {
  display: inline-flex;
  gap: 4px;
}

.lfc-preview-dots i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(198, 161, 91, 0.45);
}

.lfc-preview-panel ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.lfc-preview-panel li {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 11px;
  border-radius: 8px;
  background: rgba(198, 161, 91, 0.05);
  border: 1px solid rgba(198, 161, 91, 0.1);
}

.lfc-q-mark {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--gold-300);
}

.lfc-q-text {
  font-size: 12px;
  line-height: 1.5;
  color: var(--text-body);
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}

@media (max-width: 860px) {
  .link-feature-card {
    grid-template-columns: minmax(0, 1fr);
    gap: 26px;
    padding: 26px 22px 28px;
  }
  .lfc-visual {
    order: 2;
  }
}
</style>
