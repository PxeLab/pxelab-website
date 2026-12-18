# UI Overview

> A tour of the PxeLab web UI: sidebar structure, what each page does, and top bar features. Detailed operations live in each feature guide.

**Related docs**: [Dashboard](dashboard.md) | [Install Tasks](install-tasks.md) | [Service Config](services.md) | [Block Transport](block-transport.md) | [Sessions](sessions.md)

---

## Sidebar structure

```
Overview
└─ Dashboard (/)

Provisioning
├─ Quick Install (/quick-install)
├─ Hosts (/hosts → /hosts/:id)
├─ Install Tasks (/install-tasks)
├─ Batches (/batches → /batches/:id)
├─ Answer Templates (/answer-templates)
├─ Boot Config (/profiles)
└─ Recipe Lab (/recipe-lab)

Resources
├─ OS Images (/os-images)
├─ Files (/files)
├─ Hub (/store)
├─ Netboot Catalog (/netboot-catalog)
└─ Baselines (/baselines)

Infrastructure
├─ Service Config ▸ (nested sub-nav)
│   ├─ DHCP (/services/dhcp)
│   ├─ DNS (/services/dns)
│   ├─ NFS (/services/nfs)
│   ├─ SMB (/services/smb)
│   ├─ TFTP (/services/tftp)
│   ├─ Baseline Hooks (/services/baseline-hooks)
│   └─ Webhooks (/services/webhooks)
├─ Block Transport (/services/block)
├─ Sessions (/sessions)
├─ BMC / IPMI (/bmc)
├─ Wake-on-LAN (/wol)
├─ Network Diagnostics (/network)
├─ Access Control (/access-control)
├─ Boot Options (/boot-settings)
└─ Migrate (/migrate)

Monitoring
├─ Events (/events)
├─ Audit Logs (/audit-logs)
├─ Live Logs (/logs)
└─ Diagnostics (/diagnostics)

Bottom
└─ Settings (settings modal)
```

## Page-by-page tour

### Overview

![Dashboard](/screenshots/dashboard.png)

| Page | Entry | What it does | Details |
|------|-------|--------------|---------|
| **Dashboard** | Overview → Dashboard | Global state: work queue, stat cards, service overview, traffic charts, recent events, online hosts | [Dashboard](dashboard.md) |

### Provisioning

| Page | Entry | What it does | Details |
|------|-------|--------------|---------|
| **Quick Install** | Topbar Quick Install or Provisioning → Quick Install | Shared single/batch entry: select image and hosts, preflight, per-machine settings, explicit approval, batch progress and verification | [Install Tasks](install-tasks.md) |
| **Hosts** | Provisioning → Hosts | Host CRUD, MAC registration, disk identity (serial / path / WWN / LUN), profile binding, online status | [Hosts & Disk Identity](host-management.md) |
| **Install Tasks** | Provisioning → Install Tasks | Task list, per-machine config, preflight and confirmation, task detail, stage history, ESP / firmware boot evidence and Retry | [Install Tasks](install-tasks.md) |
| **Batches** | Provisioning → Batches | Batch list and detail: per-machine state, skipped records, confirmation, pause / resume, retry and batch report | [Install Tasks](install-tasks.md) |
| **Answer Templates** | Provisioning → Answer Templates | Preset / custom answer file templates, versioning and validation | [Answer Templates](answer-templates.md) |
| **Boot Config** | Provisioning → Boot Config | Profile management, script versioning, per-host boot binding | [Boot Config](boot-config.md) |
| **Recipe Lab** | Provisioning → Recipe Lab | Provisioning recipe and content-package lab (paired with content KB and diagnostics) | - |

### Resources

| Page | Entry | What it does | Details |
|------|-------|--------------|---------|
| **OS Images** | Resources → OS Images | ISO upload, import, mount, extract and file browsing | [OS Images](os-images.md) |
| **Files** | Resources → Files | Upload, delete and browse boot files and shared files | [Files](files.md) |
| **Hub** | Resources → Hub (`/store`) | PxeLab Hub: review source, local-image requirements and verification status before importing | - |
| **Netboot Catalog** | Resources → Netboot Catalog | Built-in distro install catalog, groups, local file state and cache stats | [Netboot Catalog](netboot.md) |
| **Baselines** | Resources → Baselines | Baseline scripts and init hook configuration | - |

### Infrastructure

| Page | Entry | What it does | Details |
|------|-------|--------------|---------|
| **Service Config** | Infrastructure → Service Config | Nested sub-nav for DHCP, DNS, NFS, SMB, TFTP, baseline hooks and webhooks | [Service Config](services.md) |
| **Block Transport** | Infrastructure → Block Transport | NBD / iSCSI switches, listen addresses, session TTL, max sessions and session actions | [Block Transport](block-transport.md) |
| **Sessions** | Infrastructure → Sessions | Unified block and virtual-media session view with filters and close/eject confirmation | [Sessions](sessions.md) |
| **BMC / IPMI** | Infrastructure → BMC / IPMI | Out-of-band power control, virtual media mounting and batch operations | [BMC / IPMI](bmc.md) |
| **Wake-on-LAN** | Infrastructure → Wake-on-LAN | WOL wake-ups and scheduled wake-ups | [WOL](wol.md) |
| **Network Diagnostics** | Infrastructure → Network Diagnostics | Ping / Traceroute with streaming output | [Network Diagnostics](network-diagnostics.md) |
| **Access Control** | Infrastructure → Access Control | MAC black/whitelist and unauthorized device handling | [Access Control](access-control.md) |
| **Boot Options** | Infrastructure → Boot Options | Client architecture → boot file mapping, Secure Boot status, NBP and iPXE script | [Architecture Mapping & Secure Boot](../reference/boot-settings.md) |
| **Migrate** | Infrastructure → Migrate | Helper entry for migrating from PXELinux / existing config | [PXELinux Compatibility & Migration](pxelinux-migration.md) |

### Monitoring

| Page | Entry | What it does | Details |
|------|-------|--------------|---------|
| **Events** | Monitoring → Events | Real-time event stream (DHCP / boot / wake / IPMI operations, etc.) | [Monitoring](monitoring.md) |
| **Audit Logs** | Monitoring → Audit Logs | Audit trail of config and operation changes | [Monitoring](monitoring.md) |
| **Live Logs** | Monitoring → Live Logs | Multi-panel log stream filterable by service | [Monitoring](monitoring.md) |
| **Diagnostics** | Monitoring → Diagnostics | Boot and task diagnostic helpers | [Troubleshooting](../troubleshooting.md) |

### Settings

| Entry | What it does | Details |
|-------|--------------|---------|
| **Settings** (bottom modal) | General config, boot config, Netboot, service auto-start, log management, about and version updates | [Settings](settings.md) |

---

## Top bar

### Global Quick Install

The topbar exposes a **Quick Install** shortcut that opens the shared provisioning wizard.

### Service status dropdown

The service status indicator on the top-right; click to expand:

- Per-service run state (running / stopped / error / transitioning) and ports
- Start / stop / restart each service individually, or all at once
- Preview affected active tasks and sessions before stop/restart; confirmation is disabled with Retry on query failure
- Auto-refreshes every 5 seconds

### Notification Center

The bell icon: real-time system notifications and history.

### Search / Command Palette (⌘K / Ctrl+K)

- Jump to any page instantly
- Shows recently visited pages
- Searches features and settings

### Language & Theme

- One-click Chinese / English switch
- Light / dark / system theme, adjustable accent color and corner radius
