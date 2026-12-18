<!-- GENERATED FILE — edit docs/product/content.json and run scripts/render_product_content.py; snapshot: en/product -->

# One binary for the full bare-metal provisioning flow.

PXE / HTTP Boot / BMC remote provisioning · Unattended Windows & Linux · Batch delivery · Verifiable

Open-source, offline-capable integrated bare-metal provisioning platform: one binary combines PXE / HTTP Boot / BMC remote provisioning, unattended Windows and Linux installation, batch deployment and approval, disk identity checks, block transport and virtual media, and install and boot verification, with a Web console, REST API, CLI and MCP server.

## Ready out of the box, with provisioning driven by process

### Ready out of the box, no complex stack first

One binary is the whole provisioning platform, with DHCP/ProxyDHCP, TFTP, HTTP, DNS, NFS, SMB, NBD/iSCSI, Web console, REST API and CLI built in. Download it, start it, open the browser and begin provisioning.

### Everything provisioning needs

PXE, UEFI HTTP Boot, out-of-band BMC virtual media, iPXE/PXELinux/GRUB2 boot chains, full unattended Windows and Linux installation, batch deployment, disk identity checks, block transport and remote BMC operations — the everyday provisioning stack in one platform.

### Multi-architecture ready

One platform serves the matching boot files for each client architecture (x86 BIOS/UEFI, ARM32/ARM64, RISC-V 32/64, LoongArch64); adding an architecture only requires extending the mapping and boot files. See the support matrix for real-hardware verification progress.

### Complete, controlled workflow

From preparing images and preflight to per-machine configuration review, explicit confirmation, execution, batch progress, retry and final verification, single machines and batches follow the same clear workflow.

### Multiple safeguards against wrong installs

Disk identity is described completely with serial / path / WWN / LUN (LUN selects accurately when RAID logical disks share a serial), and missing or conflicting identity stops before disk writes. Dangerous actions require explicit confirmation. After installation PxeLab checks ESP, firmware boot target and online-return evidence, and marks insufficient evidence as “unverified”.

### Built for automation and AI agents

Web UI, REST API, CLI and MCP share one interface and model; CI scripts, automation platforms and AI agents can query hosts, build plans, run installs and diagnose boot, while writes remain subject to explicit confirmation and permission checks.

## Migrate smoothly from existing tools

No rip-and-replace: import as candidates, preview and confirm before enabling; existing configuration and scripts are never modified silently.

- **Cobbler users**: Import a Cobbler export to generate candidate hosts and configuration, then preview and confirm before enabling; existing configuration is not changed directly.
- **Netboot.xyz users**: Import Netboot.xyz YAML/JSON menus and templates, or connect Netboot.xyz as an external boot source and use it directly from the PxeLab boot menu.
- **Existing Preseed / Kickstart / Autounattend and boot templates**: Import them as candidate content through the migration importer and switch gradually; existing scripts do not need to be rewritten at once.
- **Preview first, confirm after**: Imports are previewed and confirmed before activation; existing hosts, DHCP reservations, profiles and recipes are never modified silently.

## Seven stages for one provisioning run

- **Prepare images and hosts**: Prepare images, answer templates, boot assets and host records; confirm offline material is present.
- **Build the plan and preflight**: Build the install plan and plan hash, run preflight and report blocking reasons.
- **Review disk, template and overrides per machine**: Review each machine's disk identity, answer template, extra kernel arguments and Windows WIM index.
- **Explicit operator confirmation**: Dangerous operations require explicit operator confirmation; there is no automatic approval path.
- **Boot via PXE / HTTP Boot / BMC virtual media**: Boot the target through in-band PXE, UEFI HTTP Boot or out-of-band BMC virtual media as fits the site.
- **Verify identity and run the unattended install**: Verify the target disk identity, then run the unattended Windows or Linux installation.
- **Collect ESP, firmware boot and online evidence**: Collect target ESP, firmware boot target and online-return evidence; mark insufficient evidence as unverified.

## What PxeLab does not try to be.

- **Single-node product**: Currently focused on single-node delivery; no multi-node HA or cross-site scheduling claim.
- **Day 0/1 focus**: Handles system delivery and boot evidence, not Day 2 configuration management, CMDB or cluster orchestration.
- **Downstream handoff**: Slurm, Kubernetes and GPU stacks are handed to tools such as DeepOps and Kubespray.

## Related documentation

- [From download to the first verifiable delivery.](../getting-started.md)
- [Core capabilities](../features.md)
- [Install tasks](../guides/install-tasks.md)
- [Block transport](../guides/block-transport.md)
- [Sessions](../guides/sessions.md)
- [Support matrix](https://github.com/PxeLab/pxelab/blob/main/docs/support-matrix.md)
- [Release notes](../release-notes.md)

<!-- release: v0.2.1 @ PxeLab/pxelab -->
