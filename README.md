# 企业家专属 AI 私人教练 · 官方网站

面向企业家的「AI 私人教练」课程销售与介绍网站。纯 HTML + CSS + JavaScript 静态页面，配套零第三方依赖的 Node.js 静态服务器，支持 `npm run dev` 一键启动。

## 1. 环境要求

- **Node.js >= 14**（推荐 18 或 20 LTS）
- 无需执行 `npm install`：`server.js` 仅使用 Node 内置模块，无外部依赖，内网或断网环境也可直接运行。

## 2. 快速启动

```bash
# 开发/预览启动（推荐）
npm run dev

# 生产启动（与 npm run dev 等价）
npm start
```

- 默认监听地址：`0.0.0.0`
- 默认端口：`3000`
- 本地访问：`http://localhost:3000`

### 自定义端口

| 系统 / Shell | 命令 |
| --- | --- |
| Linux / macOS | `PORT=8080 npm run dev` |
| Windows PowerShell | `$env:PORT=8080; npm run dev` |
| Windows CMD | `set PORT=8080 && npm run dev` |

> 说明：本项目为纯静态站点，不需要打包编译；`npm run build` 仅输出提示信息。所有页面链接均为相对路径，支持部署在根目录或子目录下。

## 3. 部署到服务器

### 方式一：通过 Git 拉取

仓库为私有仓库时，请先配置服务器的 Git 访问凭证（或 Personal Access Token）：

```bash
git clone https://github.com/oucheer/ai-private-coach.git
cd ai-private-coach
npm run dev
```

### 方式二：上传压缩包（无需在服务器配置 Git 凭证）

将项目全部 Web 文件（HTML、`assets/`、`server.js`、`package.json` 等）上传到服务器目录并解压，进入该目录执行 `npm run dev`。

### 后台持续运行

```bash
# 简易后台运行
PORT=3000 nohup npm run dev > app.log 2>&1 &

# 或使用 PM2 守护进程（推荐长期运行）
npm install -g pm2
pm2 start server.js --name ai-private-coach
pm2 save
```

### 让别人通过链接访问

1. **放行端口**：在云服务器控制台安全组与系统防火墙中放行运行端口（默认 `3000`）。
2. **直接分享**：访问 `http://<服务器公网IP>:3000`，子页面（如 `/interview.html`、`/onsite.html`）均可正常跳转；也支持无后缀路径（如 `/interview`）。
3. **绑定域名（可选）**：如需使用 `http://域名` 不带端口号访问，可在服务器安装 Nginx 做反向代理：
   ```nginx
   server {
       listen 80;
       server_name 你的域名;

       location / {
           proxy_pass http://127.0.0.1:3000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```
   在中国大陆服务器绑定域名对外提供网站访问，需先完成 ICP 备案。

## 4. 页面结构

| 文件 | 说明 |
| --- | --- |
| `index.html` | 首页：Hero 首屏 + 一行一条目可跳转的服务交付清单、核心价值、六大模块、定价方案、FAQ |
| `curriculum.html` | 六大课程模块详情（支持 `#m1`—`#m6` 选项卡直达） |
| `interview.html` | 01 前期深度访谈（20 分钟访谈说明、参考问题库、访谈准备清单） |
| `onsite.html` | 02 上门一对一教学（4 次教学主线切换、课堂节奏、现场准备） |
| `online.html` | 03 线上专项辅导（4 类典型卡点切换、辅导结构、会前准备） |
| `qa.html` | 04 日常答疑陪伴（180 天答疑边界与量化服务参数） |
| `scenarios.html` | 05 个性化应用场景（筛选标准与候选场景分类浏览） |
| `assistant.html` | 06 个人 AI 助手（助手构成要素、典型原型与搭建流程） |
| `deliverables.html` | 07 完整交付闭环（方案、复盘与验收自测清单） |

## 5. 目录文件

```text
├── index.html / 各子页面.html   9 个页面文件
├── assets/
│   ├── style.css                全站视觉样式、响应式（手机表格卡片化）与打印样式
│   └── app.js                   全站交互脚本（选项卡、筛选、清单进度、动效）
├── package.json                 npm run dev / start 脚本定义
├── server.js                    零依赖 Node 静态服务器
└── README.md                    项目说明与部署文档
```
