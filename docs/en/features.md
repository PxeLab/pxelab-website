<!-- GENERATED FILE — edit docs/product/content.json and run scripts/render_product_content.py; snapshot: en/features -->

# Built around the full delivery chain

From preflight and approval to installation and evidence verification for Windows and Linux delivery.

## Core capabilities

### Single and batch provisioning

Shared preflight, per-machine configuration, explicit dangerous-action confirmation, batch progress, failure reasons and retry in one install wizard.

### Unattended Windows

Local ISO, WinPE / wimboot, SMB install media, DISM, WIM index, driver delivery and ESP / firmware boot evidence.

### Unattended Linux

Preseed, Kickstart, AutoYaST and Autoinstall paths built on local images and answer templates.

### Disk identity

Unified serial, path, WWN and LUN with RAID logical-disk selection, duplicate-identity refusal and pre-write verification.

### Block transport and media

Read-only and COW NBD / iSCSI sessions, client binding, SMB install media and virtual media management.

### Evidence, automation and extensibility

Task timeline, boot evidence, events and audit, Web UI, REST API and importable PxeLab Hub content.

## The single-node platform behind the delivery chain.

Protocols and architectures are the foundation; verifiable system delivery is the product focus.

### DHCP / TFTP / HTTP / DNS / NFS

DHCP server / proxy / off, TFTP, HTTP, DNS and NFS with BIOS / UEFI and client architecture mapping.

PXE · HTTP Boot · DNS · NFS

### Virtual media and out-of-band control

BMC / IPMI power operations, virtual media mounting and association with hosts and install tasks.

BMC · IPMI · Virtual Media · WOL

### One place for sessions and impact preview

Inspect block sessions and virtual media together; preview affected tasks and sessions before stopping or restarting a service.

NBD · iSCSI · COW · Impact Preview

### Web UI, REST API and Hub

Complete REST API, audit and events, plus importable network boot content and templates from PxeLab Hub.

REST API · Audit · Events · Hub

## Evidence, not slogans

These conclusions come from real hardware and software acceptance matrices; full evidence lives in the repository acceptance docs.

- **H3 / H7 Full Windows delivery on Dell R430**: Identified the target PERC logical disk from the real disk table, completed Windows installation and recorded the target ESP disk 1 / offset 1048576 with an active firmware boot verdict.
- **H1 / H2 Shared-serial RAID selection on HPE**: Two RAID logical disks reported the same serial; LUN 5:0 selected the target disk while a wrong LUN, duplicate serial, changed identity and empty identity failed closed before disk writes.
- **H5 / H6 Verifiable block transport and service impact**: Real NBD / iSCSI initiators validated read-only, COW, reconnect and wrong-client rejection; during an active install, stopping a service produced a matching impact preview and real task result.

- [Platform / block transport](../guides/block-transport.md)
- [Sessions](../guides/sessions.md)
- [Hardware acceptance evidence](https://github.com/PxeLab/pxelab/blob/main/docs/acceptance/2026-12-16-hardware-acceptance-matrix.md)
