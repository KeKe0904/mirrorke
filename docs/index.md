---
layout: home
hero:
  name: mirrorke
  text: 国内镜像源聚合导航
  tagline: 一站查找国内可用的系统源、语言包源、Git 镜像、容器镜像与软件下载
  actions:
    - theme: brand
      text: 浏览镜像目录
      link: /mirrors/
    - theme: alt
      text: 使用教程
      link: /guides/what-is-mirror
features:
  - icon: 🧭
    title: 按分类查找
    details: 综合镜像站、系统源、语言包源、Git、容器、软件下载，六大分类集中管理。
  - icon: 🔍
    title: 关键词搜索
    details: 输入 pypi、npm、docker、ubuntu 等关键词即可快速定位到对应镜像源。
  - icon: 📋
    title: 复制即用
    details: 每个镜像源都附有配置命令或配置片段，一键复制，直接粘贴到终端即可。
  - icon: 📚
    title: 使用教程
    details: 从什么是镜像源到各类包管理器换源、部署本站，全部有图文步骤说明。
---

<script setup>
import MirrorSearch from './.vitepress/theme/components/MirrorSearch.vue'
</script>

<MirrorSearch />
