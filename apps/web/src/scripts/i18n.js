// ?? i18n UI keys ??
// Product copy lives in data/product-copy.js (generated from docs/product/content.json).
import { productTranslations } from '../data/product-copy.js';

const baseI18n = {
  "en": {
    "nav_features": "Features",
    "nav_platform": "Platform",
    "nav_architecture": "Architecture",
    "nav_quickstart": "Quick Start",
    "nav_docs": "Docs",
    "nav_store": "Hub",
    "nav_faq": "FAQ",
    "nav_roadmap": "Roadmap",
    "nav_changelog": "Changelog",
    "ack_label": "Acknowledgments",
    "ack_title": "Standing on the shoulders of giants.",
    "ack_desc": "PxeLab bundles and builds upon the work of these open source projects.",
    "ack_th_project": "Project",
    "ack_th_license": "License",
    "ack_th_use": "Used for",
    "ack_ipxe": "Network boot firmware and boot loader",
    "ack_grub": "UEFI boot loader",
    "ack_syslinux": "Legacy BIOS boot loader",
    "ack_react": "Web UI framework",
    "ack_go": "Backend runtime and toolchain",
    "ack_chi": "HTTP router",
    "ack_cobra": "CLI framework",
    "ack_gorm": "Object-relational mapping",
    "ack_sqlite": "Embedded database",
    "ack_note": "For the complete list of dependencies and their licenses, see the repository.",
    "ack_view_all": "View all acknowledgments",
    "footer_docs": "Docs",
    "footer_roadmap": "Roadmap",
    "footer_changelog": "Changelog",
    "ackpg_label": "Acknowledgments",
    "ackpg_title": "Standing on the shoulders of giants.",
    "ackpg_desc": "PxeLab is possible because of the open source projects listed below. We are grateful to their authors and contributors.",
    "ackpg_fw_title": "Boot Firmware",
    "ackpg_fw_desc": "These projects provide the network boot loaders and firmware that PxeLab distributes to PXE clients.",
    "ackpg_backend_title": "Backend & Go Libraries",
    "ackpg_backend_desc": "The core PxeLab server and its services are built with these libraries.",
    "ackpg_frontend_title": "Frontend & Website",
    "ackpg_frontend_desc": "The web interface, marketing site, and documentation are built with these tools.",
    "ackpg_res_title": "Resources",
    "ackpg_res_desc": "Additional open source resources bundled or referenced by PxeLab.",
    "ackpg_license_title": "License Notice",
    "ackpg_license_p1": "PxeLab itself is licensed under the <a href=\"https://www.gnu.org/licenses/agpl-3.0.html\" target=\"_blank\" rel=\"noopener\">GNU Affero General Public License v3.0 (AGPL-3.0)</a>. Third-party components listed above remain under their respective licenses. Source code for bundled boot firmware can be obtained from the upstream projects linked in this document.",
    "ackpg_license_p2": "For the complete and up-to-date list of Go dependencies, see the <code>go.mod</code> file in the <a href=\"https://github.com/PxeLab/pxelab\" target=\"_blank\" rel=\"noopener\">PxeLab repository</a>.",
    "cta_github": "Star on GitHub"
  },
  "zh": {
    "nav_features": "功能",
    "nav_platform": "平台",
    "nav_architecture": "架构",
    "nav_quickstart": "快速开始",
    "nav_docs": "文档",
    "nav_store": "Hub",
    "nav_faq": "常见问题",
    "nav_roadmap": "路线图",
    "nav_changelog": "更新日志",
    "ack_label": "致谢",
    "ack_title": "站在开源巨人的肩膀上。",
    "ack_desc": "PxeLab 内置并依赖于以下开源项目的工作成果。",
    "ack_th_project": "项目",
    "ack_th_license": "许可协议",
    "ack_th_use": "用途",
    "ack_ipxe": "网络引导固件与引导加载器",
    "ack_grub": "UEFI 引导加载器",
    "ack_syslinux": "Legacy BIOS 引导加载器",
    "ack_react": "Web UI 框架",
    "ack_go": "后端运行时与工具链",
    "ack_chi": "HTTP 路由",
    "ack_cobra": "CLI 框架",
    "ack_gorm": "对象关系映射",
    "ack_sqlite": "嵌入式数据库",
    "ack_note": "完整的依赖列表及其许可协议请参见仓库。",
    "ack_view_all": "查看完整致谢",
    "footer_docs": "文档",
    "footer_roadmap": "路线图",
    "footer_changelog": "更新日志",
    "ackpg_label": "致谢",
    "ackpg_title": "站在开源巨人的肩膀上。",
    "ackpg_desc": "PxeLab 离不开以下开源项目的工作成果，感谢它们的作者与贡献者。",
    "ackpg_fw_title": "引导固件",
    "ackpg_fw_desc": "这些项目提供 PxeLab 分发给 PXE 客户端的网络引导加载器与固件。",
    "ackpg_backend_title": "后端与 Go 库",
    "ackpg_backend_desc": "PxeLab 核心服务器及其各项服务基于这些库构建。",
    "ackpg_frontend_title": "前端与网站",
    "ackpg_frontend_desc": "Web 界面、官网与文档基于这些工具构建。",
    "ackpg_res_title": "资源",
    "ackpg_res_desc": "PxeLab 内置或引用的其他开源资源。",
    "ackpg_license_title": "许可声明",
    "ackpg_license_p1": "PxeLab 本身基于 <a href=\"https://www.gnu.org/licenses/agpl-3.0.html\" target=\"_blank\" rel=\"noopener\">GNU Affero General Public License v3.0（AGPL-3.0）</a>发布。以上第三方组件仍遵循其各自的许可协议。内置引导固件的源代码可从本文链接的上游项目获取。",
    "ackpg_license_p2": "完整且最新的 Go 依赖列表，请参见 <a href=\"https://github.com/PxeLab/pxelab\" target=\"_blank\" rel=\"noopener\">PxeLab 仓库</a>中的 <code>go.mod</code> 文件。",
    "cta_github": "? GitHub ? Star",
    "site_title": "PxeLab ? ?????????????",
    "hero_badge": "?????????? ? AGPL-3.0",
    "hero_subtitle": "????????????????????"
  }
};

const i18n = {
  en: { ...baseI18n.en, ...productTranslations.en },
  zh: { ...baseI18n.zh, ...productTranslations.zh },
};

  function setLang(lang) {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = i18n[lang];
    if (!dict) return;
    document.title = dict.site_title || (lang === 'zh' ? 'PxeLab' : 'PxeLab');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });
    // Toggle active state
    document.querySelectorAll('#langToggle button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    localStorage.setItem('pxelab-lang', lang);
  }

  // Init language: localStorage > browser language > default English
  const savedLang = localStorage.getItem('pxelab-lang')
    || (navigator.language.startsWith('zh') ? 'zh' : 'en');
  setLang(savedLang);

  // Bind toggle buttons
  document.querySelectorAll('#langToggle button').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
