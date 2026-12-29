<script setup lang="ts">
import { COACHES, COURSE_STEPS } from '../../data/home'
import GoldIcon from '../GoldIcon.vue'
</script>

<template>
  <section id="method" class="section method-section">
    <div class="container">

      <div class="sub-block time-block">
        <div class="time-head">
          <div>
            <h2 class="section-title">实现这一切，只需 1 个月</h2>
            <p class="section-lead">无需提前学习编程，无需自行研究大量工具。我们的 AI 私人教练将根据您的实际情况，陪您完成从认知、操作到独立应用的全过程</p>
          </div>
          <div class="month-stamp" aria-hidden="true">
            <span class="mono">1</span>
            <small>MONTH</small>
          </div>
        </div>

      </div>

      <!-- 团队 -->
      <div class="sub-block team-block hairline-top">
        <h2 class="section-title">因为我们是一支既懂技术也懂商业的团队</h2>
        <p class="section-lead">AI技术导师 × 商业应用导师：一位把技术讲明白、带您亲手做通，一位帮您把场景对准真实生意</p>

        <div class="coach-grid">
          <article v-for="coach in COACHES" :key="coach.id" v-reveal v-spotlight class="coach-card gold-card gold-card--hover">
            <div class="coach-portrait">
              <img :src="coach.photo" :alt="`${coach.name} · ${coach.roleTitle}`" loading="lazy" decoding="async" />
              <span class="coach-monogram mono" aria-hidden="true">{{ coach.monogram }}</span>
            </div>
            <div class="coach-body">
              <div class="coach-top">
                <span class="tag-gold">{{ coach.roleTitle }}</span>
                <h3 class="coach-name">{{ coach.name }}</h3>
              </div>
              <p class="coach-tagline">{{ coach.tagline }}</p>
              <ul class="coach-list">
                <li v-for="h in coach.highlights" :key="h"><GoldIcon name="check" :size="15" /><span>{{ h }}</span></li>
              </ul>
            </div>
          </article>
        </div>
      </div>

      <!-- 课程安排 -->
      <div class="sub-block course-block hairline-top">
        <h2 class="section-title">我们将手把手带您打造您的专属AI工作台</h2>
        <p class="section-lead">1 次深度访谈 + 4 次上门教学 + 2 次线上专项辅导 + 90 天线上陪跑服务，每一步都有明确的学习动作与阶段成果</p>

        <ol class="step-list">
          <li v-for="(item, idx) in COURSE_STEPS" :key="item.step" v-reveal="{ delay: idx * 45 }" class="step-card gold-card" :class="{ 'is-highlight': item.step === 1 || item.step === 7 }">
            <div class="step-main">
              <div class="step-meta-row">
                <span class="tag-gold">{{ item.code }}</span>
                <span class="step-time">{{ item.meta }}</span>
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
            </div>
          </li>
        </ol>

      </div>
    </div>
  </section>
</template>

<style scoped>
.method-section {
  background:
    radial-gradient(880px 520px at 10% 22%, rgba(207, 164, 88, 0.06), transparent 68%),
    linear-gradient(180deg, rgba(8, 9, 11, 0.78), rgba(10, 10, 13, 0.82));
  scroll-margin-top: calc(var(--header-h) + 12px);
}

.sub-block {
  margin-top: 44px;
}

.sub-block:first-of-type {
  margin-top: 0;
}

.hairline-top {
  padding-top: 84px;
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

/* 团队卡 */
.coach-grid {
  margin-top: 40px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.coach-card {
  padding: 0;
  display: flex;
  flex-direction: column;
}

.coach-portrait {
  position: relative;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: #2b3946;
  border-bottom: 1px solid var(--gold-line);
}

.coach-portrait img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: saturate(0.88) contrast(1.03) brightness(0.96);
  transition: transform 0.6s var(--ease-out), filter 0.4s ease;
}

.coach-card:hover .coach-portrait img {
  transform: scale(1.045);
  filter: saturate(0.98) contrast(1.04) brightness(1);
}

.coach-portrait::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(23, 23, 26, 0) 42%, rgba(29, 28, 32, 0.38) 78%, rgba(29, 28, 32, 0.88) 100%);
}

.coach-monogram {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--gold-200);
  background: rgba(23, 23, 26, 0.56);
  border: 1px solid var(--gold-line-strong);
  border-radius: 6px;
  backdrop-filter: blur(4px);
}

.coach-body {
  padding: 24px 28px 30px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.coach-top {
  margin-bottom: 18px;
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
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
}

.step-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding: 26px 30px 26px 28px;
}

.step-card.is-highlight {
  border-color: var(--gold-line-strong);
  background: linear-gradient(155deg, rgba(207, 164, 88, 0.13), rgba(31, 29, 32, 0.96) 48%);
}

.step-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.step-time {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--gold-200);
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

  .step-card {
    padding: 20px 18px;
  }
  .step-time {
    font-size: 15px;
  }
}
</style>
