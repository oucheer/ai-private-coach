<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { ASSISTANT_PROTOTYPES } from '../data/library'
import DetailShell from '../components/DetailShell.vue'
import PrevNext from '../components/PrevNext.vue'

const toc = [
  { id: 'parts', label: '助手四部分组成' },
  { id: 'prototypes', label: '典型助手原型' },
  { id: 'flow', label: '5 步搭建流程' },
  { id: 'boundary', label: '使用边界与维护' },
]

const activeId = shallowRef(ASSISTANT_PROTOTYPES[0].id)
const current = computed(() => ASSISTANT_PROTOTYPES.find((p) => p.id === activeId.value) || ASSISTANT_PROTOTYPES[0])
</script>

<template>
  <DetailShell
    page-key="assistant"
    crumb="专属 AI 助手"
    eyebrow="STEP 4–5 · 个人智库与工作流"
    title="专属 AI 助手与知识库"
    lead="把您的行业经验、专属资料与常用工作流程，沉淀为「可实际调用的个人 AI 助手及配套知识资料」，并教会您独立维护。"
    :chips="['角色 + 知识库 + 工作流', '配套知识资料', '教会您独立维护']"
    ghost="AI"
    :toc="toc"
  >
    <section id="parts" class="panel">
      <h2>一个真正的个人 AI 助手，由四部分组成</h2>
      <p class="panel-lead">不是给您建一个空白的聊天窗口，而是搭好「人设规则 + 专属资料 + 流程标准」的工作系统</p>
      <div class="grid-2">
        <div class="sub-card"><span class="code">01</span><h3>角色设定</h3><p>它扮演什么角色、懂什么业务、不越权做什么</p></div>
        <div class="sub-card"><span class="code">02</span><h3>知识库</h3><p>您的历史资料、术语口径、优秀案例与参考模板</p></div>
        <div class="sub-card"><span class="code">03</span><h3>工作流程</h3><p>先问哪些补充信息、分几步处理、如何处理缺失数据</p></div>
        <div class="sub-card"><span class="code">04</span><h3>输出标准</h3><p>固定格式、语气风格、引用来源与自检清单</p></div>
      </div>
    </section>

    <section id="prototypes" class="panel">
      <h2>三种常见助手原型（点击切换对比）</h2>
      <p class="panel-lead">方向供您参考，也可以完全根据您的业务提出其他定制类型</p>
      <div class="proto-tabs" role="tablist" aria-label="助手原型">
        <button
          v-for="p in ASSISTANT_PROTOTYPES"
          :key="p.id"
          type="button"
          role="tab"
          :aria-selected="activeId === p.id"
          :class="{ 'is-active': activeId === p.id }"
          @click="activeId = p.id"
        >{{ p.title }}</button>
      </div>
      <Transition name="fade-swap" mode="out-in">
        <div :key="current.id" class="proto-panel">
          <h3>{{ current.title }}</h3>
          <p class="proto-audience">适合：{{ current.audience }}</p>
          <ul class="kv-list">
            <li><b>知识库放什么</b>{{ current.knowledge }}</li>
            <li><b>工作流程</b>{{ current.workflow }}</li>
            <li><b>典型指令示例</b>{{ current.command }}</li>
            <li><b>验收标准</b><span style="color:var(--gold-200)">{{ current.acceptance }}</span></li>
          </ul>
        </div>
      </Transition>
    </section>

    <section id="flow" class="panel">
      <h2>从需求到交付的 5 步搭建流程</h2>
      <p class="panel-lead">搭建过程也是教学：我们会带您一起做，确保以后您自己也会维护和调整</p>
      <div class="grid-3">
        <div class="sub-card"><span class="code">01</span><h3>对焦用途</h3><p>明确解决哪类重复任务，列出 3 个测试用例</p></div>
        <div class="sub-card"><span class="code">02</span><h3>整理资料</h3><p>筛选适合入库的文件，完成脱敏与目录归类</p></div>
        <div class="sub-card"><span class="code">03</span><h3>配置搭建</h3><p>写入角色规则、工作流程与输出格式</p></div>
        <div class="sub-card"><span class="code">04</span><h3>测试调优</h3><p>用正常题、模糊题和超纲题测试边界表现</p></div>
        <div class="sub-card"><span class="code">05</span><h3>交接教用</h3><p>教会您日常怎么问、怎么更新资料与微调规则</p></div>
      </div>
    </section>

    <section id="boundary" class="panel">
      <h2>交付后的使用边界与维护说明</h2>
      <p class="panel-lead">把后续责任说清楚，避免助手搭好后因为没人管资料而慢慢失效</p>
      <ul class="kv-list">
        <li><b>运行平台</b>依托成熟 AI 平台的知识库/自定义助手能力搭建，具体平台：<span class="todo">【待确认】</span>。</li>
        <li><b>账号与订阅</b>第三方平台会员或算力费用由谁承担：<span class="todo">【待确认】</span>，启动搭建前明确</li>
        <li><b>日常资料更新</b>后续新增业务资料的整理与上传由您按我们教的规则自行维护</li>
        <li><b>90 天陪跑支持</b>在 90 天陪跑期（含前 30 天）的约定范围内，提供专属 AI 助手使用指导与已学工作流建议</li>
      </ul>
    </section>

    <PrevNext :prev="{ href: 'scenarios.html', label: '个性化应用场景库' }" :next="{ href: 'deliverables.html', label: '学习成果与交付验收' }" />
  </DetailShell>
</template>

<style scoped>
.proto-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 18px;
}

.proto-tabs button {
  padding: 13px 14px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(198, 161, 91, 0.16);
  border-radius: 10px;
  color: var(--text-body);
  font-size: 14px;
}

.proto-tabs button.is-active {
  background: rgba(198, 161, 91, 0.16);
  border-color: var(--gold-400);
  color: var(--gold-200);
}

.proto-panel {
  padding: 24px;
  background: rgba(32, 30, 28, 0.75);
  border: 1px solid rgba(198, 161, 91, 0.14);
  border-radius: 14px;
}

.proto-panel h3 {
  font-size: 23px;
}

.proto-audience {
  font-size: 13.5px;
  color: var(--text-muted);
  margin: 6px 0 18px;
}

@media (max-width: 640px) {
  .proto-tabs {
    grid-template-columns: 1fr;
  }
}
</style>
