<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'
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
const inputEl = ref<HTMLInputElement | null>(null)

const quick = ['pypi', 'npm', 'docker', 'ubuntu', 'github', 'conda', 'maven', 'go']

const flat = computed(() => mirrors as Mirror[])

const results = computed<Mirror[]>(() => {
  const kw = q.value.trim().toLowerCase()
  const tokens = kw ? kw.split(/\s+/).filter(Boolean) : []
  const pool = flat.value.filter((m) => {
    if (cat.value !== 'all' && m.category !== cat.value) return false
    if (!tokens.length) return true
    const hay = [m.name, m.org || '', m.description || '', m.url, ...(m.tags || [])].join(' ').toLowerCase()
    return tokens.every((k) => hay.includes(k))
  })
  if (!tokens.length) {
    // 无关键词时：推荐条目优先
    return [...pool].sort((a, b) => score(b, '') - score(a, ''))
  }
  return pool.sort((a, b) => score(b, kw) - score(a, kw) || a.name.localeCompare(b.name))
})

function score(m: Mirror, kw: string) {
  let s = 0
  const name = m.name.toLowerCase()
  if (kw) {
    if (name === kw) s += 100
    if (name.startsWith(kw)) s += 40
    if (name.includes(kw)) s += 20
    if ((m.tags || []).some((t) => t.toLowerCase() === kw)) s += 30
    if ((m.tags || []).some((t) => t.toLowerCase().includes(kw))) s += 10
    if (m.url.toLowerCase().includes(kw)) s += 5
  }
  if ((m.tags || []).includes('推荐')) s += 8
  if (m.usage) s += 4
  return s
}

function catName(id: string) {
  return categories.find((c) => c.id === id)?.name || id
}

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function highlight(text: string) {
  const raw = esc(text || '')
  const kw = q.value.trim()
  if (!kw) return raw
  const parts = kw.split(/\s+/).filter(Boolean).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  if (!parts.length) return raw
  return raw.replace(new RegExp(`(${parts.join('|')})`, 'gi'), '<mark>$1</mark>')
}

function pick(k: string) {
  q.value = k
  cat.value = 'all'
}

function clear() {
  q.value = ''
  inputEl.value?.focus()
}

function onKeydown(e: KeyboardEvent) {
  const el = e.target as HTMLElement | null
  const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)
  if (e.key === '/' && !typing) {
    e.preventDefault()
    inputEl.value?.focus()
  }
  if (e.key === 'Escape' && (q.value || cat.value !== 'all')) {
    q.value = ''
    cat.value = 'all'
    inputEl.value?.blur()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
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
      <input ref="inputEl" v-model="q" class="mr-input" type="search"
             placeholder="搜索镜像源，例如：pypi、npm、docker、ubuntu（按 / 聚焦）"
             aria-label="搜索镜像源" />
      <button v-if="q" class="mr-clear" type="button" aria-label="清空搜索" @click="clear">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.3">
          <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
        </svg>
      </button>
      <select v-model="cat" class="mr-select" aria-label="分类筛选">
        <option value="all">全部分类</option>
        <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
    </div>

    <div class="mr-quick">
      <span class="mr-quick-label">快捷</span>
      <button v-for="k in quick" :key="k" type="button" class="mr-chip"
              :class="{ active: q === k }" @click="pick(k)">{{ k }}</button>
    </div>

    <div class="mr-result-bar">
      <span>RESULTS / {{ results.length }}</span>
      <span v-if="q">KEYWORD / {{ q }}</span>
    </div>
    <div class="mr-results">
      <a v-for="m in results.slice(0, 15)" :key="m.id" class="mr-item"
         :href="withBase(`/mirrors/${m.category}#${m.id}`)">
        <span class="mr-item-main">
          <span class="mr-item-name" v-html="highlight(m.name)"></span>
          <span class="mr-item-desc" v-html="highlight(m.description || '')"></span>
        </span>
        <span class="mr-item-right">
          <span class="mr-item-cat">{{ catName(m.category) }}</span>
          <svg class="mr-item-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </span>
      </a>
      <p v-if="!results.length" class="mr-empty">NO MATCH — 换个关键词试试</p>
      <p v-else-if="results.length > 15" class="mr-empty">仅显示前 15 条，共 {{ results.length }} 条，请缩小关键词范围</p>
    </div>
  </div>
</template>
