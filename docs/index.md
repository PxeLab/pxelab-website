---
layout: home

hero:
  name: PxeLab
  text: "一个二进制，跑通裸机装机全流程。"
  tagline: "开源、可离线运行的一体化裸机装机平台。PXE / HTTP Boot / BMC 远程装机、Windows 与 Linux 无人值守、批量交付与验证。"
  actions:
    - theme: brand
      text: 快速开始
      link: /getting-started
    - theme: alt
      text: 产品定位
      link: /product

features:
  - title: 整条装机栈，一个二进制
    details: "内置 DHCP/ProxyDHCP、TFTP、HTTP、DNS、NFS、SMB、NBD/iSCSI、iPXE/PXELinux/GRUB2 多架构映射、Web UI、REST API、CLI 与 MCP。"
    link: /features
  - title: Windows + Linux 混合批量
    details: "QuickInstall 统一向导：预检 → 逐台配置 → 显式确认 → 执行 → 验证；批次进度、失败原因与重试。"
    link: /guides/install-tasks
  - title: 多逻辑盘准确选盘
    details: "serial / path / WWN / LUN 完整磁盘身份；身份缺失或冲突在写盘前 fail-closed。"
    link: /guides/host-management
  - title: 真机验证的启动证据
    details: "分开记录安装进度与启动验证结论，核对 ESP、固件启动目标与回网证据；证据不足明确未验证。"
    link: /features
  - title: 块传输、会话与服务安全
    details: "NBD/iSCSI 只读与 COW 会话、客户端绑定、虚拟介质管理，停止或重启服务前预览影响。"
    link: /guides/sessions
  - title: 从现有工具平滑迁移
    details: "导入 Cobbler 导出、Netboot.xyz 菜单模板、Preseed/Kickstart/Autounattend 与启动模板，先预览后确认。"
    link: /product
---
