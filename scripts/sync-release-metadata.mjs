#!/usr/bin/env node
/**
 * Keep apps/web/public/version.json in sync with a real GitHub Release.
 *
 * Modes:
 *   (default)         sync version.json from a newer real GitHub Release (or correct
 *                     an unpublished current version); never downgrades a real release
 *   --check           local schema/link check only (no network)
 *   --verify-remote   independently verify the current version.json points at a real,
 *                     non-draft GitHub Release with all expected assets + checksums
 *   --dry-run         print the synced metadata without writing
 *
 * Repository defaults to the generated product-copy config release_repository and
 * can be overridden with --repo or RELEASE_REPOSITORY. API base can be overridden
 * with --api-base or PXELAB_GITHUB_API_BASE (used by fixture tests).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const scriptRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function parseArgs(argv) {
  const out = {
    check: false,
    verifyRemote: false,
    dryRun: false,
    tag: '',
    repo: process.env.RELEASE_REPOSITORY || '',
    fromReleaseFile: '',
    output: '',
    root: '',
    apiBase: process.env.PXELAB_GITHUB_API_BASE || 'https://api.github.com',
  }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--check') out.check = true
    else if (a === '--verify-remote') out.verifyRemote = true
    else if (a === '--dry-run') out.dryRun = true
    else if (a === '--tag' && argv[i + 1]) out.tag = argv[++i]
    else if (a === '--repo' && argv[i + 1]) out.repo = argv[++i]
    else if (a === '--from-release-file' && argv[i + 1]) out.fromReleaseFile = argv[++i]
    else if (a === '--output' && argv[i + 1]) out.output = argv[++i]
    else if (a === '--root' && argv[i + 1]) out.root = argv[++i]
    else if (a === '--api-base' && argv[i + 1]) out.apiBase = argv[++i]
    else throw new Error(`unknown argument: ${a}`)
  }
  return out
}

const semverRe = /^(\d+)\.(\d+)\.(\d+)$/
const repoRe = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/
const tagRe = /^v(\d+\.\d+\.\d+)$/
const sha256Re = /^[0-9a-fA-F]{64}$/

function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
}

function compareSemver(a, b) {
  const pa = a.match(semverRe)
  const pb = b.match(semverRe)
  if (!pa || !pb) throw new Error(`invalid semver comparison: ${a} vs ${b}`)
  for (let i = 1; i <= 3; i++) {
    const d = Number(pa[i]) - Number(pb[i])
    if (d !== 0) return d
  }
  return 0
}

function expectedUrls(repo, version) {
  const tag = `v${version}`
  const tagUrl = `https://github.com/${repo}/releases/tag/${tag}`
  return {
    release_notes_url: tagUrl,
    download_url: tagUrl,
    checksums_url: `https://github.com/${repo}/releases/download/${tag}/pxelab_${version}_checksums.txt`,
  }
}

function expectedAssetNames(version) {
  return [
    `pxelab_${version}_linux_amd64.tar.gz`,
    `pxelab_${version}_windows_amd64.zip`,
    `pxelab_${version}_darwin_amd64.tar.gz`,
    `pxelab_${version}_darwin_arm64.tar.gz`,
    `pxelab_${version}_checksums.txt`,
  ]
}

function validateVersionJson(meta) {
  for (const key of ['latest_version', 'release_date', 'release_notes_url', 'download_url', 'checksums_url', 'min_upgrade_version']) {
    if (typeof meta?.[key] !== 'string') throw new Error(`version.json missing string field: ${key}`)
  }
  if (!semverRe.test(meta.latest_version)) throw new Error(`invalid latest_version: ${meta.latest_version}`)
  if (!meta.release_date.endsWith('Z') || Number.isNaN(Date.parse(meta.release_date))) {
    throw new Error(`invalid release_date: ${meta.release_date}`)
  }
}

function validateLocalLinks(meta, repo) {
  validateVersionJson(meta)
  if (!repoRe.test(repo)) throw new Error(`invalid repository: ${repo}`)
  const urls = expectedUrls(repo, meta.latest_version)
  for (const key of Object.keys(urls)) {
    if (meta[key] !== urls[key]) {
      throw new Error(`${key} ${meta[key]} does not match ${urls[key]} for release repository ${repo}`)
    }
  }
}

function validateReleaseObject(release, repo, expectedVersion = '') {
  if (!release || typeof release !== 'object') throw new Error('release response is not an object')
  const tagName = release.tag_name
  const tagMatch = typeof tagName === 'string' ? tagName.match(tagRe) : null
  if (!tagMatch) throw new Error(`release tag_name must be vX.Y.Z, got ${tagName}`)
  const version = tagMatch[1]
  if (expectedVersion && version !== expectedVersion) {
    throw new Error(`release ${tagName} does not match expected v${expectedVersion}`)
  }
  if (release.draft) throw new Error(`release ${tagName} is a draft`)
  if (typeof release.published_at !== 'string' || !release.published_at.endsWith('Z') || Number.isNaN(Date.parse(release.published_at))) {
    throw new Error(`release ${tagName} missing valid published_at UTC timestamp`)
  }
  const assets = Array.isArray(release.assets) ? release.assets : []
  const names = expectedAssetNames(version)
  const missing = names.filter(name => !assets.some(a => a && a.name === name))
  if (missing.length) {
    throw new Error(`release ${tagName} missing expected assets: ${missing.join(', ')}`)
  }
  return { version, tag: tagName, assets }
}

function renderFromRelease(release, repo, minUpgradeVersion = '') {
  const { version } = validateReleaseObject(release, repo)
  const urls = expectedUrls(repo, version)
  return {
    latest_version: version,
    release_date: release.published_at,
    release_notes_url: urls.release_notes_url,
    download_url: urls.download_url,
    checksums_url: urls.checksums_url,
    min_upgrade_version: minUpgradeVersion || '',
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function fetchErrorMessage(err, url) {
  const cause = err?.cause ? ` (${err.cause.code || err.cause.message || String(err.cause)})` : ''
  return `${err?.message || 'fetch failed'}${cause} for ${url}`
}

async function fetchWithRetry(url, options = {}, attempts = 3) {
  let lastErr
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { ...options, signal: AbortSignal.timeout(30000) })
      if ((res.status === 429 || res.status >= 500) && i < attempts - 1) {
        try { await res.body?.cancel() } catch { /* ignore */ }
        await sleep(500 * (i + 1))
        continue
      }
      return res
    } catch (err) {
      lastErr = err
      if (i < attempts - 1) await sleep(500 * (i + 1))
    }
  }
  throw new Error(fetchErrorMessage(lastErr, url))
}

