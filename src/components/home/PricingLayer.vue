<script setup lang="ts">
import { shallowRef } from 'vue'
import { BRAND } from '../../data/site'
import CaseDemoModal from '../CaseDemoModal.vue'
import GoldIcon from '../GoldIcon.vue'

const caseModalOpen = shallowRef(false)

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
        <button type="button" class="btn btn-outline case-btn" @click="caseModalOpen = true">
          <GoldIcon name="library" :size="17" /> 查看部分案例演示
        </button>
      </div>

      <div class="price-grid">
        <article class="price-standard gold-card">
          <div class="ps-top">
            <span class="ps-tag">标准课程</span>
            <h3>{{ BRAND.courseName }}</h3>
            <p>常规标准价格 · 适合后续批次一对一私教</p>
          </div>
          <div class="ps-price mono">¥{{ BRAND.priceStandard.toLocaleString() }} <small>/ 人</small></div>
          <ul class="ps-list">
            <li>一对一上门教学与个性化定制</li>
            <li>面向真实业务的 AI 应用指导</li>
            <li>具体开课批次与排期以正式公告为准</li>
          </ul>
          <p class="ps-foot">具体开课批次与排期以正式公告为准。</p>
        </article>

        <article class="price-founder gold-card">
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

    <CaseDemoModal v-model="caseModalOpen" />
  </section>
</template>

<style scoped>
.pricing-section {
  padding-bottom: 104px;
  background:
    radial-gradient(900px 480px at 50% 8%, rgba(198, 161, 91, 0.1), transparent 65%),
    var(--bg-warm);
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

.case-btn {
  margin-bottom: 22px;
}

.price-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  gap: 26px;
  align-items: stretch;
}

.price-standard {
  padding: 38px 34px;
  display: flex;
  flex-direction: column;
}

.ps-tag {
  font-size: 12px;
  color: var(--text-muted);
  letter-spacing: 0.1em;
}

.ps-top h3 {
  font-size: 26px;
  margin: 12px 0 10px;
}

.ps-top p {
  font-size: 14px;
  color: var(--text-muted);
}

.ps-price {
  margin: 34px 0 28px;
  font-size: clamp(38px, 4vw, 50px);
  font-weight: 700;
  color: var(--text-body);
}

.ps-price small,
.pf-price small {
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 400;
  color: var(--text-muted);
}

.ps-list {
  list-style: none;
  padding: 24px 0 0;
  margin: 0;
  border-top: 1px solid var(--gold-line);
  display: grid;
  gap: 12px;
  font-size: 14px;
}

.ps-list li::before {
  content: "·";
  color: var(--gold-500);
  margin-right: 8px;
}

.ps-foot {
  margin-top: auto;
  padding-top: 28px;
  font-size: 12.5px;
  color: var(--text-dim);
}

.price-founder {
  position: relative;
  border-color: var(--gold-400);
  background:
    radial-gradient(600px 300px at 90% 0%, rgba(198, 161, 91, 0.2), transparent 70%),
    linear-gradient(150deg, #1c1811, #0f0e0c 60%);
  box-shadow: 0 28px 80px -36px rgba(198, 161, 91, 0.38);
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
  background: linear-gradient(115deg, #f7e5ba 0%, #d4ab5f 100%);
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

@media (max-width: 1024px) {
  .price-grid {
    grid-template-columns: 1fr;
  }
  .pf-list {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .pricing-section {
    padding-bottom: 136px;
  }
  .pf-content,
  .price-standard {
    padding: 26px 20px;
  }
  .pf-list {
    grid-template-columns: 1fr;
  }
}
</style>
