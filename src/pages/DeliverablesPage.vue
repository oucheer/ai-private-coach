<script setup lang="ts">
import { ACCEPTANCE_CHECKLIST, REVIEW_DIMENSIONS } from '../data/library'
import { useChecklist } from '../composables/useChecklist'
import DetailShell from '../components/DetailShell.vue'
import GoldIcon from '../components/GoldIcon.vue'
import PrevNext from '../components/PrevNext.vue'

const toc = [
  { id: 'overview', label: '交付闭环总览' },
  { id: 'plan', label: '专属学习方案' },
  { id: 'biz-plan', label: '企业应用初步建议' },
  { id: 'review', label: '学习成果复盘' },
  { id: 'accept', label: '结项验收自测' },
]

const { doneCount, percent, toggle, isChecked } = useChecklist('ic-acceptance-v2', ACCEPTANCE_CHECKLIST)

const priorities = [
  { tag: '优先试点', title: '高价值 × 高准备度', desc: '规则清楚、数据现成、收益直观。建议作为内部第一批小范围试点，先跑通再扩大' },
  { tag: '先补基础', title: '高价值 × 低准备度', desc: '方向诱人但数据分散或部门口径不一。先补数据负责人与流程标准，不急着买系统' },
  { tag: '顺手尝试', title: '低价值 × 高准备度', desc: '做起来简单但节省时间有限，交给员工按需使用即可，不必老板亲自抓' },
  { tag: '暂缓投入', title: '低价值 × 低准备度', desc: '既难落地又不解决核心痛点，明确暂缓，避免被供应商演示带着走' },
]
</script>