async function fetchJson(url) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'pxelab-website-release-sync',
  }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const res = await fetchWithRetry(url, { headers, redirect: 'follow' })
  if (!res.ok) {
    try { await res.body?.cancel() } catch { /* ignore */ }
    const err = new Error(`GitHub API ${res.status} for ${url}`)
    err.status = res.status
    err.url = url
    throw err
  }
  return res.json()
}

async function fetchRelease(repo, tag, apiBase) {
  const base = apiBase.replace(/\/$/, '')
  const endpoint = tag
    ? `${base}/repos/${repo}/releases/tags/${tag}`
    : `${base}/repos/${repo}/releases/latest`
  return fetchJson(endpoint)
}

async function fetchReleaseIfExists(repo, tag, apiBase) {
  try {
    return await fetchRelease(repo, tag, apiBase)
  } catch (err) {
    if (err && err.status === 404) return null
    throw err
  }
}

function assetDownloadUrl(release, repo, version, name) {
  const asset = (release.assets || []).find(a => a && a.name === name)
  if (asset && typeof asset.browser_download_url === 'string' && asset.browser_download_url) {
    return asset.browser_download_url
  }
  return `https://github.com/${repo}/releases/download/v${version}/${name}`
}

async function probeAssetDownload(url) {
  const res = await fetchWithRetry(url, {
    method: 'GET',
    headers: { Range: 'bytes=0-0', 'User-Agent': 'pxelab-website-release-sync' },
    redirect: 'follow',
  })
  if (!res.ok) {
    try { await res.body?.cancel() } catch { /* ignore */ }
    const err = new Error(`asset not reachable (HTTP ${res.status}): ${url}`)
    err.status = res.status
    throw err
  }
  try { await res.body?.cancel() } catch { /* ignore cancel errors */ }
}

function parseChecksums(text) {
  const map = new Map()
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim()
    if (!line) continue
    const m = line.match(/^([0-9a-fA-F]{64})\s+\*?(.+)$/)
    if (!m) throw new Error(`invalid checksums line: ${line}`)
    const name = m[2].trim()
    if (!sha256Re.test(m[1])) throw new Error(`invalid sha256 for ${name}`)
    if (map.has(name)) throw new Error(`duplicate checksums entry for ${name}`)
    map.set(name, m[1].toLowerCase())
  }
  return map
}

