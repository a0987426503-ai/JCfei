<script setup lang="ts">
import { computed } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData, useRoute } from 'vitepress'
import { SITE_CONFIG } from '../../../data/site'
import { getArticleByPath } from '../../../data/catalog'
import PagefindSearch from './PagefindSearch.vue'
import RelatedReading from './RelatedReading.vue'

const { Layout } = DefaultTheme
const { frontmatter, page } = useData()
const route = useRoute()

const isHome = computed(() => route.path === '/' || route.path === '/index.html')

const currentArticle = computed(() => {
  const normalized = route.path.endsWith('/') ? `${route.path}index.html` : route.path
  return getArticleByPath(normalized)
})

const categoryRoute = computed(() => {
  if (!currentArticle.value) return null
  if (currentArticle.value.category === 'profiles') return '/profiles/huanqiuti.html'
  if (currentArticle.value.category === 'clients') return '/clients/mobile-desktop-software-guide.html'
  if (currentArticle.value.category === 'playbook') return '/playbook/evening-peak-stability.html'
  return '/'
})
</script>

<template>
  <Layout>
    <template #nav-bar-content-after>
      <PagefindSearch />
    </template>

    <template #doc-before>
      <nav v-if="!isHome" class="gdb-breadcrumb" aria-label="面包屑导航">
        <a href="/">首页</a>
        <template v-if="currentArticle && categoryRoute">
          <span>/</span>
          <a :href="categoryRoute">{{ currentArticle.categoryLabel }}</a>
        </template>
        <span>/</span>
        <span>{{ frontmatter.shortTitle || frontmatter.title || page.title }}</span>
      </nav>
    </template>

    <template #doc-after>
      <RelatedReading v-if="!isHome" />
    </template>

    <template #layout-bottom>
      <footer class="gdb-footer-wrap">
        <div class="gdb-footer-inner">
          <div class="gdb-footer-row">
            <div>
              <strong>{{ SITE_CONFIG.brand }}（{{ SITE_CONFIG.subbrand }}）</strong>
              <span style="margin-left: 10px;">商务合作与内容勘误 Telegram：{{ SITE_CONFIG.telegram }}</span>
            </div>
            <div class="gdb-footer-links">
              <a href="/">选型总榜</a>
              <a href="/profiles/huanqiuti.html">环球梯档案</a>
              <a href="/clients/mobile-desktop-software-guide.html">客户端软件矩阵</a>
              <a href="/about.html">方法论与免责</a>
              <a href="/sitemap.html">站点地图</a>
            </div>
          </div>
          <p style="margin: 0;">
            {{ SITE_CONFIG.editorialDisclosure }}
          </p>
        </div>
      </footer>
    </template>
  </Layout>
</template>
