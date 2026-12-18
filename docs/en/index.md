---
layout: home

hero:
  name: PxeLab
  text: "One binary for the full bare-metal provisioning flow."
  tagline: "Open-source, offline-capable integrated bare-metal provisioning. PXE / HTTP Boot / BMC remote provisioning, unattended Windows & Linux, batch delivery and verification."
  actions:
    - theme: brand
      text: Getting Started
      link: /en/getting-started
    - theme: alt
      text: Product Overview
      link: /en/product

features:
  - title: The full provisioning stack in one binary
    details: "Built-in DHCP/ProxyDHCP, TFTP, HTTP, DNS, NFS, SMB, NBD/iSCSI, iPXE/PXELinux/GRUB2 multi-architecture mapping, Web UI, REST API, CLI and MCP."
    link: /en/features
  - title: Mixed Windows + Linux batches
    details: "QuickInstall unified wizard: preflight → per-machine settings → explicit confirmation → execution → verification; batch progress, failure reasons and retry."
    link: /en/guides/install-tasks
  - title: Accurate RAID logical-disk selection
    details: "Full disk identity with serial / path / WWN / LUN; missing or conflicting identity fails closed before writes."
    link: /en/guides/host-management
  - title: Boot evidence proven on real hardware
    details: "Separate install progress and boot verification verdicts; checks ESP, firmware boot target and online-return evidence, and marks insufficient evidence as unverified."
    link: /en/features
  - title: Block transport, sessions and service safety
    details: "Read-only and COW NBD/iSCSI sessions, client binding, virtual media management and impact preview before service stop or restart."
    link: /en/guides/sessions
  - title: Migrate smoothly from existing tools
    details: "Import Cobbler exports, Netboot.xyz menus and templates, Preseed/Kickstart/Autounattend and boot templates; preview first, confirm after."
    link: /en/product
---
