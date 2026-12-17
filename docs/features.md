<!-- GENERATED FILE — edit docs/product/content.json and run scripts/render_product_content.py; snapshot: zh-CN/features -->

# 一个平台，覆盖整条装机栈

从引导、无人值守安装到验证、自动化和迁移，日常装机的技术栈在一个平台里配齐。

## 核心能力

### 引导方式

带内 PXE（BIOS/UEFI；有 DHCP 用 ProxyDHCP，无 DHCP 由内置 DHCP 提供地址）、UEFI HTTP Boot、带外 BMC/IPMI 虚拟介质（不依赖目标机 DHCP）

### 引导器与客户端架构

iPXE（多架构 EFI，含 Secure Boot 变体）、PXELinux、GRUB2 EFI（含 shim/Secure Boot）；按架构映射 DHCP NBP 与链式加载；覆盖 x86 BIOS、UEFI IA32/x64、ARM32/ARM64、RISC-V 32/64、LoongArch64

### 网络服务与协议

DHCP / ProxyDHCP、TFTP、HTTP、DNS、NFS、SMB、NBD、iSCSI

### Windows 无人值守

本地 ISO、WinPE/wimboot、SMB 安装介质、DISM、WIM 索引、驱动交付、应答模板

### Linux 无人值守

本地镜像 + Preseed、Kickstart、AutoYaST、Autoinstall

### 单机与批量装机

QuickInstall 统一向导：预检 → 逐台配置 → 显式确认 → 执行 → 验证；批次进度、失败原因与重试

### 磁盘身份校验

serial / path / WWN / LUN；多逻辑盘准确选盘，身份缺失或冲突在写盘前停止

### 块传输与介质

NBD/iSCSI 只读与 COW 会话、客户端绑定、SMB 安装介质、虚拟介质管理

### 服务与会话安全

块会话和虚拟介质集中查看；停止或重启服务前预览受影响的任务与会话

### 自动化与 AI 集成

Web 控制台、REST API、CLI（pxelabctl）、MCP server（stdio / Streamable HTTP），共享同一套能力与权限确认

### 三方生态与迁移

导入 Cobbler 导出、Netboot.xyz YAML/JSON、应答文件（preseed/kickstart/autounattend）与启动模板；Ansible inventory 导出、下游 handoff、启动诊断、PxeLab Hub 可导入内容

## 整条装机栈，一个二进制配齐。

从网络引导、无人值守安装到块传输、BMC 和自动化，能力在同一平台内协同工作。

### DHCP / TFTP / HTTP / DNS / NFS

DHCP server / proxy / off、TFTP、HTTP、DNS 与 NFS；支持带内 PXE（BIOS/UEFI）、ProxyDHCP、UEFI HTTP Boot、iPXE / PXELinux / GRUB2 EFI 与多架构映射。

PXE · HTTP Boot · iPXE · GRUB2

### 虚拟介质与带外操作

BMC / IPMI 电源操作、虚拟介质挂载，以及与主机和安装任务的关联；目标机无 DHCP 时也可通过带外虚拟介质启动安装。

BMC · IPMI · Virtual Media · WOL

### 集中查看会话与影响预览

NBD/iSCSI 只读及 COW 会话、客户端绑定与虚拟介质集中查看；停止或重启服务前预览受影响任务与会话。

NBD · iSCSI · COW · Impact Preview

### Web UI、REST API、CLI 与 MCP

Web 控制台、REST API、CLI（pxelabctl）和 MCP server（stdio / Streamable HTTP）共享同一套能力与权限确认；支持 Cobbler / Netboot.xyz / 应答文件迁移导入与 PxeLab Hub 内容。

REST API · CLI · MCP · Hub

## 关键路径，上过真机

不只依赖单元测试，也不把“能 PXE 启动”包装成“所有系统都已验证”。完整证据见真实硬件验收矩阵，验证边界同样公开。

- **H3 / H7 Dell PowerEdge R430：完整 Windows Server 2022 交付闭环**：从预检、创建批次、显式确认，到 PXE/WinPE 获取答案文件、安装完成，最终记录 done / bootentry-ok。固件启动目标与安装写入目标均为 disk 1、ESP offset 1048576，结论为 active。
- **H1 / H2 HPE ProLiant DL360 Gen9：共享 serial 的 RAID 多逻辑盘选盘**：两块逻辑盘报告相同 serial，使用 LUN 5:0 选中目标 disk 1。错误 LUN、仅提供重复 serial、变更 serial 和空身份均被拒绝；真实安装脚本在 diskpart / smb / dism 之前停止。验证边界：未执行完整 Windows OS 安装。
- **H5 真实 NBD/iSCSI initiator：不是只检查端口**：已验证只读、COW 写入与读回、断连重连、关闭后拒绝和错误客户端拒绝；源镜像前后哈希一致。
- **H6 服务影响不是静态提示**：活跃 Windows 安装期间，SMB/NBD 影响预览能列出真实任务和会话；停止 SMB 后，正在执行 DISM 的任务按预期失败并留下明确错误。

- [平台能力 / 块传输](guides/block-transport.md)
- [会话中心](guides/sessions.md)
- [硬件验收证据](https://github.com/PxeLab/pxelab/blob/main/docs/acceptance/2026-12-16-hardware-acceptance-matrix.md)
