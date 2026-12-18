// UI labels only. Product narrative copy + site_title/hero_* come from
// data/product-copy.js (generated from docs/product/content.json).
import { productTranslations } from '../data/product-copy.js'

const baseI18n = {
  en: {
    nav_features: 'Capabilities',
    nav_proof: 'Evidence',
    nav_comparison: 'Comparison',
    nav_platform: 'Platform',
    nav_architecture: 'Architecture',
    nav_quickstart: 'Quick Start',
    nav_docs: 'Docs',
    nav_store: 'Hub',
    nav_faq: 'FAQ',
    nav_roadmap: 'Roadmap',
    nav_changelog: 'Changelog',
    footer_docs: 'Docs',
    footer_roadmap: 'Roadmap',
    footer_changelog: 'Changelog',
    cta_github: 'Star on GitHub',
    skip_to_content: 'Skip to content',
    hero_index_title: 'Spec index',
    hero_shot_alt: 'PxeLab Quick Install wizard showing per-machine preflight, disk identity fields and explicit confirmation',
    hero_shot_caption: 'Real PxeLab UI: QuickInstall per-machine preflight, disk identity and explicit confirmation (sanitized demo data).',
    proof_shot_alt: 'PxeLab batch evidence view showing a verified boot verdict and evidence timeline',
    proof_shot_caption: 'Real PxeLab UI: batch evidence view with Boot verified verdict and evidence timeline (sanitized demo data).',
    proof_evidence_link: 'View the full hardware acceptance matrix and evidence record →',
    stack_th_capability: 'Capability',
    stack_th_implementation: 'Built-in implementation',
    ack_label: 'Acknowledgments',
    ack_title: 'Standing on the shoulders of giants.',
    ack_desc: 'PxeLab bundles and builds upon the work of these open source projects.',
    ack_th_project: 'Project',
    ack_th_license: 'License',
    ack_th_use: 'Used for',
    ack_ipxe: 'Network boot firmware and boot loader',
    ack_grub: 'UEFI boot loader',
    ack_syslinux: 'Legacy BIOS boot loader',
    ack_react: 'Web UI framework',
    ack_go: 'Backend runtime and toolchain',
    ack_chi: 'HTTP router',
    ack_cobra: 'CLI framework',
    ack_gorm: 'Object-relational mapping',
    ack_sqlite: 'Embedded database',
    ack_note: 'For the complete list of dependencies and their licenses, see the repository.',
    ack_view_all: 'View all acknowledgments',
    ackpg_label: 'Acknowledgments',
    ackpg_title: 'Standing on the shoulders of giants.',
    ackpg_desc: 'PxeLab is possible because of the open source projects listed below. We are grateful to their authors and contributors.',
    ackpg_fw_title: 'Boot Firmware',
    ackpg_fw_desc: 'These projects provide the network boot loaders and firmware that PxeLab distributes to PXE clients.',
    ackpg_backend_title: 'Backend & Go Libraries',
    ackpg_backend_desc: 'The core PxeLab server and its services are built with these libraries.',
    ackpg_frontend_title: 'Frontend & Website',
    ackpg_frontend_desc: 'The web interface, marketing site, and documentation are built with these tools.',
    ackpg_res_title: 'Resources',
    ackpg_res_desc: 'Additional open source resources bundled or referenced by PxeLab.',
    ackpg_license_title: 'License Notice',
    ackpg_license_p1: 'PxeLab itself is licensed under the <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener">GNU Affero General Public License v3.0 (AGPL-3.0)</a>. Third-party components listed above remain under their respective licenses. Source code for bundled boot firmware can be obtained from the upstream projects linked in this document.',
    ackpg_license_p2: 'For the complete and up-to-date list of Go dependencies, see the <code>go.mod</code> file in the <a href="https://github.com/PxeLab/pxelab" target="_blank" rel="noopener">PxeLab repository</a>.',
    ackpg_use_ipxe: 'Network boot firmware and boot loader.',
    ackpg_use_grub: 'UEFI boot loader for x64 and ARM64.',
    ackpg_use_syslinux: 'Legacy BIOS boot loader.',
    ackpg_use_go: 'Backend runtime and toolchain.',
    ackpg_use_chi: 'HTTP router and middleware.',
    ackpg_use_cobra: 'CLI framework.',
    ackpg_use_viper: 'Configuration management.',
    ackpg_use_gorm: 'Object-relational mapping.',
    ackpg_use_sqlite: 'Embedded database.',
    ackpg_use_ipmi: 'IPMI/BMC out-of-band management.',
    ackpg_use_dhcp: 'DHCP packet handling.',
    ackpg_use_dns: 'DNS server implementation.',
    ackpg_use_tftp: 'TFTP server.',
    ackpg_use_nfs: 'NFSv3 server.',
    ackpg_use_billy: 'Filesystem abstraction.',
    ackpg_use_systray: 'System tray integration for App mode.',
    ackpg_use_react: 'Web UI framework.',
    ackpg_use_astro: 'Static site generator for this website.',
    ackpg_use_vitepress: 'Documentation site generator.',
    ackpg_use_netbootxyz: 'Network boot install menu content source.',
  },
  zh: {
    nav_features: '能力',
    nav_proof: '真机证据',
    nav_comparison: '对比',
    nav_platform: '底层平台',
    nav_architecture: '交付链路',
    nav_quickstart: '快速开始',
    nav_docs: '文档',
    nav_store: 'Hub',
    nav_faq: '常见问题',
    nav_roadmap: '路线图',
    nav_changelog: '更新日志',
    footer_docs: '文档',
    footer_roadmap: '路线图',
    footer_changelog: '更新日志',
    cta_github: '在 GitHub 上 Star',
    skip_to_content: '跳到主要内容',
    hero_index_title: '规格索引',
    hero_shot_alt: 'PxeLab 快速装机向导：逐台预检、磁盘身份字段与显式确认',
    hero_shot_caption: '真实 PxeLab 界面：QuickInstall 逐台预检、磁盘身份与显式确认（脱敏演示数据）。',
    proof_shot_alt: 'PxeLab 批次证据视图：Boot verified 结论与证据时间线',
    proof_shot_caption: '真实 PxeLab 界面：批次证据视图，含 Boot verified 结论与证据时间线（脱敏演示数据）。',
    proof_evidence_link: '查看完整硬件验收矩阵与证据记录 →',
    stack_th_capability: '装机能力',
    stack_th_implementation: 'PxeLab 内置的实现',
    ack_label: '致谢',
    ack_title: '站在开源巨人的肩膀上。',
    ack_desc: 'PxeLab 离不开以下开源项目的贡献，感谢他们的作者与贡献者。',
    ack_th_project: '项目',
    ack_th_license: '许可证',
    ack_th_use: '用途',
    ack_ipxe: '网络引导固件与引导加载器',
    ack_grub: 'x64 与 ARM64 的 UEFI 引导加载器',
    ack_syslinux: 'Legacy BIOS 引导加载器',
    ack_react: 'Web UI 框架',
    ack_go: '后端运行时与工具链',
    ack_chi: 'HTTP 路由与中间件',
    ack_cobra: 'CLI 框架',
    ack_gorm: '对象关系映射（ORM）',
    ack_sqlite: '嵌入式数据库',
    ack_note: '完整依赖列表与许可证请参见仓库。',
    ack_view_all: '查看完整致谢',
    ackpg_label: '致谢',
    ackpg_title: '站在开源巨人的肩膀上。',
    ackpg_desc: 'PxeLab 离不开以下开源项目的贡献，感谢他们的作者与贡献者。',
    ackpg_fw_title: '引导固件',
    ackpg_fw_desc: '这些项目提供 PxeLab 分发给 PXE 客户端的网络引导加载器与引导固件。',
    ackpg_backend_title: '后端与 Go 库',
    ackpg_backend_desc: 'PxeLab 核心服务及其各项能力由这些库构建。',
    ackpg_frontend_title: '前端与官网',
    ackpg_frontend_desc: 'Web 界面、官网与文档站由这些工具构建。',
    ackpg_res_title: '资源',
    ackpg_res_desc: 'PxeLab 附带或引用的其他开源资源。',
    ackpg_license_title: '许可证说明',
    ackpg_license_p1: 'PxeLab 本身采用 <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener">GNU Affero General Public License v3.0（AGPL-3.0）</a>。以上第三方组件仍遵循各自许可证。内置引导固件源码可从本文档链接的上游项目获取。',
    ackpg_license_p2: '完整且最新的 Go 依赖列表请参见 <a href="https://github.com/PxeLab/pxelab" target="_blank" rel="noopener">PxeLab 仓库</a>中的 <code>go.mod</code> 文件。',
    ackpg_use_ipxe: '网络引导固件与引导加载器。',
    ackpg_use_grub: 'x64 与 ARM64 的 UEFI 引导加载器。',
    ackpg_use_syslinux: 'Legacy BIOS 引导加载器。',
    ackpg_use_go: '后端运行时与工具链。',
    ackpg_use_chi: 'HTTP 路由与中间件。',
    ackpg_use_cobra: 'CLI 框架。',
    ackpg_use_viper: '配置管理。',
    ackpg_use_gorm: '对象关系映射（ORM）。',
    ackpg_use_sqlite: '嵌入式数据库。',
    ackpg_use_ipmi: 'IPMI/BMC 带外管理。',
    ackpg_use_dhcp: 'DHCP 报文处理。',
    ackpg_use_dns: 'DNS 服务实现。',
    ackpg_use_tftp: 'TFTP 服务。',
    ackpg_use_nfs: 'NFSv3 服务。',
    ackpg_use_billy: '文件系统抽象。',
    ackpg_use_systray: 'App 模式的系统托盘集成。',
    ackpg_use_react: 'Web UI 框架。',
    ackpg_use_astro: '本站静态站点生成器。',
    ackpg_use_vitepress: '文档站生成器。',
    ackpg_use_netbootxyz: '网络启动安装菜单内容来源。',
  },
}

const i18n = {
  en: { ...baseI18n.en, ...productTranslations.en },
  zh: { ...baseI18n.zh, ...productTranslations.zh },
}

function setLang(lang) {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  const dict = i18n[lang]
  if (!dict) return
  document.title = dict.site_title || 'PxeLab'
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n')
    if (dict[key]) el.innerHTML = dict[key]
  })
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt')
    if (dict[key]) el.setAttribute('alt', dict[key])
  })
  document.querySelectorAll('#langToggle button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang)
  })
  localStorage.setItem('pxelab-lang', lang)
}

const savedLang = localStorage.getItem('pxelab-lang')
  || (navigator.language.startsWith('zh') ? 'zh' : 'en')
setLang(savedLang)

document.querySelectorAll('#langToggle button').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang))
})
