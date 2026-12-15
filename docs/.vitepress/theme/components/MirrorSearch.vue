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
      <input v-model="q" class="mr-input" type="search" placeholder="搜索镜像源，例如：pypi、npm、docker、ubuntu…" />
      <select v-model="cat" class="mr-select">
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
        <span class="mr-item-cat">{{ catName(m.category) }}</span>
      </a>
      <p v-if="!results.length" class="mr-empty">没有匹配的镜像源，换个关键词试试</p>
      <p v-else-if="results.length > 12" class="mr-empty">仅显示前 12 条，共 {{ results.length }} 条，请缩小关键词范围</p>
    </div>
  </div>
</template>
