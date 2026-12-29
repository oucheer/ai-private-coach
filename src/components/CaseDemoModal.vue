<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, shallowRef, watch } from 'vue'
import { WORKSPACE_INTERFACES } from '../data/showcase'
import GoldIcon from './GoldIcon.vue'

const props = withDefaults(defineProps<{ initialIndex?: number }>(), { initialIndex: 0 })
const open = defineModel<boolean>({ required: true })

const activeIndex = shallowRef(0)
const currentItem = computed(() => WORKSPACE_INTERFACES[activeIndex.value])

watch(open, (isOpen) => {
  if (isOpen) {
    const max = WORKSPACE_INTERFACES.length - 1
    activeIndex.value = Math.min(Math.max(props.initialIndex, 0), max)
  }
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

function onKeydown(e: KeyboardEvent) {
  if (!open.value) return
  if (e.key === 'Escape') open.value = false
  if (e.key === 'ArrowLeft') activeIndex.value = (activeIndex.value - 1 + WORKSPACE_INTERFACES.length) % WORKSPACE_INTERFACES.length
  if (e.key === 'ArrowRight') activeIndex.value = (activeIndex.value + 1) % WORKSPACE_INTERFACES.length
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="open" class="modal-backdrop" @click.self="open = false">
        <section class="modal-panel" role="dialog" aria-modal="true" aria-label="成果演示">
          <header class="modal-head">
            <div>
              <span class="mh-kicker mono">成果演示 · 完整界面</span>
              <h2>{{ currentItem.title }}</h2>
            </div>
            <button class="close-btn" type="button" aria-label="关闭成果演示" @click="open = false">
              <GoldIcon name="close" :size="20" />
            </button>
          </header>

          <div class="modal-body">
            <div class="iface-tabs" role="tablist" aria-label="选择工作台界面">
              <button
                v-for="(item, idx) in WORKSPACE_INTERFACES"
                :key="item.id"
                type="button"
                role="tab"
                class="iface-tab"
                :class="{ 'is-active': idx === activeIndex }"
                :aria-selected="idx === activeIndex"
                @click="activeIndex = idx"
              >
                <span class="it-num mono">0{{ idx + 1 }}</span>
                <span>{{ item.tag }}</span>
              </button>
            </div>

            <div class="iface-bar">
              <span>{{ currentItem.title }}</span>
              <a :href="currentItem.image" target="_blank" rel="noopener" class="iface-open-link">
                新窗口查看原尺寸大图 ↗
              </a>
            </div>

            <div class="iface-viewport">
              <Transition name="fade-swap" mode="out-in">
                <img :key="currentItem.id" :src="currentItem.image" :alt="currentItem.title" decoding="async" />
              </Transition>
            </div>
          </div>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(4, 4, 5, 0.8);
  backdrop-filter: blur(10px);
  display: grid;
  place-items: center;
  padding: 24px;
}

.modal-panel {
  width: min(1060px, 100%);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #11100e;
  border: 1px solid var(--gold-line-strong);
  border-radius: 8px 26px 26px 26px;
  box-shadow: 0 32px 90px rgba(0, 0, 0, 0.65);
  padding: 26px 30px 28px;
}

.modal-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.mh-kicker {
  display: block;
  font-size: 11.5px;
  letter-spacing: 0.12em;
  color: var(--gold-400);
  margin-bottom: 6px;
}

.modal-head h2 {
  font-size: clamp(20px, 2.6vw, 26px);
}

.close-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(198, 161, 91, 0.08);
  border: 1px solid var(--gold-line);
  color: var(--gold-200);
  flex-shrink: 0;
  cursor: pointer;
}

.modal-body {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  min-height: 0;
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
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--gold-line);
  background: rgba(198, 161, 91, 0.05);
  color: var(--text-body);
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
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

.iface-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin: 16px 0 10px;
  font-size: 12.5px;
  color: var(--text-muted);
}

.iface-open-link {
  color: var(--gold-300);
  font-size: 12.5px;
}

.iface-open-link:hover {
  color: var(--gold-200);
}

.iface-viewport {
  overflow-y: auto;
  max-height: calc(90vh - 225px);
  border: 1px solid var(--gold-line-strong);
  border-radius: 10px;
  background: #0a0a0b;
}

.iface-viewport img {
  display: block;
  width: 100%;
  height: auto;
}

@media (max-width: 640px) {
  .modal-backdrop {
    padding: 12px;
  }
  .modal-panel {
    padding: 18px 14px;
  }
  .iface-tab {
    padding: 6px 10px;
    font-size: 12px;
  }
}
</style>
