<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef } from 'vue'
import { BRAND } from '../../data/site'
import GoldIcon from '../GoldIcon.vue'
import wechatQr from '../../assets/qr/wechat-qr.webp'

const inclusions = [
  '深度需求访谈 1 次（120 分钟）',
  '上门一对一教学 4 次（每次 120 分钟）',
  '线上专项辅导 2 次（每次 60 分钟）',
  '90 天线上陪跑服务（含前 30 天集中服务期）',
]

const qrOpen = shallowRef(false)

function closeQr() {
  qrOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && qrOpen.value) closeQr()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <section id="pricing" class="section pricing-section">
    <div class="container">
      <div class="price-grid">
        <article v-reveal v-spotlight class="price-founder gold-card">
          <div class="pf-content">
            <div class="pf-top">
              <span class="tag-gold">2027 专属 AI 私教课</span>
              <h3>首期创始客户计划</h3>
            </div>
            <div class="pf-price-row">
              <span class="pf-orig mono">标准价 ¥{{ BRAND.priceStandard.toLocaleString() }}</span>
              <div class="pf-price mono">¥{{ BRAND.priceFounder.toLocaleString() }} <small>/ 人</small></div>
            </div>
            <ul class="pf-list">
              <li v-for="item in inclusions" :key="item"><GoldIcon name="check" :size="16" /><span>{{ item }}</span></li>
            </ul>
            <div class="pf-actions">
              <div class="pf-secondary">
                <a class="btn btn-outline case-btn" href="interfaces.html">
                  <GoldIcon name="library" :size="17" /> 成果演示
                </a>
              </div>
              <button type="button" class="btn btn-gold pf-cta" @click="qrOpen = true">
                如果您有兴趣，我们可以先从一个问题聊起
              </button>
            </div>
          </div>
        </article>
      </div>

      <p class="price-note">注：标注【待确认】的事项不以预估价格预收费用，报名付款前以书面服务确认单明确；第三方平台账号或订阅费用约定另见服务确认单。</p>
    </div>
  </section>

  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="qrOpen"
        class="qr-modal"
        role="dialog"
        aria-modal="true"
        aria-label="微信一对一咨询二维码"
        @click.self="closeQr"
      >
        <div class="qr-panel">
          <button type="button" class="qr-close" aria-label="关闭二维码" @click="closeQr">
            <GoldIcon name="close" :size="18" />
          </button>
          <div class="qr-frame">
            <img :src="wechatQr" alt="微信一对一咨询二维码" />
          </div>
          <p class="qr-tip">微信扫码，添加后即可开始我们之间的第一个问题</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.pricing-section {
  padding-bottom: 112px;
  background:
    radial-gradient(980px 560px at 50% 12%, rgba(207, 164, 88, 0.13), transparent 66%),
    linear-gradient(180deg, rgba(17, 17, 20, 0.84), rgba(8, 9, 11, 0.9));
  border-top: 1px solid var(--gold-line);
}

.case-btn {
  scroll-margin-top: calc(var(--header-h) + 20px);
}

.price-grid {
  display: grid;
  grid-template-columns: minmax(0, 820px);
  justify-content: center;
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
  margin: 14px 0 0;
}

.pf-price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 20px;
  margin: 26px 0;
}

.pf-orig {
  font-size: 16px;
  color: var(--text-muted);
  text-decoration: line-through;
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
  font-family: var(--font-sans);
  color: var(--gold-200);
  font-size: 16px;
  font-weight: 400;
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

.pf-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.pf-secondary {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.pf-cta {
  flex: 1 1 auto;
  min-width: 260px;
  min-height: 54px;
  font-size: 15px;
}

.price-note {
  margin-top: 12px;
  font-size: 12px;
  color: var(--text-muted);
}

/* 微信二维码灯箱 */
.qr-modal {
  position: fixed;
  inset: 0;
  z-index: 2200;
  background: rgba(6, 6, 7, 0.92);
  display: grid;
  place-items: center;
  padding: 24px;
}

.qr-panel {
  position: relative;
  width: min(360px, calc(100vw - 48px));
  padding: 22px 22px 20px;
  border-radius: 6px 22px 22px 22px;
  background: linear-gradient(155deg, rgba(40, 36, 28, 0.96), rgba(14, 14, 17, 0.98));
  border: 1px solid rgba(207, 164, 88, 0.4);
  box-shadow: 0 40px 90px -40px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(233, 208, 154, 0.14);
  text-align: center;
}

.qr-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid var(--gold-line);
  background: rgba(207, 164, 88, 0.08);
  color: var(--gold-200);
}

.qr-frame {
  background: #fff;
  border-radius: 14px;
  padding: 14px;
}

.qr-frame img {
  display: block;
  width: 100%;
  height: auto;
}

.qr-tip {
  margin: 16px 4px 4px;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--gold-200);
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
  .pf-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .pf-cta {
    min-width: 0;
  }
}
</style>
