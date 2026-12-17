---
layout: home

hero:
  name: PxeLab
  text: From bare-metal power-on to a verified OS.
  tagline: One binary, from bare metal to a verifiable system ready state. Open-source, single-node, offline-capable.
  actions:
    - theme: brand
      text: Getting Started
      link: /en/getting-started
    - theme: alt
      text: Product Overview
      link: /en/product

features:
  - title: Never write the wrong disk
    details: Unified serial, path, WWN and LUN identity; stops before writing when identity is missing, conflicting or ambiguous.
    link: /en/guides/host-management
  - title: No black-box installs
    details: One wizard for single and batch provisioning with preflight, per-machine settings, explicit approval and skipped records.
    link: /en/guides/install-tasks
  - title: More than a green task
    details: Checks target ESP, firmware boot target and online-return evidence; reports unverified when evidence is insufficient.
    link: /en/features
  - title: No stack assembly
    details: One binary bundles network boot, installation, block sessions, BMC virtual media, Web UI and REST API.
    link: /en/product
  - title: Block transport and sessions
    details: Read-only and COW NBD / iSCSI sessions, client binding, and impact preview before service stop or restart.
    link: /en/guides/sessions
  - title: Product boundaries
    details: Single-node, focused on Day 0/1; scope and verification levels follow real acceptance evidence.
    link: /en/guides/block-transport
---
