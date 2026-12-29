# AISTEP 视觉升级 · 逐页改造报告、组件说明与性能说明

## 1. 设计系统（Champagne Aurum）

- **色板**：深空黑 `#08090B`（`--bg-void` / `--aurum-space`）、主内容背景 `#111114`（`--bg-warm`）、暖炭灰 `#28251F`（`--bg-elevated`）；香槟金 `#CFA458`（`--gold-500`）、高光金 `#E9D09A`（`--gold-300` / `--aurum-gold-hi`）；铂银 `#E8E5DF`（`--text-main`）、辅助文字 `#99958C`（`--text-muted`）。
- **金属层次**：按钮与重点数字使用多段明暗交替金属渐变；卡片采用半透明玻璃渐变 + 1px 香槟金发丝边 + 顶部细高光线（伪元素，无额外 DOM）+ 内阴影/深环境阴影；追光透明度从 0.18 降至 0.11，避免霓虹感。
- **字体**：完全复用本地已打包字体（Playfair Display Variable、Satoshi、Noto Serif SC Variable、Noto Sans SC Variable），零境外 CDN、零外部字体请求。标题增加 `text-wrap: balance` 优化多行平衡。

## 2. 逐页面改造报告

### 2.1 首页 `index.html`（六大模块顺序与锚点未变）
- **Hero**：`AurumHeroScene.vue` 在原有纽结雕塑、3 轨道环、6 卫星球、粒子星云、辉光、视差基础上增强——增加冷铂银轮廓光与暖香槟主光冷暖分层、主光源随鼠标平滑跟随使金属高光流动、3 颗悬浮小金属球（不同半径/速度/轨迹）、沿主轨道的细碎光粒子流（`Points`，240/110 颗）、2 道沿轨道掠过的短弧流光、6 卫星之间的极细空间几何连线（每帧更新 `BufferAttribute`）；`layout` 桌面雕塑比例从 0.88 调至 0.94、位置微调，文字与雕塑构图更舒展。`HeroLayer.vue` 遮罩与硬编码 `#17171a` 更新为深空黑 `rgba(8,9,11,...)` 过渡，保证文字对比度。
- **痛点共鸣**：保留左栏 sticky 介绍与 9 问 `<ol>`；外层卡片与每条问题加 `v-reveal`（每条 `delay = idx * 55` 交错进入），hover 左侧细金线与轻微位移，正文零改动。
- **AI 团队**：保留席位 SVG 连线、6 按钮、6 席位卡与详情联动；升级深空玻璃金属壳、席位卡金属描边/内高光/悬停抬升、激活态柔光，复用 `fade-swap` 切换过渡。
- **应用场景**：保留 6 个整行场景标题与 `scenario.html?id=...` 链接；行卡加 `v-reveal` 交错 + `v-spotlight` 追光 + 左侧发光金线、悬停纵深。
- **实现方法**：保留 5 阶段 tab、教练卡（Oliver / Jerry / YOYO 照片）与 Step 1–7；阶段按钮升级为菱形光点指示（激活态发光）、激活态金边；Step 卡加 `v-reveal` 交错显现。
- **价格方案**：保留 ¥9,800 / ¥12,800、包含项与「成果演示 / 常见疑问 / 预约首期名额」链接；价格卡加 `v-reveal`、`v-spotlight` 与顶部金属亮线（用 background 多层渐变实现，避免覆盖追光伪元素），强化重点金属质感。

### 2.2 服务详情 7 页（基于 `DetailShell.vue` 统一升级）
覆盖 `interview / onsite / online / qa / scenarios / assistant / deliverables.html`：
- 标题区升级深空径向光晕 + 网格光纹 + `GoldLight` 光带组件 + ghost 大字金属描边与渐变；h1 使用 `heroRise` 进入动画。
- 面包屑、TOC 玻璃侧卡（激活项金色左缘线）、价格侧卡金属材质；`:deep` 下 `.panel`、`.sub-card`（hover 抬升与金属描边）、`.callout`、`.kv-list` 全面升级。
- 各子页内部 tab 按钮、折叠按钮、筛选按钮仅受全局 `.btn`、材质变量影响，**事件绑定与 `v-if`/`v-show` 逻辑未改**。

### 2.3 `scenario.html`
- 保留 `?id=` 解析与回退逻辑、`otherScenarios` 过滤、`PrevNext` 参数生成。
- 前五位分工卡 `.flow-card` 升级为节点卡（图标徽章框、金色序号、hover 抬升、`v-reveal` 交错与 `v-spotlight`）；最终整合卡 `.flow-final` 用 CSS `::before`/`::after` 绘制「向下汇聚光带 + 光点」，视觉表达前五位 → 汇总执行的阶段关系，零新增文本节点（确保 `innerText` 与基线逐字一致）。

### 2.4 `interfaces.html`
- 保留 `?id=`、`history.replaceState`、键盘/滑动/标签/前后钮/速览卡全部逻辑，保留 `fade-swap` 与 `.iface-lightbox`。
- 升级图片查看器画框（金属双线框与内高光）、hover 图片亮度反馈、速览卡背景与激活态金色外环。

