# 版本历史

> 本页记录真实产品变更；带 `v0.2.3` 的发布说明以仓库 `CHANGELOG.md` 和实际 Release 记录为准。

**相关文档**：[产品定位](product.md) | [快速开始](getting-started.md) | [功能特性](features.md)

---

## v0.2.3

**角色**：产品收敛 01–04 与真实硬件验收后的发布修复版本。

- 规范化 `cmd/pxelab/webdist/index.html` 仓库行尾为 LF，修复首次真实 GoReleaser release 的 dirty-state 校验失败；页面内容不变。
- 保留 `v0.2.2` tag 不重指向；本版本从修复后的 main merge commit 发布。
- 产品收敛 01–04：磁盘身份统一与失败关闭、块传输服务生命周期、共享批量装机向导、统一会话中心与服务影响预览。
- 真实硬件验收 H1–H7 通过，证据见仓库 `docs/acceptance/2026-12-16-hardware-acceptance-matrix.md`。
- Windows WinPE capsule bootstrap 在 `global.http_base` 为 `host:port` 时补齐 `http://`。
- 详细条目见 [CHANGELOG](https://github.com/PxeLab/pxelab/blob/main/CHANGELOG.md)。

---

## v0.2.2

- Windows SMB boot plan 签名 host/plan 过期的 `answer.read` capability；WinPE answer 默认文件为 `install.bat`；未注册 Windows host 被明确拒绝。
- Windows 磁盘身份、目标 ESP / 固件启动判定 `active` / `not_active` / `unverified` 与 Retry 隔离；批量装机入口、块传输配置与会话中心。
- 该版本 tag 保留用于审计；其首次 Release 因仓库行尾 dirty-state 失败，正式发布内容由 `v0.2.3` 承接。

---

## v0.2.1

- 镜像与离线材料管理、更新下载与校验、驱动交付、批量任务、SMB 服务设置等能力；具体以公开 Release 与 CHANGELOG 为准。

---

## v0.2.0

- 网络启动目录、Profile 管理、服务生命周期管理、基础 Web UI 与 REST API。

---

## v0.1.0

- 初始版本：DHCP、TFTP、HTTP、DNS、NFS、引导文件与基础 PXE 流程。
