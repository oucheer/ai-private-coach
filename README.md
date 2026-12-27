# 企业家专属 AI 私人教练 · 多页面静态网站

纯 HTML + CSS + JavaScript 实现的营销官网，支持 `npm` 一键启动。无第三方 npm 依赖，服务器装好 Node.js（14+）即可直接运行，无需联网下载依赖包。

## 一、本地或服务器用 npm 启动

```bash
# 推荐（默认监听 0.0.0.0:3000）
npm start

# 开发预览命令同样可用（等价于 npm start）
npm run dev
```

- 自定义端口：Linux/macOS 用 `PORT=8080 npm start`；Windows PowerShell 用 `$env:PORT=8080; npm start`。
- `npm run build` 为占位命令（纯静态站点无需打包编译，直接启动即可）。
- 支持干净链接：例如 `/interview` 会自动打开 `interview.html`，原有 `/interview.html` 链接照常可用。

## 二、部署到服务器并分享链接给别人

1. 服务器安装 Node.js 后拉取代码并启动：
   ```bash
   git clone https://github.com/oucheer/ai-private-coach.git
   cd ai-private-coach
   npm start
   ```
2. 需要后台长期运行（任选其一）：
   - 简易后台：`nohup npm start > app.log 2>&1 &`
   - PM2 守护：`npm install -g pm2 && pm2 start server.js --name ai-coach`
3. 对外分享访问前确认：
   - 服务器云控制台的**安全组 / 防火墙**已放行对应端口（默认 3000）。
   - 若使用域名 + 80/443 端口，可用 Nginx 反向代理到 `127.0.0.1:3000`；中国大陆服务器绑定域名对外提供访问需完成 ICP 备案。
   - 也可以使用纯静态托管（腾讯云 COS、阿里云 OSS、GitHub Pages、Vercel 等）直接托管 HTML/CSS/JS 文件，入口设为 `index.html`（所有页面链接均为相对路径，支持子目录部署）。

## 三、目录与页面结构

```
├── index.html          首页（Hero + 独立通栏单行跳转交付卡）
├── interview.html      01 前期深度访谈（20 分钟访谈 + 参考问题 + 准备清单）
├── onsite.html         02 上门一对一教学（4 次主线交互切换 + 120 分钟节奏 + 上门准备）
├── online.html         03 线上专项辅导（4 类卡点选项卡 + 60 分钟结构 + 会前三件套）
├── qa.html             04 日常答疑陪伴（180 天答疑边界 + 量化服务参数）
├── scenarios.html      05 个性化应用场景（筛选四标准 + 12 场景分类筛选 + 解剖示例）
├── assistant.html      06 个人 AI 助手（4 要素公式 + 3 类助手原型切换 + 5 步搭建）
├── deliverables.html   07 完整交付闭环（专属学习方案 + 企业应用初步方案 + 复盘与验收自测）
├── curriculum.html     08 六大课程模块（交互选项卡详解 + 一览表，支持 #m1~#m6 直达）
├── assets/
│   ├── style.css       全站共享视觉设计系统、响应式（含手机表格卡片化）、动效与 A4 打印样式
│   └── app.js          全站共享交互脚本（零外部依赖）
├── server.js           零依赖 Node 静态文件服务器（供 npm start 调用）
├── package.json        npm 启动脚本配置
└── README.md           使用与部署说明
```
