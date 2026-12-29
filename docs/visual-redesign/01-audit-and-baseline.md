# AISTEP 视觉升级 · Phase 1 源码审查与 Phase 2 改造基线

## 1. 基线信息

- 基线分支：`main`
- 基线 commit：`b45a9152332a75101b1a5c9493e0423ee6212c12`（`feat: add coach portraits to team cards and remove 5-2 label`）
- 建分支前工作区：`git status --porcelain` 为空，无未提交修改，无覆盖风险
- 改造分支：`feature/aistep-visual-redesign`
- 原始构建：`npm run build`（`vue-tsc --noEmit && vite build`）退出码 0，耗时约 5.14s，构建警告仅为既有 `three.module` 单 chunk > 500kB（异步分包所致，非本次引入）。
- 原始 `dist/` 封存位置（仓库外）：`../.aistep-qa/baseline-dist/`
- 基线内容快照（仓库外）：`../.aistep-qa/snapshot-baseline.json`（16 组 URL：12 入口 + scenario 参数/非法回退 + interfaces 参数 + carousel 参数，Playwright 实测 0 页面报错，另存桌面基线截图 `shots-baseline/`）。

## 2. 项目架构报告

- Vue 3.5（Composition API + `<script setup lang="ts">`）+ TypeScript 5.8（strict）+ Vite 6 多页应用（MPA，`base: './'`，12 个 HTML 入口，各页独立 `createApp`，非 SPA 路由）。
- `src/main.ts`：读取 `document.body.dataset.page`，动态 `import()` 对应 `src/pages/*.vue`（天然按页分包）；挂载前全局注册 `v-reveal`、`v-spotlight`；页面挂载后再挂载独立 Vue 实例 `ScrollMoreHint`；`nextTick` 后按 `location.hash` 做 `-96px` 偏移定位；监听 `beforeprint/afterprint` 展开/恢复全部 `<details>`。
- `vite.config.ts`：`rollupOptions.input` 显式列出 12 个 HTML；`server` 端口默认 3000；`build.assetsDir = 'assets'`。
- `package.json` scripts：`dev`（vite）、`build`（`vue-tsc --noEmit && vite build`，已内置类型检查）、`start`（零依赖 `server.js` 托管 `dist/`，HTML `no-cache`、带 hash 资源 immutable 缓存）。
- 部署：GitHub Pages（`.github/workflows/deploy-pages.yml`，推 `main` 自动构建发布）。

## 3. 页面清单与交互

| HTML 入口 | data-page / PageKey | 页面组件 | 核心交互（只读保护） |
| --- | --- | --- | --- |
| `index.html` | `home` | `HomePage.vue` | 6 模块固定顺序；AI 角色点击/悬停联动；30 天 5 阶段 tab；Hero Three.js 背景 |
| `interview.html` | `interview` | `InterviewPage.vue` | 6 主题 `v-if` 折叠/全部展开；复制 18 问 + toast；清单勾选 `localStorage: ic-interview-prep-v2`；PrevNext |
| `onsite.html` | `onsite` | `OnsitePage.vue` | 4 次上门 tab（`visit-1..4`）；PrevNext |
| `online.html` | `online` | `OnlinePage.vue` | 4 类卡点 tab；PrevNext |
| `qa.html` | `qa` | `QaPage.vue` | 复制提问模板 + toast；PrevNext |
| `scenarios.html` | `scenarios` | `ScenariosPage.vue` | `all/strategy/brand/ops/org` 筛选 + `TransitionGroup`；PrevNext |
| `scenario.html` | `scenario` | `ScenarioDetailPage.vue` | `?id=`（6 个合法 id，非法/缺失回退第 1 个）；前后场景 PrevNext；其他场景链接；DetailShell 的 `pageKey="scenarios"` |
| `assistant.html` | `assistant` | `AssistantPage.vue` | 3 种原型 tab；PrevNext |
| `deliverables.html` | `deliverables` | `DeliverablesPage.vue` | 结项清单 `localStorage: ic-acceptance-v2`；PrevNext |
| `interfaces.html` | `interfaces` | `InterfacesPage.vue` | `?id=`（5 合法值，默认第 1）+ `history.replaceState`；标签/前后钮/速览卡/键盘 ←→/横滑切换；全屏灯箱 `.iface-lightbox`（Esc/遮罩/关闭钮）；原图新窗口 |
| `course-carousel.html` | `course-carousel` | `CourseCarouselPage.vue` | `?i=`（1–6，默认 1）+ `replaceState`；前后钮/侧卡/圆点/缩略图；5s 自动播放与暂停/悬停/拖拽/后台暂停；拖拽阈值 46px；灯箱 `.poster-lightbox` |
| `faq.html` | `faq` | `FaqPage.vue` | 主题筛选（`v-show`）+ 受控 `<details>`（`:open` + `summary @click.prevent`）；全部展开/收起；默认 Q1 展开 |

