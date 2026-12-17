<!-- GENERATED FILE — edit docs/product/content.json and run scripts/render_product_content.py; snapshot: zh-CN/features -->

# 围绕完整交付链构建

从预检、审批到安装和证据核验，覆盖 Windows 与 Linux 交付。

## 核心能力

### 单机与批量装机

统一预检、逐台配置、危险操作确认、批次进度、失败原因与重试，单机和批量共用同一个装机向导。

### Windows 无人值守

本地 ISO、WinPE / wimboot、SMB 安装介质、DISM、WIM 索引、驱动交付，以及 ESP 与固件启动证据核验。

### Linux 无人值守

基于本地镜像和应答模板覆盖 Preseed、Kickstart、AutoYaST、Autoinstall 等安装路径。

### 磁盘身份

统一 serial、path、WWN、LUN；支持 RAID 多逻辑盘选盘、重复身份拒绝和写盘前身份确认。

### 块传输与介质

NBD / iSCSI 只读及 COW 会话、客户端绑定、SMB 安装介质和虚拟介质管理。

### 证据、自动化与扩展

任务时间线、启动证据、事件与审计、Web UI、REST API，以及 PxeLab Hub 可导入内容。

## 完整交付链背后的单节点平台。

协议与架构是基础，产品重点是可验证的系统交付。

### DHCP / TFTP / HTTP / DNS / NFS

DHCP server / proxy / off、TFTP、HTTP、DNS 与 NFS；支持 BIOS / UEFI 和客户端架构映射。

PXE · HTTP Boot · DNS · NFS

### 虚拟介质与带外操作

BMC / IPMI 电源操作、虚拟介质挂载，以及与主机和安装任务的关联。

BMC · IPMI · Virtual Media · WOL

### 集中查看会话与影响预览

统一查看块会话和虚拟介质；停止或重启服务前预览受影响任务与会话。

NBD · iSCSI · COW · Impact Preview

### Web UI、REST API 与 Hub

完整 REST API、审计与事件记录，以及 PxeLab Hub 可导入的网络启动内容和模板。

REST API · Audit · Events · Hub

## 不靠口号，靠可追溯证据

以下结论来自真实硬件与软件验收矩阵，完整证据保存在仓库验收文档中。

- **H3 / H7 Dell R430 完整 Windows 交付**：从真实磁盘表识别目标 PERC 逻辑盘，完成 Windows 安装，并记录目标 ESP disk 1 / offset 1048576 与 active 固件启动结论。
- **H1 / H2 HPE 共享序列号多逻辑盘选盘**：两块 RAID 逻辑盘报告相同 serial；LUN 5:0 选中目标盘，错误 LUN、重复 serial、变更身份与空身份在写盘前 fail-closed。
- **H5 / H6 块传输与服务影响可验证**：真实 NBD / iSCSI initiator 的只读、COW、断连重连与错误客户端拒绝；活跃安装期间停止服务会实际影响任务的预览与结果可核对。

- [底层平台 / 块传输](guides/block-transport.md)
- [会话中心](guides/sessions.md)
- [硬件验收证据](https://github.com/PxeLab/pxelab/blob/main/docs/acceptance/2026-12-16-hardware-acceptance-matrix.md)
