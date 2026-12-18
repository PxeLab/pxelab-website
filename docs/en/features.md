<!-- GENERATED FILE — edit docs/product/content.json and run scripts/render_product_content.py; snapshot: en/features -->

# One platform for the full provisioning stack

From boot and unattended installation to verification, automation and migration, the everyday provisioning stack is built in.

## Core capabilities

### Boot methods

In-band PXE (BIOS/UEFI; ProxyDHCP when DHCP exists, built-in DHCP when not), UEFI HTTP Boot, out-of-band BMC/IPMI virtual media (no target DHCP required)

### Bootloaders and client architectures

iPXE (multi-architecture EFI with Secure Boot variants), PXELinux, GRUB2 EFI (with shim/Secure Boot); DHCP NBP and chainloading mapped by architecture; covers x86 BIOS, UEFI IA32/x64, ARM32/ARM64, RISC-V 32/64, LoongArch64

### Network services and protocols

DHCP / ProxyDHCP, TFTP, HTTP, DNS, NFS, SMB, NBD, iSCSI

### Unattended Windows

Local ISO, WinPE/wimboot, SMB install media, DISM, WIM index, driver delivery, answer templates

### Unattended Linux

Local images + Preseed, Kickstart, AutoYaST, Autoinstall

### Single and batch provisioning

QuickInstall unified wizard: preflight → per-machine settings → explicit confirmation → execution → verification; batch progress, failure reasons and retry

### Disk identity checks

serial / path / WWN / LUN; accurate multi-logical-disk selection, stops before writes when identity is missing or conflicting

### Block transport and media

Read-only and COW NBD/iSCSI sessions, client binding, SMB install media, virtual media management

### Sessions and service safety

Block sessions and virtual media in one view; preview affected tasks and sessions before stopping or restarting a service

### Automation and AI integration

Web console, REST API, CLI (pxelabctl) and MCP server (stdio / Streamable HTTP) share one capability and permission-confirmation model

### Third-party ecosystem and migration

Import Cobbler exports, Netboot.xyz YAML/JSON, answer files (preseed/kickstart/autounattend) and boot templates; Ansible inventory export, downstream handoff, boot diagnostics and PxeLab Hub content

## The full provisioning stack in one binary.

From network boot and unattended installation to block transport, BMC and automation, capabilities work together in one platform.

### DHCP / TFTP / HTTP / DNS / NFS

DHCP server / proxy / off, TFTP, HTTP, DNS and NFS; supports in-band PXE (BIOS/UEFI), ProxyDHCP, UEFI HTTP Boot, iPXE / PXELinux / GRUB2 EFI and multi-architecture mapping.

PXE · HTTP Boot · iPXE · GRUB2

### Virtual media and out-of-band control

BMC / IPMI power operations, virtual media mounting and association with hosts and install tasks; out-of-band virtual media can boot installation even when the target has no DHCP.

BMC · IPMI · Virtual Media · WOL

### One place for sessions and impact preview

Inspect NBD/iSCSI read-only and COW sessions, client binding and virtual media together; preview affected tasks and sessions before stopping or restarting a service.

NBD · iSCSI · COW · Impact Preview

### Web UI, REST API, CLI and MCP

Web console, REST API, CLI (pxelabctl) and MCP server (stdio / Streamable HTTP) share one capability and permission-confirmation model; supports Cobbler / Netboot.xyz / answer-file migration and PxeLab Hub content.

REST API · CLI · MCP · Hub

## Key paths proven on real hardware

We do not rely only on unit tests, and we do not dress “can PXE boot” up as “every system is verified”. Full evidence lives in the hardware acceptance matrix, with verification boundaries stated openly.

- **H3 / H7 Dell PowerEdge R430: full Windows Server 2022 delivery loop**: From preflight, batch creation and explicit confirmation to PXE/WinPE answer retrieval and completed installation, the task records done / bootentry-ok. Both the firmware boot target and the installed target are disk 1, ESP offset 1048576, with an active verdict.
- **H1 / H2 HPE ProLiant DL360 Gen9: shared-serial RAID logical-disk selection**: Two logical disks reported the same serial; LUN 5:0 selected target disk 1. A wrong LUN, duplicate serial only, changed serial and empty identity were all rejected; the real install script stopped before diskpart / smb / dism. Verification boundary: no full Windows OS installation was performed.
- **H5 Real NBD/iSCSI initiator: not a port check**: Validated read-only, COW write and read-back, disconnect/reconnect, post-close rejection and wrong-client rejection; source image hashes were identical before and after.
- **H6 Service impact is not a static warning**: During an active Windows install, the SMB/NBD impact preview listed real tasks and sessions; after stopping SMB, the task running DISM failed as expected with a clear error.

- [Platform / block transport](../guides/block-transport.md)
- [Sessions](../guides/sessions.md)
- [Hardware acceptance evidence](https://github.com/PxeLab/pxelab/blob/main/docs/acceptance/2026-12-16-hardware-acceptance-matrix.md)
