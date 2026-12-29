# 企业家专属 AI 私人教练 · 官方网站（Vue 3 + TypeScript 重构版）

面向企业家、创业者与管理者的「2027 专属 AI 私教课」官网。依据《第一层 主题.docx》的品牌叙事层级重构信息架构，采用**暖炭曜石 × 香槟金（Lighter Obsidian × Champagne Aurum）暗黑奢华视觉体系**，搭配 Three.js 3D 金属与粒子光效。

- **在线预览（GitHub Pages）**：https://oucheer.github.io/ai-private-coach/ （推送至 `main` 分支后由 GitHub Actions 自动构建部署）
- **静态构建包下载（Release）**：https://github.com/oucheer/ai-private-coach/releases

## 1. 技术栈与架构

- **Vue 3.5**（Composition API + `<script setup lang="ts">`）
- **TypeScript 5.8** + **vue-tsc**（构建前强制类型检查）
- **Vite 6** 多页应用（MPA）：12 个 HTML 入口（首页 + 7 个服务详情页 + 协同场景详细运行页 `scenario.html?id=...` + 完整界面展示页 `interfaces.html` + 课程轮播页 `course-carousel.html` + 常见疑问页 `faq.html`），各页面代码按需分包
- **Three.js（WebGL）**：首屏香槟金金属纽结雕塑、三层轨道金环与 6 颗卫星球、粒子星云、体积辉光与鼠标/滚动视差（按需异步分包加载、异步并行编译着色器、离屏暂停渲染）
- **本地字体打包**（不依赖境外 CDN）：Playfair Display Variable（品牌英文标题）、Satoshi（英文正文与导航，本地 woff2）、Noto Serif SC Variable 思源宋体（中文标题）、Noto Sans SC Variable 思源黑体（中文正文）
- **server.js**：零第三方依赖的 Node 静态服务器，用于生产托管 `dist/` 产物

## 2. 环境要求与快速启动

- **Node.js >= 18**（推荐 Node 20 或 22 LTS）

```bash
# 首次安装依赖
npm install

# 开发调试（Vite 开发服务器，支持热更新，默认 http://localhost:3000）
npm run dev

# 生产构建（先执行 vue-tsc 类型检查，再输出到 dist/）
npm run build

# 生产启动（零依赖 Node 服务，托管 dist/，默认 http://localhost:3000）
npm start
```

自定义端口：

- macOS / Linux：`PORT=8080 npm run dev` 或 `PORT=8080 npm start`
- Windows PowerShell：`$env:PORT=8080; npm run dev` 或 `$env:PORT=8080; npm start`

> 注意：重构后页面由 Vue 渲染，需通过 HTTP 服务访问，不支持直接双击 HTML（`file://`）打开。执行 `npm start` 前请先运行 `npm run build` 生成 `dist/`。

## 3. 首页信息层级（按 Word 文档顺序）

| 顺序 | 锚点 ID | 对应文档层级 | 核心内容 |
| --- | --- | --- | --- |
| 1 | `#top` | 导航：品牌主题 | 「商务人士身边的专属一对一AI私教」、两行 slogan、导师公式与价格提示（主 CTA 已移除） |
| 2 | `#questions` | 导航：痛点共鸣 | 目标人群、2027 年的 9 个经营困惑列表（常见疑问已移至价格区下方的独立入口卡片） |
| 3 | `#ai-team` | 导航：问题解决 | 「不慌……」标题文案后紧跟「您的私人 AI 团队席位图」+ 6 张同款席位式角色卡（名称带 AI、无 001 编号）+ 角色详情联动 |
| 4 | `#scenarios` | 导航：应用场景 | 6 个完整 Word 场景标题整行单列显示，点击跳转 `scenario.html?id=<场景id>`；下方仅保留小巧的「课程轮播」胶囊按钮（跳转 `course-carousel.html`）与协同宣言 |
| 5 | `#method` | 导航：怎么实现 | 「实现这一切，只需 1 个月」（5 个阶段一行一张卡片）→ 5-2 团队（Oliver、Jerry、YOYO）→ 课程介绍（Step 1–7） |
| 6 | `#pricing` | 导航：价格方案 | 首期创始价 ¥9,800/人单张价格卡（下方不再放大卡片）；标题右侧为同款胶囊按钮「成果演示」（跳转 `interfaces.html`）与「常见疑问」（跳转 `faq.html`） |

