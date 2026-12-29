<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { INTERVIEW_CHECKLIST, INTERVIEW_TOPICS } from '../data/library'
import { useChecklist } from '../composables/useChecklist'
import { useClipboard } from '../composables/useClipboard'
import DetailShell from '../components/DetailShell.vue'
import GoldIcon from '../components/GoldIcon.vue'
import PrevNext from '../components/PrevNext.vue'

const toc = [
  { id: 'why', label: '访谈价值' },
  { id: 'topics', label: '6 大主题 18 个问题' },
  { id: 'extend', label: '话题拓展方法' },
  { id: 'prepare', label: '访谈准备清单' },
  { id: 'output', label: '访谈后产出' },
]

const allOpen = shallowRef(true)
const openState = shallowRef<Record<string, boolean>>(Object.fromEntries(INTERVIEW_TOPICS.map((t) => [t.id, true])))
const { doneCount, percent, toggle, isChecked } = useChecklist('ic-interview-prep-v2', INTERVIEW_CHECKLIST)
const { toastMessage, copyText } = useClipboard()

const totalQuestions = computed(() => INTERVIEW_TOPICS.reduce((sum, t) => sum + t.questions.length, 0))
const checklistParts = INTERVIEW_CHECKLIST.map((text) => {
  const [before, after = ''] = text.split('【待确认】')
  return { text, before, after, hasTodo: text.includes('【待确认】') }
})

function toggleTopic(id: string) {
  openState.value = { ...openState.value, [id]: !openState.value[id] }
}

function toggleAll() {
  const next = !allOpen.value
  allOpen.value = next
  openState.value = Object.fromEntries(INTERVIEW_TOPICS.map((t) => [t.id, next]))
}

const allQuestionsText = computed(() =>
  INTERVIEW_TOPICS.map((t) => {
    const qs = t.questions.map((q) => `${q.code} ${q.text}\n（了解目的：${q.why}）`).join('\n')
    return `主题 ${t.letter} · ${t.title}\n${qs}`
  }).join('\n\n'),
)
</script>

