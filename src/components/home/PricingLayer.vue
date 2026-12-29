<script setup lang="ts">
import { BRAND, FAQS } from '../../data/site'
import { WORKSPACE_INTERFACES } from '../../data/showcase'
import GoldIcon from '../GoldIcon.vue'
import LinkFeatureCard from '../LinkFeatureCard.vue'

const inclusions = [
  '深度需求访谈 1 次（60–120 分钟）',
  '上门一对一教学 4 次（每次 120 分钟）',
  '线上专项辅导 2 次（每次 60 分钟）',
  '专属 AI 助手、知识资料与个人提示词模板',
  '个人 AI 工作台 + 学习成果复盘 + 企业初步建议',
  '90 天陪跑服务（含前 30 天集中服务期）',
]

const interfacePreviews = WORKSPACE_INTERFACES.slice(0, 3).map((item) => ({
  src: item.image,
  alt: item.title,
}))
const faqPreviews = FAQS.slice(0, 3).map((item) => item.question)
</script>

<template>
  <section id="pricing" class="section pricing-section">
    <div class="container">
      <div class="pricing-head">
        <div>
          <h2 class="section-title">把时间花在最值得学的 AI 应用上</h2>
          <p class="section-lead">每一分钱都对应清晰的次数、时长、工作台成果与陪跑服务。</p>
        </div>
        <a class="btn btn-outline case-btn" href="interfaces.html">
          <GoldIcon name="library" :size="17" /> 成果演示
        </a>
      </div>

      <div class="price-grid">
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

      <div class="pricing-entry-list">
        <LinkFeatureCard
          v-reveal
          kicker="成果展示 · 完整界面"
          title="五套专属 AI 工作台 · 完整界面展示"
          description="从老板个人的日常决策，到一人公司、自媒体矩阵、工厂项目与小团队协作。点击进入独立展示页，以完整宽幅大图舒适查看。"
          href="interfaces.html"
          cta-label="进入成果展示页"
          badge="5 套完整界面"
          :tags="['老板个人', '一人公司', '自媒体矩阵', '工厂 AI 项目', '小团队协作']"
          :images="interfacePreviews"
        />

        <div id="faq" class="faq-anchor" v-reveal>
          <LinkFeatureCard
            kicker="常见疑问"
            title="报名前常见的 8 个疑问"
            description="零基础能否跟上、上门与线上时间怎么排、差旅与续费怎么算、保密与退改怎么处理——点击进入独立解答页逐条查看。"
            href="faq.html"
            cta-label="进入常见疑问页"
            badge="8 个常见问题"
            :tags="['零基础入门', '时间安排', '费用说明', '保密与退改']"
            :preview-lines="faqPreviews"
          />
        </div>
      </div>
    </div>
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

.pricing-entry-list {
  margin-top: 44px;
  display: grid;
  gap: 22px;
}

.faq-anchor {
  scroll-margin-top: calc(var(--header-h) + 20px);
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
  .pricing-entry-list {
    margin-top: 32px;
    gap: 18px;
  }
}
</style>
