---
title: Git 镜像与 GitHub 加速
---

# Git 镜像与 GitHub 加速

Git 相关有两类需求：**下载大型开源项目的源码**，以及**访问 GitHub 上的仓库**。

## 使用高校 Git 镜像

清华与中科大提供了常用开源项目的 Git 仓库镜像，可直接 `git clone`：

```bash
git clone https://mirrors.tuna.tsinghua.edu.cn/git/git.git
```

已经 clone 过的仓库可以把远程地址换成镜像：

```bash
git remote set-url origin https://mirrors.tuna.tsinghua.edu.cn/git/git.git
```

## 把 GitHub 仓库导入国内平台

如果你需要长期访问某个 GitHub 仓库，可以把它导入 Gitee 或 GitCode：

1. 注册并登录 [Gitee](https://gitee.com/) 或 [GitCode](https://gitcode.com/)
2. 选择「导入仓库」，粘贴 GitHub 仓库地址
3. 之后从国内平台 clone，速度会快很多

> 注意：导入的是当时的快照，上游更新后需要手动或在平台里开启同步。

## 关于 GitHub 加速代理

社区有一些基于反向代理的 GitHub 加速项目（如 `gh-proxy` 一类），可以加速 clone 和 Release 下载。但公共代理**域名变动频繁、稳定性和隐私无法保证**，重要项目建议：

- 自建代理（需一台海外服务器）
- 或使用上述代码托管平台导入

## SSH 与 HTTPS 的选择

镜像站通常只支持 HTTPS。如果原仓库用的是 SSH 地址（`git@github.com:user/repo.git`），换成镜像时改为 `https://` 地址即可。
