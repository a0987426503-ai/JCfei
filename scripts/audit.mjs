import fs from 'node:fs'
import path from 'node:path'

function walk(dir) {
  const out = []
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...walk(p))
    else out.push(p)
  }
  return out
}

const distFiles = walk('docs/.vitepress/dist').filter(
  (f) => f.endsWith('.html') && !f.endsWith('404.html') && !f.includes(`${path.sep}go${path.sep}`)
)
const previewFiles = walk('local-preview').filter(
  (f) => f.endsWith('.html') && !f.endsWith('404.html') && !f.includes(`${path.sep}go${path.sep}`)
)

const errors = []

const forbidden = [
  '__SITE_DOMAIN__',
  '__SITE_BRAND__',
  '__SITE_SUBBRAND__',
  '__INDEXNOW_KEY__',
  '#R##N#',
  '#TAB#',
  '待实测核验',
  '用户提供套餐价格信息',
  '对照基线',
  '文章专题导航',
  '含推广链接，通过链接注册可能为本站带来佣金'
]

const expectedGoPaths = [
  '/go/huanqiuti',
  '/go/dalaoyun',
  '/go/liulianyun',
  '/go/yunjiexian',
  '/go/shandianshu',
  '/go/shenxing',
  '/go/bianyuanjiedian',
  '/go/jilianyun',
  '/go/yuntu',
  '/go/kexinyun',
  '/go/shunyun',
  '/go/sujie',
  '/go/guangnianti',
  '/go/kunpeng',
  '/go/kuailikuaili'
]

const rawAffiliateDomains = [
  'huanqiutiaff.com',
  'dalaoyunaff.com',
  'liulianyunaff.com',
  'yunjiexianaff.com',
  'shandianshuaff.com',
  'shenxingaff.com',
  'edgenovaaff.com',
  'jlyvipaff.com',
  'ytjcok.org',
  'kosingaff.com',
  'jichang.best',
  'speedworldaff.cc',
  'gntvipaff.cc',
  'kunpengjiasu.com',
  'kuailiaff.com'
]

for (const f of distFiles) {
  const html = fs.readFileSync(f, 'utf8')
  const h1Matches = html.match(/<h1[\s>]/gi) || []
  if (h1Matches.length !== 1) errors.push(`${f}: h1 count=${h1Matches.length}`)
  if (!/<link rel="canonical" href="https:\/\/jichangfei\.top\//i.test(html)) {
    errors.push(`${f}: missing canonical`)
  }
  if (!/<script type="application\/ld\+json">/i.test(html)) {
    errors.push(`${f}: missing JSON-LD`)
  }
  if (!html.includes('@swbl1100')) {
    errors.push(`${f}: missing @swbl1100`)
  }
  for (const bad of forbidden) {
    if (html.includes(bad)) errors.push(`${f}: contains forbidden text ${bad}`)
  }

  // Ensure no raw affiliate URLs remain in HTML links
  for (const dom of rawAffiliateDomains) {
    if (html.includes(dom)) errors.push(`${f}: still contains raw affiliate domain ${dom}`)
  }

  // Verify every /go/* anchor has rel="nofollow noopener noreferrer" and target="_blank"
  const goTags = html.match(/<a\s+[^>]*href="\/go\/[^"]+"[^>]*>/gi) || []
  for (const tag of goTags) {
    if (!tag.includes('nofollow noopener noreferrer') || !tag.includes('target="_blank"')) {
      errors.push(`${f}: /go/ link missing rel/target: ${tag}`)
    }
  }
}

const indexHtml = fs.readFileSync('docs/.vitepress/dist/index.html', 'utf8')
for (const gp of expectedGoPaths) {
  if (!indexHtml.includes(`href="${gp}"`)) {
    errors.push(`index.html missing /go/ path: ${gp}`)
  }
}
if (!indexHtml.includes('编辑精选 · 全场景多梯度')) errors.push('index.html missing flagship badge')
if (!indexHtml.includes('前往 环球梯 注册 / 选购')) errors.push('index.html missing flagship CTA')

// Check absence of .htaccess & _redirects (avoid Cloudflare code 100324) and presence of robots.txt
if (fs.existsSync('docs/.vitepress/dist/.htaccess')) {
  errors.push('docs/.vitepress/dist/.htaccess should NOT exist for Cloudflare')
}
if (fs.existsSync('docs/.vitepress/dist/_redirects')) {
  errors.push('docs/.vitepress/dist/_redirects should NOT exist for Cloudflare (code 100324)')
}
const robotsTxt = fs.readFileSync('docs/.vitepress/dist/robots.txt', 'utf8')
if (!robotsTxt.includes('Disallow: /go/')) errors.push('robots.txt missing Disallow: /go/')
if (!robotsTxt.includes('Sitemap: https://jichangfei.top/sitemap.xml')) errors.push('robots.txt missing Sitemap')

// Verify static /go/<slug>/index.html redirect pages exist and have required tags
for (const gp of expectedGoPaths) {
  const slug = gp.replace(/^\/go\//, '')
  const goIndex = path.join('docs/.vitepress/dist/go', slug, 'index.html')
  if (!fs.existsSync(goIndex)) {
    errors.push(`Missing static redirect page: ${goIndex}`)
    continue
  }
  const goHtml = fs.readFileSync(goIndex, 'utf8')
  if (!goHtml.includes('<meta name="robots" content="noindex, nofollow"')) {
    errors.push(`${goIndex}: missing noindex, nofollow meta`)
  }
  if (!goHtml.includes('<meta http-equiv="refresh" content="0;url=https://')) {
    errors.push(`${goIndex}: missing meta refresh`)
  }
  if (!goHtml.includes('window.location.replace("https://')) {
    errors.push(`${goIndex}: missing window.location.replace`)
  }
  if (!/<a\s+href="https:\/\/[^"]+"/i.test(goHtml)) {
    errors.push(`${goIndex}: missing fallback <a> link`)
  }
}

for (const f of previewFiles) {
  const html = fs.readFileSync(f, 'utf8')
  if (/<script\s+type="module"/i.test(html)) errors.push(`${f}: still has module script`)
  if (!html.includes('data-offline-inlined')) errors.push(`${f}: missing inlined CSS`)
  if (/(href|src)="\/(?!\/)/i.test(html)) errors.push(`${f}: still has root-relative / link`)
}

for (const extra of [
  'docs/.vitepress/dist/sitemap.xml',
  'docs/.vitepress/dist/feed.xml',
  'docs/.vitepress/dist/robots.txt',
  'docs/.vitepress/dist/8f3c2a91e4b7d6051c8e9a2b4d7f03a1.txt',
  'docs/.vitepress/dist/pagefind/pagefind.js',
  '8f3c2a91e4b7d6051c8e9a2b4d7f03a1.txt',
  '本地预览.html'
]) {
  if (!fs.existsSync(extra)) errors.push(`Missing file: ${extra}`)
}

console.log(`Checked dist HTML: ${distFiles.length}, preview HTML: ${previewFiles.length}`)
if (errors.length) {
  console.error('AUDIT ERRORS:\n' + errors.join('\n'))
  process.exit(1)
} else {
  console.log('ALL AUDIT CHECKS PASSED!')
}
