# Hosts, Disk Identity and Provisioning Tasks

> Single-machine and batch installs share QuickInstall / InstallWizard: preflight, per-machine settings, explicit approval, execution and verification.

**Related docs**: [Getting Started](../getting-started.md) | [Hosts & Disk Identity](host-management.md) | [Answer Templates](answer-templates.md) | [REST API Reference](../reference/api-reference.md)

---

## Shared flow

```text
Select image and hosts → Preflight → Per-machine settings → Explicit approval → Execute → Verify
```

- Single and batch entry points submit to `POST /api/v1/batches`; the legacy create path is not used by the Web UI.
- The server builds the install plan and `plan_hash`; an operator must explicitly confirm dangerous side effects—there is no automatic approval.
- Each machine can override `answer_template_id`, `extra_cmdline` and `wim_index`; omitted values inherit the batch defaults.
- Machines blocked by client preflight are carried in `skipped` and never enter machines, confirmation or execution.

![Quick Install: per-machine preflight and explicit approval](/screenshots/install-wizard.png)

![Install task: Boot verified evidence and timeline](/screenshots/batch-evidence.png)

## Create and confirm a batch

1. Open QuickInstall and choose the image and hosts.
2. Preflight checks disk identity, image readiness, template type and overrides.
3. The server creates an `awaiting_confirmation` batch and returns each machine's `plan_hash` and dangerous side effects.
4. After review, confirm via `POST /api/v1/batches/{id}/confirm` or the UI with each `plan_hash`.
5. The batch becomes `running`; Dashboard work queue and batch detail show progress, failure reasons and retry.

## Disk identity

Host and per-machine batch inputs accept `disk_serial`, `disk_path`, `disk_wwn` and `disk_lun`. Add WWN/LUN for RAID logical disks or shared serials; missing, conflicting or ambiguous identity fails closed before disk writes. See [Hosts & Disk Identity](host-management.md).

## Failure, Retry and evidence

- Failed tasks are failure-locked until Retry; Retry resets the queue to `pending` and increments `attempt`.
- Retry only uses evidence from the current attempt; old attempt records remain in history but do not prove the new attempt.
- Task detail exposes stage history, disk target, target ESP / firmware boot verdict and online-return evidence; insufficient evidence is shown as unverified.
- Windows and Linux share the task state machine and verification view; see repository `docs/windows-deployment.md` and `docs/linux-install-guide.md` for installer details.

## API summary

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/netboot/tasks` | Task list |
| GET | `/api/v1/netboot/tasks/{id}` | Task detail and stage history |
| POST | `/api/v1/batches` | Create provisioning batch |
| GET | `/api/v1/batches/{id}` | Batch and per-machine state |
| POST | `/api/v1/batches/{id}/confirm` | Explicitly confirm plan |
| POST | `/api/v1/install-tasks/{id}/retry` | Retry a failed task |

> An install can erase the target disk. Review preflight and final settings per machine before confirming.
