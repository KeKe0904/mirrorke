---
title: Docker 镜像加速
---

# Docker 镜像加速

Docker Hub 在国内访问不稳定，常见做法是配置镜像加速器。

## 配置方法

编辑 `/etc/docker/daemon.json`（没有就新建）：

```json
{
  "registry-mirrors": [
    "https://<你的专属前缀>.mirror.aliyuncs.com"
  ]
}
```

然后重启 Docker：

```bash
sudo systemctl daemon-reload
sudo systemctl restart docker
```

验证是否生效：

```bash
docker info | grep -A 5 "Registry Mirrors"
```

## 加速地址从哪来

- **阿里云 ACR**：登录 [容器镜像服务控制台](https://cr.console.aliyun.com/)，在「镜像工具 → 镜像加速器」中获取专属地址（推荐）
- **腾讯云 TCR**、**华为云 SWR**：控制台同样提供加速地址

## 注意事项

- 公共加速器（如中科大 `docker.mirrors.ustc.edu.cn`）政策调整频繁，可能随时停止服务，请以实际测试为准
- 加速器只代理 Docker Hub 官方镜像，`ghcr.io`、`quay.io` 等其他仓库需要单独配置
- 如果服务器在云厂商内网，优先使用同厂商的加速地址，速度最快
