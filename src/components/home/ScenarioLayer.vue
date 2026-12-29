<script setup lang="ts">
import { TEAM_SCENARIOS } from '../../data/home'
import { COURSE_POSTERS } from '../../data/showcase'
import GoldIcon from '../GoldIcon.vue'
import LinkFeatureCard from '../LinkFeatureCard.vue'

function scenarioHeading(item: (typeof TEAM_SCENARIOS)[number]) {
  return `场景${Number(item.code)}：${item.title}`
}

function scenarioHref(item: (typeof TEAM_SCENARIOS)[number]) {
  return `scenario.html?id=${encodeURIComponent(item.id)}`
}

const posterPreviews = COURSE_POSTERS.slice(0, 3).map((item) => ({
  src: item.image,
  alt: item.title,
}))
</script>

<template>
  <section id="scenarios" class="section scenario-section">
    <div class="container">
      <div class="sc-head">
        <h2 class="section-title">当这些 AI 员工开始协同工作时……</h2>
        <p class="section-lead">单个 AI 助手只是工具，六个角色围绕同一目标协同，才会形成从调研、测算到方案成稿的完整工作流。点击场景查看对应的详细运行。</p>
      </div>

      <div class="sc-row-list" aria-label="AI 团队协同场景列表">
        <a
          v-for="item in TEAM_SCENARIOS"
          :key="item.id"
          :href="scenarioHref(item)"
          class="sc-row"
        >
          <span class="sc-row-title">{{ scenarioHeading(item) }}</span>
          <span class="sc-row-go">详细运行 <GoldIcon name="arrow" :size="17" /></span>
        </a>
      </div>

      <div class="carousel-entry" v-reveal>
        <LinkFeatureCard
          kicker="课程轮播"
          title="从一个人的工作室，到一座工厂的 AI 试点"
          description="6 张课程宣传海报完整收录。点击进入独立轮播专页，支持左右滑动切换上一张 / 下一张与全屏放大查看。"
          href="course-carousel.html"
          cta-label="进入课程轮播页"
          badge="6 张宣传海报"
          :tags="['课程总览', '老板个人', '一人公司', '自媒体矩阵', '工厂试点']"
          :images="posterPreviews"
        />
      </div>

      <div class="manifesto" v-reveal>
        <div class="m-side">
          <span class="m-label">您要做的</span>
          <p>你负责提出目标、做出判断、拍板决策。</p>
        </div>
        <div class="m-divider" aria-hidden="true">
          <svg width="44" height="44" viewBox="0 0 44 44">
            <rect x="11" y="11" width="22" height="22" transform="rotate(45 22 22)" fill="#131210" stroke="#C6A15B" stroke-width="1.2" />
            <circle cx="22" cy="22" r="3" fill="#E8CD92" />
          </svg>
        </div>
        <div class="m-side right">
          <span class="m-label">AI 团队要做的</span>
          <p>你的AI员工负责研究、分析、准备和执行。</p>
        </div>
      </div>
    </div>

  </section>
</template>

<style scoped>
.scenario-section {
  background: var(--bg-warm);
  border-top: 1px solid rgba(198, 161, 91, 0.12);
  scroll-margin-top: calc(var(--header-h) + 12px);
}

.sc-head {
  margin-bottom: 40px;
}

.sc-row-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
}

.sc-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  padding: 24px 30px;
  background: rgba(18, 17, 15, 0.78);
  border: 1px solid rgba(198, 161, 91, 0.16);
  border-radius: 4px 16px 16px 16px;
  color: var(--text-body);
  transition: background-color 0.22s ease, border-color 0.22s ease, transform 0.22s var(--ease-out);
}

.sc-row:hover {
  background: linear-gradient(120deg, rgba(198, 161, 91, 0.2), rgba(20, 18, 14, 0.96));
  border-color: var(--gold-400);
  transform: translateX(4px);
}

.sc-row-title {
  font-family: var(--font-serif);
  font-size: clamp(18px, 2vw, 23px);
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.01em;
  color: var(--text-main);
}

.sc-row:hover .sc-row-title {
  color: var(--gold-200);
}

.sc-row-go {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: var(--gold-300);
}

.sc-row:hover .sc-row-go svg {
  transform: translateX(4px);
}

.sc-row-go svg {
  transition: transform 0.2s ease;
}

.carousel-entry {
  margin-top: 28px;
}

.manifesto {
  margin-top: 56px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 28px;
  padding: 40px 44px;
  background: linear-gradient(90deg, rgba(198, 161, 91, 0.06), rgba(198, 161, 91, 0.12), rgba(198, 161, 91, 0.06));
  border-top: 1px solid var(--gold-line-strong);
  border-bottom: 1px solid var(--gold-line-strong);
}

.m-side .m-label {
  display: block;
  font-size: 12px;
  color: var(--gold-400);
  letter-spacing: 0.12em;
  margin-bottom: 10px;
}

.m-side p {
  font-family: var(--font-serif);
  font-size: clamp(19px, 2.2vw, 25px);
  line-height: 1.5;
  color: var(--text-main);
}

.m-side.right {
  text-align: right;
}

@media (max-width: 680px) {
  .sc-row {
    padding: 18px;
    gap: 12px;
  }
  .sc-row-go {
    font-size: 12px;
  }
  .manifesto {
    grid-template-columns: 1fr;
    padding: 28px 20px;
    gap: 18px;
  }
  .m-side.right {
    text-align: left;
  }
  .m-divider {
    transform: rotate(90deg);
    justify-self: start;
  }
}
</style>
