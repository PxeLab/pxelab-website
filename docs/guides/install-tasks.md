# 安装任务与批量装机

> 单机与批量安装统一经 QuickInstall / InstallWizard：预检、逐台配置、显式确认、执行与验收。

**相关文档**：[快速开始](../getting-started.md) | [主机与磁盘身份](host-management.md) | [应答模板](answer-templates.md) | [REST API](../reference/api-reference.md)

---

## 统一流程

```text
选择镜像与主机 → 预检 → 逐台配置 → 显式确认 → 执行 → 验收
```

- 单机与批量入口都提交到 `POST /api/v1/batches`，不再使用 legacy 建单路径。
- 服务端生成安装计划与 `plan_hash`；操作员必须显式确认危险副作用，没有自动批准。
- 每台机器可覆盖 `answer_template_id`、`extra_cmdline`、`wim_index`；缺省继承批次默认值。
- 客户端预检阻止的机器以 `skipped` 进入批次报告，不进入 machines / 确认 / 执行。

![快速装机：逐台预检与显式确认](/screenshots/install-wizard.png)

![安装任务：Boot verified 证据与时间线](/screenshots/batch-evidence.png)

## 创建与确认批次

1. 打开快速装机（QuickInstall），选择镜像与主机。
2. 提交前预检：核对磁盘身份、镜像可用性、模板类型与覆盖值。
3. 服务端创建 `awaiting_confirmation` 批次并返回每台机器的 `plan_hash` 与危险副作用。
4. 操作员核对后调用 `POST /api/v1/batches/{id}/confirm` 或确认页面，逐台提交 `plan_hash`。
5. 批次进入 `running`；Dashboard 工作队列和批次详情显示进度、失败原因与重试入口。

## 磁盘身份

主机与批次逐台配置统一接受 `disk_serial`、`disk_path`、`disk_wwn`、`disk_lun`。多逻辑盘或共享序列号环境应补充 WWN/LUN；身份缺失、冲突或不明确时在写盘前 fail-closed。详见[主机与磁盘身份](host-management.md)。

## 失败、Retry 与证据

- 失败任务进入 failure lock；在 UI/API Retry 后队列为 `pending`，`attempt` 递增。
- Retry 仅使用当前 attempt 的安装证据；上一轮记录保留在历史中但不会为新一轮兜底。
- 任务详情展示阶段历史、磁盘目标、目标 ESP / 固件启动结论与回网证据；证据不足时显示未验证。
- Windows 与 Linux 使用同一任务状态机与验收视图；具体安装方式见 [Windows 部署文档](https://github.com/PxeLab/pxelab/blob/main/docs/windows-deployment.md) 和 [Linux 安装指南](https://github.com/PxeLab/pxelab/blob/main/docs/linux-install-guide.md)。

## API 摘要

| 方法 | 端点 | 说明 |
|---|---|---|
| GET | `/api/v1/netboot/tasks` | 任务列表 |
| GET | `/api/v1/netboot/tasks/{id}` | 任务详情与阶段历史 |
| POST | `/api/v1/batches` | 创建装机批次 |
| GET | `/api/v1/batches/{id}` | 批次与逐机状态 |
| POST | `/api/v1/batches/{id}/confirm` | 显式确认计划 |
| POST | `/api/v1/install-tasks/{id}/retry` | Retry 失败任务 |

> 安装可能清除目标磁盘数据；确认前请逐台核对预检结果和最终配置。
