<script setup lang="ts">
import { computed, ref } from 'vue'
import allMirrors from '../../../data/mirrors.json'

interface Usage { title: string; lang?: string; code: string }
interface Mirror {
  id: string
  category: string
  name: string
  url: string
  org?: string
  tags?: string[]
  description?: string
  note?: string
  usage?: Usage[]
  updatedAt?: string
}

const props = defineProps<{ items?: Mirror[]; category?: string }>()

const list = computed<Mirror[]>(() => {
  if (props.items) return props.items
  const all = allMirrors as Mirror[]
  return props.category ? all.filter((m) => m.category === props.category) : all
})

const copied = ref('')

async function copy(text: string, key: string) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = key
    setTimeout(() => {
      if (copied.value === key) copied.value = ''
    }, 1500)
  } catch {
    copied.value = ''
  }
}

function host(url: string) {
  try { return new URL(url).host } catch { return url }
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}
</script>

<template>
  <div class="mirror-list-wrap">
    <p class="mirror-count">INDEX / {{ pad(list.length) }} ENTRIES</p>
    <div class="mirror-list">
      <div v-for="(m, i) in list" :id="m.id" :key="m.id" class="mirror-card">
        <div class="mirror-head">
          <span class="mirror-index">{{ pad(i + 1) }}</span>
          <a :href="m.url" target="_blank" rel="noreferrer" class="mirror-name">{{ m.name }}</a>
          <span v-for="t in m.tags || []" :key="t" class="mirror-tag">{{ t }}</span>
        </div>
        <div class="mirror-meta">{{ m.org }}<template v-if="m.org"> / </template>{{ host(m.url) }}</div>
        <p v-if="m.description" class="mirror-desc">{{ m.description }}</p>
        <div class="mirror-url">
          <code>{{ m.url }}</code>
          <button class="copy-btn" @click="copy(m.url, m.id + '-url')">
            <svg v-if="copied !== m.id + '-url'" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
              <rect x="5.5" y="5.5" width="8" height="8" />
              <path d="M10.5 5.5V2.5h-8v8h3" />
            </svg>
            <svg v-else viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
              <path d="M3 8.5l3.2 3.2L13 4.5" />
            </svg>
            {{ copied === m.id + '-url' ? '已复制' : '复制地址' }}
          </button>
        </div>
        <div v-for="(u, j) in m.usage || []" :key="j" class="usage">
          <div class="usage-title">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
              <path d="M3 5l3 3-3 3M8 11h5" />
            </svg>
            {{ u.title }}
          </div>
          <pre><code>{{ u.code }}</code></pre>
          <button class="copy-btn" @click="copy(u.code, m.id + '-u' + j)">
            <svg v-if="copied !== m.id + '-u' + j" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
              <rect x="5.5" y="5.5" width="8" height="8" />
              <path d="M10.5 5.5V2.5h-8v8h3" />
            </svg>
            <svg v-else viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
              <path d="M3 8.5l3.2 3.2L13 4.5" />
            </svg>
            {{ copied === m.id + '-u' + j ? '已复制' : '复制命令' }}
          </button>
        </div>
        <p v-if="m.note" class="mirror-note">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
            <path d="M8 2.2L14.4 13H1.6L8 2.2z" />
            <path d="M8 6.4v3.2M8 11.2v.4" />
          </svg>
          <span>{{ m.note }}</span>
        </p>
      </div>
    </div>
  </div>
</template>
