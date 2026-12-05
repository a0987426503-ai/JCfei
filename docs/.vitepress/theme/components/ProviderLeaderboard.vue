<script setup lang="ts">
import { computed, ref } from 'vue'
import { PROVIDERS, type ProviderRecord } from '../../../data/affiliates'

type FilterMode = 'all' | 'core' | 'promo' | 'extended'

const filter = ref<FilterMode>('all')
const copiedId = ref<string | null>(null)

const filteredProviders = computed<ProviderRecord[]>(() => {
  if (filter.value === 'core') {
    return PROVIDERS.filter((p) => p.tier === 'flagship' || p.tier === 'core')
  }
  if (filter.value === 'promo') {
    return PROVIDERS.filter((p) => Boolean(p.promoCode))
  }
  if (filter.value === 'extended') {
    return PROVIDERS.filter((p) => p.tier === 'extended')
  }
  return PROVIDERS
})

async function copyPromo(provider: ProviderRecord) {
  if (!provider.promoCode) return
  try {
    await navigator.clipboard.writeText(provider.promoCode)
    copiedId.value = provider.id
    setTimeout(() => {
      if (copiedId.value === provider.id) copiedId.value = null
    }, 1800)
  } catch {
    copiedId.value = null
  }
}
</script>

<template>
  <section class="gdb-section" data-gdb-leaderboard aria-label="15 家主流机场与梯子客户端订阅推荐总榜">
    <div class="gdb-section-head">
      <div>
        <h2 class="gdb-section-title">2026 机场与梯子推荐总榜（15 家订阅兼容与套餐对比）</h2>
        <p class="gdb-section-sub">
          按客户端订阅完整度、计费梯度灵活性与晚高峰测试适配度编排；#1 环球梯为第一商业主推，其余梯队按实测归档。
        </p>
      </div>
    </div>

    <div class="gdb-filter-bar" role="tablist" aria-label="榜单筛选">
      <button
        type="button"
        class="gdb-filter-btn"
        :class="{ 'is-active': filter === 'all' }"
        data-gdb-filter="all"
        @click="filter = 'all'"
      >
        全部 15 家
      </button>
      <button
        type="button"
        class="gdb-filter-btn"
        :class="{ 'is-active': filter === 'core' }"
        data-gdb-filter="core"
        @click="filter = 'core'"
      >
        核心稳连梯队（#1–#6）
      </button>
      <button
        type="button"
        class="gdb-filter-btn"
        :class="{ 'is-active': filter === 'promo' }"
        data-gdb-filter="promo"
        @click="filter = 'promo'"
      >
        支持优惠码
      </button>
      <button
        type="button"
        class="gdb-filter-btn"
        :class="{ 'is-active': filter === 'extended' }"
        data-gdb-filter="extended"
        @click="filter = 'extended'"
      >
        备选扩展库（#7–#15）
      </button>
    </div>

    <div class="gdb-table-shell">
      <table class="gdb-table">
        <thead>
          <tr>
            <th class="gdb-rank-cell">顺位</th>
            <th>品牌与客户端兼容</th>
            <th>套餐价格与配额摘要</th>
            <th>优惠码 / 入口</th>
            <th style="text-align: right;">直达通道</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in filteredProviders"
            :key="item.id"
            :class="{ 'is-flagship': item.rank === 1 }"
            data-gdb-row
            :data-tier="item.tier"
            :data-has-promo="item.promoCode ? '1' : '0'"
          >
            <td class="gdb-rank-cell">
              <span
                class="gdb-rank-pill gdb-tabular"
                :class="{ 'is-top1': item.rank === 1, 'is-top2': item.rank === 2 }"
              >
                #{{ item.rank }}
              </span>
            </td>

            <td class="gdb-brand-cell">
              <div class="gdb-brand-name-row">
                <span class="gdb-brand-name">{{ item.name }}</span>
                <span
                  class="gdb-badge"
                  :class="{
                    'is-flagship': item.rank === 1,
                    'is-core': item.rank >= 2 && item.rank <= 6,
                    'is-extended': item.rank >= 7
                  }"
                >
                  {{ item.badge }}
                </span>
              </div>
              <div class="gdb-client-chips">
                <span v-for="c in item.clientSupport" :key="c" class="gdb-client-chip">{{ c }}</span>
              </div>
            </td>

            <td class="gdb-summary-cell">
              <div class="gdb-entry-price">{{ item.entryPriceText }}</div>
              <ul class="gdb-summary-lines">
                <li v-for="(line, lIdx) in item.compactSummary" :key="lIdx">{{ line }}</li>
              </ul>
            </td>

            <td class="gdb-promo-cell">
              <div v-if="item.promoCode" class="gdb-promo-box">
                <span>{{ item.promoCode }}</span>
                <button
                  type="button"
                  class="gdb-copy-btn"
                  :data-gdb-copy="item.promoCode"
                  @click="copyPromo(item)"
                >
                  {{ copiedId === item.id ? '已复制' : '复制' }}
                </button>
              </div>
              <span v-else class="gdb-promo-plain">{{ item.promoText }}</span>
            </td>

            <td class="gdb-action-cell">
              <a
                :href="item.goPath"
                target="_blank"
                rel="nofollow noopener noreferrer"
                class="gdb-cta-btn"
                :class="{ 'is-secondary': item.rank > 1 }"
              >
                {{ item.ctaLabel }}
              </a>
              <div>
                <a :href="item.profilePath" class="gdb-profile-link">查看档案与对比 →</a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
