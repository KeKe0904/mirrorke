<script setup lang="ts">
import { computed } from 'vue'
import mirrors from '../../../data/mirrors.json'
import { categories } from '../../../data/categories'

const total = computed(() => (mirrors as any[]).length)
const catCount = computed(() => categories.length)
</script>

<template>
  <section class="mr-section">
    <p class="mr-eyebrow">Capabilities</p>
    <div class="mr-features">
      <div class="mr-feature">
        <svg class="mr-feature-icon" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
          <rect x="3.5" y="3.5" width="8" height="8" />
          <rect x="16.5" y="3.5" width="8" height="8" />
          <rect x="3.5" y="16.5" width="8" height="8" />
          <rect x="16.5" y="16.5" width="8" height="8" />
        </svg>
        <h3 class="mr-feature-title">按分类查找</h3>
        <p class="mr-feature-desc">综合镜像站、系统源、语言包源、Git、容器、软件下载、AI 模型，{{ catCount }} 个分类集中管理。</p>
      </div>
      <div class="mr-feature">
        <svg class="mr-feature-icon" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
          <circle cx="12.5" cy="12.5" r="7.5" />
          <path d="M18.2 18.2L24.5 24.5" />
        </svg>
        <h3 class="mr-feature-title">关键词搜索</h3>
        <p class="mr-feature-desc">输入 pypi、npm、docker、ubuntu 等关键词，即时定位对应镜像源。</p>
      </div>
      <div class="mr-feature">
        <svg class="mr-feature-icon" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
          <rect x="9.5" y="9.5" width="15" height="15" />
          <path d="M18.5 9.5V3.5h-15v15h6" />
        </svg>
        <h3 class="mr-feature-title">复制即用</h3>
        <p class="mr-feature-desc">每条镜像源都附带配置命令或配置片段，一键复制，直接粘贴到终端。</p>
      </div>
      <div class="mr-feature">
        <svg class="mr-feature-icon" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
          <path d="M4 4.5h13.5L24 11v12.5H4z" />
          <path d="M17.5 4.5V11H24M8 15.5h12M8 19.5h8" />
        </svg>
        <h3 class="mr-feature-title">使用教程</h3>
        <p class="mr-feature-desc">从什么是镜像源到各类包管理器换源、部署本站，全部有步骤说明。</p>
      </div>
    </div>

    <div class="mr-stats">
      <div class="mr-stat">
        <div class="mr-stat-num">{{ total }}</div>
        <div class="mr-stat-label">镜像源条目</div>
      </div>
      <div class="mr-stat">
        <div class="mr-stat-num">{{ catCount }}</div>
        <div class="mr-stat-label">分类</div>
      </div>
      <div class="mr-stat">
        <div class="mr-stat-num">CN</div>
        <div class="mr-stat-label">仅收录国内可用源</div>
      </div>
      <div class="mr-stat">
        <div class="mr-stat-num">2026</div>
        <div class="mr-stat-label">数据核对年份</div>
      </div>
    </div>
  </section>
</template>
