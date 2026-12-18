# 块传输（NBD / iSCSI）

> 通过 NBD 或 iSCSI 暴露本地镜像；支持只读和 COW 可写会话、客户端绑定、服务启停与影响预览。

**相关文档**：[会话中心](sessions.md) | [服务配置](services.md) | [快速开始](../getting-started.md) | [REST API](../reference/api-reference.md)

---

## 配置

块传输由 `block.enabled` 总开关控制，NBD 与 iSCSI 可独立配置与启停：

- disabled 服务仍在服务列表中可见，但不会绑定监听端口；手动启动不会绕过 disabled。
- 地址/开关变更返回 `restart_required`，需要在服务页重启；TTL 与配额变更通过线程安全 setter 只影响新会话。
- 可分别配置监听地址、最大会话数、默认 TTL 等。

![块传输设置：NBD / iSCSI 总开关与监听地址](/screenshots/services-block.png)

## 会话类型

| 类型 | 行为 |
|---|---|
| 只读会话 | 客户端只能读取镜像；写请求被拒绝 |
| 可写会话 | 强制提供有效 `client_ip`，写入进入每会话 COW overlay，源镜像保持不变；关闭会话后 overlay 丢弃 |

- 客户端绑定：可写会话必须提供可用的 `client_ip`，不能把管理请求来源误当成 initiator 地址。
- 会话导出名与目标由服务端分配，支持列表、关闭与 TTL 到期清理。
- 真实 initiator 验收覆盖 NBD 与 open-iscsi 只读、COW 写回读、断连重连、关闭后拒绝以及错误客户端拒绝。

## 服务与影响

- 服务页显示 NBD / iSCSI 状态与端口；停止/重启前会预览受影响任务和活跃会话。
- 影响查询失败或仍在加载时，确认按钮禁用并支持 Retry，避免盲操作。
- 集中查看会话见[会话中心](sessions.md)。

## API 摘要

| 方法 | 端点 | 说明 |
|---|---|---|
| GET/PUT | `/api/v1/settings/block` | 读取 / 更新块传输配置 |
| POST | `/api/v1/services/nbd/start\|stop\|restart` | NBD 服务生命周期 |
| POST | `/api/v1/services/iscsi/start\|stop\|restart` | iSCSI 服务生命周期 |
| POST | `/api/v1/block/sessions` | 创建只读或 COW 会话 |
| GET | `/api/v1/block/sessions` | 列出活跃会话 |
| DELETE | `/api/v1/block/sessions/{id}` | 关闭会话 |
