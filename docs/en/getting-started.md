# Getting Started

> Goal: download, verify and complete the first verifiable system delivery.

**Related docs**: [Product Overview](product.md) | [Features](features.md) | [Install Tasks](guides/install-tasks.md) | [Hosts & Disk Identity](guides/host-management.md)

---

## Requirements

| Item | Requirement |
|------|-------------|
| Server platforms | Linux amd64, Windows amd64, macOS amd64 / arm64 (check actual Release assets) |
| Memory / disk | At least 512 MB / 1 GB recommended; images and install media are additional |
| Network | DHCP server mode needs admin/root and UDP 67; ProxyDHCP can coexist with existing DHCP |

Prepare local images, answer templates and required offline material before a disconnected install.

---

## Download and install

The example below uses Linux amd64 and `v0.2.3`. Download the matching asset for other platforms from [Releases](https://github.com/PxeLab/pxelab/releases).

> **Precondition**: Links on this page target `v0.2.3` in `PxeLab/pxelab`. If that repository's latest Release has not been synced to `v0.2.3` yet, the download assets may be temporarily unavailable; use the version and assets shown on the [Releases](https://github.com/PxeLab/pxelab/releases) page as the source of truth.

```bash
VERSION=0.2.3
curl -LO "https://github.com/PxeLab/pxelab/releases/download/v${VERSION}/pxelab_${VERSION}_linux_amd64.tar.gz"
curl -LO "https://github.com/PxeLab/pxelab/releases/download/v${VERSION}/pxelab_${VERSION}_checksums.txt"
sha256sum -c "pxelab_${VERSION}_checksums.txt" --ignore-missing
tar xzf "pxelab_${VERSION}_linux_amd64.tar.gz"
```

On Windows download `pxelab_<version>_windows_amd64.zip` and extract `pxelab.exe`; on macOS use the matching `darwin_amd64` or `darwin_arm64` `.tar.gz`.

> Release assets use `pxelab_<version>_<os>_<arch>` (`.zip` on Windows, `.tar.gz` elsewhere) with `pxelab_<version>_checksums.txt`.

### Build from source

```bash
git clone https://github.com/PxeLab/pxelab.git
cd pxelab
make build
```

---

## Start the service

```bash
# Linux / macOS
sudo ./pxelab

# Windows (Administrator)
pxelab.exe --mode server
```

Open **`http://localhost:8080`**.

HTTP starts by default. Enable DHCP, TFTP, DNS, NFS, SMB, NBD and iSCSI as needed in the Web UI or config. Existing DHCP networks can use ProxyDHCP instead of replacing address allocation.

The same capabilities are also available through the REST API, CLI (`pxelabctl`) and MCP server (stdio / Streamable HTTP). CLI and MCP follow the same permission and explicit-confirmation model and do not bypass dangerous-action confirmation.

---

## First delivery

1. **Prepare the network**: configure the provisioning subnet, DHCP mode and required boot services.
2. **Prepare images and templates**: import local images and choose matching answer templates; Windows installs also need SMB install media or a local source.
3. **Register hosts**: record MAC and disk identity (serial / path / WWN / LUN). Add distinguishing identity for RAID logical disks or shared serials.
4. **Open Quick Install**: choose hosts, image and template; review preflight, disk identity, template and overrides per machine, then confirm explicitly.
5. **Boot and verify**: boot over PXE, HTTP Boot or BMC virtual media and follow batch and task details for progress, failure reasons and final evidence.

> An install can erase the target disk. Review preflight and final settings per machine before confirming.

See [Install Tasks](guides/install-tasks.md), [Hosts & Disk Identity](guides/host-management.md), [Block Transport](guides/block-transport.md) and [Sessions](guides/sessions.md).
