# 会话中心与影响预览

> 在一个地方查看块会话与虚拟介质会话，关联主机和安装任务，并在服务停止/重启前核对真实影响。

**相关文档**：[块传输](block-transport.md) | [服务配置](services.md) | [安装任务](install-tasks.md) | [REST API](../reference/api-reference.md)

---

![会话中心：块会话、状态与任务关联](/screenshots/sessions.png)

## 统一会话视图

入口：**基础设施 → 会话中心**（`/sessions`）；页头“新建块会话”按钮进入 `/block-sessions` 创建 NBD / iSCSI 会话。

- **块会话**：NBD / iSCSI，显示目标、协议、客户端、只读/可写状态、流量与 TTL。
- **虚拟介质**：显示 BMC、主机、镜像文件、模式（direct / capsule / winpe）与生命周期状态。
- 支持按类型、状态、协议、BMC/主机过滤；终态记录可见但不会误算为活跃会话。
- 危险操作（关闭会话、卸载/删除介质）前有后果确认。

## 全局虚拟介质查询

`GET /api/v1/virtual-media` 支持 `bmc_config_id`、`host_id`、`state`、`mode` 过滤；非法过滤值返回字段错误而不是静默放宽。SQLite 与内存实现语义一致。

## 服务停止/重启影响预览

在顶栏服务状态或服务页面停止/重启服务前：

1. 拉取活跃安装任务、活跃块会话、活跃虚拟介质会话。
2. 按服务/协议匹配影响范围，列出具体任务与会话。
3. 查询加载中、失败或未完成时禁用确认并提供 Retry；旧查询响应不会覆盖当前预览。
4. 确认后执行实际服务操作，任务与会话的真实变化可在任务详情和会话页核对。

真实硬件验收中，活跃 Windows 安装处于 `dism` 时预览列出了活动任务与 NBD 会话；停止 NBD 后端口关闭并随恢复重新开放，停止 SMB 后任务真实失败于 `dism-apply`，预览与实际影响一致。

## API 摘要

| 方法 | 端点 | 说明 |
|---|---|---|
| GET | `/api/v1/block/sessions` | 活跃块会话 |
| GET | `/api/v1/virtual-media` | 全局虚拟介质会话（过滤） |
| GET | `/api/v1/netboot/tasks` | 活跃与历史安装任务 |
| GET | `/api/v1/services` | 服务状态 |
