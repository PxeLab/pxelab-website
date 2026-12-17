# Dashboard

> The home dashboard gives a global overview, auto-refreshing every 5 seconds: service health, traffic, which machines are booting, and the current work queue that needs attention.

**Related docs**: [Getting Started](../getting-started.md) | [Hosts & Disk Identity](host-management.md) | [Install Tasks](install-tasks.md) | [Sessions](sessions.md)

---

## When to use

- The first page you see when opening PxeLab — check service health and overall system state
- Watch live during installs or boots: work queue, hosts coming online, event stream, traffic curves
- When a task fails or needs confirmation, jump straight from the work queue to batch / task detail

## Work queue

The work queue at the top summarizes current work and links to the full list:

- **Pending / running / failed / expiring** tasks and batches
- Failed tasks can open task detail to Retry
- If loading fails, an error and Retry are shown instead of pretending the queue is empty

## Stat cards

The top row shows core metrics:

| Card | Data source | Meaning |
|------|-------------|---------|
| Online hosts | `hosts.last_online` | Hosts with activity in the last 10 minutes |
| Running services | `GET /api/v1/services` | Count of services with status=running |
| Active leases | `GET /api/v1/metrics` (JSON snapshot) | Current active DHCP lease count |
| Active sessions | Block and virtual-media sessions | Live NBD / iSCSI and virtual-media sessions |
| DNS records | `GET /api/v1/dns/records` | Total DNS record count |
| Boots today | events (type=BOOT, today) | BOOT events today |

## Service overview and status

The dashboard service overview and topbar service dropdown show DHCP / TFTP / HTTP / DNS / NFS / SMB / NBD / iSCSI states (running / stopped / error / transitioning) and ports:

- Start / stop / restart each service individually, or batch operate
- Preview affected active install tasks and sessions before stop/restart
- Show port holders when a service port is occupied

## Charts

- **Traffic trend** — TFTP / HTTP / NFS bandwidth, switchable between 5m / 30m / 1h windows
- **HTTP status distribution** — pie chart of 2xx / 3xx / 4xx / 5xx shares
- **DHCP architecture distribution** — pie chart of client architectures (x86 BIOS / EFI x86-64 / ARM64, etc.)
- **Recent events** — latest event stream with type tags (DHCP / TFTP / HTTP / BOOT / IPMI / DNS, etc.)

## Online hosts list

Hosts that booted recently, with online status dots.
