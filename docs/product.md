<!-- GENERATED FILE — edit docs/product/content.json and run scripts/render_product_content.py; snapshot: zh-CN/product -->

# 一个二进制，<br>跑通裸机装机全流程。

PXE / HTTP Boot / BMC 远程装机 · Windows & Linux 无人值守 · 批量交付 · 可验证

开源、可离线运行的一体化裸机装机平台：一个二进制整合 PXE / HTTP Boot / BMC 远程装机、Windows 与 Linux 无人值守安装、批量部署与审批、磁盘身份校验、块传输与虚拟介质、安装与启动验证，并提供 Web 控制台、REST API、CLI 和 MCP server。

## 开箱即用，也能把装机交给流程

### 开箱即用，不用先搭复杂基础环境

一个二进制就是整套装机平台，自带 DHCP/ProxyDHCP、TFTP、HTTP、DNS、NFS、SMB、NBD/iSCSI、Web 控制台、REST API 和 CLI。下载、启动、打开浏览器就能开始装机。

### 装机需要的能力都有

PXE、UEFI HTTP Boot、带外 BMC 虚拟介质、iPXE/PXELinux/GRUB2 引导链、Windows 与 Linux 全套无人值守安装、批量部署、磁盘身份校验、块传输、BMC 远程操作——日常装机的技术栈在一个平台里配齐。

### 多架构就绪

同一套平台按客户端架构自动下发对应引导文件（x86 BIOS/UEFI、ARM32/ARM64、RISC-V 32/64、LoongArch64），新增架构只需扩展映射与引导文件；真机验证进度以支持矩阵为准。

### 流程完整、可控

从准备镜像、预检、逐台核对配置，到显式确认、执行、批次进度与失败重试，再到最终验证，一台机器和一批机器都走同一套清晰流程。

### 多重机制保障不装错

磁盘身份用 serial / path / WWN / LUN 完整描述（RAID 多逻辑盘共享 serial 时可用 LUN 准确选盘），身份缺失或冲突时在写盘前停止；危险操作必须显式确认；装完还会核对 ESP、固件启动目标和回网证据，证据不足明确标“未验证”。

### 为自动化和 AI Agent 而生

Web UI、REST API、CLI 和 MCP 共享同一套接口与模型；CI 脚本、自动化平台和 AI Agent 都能查询主机、生成计划、执行安装和诊断启动，写操作受显式确认与权限校验约束。

## 从现有工具平滑迁移

不用推倒重来：先导入为候选，预览确认后再启用，现有配置与脚本不被静默修改。

- **Cobbler 用户**：导入 Cobbler 导出文档，生成候选的主机/配置，预览确认后再启用，不直接改动既有配置。
- **Netboot.xyz 用户**：导入 Netboot.xyz YAML/JSON 菜单与模板，或把 Netboot.xyz 作为外部启动源接入，直接在 PxeLab 的引导菜单里使用。
- **已有 Preseed / Kickstart / Autounattend 与启动模板**：通过迁移导入器导入为候选内容，逐步切换；现有脚本不用一次重写。
- **先预览、后确认**：导入过程先预览、后确认，不会静默修改已有主机、DHCP 预留、Profile 或配方。

## 一次装机，七个环节

- **准备镜像与主机**：准备镜像、应答模板、启动资产与主机记录，确认离线材料已就位。
- **生成计划并预检**：生成安装计划与 plan hash，执行预检并报告阻止原因。
- **逐台核对磁盘、模板和覆盖项**：核对每台机器的磁盘身份、应答模板、额外内核参数与 Windows WIM 索引。
- **操作员显式确认**：危险操作必须由操作员显式确认，没有自动批准路径。
- **PXE / HTTP Boot / BMC 虚拟介质启动**：按现场选择带内 PXE、UEFI HTTP Boot 或带外 BMC 虚拟介质启动目标机器。
- **校验身份并执行无人值守安装**：校验目标磁盘身份后执行 Windows 或 Linux 无人值守安装。
- **收集 ESP、固件启动与回网证据**：收集目标 ESP、固件启动目标与回网证据；证据不足明确标为未验证。

## 清楚说明不做什么。

- **单节点产品**：当前聚焦单节点交付，不宣称多节点高可用或跨站点统一调度。
- **聚焦 Day 0/1**：负责系统交付和启动证据，不替代 Day 2 配置管理、CMDB 或集群编排。
- **下游工具衔接**：Slurm、Kubernetes、GPU 栈等交给 DeepOps、Kubespray 等下游工具。

## 相关文档

- [从下载到第一次可信交付。](getting-started.md)
- [核心能力](features.md)
- [安装任务](guides/install-tasks.md)
- [块传输](guides/block-transport.md)
- [会话中心](guides/sessions.md)
- [支持矩阵](https://github.com/PxeLab/pxelab/blob/main/docs/support-matrix.md)
- [Release notes](release-notes.md)

<!-- release: v0.2.1 @ PxeLab/pxelab -->
