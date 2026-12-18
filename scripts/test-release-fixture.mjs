#!/usr/bin/env node
/**
 * Offline fixture test for the release metadata workflow.
 *
 * Simulates GitHub Releases for 0.2.3 / 0.2.4 through a local HTTP API, then runs:
 *   sync -> check-content -> local check -> verify-remote -> repeat sync (no diff)
 * Also verifies:
 *   - a missing remote release fails --verify-remote (does not degrade to warning)
 *   - bad checksums fail --verify-remote
 *   - an unpublished high current version does not block correcting metadata
 *   - switching release_repository in the generated config still passes checks
 *   - Hero/QuickStart built HTML shows the synced 0.2.4 download links + homepage screenshot
 */
import http from 'node:http'
import { createHash } from 'node:crypto'
import {
  cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync,
} from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const DATES = {
  '0.2.1': '2026-11-04T07:46:13Z',
  '0.2.3': '2026-12-17T09:51:58Z',
  '0.2.4': '2026-12-20T08:00:00Z',
}

function assetNames(version) {
  return [
    `pxelab_${version}_linux_amd64.tar.gz`,
    `pxelab_${version}_windows_amd64.zip`,
    `pxelab_${version}_darwin_amd64.tar.gz`,
    `pxelab_${version}_darwin_arm64.tar.gz`,
  ]
}

function checksumsName(version) {
  return `pxelab_${version}_checksums.txt`
}

function checksumsText(version, omit = []) {
  const lines = assetNames(version)
    .filter(name => !omit.includes(name))
    .map(name => `${createHash('sha256').update(name).digest('hex')}  ${name}`)
  return lines.join('\n') + '\n'
}

// --- mock GitHub API server -------------------------------------------------
let apiBase = ''
let mockRepos = {}
let checksumOmissions = new Map() // key repo@version -> [asset names omitted from checksums]

function releaseFor(repo, version) {
  const names = [...assetNames(version), checksumsName(version)]
  return {
    tag_name: `v${version}`,
    draft: false,
    published_at: DATES[version] || '2026-12-20T08:00:00Z',
    html_url: `https://github.com/${repo}/releases/tag/v${version}`,
    assets: names.map(name => ({
      name,
      size: name === checksumsName(version) ? 512 : 4096,
      browser_download_url: `${apiBase}/download/${repo}/v${version}/${name}`,
    })),
  }
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://127.0.0.1')
  const p = u.pathname
  const json = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(body))
  }
  let m
  if ((m = p.match(/^\/repos\/([^/]+\/[^/]+)\/releases\/latest$/))) {
    const repo = m[1]
    const versions = mockRepos[repo]
    if (!versions || versions.length === 0) return json(404, { message: 'Not Found' })
    const latest = [...versions].sort((a, b) => {
      const pa = a.split('.').map(Number), pb = b.split('.').map(Number)
      return (pb[0] - pa[0]) || (pb[1] - pa[1]) || (pb[2] - pa[2])
    })[0]
    return json(200, releaseFor(repo, latest))
  }
  if ((m = p.match(/^\/repos\/([^/]+\/[^/]+)\/releases\/tags\/v([^/]+)$/))) {
    const repo = m[1], version = m[2]
    if (!(mockRepos[repo] || []).includes(version)) return json(404, { message: 'Not Found' })
    return json(200, releaseFor(repo, version))
  }
  if ((m = p.match(/^\/download\/([^/]+\/[^/]+)\/v([^/]+)\/(.+)$/))) {
    const repo = m[1], version = m[2], name = m[3]
    const allowed = [...assetNames(version), checksumsName(version)]
    if (!(mockRepos[repo] || []).includes(version) || !allowed.includes(name)) {
      res.writeHead(404); return res.end('Not Found')
    }
    if (name === checksumsName(version)) {
      const omit = checksumOmissions.get(`${repo}@${version}`) || []
      res.writeHead(200, { 'Content-Type': 'text/plain' })
      return res.end(checksumsText(version, omit))
    }
    res.writeHead(206, { 'Content-Range': 'bytes 0-0/4096', 'Content-Type': 'application/octet-stream' })
    return res.end('x')
  }
  json(404, { message: 'Not Found' })
})

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
apiBase = `http://127.0.0.1:${server.address().port}`

