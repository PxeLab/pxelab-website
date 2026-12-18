#!/usr/bin/env node
// Deterministic local content guard for the website (no network required).
// Remote Release existence is checked separately by:
//   node scripts/sync-release-metadata.mjs --verify-remote
import { readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const scriptRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const argv = process.argv.slice(2)
let rootArg = ''
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--root' && argv[i + 1]) rootArg = argv[++i]
  else throw new Error(`unknown argument: ${argv[i]}`)
}
const root = rootArg ? path.resolve(rootArg) : scriptRoot
const failures = []
const fail = (msg) => failures.push(msg)

const repoRe = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/
const semverRe = /^(\d+)\.(\d+)\.(\d+)$/

const productCopyPath = path.join(root, 'apps/web/src/data/product-copy.js')
let productCopy = null
if (!existsSync(productCopyPath)) {
  fail('missing generated apps/web/src/data/product-copy.js')
} else {
  const raw = readFileSync(productCopyPath, 'utf8')
  if (!raw.includes('GENERATED FILE') || !raw.includes('contentRevision')) fail('product-copy.js is missing generated marker/revision')
  try {
    productCopy = (await import(`${pathToFileURL(productCopyPath).href}?t=${Date.now()}`)).productCopy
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
    if (!repoRe.test(productCopy.config?.release_repository || '')) {
      fail(`invalid release_repository in product-copy config: ${productCopy.config?.release_repository}`)
    }
    if (!repoRe.test(productCopy.config?.source_repository || '')) {
      fail(`invalid source_repository in product-copy config: ${productCopy.config?.source_repository}`)
    }
  }
}

const releaseRepo = productCopy?.config?.release_repository || ''
const versionPath = path.join(root, 'apps/web/public/version.json')
if (!existsSync(versionPath)) fail('missing apps/web/public/version.json')
else {
  const raw = readFileSync(versionPath, 'utf8')
  let version = null
  try {
    version = JSON.parse(raw.replace(/^\uFEFF/, ''))
  } catch (err) {
    fail(`invalid version.json: ${err.message}`)
  }
  if (version) {
    for (const key of ['latest_version', 'release_date', 'release_notes_url', 'download_url', 'checksums_url', 'min_upgrade_version']) {
      if (typeof version[key] !== 'string') fail(`version.json missing string field: ${key}`)
    }
    if (!semverRe.test(version.latest_version || '')) fail(`invalid latest_version: ${version.latest_version}`)
    if (!String(version.release_date || '').endsWith('Z') || Number.isNaN(Date.parse(version.release_date))) {
      fail(`invalid release_date: ${version.release_date}`)
    }
    if (repoRe.test(releaseRepo)) {
      const tag = `v${version.latest_version}`
      const expected = {
        release_notes_url: `https://github.com/${releaseRepo}/releases/tag/${tag}`,
        download_url: `https://github.com/${releaseRepo}/releases/tag/${tag}`,
        checksums_url: `https://github.com/${releaseRepo}/releases/download/${tag}/pxelab_${version.latest_version}_checksums.txt`,
      }
      for (const [key, val] of Object.entries(expected)) {
        if (version[key] !== val) fail(`version.json ${key} should be ${val} for configured release repository ${releaseRepo}, got ${version[key]}`)
      }
    }
  }
}

const requiredAssets = [
  'apps/web/public/og.png',
  'apps/web/public/images/install-wizard.png',
  'docs/public/screenshots/dashboard.png',
]
for (const rel of requiredAssets) {
  if (!existsSync(path.join(root, rel))) fail(`missing required asset: ${rel}`)
}

const i18nPath = path.join(root, 'apps/web/src/scripts/i18n.js')
if (!existsSync(i18nPath)) fail('missing apps/web/src/scripts/i18n.js')
else {
  const raw = readFileSync(i18nPath, 'utf8')
  if (raw.includes('\r')) fail('i18n.js must use LF line endings only')
  if (raw.includes('\uFFFD')) fail('i18n.js contains invalid replacement characters')
  if (!raw.includes('在 GitHub 上 Star')) fail('i18n.js missing restored zh cta_github translation')
  if (/\bsite_title\s*:/.test(raw) || /\bhero_badge\s*:/.test(raw) || /\bhero_subtitle\s*:/.test(raw)) {
    fail('i18n.js base fallbacks must not duplicate site_title/hero_badge/hero_subtitle (provided by product snapshot)')
  }
}

const hero = readFileSync(path.join(root, 'apps/web/src/components/Hero.astro'), 'utf8')
const quickStart = readFileSync(path.join(root, 'apps/web/src/components/QuickStart.astro'), 'utf8')
const proof = readFileSync(path.join(root, 'apps/web/src/components/Proof.astro'), 'utf8')
if (!hero.includes('../data/release-meta.js') || !hero.includes('../../public/version.json')) {
  fail('Hero.astro must render release links from public/version.json via release-meta.js')
}
if (!hero.includes('/images/install-wizard.png') || !hero.includes('data-i18n-alt="hero_shot_alt"')) {
  fail('Hero.astro must include the real install-wizard screenshot with localized alt text')
}
if (hero.includes('productRelease') || quickStart.includes('productRelease')) {
  fail('Hero/QuickStart must not read productRelease from the narrative snapshot')
}
if (!quickStart.includes('../../public/version.json') || !quickStart.includes('rel.assets.linux_amd64')) {
  fail('QuickStart.astro must build download links from public/version.json')
}
if (!proof.includes('docs/acceptance/2026-12-16-hardware-acceptance-matrix.md')) {
  fail('Proof.astro must link to the actual hardware acceptance evidence')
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

const layoutPath = path.join(root, 'apps/web/src/layouts/Layout.astro')
if (!existsSync(layoutPath)) fail('missing apps/web/src/layouts/Layout.astro')
else if (!readFileSync(layoutPath, 'utf8').includes('/og.png')) fail('Layout.astro should reference /og.png')

const syncWorkflowPath = path.join(root, '.github/workflows/sync-release-metadata.yml')
if (existsSync(syncWorkflowPath) && /^\s*RELEASE_REPOSITORY\s*:/m.test(readFileSync(syncWorkflowPath, 'utf8'))) {
  fail('sync-release-metadata.yml must not hardcode RELEASE_REPOSITORY; scripts read the generated product-copy config')
}
const buildScriptPath = path.join(root, 'scripts/build.mjs')
if (existsSync(buildScriptPath)) {
  const buildScript = readFileSync(buildScriptPath, 'utf8')
  if (!buildScript.includes('CF_PAGES') || !buildScript.includes('--verify-remote')) {
    fail('scripts/build.mjs must run --verify-remote on direct Cloudflare Pages builds (CF_PAGES*)')
  }
}

if (failures.length) {
  console.error('Website content check failed:')
  for (const f of failures) console.error(' - ' + f)
  process.exit(1)
}
console.log('Website content check OK')
