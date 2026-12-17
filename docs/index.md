---
layout: home

hero:
  name: PxeLab
  text: 从裸机上电，到系统可信交付。
  tagline: 一个二进制，把裸机带到可验证的系统就绪。开源、单节点、可离线运行。
  actions:
    - theme: brand
      text: 快速开始
      link: /getting-started
    - theme: alt
      text: 产品定位
      link: /product

features:
  - title: 不写错盘
    details: serial、path、WWN、LUN 统一磁盘身份；身份缺失、冲突或不明确时在写盘前停止。
    link: /guides/host-management
  - title: 不装黑盒
    details: 单机和批量共用装机向导，预检、逐台配置、显式确认和 skipped 记录。
    link: /guides/install-tasks
  - title: 不只报喜
    details: 检查目标 ESP、固件启动目标与回网证据；无法判断时显示未验证。
    link: /features
  - title: 不拼技术栈
    details: 一个二进制整合网络引导、安装、块会话、BMC 虚拟介质、Web UI 与 REST API。
    link: /product
  - title: 块传输与会话
    details: NBD / iSCSI 只读与 COW 会话、客户端绑定，以及停止/重启服务前的影响预览。
    link: /guides/sessions
  - title: 产品边界
    details: 单节点、聚焦 Day 0/1；支持范围与验证等级以真实验收记录为准。
    link: /guides/block-transport
---