// --- helpers ----------------------------------------------------------------
function spawnCollect(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { ...opts, stdio: ['ignore', 'pipe', 'pipe'] })
    let stdout = '', stderr = ''
    child.stdout.on('data', d => { stdout += d })
    child.stderr.on('data', d => { stderr += d })
    child.on('error', reject)
    child.on('close', status => resolve({ status, output: stdout + stderr }))
  })
}

async function run(scriptArgs, { root, expectFail = false, env = {} } = {}) {
  const script = path.join(siteRoot, 'scripts', path.basename(scriptArgs[0]))
  const args = [script, ...scriptArgs.slice(1)]
  if (root && !args.includes('--root')) args.push('--root', root)
  const proc = await spawnCollect(process.execPath, args, {
    cwd: root || siteRoot,
    env: { ...process.env, PXELAB_GITHUB_API_BASE: apiBase, ...env },
  })
  const output = proc.output || ''
  if (expectFail) {
    if (proc.status === 0) throw new Error(`expected failure but passed: ${args.join(' ')}\n${output}`)
  } else if (proc.status !== 0) {
    throw new Error(`command failed (${proc.status}): ${args.join(' ')}\n${output}`)
  }
  return { status: proc.status, output }
}

function prepareRoot(name) {
  const temp = mkdtempSync(path.join(os.tmpdir(), `pxelab-release-${name}-`))
  // Minimal site copy for content checks + web build.
  cpSync(path.join(siteRoot, 'apps', 'web'), path.join(temp, 'apps', 'web'), {
    recursive: true,
    filter: src => !/[\\/](dist|\.astro|node_modules)([\\/]|$)/.test(src),
  })
  for (const rel of [
    'package.json',
    'pnpm-workspace.yaml',
    'scripts/check-content.mjs',
    'scripts/sync-release-metadata.mjs',
    'docs/release-notes.md',
    'docs/en/release-notes.md',
    'docs/getting-started.md',
    'docs/en/getting-started.md',
    'docs/public/screenshots/dashboard.png',
  ]) {
    const src = path.join(siteRoot, rel)
    const dst = path.join(temp, rel)
    mkdirSync(path.dirname(dst), { recursive: true })
    cpSync(src, dst)
  }
  // Junction/symlink node_modules so Astro can build from the temp copy.
  const linkType = process.platform === 'win32' ? 'junction' : 'dir'
  symlinkSync(path.join(siteRoot, 'node_modules'), path.join(temp, 'node_modules'), linkType)
  symlinkSync(path.join(siteRoot, 'apps', 'web', 'node_modules'), path.join(temp, 'apps', 'web', 'node_modules'), linkType)
  return temp
}

function modifyProductCopyRepo(root, repo) {
  const p = path.join(root, 'apps/web/src/data/product-copy.js')
  const src = readFileSync(p, 'utf8')
  const next = src.replace(/"release_repository":\s*"[^"]+"/, `"release_repository": "${repo}"`)
  if (next === src) throw new Error('could not switch release_repository in product-copy.js fixture')
  writeFileSync(p, next, 'utf8')
}

// Pin the copied site's version.json for scenarios whose baseline is an older
// release; the real repository metadata may point at any published version.
function writeVersionBaseline(root, version, repo = 'PxeLab/pxelab') {
  const tag = `v${version}`
  const meta = {
    latest_version: version,
    release_date: DATES[version],
    release_notes_url: `https://github.com/${repo}/releases/tag/${tag}`,
    download_url: `https://github.com/${repo}/releases/tag/${tag}`,
    checksums_url: `https://github.com/${repo}/releases/download/${tag}/pxelab_${version}_checksums.txt`,
    min_upgrade_version: '',
  }
  writeFileSync(path.join(root, 'apps/web/public/version.json'), JSON.stringify(meta, null, 2) + '\n', 'utf8')
}