async function verifyRemoteRelease(meta, repo, apiBase) {
  validateLocalLinks(meta, repo)
  const version = meta.latest_version
  const release = await fetchRelease(repo, `v${version}`, apiBase)
  const checked = validateReleaseObject(release, repo, version)
  if (release.published_at !== meta.release_date) {
    throw new Error(`release published_at ${release.published_at} != version.json release_date ${meta.release_date}`)
  }
  const names = expectedAssetNames(checked.version)
  for (const name of names) {
    const url = assetDownloadUrl(release, repo, version, name)
    await probeAssetDownload(url)
  }
  const checksumsName = `pxelab_${version}_checksums.txt`
  const checksumsUrl = assetDownloadUrl(release, repo, version, checksumsName)
  const res = await fetchWithRetry(checksumsUrl, {
    headers: { 'User-Agent': 'pxelab-website-release-sync' },
    redirect: 'follow',
  })
  if (!res.ok) {
    try { await res.body?.cancel() } catch { /* ignore */ }
    throw new Error(`checksums asset not reachable (HTTP ${res.status}): ${checksumsUrl}`)
  }
  const checksums = parseChecksums(await res.text())
  const archiveNames = names.filter(n => n !== checksumsName)
  for (const name of archiveNames) {
    if (!checksums.has(name)) throw new Error(`checksums file missing sha256 for ${name}`)
  }
  return { version, assets: names.length }
}

async function loadProductCopy(productCopyPath) {
  try {
    return (await import(`${pathToFileURL(productCopyPath).href}?t=${Date.now()}`)).productCopy
  } catch (err) {
    throw new Error(`cannot import ${productCopyPath}: ${err.message}`)
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const rootDir = args.root ? path.resolve(args.root) : scriptRoot
  const output = args.output
    ? path.resolve(args.output)
    : path.join(rootDir, 'apps/web/public/version.json')
  const productCopyPath = path.join(rootDir, 'apps/web/src/data/product-copy.js')
  const productCopy = await loadProductCopy(productCopyPath)
  const repo = args.repo || productCopy?.config?.release_repository || 'PxeLab/pxelab'

  if (args.check) {
    const meta = readJson(output)
    validateLocalLinks(meta, repo)
    console.log(`version.json local check OK: v${meta.latest_version} (${meta.release_date}) in ${repo} [remote not checked]`)
    return
  }

  if (args.verifyRemote) {
    const meta = readJson(output)
    const result = await verifyRemoteRelease(meta, repo, args.apiBase)
    console.log(`remote verification OK: v${result.version} in ${repo} (${result.assets} assets + checksums verified)`)
    return
  }

  const existing = readJson(output)
  validateVersionJson(existing)
  const existingMinUpgrade = existing.min_upgrade_version || ''
  let targetRelease

  if (args.tag) {
    if (!tagRe.test(args.tag)) throw new Error(`--tag must be vX.Y.Z, got ${args.tag}`)
    targetRelease = await fetchRelease(repo, args.tag, args.apiBase)
  } else if (args.fromReleaseFile) {
    targetRelease = readJson(args.fromReleaseFile)
  } else {
    const latest = await fetchRelease(repo, '', args.apiBase)
    const latestInfo = validateReleaseObject(latest, repo)
    const currentVersion = existing.latest_version
    let currentExists = false
    if (semverRe.test(currentVersion)) {
      const currentRelease = await fetchReleaseIfExists(repo, `v${currentVersion}`, args.apiBase)
      currentExists = !!currentRelease
    }
    if (currentExists && compareSemver(latestInfo.version, currentVersion) <= 0) {
      console.log(`no update: remote v${latestInfo.version} <= current v${currentVersion} (current release exists)`)
      return
    }
    if (!currentExists) {
      console.log(`current v${currentVersion} is not published in ${repo}; correcting metadata to latest v${latestInfo.version}`)
    }
    targetRelease = latest
  }

  const next = renderFromRelease(targetRelease, repo, existingMinUpgrade)
  const rendered = JSON.stringify(next, null, 2) + '\n'
  if (args.dryRun) {
    console.log(rendered)
    return
  }
  const current = readFileSync(output, 'utf8')
  if (current === rendered) {
    console.log(`version.json unchanged: v${next.latest_version}`)
    return
  }
  mkdirSync(path.dirname(output), { recursive: true })
  writeFileSync(output, rendered, 'utf8')
  console.log(`updated version.json: v${next.latest_version} (${next.release_date})`)
}

main().catch((err) => {
  console.error(`sync-release-metadata: ${err.message}`)
  process.exitCode = 1
})
