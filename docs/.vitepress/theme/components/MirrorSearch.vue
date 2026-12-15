<script setup lang="ts">
import { computed, ref } from 'vue'
import mirrors from '../../../data/mirrors.json'
import { categories } from '../../../data/categories'

interface Mirror {
  id: string
  category: string
  name: string
  url: string
  org?: string
  tags?: string[]
  description?: string
}

const q = ref('')
const cat = ref('all')

const results = computed<Mirror[]>(() => {
  const kw = q.value.trim().toLowerCase()
  return (mirrors as Mirror[]).filter((m) => {
    if (cat.value !== 'all' && m.category !== cat.value) return false
    if (!kw) return true
    const hay = [m.name, m.org || '', m.description || '', m.url, ...(m.tags || [])].join(' ').toLowerCase()
    return kw.split(/\s+/).every((k) => hay.includes(k))
  })
})

function catName(id: string) {
  return categories.find((c) => c.id === id)?.name || id
}
</script>

<template>
  <div class="mr-search">
    <div class="mr-input-wrap">
      <span class="mr-search-icon" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3">
          <circle cx="9" cy="9" r="5.5" />
          <path d="M13.2 13.2L17 17" />
        </svg>
      </span>
      <input v-model="q" class="mr-input" type="search" placeholder="搜索镜像源，例如：pypi、npm、docker、ubuntu" />
      <select v-model="cat" class="mr-select" aria-label="分类筛选">
        <option value="all">全部分类</option>
        <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
    </div>
    <div class="mr-results">
      <a v-for="m in results.slice(0, 12)" :key="m.id" class="mr-item"
         :href="`/mirrors/${m.category}#${m.id}`">
        <span>
          <span class="mr-item-name">{{ m.name }}</span>
          <span class="mr-item-desc">{{ m.description }}</span>
        </span>
        <span class="mr-item-right">
          <span class="mr-item-cat">{{ catName(m.category) }}</span>
          <svg class="mr-item-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </span>
      </a>
      <p v-if="!results.length" class="mr-empty">NO MATCH — 换个关键词试试</p>
      <p v-else-if="results.length > 12" class="mr-empty">仅显示前 12 条，共 {{ results.length }} 条，请缩小关键词范围</p>
    </div>
  </div>
</template>
