#!/usr/bin/env node
/**
 * IndexNow 增量推送脚本
 * 仅允许通过命令行参数传入本次新增或修改的页面路径/URL，禁止全站批量刷提交。
 * 用法示例：
 *   node push_indexnow.js /profiles/huanqiuti.html /clients/clash-verge-meta.html
 *   node push_indexnow.js --dry-run /profiles/huanqiuti.html
 */

const HOST = 'jichangfei.top'
const SITE_URL = `https://${HOST}`
const KEY = '8f3c2a91e4b7d6051c8e9a2b4d7f03a1'
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`
const MAX_URLS_PER_PUSH = 20

const rawArgs = process.argv.slice(2)
const isDryRun = rawArgs.includes('--dry-run')
const inputs = rawArgs.filter((arg) => arg !== '--dry-run' && !arg.startsWith('-'))

if (inputs.length === 0) {
  console.error('错误：请传入至少一个新增或变动的 URL / 站内路径（禁止不带参数全站批量提交）。')
  console.error('示例：node push_indexnow.js /profiles/huanqiuti.html')
  process.exit(1)
}

if (inputs.length > MAX_URLS_PER_PUSH) {
  console.error(`错误：单次增量推送上限为 ${MAX_URLS_PER_PUSH} 条，请仅传入本次实际变更的页面。`)
  process.exit(1)
}

const urlList = Array.from(
  new Set(
    inputs.map((entry) => {
      if (entry.startsWith('http://') || entry.startsWith('https://')) {
        const parsed = new URL(entry)
        if (parsed.host !== HOST) {
          throw new Error(`URL 域名与站点配置不符：${entry}（期望 ${HOST}）`)
        }
        return parsed.toString()
      }
      const normalized = entry.startsWith('/') ? entry : `/${entry}`
      return `${SITE_URL}${normalized}`
    })
  )
)

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
}

if (isDryRun) {
  console.log('[Dry-Run] 即将提交至 IndexNow 的载荷：')
  console.log(JSON.stringify(payload, null, 2))
  process.exit(0)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
})

console.log(`IndexNow HTTP ${res.status} ${res.statusText}`)
const body = await res.text()
if (body) console.log(body)
if (!res.ok) process.exit(1)
