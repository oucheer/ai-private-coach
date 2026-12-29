<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { CLASS_RHYTHM, ONSITE_SESSIONS } from '../data/library'
import DetailShell from '../components/DetailShell.vue'
import PrevNext from '../components/PrevNext.vue'

const toc = [
  { id: 'sessions', label: '四次上门主线' },
  { id: 'rhythm', label: '120 分钟课堂节奏' },
  { id: 'scenes', label: '场景打磨与验收' },
  { id: 'prepare', label: '上门当天准备' },
]

const activeId = shallowRef(ONSITE_SESSIONS[0].id)
const activeSession = computed(() => ONSITE_SESSIONS.find((s) => s.id === activeId.value) || ONSITE_SESSIONS[0])
</script>

<template>
  <DetailShell
    page-key="onsite"
    crumb="上门一对一教学"
    eyebrow="STEP 2–5 · 核心实操"
    title="上门一对一教学"
    lead="4 次、每次 120 分钟，在您的办公现场用真实业务材料手把手教学——教练示范后由您亲手操作，重点是您独立做会。"
    :chips="['4 次上门', '每次 120 分钟', '合计 8 小时面对面实操']"
    ghost="4X"
    :toc="toc"
  >
    <section id="sessions" class="panel">
      <h2>4 次上门教学主线（与首页 Step 2–5 对应）</h2>
      <p class="panel-lead">建议顺序如下；深度需求访谈后，我们会根据您的行业与目标调整模块比重与具体顺序，不机械照表执行</p>
      <div class="visit-tabs" role="tablist" aria-label="四次上门教学">
        <button
          v-for="s in ONSITE_SESSIONS"
          :key="s.id"
          type="button"
          role="tab"
          :aria-selected="activeId === s.id"
          :class="{ 'is-active': activeId === s.id }"
          @click="activeId = s.id"
        >{{ s.visit }}</button>
      </div>
      <Transition name="fade-swap" mode="out-in">
        <div :key="activeSession.id" class="visit-detail">
          <span class="tag-gold">{{ activeSession.visit }} · 120 分钟</span>
          <h3>{{ activeSession.title }}</h3>
          <p class="visit-sub">{{ activeSession.subtitle }}</p>
          <h4>本次教学重点</h4>
          <ul class="kv-list"><li v-for="p in activeSession.points" :key="p">{{ p }}</li></ul>
          <div class="callout"><b>现场实操任务：</b>{{ activeSession.practice }}</div>
          <div class="visit-outcome"><span>本次当场产出</span><b>{{ activeSession.output }}</b></div>
        </div>
      </Transition>
    </section>

    <section id="rhythm" class="panel">
      <h2>每次 120 分钟怎么用：标准课堂节奏</h2>
      <p class="panel-lead">确保您有足够的时间亲手做，而不是听教练讲完 2 小时</p>
      <div class="table-scroll">
        <table class="gold-table">
          <thead><tr><th>时间分配</th><th>教学环节</th><th>您和教练分别做什么</th></tr></thead>
          <tbody>
            <tr v-for="r in CLASS_RHYTHM" :key="r.time">
              <td><strong class="mono">{{ r.time }}</strong></td>
              <td><strong>{{ r.title }}</strong></td>
              <td>{{ r.desc }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="scenes" class="panel">
      <h2>上门教学与个性化场景的关系</h2>
      <p class="panel-lead">4 次上门是「练场景」的主阵地：围绕访谈收敛的 1–2 个核心场景做深做透，再逐步扩展到更多高频场景</p>
      <div class="grid-3">
        <div class="sub-card"><span class="code">现场带走</span><h3>场景操作模板</h3><p>每个场景沉淀输入材料要求、操作步骤、提示词框架与核验点</p></div>
        <div class="sub-card"><span class="code">当场验收</span><h3>换料独立重做</h3><p>教练给出一份新材料，您能独立跑通并发现需要人工修正的地方</p></div>
        <div class="sub-card"><span class="code">进度追踪</span><h3>学习进度记录</h3><p>记录每次已完成的场景、待解决的问题与下一步练习重点</p></div>
      </div>
    </section>

    <section id="prepare" class="panel">
      <h2>上门当天的环境与材料建议</h2>
      <p class="panel-lead">提前准备以下事项，让 120 分钟都花在有效练习上</p>
      <div class="grid-2">
        <div class="sub-card"><h3>设备与网络</h3><p>您日常使用的电脑（建议携带，操作习惯与您平时一致）、电源与稳定网络</p></div>
        <div class="sub-card"><h3>脱敏材料</h3><p>2—3 份与本次主题相关的真实材料，提前隐去客户姓名、电话、金额等敏感字段</p></div>
        <div class="sub-card"><h3>账号登录</h3><p>若课堂使用特定 AI 平台，提前完成账号登录与额度检查（账号费用承担：<span class="todo">【待确认】</span>）。</p></div>
        <div class="sub-card"><h3>边界说明</h3><p>上门时间用于一对一教学与答疑，不包含替您批量代做公司日常行政工作</p></div>
      </div>
    </section>

    <PrevNext :prev="{ href: 'interview.html', label: '深度需求访谈（60–120 分钟）' }" :next="{ href: 'online.html', label: '线上专项辅导（2 次 × 60 分钟）' }" />
  </DetailShell>
</template>

<style scoped>
.visit-tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

.visit-tabs button {
  padding: 13px 10px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(198, 161, 91, 0.16);
  border-radius: 10px;
  color: var(--text-body);
  font-size: 13.5px;
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;
}

.visit-tabs button.is-active {
  background: rgba(198, 161, 91, 0.16);
  border-color: var(--gold-400);
  color: var(--gold-200);
}

.visit-detail {
  padding: 26px;
  background: rgba(32, 30, 28, 0.75);
  border: 1px solid rgba(198, 161, 91, 0.14);
  border-radius: 14px;
}

.visit-detail h3 {
  font-size: 26px;
  margin: 14px 0 8px;
}

.visit-sub {
  font-size: 14px;
  color: var(--text-muted);
}

.visit-detail h4 {
  font-size: 16px;
  margin: 22px 0 12px;
}

.visit-outcome {
  margin-top: 18px;
  padding: 18px 20px;
  background: rgba(198, 161, 91, 0.1);
  border: 1px solid var(--gold-line-strong);
  border-radius: 10px;
}

.visit-outcome span {
  display: block;
  font-size: 12px;
  color: var(--gold-400);
  margin-bottom: 4px;
}

.visit-outcome b {
  color: var(--text-main);
  font-size: 15px;
}

@media (max-width: 680px) {
  .visit-tabs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .visit-detail {
    padding: 18px;
  }
}
</style>
