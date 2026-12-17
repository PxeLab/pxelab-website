// Release metadata comes from apps/web/public/version.json (generated/updated from GitHub Releases).
// Product narrative copy (product-copy.js) no longer carries release version/download links.

export function releaseLinks(meta) {
  if (!meta || typeof meta.latest_version !== 'string') {
    throw new Error('version.json missing latest_version')
  }
  const version = meta.latest_version
  const tag = `v${version}`
  const checksumsUrl = meta.checksums_url
  if (typeof checksumsUrl !== 'string' || !/\/pxelab_[^/]+_checksums\.txt$/.test(checksumsUrl)) {
    throw new Error('version.json checksums_url has unexpected shape')
  }
  const downloadBase = checksumsUrl.replace(/\/[^/]+$/, '')
  return {
    version,
    tag,
    releaseUrl: meta.release_notes_url || meta.download_url,
    downloadUrl: meta.download_url || meta.release_notes_url,
    checksumsUrl,
    downloadBase,
    assets: {
      linux_amd64: `${downloadBase}/pxelab_${version}_linux_amd64.tar.gz`,
      windows_amd64: `${downloadBase}/pxelab_${version}_windows_amd64.zip`,
      darwin_amd64: `${downloadBase}/pxelab_${version}_darwin_amd64.tar.gz`,
      darwin_arm64: `${downloadBase}/pxelab_${version}_darwin_arm64.tar.gz`,
      checksums: checksumsUrl,
    },
  }
}
