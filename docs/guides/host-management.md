# 主机与磁盘身份

> 登记主机并按 serial、path、WWN、LUN 统一描述目标磁盘；身份不明确时在写盘前停止。

**相关文档**：[安装任务](install-tasks.md) | [引导菜单配置](boot-config.md) | [块传输](block-transport.md) | [REST API](../reference/api-reference.md)

---

## 主机记录

入口：**Provisioning / Hosts**（`/hosts`）。

| 字段 | 说明 |
|---|---|
| 名称 | 必填，便于在批次和任务中识别 |
| MAC 地址 | 必填，统一为小写冒号格式 |
| IP | 可选；可来自 DHCP 租约、BMC 或手工登记 |
| 关联 Profile | 可选，绑定引导配置 |
| 磁盘身份 | `disk_serial`、`disk_path`、`disk_wwn`、`disk_lun` |

## 磁盘身份字段

| 字段 | 含义 |
|---|---|
| `disk_serial` | 磁盘 / RAID 逻辑盘报告的序列号 |
| `disk_path` | 安装目标路径或磁盘编号（如 `/dev/sda` 或 Windows 磁盘号） |
| `disk_wwn` | NAA / WWN 标识（部分 RAID 控制器可区分共享 serial 的盘） |
| `disk_lun` | SCSI `target:lun`（如 `0:0`、`5:0`）；多逻辑盘共享 serial 时的关键区分字段 |

QuickInstall、Hosts、批次向导、BatchDetail、InstallTaskDetail 与预检使用同一组字段与展示。

### 失败关闭

- 记录了 `disk_serial` 但本机没有盘报告该序列号 → 分区前失败，不退回裸盘号。
- 只有数值盘号时，探针必须确认该盘号对应固定安装盘且无歧义；多盘或无法确认时拒绝。
- 修改 serial 时旧 WWN/LUN 不会继续提交；需要时同时更新。
- 真实 HPE 共享 serial 双逻辑盘案例中，LUN `5:0` 选中目标盘，错误 LUN、重复 serial、变更身份与空身份均被拒绝。

## 绑定引导与远程控制

- 绑定 Profile 决定该主机下一次网络引导行为。
- WOL 支持单机与定时唤醒；BMC/IPMI 支持电源操作、虚拟介质挂载与批量操作。

## API 摘要

| 方法 | 端点 | 说明 |
|---|---|---|
| GET/POST | `/api/v1/hosts` | 列出 / 创建主机 |
| GET/PUT/DELETE | `/api/v1/hosts/{id}` | 主机详情 / 更新 / 删除 |
| POST | `/api/v1/hosts/{id}/wake` | WOL 唤醒 |
| POST | `/api/v1/hosts/{id}/power` | BMC 电源控制 |
| POST | `/api/v1/bmc/{id}/virtual-media` | 创建虚拟介质会话 |
