<script setup lang="ts">
import { TEAM_SCENARIOS } from '../../data/home'
import GoldIcon from '../GoldIcon.vue'

function scenarioHeading(item: (typeof TEAM_SCENARIOS)[number]) {
  return `场景${Number(item.code)}：${item.title}`
}

function scenarioHref(item: (typeof TEAM_SCENARIOS)[number]) {
  return `scenario.html?id=${encodeURIComponent(item.id)}`
}
</script>

<template>
  <section id="scenarios" class="section scenario-section">
    <div class="container">
      <div class="sc-head">
        <h2 class="section-title">当这些 AI 员工开始协同工作时……</h2>
      </div>

      <div class="sc-row-list" aria-label="AI 团队协同场景列表">
        <a
          v-for="(item, idx) in TEAM_SCENARIOS"
          :key="item.id"
          v-reveal="{ delay: idx * 60 }"
          v-spotlight
          :href="scenarioHref(item)"
          class="sc-row"
        >
          <span class="sc-row-title">{{ scenarioHeading(item) }}</span>
          <span class="sc-row-go">详细运行 <GoldIcon name="arrow" :size="17" /></span>
        </a>
      </div>

      <div class="sc-links" v-reveal>
        <a class="btn btn-outline pill-link" href="course-carousel.html">
          <GoldIcon name="compass" :size="17" /> 真实应用场景展示
        </a>
      </div>

      <div class="manifesto" v-reveal>
        <div class="m-side">
          <span class="m-label">您要做的</span>
          <p>你负责提出目标、做出判断、拍板决策</p>
        </div>
        <div class="m-divider" aria-hidden="true">
          <svg width="44" height="44" viewBox="0 0 44 44">
            <rect x="11" y="11" width="22" height="22" transform="rotate(45 22 22)" fill="#26231f" stroke="#DFB96E" stroke-width="1.2" />
            <circle cx="22" cy="22" r="3" fill="#E8CD92" />
          </svg>
        </div>
        <div class="m-side right">
          <span class="m-label">AI 团队要做的</span>
          <p>你的AI员工负责研究、分析、准备和执行</p>
        </div>
      </div>
    </div>

  </section>
</template>

<style scoped>
.scenario-section {
  background:
    radial-gradient(920px 520px at 90% 12%, rgba(207, 164, 88, 0.09), transparent 66%),
    linear-gradient(180deg, rgba(17, 17, 20, 0.82), rgba(12, 12, 15, 0.76));
  border-top: 1px solid rgba(207, 164, 88, 0.12);
  scroll-margin-top: calc(var(--header-h) + 12px);
}

.sc-head {
  margin-bottom: 26px;
}

.sc-row-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}

.sc-row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  padding: 25px 32px;
  background: linear-gradient(115deg, rgba(32, 30, 26, 0.86), rgba(17, 17, 20, 0.9));
  border: 1px solid rgba(207, 164, 88, 0.18);
  border-radius: 6px 20px 20px 20px;
  box-shadow: inset 0 1px 0 rgba(233, 208, 154, 0.08), 0 22px 48px -36px rgba(0, 0, 0, 0.8);
  color: var(--text-body);
  overflow: hidden;
  transition: background 0.28s ease, border-color 0.28s ease, transform 0.32s var(--ease-out), box-shadow 0.32s ease;
}

.sc-row::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, transparent, var(--gold-300), transparent);
  transform: scaleY(0.2);
  opacity: 0;
  transition: transform 0.35s var(--ease-out), opacity 0.3s ease;
}

.sc-row:hover {
  background: linear-gradient(115deg, rgba(68, 54, 29, 0.88), rgba(24, 22, 20, 0.96));
  box-shadow: 0 26px 56px -28px rgba(0, 0, 0, 0.82), 0 0 32px -18px rgba(207, 164, 88, 0.26);
  border-color: rgba(233, 208, 154, 0.45);
  transform: translateX(6px);
}

.sc-row:hover::before {
  transform: scaleY(1);
  opacity: 1;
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

.sc-links {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.manifesto {
  margin-top: 36px;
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
