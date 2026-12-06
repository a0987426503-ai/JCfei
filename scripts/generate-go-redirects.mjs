#!/usr/bin/env node
/**
 * 构建前读取 docs/data/affiliates.ts 中的品牌推广配置，
 * 为每个 /go/<slug> 自动生成静态跳转页：docs/public/go/<slug>/index.html
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT_DIR = process.cwd()
const AFFILIATES_FILE = path.join(ROOT_DIR, 'docs', 'data', 'affiliates.ts')
const GO_PUBLIC_DIR = path.join(ROOT_DIR, 'docs', 'public', 'go')

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function parseProviders(source) {
  const providers = []
  const entryRegex =
    /id:\s*['"]([^'"]+)['"][\s\S]*?name:\s*['"]([^'"]+)['"][\s\S]*?goPath:\s*['"]([^'"]+)['"][\s\S]*?affiliateUrl:\s*['"]([^'"]+)['"]/g

  for (const match of source.matchAll(entryRegex)) {
    const [, id, name, goPath, affiliateUrl] = match
    if (!goPath.startsWith('/go/')) {
      throw new Error(`Invalid goPath for ${id}: ${goPath}`)
    }
    if (!/^https?:\/\//i.test(affiliateUrl)) {
      throw new Error(`Invalid affiliateUrl for ${id}: ${affiliateUrl}`)
    }
    const slug = goPath.replace(/^\/go\//, '').replace(/\/+$/, '')
    if (!slug || slug.includes('/')) {
      throw new Error(`Invalid slug extracted from goPath: ${goPath}`)
    }
    providers.push({ id, name, goPath, slug, affiliateUrl })
  }

  return providers
}

const source = fs.readFileSync(AFFILIATES_FILE, 'utf8')
const providers = parseProviders(source)

if (providers.length === 0) {
  console.error('[prebuild] No providers parsed from docs/data/affiliates.ts')
  process.exit(1)
}

fs.rmSync(GO_PUBLIC_DIR, { recursive: true, force: true })

for (const provider of providers) {
  const targetDir = path.join(GO_PUBLIC_DIR, provider.slug)
  fs.mkdirSync(targetDir, { recursive: true })

  const safeUrlAttr = escapeHtmlAttr(provider.affiliateUrl)
  const safeName = escapeHtmlText(provider.name)
  const safeUrlJs = JSON.stringify(provider.affiliateUrl)

  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="robots" content="noindex, nofollow" />
  <meta http-equiv="refresh" content="0;url=${safeUrlAttr}" />
  <title>正在前往 ${safeName} 官方页面...</title>
  <script>window.location.replace(${safeUrlJs});</script>
</head>
<body data-pagefind-ignore="all" style="font-family:system-ui,-apple-system,sans-serif;padding:48px 20px;text-align:center;color:#0f172a;background:#f8fafc;">
  <p>正在跳转至 <strong>${safeName}</strong> 官方注册/选购页，请稍候...</p>
  <p><a href="${safeUrlAttr}" rel="nofollow noopener noreferrer">若未自动跳转，请点击此处前往</a></p>
</body>
</html>
`

  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8')
}

console.log(`[prebuild] Generated ${providers.length} static /go/<slug>/index.html redirect pages in docs/public/go/`)
