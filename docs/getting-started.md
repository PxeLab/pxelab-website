# 快速开始

> 目标：从下载、校验到完成第一次可验证的系统交付。

**相关文档**：[产品定位](product.md) | [功能特性](features.md) | [安装任务](guides/install-tasks.md) | [主机与磁盘身份](guides/host-management.md)

---

## 系统要求

| 项目 | 要求 |
|------|------|
| 服务端平台 | Linux amd64、Windows amd64、macOS amd64 / arm64（以实际 Release 资产为准） |
| 内存 / 磁盘 | 建议至少 512 MB / 1 GB；镜像与安装介质另计 |
| 网络 | DHCP server 模式需要管理员/root 权限与 UDP 67；ProxyDHCP 可配合现有 DHCP |

下载前请确认镜像、应答模板与所需离线材料已准备就绪。

---

## 下载与安装

以下以 Linux amd64、`v0.2.3` 为例。其他平台请从 [Releases](https://github.com/PxeLab/pxelab/releases) 下载对应资产。

> **前置条件**：本页链接统一指向 `PxeLab/pxelab` 的 `v0.2.3`。若该仓库最新 Release 尚未同步到 `v0.2.3`，对应资产可能暂时无法下载；请以 [Releases](https://github.com/PxeLab/pxelab/releases) 页面实际显示的版本与资产为准。

```bash
VERSION=0.2.3
curl -LO "https://github.com/PxeLab/pxelab/releases/download/v${VERSION}/pxelab_${VERSION}_linux_amd64.tar.gz"
curl -LO "https://github.com/PxeLab/pxelab/releases/download/v${VERSION}/pxelab_${VERSION}_checksums.txt"
sha256sum -c "pxelab_${VERSION}_checksums.txt" --ignore-missing
tar xzf "pxelab_${VERSION}_linux_amd64.tar.gz"
```

Windows 下载 `pxelab_<版本>_windows_amd64.zip` 并解压出 `pxelab.exe`；macOS 下载对应的 `darwin_amd64` 或 `darwin_arm64` `.tar.gz`。

> Release 资产命名统一为 `pxelab_<版本>_<系统>_<架构>`（Windows 为 `.zip`，其余为 `.tar.gz`），校验文件为 `pxelab_<版本>_checksums.txt`。

### 从源码构建

```bash
git clone https://github.com/PxeLab/pxelab.git
cd pxelab
make build
```

---

## 启动服务

```bash
# Linux / macOS
sudo ./pxelab

# Windows（管理员）
pxelab.exe --mode server
```

打开 **`http://localhost:8080`**。

默认启动 HTTP 服务。DHCP、TFTP、DNS、NFS、SMB、NBD、iSCSI 等按实际场景在 Web UI 或配置中启用。已有 DHCP 环境可使用 ProxyDHCP，不必替换现有地址分配服务。

同一套能力还提供 REST API、CLI（`pxelabctl`）与 MCP server（stdio / Streamable HTTP）；CLI 与 MCP 沿用权限和显式确认机制，不会绕过危险操作确认。

---

## 第一次交付

1. **准备网络**：配置装机网段、DHCP 模式与所需引导服务。
2. **准备镜像与模板**：导入本地镜像，选择与系统匹配的应答模板；Windows 安装还需准备 SMB 安装介质或本地源。
3. **登记主机**：记录 MAC 与磁盘身份（serial / path / WWN / LUN）。RAID 多逻辑盘或共享序列号环境应补充可区分身份。
4. **打开快速装机**：选择主机、镜像和模板，核对每台机器的预检、磁盘身份、模板与覆盖项，然后逐台显式确认。
5. **启动目标机器并验收**：通过 PXE、HTTP Boot 或 BMC 虚拟介质启动，在批次和任务详情查看进度、失败原因与最终证据结论。

> 安装可能清除目标磁盘数据。确认前请逐台核对预检结果和最终配置。

详细说明见[安装任务指南](guides/install-tasks.md)、[主机与磁盘身份](guides/host-management.md)、[块传输](guides/block-transport.md)和[会话中心](guides/sessions.md)。
