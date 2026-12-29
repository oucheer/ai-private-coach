<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { COACHES, COURSE_STEPS } from '../../data/home'
import GoldIcon from '../GoldIcon.vue'

const phases = [
  { label: '深度访谈定方案', detail: '用 60–120 分钟把行业背景、经营情况、工作习惯与 AI 基础聊透，共同筛选 1–2 个优先应用场景，形成专属学习方案。' },
  { label: '上门一 · 认知与工具', detail: '完成第一次上门教学（120 分钟）：认识前沿模型能力差异，配好适合您的工具，掌握人机沟通与结果核验。' },
  { label: '上门二 · 场景实操', detail: '用您的真实业务材料做第二次上门实操（120 分钟）；同步穿插第一次线上专项辅导，纠偏独立练习卡点。' },
  { label: '上门三 · 助手搭建', detail: '第三次上门（120 分钟）整理个人或企业知识资料，配置专属 AI 助手的角色、规则与输出标准，并完成第二次线上辅导。' },
  { label: '上门四 · 独立验收', detail: '第四次上门（120 分钟）完善 AI 工作台，由您独立完成任务，完成学习成果复盘并梳理企业内部后续 AI 应用方向。' },
]

const activePhase = shallowRef(0)
const currentPhase = computed(() => phases[activePhase.value])
</script>

<template>
  <section id="method" class="section method-section">
    <div class="container">

      <div class="sub-block time-block">
        <div class="time-head">
          <div>
            <h2 class="section-title">实现这一切，只需 1 个月</h2>
            <p class="section-lead">无需提前学习编程，无需自行研究大量工具。我们的 AI 私人教练将根据您的实际情况，陪您完成从认知、操作到独立应用的全过程。</p>
          </div>
          <div class="month-stamp" aria-hidden="true">
            <span class="mono">30</span>
            <small>DAYS</small>
          </div>
        </div>

        <div class="phase-track" role="tablist" aria-label="30 天阶段进度">
          <button
            v-for="(p, idx) in phases"
            :key="p.label"
            type="button"
            role="tab"
            :aria-selected="activePhase === idx"
            class="phase-node"
            :class="{ 'is-active': activePhase === idx }"
            @click="activePhase = idx"
          >
            <strong>{{ p.label }}</strong>
            <span class="pn-arrow"><GoldIcon name="arrow" :size="18" /></span>
          </button>
        </div>

        <Transition name="fade-swap" mode="out-in">
          <div :key="activePhase" class="phase-detail">
            <p><b>{{ currentPhase.label }}：</b>{{ currentPhase.detail }}</p>
          </div>
        </Transition>

        <div class="follow-bar">
          <div class="fb-left">
            <span class="mono">+90 DAYS</span>
            <b>30 天集中教学之后，再延续 90 天陪跑服务</b>
          </div>
          <span class="fb-note">课堂结束不是终点，使用习惯与 AI 更新都有人接着带您走</span>
        </div>
      </div>

      <!-- 5-2 团队 -->
      <div class="sub-block team-block hairline-top">
        <span class="sub-code mono">5-2　团队</span>
        <h2 class="section-title">因为我们是一支既懂技术也懂商业的团队</h2>
        <p class="section-lead">AI技术导师 × 商业应用导师：一位把技术讲明白、带您亲手做通，一位帮您把场景对准真实生意。</p>

        <div class="coach-grid">
          <article v-for="coach in COACHES" :key="coach.id" v-reveal v-spotlight class="coach-card gold-card gold-card--hover">
            <div class="coach-top">
              <div class="avatar-monogram" aria-hidden="true">
                <svg viewBox="0 0 80 80" width="76" height="76">
                  <rect x="14" y="14" width="52" height="52" transform="rotate(45 40 40)" fill="rgba(198,161,91,0.06)" stroke="rgba(198,161,91,0.45)" stroke-width="1" />
                  <text x="40" y="45" text-anchor="middle" fill="#E8CD92" font-size="19" font-family="monospace">{{ coach.monogram }}</text>
                </svg>
              </div>
              <div>
                <span class="tag-gold">{{ coach.roleTitle }}</span>
                <h3 class="coach-name">{{ coach.name }}</h3>
              </div>
            </div>
            <p class="coach-tagline">{{ coach.tagline }}</p>
            <ul class="coach-list">
              <li v-for="h in coach.highlights" :key="h"><GoldIcon name="check" :size="15" /><span>{{ h }}</span></li>
            </ul>
          </article>
        </div>
      </div>

      <!-- 课程安排 -->
      <div class="sub-block course-block hairline-top">
        <h2 class="section-title">我们将手把手带您打造您的专属AI工作台</h2>
        <p class="section-lead">1 次深度访谈 + 4 次上门教学 + 2 次线上专项辅导 + 90 天陪跑服务，每一步都有明确的学习动作与阶段成果。</p>

        <ol class="step-list">
          <li v-for="item in COURSE_STEPS" :key="item.step" class="step-card gold-card" :class="{ 'is-highlight': item.step === 1 || item.step === 7 }">
            <div class="step-rail">
              <span class="step-num mono">0{{ item.step }}</span>
              <span class="step-connector" aria-hidden="true"></span>
            </div>
            <div class="step-main">
              <div class="step-meta-row">
                <span class="tag-gold">{{ item.code }}</span>
                <span class="step-meta">{{ item.meta }}</span>
              </div>
              <h3>{{ item.title }}</h3>
              <p v-if="item.description" class="step-desc">{{ item.description }}</p>
              <ul v-if="item.bullets.length" class="step-bullets">
                <li v-for="b in item.bullets" :key="b">{{ b }}</li>
              </ul>

              <div v-if="item.outcome" class="step-outcome">
                <span>阶段成果</span>
                <b>{{ item.outcome }}</b>
              </div>

              <a v-if="item.link" :href="item.link.href" class="text-link step-link">
                {{ item.link.label }} <GoldIcon name="arrow" :size="14" />
              </a>
            </div>
          </li>
        </ol>

      </div>
    </div>
  </section>
