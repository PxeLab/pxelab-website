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
├─ Install Tasks (/install-tasks; Batch Scheduling is a tab: /install-tasks?view=batches)
├─ Answer Templates (/answer-templates)
└─ Boot Menu (/profiles)

Resources
├─ OS Images (/os-images)
├─ Files (/files)
├─ Resource Hub (/store)
├─ Netboot Catalog (/netboot-catalog)
├─ Baselines (/baselines)
└─ Script Library (/scripts → /scripts/:id)

Infrastructure
├─ Service Config ▸ (single sidebar entry; opens a grouped sub-nav)
│   ├─ Core services
│   │   ├─ DHCP (/services/dhcp)
│   │   ├─ TFTP (/services/tftp)
│   │   ├─ DNS (/services/dns)
│   │   ├─ NFS (/services/nfs)
│   │   ├─ SMB (/services/smb)
│   │   └─ Block Transport (/services/block)
│   ├─ Boot & Startup
│   │   └─ Boot Options (/boot-settings)
│   └─ Automation & Notifications
│       ├─ Baseline Hooks (/services/baseline-hooks)
│       └─ Notifications (/services/webhooks)
├─ Sessions (/sessions; the in-page "New Block Session" entry opens /block-sessions)
├─ OOB Control (/bmc)
├─ Wake-on-LAN (/wol)
├─ Network Diagnostics (/network)
├─ Access Control (/access-control)
└─ Migrate (/migrate)

Monitoring
├─ Event Log (/events)
├─ Audit Logs (/audit-logs)
└─ Live Logs (/logs)

