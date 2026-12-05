#!/usr/bin/env node
/**
 * 构建后自动读取 docs/.vitepress/dist/sitemap.xml 中的全部 URL，
 * 向 IndexNow API (https://api.indexnow.org/indexnow) 发送 POST 请求提交更新。
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT_DIR = process.cwd()
const SITEMAP_PATH = path.join(ROOT_DIR, 'docs', '.vitepress', 'dist', 'sitemap.xml')
const HOST = process.env.SITE_DOMAIN || 'jichangfei.top'
const KEY = process.env.INDEXNOW_KEY || '8f3c2a91e4b7d6051c8e9a2b4d7f03a1'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const ENDPOINT = 'https://api.indexnow.org/indexnow'

if (process.env.SKIP_INDEXNOW === '1') {
  console.log('[indexnow] SKIP_INDEXNOW=1，跳过自动推送。')
  process.exit(0)
}

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error(`[indexnow] 未找到站点地图文件：${SITEMAP_PATH}`)
  process.exit(1)
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8')
const urlMatches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)]
const urlList = Array.from(
  new Set(
    urlMatches
      .map((m) => m[1].trim())
      .filter((u) => {
        try {
          return new URL(u).host === HOST
        } catch {
          return false
        }
      })
  )
)

if (urlList.length === 0) {
  console.warn('[indexnow] sitemap.xml 中未解析到匹配域名的 URL，跳过提交。')
  process.exit(0)
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
}

if (process.argv.includes('--dry-run')) {
  console.log(`[indexnow] Dry-Run：共解析 ${urlList.length} 条 URL，载荷如下：`)
  console.log(JSON.stringify(payload, null, 2))
  process.exit(0)
}

try {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  })
  const text = await res.text()
  console.log(`[indexnow] 已读取 sitemap.xml（${urlList.length} 条 URL）并提交 -> HTTP ${res.status} ${res.statusText}`)
  if (text) console.log(`[indexnow] 响应内容: ${text}`)
  if (!res.ok && process.env.INDEXNOW_STRICT === '1') {
    process.exit(1)
  }
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err)
  console.warn(`[indexnow] 网络请求失败（不影响本地离线构建产物）：${msg}`)
  if (process.env.INDEXNOW_STRICT === '1') {
    process.exit(1)
  }
}