</template>

<style scoped>
.method-section {
  background: var(--bg-void);
  scroll-margin-top: calc(var(--header-h) + 12px);
}

.sub-block {
  margin-top: 64px;
}

.sub-block:first-of-type {
  margin-top: 0;
}

.hairline-top {
  padding-top: 84px;
}

.sub-code {
  display: block;
  font-size: 13px;
  color: var(--gold-400);
  letter-spacing: 0.08em;
  margin-bottom: 14px;
}

.time-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;
}

.month-stamp {
  flex-shrink: 0;
  width: 132px;
  height: 132px;
  border: 1px solid var(--gold-line-strong);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle, rgba(198, 161, 91, 0.12), transparent 72%);
}

.month-stamp span {
  font-size: 48px;
  font-weight: 700;
  color: var(--gold-200);
  line-height: 1;
}

.month-stamp small {
  margin-top: 6px;
  font-size: 11px;
  letter-spacing: 0.2em;
  color: var(--gold-500);
}

.phase-track {
  margin-top: 44px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}

.phase-node {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  text-align: left;
  padding: 24px 28px;
  background: rgba(20, 19, 16, 0.8);
  border: 1px solid var(--gold-line);
  border-radius: 12px;
  color: var(--text-body);
  transition: border-color 0.2s, background-color 0.2s, transform 0.2s ease;
}

.phase-node:hover,
.phase-node.is-active {
  border-color: var(--gold-400);
  background: linear-gradient(120deg, rgba(198, 161, 91, 0.18), rgba(20, 18, 14, 0.95));
}

.phase-node strong {
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 600;
  color: var(--text-main);
}

.pn-arrow {
  flex-shrink: 0;
  display: inline-flex;
  color: var(--gold-400);
  transition: transform 0.2s ease;
}

.phase-node:hover .pn-arrow,
.phase-node.is-active .pn-arrow {
  transform: translateX(4px);
  color: var(--gold-200);
}

