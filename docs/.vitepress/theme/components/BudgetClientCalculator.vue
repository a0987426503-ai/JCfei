<script setup lang="ts">
import { computed, ref } from 'vue'
import { PROVIDERS, type PlanOption, type ProviderRecord } from '../../../data/affiliates'

type DemandLevel = 'light' | 'daily' | 'workflow' | 'heavy' | 'backup'
type ClientChoice = 'clash' | 'shadowrocket' | 'v2ray' | 'singbox' | 'qx_surge'
type CyclePref = 'month' | 'year' | 'traffic'

const demand = ref<DemandLevel>('daily')
const client = ref<ClientChoice>('clash')
const cyclePref = ref<CyclePref>('month')
const applyDiscount = ref<boolean>(true)

const CLIENT_TIPS: Record<ClientChoice, string> = {
  clash:
    'Clash Verge Rev / Clash Meta (Mihomo) 建议开启规则自动更新（24h 间隔）与 Tun 模式；导入订阅后先在“延迟测试”筛选晚高峰低丢包节点，避免盲目锁死单一地区。',
  shadowrocket:
    'Shadowrocket 小火箭建议在设置中开启“按需连接”并启用延迟测试方式为 CONNECT；切换节点后若网页无响应，优先清空 DNS 缓存或改用 Rule 分流模式。',
  v2ray:
    'v2rayN / v2rayNG 推荐把核心切换为 Xray 或 sing-box，使用“真连接延迟（Real Delay）”而非单纯 TCPing 评估晚高峰可用性，Android 端请关闭系统电池优化。',
  singbox:
    'sing-box 与 Hiddify 支持轻量跨平台配置；若服务商仅下发 Clash YAML，可通过面板原生参数或本地兼容模板导入，注意核对 DNS hijack 与路由出站顺序。',
  qx_surge:
    'Quantumult X（圈 X）、Surge 与 Stash 对规则重写与脚本分流支持最细；导入订阅时请确认“策略组测速间隔”不少于 600 秒，防止高频探活触发节点限流。'
}

interface MatchItem {
  provider: ProviderRecord
  plan: PlanOption
  estimatedPrice: string
  unitCostText: string
  reason: string
}

const matches = computed<MatchItem[]>(() => {
  const knownProviders = PROVIDERS.filter((p) => p.plans.length > 0)
  const picks: MatchItem[] = []

  for (const prov of knownProviders) {
    let chosen: PlanOption | undefined

    if (demand.value === 'backup' || cyclePref.value === 'traffic') {
      chosen =
        prov.plans.find((pl) => pl.cycle === 'traffic' && pl.price <= 100) ||
        prov.plans.find((pl) => pl.cycle === 'traffic') ||
        prov.plans.find((pl) => pl.cycle === 'year')
    } else if (demand.value === 'light') {
      if (cyclePref.value === 'year') {
        chosen = prov.plans.find((pl) => pl.cycle === 'year') || prov.plans[0]
      } else {
        chosen = prov.plans.find((pl) => pl.cycle === 'month' && pl.price <= 25) || prov.plans[0]
      }
    } else if (demand.value === 'daily') {
      chosen =
        prov.plans.find((pl) => pl.cycle === 'month' && pl.price >= 22 && pl.price <= 35) ||
        prov.plans.find((pl) => pl.cycle === 'month')
    } else if (demand.value === 'workflow') {
      chosen =
        prov.plans.find((pl) => pl.cycle === 'month' && pl.price >= 38 && pl.price <= 55) ||
        prov.plans.find((pl) => pl.cycle === 'month' && pl.price >= 35)
    } else {
      chosen =
        prov.plans.find((pl) => pl.cycle === 'month' && pl.price >= 60) ||
        prov.plans[prov.plans.length - 1]
    }

    if (!chosen) continue

    const factor = applyDiscount.value && prov.promoCode ? 0.8 : 1
    const finalVal = (chosen.price * factor).toFixed(2)
    const unitCost =
      chosen.quotaGb && chosen.quotaGb > 0
        ? `约 ¥${((chosen.price * factor) / chosen.quotaGb).toFixed(2)}/GB（标称 ${chosen.quotaGb}GB）`
        : '具体配额以官网套餐页为准'

    const reason =
      prov.rank === 1
        ? '第一主推 · 档位覆盖最全，多端订阅开箱即用'
        : `${prov.tierLabel} · 优惠码 ${prov.promoCode ?? '直达注册'}`

    picks.push({
      provider: prov,
      plan: chosen,
      estimatedPrice: `¥${finalVal}`,
      unitCostText: unitCost,
      reason
    })
  }

  return picks.slice(0, 3)
})
</script>

