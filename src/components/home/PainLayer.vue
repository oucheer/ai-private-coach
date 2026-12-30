<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { PAIN_QUESTIONS } from '../../data/home'

const selected = ref<string[]>([])
const submitted = ref(false)
const resultEl = ref<HTMLElement | null>(null)

const selectedQuestions = computed(() =>
  PAIN_QUESTIONS.filter((item) => selected.value.includes(item.index)),
)

async function submit() {
  if (!selected.value.length) return
  submitted.value = true
  try {
    localStorage.setItem('coach_selected_questions', JSON.stringify(selected.value))
  } catch {
    // 隐私模式下 localStorage 不可用时，仅保留本次页面内的选择结果
  }
  await nextTick()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  resultEl.value?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' })
}
</script>

<template>
  <section id="questions" class="section pain-section">
    <div class="container">
      <div class="pain-grid">
        <div class="pain-intro">
          <p class="audience">如果您是企业主、创业者、管理者、职业转型探索者……</p>
          <h2 class="section-title">2027年来临之际，<br />您是不是也有以下困惑：</h2>
          <div class="pain-tip gold-card">
            <p>勾选最困扰您的经营问题，提交后可带着这份清单与顾问一对一沟通</p>
          </div>
        </div>

        <div class="pain-column">
          <div class="pain-prompt gold-card">
            <p>可多选，选出您最想先解决的问题</p>
          </div>

          <ol class="pain-list" v-reveal>
            <li v-for="(item, idx) in PAIN_QUESTIONS" :key="item.index" class="pain-item" v-reveal="{ delay: idx * 55 }">
              <label class="pain-choice" :class="{ 'is-selected': selected.includes(item.index) }">
                <input
                  v-model="selected"
                  class="pain-input"
                  type="checkbox"
                  :value="item.index"
                  @change="submitted = false"
                />
                <span class="pain-box" aria-hidden="true">
                  <svg viewBox="0 0 14 14" width="12" height="12" fill="none">
                    <path d="M2.5 7.2L5.6 10.2L11.5 3.9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
                <span class="pain-text">{{ item.text }}</span>
              </label>
            </li>
          </ol>

          <div class="pain-submit no-print">
            <button type="button" class="btn btn-gold btn-sm" :disabled="!selected.length" @click="submit">
              提交
            </button>
          </div>

          <div v-if="submitted" ref="resultEl" class="pain-result gold-card no-print">
            <p class="pain-result-title">已提交，您选择了 {{ selectedQuestions.length }} 项困惑</p>
            <ul class="pain-result-list">
              <li v-for="item in selectedQuestions" :key="item.index">{{ item.text }}</li>
            </ul>
            <a class="btn btn-gold btn-sm" href="#pricing">前往咨询与报名</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pain-section {
  background:
    radial-gradient(820px 500px at 8% 18%, rgba(207, 164, 88, 0.09), transparent 66%),
    linear-gradient(180deg, rgba(13, 14, 17, 0.86), rgba(11, 12, 15, 0.78));
  border-top: 1px solid rgba(207, 164, 88, 0.14);
  scroll-margin-top: calc(var(--header-h) + 12px);
}

.pain-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.86fr) minmax(0, 1.14fr);
  gap: 48px;
  align-items: start;
}

.pain-intro {
  position: sticky;
  top: calc(var(--header-h) + 32px);
}

.audience {
  font-size: 14.5px;
  color: var(--gold-300);
  margin-bottom: 16px;
  letter-spacing: 0.03em;
}

.pain-tip {
  margin-top: 34px;
  padding: 20px 22px;
  border-radius: 4px 16px 16px 16px;
}

.pain-tip p {
  font-size: 13.5px;
  color: var(--text-body);
}

.pain-prompt {
  margin-bottom: 16px;
  padding: 18px 22px;
  border-radius: 4px 16px 16px 16px;
}

.pain-prompt p {
  margin: 0;
  font-size: 16.5px;
  font-weight: 500;
  line-height: 1.5;
  color: var(--gold-200);
}

.pain-list {
  list-style: none;
  margin: 0;
  padding: 10px 26px;
  background: linear-gradient(160deg, rgba(32, 30, 25, 0.78), rgba(14, 14, 17, 0.88));
  border: 1px solid var(--gold-line);
  border-radius: 6px 24px 24px 24px;
  box-shadow:
    0 32px 80px -44px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(233, 208, 154, 0.1);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.pain-item {
  list-style: none;
}

.pain-choice {
  position: relative;
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  align-items: start;
  gap: 18px;
  padding: 20px 12px;
  border-bottom: 1px solid rgba(207, 164, 88, 0.12);
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.28s ease, transform 0.32s var(--ease-out);
}

.pain-choice::before {
  content: "";
  position: absolute;
  left: -6px;
  top: 22px;
  bottom: 22px;
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(180deg, transparent, var(--gold-300), transparent);
  opacity: 0;
  transition: opacity 0.28s ease;
}

.pain-choice:hover {
  background: linear-gradient(90deg, rgba(207, 164, 88, 0.1), transparent 85%);
  transform: translateX(4px);
}

.pain-choice:hover::before,
.pain-choice.is-selected::before {
  opacity: 1;
}

.pain-choice.is-selected {
  background: linear-gradient(90deg, rgba(207, 164, 88, 0.12), transparent 85%);
}

.pain-item:last-child .pain-choice {
  border-bottom-color: transparent;
}

.pain-input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.pain-box {
  width: 18px;
  height: 18px;
  margin-top: 10px;
  border: 1px solid rgba(207, 164, 88, 0.55);
  border-radius: 4px;
  background: rgba(20, 19, 17, 0.7);
  color: #1a1409;
  display: grid;
  place-items: center;
  transition: background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.pain-box svg {
  opacity: 0;
  transition: opacity 0.18s ease;
}

.pain-choice.is-selected .pain-box {
  background: var(--gold-400);
  border-color: var(--gold-400);
  box-shadow: 0 0 12px rgba(207, 164, 88, 0.4);
}

.pain-choice.is-selected .pain-box svg {
  opacity: 1;
}

.pain-input:focus-visible + .pain-box {
  outline: 2px solid var(--gold-300);
  outline-offset: 3px;
}

.pain-text {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 18px;
  line-height: 1.65;
  color: var(--text-main);
}

.pain-submit {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: 18px;
  padding: 0 12px;
}

.pain-submit .btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}

.pain-result {
  margin-top: 18px;
  padding: 20px 22px;
  border-radius: 6px 20px 20px 20px;
}

.pain-result-title {
  margin: 0 0 12px;
  font-size: 15px;
  font-weight: 600;
  color: var(--gold-300);
}

.pain-result-list {
  list-style: none;
  margin: 0 0 18px;
  padding: 0;
  display: grid;
  gap: 8px;
}

.pain-result-list li {
  position: relative;
  padding-left: 16px;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--text-body);
}

.pain-result-list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 9px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--gold-400);
}

@media (max-width: 960px) {
  .pain-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .pain-intro {
    position: static;
  }
  .pain-tip {
    display: none;
  }
}

@media (max-width: 560px) {
  .pain-list {
    padding: 6px 12px;
  }
  .pain-choice {
    grid-template-columns: 20px minmax(0, 1fr);
    gap: 10px;
    padding: 20px 6px;
  }
  .pain-box {
    width: 16px;
    height: 16px;
    margin-top: 5px;
  }
  .pain-text {
    font-size: 16px;
  }
  .pain-prompt {
    padding: 16px 18px;
  }
  .pain-prompt p {
    font-size: 15.5px;
  }
  .pain-submit {
    padding: 0 4px;
  }
}
</style>
