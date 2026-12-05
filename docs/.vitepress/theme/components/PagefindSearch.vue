<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ARTICLE_CATALOG } from '../../../data/catalog'
import { PROVIDERS } from '../../../data/affiliates'

interface SearchHit {
  url: string
  title: string
  excerpt: string
}

const isOpen = ref(false)
const query = ref('')
const results = ref<SearchHit[]>([])
const loading = ref(false)
let pagefindApi: any = null

function openSearch() {
  isOpen.value = true
}

function closeSearch() {
  isOpen.value = false
}

function handleKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    isOpen.value = !isOpen.value
  } else if (e.key === 'Escape' && isOpen.value) {
    closeSearch()
  }
}

async function ensurePagefind() {
  if (pagefindApi || typeof window === 'undefined') return
  if (window.location.protocol === 'file:') return
  try {
    const dynamicImport = new Function('p', 'return import(p)')
    const pf = await dynamicImport('/pagefind/pagefind.js')
    await pf.init()
    pagefindApi = pf
  } catch {
    pagefindApi = null
  }
}

function fallbackSearch(q: string): SearchHit[] {
  const kw = q.trim().toLowerCase()
  if (!kw) {
    return ARTICLE_CATALOG.slice(0, 6).map((a) => ({
      url: a.path,
      title: a.title,
      excerpt: a.summary
    }))
  }
  const articleHits: SearchHit[] = ARTICLE_CATALOG.filter(
    (a) =>
      a.title.toLowerCase().includes(kw) ||
      a.summary.toLowerCase().includes(kw) ||
      a.categoryLabel.toLowerCase().includes(kw)
  ).map((a) => ({
    url: a.path,
    title: a.title,
    excerpt: a.summary
  }))

  const brandHits: SearchHit[] = PROVIDERS.filter(
    (p) =>
      p.name.toLowerCase().includes(kw) ||
      p.entryPriceText.toLowerCase().includes(kw) ||
      (p.promoCode && p.promoCode.toLowerCase().includes(kw)) ||
      p.compactSummary.some((s) => s.toLowerCase().includes(kw))
  ).map((p) => ({
    url: p.profilePath,
    title: `#${p.rank} ${p.name}（${p.tierLabel}）`,
    excerpt: `${p.entryPriceText} — ${p.compactSummary[0]}`
  }))

  return [...brandHits, ...articleHits].slice(0, 12)
}

watch(isOpen, async (open) => {
  if (open) {
    await ensurePagefind()
    if (!query.value.trim()) {
      results.value = fallbackSearch('')
    }
  }
})

watch(query, async (val) => {
  const trimmed = val.trim()
  if (!trimmed) {
    results.value = fallbackSearch('')
    return
  }
  if (pagefindApi) {
    loading.value = true
    try {
      const search = await pagefindApi.search(trimmed)
      const top = search.results.slice(0, 10)
      const loaded = await Promise.all(top.map((r: any) => r.data()))
      results.value = loaded.map((d: any) => ({
        url: d.url,
        title: d.meta?.title || d.url,
        excerpt: d.excerpt || ''
      }))
    } catch {
      results.value = fallbackSearch(trimmed)
    } finally {
      loading.value = false
    }
  } else {
    results.value = fallbackSearch(trimmed)
  }
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <button
    type="button"
    class="gdb-search-trigger"
    aria-label="站内全文搜索"
    data-gdb-search-open
    @click="openSearch"
  >
    <span>搜索机场 / 客户端 / 排障</span>
    <kbd style="font-size: 11px; opacity: 0.75;">Ctrl K</kbd>
  </button>

  <Teleport to="body">
    <div
      v-if="isOpen"
      class="gdb-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="站内全文搜索"
      @click.self="closeSearch"
    >
      <div class="gdb-modal-panel">
        <div class="gdb-modal-head">
          <input
            v-model="query"
            type="search"
            class="gdb-modal-input"
            placeholder="输入关键词：环球梯、Clash、Shadowrocket、晚高峰、优惠码..."
            autofocus
          />
          <button type="button" class="gdb-modal-close" @click="closeSearch">ESC 关闭</button>
        </div>
        <div class="gdb-modal-results">
          <p v-if="loading" style="font-size: 13px; color: var(--gdb-ink-subtle);">正在检索索引...</p>
          <p
            v-else-if="results.length === 0"
            style="font-size: 13px; color: var(--gdb-ink-subtle);"
          >
            未找到匹配内容，可尝试搜索品牌名（如 环球梯、大佬云）或客户端（如 Clash、小火箭、sing-box）。
          </p>
          <a
            v-for="hit in results"
            :key="hit.url + hit.title"
            :href="hit.url"
            class="gdb-search-hit"
            @click="closeSearch"
          >
            <div class="gdb-search-hit-title">{{ hit.title }}</div>
            <div class="gdb-search-hit-excerpt" v-html="hit.excerpt" />
          </a>
        </div>
      </div>
    </div>
  </Teleport>
</template>