### 2.5 `course-carousel.html`
- 保留轮播全部状态机、`?i=`、拖拽阈值、wheel 阈值、自动播放暂停条件与 `.poster-lightbox`。
- 舞台加 `perspective: 1400px` 与前后侧卡景深（侧卡降低亮度/饱和度，hover 恢复；激活卡金边与柔和阴影），卡片过渡更柔和。

### 2.6 `faq.html`
- 保留主题 `v-show` 筛选、`<details :open>` + `summary @click.prevent` 受控结构与「全部展开/收起」，因此 `main.ts` 的打印展开逻辑不受影响。
- 升级筛选胶囊选中态与柔光、展开项金色渐变底色与 summary 色彩、答案区顶部细金线与 `faqAnswerIn` 纯 CSS 展开淡入动画。

## 3. 新增组件与 Composable 说明

| 文件 | 类型 | 作用与性能约束 |
| --- | --- | --- |
| `src/components/effects/ParticleField.vue` | 组件 | Canvas 2D 星尘粒子（桌面 64 / 移动 28 颗），缓慢漂浮 + 鼠标附近 ≤9px 微扰；IO 离屏暂停、`document.hidden` 暂停、reduced-motion 只画静态帧、DPR 上限 1.5。 |
| `src/components/effects/GoldLight.vue` | 组件 | 纯 CSS 香槟金光带装饰（blur 34px + 18s 慢呼吸），参数仅控制角度/强度/位置；reduced-motion 关动画。 |
| `src/components/effects/SpaceBackdrop.vue` | 组件 | 全站 fixed 深空背景层（`z-index: 0`，`contain: strict`），包含环境光晕、光带、`ParticleField` 与暗角，在 `main.ts` 统一挂载一次（所有页面共享，不在组件内重复实例化）。 |
| `src/components/transitions/PageTransition.vue` | 组件 | MPA 安全的页面内部进入过渡（0.72s 深空遮罩淡出 + 金色光线掠过），760ms 后自动卸载 DOM。`pointer-events: none`，**不拦截任何链接点击、不延迟跳转、不改 SPA**。 |
| `src/composables/useMotionPreference.ts` | Composable | 统一封装 reduced-motion / 移动宽度 / 粗指针 `matchMedia` 监听与卸载清理。 |
| `src/composables/useParallax.ts` | Composable | 通用 RAF 节流 + IO 离屏跳过 + CSS 变量直写的轻量滚动视差封装（当前默认未强制套在所有模块上，避免阅读干扰，供后续视觉扩展复用）。 |
| `src/composables/useMagnetic.ts` | 工具函数 | 按钮微磁吸：document 事件委托匹配 `.btn`，仅鼠标指针、非 reduced-motion 生效，位移写入 `--mag-x/--mag-y` CSS 变量（最大 5px），不改 transform 基准与点击事件。 |
| `src/styles/materials.css` / `src/styles/motion.css` | 样式 | 分级材质、按钮扫光与材质变量、进入过渡与动效降级规则（在 `main.css` 后引入）。 |

## 4. 新增依赖说明

- **项目 `package.json` 零新增依赖**：Three.js、Vue、字体、GSAP 均未新增（未引入 GSAP，滚动动效复用 IntersectionObserver + RAF + CSS Transition，零额外运行时体积）。
- 测试工具 `playwright-core` 安装在仓库外临时 QA 目录（`.aistep-qa/`），**不写入项目 `package.json` 与 `package-lock.json`**，不进入构建产物。

## 5. 构建结果

- 命令：`npm run build`（含 `vue-tsc --noEmit` 类型检查），退出码 **0**，耗时 **5.27s**。
- 关键产物对比（基线 → 改造后）：
  - `main` JS：91.52 kB（gzip 36.22 kB）→ 96.09 kB（gzip 37.78 kB），增量约 **1.56 kB gzip**（全局背景与过渡组件）。
  - `HomePage` JS：24.02 kB（gzip 10.16 kB）→ 26.44 kB（gzip 10.96 kB）。
  - `three.module` 独立异步分包：765.24 kB（gzip 195.81 kB）→ 完全不变（未加新 3D 依赖，仅复用已加载的 Three）。
  - 唯一构建警告与基线完全相同：`three.module` chunk 超过 500 kB（Three.js 按需异步分包的固有体积）。

## 6. 性能优化说明

1. Three.js 继续动态 `import()` 异步分包、`compileAsync` 并行编译着色器、离屏（IntersectionObserver）与页面切后台（visibilitychange）双重暂停、WebGL context lost 处理与失败 CSS 回退（`data-webgl="fallback"`）、`prefers-reduced-motion` 只渲染静态帧。
2. 新增星尘用 Canvas 2D 少量粒子而非 GPU 大量粒子模拟；不新增 WebGL 上下文（全站仍只有 1 个 Three.js canvas）。
3. 卡片材质用半透明渐变与内阴影模拟玻璃，避免在大面积普通卡片上使用 `backdrop-filter`（仅导航、TOC 卡、追光标签少量使用）。
4. 鼠标磁吸、3D 光源移动与视差全部直写 CSS 变量，不触发 Vue 组件重渲染与频繁布局属性修改；位移/缩放仅使用 `transform`，光效仅使用 `opacity`。
5. `SpaceBackdrop` 加 `contain: strict` 隔离重绘；页面进入遮罩 760ms 后从 DOM 移除，不常驻合成层。
