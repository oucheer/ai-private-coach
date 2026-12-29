<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { AI_ROLES, TEAM_SCENARIOS } from '../data/home'
import DetailShell from '../components/DetailShell.vue'
import CaseDemoModal from '../components/CaseDemoModal.vue'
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
const otherScenarios = computed(() => TEAM_SCENARIOS.filter((item) => item.id !== scenario.value.id))

const currentIdx = computed(() => TEAM_SCENARIOS.findIndex((item) => item.id === scenario.value.id))
const prevScenario = computed(() =>
  currentIdx.value > 0 ? TEAM_SCENARIOS[currentIdx.value - 1] : null,
)
const nextScenario = computed(() =>
  currentIdx.value >= 0 && currentIdx.value < TEAM_SCENARIOS.length - 1
    ? TEAM_SCENARIOS[currentIdx.value + 1]
    : null,
)

const caseModalOpen = shallowRef(false)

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
    :toc="[
      { id: 'run', label: '详细运行分工' },
      { id: 'others', label: '其他应用场景' },
    ]"
  >
    <section id="run" class="panel run-panel">
      <div class="run-bar">
        <span class="tag-gold">场景 {{ scenario.code }}</span>
        <button type="button" class="btn btn-outline btn-sm" @click="caseModalOpen = true">
          查看部分案例演示 <GoldIcon name="arrow" :size="15" />
        </button>
      </div>
      <h2>六位 AI 员工的详细分工</h2>
      <p class="panel-lead">前五位 AI 员工从各自专长切入研究与准备，最后由执行助理统一汇总成可直接使用的成果。</p>

      <Transition name="fade-swap" mode="out-in">
        <div :key="scenario.id">
          <div class="flow-grid">
            <div v-for="(c, idx) in prepItems" :key="c.roleId" class="flow-card">
              <div class="fc-top">
                <span class="fc-icon"><GoldIcon :name="roleById(c.roleId).icon" :size="18" /></span>
                <span class="fc-role">{{ roleById(c.roleId).shortName }}</span>
                <span class="fc-step mono">{{ String(idx + 1).padStart(2, '0') }}</span>
              </div>
              <p>{{ c.action }}</p>
            </div>
          </div>

          <div v-if="finalItem" class="flow-final">
            <div class="ff-badge">
              <GoldIcon :name="roleById(finalItem.roleId).icon" :size="20" />
              <span>最终整合 · {{ roleById(finalItem.roleId).name }}</span>
            </div>
            <p>{{ finalItem.action }}</p>
          </div>
        </div>
      </Transition>
    </section>

    <section id="others" class="panel">
      <h2>继续查看其他应用场景</h2>
      <p class="panel-lead">每个场景都可以进入对应的详细运行页面。</p>
      <div class="other-list">
        <a v-for="item in otherScenarios" :key="item.id" :href="scenarioHref(item)" class="other-item">
          <span>场景{{ Number(item.code) }}：{{ item.title }}</span>
          <GoldIcon name="arrow" :size="16" />
        </a>
      </div>
      <div class="back-row">
        <a class="btn btn-outline btn-sm" href="index.html#scenarios">返回首页应用场景列表</a>
      </div>
    </section>

    <PrevNext
      :prev="prevScenario ? { href: scenarioHref(prevScenario), label: '场景' + Number(prevScenario.code) + ' · ' + prevScenario.shortTitle } : undefined"
      :next="nextScenario ? { href: scenarioHref(nextScenario), label: '场景' + Number(nextScenario.code) + ' · ' + nextScenario.shortTitle } : undefined"
    />

    <CaseDemoModal v-model="caseModalOpen" />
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

.flow-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.flow-card {
  padding: 20px;
  background: rgba(255, 255, 255, 0.022);
  border: 1px solid rgba(198, 161, 91, 0.14);
  border-radius: 12px;
}

.fc-top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.fc-icon {
  color: var(--gold-400);
  display: inline-flex;
}

.fc-role {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--gold-200);
}

.fc-step {
  margin-left: auto;
  font-size: 11px;
  color: var(--text-dim);
}

.flow-card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-body);
}

.flow-final {
  margin-top: 16px;
  padding: 22px 24px;
  background: linear-gradient(120deg, rgba(198, 161, 91, 0.2), rgba(198, 161, 91, 0.08));
  border: 1px solid var(--gold-500);
  border-radius: 6px 16px 16px 16px;
}

.ff-badge {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--gold-200);
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
}

.flow-final p {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 18px;
  line-height: 1.6;
  color: var(--text-main);
}

.other-list {
  display: grid;
  gap: 10px;
}

.other-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 20px;
  background: rgba(255, 255, 255, 0.022);
  border: 1px solid rgba(198, 161, 91, 0.16);
  border-radius: 10px;
  font-family: var(--font-serif);
  font-size: 16px;
  color: var(--text-main);
  transition: border-color 0.2s, background-color 0.2s;
}

.other-item:hover {
  border-color: var(--gold-400);
  background: rgba(198, 161, 91, 0.08);
  color: var(--gold-200);
}

.other-item svg {
  flex-shrink: 0;
  color: var(--gold-400);
}

.back-row {
  margin-top: 22px;
}

@media (max-width: 680px) {
  .flow-grid {
    grid-template-columns: 1fr;
  }
  .other-item {
    font-size: 15px;
    padding: 14px 16px;
  }
}
</style>
