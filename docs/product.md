<!-- GENERATED FILE — edit docs/product/content.json and run scripts/render_product_content.py; snapshot: zh-CN/product -->

# 从裸机上电，到系统可信交付。

一个二进制，把裸机带到可验证的系统就绪。

开源、单节点、可离线运行的裸机系统交付平台：网络引导、Windows/Linux 无人值守安装、批量审批、磁盘身份校验和启动证据核验，一个二进制完成。

## 为什么是 PxeLab

### 不写错盘

用 serial、path、WWN、LUN 确认磁盘身份。面对 RAID 多逻辑盘、共享序列号或枚举顺序变化时不猜“第一块盘”；身份缺失、冲突或无法确认时，在写盘前停止。

### 不装黑盒

单机和批量安装统一经过预检、逐台配置和显式确认。被阻止的机器有明确原因和 skipped 记录，不会静默跳过预检进入安装。

### 不只报喜

任务时间线之外还检查目标 ESP、固件启动目标和回网证据。无法判断时明确显示“未验证”，Retry 不借用上一轮证据。

### 不拼技术栈

一个二进制整合 PXE 所需服务、Web UI 和 REST API。镜像、应答模板和安装介质准备好后，整个交付链路可以在隔离网络中运行。

## 一次交付怎样完成

- **准备镜像和主机**：准备本地镜像、应答模板与主机记录，确认所需离线材料已就位。
- **生成计划并预检**：服务端生成安装计划与 plan hash；客户端预检和展示阻止原因。
- **逐台核对配置**：核对磁盘身份、应答模板、额外内核参数和 Windows WIM 索引。
- **显式确认危险操作**：操作员逐台确认会清除磁盘数据的计划；没有自动批准路径。
- **引导并无人值守安装**：通过 PXE、HTTP Boot 或 BMC 虚拟介质启动，校验磁盘身份后执行安装。
- **核验交付证据**：收集目标 ESP、固件启动顺序与回网证据，再决定交付给下游工具。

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

<!-- release: v0.2.3 @ PxeLab/pxelab -->
