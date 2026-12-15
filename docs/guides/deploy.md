---
title: 部署本站
---

# 部署本站

本站是纯静态的 VitePress 站点，可以部署到任何静态托管平台。这里介绍如何部署到**热铁盒网页托管**（Git 自动部署）。

## 一、本地构建

需要 Node.js 18+（推荐 20/22）：

```bash
npm install
npm run build     # 产物输出到 docs/.vitepress/dist
npm run preview   # 本地预览构建结果
```

## 二、推送到 GitHub

```bash
git init
git add .
git commit -m "init mirrorke"
git branch -M main
git remote add origin https://github.com/<你的用户名>/mirrorke.git
git push -u origin main
```

## 三、配置热铁盒自动部署

1. 在热铁盒网页托管管理页面右上角菜单中生成 **API 密钥**（只显示一次，妥善保存）
2. 在项目根目录执行初始化向导（需要 Deno 2.8+）：

```bash
deno -Ar https://host.retiehe.com/cli init
```

3. 按向导选择：
   - 选择要部署的网站（或新建）
   - 选择域名（热铁盒免费域名 / 自己的域名）
   - 构建命令：`build`
   - 输出目录：`docs/.vitepress/dist`
   - 开启「推送到 Git 时自动部署」→ 选择 GitHub
4. 到 GitHub 仓库 `Settings → Secrets and variables → Actions` 新建 secret：
   - Name：`RTH_API_KEY`
   - Secret：粘入刚才的 API 密钥

之后每次 `git push`，热铁盒会自动执行构建并发布。

## 四、如果部署在子路径

如果站点不是挂在域名根目录（例如 `https://xxx.rth1.xyz/mirrorke/`），需要在 `docs/.vitepress/config.mts` 中设置：

```ts
export default defineConfig({
  base: '/mirrorke/',
  // ...
})
```

使用独立域名或免费域名根路径时保持默认 `base: '/'` 即可。

本站配置也支持通过环境变量 `SITE_BASE` 覆盖，例如 GitHub Actions 中传入 `SITE_BASE=/mirrorke/`。

## 五、其他部署方式

- **GitHub Pages**：配合 GitHub Actions 构建并发布 `docs/.vitepress/dist`
- **Vercel / Netlify / Cloudflare Pages**：导入仓库，构建命令 `npm run build`，输出目录 `docs/.vitepress/dist`
- **对象存储 + CDN**：上传 `docs/.vitepress/dist` 下的文件即可
