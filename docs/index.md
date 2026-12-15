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
---

<script setup>
import MirrorSearch from './.vitepress/theme/components/MirrorSearch.vue'
import HomeFeatures from './.vitepress/theme/components/HomeFeatures.vue'
</script>

<MirrorSearch />

<HomeFeatures />
