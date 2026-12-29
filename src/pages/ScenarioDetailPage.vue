<script setup lang="ts">
import { computed } from 'vue'
import { AI_ROLES, TEAM_SCENARIOS } from '../data/home'
import DetailShell from '../components/DetailShell.vue'
import GoldIcon from '../components/GoldIcon.vue'
import PrevNext from '../components/PrevNext.vue'

const params = new URLSearchParams(window.location.search)
const currentId = params.get('id') || ''
const scenario = computed(
  () => TEAM_SCENARIOS.find((item) => item.id === currentId) || TEAM_SCENARIOS[0],
)

const heading = computed(() => `场景${Number(scenario.value.code)}：${scenario.value.title}`)
const prepItems = computed(() => scenario.value.contributions.slice(0, -1))
const finalItem = computed(() => scenario.value.contributions[scenario.value.contributions.length - 1])

const currentIdx = computed(() => TEAM_SCENARIOS.findIndex((item) => item.id === scenario.value.id))
const prevScenario = computed(() =>
  currentIdx.value > 0 ? TEAM_SCENARIOS[currentIdx.value - 1] : null,
)
const nextScenario = computed(() =>
  currentIdx.value >= 0 && currentIdx.value < TEAM_SCENARIOS.length - 1
    ? TEAM_SCENARIOS[currentIdx.value + 1]
    : null,
)

function scenarioHref(item: (typeof TEAM_SCENARIOS)[number]) {
  return `scenario.html?id=${encodeURIComponent(item.id)}`
}

function roleById(id: string) {
  return AI_ROLES.find((r) => r.id === id) || AI_ROLES[0]
}
</script>

<template>
  <DetailShell
    page-key="scenarios"
    eyebrow="AI 团队协同场景 · 详细运行"
    :title="heading"
    :lead="scenario.summary"
    :crumb="`场景 ${scenario.code}`"
    :chips="['6 位 AI 员工协同', '详细运行拆解', '执行助理汇总']"
    :ghost="scenario.code"
    :toc="[]"
    hide-sidebar
    hide-hero
  >
    <section id="run" class="panel run-panel">
      <div class="run-bar">
        <span class="tag-gold">场景 {{ scenario.code }}</span>
      </div>
      <h2>六位 AI 员工的详细分工</h2>
      <p class="panel-lead">前五位 AI 员工从各自专长切入研究与准备，最后由执行助理统一汇总成可直接使用的成果</p>

      <Transition name="fade-swap" mode="out-in">
        <div :key="scenario.id" class="flow-demo" aria-hidden="false">
          <div
            v-for="(c, idx) in prepItems"
            :key="c.roleId"
            v-reveal="{ delay: idx * 55 }"
            v-spotlight
            class="flow-card"
            :style="{ '--i': idx }"
          >
            <div class="fc-top">
              <span class="fc-icon"><GoldIcon :name="roleById(c.roleId).icon" :size="18" /></span>
              <span class="fc-role">{{ roleById(c.roleId).shortName }}</span>
              <span class="fc-step mono">{{ String(idx + 1).padStart(2, '0') }}</span>
            </div>
            <p>{{ c.action }}</p>
          </div>

          <div
            v-if="finalItem"
            :key="finalItem.roleId"
            v-spotlight
            class="flow-card flow-card--final"
            :style="{ '--i': prepItems.length }"
          >
            <div class="fc-top">
              <span class="fc-icon"><GoldIcon :name="roleById(finalItem.roleId).icon" :size="18" /></span>
              <span class="fc-role">最终整合 · {{ roleById(finalItem.roleId).name }}</span>
              <span class="fc-step mono">{{ String(prepItems.length + 1).padStart(2, '0') }}</span>
            </div>
            <p>{{ finalItem.action }}</p>
          </div>
        </div>
      </Transition>

      <div class="back-zone">
        <a class="back-large" href="index.html#scenarios">
          <GoldIcon name="arrow" :size="20" class="back-arrow" />
          <span>返回场景选择</span>
        </a>
      </div>
    </section>

    <PrevNext
      :prev="prevScenario ? { href: scenarioHref(prevScenario), label: '场景' + Number(prevScenario.code) + ' · ' + prevScenario.shortTitle } : undefined"
      :next="nextScenario ? { href: scenarioHref(nextScenario), label: '场景' + Number(nextScenario.code) + ' · ' + nextScenario.shortTitle } : undefined"
    />
  </DetailShell>
</template>

<style scoped>
.run-panel {
  position: relative;
}

.run-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 18px;
}

/* 分工流程：每张卡片独占一行，按序自动点亮形成演示动画 */
.flow-demo {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}

.flow-card {
  position: relative;
  padding: 22px 24px;
  background: linear-gradient(150deg, rgba(34, 32, 27, 0.84), rgba(15, 15, 18, 0.9));
  border: 1px solid rgba(207, 164, 88, 0.16);
  border-radius: 6px 14px 14px 14px;
  box-shadow: inset 0 1px 0 rgba(233, 208, 154, 0.08), 0 20px 44px -32px rgba(0, 0, 0, 0.8);
  overflow: hidden;
  transition: border-color 0.28s ease, box-shadow 0.32s ease;
}

