import { defineConfig } from 'vitepress'
import { SITE_CONFIG } from '../data/site'

function toCanonicalPath(relativePath: string): string {
  if (relativePath === 'index.md') return '/'
  return `/${relativePath.replace(/\.md$/, '.html')}`
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_CONFIG.brand,
  description: SITE_CONFIG.description,
  cleanUrls: false,
  lastUpdated: true,
  ignoreDeadLinks: [/^\/go\//],

  head: [
    ['meta', { name: 'theme-color', content: '#0369a1' }],
    ['meta', { property: 'og:site_name', content: `${SITE_CONFIG.brand} | ${SITE_CONFIG.subbrand}` }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }]
  ],

  themeConfig: {
    siteTitle: SITE_CONFIG.brand,
    nav: [
      { text: '选型总榜', link: '/' },
      { text: '环球梯档案', link: '/profiles/huanqiuti.html' },
      {
        text: '客户端适配',
        items: [
          { text: '全平台软件矩阵', link: '/clients/mobile-desktop-software-guide.html' },
          { text: 'Clash Verge / Meta', link: '/clients/clash-verge-meta.html' },
          { text: 'Shadowrocket 小火箭', link: '/clients/shadowrocket-ios.html' },
          { text: '圈 X / Surge / Stash', link: '/clients/quantumult-x-surge-stash.html' },
          { text: 'v2rayN / v2rayNG', link: '/clients/v2rayn-v2rayng.html' },
          { text: 'sing-box / Hiddify', link: '/clients/sing-box-hiddify.html' }
        ]
      },
      {
        text: '线路与排障',
        items: [
          { text: '核心梯队横向对比', link: '/profiles/dalaoyun-and-core-tier.html' },
          { text: '计费周期与性价比精算', link: '/profiles/budget-and-billing-comparison.html' },
          { text: '备选扩展库（#7–#15）', link: '/profiles/extended-directory.html' },
          { text: '晚高峰稳连测试方法', link: '/playbook/evening-peak-stability.html' },
          { text: '中转 / BGP / 直连解析', link: '/playbook/transit-bgp-direct-lines.html' },
          { text: 'ChatGPT 与 AI 分流', link: '/playbook/chatgpt-and-ai-routing.html' },
          { text: 'TikTok 与流媒体解锁', link: '/playbook/tiktok-and-streaming.html' },
          { text: '低延迟与传输协议对比', link: '/playbook/low-latency-and-protocols.html' },
          { text: '试用、优惠码与避坑', link: '/playbook/trial-coupons-and-red-flags.html' },
          { text: '订阅报错与 DNS 排障', link: '/playbook/dns-leak-and-subscription-fix.html' }
        ]
      },
      { text: '关于我们', link: '/about.html' }
    ],

    sidebar: {
      '/profiles/': [
        {
          text: '品牌评测与选型档案',
          items: [
            { text: '环球梯深度评测（第一主推）', link: '/profiles/huanqiuti.html' },
            { text: '核心稳连梯队对比（#2–#6）', link: '/profiles/dalaoyun-and-core-tier.html' },
            { text: '备选扩展库档案（#7–#15）', link: '/profiles/extended-directory.html' },
            { text: '计费周期与性价比精算', link: '/profiles/budget-and-billing-comparison.html' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '多端客户端订阅指南',
          items: [
            { text: '全平台梯子软件矩阵', link: '/clients/mobile-desktop-software-guide.html' },
            { text: 'Clash Verge / Clash Meta', link: '/clients/clash-verge-meta.html' },
            { text: 'Shadowrocket 小火箭', link: '/clients/shadowrocket-ios.html' },
            { text: 'Quantumult X / Surge / Stash', link: '/clients/quantumult-x-surge-stash.html' },
            { text: 'v2rayN / v2rayNG', link: '/clients/v2rayn-v2rayng.html' },
            { text: 'sing-box / Hiddify', link: '/clients/sing-box-hiddify.html' }
          ]
        }
      ],
      '/playbook/': [
        {
          text: '线路原理、场景与排障手册',
          items: [
            { text: '晚高峰 20:00—23:00 压测', link: '/playbook/evening-peak-stability.html' },
            { text: '中转 / BGP / 直连解析', link: '/playbook/transit-bgp-direct-lines.html' },
            { text: 'ChatGPT 与 AI 工具分流', link: '/playbook/chatgpt-and-ai-routing.html' },
            { text: 'TikTok 与流媒体解锁', link: '/playbook/tiktok-and-streaming.html' },
            { text: '低延迟与传输协议对比', link: '/playbook/low-latency-and-protocols.html' },
            { text: '试用、优惠码与避坑指南', link: '/playbook/trial-coupons-and-red-flags.html' },
            { text: '订阅报错与 DNS 泄漏排查', link: '/playbook/dns-leak-and-subscription-fix.html' }
          ]
        }
      ]
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最近校对'
    }
  },

  transformPageData(pageData) {
    const canonicalPath = toCanonicalPath(pageData.relativePath)
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${canonicalPath}`
    const pageTitle = pageData.frontmatter.title || pageData.title || SITE_CONFIG.brand
    const pageDesc = pageData.frontmatter.description || SITE_CONFIG.description
    const isHome = canonicalPath === '/'

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }]
    )

    const schemas: Record<string, unknown>[] = []

    if (isHome) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.brand,
        alternateName: SITE_CONFIG.subbrand,
        url: SITE_CONFIG.siteUrl,
        description: pageDesc,
        inLanguage: 'zh-CN'
      })
    } else {
      const crumbs: Array<{ '@type': string; position: number; name: string; item: string }> = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_CONFIG.siteUrl}/` }
      ]

      if (canonicalPath.startsWith('/profiles/')) {
        crumbs.push({
          '@type': 'ListItem',
          position: 2,
          name: '品牌评测',
          item: `${SITE_CONFIG.siteUrl}/profiles/huanqiuti.html`
        })
      } else if (canonicalPath.startsWith('/clients/')) {
        crumbs.push({
          '@type': 'ListItem',
          position: 2,
          name: '客户端适配',
          item: `${SITE_CONFIG.siteUrl}/clients/mobile-desktop-software-guide.html`
        })
      } else if (canonicalPath.startsWith('/playbook/')) {
        crumbs.push({
          '@type': 'ListItem',
          position: 2,
          name: '线路与排障',
          item: `${SITE_CONFIG.siteUrl}/playbook/evening-peak-stability.html`
        })
      }

      crumbs.push({
        '@type': 'ListItem',
        position: crumbs.length + 1,
        name: pageData.frontmatter.shortTitle || pageTitle,
        item: canonicalUrl
      })

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs
      })

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pageTitle,
        description: pageDesc,
        mainEntityOfPage: canonicalUrl,
        inLanguage: 'zh-CN',
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.brand
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brand
        }
      })
    }

    const faqs = pageData.frontmatter.faqs as Array<{ q: string; a: string }> | undefined
    if (Array.isArray(faqs) && faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      })
    }

    for (const schema of schemas) {
      pageData.frontmatter.head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(schema)
      ])
    }
  }
})