<template>
  <DetailShell
    page-key="interview"
    crumb="深度需求访谈"
    eyebrow="STEP 1 · 课程起点"
    title="深度需求访谈"
    lead="60–120 分钟，聚焦您最关心的事：先把行业方向、经营情况、工作习惯与 AI 基础聊透，共同筛选最值得优先解决的 1–2 个真实应用场景。"
    :chips="['1 次 · 60–120 分钟', '一对一定制起点', '产出专属学习方案']"
    ghost="01"
    :toc="toc"
  >
    <section id="why" class="panel">
      <h2>为什么要把深度需求访谈单独作为第一步？</h2>
      <p class="panel-lead">同样是学 AI，有人从写文案起步，有人从行业研究起步。访谈的作用就是先找准您的主战场，避免后续上门都在练您用不上的东西</p>
      <div class="grid-3">
        <div class="sub-card"><h3>不听通用答案</h3><p>不问「您想学什么功能」，而是问「您上次为了搞清这件事费了多少事」</p></div>
        <div class="sub-card"><h3>找高频场景</h3><p>优先挑一个月里反复发生、又占您精力的事，先收敛 1–2 个核心突破场景</p></div>
        <div class="sub-card"><h3>定验收标准</h3><p>在开始前说清您想要的产出长什么样，后面的练习才有标尺</p></div>
      </div>
    </section>

    <section id="topics" class="panel">
      <div class="panel-head-row">
        <div>
          <h2>6 大访谈主题与 {{ totalQuestions }} 个核心问题</h2>
          <p class="panel-lead" style="margin-bottom:0">访谈会根据您的回答自然追问，不做生硬问卷，也无需逐条问完</p>
        </div>
        <div class="head-btns no-print">
          <button type="button" class="btn btn-ghost btn-sm" @click="toggleAll">{{ allOpen ? '全部收起' : '全部展开' }}</button>
          <button type="button" class="btn btn-outline btn-sm" @click="copyText(allQuestionsText, '18 个访谈参考问题已复制')">
            <GoldIcon name="copy" :size="14" /> 复制问题库
          </button>
        </div>
      </div>

      <div class="topic-list" style="margin-top:24px">
        <div v-for="topic in INTERVIEW_TOPICS" :key="topic.id" class="topic-card">
          <button type="button" class="topic-btn" :aria-expanded="openState[topic.id]" @click="toggleTopic(topic.id)">
            <span class="topic-title">主题 {{ topic.letter }} · {{ topic.title }}</span>
            <span class="topic-sign">{{ openState[topic.id] ? '−' : '+' }}</span>
          </button>
          <div v-if="openState[topic.id]" class="topic-body">
            <p class="topic-intro">{{ topic.intro }}</p>
            <div v-for="q in topic.questions" :key="q.code" class="q-item">
              <span class="q-code mono">{{ q.code }}</span>
              <div>
                <p class="q-text">{{ q.text }}</p>
                <span class="q-why">了解目的：{{ q.why }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="extend" class="panel">
      <h2>把一句「我想提高效率」问出可训练的场景</h2>
      <p class="panel-lead">访谈中我们会使用三种追问技巧，帮助您把模糊需求变成具体任务</p>
      <div class="grid-3">
        <div class="sub-card"><span class="code">追问法 01</span><h3>还原最近一次</h3><p>不聊「平时大概怎样」，只问「上一次发生是什么时候？第一步打开什么文件？最后卡在哪？」</p></div>
        <div class="sub-card"><span class="code">追问法 02</span><h3>拆解任务四要素</h3><p>这件事多久发生一次？每次花多久？输入材料是什么？什么样的结果算合格？</p></div>
        <div class="sub-card"><span class="code">追问法 03</span><h3>追问错误代价</h3><p>这件事如果 AI 答错，损失有多大？需不需要保留人工复核？哪些环节绝对不能自动执行？</p></div>
      </div>
    </section>

    <section id="prepare" class="panel">
      <h2>访谈前准备清单</h2>
      <p class="panel-lead">材料不需要多精美，越接近您真实的工作状态越有用。点击勾选可自测准备进度（自动保存在本机）</p>
      <div class="check-box">
        <div class="check-head"><span>访谈准备完成度</span><b class="mono">{{ doneCount }} / {{ INTERVIEW_CHECKLIST.length }}（{{ percent }}%）</b></div>
        <div class="check-bar"><div class="check-bar-fill" :style="{ transform: `scaleX(${percent / 100})` }"></div></div>
      </div>
      <button
        v-for="(item, idx) in checklistParts"
        :key="item.text"
        type="button"
        class="check-item"
        :class="{ 'is-done': isChecked(idx) }"
        :aria-pressed="isChecked(idx)"
        @click="toggle(idx)"
      >
        <span class="check-box-ui"><GoldIcon v-if="isChecked(idx)" name="check" :size="14" /></span>
        <span>{{ item.before }}<span v-if="item.hasTodo" class="todo">【待确认】</span>{{ item.after }}</span>
      </button>
    </section>

    <section id="output" class="panel">
      <h2>访谈结束后，您会得到什么？</h2>
      <p class="panel-lead">访谈不是闲聊，结论会直接写进《个人AI应用需求分析及专属学习方案》</p>
      <ul class="kv-list">
        <li><b>个人起点画像</b>您当前的 AI 认知基础、常用工具与操作习惯结论</li>
        <li><b>优先场景清单</b>先共同筛选 1–2 个最值得优先解决的核心场景，并逐步扩展至 3–5 个可复用场景池</li>
        <li><b>专属 AI 助手方向</b>明确哪些场景适合做成长期可调用的 AI 助手，哪些用轻量提示模板即可</li>
        <li><b>风险边界清单</b>写明哪些数据不可上传、哪些结论必须人工复核</li>
      </ul>
    </section>

    <PrevNext :prev="{ href: 'index.html#method', label: '返回课程安排' }" :next="{ href: 'onsite.html', label: '上门一对一教学（4 次 × 120 分钟）' }" />

    <Transition name="toast-pop">
      <div v-if="toastMessage" class="toast" role="status">{{ toastMessage }}</div>
    </Transition>
  </DetailShell>
</template>

<style scoped>
.panel-head-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
}

.head-btns {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.topic-card {
  border: 1px solid var(--gold-line);
  border-radius: 10px;
  margin-bottom: 12px;
  overflow: hidden;
}

.topic-btn {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 20px;
  background: rgba(198, 161, 91, 0.06);
  border: 0;
  color: var(--text-main);
  text-align: left;
}

.topic-title {
  font-family: var(--font-serif);
  font-size: 17px;
  font-weight: 600;
}

.topic-sign {
  font-size: 22px;
  color: var(--gold-400);
}

.topic-body {
  padding: 16px 20px 20px;
}

.topic-intro {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 14px;
}

.q-item {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 12px;
  padding: 14px 0;
  border-top: 1px solid rgba(198, 161, 91, 0.12);
}

.q-code {
  font-size: 12px;
  color: var(--gold-400);
  padding-top: 3px;
}

.q-text {
  font-size: 14.5px;
  font-weight: 500;
  color: var(--text-main);
}

.q-why {
  display: block;
  margin-top: 5px;
  font-size: 12.5px;
  color: var(--text-muted);
}

.check-head {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--gold-200);
  margin-bottom: 12px;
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
