<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, shallowRef } from 'vue'
import { HOME_NAV, SUBPAGE_NAV } from '../data/site'
import { useActiveSection } from '../composables/useActiveSection'
import { useScrollProgress } from '../composables/useScrollProgress'
import GoldIcon from './GoldIcon.vue'

const props = withDefaults(
  defineProps<{
    mode?: 'home' | 'sub'
    pageKey?: string
  }>(),
  { mode: 'home', pageKey: '' },
)

const links = computed(() => (props.mode === 'home' ? HOME_NAV : SUBPAGE_NAV))
const navOpen = shallowRef(false)
const { scrolled, progress } = useScrollProgress()

const homeSectionIds = HOME_NAV.map((l) => l.href.replace('#', ''))
const { activeId } = useActiveSection(() => homeSectionIds)

function isActive(href: string) {
  if (props.mode !== 'home') return false
  const id = href.replace('#', '')
  if (id === 'top') return !activeId.value || activeId.value === 'top'
  return activeId.value === id
}

function closeNav() {
  navOpen.value = false
}

function printPage() {
  window.print()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeNav()
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled, 'is-menu-open': navOpen }">
    <div class="scroll-progress-line" aria-hidden="true">
      <span :style="{ transform: `scaleX(${progress})` }"></span>
    </div>
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="返回网站首页" @click="closeNav">
        <span class="brand-seal" aria-hidden="true">
          <svg viewBox="0 0 40 40" width="40" height="40">
            <rect x="7" y="7" width="26" height="26" transform="rotate(45 20 20)" fill="none" stroke="#DFB96E" stroke-width="1.3" />
            <circle cx="20" cy="20" r="3" fill="#F7E3B6" />
          </svg>
        </span>
        <span class="brand-text">
          <strong>{{ mode === 'home' ? '专属 AI 私教' : '2027 专属 AI 私教课' }}</strong>
          <small>EXECUTIVE AI PRIVATE COACH</small>
        </span>
      </a>

      <nav class="site-nav" :class="{ 'is-open': navOpen }" aria-label="主导航">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          :class="{ 'is-active': isActive(link.href) }"
          @click="closeNav"
        >{{ link.label }}</a>
        <a :href="mode === 'home' ? '#pricing' : 'index.html#pricing'" class="btn btn-gold btn-sm nav-cta" @click="closeNav">
          预约一对一咨询
        </a>
      </nav>

      <div class="header-actions">
        <button class="print-btn" type="button" aria-label="打印或导出 PDF" title="打印 / 导出 PDF" @click="printPage">
          <GoldIcon name="print" :size="17" />
          <span>导出 PDF</span>
        </button>
        <button
          class="nav-toggle"
          type="button"
          :aria-label="navOpen ? '收起菜单' : '展开菜单'"
          :aria-expanded="navOpen"
          @click="navOpen = !navOpen"
        >
          <GoldIcon :name="navOpen ? 'close' : 'menu'" :size="20" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 1000;
  height: var(--header-h);
  background: linear-gradient(180deg, rgba(8, 9, 11, 0.72), rgba(8, 9, 11, 0.42));
  backdrop-filter: blur(18px) saturate(125%);
  -webkit-backdrop-filter: blur(18px) saturate(125%);
  border-bottom: 1px solid rgba(207, 164, 88, 0.1);
  transition: background-color 0.32s ease, border-color 0.32s ease, box-shadow 0.32s ease;
}

.site-header.is-scrolled,
.site-header.is-menu-open {
  background: rgba(10, 11, 13, 0.9);
  border-bottom-color: rgba(207, 164, 88, 0.2);
  box-shadow: 0 14px 40px -26px rgba(0, 0, 0, 0.85);
}

.scroll-progress-line {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  overflow: hidden;
  pointer-events: none;
}

.scroll-progress-line span {
  display: block;
  width: 100%;
  height: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, rgba(207, 164, 88, 0.15), var(--gold-300));
  transition: transform 0.1s linear;
}

.header-inner {
  height: var(--header-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.brand-text strong {
  display: block;
  font-family: var(--font-serif);
  font-size: 17px;
  letter-spacing: 0.06em;
  color: var(--text-main);
  line-height: 1.25;
}

.brand-text small {
  display: block;
  margin-top: 3px;
  font-family: var(--font-en-brand);
  font-weight: 500;
  font-size: 10px;
  letter-spacing: 0.2em;
  color: var(--gold-300);
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 28px;
  font-family: var(--font-sans);
  font-size: 13.5px;
  letter-spacing: 0.03em;
  color: var(--text-body);
}

.site-nav > a:not(.btn) {
  position: relative;
  padding: 8px 0;
  transition: color 0.2s ease;
}

.site-nav > a:not(.btn)::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 2px;
  height: 1px;
  background: var(--gold-400);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s var(--ease-standard);
}

.site-nav > a:not(.btn):hover,
.site-nav > a.is-active {
  color: var(--gold-200);
}

.site-nav > a:not(.btn):hover::after,
.site-nav > a.is-active::after {
  transform: scaleX(1);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.print-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  background: transparent;
  border: 1px solid rgba(198, 161, 91, 0.2);
  color: var(--text-muted);
  font-size: 12.5px;
  transition: color 0.2s, border-color 0.2s;
}

.print-btn:hover {
  color: var(--gold-200);
  border-color: var(--gold-line-strong);
}

.nav-toggle {
  display: none;
  width: 44px;
  height: 44px;
  place-items: center;
  border-radius: 10px;
  border: 1px solid var(--gold-line);
  background: rgba(207, 164, 88, 0.07);
  color: var(--gold-200);
  flex-shrink: 0;
}

@media (max-width: 1100px) {
  .site-nav {
    gap: 20px;
  }
  .print-btn span {
    display: none;
  }
}

@media (max-width: 960px) {
  .site-nav {
    position: absolute;
    top: calc(var(--header-h) + 8px);
    left: 18px;
    right: 18px;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    padding: 18px;
    background: linear-gradient(160deg, rgba(28, 27, 23, 0.98), rgba(12, 12, 15, 0.98));
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--gold-line-strong);
    border-radius: 6px 18px 18px 18px;
    box-shadow: 0 30px 70px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(233, 208, 154, 0.1);
  }

  .site-nav.is-open {
    display: flex;
    animation: navDrop 0.28s var(--ease-out) both;
  }

  @keyframes navDrop {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .site-nav > a:not(.btn) {
    padding: 11px 12px;
  }

  .site-nav .nav-cta {
    margin-top: 8px;
  }

  .nav-toggle {
    display: grid;
  }
}

@media (max-width: 480px) {
  .brand-text small {
    display: none;
  }
  .brand-text strong {
    font-size: 16px;
  }
}
</style>