.flow-card:hover {
  border-color: rgba(233, 208, 154, 0.38);
  box-shadow: 0 26px 52px -30px rgba(0, 0, 0, 0.86), inset 0 1px 0 rgba(233, 208, 154, 0.14);
}

.fc-top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.fc-icon {
  color: var(--gold-300);
  display: inline-flex;
  width: 34px;
  height: 34px;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: rgba(207, 164, 88, 0.1);
  border: 1px solid rgba(207, 164, 88, 0.24);
  transition: background-color 0.4s ease, box-shadow 0.4s ease, color 0.4s ease;
}

.fc-role {
  font-size: 14px;
  font-weight: 600;
  color: var(--gold-200);
}

.fc-step {
  margin-left: auto;
  font-size: 11px;
  color: var(--gold-500);
  letter-spacing: 0.1em;
}

.flow-card p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.8;
  color: var(--text-body);
  max-width: 880px;
}

/* 演示动画：卡片按序依次点亮，最后汇聚到最终整合（不改动 transform，与进场动画无冲突） */
.flow-demo .flow-card {
  animation: flowDemo 12.5s var(--ease-standard) infinite;
  animation-delay: calc(var(--i) * 1.75s);
}

@keyframes flowDemo {
  0% {
    border-color: rgba(207, 164, 88, 0.16);
  }
  3% {
    border-color: rgba(233, 208, 154, 0.72);
    background: linear-gradient(150deg, rgba(56, 46, 27, 0.9), rgba(19, 18, 21, 0.92));
    box-shadow: 0 22px 48px -30px rgba(207, 164, 88, 0.3), inset 0 1px 0 rgba(255, 242, 210, 0.16);
  }
  4% {
    border-color: rgba(233, 208, 154, 0.72);
  }
  13% {
    border-color: rgba(233, 208, 154, 0.72);
    background: linear-gradient(150deg, rgba(56, 46, 27, 0.9), rgba(19, 18, 21, 0.92));
    box-shadow: 0 22px 48px -30px rgba(207, 164, 88, 0.3), inset 0 1px 0 rgba(255, 242, 210, 0.16);
  }
  17% {
    border-color: rgba(207, 164, 88, 0.16);
    background: linear-gradient(150deg, rgba(34, 32, 27, 0.84), rgba(15, 15, 18, 0.9));
    box-shadow: inset 0 1px 0 rgba(233, 208, 154, 0.08), 0 20px 44px -32px rgba(0, 0, 0, 0.8);
  }
  100% {
    border-color: rgba(207, 164, 88, 0.16);
    background: linear-gradient(150deg, rgba(34, 32, 27, 0.84), rgba(15, 15, 18, 0.9));
    box-shadow: inset 0 1px 0 rgba(233, 208, 154, 0.08), 0 20px 44px -32px rgba(0, 0, 0, 0.8);
  }
}

/* 点亮时图标同步提亮（与卡片同一周期、同一延迟） */
.flow-demo .fc-icon {
  animation: flowIconDemo 12.5s var(--ease-standard) infinite;
  animation-delay: calc(var(--i) * 1.75s);
}

@keyframes flowIconDemo {
  0% {
    background: rgba(207, 164, 88, 0.1);
    color: var(--gold-300);
    box-shadow: none;
  }
  4% {
    background: rgba(233, 208, 154, 0.32);
    color: var(--gold-100);
    box-shadow: 0 0 18px rgba(233, 208, 154, 0.35);
  }
  13% {
    background: rgba(233, 208, 154, 0.32);
    color: var(--gold-100);
    box-shadow: 0 0 18px rgba(233, 208, 154, 0.35);
  }
  17% {
    background: rgba(207, 164, 88, 0.1);
    color: var(--gold-300);
    box-shadow: none;
  }
  100% {
    background: rgba(207, 164, 88, 0.1);
    color: var(--gold-300);
    box-shadow: none;
  }
}

.fc-step {
  transition: color 0.4s ease, text-shadow 0.4s ease;
}

.flow-card--final {
  margin-top: 34px;
}

/* 汇流连接线：前序卡片流向最终整合（纯装饰） */
.flow-card--final::before {
  content: "";
  position: absolute;
  top: -35px;
  left: 50%;
  width: 1px;
  height: 35px;
  background: linear-gradient(180deg, rgba(207, 164, 88, 0.08), rgba(233, 208, 154, 0.8));
}

.flow-card--final::after {
  content: "";
  position: absolute;
  top: -6px;
  left: calc(50% - 4px);
  width: 8px;
  height: 8px;
  transform: rotate(45deg);
  background: var(--gold-200);
  box-shadow: 0 0 14px rgba(233, 208, 154, 0.6);
}

.back-zone {
  display: flex;
  justify-content: center;
  margin-top: 30px;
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

@media (prefers-reduced-motion: reduce) {
  .flow-demo .flow-card,
  .flow-demo .fc-icon {
    animation: none;
  }

  .flow-card--final {
    border-color: rgba(233, 208, 154, 0.4);
  }
}
</style>
