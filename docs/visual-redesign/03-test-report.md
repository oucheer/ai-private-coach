# AISTEP 视觉升级 · 测试与验收报告

测试方式：Playwright（`playwright-core` 驱动本机 Microsoft Edge，Chromium 内核）+ 原始构建静态服务对比。

## 1. 内容一致性验收（对比封存基线 `baseline-dist`）

使用同一采集脚本对基线服务（端口 4190）与改造后服务（端口 4181）的 **16 组 URL** 采集并逐项对比：

- 覆盖：12 个页面入口 + `scenario.html?id=partnership` / 非法参数回退 + `interfaces.html?id=shiye` + `course-carousel.html?i=3`。
- 对比字段：`document.title`、`h1`、`h1/h2/h3/h4` 完整文本序列与标签层级、`main` 区域纯文本（`innerText` 规范化）、全部 `<a>` 文本与目标路径、`id` 锚点集合。
- **结果：标题/正文/栏目/列表/价格/参数/锚点 ID 差异为 0**；链接文本与目标路径差异为 0（仅 `interfaces` 页「原图新窗口打开」图片绝对 URL 中的测试源站端口号 `4190 → 4181` 不同，图片文件名与 hash 完全一致）。
- DOM 中新增内容均为 `aria-hidden="true"` 的无文本装饰元素（星尘 canvas、光带、过渡遮罩），未新增任何可见文字或链接。

## 2. 功能与降级自动化测试（22 项）

运行结果：**22 / 22 通过**，浏览器 `pageerror` 数量 **0**。

| 分组 | 测试项 | 结果 |
| --- | --- | --- |
| 导航 | 首页 6 项导航文案/顺序/href 保持原样 | PASS |
| 导航 | 点击锚点跳转滚动与当前栏目高亮（`is-active` + `is-scrolled`） | PASS |
| 导航 | 导出 PDF 按钮调用 `window.print`（测试 stub 防弹窗） | PASS |
| 首页交互 | AI 团队 6 席位联动切换详情（默认研究员 → 执行助理等切换） | PASS |
| 首页交互 | 30 天 5 阶段 tab 切换详情 | PASS |
| URL参数 | `scenario.html?id` 合法参数显示对应场景、非法参数回退场景 1 | PASS |
| URL参数 | `scenario.html` 的 PrevNext 与场景链接参数正确 | PASS |
| URL参数 | `interfaces.html?id=shiye` 正确高亮、切换后 `replaceState` 回写 `?id=` | PASS |
| 界面浏览 | `interfaces` 键盘 ←/→ 切图、点击主图打开全屏灯箱、Esc 关闭 | PASS |
| 轮播 | `course-carousel?i=3` 参数、下一钮切换并回写 `?i=`、圆点跳转、暂停按钮、海报灯箱打开与 Esc 关闭 | PASS |
| 筛选器 | `scenarios` 领域筛选与可见数量计数正确减少 | PASS |
| 筛选器 | `faq` 主题筛选（`v-show`）、`<details>` 单项展开与全部展开 | PASS |
| Tab切换 | `onsite` 标签切换（`aria-selected` 与 `.is-active` 同步更新） | PASS |
| Tab切换 | `online` 标签切换 | PASS |
| Tab切换 | `assistant` 助手原型标签切换 | PASS |
| 清单勾选 | `interview` 清单勾选写 `localStorage: ic-interview-prep-v2`，刷新后状态保持 | PASS |
| 清单勾选 | `deliverables` 清单勾选写 `localStorage: ic-acceptance-v2` | PASS |
| 剪贴板 | `interview` 复制问题库、`qa` 复制提问模板均弹出成功提示 toast | PASS |
| 折叠面板 | `interview` 主题折叠 `aria-expanded` 切换 | PASS |
| 移动端 | 12 页面 390×844 全部 **0 横向溢出**，移动菜单点击展开 / Esc 关闭正常 | PASS |
| 降级 | `prefers-reduced-motion: reduce`：页面过渡遮罩不渲染、`.motion-reveal` 强制 `opacity: 1` 可读、Three.js 正常渲染静态帧 | PASS |
| 降级 | 浏览器禁用 WebGL（`--disable-webgl`）后 `AurumHeroScene` 自动进入 `data-webgl="fallback"`，首屏标题清晰可见，0 JS 报错 | PASS |

> 注：测试期间曾出现 3 项 tab 误报失败，原因为测试脚本错误比较了「第 1 个 tab 初始 class」与「第 2 个 tab 点击后 class」（两者激活态 class 相同）；改为核对 `aria-selected` 状态与激活类后全数通过，非业务功能问题。

## 3. 视觉与构建验收

- `npm run build`（含 `vue-tsc --noEmit`）通过，退出码 0。
- 已检查黑金色调统一、香槟金使用克制、3D 金属高光层次分明、卡片层级区分、文字对比度、移动端布局。
- Git 红线核验：`src/data/`、`src/types.ts`、`package.json`、`vite.config.ts`、所有 `.html` 入口相对基线 commit `b45a915` **0 diff**。

## 4. 截图索引

- 桌面端（`docs/visual-redesign/screenshots/desktop/`）：
  - `index.webp`（首屏）、`index-full.webp`（整页长图）
  - 12 个页面入口各一张首屏：`interview / onsite / online / qa / scenarios / scenario / assistant / deliverables / interfaces / course-carousel / faq`（.webp）
- 移动端 390×844（`docs/visual-redesign/screenshots/mobile/`）：
  - `index / interview / scenario / interfaces / course-carousel / faq`（.webp，2x DPR）