<template>
  <DetailShell
    page-key="deliverables"
    crumb="学习成果与交付"
    eyebrow="交付验收 · 从方案到工作台"
    title="学习成果与交付闭环"
    lead="从访谈后的《个人AI应用需求分析及专属学习方案》出发，到亲手打造个人 AI 工作台、完成学习成果复盘与企业 AI 应用初步建议，让 1 个月有起点、有检验、有方向。"
    :chips="['1 份专属学习方案', '1 套个人 AI 工作台', '1 次成果复盘 + 初步建议']"
    ghost="✓"
    :toc="toc"
  >
    <section id="overview" class="panel">
      <h2>交付物如何把 1 个月串成闭环</h2>
      <p class="panel-lead">方案管「过程不跑偏」，工作台与助手管「手里有工具」，复盘与企业建议管「结项有交代、后续有方向」</p>
      <div class="grid-2">
        <div class="sub-card"><span class="code">起点对齐</span><h3>《个人AI应用需求分析及专属学习方案》</h3><p>Step 1 访谈后定制输出，明确 30 天路线、模块比重与优先场景</p></div>
        <div class="sub-card"><span class="code">过程工具</span><h3>个人 AI 工具配置与提示词模板</h3><p>Step 2–3 当场沉淀，配好工具并掌握业务场景提示框架</p></div>
        <div class="sub-card"><span class="code">核心载体</span><h3>个人 AI 工作台与专属助手</h3><p>Step 4–5 整合常用资料、工具与助手，形成可独立调用的个人工作系统</p></div>
        <div class="sub-card"><span class="code">结项延伸</span><h3>学习成果复盘 + 企业初步建议</h3><p>客观评估掌握情况，共同梳理企业内部后续 AI 应用方向</p></div>
      </div>
    </section>

    <section id="plan" class="panel">
      <h2>《个人AI应用需求分析及专属学习方案》包含什么</h2>
      <p class="panel-lead">在 60–120 分钟深度需求访谈完成后定制输出，作为后续 4 次上门与 2 次线上辅导的共同路线图</p>
      <ul class="kv-list">
        <li><b>01 · 个人基础与目标</b>访谈确认的起点水平、30 天期望目标与可投入练习时间</li>
        <li><b>02 · 模块比重与优先场景</b>明确重点学哪些模块，共同筛选 1–2 个最值得优先解决的真实应用场景</li>
        <li><b>03 · 工具与助手规划</b>建议配置的 AI 工具组合、专属 AI 助手用途与配套知识资料范围</li>
        <li><b>04 · 30 天排期与风险边界</b>4 次上门、2 次线上与复盘的大致窗口，以及数据脱敏与人工核验要求</li>
      </ul>
      <div class="callout">交付时间与形式：<span class="todo">【待确认】</span> 个工作日内交付（电子版/纸质打印形式：<span class="todo">【待确认】</span>）。</div>
    </section>

    <section id="biz-plan" class="panel">
      <h2>企业 AI 应用初步建议：先判断优先级，再谈大投入</h2>
      <p class="panel-lead">不是一份动辄几十万的 IT 建设标书，而是一份帮您做正确优先级判断的经营参考建议</p>
      <div class="grid-2">
        <div v-for="p in priorities" :key="p.tag" class="sub-card"><span class="tag-gold">{{ p.tag }}</span><h3 style="margin-top:12px">{{ p.title }}</h3><p>{{ p.desc }}</p></div>
      </div>
      <h3 style="font-size:18px;margin:26px 0 12px">核心内容</h3>
      <ul class="kv-list">
        <li><b>候选场景方向</b>结合访谈与 Step 5 共创反馈，梳理内部岗位/部门中值得关注的候选 AI 场景</li>
        <li><b>优先级建议</b>按业务价值、实施准备度、数据可得性与协作成本进行排序</li>
        <li><b>前置条件提醒</b>标明哪些场景缺数据负责人、缺流程标准，需要先补管理基本功</li>
        <li><b>边界说明</b>初步方向建议不等于详细 IT 开发蓝图，软件定制与开发需另行立项调研</li>
      </ul>
    </section>

    <section id="review" class="panel">
      <h2>学习成果复盘（附复盘记录）</h2>
      <p class="panel-lead">先问行为，再问感受——看您真的用起来没有，而不只是当场说「老师讲得好」</p>
      <div class="table-scroll">
        <table class="gold-table">
          <thead><tr><th>复盘维度</th><th>具体复盘问题</th></tr></thead>
          <tbody>
            <tr v-for="r in REVIEW_DIMENSIONS" :key="r.name"><td><strong>{{ r.name }}</strong></td><td>{{ r.question }}</td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:12.5px;color:var(--text-muted);margin-top:12px">复盘时长：<span class="todo">【待确认】</span>；复盘后形成 1 份复盘记录供您留存</p>
    </section>

    <section id="accept" class="panel">
      <h2>结项验收清单（互动自测）</h2>
      <p class="panel-lead">您也可以把这份清单当作判断这 1 个月值不值的标准</p>
      <div class="check-box">
        <div class="check-head"><span>结项标准模拟自测</span><b class="mono">{{ doneCount }} / {{ ACCEPTANCE_CHECKLIST.length }}（{{ percent }}%）</b></div>
        <div class="check-bar"><div class="check-bar-fill" :style="{ transform: `scaleX(${percent / 100})` }"></div></div>
      </div>
      <button
        v-for="(item, idx) in ACCEPTANCE_CHECKLIST"
        :key="item"
        type="button"
        class="check-item"
        :class="{ 'is-done': isChecked(idx) }"
        :aria-pressed="isChecked(idx)"
        @click="toggle(idx)"
      >
        <span class="check-box-ui"><GoldIcon v-if="isChecked(idx)" name="check" :size="14" /></span>
        <span>{{ item }}</span>
      </button>
    </section>

    <PrevNext :prev="{ href: 'assistant.html', label: '专属 AI 助手与工作台' }" :next="{ href: 'index.html#pricing', label: '价格方案与报名' }" />
  </DetailShell>
</template>

<style scoped>
.check-head {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--gold-200);
  margin-bottom: 12px;
}
</style>