<template>
  <section class="gdb-section" data-gdb-calc aria-label="预算与客户端选型计算器">
    <div class="gdb-section-head">
      <div>
        <h2 class="gdb-section-title">预算与客户端选型计算器</h2>
        <p class="gdb-section-sub">
          按月均流量需求、主力客户端与计费周期测算适配档位；仅展示已录入公开定价明细的核心梯队方案。
        </p>
      </div>
    </div>

    <div class="gdb-calc-card">
      <div class="gdb-calc-grid">
        <div class="gdb-calc-field">
          <label for="gdb-demand-select">月均流量与场景需求</label>
          <select id="gdb-demand-select" v-model="demand" class="gdb-calc-select" data-gdb-calc-demand>
            <option value="light">轻度检索 / 文字 AI（≤ 60GB/月）</option>
            <option value="daily">日常主力 / 多端同步（120–150GB/月）</option>
            <option value="workflow">高频工作流 / 4K 影音（250–350GB/月）</option>
            <option value="heavy">重度开发 / 多终端共享（500GB+/月）</option>
            <option value="backup">低频差旅 / 主备容灾（不限时按量包）</option>
          </select>
        </div>

        <div class="gdb-calc-field">
          <label for="gdb-client-select">主力客户端环境</label>
          <select id="gdb-client-select" v-model="client" class="gdb-calc-select" data-gdb-calc-client>
            <option value="clash">Clash Verge Rev / Clash Meta (Mihomo)</option>
            <option value="shadowrocket">Shadowrocket 小火箭 (iOS / iPadOS)</option>
            <option value="v2ray">v2rayN / v2rayNG (Win / Android)</option>
            <option value="singbox">sing-box / Hiddify (跨平台新内核)</option>
            <option value="qx_surge">Quantumult X / Surge / Stash</option>
          </select>
        </div>

        <div class="gdb-calc-field">
          <label for="gdb-cycle-select">计费周期偏好</label>
          <select id="gdb-cycle-select" v-model="cyclePref" class="gdb-calc-select" data-gdb-calc-cycle>
            <option value="month">月付优先（先测晚高峰 20:00—23:00）</option>
            <option value="year">年付小包（压低轻度使用月均成本）</option>
            <option value="traffic">不限时按量（跨周期不过期）</option>
          </select>
        </div>
      </div>

      <label class="gdb-calc-toggle">
        <input v-model="applyDiscount" type="checkbox" data-gdb-calc-discount />
        <span>按 8 折优惠码估算参考价（实际适用范围与折后价以服务商结算页为准）</span>
      </label>

      <div class="gdb-calc-results" data-gdb-calc-results>
        <div
          v-for="(item, idx) in matches"
          :key="item.provider.id"
          class="gdb-calc-res-item"
          :class="{ 'is-primary': idx === 0 }"
        >
          <div>
            <div class="gdb-brand-name-row">
              <span class="gdb-brand-name">#{{ item.provider.rank }} {{ item.provider.name }}</span>
              <span class="gdb-badge" :class="idx === 0 ? 'is-flagship' : 'is-core'">
                {{ item.plan.name }}
              </span>
            </div>
            <div class="gdb-calc-price gdb-tabular">
              {{ item.estimatedPrice }}
              <span style="font-size: 12px; font-weight: 600; color: var(--gdb-ink-subtle);">
                （{{ item.plan.cycleLabel }} · 原标价 ¥{{ item.plan.price.toFixed(2) }}）
              </span>
            </div>
            <div class="gdb-calc-meta">
              <div>{{ item.unitCostText }}</div>
              <div>{{ item.reason }}</div>
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;">
            <span v-if="item.provider.promoCode" class="gdb-promo-box" style="font-size: 11.5px;">
              码 {{ item.provider.promoCode }}
            </span>
            <a
              :href="item.provider.goPath"
              target="_blank"
              rel="nofollow noopener noreferrer"
              class="gdb-cta-btn"
              :class="{ 'is-secondary': idx > 0 }"
            >
              {{ item.provider.ctaLabel }}
            </a>
          </div>
        </div>
      </div>

      <div class="gdb-calc-tip" data-gdb-calc-tip>
        <strong>客户端适配建议：</strong>{{ CLIENT_TIPS[client] }}
      </div>
    </div>
  </section>
</template>
