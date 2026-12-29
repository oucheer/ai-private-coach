<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { SCENARIO_CATEGORIES, SCENARIO_LIBRARY, SCENARIO_ANATOMY } from '../data/library'
import type { ScenarioCategory } from '../types'
import DetailShell from '../components/DetailShell.vue'
import PrevNext from '../components/PrevNext.vue'

const toc = [
  { id: 'criteria', label: '场景筛选标准' },
  { id: 'menu', label: '12 个候选场景' },
  { id: 'anatomy', label: '场景交付解剖' },
  { id: 'steps', label: '从候选到带走' },
]

const category = shallowRef<ScenarioCategory>('all')
const visibleItems = computed(() =>
  category.value === 'all' ? SCENARIO_LIBRARY : SCENARIO_LIBRARY.filter((item) => item.category === category.value),
)
</script>

<template>
  <DetailShell
    page-key="scenarios"
    crumb="个性化应用场景"
    eyebrow="场景方法库 · 从真实业务出发"
    title="个性化应用场景"
    lead="不是把网上流行的场景塞给您，而是从您的真实业务里筛选最值得优先解决的 1–2 个场景起步，逐步练到独立重做、有模板可带走。"
    :chips="['1–2 个优先突破', '扩展至 3–5 个场景池', '换料独立重做验收']"
    ghost="S"
    :toc="toc"
  >
    <section id="criteria" class="panel">
      <h2>怎么选出最适合您的场景？</h2>
      <p class="panel-lead">用四条标准从您的真实工作里筛出来，宁缺毋滥</p>
      <div class="grid-2">
        <div class="sub-card"><span class="code">01 · 高频发生</span><p>每周或每月都会做，学会一次就能反复用</p></div>
        <div class="sub-card"><span class="code">02 · 足够费时</span><p>原来要花不少搜集、整理或起草时间，节省空间明显</p></div>
        <div class="sub-card"><span class="code">03 · 规则能说清</span><p>输入材料明确、好坏标准讲得清，不完全靠玄学直觉</p></div>
        <div class="sub-card"><span class="code">04 · 结果可验收</span><p>产出对不对一眼能查，出错代价可控、有人把关</p></div>
      </div>
      <div class="callout"><b>不优先选的场景：</b>一年只做一次的临时杂事、涉及高度保密且无法脱敏的数据，以及结果对错必须依赖多年专业资质才能判断的事项</div>
    </section>

    <section id="menu" class="panel">
      <h2>候选场景菜单（可按领域筛选）</h2>
      <p class="panel-lead">以下 12 个方向供您和教练在访谈后挑选组合，也可以完全从您的行业自定义</p>
      <div class="filter-bar no-print" role="group" aria-label="按领域筛选场景">
        <button
          v-for="c in SCENARIO_CATEGORIES"
          :key="c.value"
          type="button"
          class="filter-btn"
          :class="{ 'is-active': category === c.value }"
          :aria-pressed="category === c.value"
          @click="category = c.value"
        >{{ c.label }}</button>
        <span class="filter-count">当前显示 <b class="mono">{{ visibleItems.length }}</b> 个方向</span>
      </div>

      <TransitionGroup name="list-fade" tag="div" class="sc-card-grid">
        <article v-for="item in visibleItems" :key="item.id" class="sc-card">
          <div class="sc-card-top">
            <span class="tag-gold">{{ item.categoryLabel }}</span>
            <span class="mono m-ref">{{ item.moduleRef }}</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p class="sc-pain"><b>典型困扰：</b>{{ item.pain }}</p>
          <p class="sc-output"><b>产出形式：</b>{{ item.output }}</p>
        </article>
      </TransitionGroup>
    </section>

    <section id="anatomy" class="panel">
      <h2>两个场景的完整交付解剖（示例）</h2>
      <p class="panel-lead">每个被纳入的场景，都会按「输入—AI 负责—人守住—验收标准」四列打磨清楚</p>
      <div v-for="an in SCENARIO_ANATOMY" :key="an.id" class="anatomy-block">
        <h3>{{ an.label }} · {{ an.title }}</h3>
        <div class="table-scroll">
          <table class="gold-table">
            <tbody>
              <tr><td style="width:130px"><strong>输入材料</strong></td><td>{{ an.input }}</td></tr>
              <tr><td><strong>AI 负责</strong></td><td>{{ an.aiWork }}</td></tr>
              <tr><td><strong>人守住</strong></td><td>{{ an.humanGuard }}</td></tr>
              <tr><td><strong>验收标准</strong></td><td style="color:var(--gold-200)">{{ an.acceptance }}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="steps" class="panel">
      <h2>一个场景从候选到「带走」的四步</h2>
      <p class="panel-lead">确保交付的不只是一段提示词，而是您能稳定复用的工作能力</p>
      <div class="grid-2">
        <div class="sub-card"><span class="code">STEP 1</span><h3>定口径</h3><p>明确用什么材料、产出给谁看、多长篇幅</p></div>
        <div class="sub-card"><span class="code">STEP 2</span><h3>做样板</h3><p>教练示范跑通第一份样板，讲清每步为什么这样做</p></div>
        <div class="sub-card"><span class="code">STEP 3</span><h3>换料练</h3><p>换新材料由您独立操作，现场修正 AI 的错误</p></div>
        <div class="sub-card"><span class="code">STEP 4</span><h3>归档复用</h3><p>保存提示模板、操作说明与常见错误清单</p></div>
      </div>
    </section>

    <PrevNext :prev="{ href: 'qa.html', label: '90 天陪跑服务' }" :next="{ href: 'assistant.html', label: '专属 AI 助手与工作台' }" />
  </DetailShell>
</template>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 22px;
}

.filter-btn {
  padding: 8px 16px;
  border-radius: 999px;
  background: transparent;
  border: 1px solid var(--gold-line);
  color: var(--text-body);
  font-size: 13px;
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;
}

.filter-btn.is-active {
  background: rgba(198, 161, 91, 0.2);
  border-color: var(--gold-400);
  color: var(--gold-200);
}

.filter-count {
  margin-left: auto;
  font-size: 12.5px;
  color: var(--text-muted);
}

.filter-count b {
  color: var(--gold-300);
}

.sc-card-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.sc-card {
  padding: 22px;
  background: rgba(255, 255, 255, 0.022);
  border: 1px solid rgba(198, 161, 91, 0.16);
  border-radius: 12px;
}

.sc-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.m-ref {
  font-size: 12px;
  color: var(--gold-400);
}

.sc-card h3 {
  font-size: 19px;
  margin-bottom: 10px;
}

.sc-pain,
.sc-output {
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--text-body);
}

.sc-output {
  margin-top: 8px;
  color: var(--gold-200);
}

.anatomy-block {
  margin-bottom: 24px;
}

.anatomy-block:last-child {
  margin-bottom: 0;
}

.anatomy-block h3 {
  font-size: 19px;
  margin-bottom: 12px;
}

.list-fade-move,
.list-fade-enter-active,
.list-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.28s var(--ease-out);
}

.list-fade-enter-from,
.list-fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

.list-fade-leave-active {
  position: absolute;
  opacity: 0;
}

@media (max-width: 720px) {
  .sc-card-grid {
    grid-template-columns: 1fr;
  }
}
</style>
