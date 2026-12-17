<!-- GENERATED FILE — edit docs/product/content.json and run scripts/render_product_content.py; snapshot: en/product -->

# From bare-metal power-on to a verified OS.

One binary, from bare metal to a verifiable system ready state.

Open-source, single-node, offline-capable bare-metal provisioning with network boot, unattended Windows and Linux installation, batch approval, disk identity checks and boot verification—all in one binary.

## Why PxeLab

### Never write the wrong disk

Describe the target disk with serial, path, WWN and LUN. With RAID logical disks, shared serials or changed enumeration order, PxeLab does not guess “disk 0”; it stops before writing when identity is missing, conflicting or unresolved.

### No black-box installs

Single-machine and batch provisioning share one wizard: preflight, per-machine configuration and explicit approval. Blocked machines get a clear reason and skipped record.

### More than a green task

Beyond the task timeline, PxeLab checks the target ESP, firmware boot target and online return evidence. When evidence is insufficient it says “unverified”; Retry never borrows evidence from an earlier attempt.

### No stack assembly

One binary bundles the services, Web UI and REST API needed for PXE delivery. Once images, answer templates and install media are local, the whole chain can run in an isolated network.

## How a delivery runs

- **Prepare images and hosts**: Prepare local images, answer templates and host records; confirm required offline material is present.
- **Plan and preflight**: The server builds an install plan and plan hash; client preflight reports blocking reasons.
- **Review per-machine settings**: Check disk identity, answer template, extra kernel arguments and Windows WIM index for every machine.
- **Approve dangerous actions explicitly**: The operator confirms the plan per machine; there is no automatic approval path.
- **Boot and install unattended**: Boot over PXE, HTTP Boot or BMC virtual media, verify disk identity and run the unattended install.
- **Verify delivery evidence**: Collect target ESP, firmware boot order and online-return evidence before handing off to downstream tools.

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

<!-- release: v0.2.3 @ PxeLab/pxelab -->
