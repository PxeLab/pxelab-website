# Sessions and Impact Preview

> See block sessions and virtual media in one place, link them to hosts and install tasks, and review the real impact before service stop or restart.

**Related docs**: [Block Transport](block-transport.md) | [Services](services.md) | [Install Tasks](install-tasks.md) | [REST API](../reference/api-reference.md)

---

![Sessions center: block sessions, status and task links](/screenshots/sessions.png)

## Unified session view

Entry: **Infrastructure → Sessions** (`/sessions`); the header "New Block Session" button opens `/block-sessions` to create NBD / iSCSI sessions.

- **Block sessions**: NBD / iSCSI with target, protocol, client, read-only/writable state, traffic and TTL.
- **Virtual media**: BMC, host, image file, mode (direct / capsule / winpe) and lifecycle state.
- Filter by type, state, protocol and BMC/host; terminal records remain visible without counting as active sessions.
- Dangerous actions (closing a session, ejecting/deleting media) require consequence confirmation.

## Global virtual media query

`GET /api/v1/virtual-media` accepts `bmc_config_id`, `host_id`, `state` and `mode` filters; invalid filter values return a field error instead of being silently widened. SQLite and memory implementations share the same semantics.

## Service stop/restart impact preview

Before stopping or restarting a service from the topbar or services page:

1. Fetch active install tasks, active block sessions and active virtual media sessions.
2. Match affected scope by service/protocol and list concrete tasks and sessions.
3. Disable confirmation and offer Retry while the query is loading, failed or incomplete; stale responses cannot overwrite the current preview.
4. After confirmation, actual task and session changes can be verified in task detail and the sessions page.

In real hardware acceptance, while an active Windows install was in `dism`, the preview listed the active task and NBD session; stopping NBD closed the port until restart, and stopping SMB made the task fail at `dism-apply`, matching the preview.

## API summary

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/block/sessions` | Live block sessions |
| GET | `/api/v1/virtual-media` | Global virtual media sessions with filters |
| GET | `/api/v1/netboot/tasks` | Active and historical install tasks |
| GET | `/api/v1/services` | Service status |
