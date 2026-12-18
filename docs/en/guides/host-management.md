# Hosts and Disk Identity

> Register hosts and describe the target disk with serial, path, WWN and LUN; stop before writing when identity is unresolved.

**Related docs**: [Install Tasks](install-tasks.md) | [Boot Profiles](boot-config.md) | [Block Transport](block-transport.md) | [REST API](../reference/api-reference.md)

---

## Host record

Entry: **Provisioning / Hosts** (`/hosts`).

| Field | Description |
|---|---|
| Name | Required; identifies the machine in batches and tasks |
| MAC address | Required; lowercase colon-separated format |
| IP | Optional; from DHCP lease, BMC or manual entry |
| Profile | Optional boot profile binding |
| Disk identity | `disk_serial`, `disk_path`, `disk_wwn`, `disk_lun` |

## Disk identity fields

| Field | Meaning |
|---|---|
| `disk_serial` | Serial reported by the disk / RAID logical disk |
| `disk_path` | Install target path or disk number (e.g. `/dev/sda` or Windows disk number) |
| `disk_wwn` | NAA / WWN identifier when the controller exposes one |
| `disk_lun` | SCSI `target:lun` (e.g. `0:0`, `5:0`); key discriminator for shared-serial logical disks |

QuickInstall, Hosts, the batch wizard, BatchDetail, InstallTaskDetail and preflight share this field set and presentation.

### Fail closed

- A recorded `disk_serial` that no disk reports fails before partitioning; it never falls back to a bare disk number.
- A numeric disk number alone must be confirmed as an unambiguous fixed install target; multiple or ambiguous disks are refused.
- Changing serial does not carry over old WWN/LUN values; update them explicitly when needed.
- In real HPE dual-logical-disk testing with shared serial, LUN `5:0` selected the target while a wrong LUN, duplicate serial, changed identity and empty identity all failed closed.

## Boot binding and remote control

- Binding a Profile controls the host's next network boot behavior.
- WOL supports one-off and scheduled wake; BMC/IPMI supports power actions, virtual media mounting and batch operations.

## API summary

| Method | Endpoint | Description |
|---|---|---|
| GET/POST | `/api/v1/hosts` | List / create hosts |
| GET/PUT/DELETE | `/api/v1/hosts/{id}` | Host detail / update / delete |
| POST | `/api/v1/hosts/{id}/wake` | WOL wake |
| POST | `/api/v1/hosts/{id}/power` | BMC power control |
| POST | `/api/v1/bmc/{id}/virtual-media` | Create virtual media session |
