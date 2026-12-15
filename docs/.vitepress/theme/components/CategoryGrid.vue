<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import mirrors from '../../../data/mirrors.json'
import { categories } from '../../../data/categories'

const counts = computed<Record<string, number>>(() => {
  const map: Record<string, number> = {}
  for (const m of mirrors as any[]) map[m.category] = (map[m.category] || 0) + 1
  return map
})

const icons: Record<string, string> = {
  site: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z"/>',
  os: '<rect x="3" y="4.5" width="18" height="12"/><path d="M8 20h8M12 16.5V20"/>',
  lang: '<rect x="3" y="4.5" width="18" height="15"/><path d="M7.5 10l3 2.5-3 2.5M13 15.5h4"/>',
  vcs: '<circle cx="7" cy="6" r="2.2"/><circle cx="7" cy="18" r="2.2"/><circle cx="17" cy="9" r="2.2"/><path d="M7 8.2v7.6M17 11.2c0 3-4 2.6-8 3.6"/>',
  container: '<path d="M12 3.5l8 4.5v8l-8 4.5L4 16V8l8-4.5z"/><path d="M4 8l8 4.5L20 8M12 12.5v8"/>',
  download: '<path d="M12 3.5v11M7.5 10.5L12 15l4.5-4.5M4 17.5v3h16v-3"/>',
  ai: '<rect x="6.5" y="6.5" width="11" height="11"/><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"/>'
}
</script>

<template>
  <section class="mr-section mr-cats" style="padding: 0; margin-top: 24px;">
    <div class="cat-grid">
      <a v-for="(c, i) in categories" :key="c.id" class="cat-card" :href="withBase(`/mirrors/${c.id}`)">
        <div class="cat-card-top">
          <svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true" v-html="icons[c.id]" />
          <span class="cat-index">{{ String(i + 1).padStart(2, '0') }}</span>
        </div>
        <div class="cat-name">{{ c.name }}</div>
        <div class="cat-desc">{{ c.description }}</div>
        <div class="cat-foot">
          <span class="cat-count">{{ counts[c.id] || 0 }} 条</span>
          <svg class="cat-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </div>
      </a>
    </div>
  </section>
</template>
