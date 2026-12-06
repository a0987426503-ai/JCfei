import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

const ROOT_DIR = process.cwd()
const DIST_DIR = path.join(ROOT_DIR, 'docs', '.vitepress', 'dist')
const PREVIEW_DIR = path.join(ROOT_DIR, 'local-preview')
const LAUNCHER_FILE = path.join(ROOT_DIR, '本地预览.html')

const SITE_URL = 'https://jichangfei.top'
const SITE_BRAND = '机场飞'
const SITE_DESC =
  '聚焦 Clash Verge Rev、Shadowrocket、Quantumult X、Surge、v2rayN 与 sing-box 客户端订阅实测、晚高峰 20:00—23:00 稳连筛选与 15 家主流机场/梯子梯度对比简报。'
const INDEXNOW_KEY = '8f3c2a91e4b7d6051c8e9a2b4d7f03a1'

function walkFiles(dir) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(full))
    } else {
      results.push(full)
    }
  }
  return results
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function extractMeta(html) {
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i)
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
  const cleanTitle = (titleMatch?.[1] || SITE_BRAND).replace(/\s*\|\s*机场飞$/, '').trim()
  const cleanDesc = (descMatch?.[1] || SITE_DESC).trim()
  const cleanH1 = (h1Match?.[1] || cleanTitle).replace(/<[^>]+>/g, '').trim()
  return { title: cleanTitle, description: cleanDesc, h1: cleanH1 }
}

// 1. Run Pagefind index generation
console.log('[postbuild] Running Pagefind indexing...')
const pagefindBin = path.join(ROOT_DIR, 'node_modules', 'pagefind', 'lib', 'runner', 'bin.cjs')
execFileSync(process.execPath, [pagefindBin, '--site', DIST_DIR], { stdio: 'inherit' })

// 2. Collect all HTML pages (exclude 404.html, pagefind/, and /go/ redirect stubs)
const allDistFiles = walkFiles(DIST_DIR)
const htmlFiles = allDistFiles.filter(
  (f) =>
    f.endsWith('.html') &&
    !f.endsWith(`${path.sep}404.html`) &&
    !f.includes(`${path.sep}pagefind${path.sep}`) &&
    !f.includes(`${path.sep}go${path.sep}`)
)

const todayIso = new Date().toISOString()
const todayDate = todayIso.slice(0, 10)

const pagesMeta = htmlFiles
  .map((file) => {
    const rel = path.relative(DIST_DIR, file).split(path.sep).join('/')
    const urlPath = rel === 'index.html' ? '/' : `/${rel}`
    const html = fs.readFileSync(file, 'utf8')
    const meta = extractMeta(html)
    return { rel, urlPath, fullUrl: `${SITE_URL}${urlPath}`, ...meta }
  })
  .sort((a, b) => (a.urlPath === '/' ? -1 : b.urlPath === '/' ? 1 : a.urlPath.localeCompare(b.urlPath)))

// 3. Write sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pagesMeta
  .map((p) => {
    const priority = p.urlPath === '/' ? '1.0' : p.urlPath === '/profiles/huanqiuti.html' ? '0.9' : '0.8'
    return `  <url>
    <loc>${escapeXml(p.fullUrl)}</loc>
    <lastmod>${todayDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`
  })
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8')