导航与跳转：

- `AppHeader`：`mode="home"` 使用 `HOME_NAV`（`#top/#questions/#ai-team/#scenarios/#method/#pricing`），`mode="sub"` 使用 `SUBPAGE_NAV`（`index.html#...`）；6 项文案依次为「品牌主题 / 痛点共鸣 / 问题解决 / 应用场景 / 怎么实现 / 价格方案」，CTA「预约一对一咨询」指向价格锚点。
- 全站无 Footer；子页互链通过正文链接、`DetailShell` 面包屑/TOC/价格卡与 `PrevNext` 完成。
- 打印：无 `Footer`，`AppHeader` 含「导出 PDF」按钮调用 `window.print()`。

## 4. 组件复用关系

- 布局壳：`HomePage` 直接用 `AppHeader + 6 个 home/*Layer + FloatingActions`；8 个 DetailShell 系页面用 `DetailShell`（内部含 `AppHeader`、`FloatingActions`、面包屑、TOC、价格卡、`.detail-content` 插槽与 `:deep` 公共面板样式）。
- 通用组件：`GoldIcon`（内联 SVG 图标，零外部请求）、`PrevNext`、`ScrollMoreHint`（独立挂载）、`FloatingActions`（滚动环回顶 + 移动端底部 CTA）。
- 3D 场景：`AurumHeroScene.vue` 仅由 `HeroLayer.vue` 引用；Three.js 通过动态 `import('three')` 与 `RoomEnvironment.js` 异步分包（产物 `three.module` ~765KB raw / ~196KB gzip 单独 chunk，首屏主包不内联 Three.js）。

## 5. 当前设计系统与动效系统分析

- 色板现状：背景偏暖炭灰（`#17171a` / `#1d1c20` / `#1f1d1a` / `#2b2823`），香槟金 `#CFA458` 系列；目标方向要求升级为深空黑（`#08090B` / `#111114` / `#28251F`）+ 香槟金（`#CFA458` / `#E9D09A`）+ 铂银（`#E8E5DF` / `#99958C`）。
- 字体：`main.ts` 已引入本地打包的 Playfair Display Variable、Noto Serif SC Variable、Noto Sans SC Variable（@fontsource-variable，打包进 `dist/assets` 本地字体文件）与本地 `Satoshi` woff2（`fonts.css`），无境外 CDN 依赖，完全满足要求。
- 材质现状：`.gold-card` 已有渐变底 + 金边 + 内高光 + `v-spotlight` 追光；但层级区分弱（面板、子卡、按钮材质语言相近），导航为半透明模糊胶囊，缺少光线扫过与金属高光细节。
- 动效现状：`v-reveal`（IO + `.motion-reveal`/`.is-revealed`）、`v-spotlight`（CSS 变量 `--spot-x/--spot-y`）、Hero 内 `--hero-copy-shift`/`--hero-glow-shift` 视差、`AurumHeroScene` 已有离屏暂停（IO）、后台暂停（visibilitychange）、`reduced-motion` 静态帧、context lost/restored 处理、`compileAsync`、移动端低像素比/粒子降级。

## 6. 逐页面改造清单（不改业务逻辑与文案）

