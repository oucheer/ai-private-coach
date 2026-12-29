<script setup lang="ts">
import { BRAND } from '../../data/site'
import GoldIcon from '../GoldIcon.vue'

const inclusions = [
  '深度需求访谈 1 次（60–120 分钟）',
  '上门一对一教学 4 次（每次 120 分钟）',
  '线上专项辅导 2 次（每次 60 分钟）',
  '专属 AI 助手、知识资料与个人提示词模板',
  '个人 AI 工作台 + 学习成果复盘 + 企业初步建议',
  '90 天陪跑服务（含前 30 天集中服务期）',
]
</script>

<template>
  <section id="pricing" class="section pricing-section">
    <div class="container">
      <div class="pricing-head">
        <div>
          <h2 class="section-title">把时间花在最值得学的 AI 应用上</h2>
          <p class="section-lead">每一分钱都对应清晰的次数、时长、工作台成果与陪跑服务。</p>
        </div>
        <div class="pricing-pill-btns">
          <a class="btn btn-outline case-btn" href="interfaces.html">
            <GoldIcon name="library" :size="17" /> 成果演示
          </a>
          <a id="faq" class="btn btn-outline case-btn" href="faq.html">
            <GoldIcon name="question" :size="17" /> 常见疑问
          </a>
        </div>
      </div>

      <div class="price-grid">
        <article v-reveal v-spotlight class="price-founder gold-card">
          <div class="pf-content">
            <div class="pf-top">
              <span class="tag-gold">2027 专属 AI 私教课</span>
              <h3>首期创始客户计划</h3>
              <p>用 30 天集中搭建 + 90 天陪跑，带走属于您自己的工作体系</p>
            </div>
            <div class="pf-price-row">
              <div class="pf-price mono">¥{{ BRAND.priceFounder.toLocaleString() }} <small>/ 人</small></div>
              <span class="pf-orig mono">标准价 ¥{{ BRAND.priceStandard.toLocaleString() }}</span>
            </div>
            <ul class="pf-list">
              <li v-for="item in inclusions" :key="item"><GoldIcon name="check" :size="16" /><span>{{ item }}</span></li>
            </ul>
            <a class="btn btn-gold pf-cta" href="interview.html">预约首期名额 <GoldIcon name="arrow" :size="17" /></a>
          </div>
        </article>
      </div>

      <p class="price-note">注：标注【待确认】的事项不以预估价格预收费用，报名付款前以书面服务确认单明确；第三方平台账号或订阅费用约定另见服务确认单。</p>
    </div>
  </section>
</template>

<style scoped>
.pricing-section {
  padding-bottom: 112px;
  background:
    radial-gradient(980px 560px at 50% 12%, rgba(207, 164, 88, 0.13), transparent 66%),
    linear-gradient(180deg, rgba(17, 17, 20, 0.84), rgba(8, 9, 11, 0.9));
  border-top: 1px solid var(--gold-line);
}

.pricing-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  margin-bottom: 44px;
}

.pricing-pill-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 22px;
}

.case-btn {
  scroll-margin-top: calc(var(--header-h) + 20px);
}

.price-grid {
  display: grid;
  grid-template-columns: minmax(0, 820px);
  justify-content: center;
}

.pf-price small {
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 400;
  color: var(--gold-200);
}

.price-founder {
  position: relative;
  border-color: rgba(207, 164, 88, 0.46);
  background:
    linear-gradient(90deg, transparent 5%, rgba(245, 226, 183, 0.85) 35%, rgba(207, 164, 88, 0.9) 65%, transparent 95%) top / 100% 2px no-repeat,
    radial-gradient(680px 340px at 88% 0%, rgba(233, 208, 154, 0.2), transparent 68%),
    radial-gradient(460px 260px at 0% 100%, rgba(207, 164, 88, 0.08), transparent 70%),
    linear-gradient(152deg, #2b2418, #131316 62%);
  box-shadow:
    0 40px 100px -42px rgba(207, 164, 88, 0.32),
    0 30px 80px -40px rgba(0, 0, 0, 0.85),
    inset 0 1px 0 rgba(255, 242, 210, 0.2);
  overflow: hidden;
}

.pf-content {
  padding: 34px 38px 38px;
}

.pf-top h3 {
  font-size: clamp(26px, 3vw, 34px);
  margin: 14px 0 10px;
}

.pf-top p {
  font-size: 14.5px;
  color: var(--text-body);
}

.pf-price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 20px;
  margin: 28px 0;
}

.pf-price {
  font-size: clamp(50px, 6vw, 72px);
  font-weight: 800;
  line-height: 1;
  background: var(--gradient-gold-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.pf-price small {
  color: var(--gold-200);
  font-size: 16px;
}

.pf-orig {
  font-size: 15px;
  color: var(--text-muted);
  text-decoration: line-through;
}

.pf-list {
  list-style: none;
  margin: 0 0 30px;
  padding: 24px 0 0;
  border-top: 1px solid var(--gold-line);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 20px;
}

.pf-list li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 13.5px;
  color: var(--text-body);
}

.pf-list svg {
  flex-shrink: 0;
  margin-top: 5px;
  color: var(--gold-400);
}

.price-note {
  margin-top: 12px;
  font-size: 12px;
  color: var(--text-muted);
}

@media (max-width: 640px) {
  .pricing-section {
    padding-bottom: 136px;
  }
  .pf-content {
    padding: 26px 20px;
  }
  .pf-list {
    grid-template-columns: 1fr;
  }
  .pricing-head {
    margin-bottom: 26px;
    gap: 16px;
  }
  .pricing-pill-btns {
    margin-bottom: 0;
    width: 100%;
  }
  .case-btn {
    flex: 1 1 auto;
    justify-content: center;
  }
}
</style>