.phase-detail {
  margin-top: 26px;
  display: flex;
  align-items: baseline;
  gap: 22px;
  padding: 20px 24px;
  background: linear-gradient(90deg, rgba(198, 161, 91, 0.12), rgba(198, 161, 91, 0.03));
  border-left: 2px solid var(--gold-400);
}

.phase-detail p {
  font-size: 15px;
  color: var(--text-body);
}

.phase-detail b {
  color: var(--text-main);
}

.follow-bar {
  margin-top: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 20px 24px;
  background: rgba(198, 161, 91, 0.14);
  border: 1px solid var(--gold-line-strong);
  border-radius: 14px;
}

.fb-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.fb-left span {
  font-size: 12px;
  color: var(--gold-300);
  letter-spacing: 0.08em;
}

.fb-left b {
  font-size: 15px;
  color: var(--text-main);
}

.fb-note {
  font-size: 12.5px;
  color: var(--gold-200);
}

/* 团队卡 */
.coach-grid {
  margin-top: 40px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.coach-card {
  padding: 30px 28px;
}

.coach-top {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 20px;
}

.coach-name {
  margin-top: 10px;
  font-size: 28px;
}

.coach-tagline {
  font-size: 14px;
  line-height: 1.8;
  color: var(--gold-200);
  min-height: 50px;
  margin-bottom: 20px;
}

.coach-list {
  list-style: none;
  margin: 0;
  padding: 20px 0 0;
  border-top: 1px solid rgba(198, 161, 91, 0.16);
  display: grid;
  gap: 11px;
}

.coach-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13.5px;
  color: var(--text-body);
}

.coach-list svg {
  flex-shrink: 0;
  margin-top: 5px;
  color: var(--gold-400);
}

/* Step 课程卡 */
.step-list {
  list-style: none;
  margin: 42px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.step-card {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  padding: 28px 28px 26px 20px;
}

.step-card.is-highlight {
  border-color: var(--gold-line-strong);
  background: linear-gradient(155deg, rgba(198, 161, 91, 0.1), rgba(15, 15, 16, 0.96) 45%);
}

.step-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.step-num {
  font-size: 24px;
  font-weight: 700;
  color: var(--gold-400);
}

.step-connector {
  flex: 1;
  width: 1px;
  margin-top: 12px;
  background: linear-gradient(180deg, var(--gold-line-strong), transparent);
}

.step-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.step-meta {
  font-size: 13px;
  color: var(--gold-300);
}

.step-main h3 {
  font-size: 24px;
  margin-bottom: 12px;
}

.step-desc {
  font-size: 14.5px;
  color: var(--text-body);
  margin-bottom: 14px;
}

.step-bullets {
  list-style: none;
  padding: 0;
  margin: 0 0 20px;
  display: grid;
  gap: 8px;
}

.step-bullets li {
  position: relative;
  padding-left: 16px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--text-body);
}

.step-bullets li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 11px;
  width: 5px;
  height: 5px;
  background: var(--gold-500);
  transform: rotate(45deg);
}

.step-outcome {
  padding: 14px 16px;
  background: rgba(198, 161, 91, 0.08);
  border: 1px solid rgba(198, 161, 91, 0.2);
  border-radius: 10px;
}

.step-outcome span {
  display: block;
  font-size: 11px;
  color: var(--gold-400);
  letter-spacing: 0.08em;
  margin-bottom: 4px;
}

.step-outcome b {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main);
  line-height: 1.65;
}

.step-link {
  margin-top: 16px;
}

/* 课堂节奏与能力模块 */
@media (max-width: 1024px) {
  .coach-grid {
    grid-template-columns: 1fr;
  }
  .coach-tagline {
    min-height: 0;
  }
  .step-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .hairline-top {
    padding-top: 60px;
  }
  .month-stamp {
    display: none;
  }

  .fb-left {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  .step-card {
    grid-template-columns: 34px minmax(0, 1fr);
    padding: 22px 18px 22px 12px;
  }
  .step-num {
    font-size: 18px;
  }
}
</style>
