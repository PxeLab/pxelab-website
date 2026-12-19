# Service Config & Infrastructure

> Manage network services, block transport, sessions and out-of-band capabilities under the Infrastructure navigation. Service health and impact previews are available from the topbar service dropdown.

**Related docs**: [DHCP Config](dhcp.md) | [UI Overview](web-ui.md) | [Block Transport](block-transport.md) | [Sessions](sessions.md) | [Deployment](deployment.md)

---

## When to use

- Clients **can't get an IP / can't boot** → check DHCP, TFTP, Boot Options and boot files
- Tuning **DNS, file sharing, SMB install media or the install catalog** → configure the matching service
- Enabling **NBD / iSCSI block transport** or inspecting **Sessions** → open Block Transport settings and Sessions
- Entry: **Infrastructure → Service Config (Core services / Boot & Startup / Automation & Notifications), Sessions**

## Service Config sub-pages

### DHCP (/services/dhcp)

Interface and subnet management: each interface can host one or more subnets with independent DHCP modes (server / proxy / off), address pool, gateway, DNS, lease time; three tabs: **Subnets / Leases / Reservations**.

See [DHCP Config](dhcp.md).

### DNS (/services/dns)

Local DNS resolution: upstream forwarding, local domain, A / AAAA / CNAME records, subnet-aware resolution.

See [DNS Service Reference](../reference/dns.md).

### NFS (/services/nfs)

Network file sharing: multiple mount points (label, export path, local dir, read-only, IP/CIDR whitelist), connection status and client list, port config.

See [NFS Service Reference](../reference/nfs.md).

### SMB (/services/smb)

Windows install media sharing: configure the SMB install source and credentials used by Windows install plans, WinPE boot and answer-file delivery.

### TFTP (/services/tftp)

Boot file service: port and timeout settings, root directory, pxelinux/grub config paths. Boot file upload, delete and browsing live in [File Manager](files.md); client architecture → boot file mapping lives in **Boot Options (/boot-settings)**.

See [TFTP Service Reference](../reference/tftp.md).

### Baseline Hooks & Webhooks (/services/baseline-hooks, /services/webhooks)

Trigger baseline init scripts before/after installs or task transitions, and send outbound webhook notifications. Webhooks can be created, updated, deleted and tested.

### Boot Options (/boot-settings)

Architecture mapping: client architecture → boot file mapping table (with Secure Boot support status), boot file health check, NBP type switching and iPXE script settings.

See [Architecture Mapping & Secure Boot](../reference/boot-settings.md).

### OS Install Catalog (/netboot-catalog)

Built-in distro install menu: distro enable/disable, overlay config and per-version local file status; group titles and ordering are configurable in settings. Local cache stats (file count / disk usage) are shown under Netboot local cache in settings.

See [Netboot Catalog](netboot.md).

### Block Transport (/services/block)

Configure the NBD / iSCSI master switch, per-protocol switches, listen addresses, session TTL and max sessions. Address or switch changes report `restart_required`; TTL and quota changes affect only new sessions.

See [Block Transport](block-transport.md).

### Sessions (/sessions)

Inspect block sessions (NBD / iSCSI) and BMC virtual-media sessions in one page, filter by state, protocol, access mode or media mode, and associate them with hosts and install tasks.

See [Sessions](sessions.md).

## Service status and lifecycle

The topbar **service status dropdown** (and service pages) show each service's state and port:

- Start / stop / restart each service individually, or operate on all services at once
- The core HTTP service is protected and cannot be stopped
- If a config change reports `restart_required`, restart from the status dropdown or settings
- Before stop/restart, PxeLab queries affected active install tasks and sessions; confirmation stays disabled with Retry while the query is loading, failed or incomplete so operators never confirm blindly
