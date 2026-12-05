export interface ArticleMeta {
  path: string
  title: string
  shortTitle: string
  category: 'profiles' | 'clients' | 'playbook' | 'core'
  categoryLabel: string
  summary: string
  related: string[]
}

export const ARTICLE_CATALOG: ArticleMeta[] = [
  {
    path: '/profiles/huanqiuti.html',
    title: '环球梯深度评测与多端订阅档案（2026）：11 档梯度与 HQ66 优惠码解析',
    shortTitle: '环球梯深度评测',
    category: 'profiles',
    categoryLabel: '品牌评测',
    summary: '全场景第一主推品牌深度拆解：Clash/Shadowrocket/sing-box 订阅适配、月付 ¥19–¥128 与不限时包算账。',
    related: ['/profiles/dalaoyun-and-core-tier.html', '/profiles/budget-and-billing-comparison.html', '/clients/clash-verge-meta.html']
  },
  {
    path: '/profiles/dalaoyun-and-core-tier.html',
    title: '2026 核心稳连梯队对比：大佬云、榴莲云、云界线、闪电鼠与神行加速',
    shortTitle: '核心稳连梯队对比',
    category: 'profiles',
    categoryLabel: '品牌评测',
    summary: '第 2～6 名横向比对：60GB 年付小包、120GB–750GB 月付梯队与不限时包实操差异。',
    related: ['/profiles/huanqiuti.html', '/profiles/budget-and-billing-comparison.html', '/playbook/evening-peak-stability.html']
  },
  {
    path: '/profiles/extended-directory.html',
    title: '备选扩展库 9 家机场档案：边缘节点、极连云、云图机场等选型备注',
    shortTitle: '备选扩展库档案',
    category: 'profiles',
    categoryLabel: '品牌评测',
    summary: '第 7～15 名收录品牌直达入口、可用优惠码核对与多账户容灾测试建议。',
    related: ['/profiles/huanqiuti.html', '/profiles/dalaoyun-and-core-tier.html', '/playbook/trial-coupons-and-red-flags.html']
  },
  {
    path: '/profiles/budget-and-billing-comparison.html',
    title: '高性价比与计费周期精算：96 元年付、月付还是不限时流量包？',
    shortTitle: '计费周期与性价比精算',
    category: 'profiles',
    categoryLabel: '品牌评测',
    summary: '按月均流量与设备数量算清每 GB 成本，避免盲目锁死长年付。',
    related: ['/profiles/huanqiuti.html', '/profiles/dalaoyun-and-core-tier.html', '/playbook/trial-coupons-and-red-flags.html']
  },
  {
    path: '/clients/clash-verge-meta.html',
    title: 'Clash 机场推荐与 Clash Verge Rev / Clash Meta (Mihomo) 配置全解',
    shortTitle: 'Clash Verge / Meta 指南',
    category: 'clients',
    categoryLabel: '客户端适配',
    summary: '桌面端 Mihomo 内核订阅拉取、Tun 模式、Rule-Provider 分流与 Fake-IP 避坑。',
    related: ['/profiles/huanqiuti.html', '/clients/sing-box-hiddify.html', '/playbook/dns-leak-and-subscription-fix.html']
  },
  {
    path: '/clients/shadowrocket-ios.html',
    title: 'Shadowrocket 小火箭机场推荐与 iOS 节点订阅、分流模块实操',
    shortTitle: 'Shadowrocket 小火箭指南',
    category: 'clients',
    categoryLabel: '客户端适配',
    summary: 'iPhone/iPad 小火箭订阅更新策略、按需连接配置与常见节点超时排查。',
    related: ['/profiles/huanqiuti.html', '/clients/quantumult-x-surge-stash.html', '/playbook/tiktok-and-streaming.html']
  },
  {
    path: '/clients/quantumult-x-surge-stash.html',
    title: 'Quantumult X (圈 X)、Surge 与 Stash 机场推荐及苹果高阶分流对照',
    shortTitle: '圈 X / Surge / Stash 指南',
    category: 'clients',
    categoryLabel: '客户端适配',
    summary: '面向苹果生态高阶玩家的规则重写、策略组测速间隔与订阅格式兼容差异。',
    related: ['/profiles/huanqiuti.html', '/clients/shadowrocket-ios.html', '/playbook/chatgpt-and-ai-routing.html']
  },
  {
    path: '/clients/v2rayn-v2rayng.html',
    title: 'v2rayN 与 v2rayNG 机场推荐：Windows/Android 核心切换与延迟测速',
    shortTitle: 'v2rayN / v2rayNG 指南',
    category: 'clients',
    categoryLabel: '客户端适配',
    summary: 'Xray 与 sing-box 双核切换、Android 后台保活与真连接测试对比。',
    related: ['/profiles/huanqiuti.html', '/clients/mobile-desktop-software-guide.html', '/playbook/low-latency-and-protocols.html']
  },
  {
    path: '/clients/sing-box-hiddify.html',
    title: 'sing-box 与 Hiddify 机场推荐：2026 跨平台新内核订阅导入实战',
    shortTitle: 'sing-box / Hiddify 指南',
    category: 'clients',
    categoryLabel: '客户端适配',
    summary: '轻量低内存全平台客户端选型，以及原生 JSON 订阅与规则集兼容技巧。',
    related: ['/profiles/huanqiuti.html', '/clients/clash-verge-meta.html', '/playbook/low-latency-and-protocols.html']
  },
  {
    path: '/clients/mobile-desktop-software-guide.html',
    title: '2026 手机梯子与电脑梯子软件推荐：全平台科学上网客户端选型矩阵',
    shortTitle: '全平台梯子软件矩阵',
    category: 'clients',
    categoryLabel: '客户端适配',
    summary: '一次理清 Windows、macOS、iOS 与 Android 客户端安装路径、订阅格式与防踩坑要点。',
    related: ['/profiles/huanqiuti.html', '/clients/clash-verge-meta.html', '/clients/shadowrocket-ios.html']
  },
  {
    path: '/playbook/evening-peak-stability.html',
    title: '晚高峰 20:00—23:00 稳定机场推荐标准与跨网压测方法',
    shortTitle: '晚高峰稳连测试方法',
    category: 'playbook',
    categoryLabel: '线路与场景',
    summary: '为什么白天飞快晚上卡顿？手把手教你用 3 个指标在晚高峰筛出真正稳连的机场。',
    related: ['/profiles/huanqiuti.html', '/playbook/transit-bgp-direct-lines.html', '/profiles/dalaoyun-and-core-tier.html']
  },
  {
    path: '/playbook/transit-bgp-direct-lines.html',
    title: '中转机场、BGP 机场与直连机场推荐解析：线路架构怎么选？',
    shortTitle: '中转 / BGP / 直连解析',
    category: 'playbook',
    categoryLabel: '线路与场景',
    summary: '从入口带宽、国内中转跳数到 BGP 多线容灾，看懂线路标签背后的真实体验差异。',
    related: ['/profiles/huanqiuti.html', '/playbook/evening-peak-stability.html', '/playbook/low-latency-and-protocols.html']
  },
  {
    path: '/playbook/chatgpt-and-ai-routing.html',
    title: 'ChatGPT 机场推荐与 AI 工具工作流分流：避免降智与风控的节点策略',
    shortTitle: 'ChatGPT 与 AI 分流策略',
    category: 'playbook',
    categoryLabel: '线路与场景',
    summary: 'OpenAI、Claude 与 Cursor 高频调用如何配置专属策略组、锁定干净落地与避免 IP 飘移。',
    related: ['/profiles/huanqiuti.html', '/clients/clash-verge-meta.html', '/playbook/dns-leak-and-subscription-fix.html']
  },
  {
    path: '/playbook/tiktok-and-streaming.html',
    title: 'TikTok 机场推荐与 Netflix / Disney+ 流媒体解锁分流指南',
    shortTitle: 'TikTok 与流媒体解锁',
    category: 'playbook',
    categoryLabel: '线路与场景',
    summary: '区分解锁检测与真实 4K 缓冲能力，配合地区策略组实现跨区流媒体无感切换。',
    related: ['/profiles/huanqiuti.html', '/clients/shadowrocket-ios.html', '/playbook/evening-peak-stability.html']
  },
  {
    path: '/playbook/low-latency-and-protocols.html',
    title: '低延迟机场推荐与协议选型：Shadowsocks / Trojan / VLESS / Hysteria2',
    shortTitle: '低延迟与传输协议对比',
    category: 'playbook',
    categoryLabel: '线路与场景',
    summary: '不同网络环境下主流代理协议的握手延迟、抗干扰能力与移动端耗电实测特征。',
    related: ['/profiles/huanqiuti.html', '/clients/sing-box-hiddify.html', '/playbook/transit-bgp-direct-lines.html']
  },
  {
    path: '/playbook/trial-coupons-and-red-flags.html',
    title: '机场试用、优惠码核销与防跑路避坑：如何用低成本完成主备容灾？',
    shortTitle: '试用、优惠码与避坑指南',
    category: 'playbook',
    categoryLabel: '线路与场景',
    summary: '先月付/按量试跑再长期续费，正确使用 8 折优惠码并建立双机场备用容灾方案。',
    related: ['/profiles/huanqiuti.html', '/profiles/budget-and-billing-comparison.html', '/profiles/extended-directory.html']
  },
  {
    path: '/playbook/dns-leak-and-subscription-fix.html',
    title: '机场订阅拉取失败、节点超时与 DNS 泄漏排查全流程手册',
    shortTitle: '订阅报错与 DNS 排障',
    category: 'playbook',
    categoryLabel: '线路与场景',
    summary: '遇到订阅更新 403/超时、系统时间偏差或浏览器直连失效时的 6 步快速定位清单。',
    related: ['/profiles/huanqiuti.html', '/clients/clash-verge-meta.html', '/clients/v2rayn-v2rayng.html']
  }
]

export function getArticleByPath(path: string): ArticleMeta | undefined {
  return ARTICLE_CATALOG.find((a) => a.path === path)
}