// 4. Write feed.xml (RSS 2.0)
const rssItems = pagesMeta
  .filter((p) => p.urlPath !== '/' && p.urlPath !== '/sitemap.html')
  .map(
    (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${escapeXml(p.fullUrl)}</link>
      <guid isPermaLink="true">${escapeXml(p.fullUrl)}</guid>
      <description>${escapeXml(p.description)}</description>
      <pubDate>${new Date().toUTCString()}</pubDate>
    </item>`
  )
  .join('\n')

const feedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_BRAND)}</title>
    <link>${SITE_URL}/</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(SITE_DESC)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`
fs.writeFileSync(path.join(DIST_DIR, 'feed.xml'), feedXml, 'utf8')

// 5. Write robots.txt (Disallow /go/) & IndexNow key file (no .htaccess or _redirects for Cloudflare)
const robotsTxt = `User-agent: *
Allow: /
Disallow: /go/

Sitemap: ${SITE_URL}/sitemap.xml
`
fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8')
fs.rmSync(path.join(DIST_DIR, '.htaccess'), { force: true })
fs.rmSync(path.join(DIST_DIR, '_redirects'), { force: true })
fs.writeFileSync(path.join(DIST_DIR, `${INDEXNOW_KEY}.txt`), `${INDEXNOW_KEY}`, 'utf8')

// 6. Build ./local-preview/ for direct file:// double-click browsing
console.log('[postbuild] Generating offline ./local-preview/ bundle...')
fs.rmSync(PREVIEW_DIR, { recursive: true, force: true })
fs.cpSync(DIST_DIR, PREVIEW_DIR, { recursive: true })

// Read /go/* mappings from docs/data/affiliates.ts to create offline stub redirects in local-preview/go/*.html
const affiliatesSource = fs.readFileSync(path.join(ROOT_DIR, 'docs', 'data', 'affiliates.ts'), 'utf8')
const goRedirects = new Map()
const goEntryRegex = /goPath:\s*['"]([^'"]+)['"][\s\S]*?affiliateUrl:\s*['"]([^'"]+)['"]/g
for (const match of affiliatesSource.matchAll(goEntryRegex)) {
  goRedirects.set(match[1], match[2])
}

const previewGoDir = path.join(PREVIEW_DIR, 'go')
fs.mkdirSync(previewGoDir, { recursive: true })
for (const [goPath, targetUrl] of goRedirects.entries()) {
  const slug = goPath.replace(/^\/go\//, '')
  const stubHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="robots" content="noindex, nofollow" />
  <meta http-equiv="refresh" content="0; url=${targetUrl}" />
  <title>正在前往目标服务商...</title>
  <script>window.location.replace(${JSON.stringify(targetUrl)});</script>
</head>
<body style="font-family:system-ui,sans-serif;padding:40px;text-align:center;">
  <p>正在跳转至官方注册/选购页：<a href="${targetUrl}" rel="nofollow noopener noreferrer">${targetUrl}</a></p>
</body>
</html>
`
  fs.writeFileSync(path.join(previewGoDir, `${slug}.html`), stubHtml, 'utf8')
}

// Gather all built CSS files
const assetsDir = path.join(DIST_DIR, 'assets')
let combinedCss = ''
if (fs.existsSync(assetsDir)) {
  const cssFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.css')).sort()
  for (const cf of cssFiles) {
    combinedCss += `\n/* ${cf} */\n` + fs.readFileSync(path.join(assetsDir, cf), 'utf8')
  }
}

// Build embedded calculator + search JSON for offline file:// interactivity
const searchIndexPayload = pagesMeta.map((p) => ({
  rel: p.rel,
  title: p.title,
  desc: p.description
}))

const offlineScript = `
<script>
(function () {
  var SEARCH_INDEX = ${JSON.stringify(searchIndexPayload)};
  var KNOWN_PROVIDERS = [
    {
      rank: 1, id: 'huanqiuti', name: '环球梯', tierLabel: '第一主推 · 全场景',
      url: 'go/huanqiuti.html', promoCode: 'HQ66',
      cta: '前往 环球梯 注册 / 选购',
      plans: [
        { name: '环球学生套餐', price: 96, cycle: 'year', cycleLabel: '年付/学生', quotaGb: null },
        { name: '环球轻享', price: 19, cycle: 'month', cycleLabel: '月付', quotaGb: null },
        { name: '环球畅享', price: 29, cycle: 'month', cycleLabel: '月付', quotaGb: null },
        { name: '环球畅游', price: 39, cycle: 'month', cycleLabel: '月付', quotaGb: null },
        { name: '环球进阶', price: 52, cycle: 'month', cycleLabel: '月付', quotaGb: null },
        { name: '环球尊享', price: 69, cycle: 'month', cycleLabel: '月付', quotaGb: null },
        { name: '环球极客', price: 128, cycle: 'month', cycleLabel: '月付', quotaGb: null },
        { name: '备用包', price: 39, cycle: 'traffic', cycleLabel: '不限时流量包', quotaGb: null },
        { name: '随行包', price: 86, cycle: 'traffic', cycleLabel: '不限时流量包', quotaGb: null }
      ]
    },
    {
      rank: 2, id: 'dalaoyun', name: '大佬云', tierLabel: '核心稳连梯队',
      url: 'go/dalaoyun.html', promoCode: 'dly88',
      cta: '前往 大佬云 注册 / 选购',
      plans: [
        { name: '年付活动包', price: 96, cycle: 'year', cycleLabel: '年付', quotaGb: 60 },
        { name: '初云·入门版', price: 23, cycle: 'month', cycleLabel: '月付', quotaGb: 130 },
        { name: '凌云·基础版', price: 43, cycle: 'month', cycleLabel: '月付', quotaGb: 300 },
        { name: '御云·高级版', price: 73, cycle: 'month', cycleLabel: '月付', quotaGb: 600 },
        { name: '闲云·随心包', price: 99, cycle: 'traffic', cycleLabel: '按次不限时', quotaGb: 78 }
      ]
    },
    {
      rank: 3, id: 'liulianyun', name: '榴莲云', tierLabel: '核心稳连梯队',
      url: 'go/liulianyun.html', promoCode: 'll88',
      cta: '前往 榴莲云 注册 / 选购',
      plans: [
        { name: '榴莲包·年付特惠版', price: 96, cycle: 'year', cycleLabel: '年付', quotaGb: 60 },
        { name: '轻享包', price: 24, cycle: 'month', cycleLabel: '月付', quotaGb: 140 },
        { name: '畅享包', price: 40, cycle: 'month', cycleLabel: '月付', quotaGb: 260 },
        { name: '尊享包', price: 60, cycle: 'month', cycleLabel: '月付', quotaGb: 420 },
        { name: '榴莲王', price: 100, cycle: 'month', cycleLabel: '月付', quotaGb: 750 }
      ]
    },
    {
      rank: 4, id: 'yunjiexian', name: '云界线', tierLabel: '核心稳连梯队',
      url: 'go/yunjiexian.html', promoCode: 'yjx888',
      cta: '前往 云界线 注册 / 选购',
      plans: [
        { name: '云界年付小包', price: 96, cycle: 'year', cycleLabel: '年付', quotaGb: null },
        { name: '轻云·基础版', price: 22, cycle: 'month', cycleLabel: '月付', quotaGb: 150 },
        { name: '凌云·进阶版', price: 40, cycle: 'month', cycleLabel: '月付', quotaGb: 300 },
        { name: '御云·高级版', price: 66, cycle: 'month', cycleLabel: '月付', quotaGb: 600 },
        { name: '闲云·随心包', price: 99, cycle: 'traffic', cycleLabel: '按次不限时', quotaGb: null }
      ]
    }
  ];
  var CLIENT_TIPS = {
    clash: 'Clash Verge Rev / Clash Meta (Mihomo) 建议开启规则自动更新（24h 间隔）与 Tun 模式；导入订阅后先在“延迟测试”筛选晚高峰低丢包节点，避免盲目锁死单一地区。',
    shadowrocket: 'Shadowrocket 小火箭建议在设置中开启“按需连接”并启用延迟测试方式为 CONNECT；切换节点后若网页无响应，优先清空 DNS 缓存或改用 Rule 分流模式。',
    v2ray: 'v2rayN / v2rayNG 推荐把核心切换为 Xray 或 sing-box，使用“真连接延迟（Real Delay）”而非单纯 TCPing 评估晚高峰可用性，Android 端请关闭系统电池优化。',
    singbox: 'sing-box 与 Hiddify 支持轻量跨平台配置；若服务商仅下发 Clash YAML，可通过面板原生参数或本地兼容模板导入，注意核对 DNS hijack 与路由出站顺序。',
    qx_surge: 'Quantumult X（圈 X）、Surge 与 Stash 对规则重写与脚本分流支持最细；导入订阅时请确认“策略组测速间隔”不少于 600 秒，防止高频探活触发节点限流。'
  };

  function getRootPrefix() {
    return document.documentElement.getAttribute('data-offline-root') || './';
  }

  // 1. Leaderboard filter
  var filterBtns = document.querySelectorAll('[data-gdb-filter]');
  var rows = document.querySelectorAll('tr[data-gdb-row]');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-gdb-filter');
      filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      rows.forEach(function (row) {
        var tier = row.getAttribute('data-tier');
        var hasPromo = row.getAttribute('data-has-promo') === '1';
        var show =
          mode === 'all' ||
          (mode === 'core' && (tier === 'flagship' || tier === 'core')) ||
          (mode === 'promo' && hasPromo) ||
          (mode === 'extended' && tier === 'extended');
        row.style.display = show ? '' : 'none';
      });
    });
  });

  // 2. Copy promo code
  document.querySelectorAll('[data-gdb-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var code = btn.getAttribute('data-gdb-copy');
      if (!code) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(function () {});
      }
      var prev = btn.textContent;
      btn.textContent = '已复制';
      setTimeout(function () { btn.textContent = prev || '复制'; }, 1600);
    });
  });

  // 3. Calculator
  var demandEl = document.querySelector('[data-gdb-calc-demand]');
  var clientEl = document.querySelector('[data-gdb-calc-client]');
  var cycleEl = document.querySelector('[data-gdb-calc-cycle]');
  var discEl = document.querySelector('[data-gdb-calc-discount]');
  var resultsEl = document.querySelector('[data-gdb-calc-results]');
  var tipEl = document.querySelector('[data-gdb-calc-tip]');

  function renderCalc() {
    if (!demandEl || !clientEl || !cycleEl || !discEl || !resultsEl) return;
    var demand = demandEl.value;
    var client = clientEl.value;
    var cycle = cycleEl.value;
    var disc = discEl.checked;
    var cards = [];

    KNOWN_PROVIDERS.forEach(function (prov) {
      var chosen = null;
      if (demand === 'backup' || cycle === 'traffic') {
        chosen = prov.plans.find(function (p) { return p.cycle === 'traffic' && p.price <= 100; }) ||
                 prov.plans.find(function (p) { return p.cycle === 'traffic'; }) ||
                 prov.plans.find(function (p) { return p.cycle === 'year'; });
      } else if (demand === 'light') {
        chosen = cycle === 'year'
          ? prov.plans.find(function (p) { return p.cycle === 'year'; })
          : prov.plans.find(function (p) { return p.cycle === 'month' && p.price <= 25; });
      } else if (demand === 'daily') {
        chosen = prov.plans.find(function (p) { return p.cycle === 'month' && p.price >= 22 && p.price <= 35; }) ||
                 prov.plans.find(function (p) { return p.cycle === 'month'; });
      } else if (demand === 'workflow') {
        chosen = prov.plans.find(function (p) { return p.cycle === 'month' && p.price >= 38 && p.price <= 55; }) ||
                 prov.plans.find(function (p) { return p.cycle === 'month' && p.price >= 35; });
      } else {
        chosen = prov.plans.find(function (p) { return p.cycle === 'month' && p.price >= 60; }) ||
                 prov.plans[prov.plans.length - 1];
      }
      if (!chosen) return;
      var factor = disc && prov.promoCode ? 0.8 : 1;
      var est = (chosen.price * factor).toFixed(2);
      var unit = chosen.quotaGb ? ('约 ¥' + ((chosen.price * factor) / chosen.quotaGb).toFixed(2) + '/GB（标称 ' + chosen.quotaGb + 'GB）') : '具体配额以官网套餐页为准';
      var reason = prov.rank === 1 ? '第一主推 · 档位覆盖最全，多端订阅开箱即用' : (prov.tierLabel + ' · 优惠码 ' + prov.promoCode);
      cards.push({ prov: prov, plan: chosen, est: est, unit: unit, reason: reason });
    });

    resultsEl.innerHTML = cards.slice(0, 3).map(function (c, idx) {
      return '<div class="gdb-calc-res-item' + (idx === 0 ? ' is-primary' : '') + '">' +
        '<div>' +
          '<div class="gdb-brand-name-row">' +
            '<span class="gdb-brand-name">#' + c.prov.rank + ' ' + c.prov.name + '</span>' +
            '<span class="gdb-badge ' + (idx === 0 ? 'is-flagship' : 'is-core') + '">' + c.plan.name + '</span>' +
          '</div>' +
          '<div class="gdb-calc-price gdb-tabular">¥' + c.est + ' <span style="font-size:12px;font-weight:600;color:var(--gdb-ink-subtle);">（' + c.plan.cycleLabel + ' · 原标价 ¥' + c.plan.price.toFixed(2) + '）</span></div>' +
          '<div class="gdb-calc-meta"><div>' + c.unit + '</div><div>' + c.reason + '</div></div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<span class="gdb-promo-box" style="font-size:11.5px;">码 ' + c.prov.promoCode + '</span>' +
          '<a href="' + getRootPrefix() + c.prov.url + '" target="_blank" rel="nofollow noopener noreferrer" class="gdb-cta-btn' + (idx > 0 ? ' is-secondary' : '') + '">' + c.prov.cta + '</a>' +
        '</div>' +
      '</div>';
    }).join('');

    if (tipEl && CLIENT_TIPS[client]) {
      tipEl.innerHTML = '<strong>客户端适配建议：</strong>' + CLIENT_TIPS[client];
    }
  }

  [demandEl, clientEl, cycleEl, discEl].forEach(function (el) {
    if (el) el.addEventListener('change', renderCalc);
  });

  // 4. Offline Search Modal
  var searchBtn = document.querySelector('[data-gdb-search-open]');
  function openOfflineSearch() {
    if (document.getElementById('gdb-offline-modal')) return;
    var root = getRootPrefix();
    var backdrop = document.createElement('div');
    backdrop.id = 'gdb-offline-modal';
    backdrop.className = 'gdb-modal-backdrop';
    backdrop.innerHTML =
      '<div class="gdb-modal-panel">' +
        '<div class="gdb-modal-head">' +
          '<input type="search" class="gdb-modal-input" placeholder="离线检索：环球梯、Clash、小火箭、晚高峰..." autofocus />' +
          '<button type="button" class="gdb-modal-close">关闭</button>' +
        '</div>' +
        '<div class="gdb-modal-results"></div>' +
      '</div>';
    document.body.appendChild(backdrop);

    var input = backdrop.querySelector('input');
    var list = backdrop.querySelector('.gdb-modal-results');
    var closeBtn = backdrop.querySelector('.gdb-modal-close');

    function renderHits(q) {
      var kw = (q || '').trim().toLowerCase();
      var hits = SEARCH_INDEX.filter(function (item) {
        return !kw || item.title.toLowerCase().indexOf(kw) !== -1 || item.desc.toLowerCase().indexOf(kw) !== -1;
      }).slice(0, 12);
      list.innerHTML = hits.length
        ? hits.map(function (h) {
            return '<a href="' + root + h.rel + '" class="gdb-search-hit">' +
              '<div class="gdb-search-hit-title">' + h.title + '</div>' +
              '<div class="gdb-search-hit-excerpt">' + h.desc + '</div>' +
            '</a>';
          }).join('')
        : '<p style="font-size:13px;color:var(--gdb-ink-subtle);">未找到匹配条目</p>';
    }

    renderHits('');
    input.addEventListener('input', function () { renderHits(input.value); });
    closeBtn.addEventListener('click', function () { backdrop.remove(); });
    backdrop.addEventListener('click', function (e) { if (e.target === backdrop) backdrop.remove(); });
  }
  if (searchBtn) searchBtn.addEventListener('click', openOfflineSearch);

  // 5. Dark mode switch offline support
  var themeBtn = document.querySelector('.VPSwitchAppearance');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      document.documentElement.classList.toggle('dark');
    });
  }
})();
</script>
`

const previewHtmlFiles = walkFiles(PREVIEW_DIR).filter(
  (f) => f.endsWith('.html') && !f.includes(`${path.sep}go${path.sep}`)
)

for (const file of previewHtmlFiles) {
  const relFromPreview = path.relative(PREVIEW_DIR, file).split(path.sep).join('/')
  const depth = relFromPreview.split('/').length - 1
  const relPrefix = depth === 0 ? './' : '../'.repeat(depth)

  let html = fs.readFileSync(file, 'utf8')

  // Remove module scripts, preload hints, and root-based stylesheet links that fail under file://
  html = html.replace(/<script\s+type="module"[^>]*>[\s\S]*?<\/script>/gi, '')
  html = html.replace(/<link\s+rel="modulepreload"[^>]*>/gi, '')
  html = html.replace(/<link\s+rel="stylesheet"[^>]*href="\/assets\/[^"]+"[^>]*>/gi, '')

  // Mark relative prefix on html element
  html = html.replace(/<html([^>]*)>/i, `<html$1 data-offline-root="${relPrefix}">`)

  // Rewrite root-relative href="/..." and src="/..." (ignoring // protocol-relative)
  html = html.replace(/(href|src)="\/(?!\/)([^"]*)"/gi, (_, attr, rest) => {
    if (rest === '' || rest.startsWith('#')) {
      return `${attr}="${relPrefix}index.html${rest}"`
    }
    if (rest.startsWith('go/') && !rest.endsWith('.html')) {
      return `${attr}="${relPrefix}${rest}.html"`
    }
    return `${attr}="${relPrefix}${rest}"`
  })

  // Inline built CSS right before </head>
  html = html.replace('</head>', `<style data-offline-inlined>${combinedCss}</style>\n</head>`)

  // Inject offline interactivity script right before </body>
  html = html.replace('</body>', `${offlineScript}\n</body>`)

  fs.writeFileSync(file, html, 'utf8')
}

// 7. Create workspace root shortcut ./本地预览.html
const launcherHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="refresh" content="0; url=./local-preview/index.html" />
  <title>正在打开本地预览 — ${SITE_BRAND}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #f6f9fc; color: #0f172a; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
    .box { background: #fff; border: 1px solid #d5e2ee; border-radius: 12px; padding: 28px 32px; max-width: 480px; text-align: center; box-shadow: 0 6px 20px rgba(15,23,42,0.06); }
    a { display: inline-block; margin-top: 14px; background: #0369a1; color: #fff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; }
  </style>
  <script>window.location.replace('./local-preview/index.html');</script>
</head>
<body>
  <div class="box">
    <h1 style="font-size: 1.25rem; margin: 0 0 8px;">${SITE_BRAND} · 本地离线预览</h1>
    <p style="margin: 0; color: #475569; font-size: 14px;">如浏览器未自动跳转，请点击下方按钮打开离线预览入口：</p>
    <a href="./local-preview/index.html">进入 本地预览首页</a>
  </div>
</body>
</html>
`
fs.writeFileSync(LAUNCHER_FILE, launcherHtml, 'utf8')
console.log(`[postbuild] Done! Generated ${pagesMeta.length} pages, sitemap.xml, feed.xml, Pagefind index, and ./local-preview/`)
