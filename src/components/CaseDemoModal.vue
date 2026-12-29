<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue'
import GoldIcon from './GoldIcon.vue'

const open = defineModel<boolean>({ required: true })

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) open.value = false
}

watch(open, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="open" class="modal-backdrop" @click.self="open = false">
        <section class="modal-panel" role="dialog" aria-modal="true" aria-label="部分案例演示">
          <header class="modal-head">
            <h2>部分案例演示</h2>
            <button class="close-btn" type="button" aria-label="关闭案例演示" @click="open = false">
              <GoldIcon name="close" :size="20" />
            </button>
          </header>

          <!-- 案例素材待后续提供后在此填充 -->
          <div class="modal-body">
            <p class="case-placeholder">案例内容整理中，后续补充。</p>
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
  background: rgba(4, 4, 5, 0.78);
  backdrop-filter: blur(10px);
  display: grid;
  place-items: center;
  padding: 24px;
}

.modal-panel {
  width: min(860px, 100%);
  max-height: min(86vh, 820px);
  overflow-y: auto;
  background: #11100e;
  border: 1px solid var(--gold-line-strong);
  border-radius: 8px 26px 26px 26px;
  box-shadow: 0 32px 90px rgba(0, 0, 0, 0.65);
  padding: 30px 32px 34px;
}

.modal-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.modal-head h2 {
  font-size: clamp(22px, 3vw, 28px);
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
}

.modal-body {
  margin-top: 24px;
}

.case-placeholder {
  padding: 56px 20px;
  border: 1px dashed var(--gold-line-strong);
  border-radius: 12px;
  text-align: center;
  font-size: 14px;
  color: var(--text-muted);
}

@media (max-width: 640px) {
  .modal-backdrop {
    padding: 12px;
  }
  .modal-panel {
    padding: 22px 18px;
  }
}
</style>
