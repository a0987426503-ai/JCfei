<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import { ARTICLE_CATALOG, getArticleByPath } from '../../../data/catalog'

const props = defineProps<{
  paths?: string[]
}>()

const route = useRoute()

const items = computed(() => {
  const normalizedRoute = route.path.endsWith('/') ? `${route.path}index.html` : route.path
  if (props.paths && props.paths.length > 0) {
    return props.paths
      .map((p) => getArticleByPath(p))
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
  }
  const current = getArticleByPath(normalizedRoute)
  if (!current) return []
  return current.related
    .map((p) => getArticleByPath(p))
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
})
</script>

<template>
  <aside v-if="items.length > 0" class="gdb-related-box" aria-label="相关阅读">
    <h2 class="gdb-related-title">相关阅读与延伸排查</h2>
    <div class="gdb-related-grid">
      <a
        v-for="item in items"
        :key="item.path"
        :href="item.path"
        class="gdb-related-link"
      >
        <span class="gdb-related-link-title">{{ item.shortTitle }}</span>
        <span class="gdb-related-link-sub">{{ item.summary }}</span>
      </a>
    </div>
  </aside>
</template>
