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
function anchor(id: string) { return '#' + id }
</script>

<template>
  <div class="mirror-list-wrap">
    <p class="mirror-count">共 {{ list.length }} 条镜像源</p>
    <div class="mirror-list">
      <div v-for="m in list" :id="m.id" :key="m.id" class="mirror-card">
        <div class="mirror-head">
          <a :href="m.url" target="_blank" rel="noreferrer" class="mirror-name">{{ m.name }}</a>
          <span v-for="t in m.tags || []" :key="t" class="mirror-tag">{{ t }}</span>
        </div>
        <div class="mirror-meta">
          {{ m.org }}<template v-if="m.org"> · </template><code>{{ host(m.url) }}</code>
        </div>
        <p v-if="m.description" class="mirror-desc">{{ m.description }}</p>
        <div class="mirror-url">
          <code>{{ m.url }}</code>
          <button class="copy-btn" @click="copy(m.url, m.id + '-url')">
            {{ copied === m.id + '-url' ? '已复制' : '复制地址' }}
          </button>
        </div>
        <div v-for="(u, i) in m.usage || []" :key="i" class="usage">
          <div class="usage-title">{{ u.title }}</div>
          <pre><code>{{ u.code }}</code></pre>
          <button class="copy-btn" @click="copy(u.code, m.id + '-u' + i)">
            {{ copied === m.id + '-u' + i ? '已复制' : '复制命令' }}
          </button>
        </div>
        <p v-if="m.note" class="mirror-note">⚠ {{ m.note }}</p>
      </div>
    </div>
  </div>
</template>
