# 界面速览

> PxeLab Web 界面全览：侧边栏结构、每个页面做什么、顶栏功能。详细操作见各功能指南。

**相关文档**: [仪表板](dashboard.md) | [安装任务](install-tasks.md) | [服务配置](services.md) | [块传输](block-transport.md) | [会话中心](sessions.md)

---

## 侧边栏结构

```
概览
└─ 仪表板（/）

Provisioning
├─ 快速装机（/quick-install）
├─ 主机管理（/hosts → /hosts/:id）
├─ 安装任务（/install-tasks）
├─ 批次（/batches → /batches/:id）
├─ 应答模板（/answer-templates）
├─ 引导配置（/profiles）
└─ Recipe Lab（/recipe-lab）

资源
├─ 系统镜像（/os-images）
├─ 文件管理（/files）
├─ Hub（/store）
├─ 网络启动目录（/netboot-catalog）
└─ 基线（/baselines）

Infrastructure
├─ 服务配置 ▸（二级子导航）
│   ├─ DHCP（/services/dhcp）
│   ├─ DNS（/services/dns）
│   ├─ NFS（/services/nfs）
│   ├─ SMB（/services/smb）
│   ├─ TFTP（/services/tftp）
│   ├─ 初始化脚本钩子（/services/baseline-hooks）
│   └─ Webhooks（/services/webhooks）
├─ 块传输（/services/block）
├─ 会话中心（/sessions）
├─ 带外管理（/bmc）
├─ 网络唤醒（/wol）
├─ 网络诊断（/network）
├─ 访问控制（/access-control）
├─ 引导选项（/boot-settings）
└─ 迁移（/migrate）

监控
├─ 事件日志（/events）
├─ 审计日志（/audit-logs）
├─ 实时日志（/logs）
└─ 诊断（/diagnostics）

底部
└─ 设置（设置弹窗）
```

## 逐页介绍

### 概览

![仪表板](/screenshots/dashboard.png)

| 页面 | 入口 | 做什么 | 详细 |
|------|------|--------|------|
| **仪表板** | 概览 → 仪表板 | 全局状态：工作队列、统计卡片、服务概览、流量图表、最近事件、在线主机 | [仪表板](dashboard.md) |

### Provisioning

| 页面 | 入口 | 做什么 | 详细 |
|------|------|--------|------|
| **快速装机** | 顶栏 Quick Install 或 Provisioning → 快速装机 | 单机与批量安装统一入口：选择镜像与主机、预检、逐台配置、显式确认、批次进度与验收 | [安装任务](install-tasks.md) |
| **主机管理** | Provisioning → 主机管理 | 主机 CRUD、MAC 登记、磁盘身份（serial / path / WWN / LUN）、绑定引导配置、在线状态 | [主机与磁盘身份](host-management.md) |
| **安装任务** | Provisioning → 安装任务 | 安装任务列表、逐机配置、预检与确认、任务详情、阶段历史、ESP / 固件启动证据与 Retry | [安装任务](install-tasks.md) |
| **批次** | Provisioning → 批次 | 批次列表与详情：逐台状态、skipped 记录、确认、暂停 / 恢复、失败重试与批次报告 | [安装任务](install-tasks.md) |
| **应答模板** | Provisioning → 应答模板 | 预设 / 自定义应答文件模板、版本管理与校验 | [应答文件模板](answer-templates.md) |
| **引导配置** | Provisioning → 引导配置 | Profile 管理、脚本版本控制、按主机绑定引导行为 | [引导菜单配置](boot-config.md) |
| **Recipe Lab** | Provisioning → Recipe Lab | 安装配方与内容包实验能力（与内容知识库、诊断配合） | - |

### 资源

