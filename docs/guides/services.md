# 服务配置与基础设施

> 在基础设施导航中集中管理网络服务、块传输、会话和带外能力。服务状态与影响预览可在顶栏服务下拉中直接查看。

**相关文档**: [DHCP 配置](dhcp.md) | [界面速览](web-ui.md) | [块传输](block-transport.md) | [会话中心](sessions.md) | [部署模式](deployment.md)

---

## 什么时候用

- 客户端**拿不到 IP / 引导不到系统** → 检查 DHCP、TFTP、引导选项和引导文件
- 要调整**域名解析、文件共享、SMB 安装介质或安装目录** → 在对应服务页配置
- 要开启 **NBD / iSCSI 块传输**或查看**会话中心** → 分别进入块传输设置与会话页
- 入口：**Infrastructure → Service Config / Block Transport / Sessions**

## 服务配置子页

### DHCP（/services/dhcp）

接口与子网管理：每个接口可配置一个或多个子网，独立设置 DHCP 模式（server / proxy / off）、地址池、网关、DNS、租约；三个页签：**子网管理 / 租约管理 / 预留管理**。

详见 [DHCP 配置](dhcp.md)。

### DNS（/services/dns）

本地 DNS 解析：上游转发、本地域名、A / AAAA / CNAME 记录、子网感知解析。

详见 [DNS 服务参考](../reference/dns.md)。

### NFS（/services/nfs）

网络文件共享：多挂载点管理（标签、导出路径、本地目录、只读、IP/CIDR 白名单）、连接状态与客户端列表、端口配置。

详见 [NFS 服务参考](../reference/nfs.md)。

### SMB（/services/smb）

Windows 安装介质共享：提供 SMB 安装源与凭据配置，与 Windows 安装计划、WinPE 引导及应答文件交付配合使用。

### TFTP（/services/tftp）

引导文件服务：端口与超时设置、根目录、pxelinux/grub 配置文件路径。引导文件的上传、删除与浏览在 [文件管理](files.md)；客户端架构 → 引导文件映射在 **引导选项（/boot-settings）**。

详见 [TFTP 服务参考](../reference/tftp.md)。

### 初始化脚本钩子与 Webhook（/services/baseline-hooks、/services/webhooks）

在安装前后或任务状态变化时触发基线初始化脚本与外部 Webhook 通知。Webhook 支持创建、更新、删除及测试。

### 引导选项（/boot-settings）

架构映射管理：客户端架构 → 引导文件映射表（含 Secure Boot 支持状态）、引导文件健康检查、NBP 类型切换、iPXE 脚本设置。

详见 [架构映射与 Secure Boot](../reference/boot-settings.md)。

### OS 安装目录（/netboot-catalog）

内置发行版安装菜单：发行版启停、覆盖配置、各版本本地文件状态；分组标题与顺序可在设置中配置。本地缓存统计（文件数 / 占用空间）见设置中的 Netboot 本地缓存。

详见 [网络启动目录](netboot.md)。

### 块传输（/services/block）

集中配置 NBD / iSCSI 总开关、各协议开关、监听地址、会话 TTL 与最大会话数。地址或开关变更会提示需要重启对应服务；TTL 与配额变更仅影响新会话。

详见 [块传输](block-transport.md)。

### 会话中心（/sessions）

在一个页面查看块传输会话（NBD / iSCSI）与 BMC 虚拟介质会话，支持按状态、协议、访问模式或介质模式筛选，并关联主机与安装任务。

详见 [会话中心](sessions.md)。

## 服务状态与启停

顶栏的**服务状态下拉**（以及服务页面）展示各服务运行状态与端口：

- 每个服务可单独启动 / 停止 / 重启，或一键操作全部服务
- 核心 HTTP 服务受保护，不可停止
- 配置修改后，若提示需要重启服务，在状态栏或设置页执行重启
- 停止 / 重启前会查询受影响的活跃安装任务与会话；查询加载中、失败或未完成时确认按钮禁用并提供 Retry，避免盲操作
