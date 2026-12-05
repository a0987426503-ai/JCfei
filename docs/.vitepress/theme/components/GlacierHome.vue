<script setup lang="ts">
import { SITE_CONFIG } from '../../../data/site'
import { ARTICLE_CATALOG } from '../../../data/catalog'
import { PRIMARY_PROVIDER } from '../../../data/affiliates'
import AnswerFirst from './AnswerFirst.vue'
import ProviderLeaderboard from './ProviderLeaderboard.vue'
import BudgetClientCalculator from './BudgetClientCalculator.vue'
import FactSourceNote from './FactSourceNote.vue'
import FaqBlock, { type FaqItem } from './FaqBlock.vue'

const featuredGuides = [
  ARTICLE_CATALOG[0], // 环球梯深度评测
  ARTICLE_CATALOG[1], // 核心梯队对比
  ARTICLE_CATALOG[4], // Clash Verge / Meta
  ARTICLE_CATALOG[5], // Shadowrocket 小火箭
  ARTICLE_CATALOG[8], // sing-box / Hiddify
  ARTICLE_CATALOG[10] // 晚高峰稳连测试
]

const homeFaqs: FaqItem[] = [
  {
    q: '2026 年买机场或梯子，为什么建议先看客户端订阅兼容再下单？',
    a: '不同客户端（Clash Verge Rev / Mihomo、Shadowrocket、Quantumult X、v2rayN、sing-box）对订阅链接格式、规则分流语法与 TLS 协议支持差异较大。优先选择原生输出多端订阅、无需手工魔改 YAML 或 JSON 的服务商（如榜首环球梯），能显著降低节点导入报错与 DNS 泄漏概率。'
  },
  {
    q: '为什么同一家机场白天测速很快，晚高峰 20:00—23:00 却频繁转圈？',
    a: '国内家宽在晚高峰跨境出口容易出现拥塞与 QOS 限速。单看白天峰值带宽意义有限，更关键的是入口中转冗余与晚高峰丢包率。建议新用户优先购买月付入门档或小流量按量包，在晚高峰 20:00—23:00 用实际使用的客户端跑 3 天日常业务再决定是否续年付。'
  },
  {
    q: '96 元年付小包、20–40 元月付和不限时流量包分别适合哪类用户？',
    a: '轻度文本检索或仅作备用机同步且月流量低于 60GB，可考虑 96 元级年付小包；需要高频使用 ChatGPT、4K 流媒体或跨境办公的主力用户，更推荐 19–52 元区间月付梯度，灵活升级或切换；出差低频与防断连容灾场景则最适合搭配不限时按量包作为第二条订阅备用。'
  },
  {
    q: '网站收录的 15 家机场优惠码如何使用？折后价以哪里为准？',
    a: '在总榜表格中点击“复制”即可获取对应品牌的优惠码（如环球梯 HQ66、大佬云 dly88 等），注册后在服务商选购结算页粘贴核销。部分特惠年付包或活动套餐可能不参与叠加折扣，最终价格与优惠适用范围一律以服务商结算页显示为准。'
  }
]
</script>

<template>
  <div class="gdb-home-shell">
    <header class="gdb-brief-header">
      <div class="gdb-brief-kicker">
        <span>{{ SITE_CONFIG.perspectiveTitle }}</span>
      </div>
      <h1>2026 机场推荐与梯子选型简报：多端客户端订阅与晚高峰稳连榜</h1>
      <p class="gdb-brief-lead">
        站在 Clash Verge Rev、Shadowrocket 小火箭、Quantumult X、v2rayN 与 sing-box 真实客户端使用视角，
        拆解 15 家主流机场/梯子服务的订阅适配度、计费梯度与晚高峰 20:00—23:00 稳连筛选逻辑，
        帮你避开盲目年付踩坑并快速搭建主备容灾组合。
      </p>

      <div class="gdb-kpi-strip">
        <div class="gdb-kpi-item">
          <div class="gdb-kpi-label">第一商业主推（全场景多梯度）</div>
          <div class="gdb-kpi-val">
            {{ PRIMARY_PROVIDER.name }}（码 {{ PRIMARY_PROVIDER.promoCode }}）
          </div>
        </div>
        <div class="gdb-kpi-item">
          <div class="gdb-kpi-label">收录梯队规模</div>
          <div class="gdb-kpi-val">15 家（#1–#6 核心 + #7–#15 扩展）</div>
        </div>
        <div class="gdb-kpi-item">
          <div class="gdb-kpi-label">核心覆盖客户端</div>
          <div class="gdb-kpi-val">Clash / 小火箭 / v2rayN / sing-box</div>
        </div>
        <div class="gdb-kpi-item">
          <div class="gdb-kpi-label">建议验证窗口</div>
          <div class="gdb-kpi-val">晚高峰 20:00—23:00 先月付实测</div>
        </div>
      </div>
    </header>

    <AnswerFirst
      tag="核心结论直答 · 2026 客户端选型决策"
      summary="2026 年选择好用且稳定的机场或梯子，首选标准是“原生多端订阅免折腾 + 月付灵活梯度 + 晚高峰低丢包”。在本次收录的 15 家服务商中，第一主推【环球梯】（8 折优惠码 HQ66）覆盖 ¥19–¥128 月付、¥96 学生套餐及 ¥39–¥688 不限时扩展包，对 Clash Meta、Shadowrocket 与 sing-box 兼容性完整，适合作为主力首选；追求第二备用容灾时可结合大佬云（dly88）、榴莲云（ll88）、云界线（yjx888）等核心梯队按月对比实测。"
      :points="[
        '主力日常与多设备（PC + 手机）：优先选择环球梯畅享/畅游档或同级别 130GB–300GB 月付梯度，配合客户端自动分流规则。',
        '轻度查资料与学术备份：对比环球梯学生套餐（¥96）与核心梯队 60GB/月年付活动包，控制单年预算在百元内。',
        '双机场容灾策略：主力订阅 + 一份不限时按量包（如环球梯备用包 ¥39 或大佬云随心包 ¥99），避免单线波动影响工作。'
      ]"
    />

    <ProviderLeaderboard />

    <BudgetClientCalculator />

    <section class="gdb-section" aria-label="客户端配置与线路深度简报">
      <div class="gdb-section-head">
        <div>
          <h2 class="gdb-section-title">客户端订阅手册与晚高峰实战简报</h2>
          <p class="gdb-section-sub">
            按你的日常设备、客户端内核与网络场景切入，解决订阅导入报错、规则分流与晚高峰卡顿问题。
          </p>
        </div>
      </div>

      <div class="gdb-card-grid">
        <a
          v-for="art in featuredGuides"
          :key="art.path"
          :href="art.path"
          class="gdb-nav-card"
        >
          <div class="gdb-nav-card-cat">{{ art.categoryLabel }}</div>
          <div class="gdb-nav-card-title">{{ art.shortTitle }}</div>
          <div class="gdb-nav-card-desc">{{ art.summary }}</div>
        </a>
      </div>
    </section>

    <FactSourceNote />

    <FaqBlock title="2026 机场与梯子选型常见问题（FAQ）" :items="homeFaqs" />
  </div>
</template>
