# mirrorke

国内镜像源聚合导航 —— 收集国内可用的系统源、语言包源、Git 镜像、容器镜像、软件下载与 AI 模型镜像（目前 7 个分类、97 条），并提供使用教程。

站点基于 [VitePress](https://vitepress.dev/) 构建，纯静态，可直接部署到热铁盒网页托管 / GitHub Pages / Vercel 等。

## 目录结构

```
mirrorke/
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts          # 导航、侧边栏、搜索、base
│   │   └── theme/
│   │       ├── index.ts
│   │       ├── custom.css
│   │       └── components/
│   │           ├── MirrorList.vue    # 镜像卡片列表
│   │           └── MirrorSearch.vue  # 首页搜索
│   ├── data/
│   │   ├── mirrors.json        # 所有镜像源数据（唯一数据源）
│   │   └── categories.ts       # 分类定义
│   ├── mirrors/                # 镜像目录页面
│   ├── guides/                 # 教程文章
│   └── index.md                # 首页
├── package.json
└── .gitignore
```

## 本地开发

需要 Node.js 18+（推荐 20/22）。

```bash
npm install
npm run dev        # 启动开发服务器
npm run build      # 构建，产物在 docs/.vitepress/dist
npm run preview    # 预览构建结果
```

## 新增镜像源

只需要编辑 `docs/data/mirrors.json`，按字段填写即可，页面会自动渲染。字段说明见 `docs/guides/contribute.md`。

## 部署

详见 `docs/guides/deploy.md`，包含热铁盒 Git 自动部署完整步骤。

## 说明

镜像地址与可用性会随时间变化，收录时已核对（见每条记录的 `updatedAt`），使用前请以各镜像站官方页面为准。
