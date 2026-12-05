export type TierCategory = 'flagship' | 'core' | 'extended'

export interface PlanOption {
  name: string
  price: number
  cycle: 'month' | 'quarter' | 'year' | 'traffic'
  cycleLabel: string
  quotaGb: number | null
  note?: string
}

export interface ProviderRecord {
  rank: number
  id: string
  name: string
  tier: TierCategory
  tierLabel: string
  badge: string
  goPath: string
  affiliateUrl: string
  promoCode: string | null
  promoText: string
  ctaLabel: string
  entryPriceText: string
  clientSupport: string[]
  protocolHint: string
  /** 2-3 行紧凑摘要，聚焦客户端订阅、周期梯度与晚高峰测试建议 */
  compactSummary: string[]
  /** 供计算器使用的代表性方案（仅对已知公开套餐明细的品牌录入，不虚构第7-15名价格） */
  plans: PlanOption[]
  profilePath: string
}

export const PROVIDERS: ProviderRecord[] = [
  {
    rank: 1,
    id: 'huanqiuti',
    name: '环球梯',
    tier: 'flagship',
    tierLabel: '第一主推 · 全场景',
    badge: '编辑精选 · 全场景多梯度',
    goPath: '/go/huanqiuti',
    affiliateUrl: 'https://123pps01.huanqiutiaff.com/#/?code=j5VBUvw0',
    promoCode: 'HQ66',
    promoText: '8折码 HQ66',
    ctaLabel: '前往 环球梯 注册 / 选购',
    entryPriceText: '¥19.00/月起 · ¥96.00/年学生包',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN', 'sing-box', 'Surge / QX'],
    protocolHint: '多客户端原生订阅格式直接下发，支持规则集自动更新',
    compactSummary: [
      '月付 ¥19–¥128 六档全覆盖，另设学生包 ¥96 与备用/随行/灵活/海量不限时包。',
      'Clash Meta、Shadowrocket 与 sing-box 订阅免手动改写，新用户建议先月付验证晚高峰。'
    ],
    plans: [
      { name: '环球学生套餐', price: 96, cycle: 'year', cycleLabel: '年付/学生', quotaGb: null, note: '轻度学研与日常检索入门档' },
      { name: '环球轻享', price: 19, cycle: 'month', cycleLabel: '月付', quotaGb: null, note: '轻度多端文字/AI日常' },
      { name: '环球畅享', price: 29, cycle: 'month', cycleLabel: '月付', quotaGb: null, note: '主力日常与流媒体入门' },
      { name: '环球畅游', price: 39, cycle: 'month', cycleLabel: '月付', quotaGb: null, note: '多设备同步与高频工作流' },
      { name: '环球进阶', price: 52, cycle: 'month', cycleLabel: '月付', quotaGb: null, note: 'AI/高清流媒体稳定梯队' },
      { name: '环球尊享', price: 69, cycle: 'month', cycleLabel: '月付', quotaGb: null, note: '高配额多终端团队常用' },
      { name: '环球极客', price: 128, cycle: 'month', cycleLabel: '月付', quotaGb: null, note: '重度开发者与大流量需求' },
      { name: '备用包', price: 39, cycle: 'traffic', cycleLabel: '不限时流量包', quotaGb: null, note: '客户端备用容灾订阅' },
      { name: '随行包', price: 86, cycle: 'traffic', cycleLabel: '不限时流量包', quotaGb: null, note: '差旅与多机低频刚需' },
      { name: '灵活包', price: 299, cycle: 'traffic', cycleLabel: '不限时流量包', quotaGb: null, note: '跨周期长效不浪费' },
      { name: '海量包', price: 688, cycle: 'traffic', cycleLabel: '不限时流量包', quotaGb: null, note: '大容量弹性储备包' }
    ],
    profilePath: '/profiles/huanqiuti.html'
  },
  {
    rank: 2,
    id: 'dalaoyun',
    name: '大佬云',
    tier: 'core',
    tierLabel: '核心稳连梯队',
    badge: '核心梯队 · 月付/不限时双轨',
    goPath: '/go/dalaoyun',
    affiliateUrl: 'https://ppsvip01.dalaoyunaff.com/#/?code=Iz1GlCVa',
    promoCode: 'dly88',
    promoText: '8折码 dly88',
    ctaLabel: '前往 大佬云 注册 / 选购',
    entryPriceText: '¥23.00/月起 · ¥96.00/年活动包',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN', 'Quantumult X'],
    protocolHint: '订阅配额透明，支持月/季/年及不限时流量包组合',
    compactSummary: [
      '月付 130GB ¥23 / 300GB ¥43 / 600GB ¥73（季年更省），另有 ¥96 年包（60GB/月）。',
      '提供 78GB（¥99）与 160GB（¥199）不限时包，适合做客户端第二备用订阅。'
    ],
    plans: [
      { name: '年付活动包', price: 96, cycle: 'year', cycleLabel: '年付', quotaGb: 60, note: '每月 60GB，适合轻量同步' },
      { name: '初云·入门版', price: 23, cycle: 'month', cycleLabel: '月付', quotaGb: 130, note: '季付66元 / 年付228元' },
      { name: '凌云·基础版', price: 43, cycle: 'month', cycleLabel: '月付', quotaGb: 300, note: '季付123元 / 年付408元' },
      { name: '御云·高级版', price: 73, cycle: 'month', cycleLabel: '月付', quotaGb: 600, note: '季付210元 / 年付696元' },
      { name: '闲云·随心包', price: 99, cycle: 'traffic', cycleLabel: '按次不限时', quotaGb: 78, note: '78GB 不限时储备' },
      { name: '悠云·长享包', price: 199, cycle: 'traffic', cycleLabel: '按次不限时', quotaGb: 160, note: '160GB 不限时储备' }
    ],
    profilePath: '/profiles/dalaoyun-and-core-tier.html'
  },
  {
    rank: 3,
    id: 'liulianyun',
    name: '榴莲云',
    tier: 'core',
    tierLabel: '核心稳连梯队',
    badge: '核心梯队 · 大流量阶梯',
    goPath: '/go/liulianyun',
    affiliateUrl: 'https://123pp01.liulianyunaff.com/#/?code=MsZP3u7G',
    promoCode: 'll88',
    promoText: '8折码 ll88',
    ctaLabel: '前往 榴莲云 注册 / 选购',
    entryPriceText: '¥24.00/月起 · ¥96.00/年特惠版',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN', 'sing-box'],
    protocolHint: '配额档位步进清晰，适合中高流量桌面与移动端同步',
    compactSummary: [
      '月付 140GB ¥24 / 260GB ¥40 / 420GB ¥60 / 750GB ¥100，年付特惠 ¥96（60GB/月）。',
      '大流量需求与高画质视频场景可选 420GB 以上档，建议先月付测 20:00—23:00 速率。'
    ],
    plans: [
      { name: '榴莲包·年付特惠版', price: 96, cycle: 'year', cycleLabel: '年付', quotaGb: 60, note: '每月 60GB' },
      { name: '轻享包', price: 24, cycle: 'month', cycleLabel: '月付', quotaGb: 140 },
      { name: '畅享包', price: 40, cycle: 'month', cycleLabel: '月付', quotaGb: 260 },
      { name: '尊享包', price: 60, cycle: 'month', cycleLabel: '月付', quotaGb: 420 },
      { name: '榴莲王', price: 100, cycle: 'month', cycleLabel: '月付', quotaGb: 750 }
    ],
    profilePath: '/profiles/dalaoyun-and-core-tier.html'
  },
  {
    rank: 4,
    id: 'yunjiexian',
    name: '云界线',
    tier: 'core',
    tierLabel: '核心稳连梯队',
    badge: '核心梯队 · 均衡月付/随心包',
    goPath: '/go/yunjiexian',
    affiliateUrl: 'https://pp01.yunjiexianaff.com/#/?code=6Y9vSMcc',
    promoCode: 'yjx888',
    promoText: '8折码 yjx888',
    ctaLabel: '前往 云界线 注册 / 选购',
    entryPriceText: '¥22.00/月起 · ¥96.00/年小包',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'Stash', 'v2rayNG'],
    protocolHint: '入门月付给到 150GB，兼具按次随心包与年付小包',
    compactSummary: [
      '轻云 ¥22/月（150GB）、凌云 ¥40/月（300GB）、御云 ¥66/月（600GB）及 ¥96 年包。',
      '另设 ¥99 与 ¥199 随心/长享按次包，适合 Clash 与小火箭作双线路热备。'
    ],
    plans: [
      { name: '云界年付小包', price: 96, cycle: 'year', cycleLabel: '年付', quotaGb: null },
      { name: '轻云·基础版', price: 22, cycle: 'month', cycleLabel: '月付', quotaGb: 150 },
      { name: '凌云·进阶版', price: 40, cycle: 'month', cycleLabel: '月付', quotaGb: 300 },
      { name: '御云·高级版', price: 66, cycle: 'month', cycleLabel: '月付', quotaGb: 600 },
      { name: '闲云·随心包', price: 99, cycle: 'traffic', cycleLabel: '按次不限时', quotaGb: null },
      { name: '悠云·长享包', price: 199, cycle: 'traffic', cycleLabel: '按次不限时', quotaGb: null }
    ],
    profilePath: '/profiles/dalaoyun-and-core-tier.html'
  },
  {
    rank: 5,
    id: 'shandianshu',
    name: '闪电鼠',
    tier: 'core',
    tierLabel: '核心稳连梯队',
    badge: '核心梯队 · 简明四档',
    goPath: '/go/shandianshu',
    affiliateUrl: 'https://ppsvip01.shandianshuaff.com/#/?code=QbLF8tjB',
    promoCode: 'sds88',
    promoText: '8折码 sds88',
    ctaLabel: '前往 闪电鼠 注册 / 选购',
    entryPriceText: '¥22.00/月起 · ¥96.00/年小包',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN', 'Hiddify'],
    protocolHint: '套餐精简清晰，120GB/250GB/500GB 三级月付直选',
    compactSummary: [
      '轻快版 ¥22/月（120GB）、疾速版 ¥40/月（250GB）、雷霆版 ¥70/月（500GB）及 ¥96 年付小包。',
      '结构直观无繁琐叠加项，建议新手先用月付检验本地宽带晚高峰连接质量。'
    ],
    plans: [
      { name: '限时钜惠小包', price: 96, cycle: 'year', cycleLabel: '年付', quotaGb: 60, note: '每月 60GB' },
      { name: '闪电鼠·轻快版', price: 22, cycle: 'month', cycleLabel: '月付', quotaGb: 120 },
      { name: '闪电鼠·疾速版', price: 40, cycle: 'month', cycleLabel: '月付', quotaGb: 250 },
      { name: '闪电鼠·雷霆版', price: 70, cycle: 'month', cycleLabel: '月付', quotaGb: 500 }
    ],
    profilePath: '/profiles/dalaoyun-and-core-tier.html'
  },
  {
    rank: 6,
    id: 'shenxing',
    name: '神行加速',
    tier: 'core',
    tierLabel: '核心稳连梯队',
    badge: '核心梯队 · 高频月付',
    goPath: '/go/shenxing',
    affiliateUrl: 'https://pps123.shenxingaff.com/#/?code=6tQ7zHUc',
    promoCode: 'sx0077',
    promoText: '8折码 sx0077',
    ctaLabel: '前往 神行加速 注册 / 选购',
    entryPriceText: '¥23.00/月起 · ¥96.00/年特惠版',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN', 'Surge'],
    protocolHint: '覆盖 120GB—520GB 月付梯度与 60GB/月年付轻量包',
    compactSummary: [
      '尝鲜包 ¥23/月（120GB）、基础包 ¥40/月（260GB）、尊享包 ¥72/月（520GB）及 ¥96 年包。',
      '适合作为主力或跨区备用节点订阅，下单前请确认结算页折扣码 `sx0077` 生效状态。'
    ],
    plans: [
      { name: '神行-年付特惠版', price: 96, cycle: 'year', cycleLabel: '年付', quotaGb: 60, note: '每月 60GB' },
      { name: '神行·尝鲜包', price: 23, cycle: 'month', cycleLabel: '月付', quotaGb: 120 },
      { name: '神行·基础包', price: 40, cycle: 'month', cycleLabel: '月付', quotaGb: 260 },
      { name: '神行·尊享包', price: 72, cycle: 'month', cycleLabel: '月付', quotaGb: 520 }
    ],
    profilePath: '/profiles/dalaoyun-and-core-tier.html'
  },
  {
    rank: 7,
    id: 'bianyuanjiedian',
    name: '边缘节点',
    tier: 'extended',
    tierLabel: '备选扩展库',
    badge: '扩展库 · 优惠码直享',
    goPath: '/go/bianyuanjiedian',
    affiliateUrl: 'https://wep.edgenovaaff.com/#/?code=mLLL6h6F',
    promoCode: 'xk808',
    promoText: '优惠码 xk808',
    ctaLabel: '前往 边缘节点 注册 / 选购',
    entryPriceText: '多梯度月付/年付可选',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN'],
    protocolHint: '多梯度月付/年付可选，适配主流客户端通用订阅导入',
    compactSummary: [
      '多梯度月付/年付可选，支持 Clash 与 Shadowrocket 等常见客户端订阅拉取。',
      '具体档位、流量配额与结算价以服务商页面为准，建议先短周期验证晚高峰。'
    ],
    plans: [],
    profilePath: '/profiles/extended-directory.html'
  },
  {
    rank: 8,
    id: 'jilianyun',
    name: '极连云',
    tier: 'extended',
    tierLabel: '备选扩展库',
    badge: '扩展库 · 优惠码直享',
    goPath: '/go/jilianyun',
    affiliateUrl: 'https://haozevpn.jlyvipaff.com/#/?code=jwCMOvQO',
    promoCode: 'JLY888',
    promoText: '优惠码 JLY888',
    ctaLabel: '前往 极连云 注册 / 选购',
    entryPriceText: '多梯度月付/年付可选',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN'],
    protocolHint: '支持多端订阅分发，适合作为独立账号容灾备选',
    compactSummary: [
      '多梯度月付/年付可选，可使用优惠码 JLY888 在结算时核验可用折扣。',
      '具体档位与实时价格以服务商注册结算页为准，推荐先按月实测 20:00—23:00 稳连度。'
    ],
    plans: [],
    profilePath: '/profiles/extended-directory.html'
  },
  {
    rank: 9,
    id: 'yuntu',
    name: '云图机场',
    tier: 'extended',
    tierLabel: '备选扩展库',
    badge: '扩展库 · 直达注册',
    goPath: '/go/yuntu',
    affiliateUrl: 'https://super.ytjcok.org/#/register?code=poKwFVtv',
    promoCode: null,
    promoText: '直达注册',
    ctaLabel: '前往 云图机场 注册 / 选购',
    entryPriceText: '多梯度月付/年付可选',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayNG'],
    protocolHint: '注册后于后台复制对应客户端订阅 URL 即可导入',
    compactSummary: [
      '多梯度月付/年付可选，注册通道直达官方控制台查看实时节点列表与配额。',
      '具体档位与结算价以服务商页面为准，初次导入建议在客户端关闭闲置规则后再测速。'
    ],
    plans: [],
    profilePath: '/profiles/extended-directory.html'
  },
  {
    rank: 10,
    id: 'kexinyun',
    name: '可信云',
    tier: 'extended',
    tierLabel: '备选扩展库',
    badge: '扩展库 · 优惠码直享',
    goPath: '/go/kexinyun',
    affiliateUrl: 'https://everett7623.kosingaff.com/#/?code=sFKkfEYs',
    promoCode: 'kxy80',
    promoText: '优惠码 kxy80',
    ctaLabel: '前往 可信云 注册 / 选购',
    entryPriceText: '多梯度月付/年付可选',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN'],
    protocolHint: '支持常规订阅链接与优惠码结算，适配多平台日常切换',
    compactSummary: [
      '多梯度月付/年付可选，下单时可尝试填入优惠码 kxy80 查看适用档位。',
      '具体档位与结算价以服务商页面为准，建议结合本地运营商晚高峰实测再决定续费周期。'
    ],
    plans: [],
    profilePath: '/profiles/extended-directory.html'
  },
  {
    rank: 11,
    id: 'shunyun',
    name: '瞬云',
    tier: 'extended',
    tierLabel: '备选扩展库',
    badge: '扩展库 · 直达注册',
    goPath: '/go/shunyun',
    affiliateUrl: 'https://ddd.jichang.best/#/register?code=nldUZaYc',
    promoCode: null,
    promoText: '结算页查看',
    ctaLabel: '前往 瞬云 注册 / 选购',
    entryPriceText: '多梯度月付/年付可选',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'sing-box'],
    protocolHint: '直达注册页获取面板订阅，适合多客户端比对测试',
    compactSummary: [
      '多梯度月付/年付可选，注册后可直接在控制台查验节点地域与最新活动政策。',
      '具体档位与结算价以服务商页面为准，建议优先选择短周期方案试跑常见场景。'
    ],
    plans: [],
    profilePath: '/profiles/extended-directory.html'
  },
  {
    rank: 12,
    id: 'sujie',
    name: '速界',
    tier: 'extended',
    tierLabel: '备选扩展库',
    badge: '扩展库 · 优惠码直享',
    goPath: '/go/sujie',
    affiliateUrl: 'https://pygllc.speedworldaff.cc/#/?code=kcoensXG',
    promoCode: 'sujie888',
    promoText: '优惠码 sujie888',
    ctaLabel: '前往 速界 注册 / 选购',
    entryPriceText: '多梯度月付/年付可选',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN'],
    protocolHint: '面板直出主流订阅，支持在结算页应用专属优惠码',
    compactSummary: [
      '多梯度月付/年付可选，可在服务商结算页核验优惠码 sujie888 的实际抵扣规则。',
      '具体档位与实时价格以服务商页面为准，推荐搭配主力订阅做双通道故障切换。'
    ],
    plans: [],
    profilePath: '/profiles/extended-directory.html'
  },
  {
    rank: 13,
    id: 'guangnianti',
    name: '光年梯',
    tier: 'extended',
    tierLabel: '备选扩展库',
    badge: '扩展库 · 优惠码直享',
    goPath: '/go/guangnianti',
    affiliateUrl: 'https://gnt001.gntvipaff.cc/#/?code=PQhPFDhO',
    promoCode: 'GNT80',
    promoText: '优惠码 GNT80',
    ctaLabel: '前往 光年梯 注册 / 选购',
    entryPriceText: '多梯度月付/年付可选',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN'],
    protocolHint: '支持多端标准订阅导入，可配合客户端策略组做延迟优选',
    compactSummary: [
      '多梯度月付/年付可选，支持输入优惠码 GNT80 查看当期套餐折扣详情。',
      '具体档位与结算价以服务商页面为准，初次选购请优先通过月付检验晚高峰稳定性。'
    ],
    plans: [],
    profilePath: '/profiles/extended-directory.html'
  },
  {
    rank: 14,
    id: 'kunpeng',
    name: '鲲鹏加速',
    tier: 'extended',
    tierLabel: '备选扩展库',
    badge: '扩展库 · 直达注册',
    goPath: '/go/kunpeng',
    affiliateUrl: 'https://kunpengjiasu.com/#/register?code=WPugVZUe',
    promoCode: null,
    promoText: '直达注册',
    ctaLabel: '前往 鲲鹏加速 注册 / 选购',
    entryPriceText: '多梯度月付/年付可选',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayNG'],
    protocolHint: '标准注册通道直达，支持桌面与移动端主流订阅格式',
    compactSummary: [
      '多梯度月付/年付可选，直接进入注册页面查看当前开放的流量档位与说明。',
      '具体档位与结算价以服务商页面为准，导入客户端后建议开启自动测速分组。'
    ],
    plans: [],
    profilePath: '/profiles/extended-directory.html'
  },
  {
    rank: 15,
    id: 'kuailikuaili',
    name: '快狸快狸',
    tier: 'extended',
    tierLabel: '备选扩展库',
    badge: '扩展库 · 优惠码直享',
    goPath: '/go/kuailikuaili',
    affiliateUrl: 'https://fanxiaobin.kuailiaff.com/#/?code=e0cAmK7F',
    promoCode: 'kl888',
    promoText: '优惠码 kl888',
    ctaLabel: '前往 快狸快狸 注册 / 选购',
    entryPriceText: '多梯度月付/年付可选',
    clientSupport: ['Clash / Mihomo', 'Shadowrocket', 'v2rayN'],
    protocolHint: '提供通用订阅格式与优惠码核销，适合多品牌横向体验',
    compactSummary: [
      '多梯度月付/年付可选，结算时可校验优惠码 kl888 适用范围与最终价格。',
      '具体档位与实时价格以服务商页面为准，建议先短周期验证客户端直连与规则分流表现。'
    ],
    plans: [],
    profilePath: '/profiles/extended-directory.html'
  }
]

export function getProviderById(id: string): ProviderRecord {
  const found = PROVIDERS.find((p) => p.id === id)
  if (!found) {
    throw new Error(`Unknown provider id: ${id}`)
  }
  return found
}

export const PRIMARY_PROVIDER = getProviderById('huanqiuti')