| 页面 | 入口 | 做什么 | 详细 |
|------|------|--------|------|
| **系统镜像** | 资源 → 系统镜像 | ISO 上传、导入、挂载、解压与文件浏览 | [OS 镜像管理](os-images.md) |
| **文件管理** | 资源 → 文件管理 | 引导文件与共享文件的上传、删除与浏览 | [文件管理](files.md) |
| **Hub** | 资源 → Hub（/store） | PxeLab Hub：查看来源、所需本地镜像和验证状态后导入内容 | - |
| **网络启动目录** | 资源 → 网络启动目录 | 内置发行版安装目录、分组、本地文件状态与缓存统计 | [网络启动目录](netboot.md) |
| **基线** | 资源 → 基线 | 基线脚本与初始化钩子配置 | - |

### Infrastructure

| 页面 | 入口 | 做什么 | 详细 |
|------|------|--------|------|
| **服务配置** | Infrastructure → 服务配置 | 二级子导航统一管理 DHCP、DNS、NFS、SMB、TFTP、初始化脚本钩子与 Webhooks | [服务配置](services.md) |
| **块传输** | Infrastructure → 块传输 | NBD / iSCSI 总开关、监听地址、会话 TTL、最大会话数与会话操作 | [块传输](block-transport.md) |
| **会话中心** | Infrastructure → 会话中心 | 块会话与虚拟介质统一视图、过滤、关闭会话 / 卸载介质确认 | [会话中心](sessions.md) |
| **带外管理** | Infrastructure → 带外管理 | BMC/IPMI 电源控制、虚拟介质挂载、批量操作 | [BMC 带外管理](bmc.md) |
| **网络唤醒** | Infrastructure → 网络唤醒 | WOL 网络唤醒、定时调度 | [WOL 网络唤醒](wol.md) |
| **网络诊断** | Infrastructure → 网络诊断 | Ping / Traceroute，流式输出 | [网络诊断](network-diagnostics.md) |
| **访问控制** | Infrastructure → 访问控制 | MAC 黑白名单、未授权设备处理 | [访问控制](access-control.md) |
| **引导选项** | Infrastructure → 引导选项 | 客户端架构 → 引导文件映射、Secure Boot 状态、NBP 与 iPXE 脚本 | [架构映射与 Secure Boot](../reference/boot-settings.md) |
| **迁移** | Infrastructure → 迁移 | 从 PXELinux / 现有配置迁移的辅助入口 | [PXELinux 兼容与迁移](pxelinux-migration.md) |

### 监控

| 页面 | 入口 | 做什么 | 详细 |
|------|------|--------|------|
| **事件日志** | 监控 → 事件日志 | 实时事件流（DHCP / 引导 / 唤醒 / 带外操作等） | [监控](monitoring.md) |
| **审计日志** | 监控 → 审计日志 | 配置与操作变更的审计记录 | [监控](monitoring.md) |
| **实时日志** | 监控 → 实时日志 | 多面板日志流，按服务过滤 | [监控](monitoring.md) |
| **诊断** | 监控 → 诊断 | 启动与任务诊断辅助 | [故障排查](../troubleshooting.md) |

### 设置

| 入口 | 做什么 | 详细 |
|------|--------|------|
| **设置**（底部弹窗） | 通用配置、引导配置、Netboot、服务自启动、日志管理、关于与版本更新 | [设置](settings.md) |

---

## 顶栏功能

### 全局 Quick Install

顶栏提供 **Quick Install** 快捷入口，打开统一的快速装机向导。

### 服务状态下拉

顶栏右侧的服务状态指示器，点击展开：

- 各服务运行状态（运行中 / 已停止 / 错误 / 过渡态）与端口
- 每个服务可单独启动 / 停止 / 重启，或一键全部操作
- 停止 / 重启前预览受影响的活跃任务与会话；查询失败时禁用确认并提供 Retry
- 5 秒自动轮询刷新

### 通知中心

铃铛图标：实时系统通知与历史通知。

### 搜索 / 命令面板（⌘K / Ctrl+K）

- 快速跳转到任意页面
- 显示最近访问页面
- 搜索功能与设置项

### 语言与主题

- 中 / 英文一键切换
- 亮色 / 暗色 / 跟随系统三态主题，主色与圆角可调
