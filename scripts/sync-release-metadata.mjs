#!/usr/bin/env node
/**
 * Keep apps/web/public/version.json in sync with a real GitHub Release.
 *
 * Never deploys: in workflows it only opens a metadata PR.
 * Repository defaults to PxeLab/pxelab and can be overridden with --repo or
 * RELEASE_REPOSITORY. Current release links all target the same repository.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const defaultOutput = path.join(root, 'apps/web/public/version.json')
const productCopyPath = path.join(root, 'apps/web/src/data/product-copy.js')

function parseArgs(argv) {
  const out = { check: false, dryRun: false, tag: '', repo: process.env.RELEASE_REPOSITORY || '', fromReleaseFile: '', output: defaultOutput }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--check') out.check = true
    else if (a === '--dry-run') out.dryRun = true
    else if (a === '--tag' && argv[i + 1]) out.tag = argv[++i]
    else if (a === '--repo' && argv[i + 1]) out.repo = argv[++i]
    else if (a === '--from-release-file' && argv[i + 1]) out.fromReleaseFile = argv[++i]
    else if (a === '--output' && argv[i + 1]) out.output = path.resolve(argv[++i])
    else throw new Error(`unknown argument: ${a}`)
  }
  return out
}

const semverRe = /^(\d+)\.(\d+)\.(\d+)$/
const repoRe = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/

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

function validateVersionJson(meta, repo, productCopy) {
  for (const key of ['latest_version', 'release_date', 'release_notes_url', 'download_url', 'checksums_url', 'min_upgrade_version']) {
    if (typeof meta[key] !== 'string') throw new Error(`version.json missing string field: ${key}`)
  }
  if (!semverRe.test(meta.latest_version)) throw new Error(`invalid latest_version: ${meta.latest_version}`)
  if (!meta.release_date.endsWith('Z') || Number.isNaN(Date.parse(meta.release_date))) {
    throw new Error(`invalid release_date: ${meta.release_date}`)
  }
  if (!repoRe.test(repo)) throw new Error(`invalid repository: ${repo}`)
  const urls = expectedUrls(repo, meta.latest_version)
  for (const key of Object.keys(urls)) {
    if (meta[key] !== urls[key]) throw new Error(`${key} ${meta[key]} does not match ${urls[key]}`)
  }
  if (productCopy?.config?.release_version && productCopy.config.release_version !== meta.latest_version) {
    throw new Error(`version.json ${meta.latest_version} != product-copy release_version ${productCopy.config.release_version}`)
  }
  if (productCopy?.config?.release_repository && productCopy.config.release_repository !== repo) {
    throw new Error(`release repository ${repo} != product-copy release_repository ${productCopy.config.release_repository}`)
  }
}

function renderFromRelease(release, repo) {
  const tagName = release.tag_name
  if (typeof tagName !== 'string' || !tagName.startsWith('v')) throw new Error(`release tag_name must start with v: ${tagName}`)
  const version = tagName.slice(1)
  if (!semverRe.test(version)) throw new Error(`unsupported release tag: ${tagName}`)
  if (release.draft) throw new Error(`release ${tagName} is a draft`)
  if (!release.published_at || !release.published_at.endsWith('Z')) throw new Error('release missing published_at UTC timestamp')
  const checksumsName = `pxelab_${version}_checksums.txt`
  if (Array.isArray(release.assets) && release.assets.length > 0 && !release.assets.some(a => a.name === checksumsName)) {
    throw new Error(`release ${tagName} missing asset ${checksumsName}`)
  }
  const urls = expectedUrls(repo, version)
  return {
    latest_version: version,
    release_date: release.published_at,
    release_notes_url: urls.release_notes_url,
    download_url: urls.download_url,
    checksums_url: urls.checksums_url,
    min_upgrade_version: '',
  }
}

async function fetchRelease(repo, tag) {
  const endpoint = tag
    ? `https://api.github.com/repos/${repo}/releases/tags/${tag}`
    : `https://api.github.com/repos/${repo}/releases/latest`
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'pxelab-website-release-sync',
  }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const res = await fetch(endpoint, { headers })
  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${endpoint}: ${await res.text()}`)
  return res.json()
}

async function loadProductCopy() {
  try {
    return (await import(`${pathToFileURL(productCopyPath).href}?t=${Date.now()}`)).productCopy
  } catch (err) {
    throw new Error(`cannot import ${productCopyPath}: ${err.message}`)
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const productCopy = await loadProductCopy()
  const repo = args.repo || productCopy?.config?.release_repository || 'PxeLab/pxelab'

  if (args.check) {
    const meta = readJson(args.output)
    validateVersionJson(meta, repo, productCopy)
    console.log(`version.json check OK: v${meta.latest_version} (${meta.release_date}) in ${repo}`)
    return
  }

  const existing = readJson(args.output)
  const release = args.fromReleaseFile
    ? readJson(args.fromReleaseFile)
    : await fetchRelease(repo, args.tag)
  const next = renderFromRelease(release, repo)

  if (!args.tag && existing?.latest_version && semverRe.test(existing.latest_version)) {
    if (compareSemver(next.latest_version, existing.latest_version) <= 0) {
      console.log(`no update: remote v${next.latest_version} <= current v${existing.latest_version}`)
      return
    }
  }

  const rendered = JSON.stringify(next, null, 2) + '\n'
  if (args.check || args.dryRun) {
    if (args.dryRun) console.log(rendered)
    return
  }
  mkdirSync(path.dirname(args.output), { recursive: true })
  const current = readFileSync(args.output, 'utf8')
  if (current === rendered) {
    console.log(`version.json unchanged: v${next.latest_version}`)
    return
  }
  writeFileSync(args.output, rendered, 'utf8')
  console.log(`updated version.json: v${next.latest_version} (${next.release_date})`)
}

main().catch((err) => {
  console.error(`sync-release-metadata: ${err.message}`)
  process.exit(1)
})