## 4. 保留的核心信息与参数对齐说明

- **服务子页面保留并重构（7 个）**：`/interview.html`（18 问访谈库、准备清单）、`/onsite.html`（4 次教学与 120 分钟节奏）、`/online.html`（4 类卡点）、`/qa.html`（陪跑边界与参数）、`/scenarios.html`（12 个可筛选候选场景 + 2 个解剖示例）、`/assistant.html`（3 类助手原型）、`/deliverables.html`（复盘维度与验收自测）。
- **已按需求移除的旧内容**：页脚栏（含服务说明与旧导航）、六大能力模块页及入口、首页六个经营维度价值桥、课堂节奏折叠条、场景筛选横条、额外常规/企业价格档、首屏限量招募徽章与「认识六位 AI 员工」按钮及底部四格指标，以及各层「第几层 · …」角标。
- **与旧网页冲突的口径以 Word 文档为准**：
  - 深度需求访谈：20 分钟 → **60–120 分钟**。
  - 课后陪伴：180 天答疑 → **90 天陪跑服务**（含前 30 天集中服务期）。
  - 价格：标准价 **¥12,800/人**、首期创始客户计划 **¥9,800/人**。
- **场景数量的衔接**：Word 强调先筛 1–2 个优先场景，旧站为 3–5 个场景；现统一表述为「先共同筛选 1–2 个核心突破场景，逐步扩展至 3–5 个可复用场景池」。
- **占位项**：文档中的 `XX` 品牌占位已自然化为「我们将带您……」；二维码、联系人、电话、签约主体等未提供信息继续以【待确认】展示，未做虚构。

## 5. 目录结构与动效扩展

```text
├── index.html / scenario.html / *.html   12 个 Vite MPA HTML 入口（body[data-page] 指定页面）
├── src/
│   ├── main.ts                  按页面键动态加载对应 SFC（自动分包）并注册全局指令
│   ├── data/                    结构化内容（home.ts 对应 Word，library.ts 为子页详库）
│   ├── composables/             可复用组合式函数：滚动进度、导航高亮、清单勾选、剪贴板
│   ├── directives/motion.ts     v-reveal 滚动显现、v-spotlight 金色追光（直写 CSS 变量）
│   ├── components/
│   │   ├── home/                首页六大内容模块组件
│   │   ├── AppHeader.vue / DetailShell.vue / AurumHeroScene.vue / GoldIcon.vue ...
│   ├── pages/                   12 个页面级 SFC（含场景详情、完整界面展示、课程轮播、常见疑问独立页）
│   ├── assets/fonts/            Satoshi 本地 woff2（400/500/700）
│   └── styles/                  fonts.css 字体声明 + main.css 暗黑奢华 Design Tokens、材质卡片与动效
├── server.js                    零依赖 Node 静态服务器（托管 dist/）
└── vite.config.ts               MPA 多入口与相对 base 配置（支持子目录部署）
```

动效扩展建议：

- 面板切换统一使用 `<Transition name="fade-swap" mode="out-in">`；列表筛选用 `<TransitionGroup name="list-fade">`；弹窗使用 `<Teleport>` + `modal-fade`。
- 全局缓动与时长集中在 `:root` 的 `--ease-*` 与 CSS 变量；全站遵循 `prefers-reduced-motion` 降级（3D 场景仅渲染静态帧），并在打印时自动转白底黑字、隐藏 WebGL 层并展开折叠面板。
- 首屏 `AurumHeroScene.vue` 在滚出视口或页面切至后台时自动暂停渲染循环，通过 `IntersectionObserver` 与 `visibilitychange` 双重节能；不支持 WebGL 时自动回退为纯 CSS 香槟金渐变背景。

## 6. 部署说明

1. 本地或 CI 执行 `npm ci && npm run build`，将 `dist/` 整个目录上传到服务器或静态托管平台。
2. 若使用 Node 托管，将 `server.js`、`package.json` 与 `dist/` 放在同一目录，执行 `npm start`（或使用 PM2：`pm2 start server.js --name ai-private-coach`）。
3. 无后缀路径（如 `/interview`、`/onsite`）在 `server.js` 中已支持自动映射到对应 `.html`。若部署在子目录下，`vite.config.ts` 的 `base: './'` 会生成相对资源路径，请勿使用带前导斜杠的手写资源引用。
