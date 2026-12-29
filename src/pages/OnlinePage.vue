<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { ONLINE_BLOCKERS } from '../data/library'
import DetailShell from '../components/DetailShell.vue'
import PrevNext from '../components/PrevNext.vue'

const toc = [
  { id: 'why', label: '为什么需要线上辅导' },
  { id: 'blockers', label: '4 类典型卡点' },
  { id: 'structure', label: '60 分钟辅导结构' },
  { id: 'prepare', label: '会前准备三件套' },
]

const activeId = shallowRef(ONLINE_BLOCKERS[0].id)
const current = computed(() => ONLINE_BLOCKERS.find((b) => b.id === activeId.value) || ONLINE_BLOCKERS[0])
</script>

<template>
  <DetailShell
    page-key="online"
    crumb="线上专项辅导"
    eyebrow="STEP 6 · 专项纠偏"
    title="线上专项辅导"
    lead="2 次、每次 60 分钟，穿插安排在实际学习及使用过程中，针对您独立操作时遇到的问题进行指导、纠偏和优化。"
    :chips="['2 次线上辅导', '每次 60 分钟', '屏幕共享 · 精准纠偏']"
    ghost="02"
    :toc="toc"
  >
    <section id="why" class="panel">
      <h2>有 4 次上门了，为什么还要 2 次线上专项辅导？</h2>
      <p class="panel-lead">上门适合打基础与示范，但真正的问题往往发生在您回到办公室独立使用后的第 2—5 天</p>
      <div class="grid-3">
        <div class="sub-card"><span class="code">时机一</span><h3>上门练习后遇卡点</h3><p>自己独立做时某个环节卡住，不用硬等到下一次上门</p></div>
        <div class="sub-card"><span class="code">时机二</span><h3>助手需要调优</h3><p>个人 AI 助手实际跑过几次后，针对不稳定的回答现场调规则</p></div>
        <div class="sub-card"><span class="code">时机三</span><h3>冲刺阶段目标</h3><p>在 30 天集中教学期内及时补齐还没达到独立操作标准的场景</p></div>
      </div>
    </section>

    <section id="blockers" class="panel">
      <h2>4 类最适合拿到线上专项辅导的卡点</h2>
      <p class="panel-lead">点击切换不同类型的卡点，看看一次 60 分钟专项辅导具体怎么解决</p>
      <div class="ba-tabs" role="tablist" aria-label="典型卡点类型">
        <button
          v-for="b in ONLINE_BLOCKERS"
          :key="b.id"
          type="button"
          role="tab"
          :aria-selected="activeId === b.id"
          :class="{ 'is-active': activeId === b.id }"
          @click="activeId = b.id"
        >{{ b.title }}</button>
      </div>
      <Transition name="fade-swap" mode="out-in">
        <div :key="current.id" class="ba-panel">
          <div class="ba-row"><b>典型表现</b><p>{{ current.symptom }}</p></div>
          <div class="ba-row"><b>辅导动作</b><p>{{ current.action }}</p></div>
          <div class="ba-row gold"><b>改善标准</b><p>{{ current.standard }}</p></div>
        </div>
      </Transition>
    </section>

    <section id="structure" class="panel">
      <h2>60 分钟线上专项辅导结构</h2>
      <p class="panel-lead">短平快、重问题，不把它变成另一节理论大课</p>
      <div class="grid-2">
        <div class="sub-card"><span class="code">00—10 分钟</span><h3>对焦问题</h3><p>您直接展示不满意的输出，明确理想结果标准</p></div>
        <div class="sub-card"><span class="code">10—35 分钟</span><h3>屏幕共享诊断</h3><p>共同复盘输入、上下文与知识库调用，定位根因</p></div>
        <div class="sub-card"><span class="code">35—50 分钟</span><h3>当场重做验证</h3><p>由您修改提示或流程重跑，教练在线确认效果</p></div>
        <div class="sub-card"><span class="code">50—60 分钟</span><h3>行动项总结</h3><p>约定接下来一周如何应用，以及剩余问题的跟进方式</p></div>
      </div>
    </section>

    <section id="prepare" class="panel">
      <h2>会前请准备「三件套」</h2>
      <p class="panel-lead">提前发给我们（脱敏后），让 60 分钟每一分钟都用在刀刃上</p>
      <div class="grid-3">
        <div class="sub-card"><span class="code">01 · 原输入</span><p>您当时发给 AI 的原话、提示词或上传的材料说明</p></div>
        <div class="sub-card"><span class="code">02 · 不满意的结果</span><p>AI 给出的实际回答，最好标出您不满意的具体段落</p></div>
        <div class="sub-card"><span class="code">03 · 理想标准</span><p>一句话描述您希望改成什么样，或给一份人工写的好例子</p></div>
      </div>
    </section>

    <PrevNext :prev="{ href: 'onsite.html', label: '上门一对一教学（4 次 × 120 分钟）' }" :next="{ href: 'qa.html', label: '90 天陪跑服务' }" />
  </DetailShell>
</template>

<style scoped>
.ba-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 18px;
}

.ba-tabs button {
  padding: 14px 16px;
  text-align: left;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(198, 161, 91, 0.16);
  border-radius: 10px;
  color: var(--text-body);
  font-size: 14px;
}

.ba-tabs button.is-active {
  background: rgba(198, 161, 91, 0.16);
  border-color: var(--gold-400);
  color: var(--gold-200);
}

.ba-panel {
  border: 1px solid var(--gold-line);
  border-radius: 12px;
  overflow: hidden;
}

.ba-row {
  padding: 18px 22px;
  border-bottom: 1px solid rgba(198, 161, 91, 0.12);
}

.ba-row:last-child {
  border-bottom: 0;
}

.ba-row b {
  display: block;
  font-size: 12.5px;
  color: var(--text-muted);
  margin-bottom: 6px;
}

.ba-row p {
  font-size: 15px;
  color: var(--text-main);
}

.ba-row.gold {
  background: rgba(198, 161, 91, 0.09);
}

.ba-row.gold b {
  color: var(--gold-300);
}

@media (max-width: 640px) {
  .ba-tabs {
    grid-template-columns: 1fr;
  }
}
</style>
