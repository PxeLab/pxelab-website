# Release Notes

> This page records real product changes; release-specific details are also maintained in the repository `CHANGELOG.md` and actual Release records.

**Related docs**: [Product Overview](product.md) | [Getting Started](getting-started.md) | [Features](features.md)

---

## v0.2.3

**Role**: release fix after product convergence 01–04 and real-hardware acceptance.

- Normalized `cmd/pxelab/webdist/index.html` repository line endings to LF, fixing the dirty-state check in the first real GoReleaser release; page content is unchanged.
- `v0.2.2` tag remains untouched; this release is built from the fixed main merge commit.
- Product convergence 01–04: unified disk identity and fail-closed selection, block transport service lifecycle, shared batch install wizard, unified sessions center and service impact preview.
- Real hardware acceptance H1–H7 passed; evidence is in repository `docs/acceptance/2026-12-16-hardware-acceptance-matrix.md`.
- WinPE capsule bootstrap now adds `http://` when `global.http_base` is `host:port`.
- Full entries: [CHANGELOG](https://github.com/PxeLab/pxelab/blob/main/CHANGELOG.md).

---

## v0.2.2

- Windows SMB boot-plan capability signing for expired host/plan `answer.read`, default WinPE answer file `install.bat`, and explicit rejection of unregistered Windows hosts.
- Windows disk identity, target ESP / firmware boot verdicts (`active` / `not_active` / `unverified`) with Retry isolation, batch provisioning entry, block transport config and sessions center.
- The tag is retained for audit; its first Release failed dirty-state validation on repository line endings and the published content is carried by `v0.2.3`.

---

## v0.2.1

- Image and offline material management, update download/verification, driver delivery, batch tasks and SMB settings; see public Release and CHANGELOG.

---

## v0.2.0

- Network boot catalog, profile management, service lifecycle management, base Web UI and REST API.

---

## v0.1.0

- Initial release: DHCP, TFTP, HTTP, DNS, NFS, boot files and basic PXE flow.
