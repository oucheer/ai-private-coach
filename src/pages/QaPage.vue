<script setup lang="ts">
import { computed } from 'vue'
import { useClipboard } from '../composables/useClipboard'
import DetailShell from '../components/DetailShell.vue'
import GoldIcon from '../components/GoldIcon.vue'
import PrevNext from '../components/PrevNext.vue'

const toc = [
  { id: 'scope-service', label: '90 天五项陪跑内容' },
  { id: 'boundary', label: '答疑边界说明' },
  { id: 'params', label: '量化服务参数' },
]

const fiveServices = [
  { title: '已学内容及操作问题答疑', desc: '围绕课程已讲过的认知、工具配置与实操方法解答追问' },
  { title: '专属AI助手使用指导', desc: '帮助您在日常调用专属 AI 助手时理顺角色规则与使用方式' },
  { title: '已有工作流程的使用建议', desc: '针对已经跑通的工作流程，给出巩固与迭代建议' },
  { title: 'AI重要技术及产品更新资讯', desc: '筛选真正值得您关注的技术与产品动态，省去自己天天刷资讯的时间' },
  { title: '值得关注的新工具与应用案例分享', desc: '分享与您业务方向相关的新工具玩法与参考案例' },
]

const inScope = [
  '已学模块中具体概念或工具用法的追问',
  '已跑通的个性化应用场景在实操中遇到的问题',
  '已搭建的专属 AI 助手使用与简单规则调整',
  '您新任务能否套用已学场景方法的思路点拨',
]

const outScope = [
  '替您长期撰写日常公文、报表、营销内容的代做服务',
  '新开发软件系统、接口对接、ERP/CRM 技术改造咨询',
  '未经沟通的大体量全新项目从零搭建（建议另行立项）',
  '涉及违规自动加人、非官方私人微信机器人配置等问题',
  '要求代替企业法务、财务等专业人士出具正式意见',
]

const questionTemplate = computed(() => '【陪跑提问模板】\n1. 我正在做的场景/任务：\n2. 我输入给 AI 的材料与提示词：\n3. AI 给我的结果（哪里不满意）：\n4. 我期望达到的标准：')
const { toastMessage, copyText } = useClipboard()
</script>

<template>
  <DetailShell
    page-key="qa"
    crumb="90天陪跑服务"
    eyebrow="STEP 7 · 课后延续"
    title="90 天陪跑服务"
    lead="90 天陪跑（自服务启动日起算，含前 30 天集中服务期）：课堂结束不是应用中断，在约定的时间与范围内持续有人可问。"
    :chips="['90 天陪伴期', '含前 30 天集中服务', '资讯与新工具分享']"
    ghost="90"
    :toc="toc"
  >
    <section id="scope-service" class="panel">
      <h2>90 天陪跑包含的 5 项内容</h2>
      <p class="panel-lead">按课程 Step 7 约定，围绕「已学内容、助手使用、工作流程与前沿更新」持续陪跑</p>
      <div class="grid-3">
        <div v-for="(s, idx) in fiveServices" :key="s.title" class="sub-card">
          <span class="code">0{{ idx + 1 }}</span>
          <h3 style="font-size:17px">{{ s.title }}</h3>
          <p>{{ s.desc }}</p>
        </div>
      </div>
    </section>

    <section id="boundary" class="panel">
      <h2>答疑边界先说清：范围内认真答，范围外坦诚说</h2>
      <p class="panel-lead">清晰的边界才能让 90 天陪跑真正专注在「教会您用」，避免把教学服务变成无限期代运营</p>
      <div class="grid-2">
        <div class="scope-card ok">
          <h3>✓ 服务范围内</h3>
          <ul><li v-for="i in inScope" :key="i">{{ i }}</li></ul>
        </div>
        <div class="scope-card out">
          <h3>— 范围外事项</h3>
          <ul><li v-for="o in outScope" :key="o">{{ o }}</li></ul>
        </div>
      </div>

      <div class="callout template-box">
        <div class="tb-head">
          <b>高质量提问模板（一次说清问题，少来回三轮）</b>
          <button type="button" class="btn btn-outline btn-sm no-print" @click="copyText(questionTemplate, '提问模板已复制')">
            <GoldIcon name="copy" :size="13" /> 复制模板
          </button>
        </div>
        <pre>{{ questionTemplate }}</pre>
      </div>
    </section>

    <section id="params" class="panel">
      <h2>日常答疑量化参数</h2>
      <p class="panel-lead">未明确的时效项统一以书面服务确认单为准，不口头随意承诺</p>
      <div class="table-scroll">
        <table class="gold-table">
          <thead><tr><th>服务参数</th><th>标准</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><strong>陪跑服务期</strong></td><td>90 天（含前 30 天集中教学期）</td><td>自服务启动日起算：前 30 天为集中教学期，第 31—90 天持续陪跑答疑。具体起止日期写入服务确认单（<span class="todo">【待确认】</span>）。</td></tr>
            <tr><td><strong>约定服务时段</strong></td><td><span class="todo">【待确认】</span></td><td>明确工作日/周末的可答疑时间段，避免非约定时段等待预期不一致</td></tr>
            <tr><td><strong>首次响应时限</strong></td><td><span class="todo">【待确认】</span></td><td>服务时段内首次回复的时间承诺，以及复杂问题的答复方式说明</td></tr>
            <tr><td><strong>答疑渠道</strong></td><td><span class="todo">【待确认】</span></td><td>专属沟通群或一对一私聊渠道</td></tr>
            <tr><td><strong>复杂问题处理</strong></td><td>文字梳理 + 必要时协调线上讲解</td><td>先用截图/录屏呈现问题；需要系统演示的，结合线上专项辅导机制协调</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <PrevNext :prev="{ href: 'online.html', label: '线上专项辅导（2 次 × 60 分钟）' }" :next="{ href: 'scenarios.html', label: '个性化应用场景库' }" />

    <Transition name="toast-pop">
      <div v-if="toastMessage" class="toast" role="status">{{ toastMessage }}</div>
    </Transition>
  </DetailShell>
</template>

<style scoped>
.scope-card {
  padding: 24px;
  border-radius: 12px;
  border: 1px solid var(--gold-line);
}

.scope-card.ok {
  background: rgba(198, 161, 91, 0.06);
  border-color: var(--gold-line-strong);
}

.scope-card.out {
  background: rgba(255, 255, 255, 0.018);
}

.scope-card h3 {
  font-family: var(--font-sans);
  font-size: 16px;
  color: var(--gold-200);
  margin-bottom: 14px;
}

.scope-card.out h3 {
  color: var(--text-muted);
}

.scope-card ul {
  margin: 0;
  padding-left: 18px;
  font-size: 13.5px;
  line-height: 1.9;
  color: var(--text-body);
}

.tb-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.template-box pre {
  margin: 0;
  white-space: pre-wrap;
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1.8;
  color: var(--gold-200);
}

.toast {
  position: fixed;
  left: 50%;
  bottom: 34px;
  z-index: 3000;
  transform: translateX(-50%);
  padding: 12px 22px;
  border-radius: 999px;
  background: #1d1911;
  border: 1px solid var(--gold-400);
  color: var(--gold-200);
  font-size: 13.5px;
  white-space: nowrap;
}
</style>