Bottom
├─ Theme / language switcher
└─ Settings (settings modal)
```

> Note: Batch Scheduling now lives as a tab inside **Install Tasks**; there is no standalone "Batches" sidebar entry. `/batches` redirects to `/install-tasks?view=batches`, while batch detail `/batches/:id` still works. `/boot-settings` and `/services/block` are no longer standalone sidebar items either; they are pages inside the grouped **Service Config** sub-nav.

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
| **Hosts** | Provisioning → Hosts | Host CRUD, MAC registration, disk identity (serial / path / WWN / LUN), boot menu binding, online status | [Hosts & Disk Identity](host-management.md) |
| **Install Tasks** | Provisioning → Install Tasks | Unified task center with Tasks and Batch Scheduling tabs: task list, per-machine config, preflight and confirmation, task detail (stage history, disk target, boot evidence, Retry, embedded boot diagnosis), batch plans, skipped records, confirmation, pause/resume, retry and report | [Install Tasks](install-tasks.md) |
| **Answer Templates** | Provisioning → Answer Templates | Preset / custom answer file templates, versioning and validation | [Answer Templates](answer-templates.md) |
| **Boot Menu** | Provisioning → Boot Menu | Profile (boot menu) management, script versioning, per-host boot binding | [Boot Config](boot-config.md) |

### Resources

| Page | Entry | What it does | Details |
|------|-------|--------------|---------|
| **OS Images** | Resources → OS Images | ISO upload, import, mount, extract and file browsing | [OS Images](os-images.md) |
| **Files** | Resources → Files | Upload, delete and browse boot files and shared files | [Files](files.md) |
| **Resource Hub** | Resources → Resource Hub (`/store`) | PxeLab Hub: review source, local-image requirements and verification status before importing | - |
| **Netboot Catalog** | Resources → Netboot Catalog | Built-in distro install catalog, groups, local file state and cache stats | [Netboot Catalog](netboot.md) |
| **Baselines** | Resources → Baselines | Baseline scripts and init hook configuration | - |
| **Script Library** | Resources → Script Library (`/scripts` → `/scripts/:id`) | List, create, view, edit and delete scripts; directly reachable from the sidebar and command palette | - |

### Infrastructure

| Page | Entry | What it does | Details |
|------|-------|--------------|---------|
| **Service Config** | Infrastructure → Service Config | One sidebar entry + grouped sub-nav: Core services (DHCP, TFTP, DNS, NFS, SMB, Block Transport), Boot & Startup (Boot Options), Automation & Notifications (Baseline Hooks, Notifications); a horizontal scrollable strip on mobile | [Service Config](services.md) |
| **Sessions** | Infrastructure → Sessions (`/sessions`) | Unified block and virtual-media session view with filters, pagination and close/eject/delete confirmations; the header always offers "New Block Session", which opens `/block-sessions` to create NBD / iSCSI sessions | [Sessions](sessions.md) |
| **OOB Control** | Infrastructure → OOB Control | BMC/IPMI power control, virtual media mounting and batch operations | [BMC / IPMI](bmc.md) |
| **Wake-on-LAN** | Infrastructure → Wake-on-LAN | WOL wake-ups and scheduled wake-ups | [WOL](wol.md) |
| **Network Diagnostics** | Infrastructure → Network Diagnostics | Ping / Traceroute with streaming output | [Network Diagnostics](network-diagnostics.md) |
| **Access Control** | Infrastructure → Access Control | MAC black/whitelist and unauthorized device handling | [Access Control](access-control.md) |
| **Migrate** | Infrastructure → Migrate | Helper entry for migrating from PXELinux / Cobbler / Netboot.xyz / existing config | [PXELinux Compatibility & Migration](pxelinux-migration.md) |

### Monitoring

| Page | Entry | What it does | Details |
|------|-------|--------------|---------|
| **Events** | Monitoring → Events | Real-time event stream (DHCP / boot / wake / IPMI operations, etc.) | [Monitoring](monitoring.md) |
| **Audit Logs** | Monitoring → Audit Logs | Audit trail of config and operation changes | [Monitoring](monitoring.md) |
| **Live Logs** | Monitoring → Live Logs | Multi-panel log stream filterable by service | [Monitoring](monitoring.md) |

### Settings

| Entry | What it does | Details |
|-------|--------------|---------|
| **Settings** (bottom modal) | General config, boot config, Netboot, service auto-start, log management, about and version updates | [Settings](settings.md) |

### Boot diagnosis inside tasks and retired pages

- **Boot diagnosis** is no longer a standalone "Diagnostics" menu page; it is embedded in **Install Task Detail**. It calls the read-only `GET /api/v1/diagnostics/boot/{task_id}` endpoint and shows the summary, causes (citing evidence event ids), evidence list, next checks, remediation and gaps, with loading / empty / insufficient-evidence / error states and a manual refresh.
- **Recipe Lab (`/recipe-lab`) and the Diagnostics console (`/diagnostics`) are retired from the Web menu and routes** (old URLs redirect to the dashboard). Certified content packages, knowledge base and diagnosis accuracy remain backend API-only capabilities; CLI/MCP boot diagnosis is unchanged.

---

## Top bar

### Global Quick Install

The topbar exposes a **Quick Install** shortcut that opens the shared provisioning wizard.

### Service status dropdown

The service status indicator on the top-right; click to expand:

- Always-on running / stopped / error counters, with starting / stopping transition chips only when non-zero
- Per-service run state (running / stopped / error / transitioning) and ports
- Start / stop / restart each service individually, or all at once
- Preview affected active tasks and sessions before stop/restart; confirmation is disabled with Retry on query failure
- Auto-refreshes every 5 seconds

### Notification Center

The bell icon: real-time system notifications and history.

### Search / Command Palette (⌘K / Ctrl+K)

- Jump to any sidebar page and any Service Config sub-page
- Search the unified task center's Batch Scheduling tab (`/install-tasks?view=batches`) and the block session creation page (`/block-sessions`)
- Shows recently visited pages (stale `/recipe-lab`, `/diagnostics` and `/batches` recent entries are filtered or migrated)
- Type at least 2 characters to search hosts and open their detail pages

### Language & Theme

- One-click Chinese / English switch
- Light / dark / system theme, adjustable accent color and corner radius
