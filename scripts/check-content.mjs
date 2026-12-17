#!/usr/bin/env node
// Deterministic content guard for the website (no network required).
import { readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const failures = []
const fail = (msg) => failures.push(msg)

const productCopyPath = path.join(root, 'apps/web/src/data/product-copy.js')
if (!existsSync(productCopyPath)) {
  fail('missing generated apps/web/src/data/product-copy.js')
} else {
  const raw = readFileSync(productCopyPath, 'utf8')
  if (!raw.includes('GENERATED FILE') || !raw.includes('contentRevision')) fail('product-copy.js is missing generated marker/revision')
  let productCopy
  try {
    productCopy = (await import(pathToFileURL(productCopyPath).href)).productCopy
  } catch (err) {
    fail(`product-copy.js cannot be imported: ${err.message}`)
  }
  if (productCopy) {
    const zh = productCopy.translations?.['zh']
    const en = productCopy.translations?.en
    if (!zh || !en) fail('product-copy.js missing zh/en translations')
    else {
      const z = Object.keys(zh).sort().join('\n')
      const e = Object.keys(en).sort().join('\n')
      if (z !== e) fail('product-copy.js zh/en translation key mismatch')
      for (const lang of ['zh', 'en']) {
        for (const [k, v] of Object.entries(productCopy.translations[lang])) {
          if (typeof v !== 'string' || !v.trim()) fail(`empty product translation: ${lang}.${k}`)
        }
      }
    }
    if (productCopy.release?.version !== productCopy.config?.release_version) fail('release version mismatch in product-copy.js')
    if (productCopy.config?.release_repository !== 'PxeLab/pxelab') fail('release_repository must configure PxeLab/pxelab')
  }
}

const versionPath = path.join(root, 'apps/web/public/version.json')
if (!existsSync(versionPath)) fail('missing apps/web/public/version.json')
else {
  const version = JSON.parse(readFileSync(versionPath, 'utf8'))
  const productCopy = await import(pathToFileURL(productCopyPath).href).then(m => m.productCopy).catch(() => null)
  if (productCopy && version.latest_version !== productCopy.config.release_version) {
    fail(`version.json ${version.latest_version} != generated release version ${productCopy.config.release_version}`)
  }
  const repo = productCopy?.config?.release_repository || 'PxeLab/pxelab'
  const tag = `v${version.latest_version}`
  const expected = {
    release_notes_url: `https://github.com/${repo}/releases/tag/${tag}`,
    download_url: `https://github.com/${repo}/releases/tag/${tag}`,
    checksums_url: `https://github.com/${repo}/releases/download/${tag}/pxelab_${version.latest_version}_checksums.txt`,
  }
  for (const [key, val] of Object.entries(expected)) {
    if (version[key] !== val) fail(`version.json ${key} should be ${val}, got ${version[key]}`)
  }
}

for (const rel of ['apps/web/public/og.png', 'docs/public/screenshots/dashboard.png']) {
  if (!existsSync(path.join(root, rel))) fail(`missing required asset: ${rel}`)
}

const forbidden = [
  ['apps/web/src/scripts/i18n.js', '一体化 PXE 网络引导服务器'],
  ['apps/web/src/scripts/i18n.js', 'PXE in minutes'],
  ['apps/web/src/scripts/i18n.js', 'Every architecture, every firmware'],
  ['docs/release-notes.md', '0.4.0-dev'],
  ['docs/en/release-notes.md', '0.4.0-dev'],
  ['docs/getting-started.md', 'v0.1.0'],
  ['docs/en/getting-started.md', 'v0.1.0'],
]
for (const [rel, needle] of forbidden) {
  const file = path.join(root, rel)
  if (!existsSync(file)) continue
  if (readFileSync(file, 'utf8').includes(needle)) fail(`${rel} still contains stale text: ${needle}`)
}

const layout = readFileSync(path.join(root, 'apps/web/src/layouts/Layout.astro'), 'utf8')
if (!layout.includes('/og.png')) fail('Layout.astro should reference /og.png')

if (failures.length) {
  console.error('Website content check failed:')
  for (const f of failures) console.error(' - ' + f)
  process.exit(1)
}
console.log('Website content check OK')
