# Block Transport (NBD / iSCSI)

> Expose local images over NBD or iSCSI with read-only and COW writable sessions, client binding, service lifecycle and impact preview.

**Related docs**: [Sessions](sessions.md) | [Services](services.md) | [Getting Started](../getting-started.md) | [REST API](../reference/api-reference.md)

---

## Configuration

Block transport is controlled by `block.enabled`; NBD and iSCSI can be configured and started independently:

- Disabled services stay visible in the service list but do not bind a listening socket; manual Start does not bypass disabled configuration.
- Address/switch changes return `restart_required` and require a service restart; TTL and quota changes use thread-safe setters that affect only new sessions.
- Listen address, session limit and default TTL are configurable per protocol.

![Block transport settings: NBD / iSCSI switches and listen addresses](/screenshots/services-block.png)

## Session types

| Type | Behavior |
|---|---|
| Read-only | Client can read the image; write requests are rejected |
| Writable | Requires a valid `client_ip`; writes go to a per-session COW overlay so the source image is unchanged; overlay is discarded on close |

- Client binding: writable sessions must supply a usable initiator `client_ip`; the management request peer is not assumed to be the initiator.
- Exports and targets are allocated by the server; sessions can be listed, closed or expired by TTL.
- Real initiator testing covers NBD and open-iscsi read-only, COW write/readback, disconnect/reconnect, post-close rejection and wrong-client rejection.

## Services and impact

- The service page shows NBD / iSCSI status and ports; stop/restart previews affected tasks and active sessions.
- While the impact query is loading or failed, confirmation is disabled with Retry to prevent blind operations.
- See [Sessions](sessions.md) for centralized session management.

## API summary

| Method | Endpoint | Description |
|---|---|---|
| GET/PUT | `/api/v1/settings/block` | Read / update block transport config |
| POST | `/api/v1/services/nbd/start\|stop\|restart` | NBD service lifecycle |
| POST | `/api/v1/services/iscsi/start\|stop\|restart` | iSCSI service lifecycle |
| POST | `/api/v1/block/sessions` | Create read-only or COW session |
| GET | `/api/v1/block/sessions` | List live sessions |
| DELETE | `/api/v1/block/sessions/{id}` | Close a session |