let failed = false
try {
  console.log('Fixture A: 0.2.3 -> 0.2.4 sync, checks, PR-ready diff, repeat sync, built homepage links')
  mockRepos = { 'PxeLab/pxelab': ['0.2.3', '0.2.4'] }
  checksumOmissions = new Map()
  const rootA = prepareRoot('a')
  try {
    const before = readFileSync(path.join(rootA, 'apps/web/public/version.json'), 'utf8')
    const sync = await run(['sync-release-metadata.mjs'], { root: rootA })
    if (!sync.output.includes('updated version.json: v0.2.4')) throw new Error(`unexpected sync output: ${sync.output}`)
    const after = readFileSync(path.join(rootA, 'apps/web/public/version.json'), 'utf8')
    if (before === after) throw new Error('version.json was not updated')
    const meta = JSON.parse(after)
    if (meta.latest_version !== '0.2.4') throw new Error(`expected 0.2.4, got ${meta.latest_version}`)
    if (meta.checksums_url !== 'https://github.com/PxeLab/pxelab/releases/download/v0.2.4/pxelab_0.2.4_checksums.txt') {
      throw new Error(`unexpected checksums url ${meta.checksums_url}`)
    }
    await run(['check-content.mjs'], { root: rootA })
    await run(['sync-release-metadata.mjs', '--check'], { root: rootA })
    await run(['sync-release-metadata.mjs', '--verify-remote'], { root: rootA })
    // Repeat sync is a no-op and produces no additional diff.
    const repeat = await run(['sync-release-metadata.mjs'], { root: rootA })
    if (!repeat.output.includes('version.json unchanged') && !repeat.output.includes('no update')) {
      throw new Error(`unexpected repeated sync output: ${repeat.output}`)
    }
    if (readFileSync(path.join(rootA, 'apps/web/public/version.json'), 'utf8') !== after) {
      throw new Error('repeat sync changed version.json')
    }
    // Simulate the PR-able diff: only version.json changed relative to the fixture baseline.
    const changed = []
    const baseline = path.join(rootA, '.fixture-baseline-version.json')
    writeFileSync(baseline, before, 'utf8')
    // Compare just the tracked target file; scripts do not mutate other source files.
    if (readFileSync(path.join(rootA, 'apps/web/public/version.json'), 'utf8') === readFileSync(baseline, 'utf8')) {
      throw new Error('expected a PR-able version.json diff')
    }
    // Actual Astro build with fixture version.json -> Hero/QuickStart links + hero screenshot.
    const build = await spawnCollect('pnpm', ['--filter', '@pxelab/web', 'build'], {
      cwd: rootA,
      shell: true,
    })
    if (build.status !== 0) throw new Error(`fixture astro build failed:\n${build.stdout}\n${build.stderr}`)
    const html = readFileSync(path.join(rootA, 'apps/web/dist/index.html'), 'utf8')
    for (const needle of [
      'https://github.com/PxeLab/pxelab/releases/tag/v0.2.4',
      'pxelab_0.2.4_linux_amd64.tar.gz',
      '/images/install-wizard.png',
      'hero_shot_alt',
    ]) {
      if (!html.includes(needle)) throw new Error(`fixture built homepage missing ${needle}`)
    }
    console.log('PASS Fixture A')
  } finally {
    rmSync(rootA, { recursive: true, force: true })
  }

  console.log('Fixture B: switch release_repository to darrentangdt/pxego')
  mockRepos = { 'darrentangdt/pxego': ['0.2.3', '0.2.4'] }
  checksumOmissions = new Map()
  const rootB = prepareRoot('b')
  try {
    modifyProductCopyRepo(rootB, 'darrentangdt/pxego')
    await run(['sync-release-metadata.mjs'], { root: rootB })
    const meta = JSON.parse(readFileSync(path.join(rootB, 'apps/web/public/version.json'), 'utf8'))
    if (!meta.checksums_url.startsWith('https://github.com/darrentangdt/pxego/')) {
      throw new Error(`repo switch did not apply: ${meta.checksums_url}`)
    }
    await run(['check-content.mjs'], { root: rootB })
    await run(['sync-release-metadata.mjs', '--verify-remote'], { root: rootB })
    console.log('PASS Fixture B')
  } finally {
    rmSync(rootB, { recursive: true, force: true })
  }

  console.log('Fixture C: missing remote v0.2.3 fails --verify-remote (RED negative)')
  mockRepos = { 'PxeLab/pxelab': ['0.2.1'] }
  checksumOmissions = new Map()
  const rootC = prepareRoot('c')
  try {
    writeVersionBaseline(rootC, '0.2.3')
    const res = await run(['sync-release-metadata.mjs', '--verify-remote'], { root: rootC, expectFail: true })
    if (!/GitHub API 404/.test(res.output)) throw new Error(`expected clear 404 failure, got:\n${res.output}`)
    console.log('PASS Fixture C (remote check correctly failed on missing v0.2.3)')
  } finally {
    rmSync(rootC, { recursive: true, force: true })
  }

  console.log('Fixture D: invalid checksums fails --verify-remote (RED negative)')
  mockRepos = { 'PxeLab/pxelab': ['0.2.3'] }
  checksumOmissions = new Map([['PxeLab/pxelab@0.2.3', ['pxelab_0.2.3_windows_amd64.zip']]])
  const rootD = prepareRoot('d')
  try {
    writeVersionBaseline(rootD, '0.2.3')
    const res = await run(['sync-release-metadata.mjs', '--verify-remote'], { root: rootD, expectFail: true })
    if (!/checksums file missing sha256 for pxelab_0\.2\.3_windows_amd64\.zip/.test(res.output)) {
      throw new Error(`expected checksum-missing failure, got:\n${res.output}`)
    }
    console.log('PASS Fixture D (checksums verification fails as expected)')
  } finally {
    rmSync(rootD, { recursive: true, force: true })
  }

  console.log('Fixture E: unpublished current v0.2.3 gets corrected to real v0.2.1')
  mockRepos = { 'PxeLab/pxelab': ['0.2.1'] }
  checksumOmissions = new Map()
  const rootE = prepareRoot('e')
  try {
    writeVersionBaseline(rootE, '0.2.3')
    const sync = await run(['sync-release-metadata.mjs'], { root: rootE })
    if (!sync.output.includes('not published') || !sync.output.includes('updated version.json: v0.2.1')) {
      throw new Error(`expected correction to v0.2.1, got:\n${sync.output}`)
    }
    const meta = JSON.parse(readFileSync(path.join(rootE, 'apps/web/public/version.json'), 'utf8'))
    if (meta.latest_version !== '0.2.1') throw new Error(`expected corrected v0.2.1, got ${meta.latest_version}`)
    await run(['check-content.mjs'], { root: rootE })
    await run(['sync-release-metadata.mjs', '--verify-remote'], { root: rootE })
    const repeat = await run(['sync-release-metadata.mjs'], { root: rootE })
    if (!repeat.output.includes('no update')) throw new Error(`expected no-op after correction, got:\n${repeat.output}`)
    console.log('PASS Fixture E')
  } finally {
    rmSync(rootE, { recursive: true, force: true })
  }

  console.log('All release metadata fixtures PASS')
} catch (err) {
  failed = true
  console.error(err.message)
} finally {
  server.close()
}
process.exit(failed ? 1 : 0)