1. **全局 Design System**：深空黑色板与语义变量、多层玻璃/金属材质（标准卡 / 浮层卡 / 重点价格卡分级）、金属按钮光线扫过与微磁吸、玻璃导航与金色滚动进度细线、全站轻量深空背景（星尘 Canvas + 环境光带 + 噪点，纯装饰、低功耗）、页面内部进入转场（不拦截链接跳转）。
2. **首页 `index.html`**：
   - Hero：增强现有 `AurumHeroScene`（自定义 HDR 风格环境反射 RoomEnvironment 调参、冷暖金分层材质、程序化光带反射源、金属小球与轨道粒子环、空间连线几何、淡雾空间层次、鼠标与滚动驱动的相机/物体纵深），文字遮罩适配 `#08090B` 深空底色，增强文字与 3D 构图。
   - 痛点：保留 9 问列表与左栏结构，卡片材质与逐条 stagger reveal，重点香槟金强调。
   - AI 团队：保留席位图与 6 卡联动，升级金属面板、角色卡金属边缘与悬停纵深。
   - 应用场景：保留整行场景标题列表与跳转，升级为带编号层次与光线扫过的金属行卡，悬浮纵深。
   - 实现方法：保留 5 阶段 tab、教练照片卡、Step 1–7 列表，升级阶段轨道视觉连接线与滚动进入动效。
   - 价格方案：保留价格卡与链接，强化克制的金属边框高光与材质细节。
3. **服务详情 7 页（DetailShell）**：升级标题区（深空光晕、ghost 字金属描边、进入动效）、面包屑/TOC 玻璃卡/价格卡材质、`:deep` 面板与子卡分级、列表与表格材质、进入动画与移动端节奏。
4. **`scenario.html`**：在 `ScenarioDetailPage.vue` 视觉层优化分工卡片/节点连线感与最终输出强调，保留 `?id=` 与链接逻辑。
5. **`interfaces.html`**：优化查看器金属画框、光晕与灯箱背景层次，保留 `?id=`、键盘/滑动/灯箱行为。
6. **`course-carousel.html`**：优化舞台前后景深与卡片材质，保留轮播状态机、自动播放规则、`?i=` 与拖拽/键盘绑定。
7. **`faq.html`**：优化筛选条、`<details>` 材质、选中态与展开态视觉，保留 `<details>` DOM 与 `:open` 受控逻辑（保障打印展开逻辑不破）。

## 7. 风险与规避

- **`.motion-reveal` 初始透明**：新加 reveal 的元素必须带兜底（reduced-motion / 无 IO / print 强制可见），截图与测试前先滚动触发再对比。
- **DOM 契约**：不改 `<details>`、灯箱类名、`data-page`、section `id`、`.cc-stage` 拖拽 class、`ref` 名称与按钮点击处理。
- **硬编码底色**：原 CSS 与 Hero 遮罩中硬编码的 `#17171a` / `rgba(23,23,26,...)` 需同步为深空色，避免出现色块断层。
- **Backdrop Filter 开销**：仅导航与核心浮层使用 blur，普通卡片用半透明渐变模拟玻璃，避免大面积 backdrop-filter。
- **性能**：装饰粒子使用 Canvas 2D 少量粒子（非 GPU 密集粒子系统）并离屏/后台暂停；WebGL 失败自动 CSS 降级。

## 8. 验收清单（Phase 6 自动化核对项）

- 内容级对比：16 组 URL 的 `document.title`、`h1..h4` 文本序列、`main` 纯文本、所有 `a[href]` 文本与目标、页面 `id` 集合与基线快照一致（装饰组件须 `aria-hidden` 且不含文本，确保 `innerText` 完全一致）。
- 功能测试：导航与跳转、锚点高亮、`scenario.html?id=` 参数回退、首页角色/阶段切换、scenarios 筛选、tabs（onsite/online/assistant）、复制 toast、清单勾选与 localStorage 持久化、interfaces 切图与灯箱、carousel 轮播与暂停与灯箱、faq 筛选与展开、PrevNext。
- 视觉与降级：桌面 1440×900 与移动端 390×844 截图、无横向溢出、WebGL 禁用降级、`prefers-reduced-motion` 降级、控制台无 pageerror。
