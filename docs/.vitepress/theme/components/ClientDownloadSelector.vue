<script setup lang="ts">
import { computed, ref } from 'vue';

type PlatformId = 'windows' | 'macos' | 'ios' | 'android' | 'linux';

const activePlatform = ref<PlatformId>('windows');

interface ClientTool {
  name: string;
  badge: string;
  license: string;
  core: string;
  protocols: string;
  fileTip: string;
  officialUrl: string;
  officialLabel: string;
  guideLink: string;
  note: string;
}

const platforms: { id: PlatformId; label: string; summary: string; clients: ClientTool[] }[] = [
  {
    id: 'windows',
    label: 'Windows 10 / 11',
    summary: '个人主力推荐 Clash Verge Rev（图形现代、规则清晰）；偏好传统轻量多核可选 v2rayN。',
    clients: [
      {
        name: 'Clash Verge Rev',
        badge: '首选推荐',
        license: '开源免费 (GPL-3.0)',
        core: 'Mihomo (Clash.Meta)',
        protocols: 'SS / Trojan / VMess / VLESS / Reality / Hysteria2',
        fileTip: '下载页优先选：Clash.Verge_x.x.x_x64-setup.exe（普通 64 位电脑）；ARM 笔记本选 arm64-setup.exe',
        officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
        officialLabel: 'GitHub 官方 Releases ↗',
        guideLink: '/clients/verge-win/',
        note: '支持一键系统代理与 TUN 虚拟网卡，适合日常办公与终端开发。'
      },
      {
        name: 'v2rayN',
        badge: '多核备选',
        license: '开源免费 (GPL-3.0)',
        core: 'Xray-core / sing-box / Mihomo',
        protocols: 'VMess / VLESS / Trojan / SS / Hysteria2',
        fileTip: '下载页优先选：v2rayN-windows-64-With-Core.zip（自带核心包，解压即用）',
        officialUrl: 'https://github.com/2dust/v2rayN/releases',
        officialLabel: 'GitHub 官方 Releases ↗',
        guideLink: '/clients/v2rayn/',
        note: '体积小、可自由切换底层核心，适合熟悉参数调优的用户。'
      }
    ]
  },
  {
    id: 'macos',
    label: 'macOS (Mac)',
    summary: '开源免费首选 Clash Verge Rev；若已购 iOS Stash 或偏好原生界面可选 Stash。',
    clients: [
      {
        name: 'Clash Verge Rev (macOS)',
        badge: '开源免费首选',
        license: '开源免费 (GPL-3.0)',
        core: 'Mihomo (Clash.Meta)',
        protocols: 'SS / Trojan / VMess / VLESS / Reality / Hysteria2',
        fileTip: 'M1/M2/M3/M4 芯片选 aarch64.dmg（或 arm64.dmg）；老款 Intel Mac 选 x64.dmg',
        officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
        officialLabel: 'GitHub 官方 Releases ↗',
        guideLink: '/clients/migrate/',
        note: '首次开启 TUN 模式需在系统隐私与安全性中授权网络助手。'
      },
      {
        name: 'Stash for macOS',
        badge: '原生商业版',
        license: '付费买断 (App Store)',
        core: 'Clash 扩展内核',
        protocols: 'SS / Trojan / VMess / VLESS / Hysteria2',
        fileTip: '通过 Mac App Store 正版安装，与 iOS 版规则与覆写体验高度一致',
        officialUrl: 'https://apps.apple.com/us/app/stash-proxy-utility/id1596063349',
        officialLabel: 'App Store 页面 ↗',
        guideLink: '/clients/stash/',
        note: '配合「覆写（Override）」功能可完整保留自定义规则，不被订阅更新覆盖。'
      }
    ]
  },
  {
    id: 'ios',
    label: 'iPhone / iPad (iOS)',
    summary: 'iOS 必须通过非国区 App Store 正版下载，切勿登录陌生共享 Apple ID 以免锁机。',
    clients: [
      {
        name: 'Shadowrocket（小火箭）',
        badge: 'iOS 最普及',
        license: 'App Store 付费 ($2.99)',
        core: '自研多协议内核',
        protocols: 'SS / SSR / Trojan / VMess / VLESS / Reality / Hysteria2',
        fileTip: '在美区/港区等外区 App Store 搜索 Shadowrocket（开发者 Shadow Launch Technology）',
        officialUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
        officialLabel: 'App Store 正版页 ↗',
        guideLink: '/clients/shadowrocket/',
        note: '通用订阅兼容性极佳，注意区分「通用订阅」与「Clash YAML」避免导入空列表。'
      },
      {
        name: 'Stash',
        badge: '规则进阶',
        license: 'App Store 付费 ($3.99)',
        core: 'Clash 扩展内核',
        protocols: 'SS / Trojan / VMess / VLESS / Hysteria2',
        fileTip: '适合习惯在电脑上用 Clash、希望手机端直接使用同一套 YAML 规则的用户',
        officialUrl: 'https://apps.apple.com/us/app/stash-proxy-utility/id1596063349',
        officialLabel: 'App Store 正版页 ↗',
        guideLink: '/clients/stash/',
        note: '界面现代化，支持本地覆写与策略组持久化记忆。'
      }
    ]
  },
  {
    id: 'android',
    label: 'Android 安卓',
    summary: '安卓可免费从 GitHub 下载开源 APK，注意关闭国产系统后台省电限制防止断连。',
    clients: [
      {
        name: 'v2rayNG',
        badge: '轻量稳定',
        license: '开源免费 (GPL-3.0)',
        core: 'Xray-core',
        protocols: 'VMess / VLESS / Reality / Trojan / SS',
        fileTip: '绝大部分近年安卓手机下载：v2rayNG_x.x.x_arm64-v8a.apk；不确定选 universal.apk',
        officialUrl: 'https://github.com/2dust/v2rayNG/releases',
        officialLabel: 'GitHub 官方 Releases ↗',
        guideLink: '/clients/',
        note: '省电占用极低，适合长期挂后台使用。'
      },
      {
        name: 'Clash Meta for Android (CMFA)',
        badge: '规则分流',
        license: '开源免费 (GPL-3.0)',
        core: 'Mihomo (Clash.Meta)',
        protocols: 'SS / Trojan / VMess / VLESS / Hysteria2',
        fileTip: '下载页优先选：cmfa-x.x.x-meta-arm64-v8a-release.apk',
        officialUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases',
        officialLabel: 'GitHub 官方 Releases ↗',
        guideLink: '/clients/clash/',
        note: '可直接导入与桌面端 Clash Verge Rev 相同的 YAML 订阅配置。'
      }
    ]
  },
  {
    id: 'linux',
    label: 'Linux 桌面 / 服务器',
    summary: '桌面环境可用 Clash Verge Rev，无桌面纯命令行或软路由建议直接使用 Mihomo 核心。',
    clients: [
      {
        name: 'Clash Verge Rev (Linux)',
        badge: '桌面 GUI',
        license: '开源免费 (GPL-3.0)',
        core: 'Mihomo (Clash.Meta)',
        protocols: '全现代协议',
        fileTip: 'Ubuntu/Debian 选 amd64.deb；通用发行版选 AppImage',
        officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
        officialLabel: 'GitHub 官方 Releases ↗',
        guideLink: '/clients/clash/',
        note: '提供与 Windows/macOS 一致的图形管理界面。'
      },
      {
        name: 'Mihomo (Clash.Meta) 内核',
        badge: '命令行/网关',
        license: '开源免费 (MIT)',
        core: 'Mihomo Core',
        protocols: '全现代协议',
        fileTip: '常见 64 位服务器选 mihomo-linux-amd64-vx.x.x.gz；树莓派选 arm64',
        officialUrl: 'https://github.com/MetaCubeX/mihomo/releases',
        officialLabel: 'GitHub 官方 Releases ↗',
        guideLink: '/clients/clash/',
        note: '配合 systemd 与 Web 面板即可在无界面环境下稳定运行。'
      }
    ]
  }
];

const current = computed(() => platforms.find((p) => p.id === activePlatform.value)!);
</script>

<template>
  <section class="client-selector" aria-label="按设备选择翻墙客户端与官方下载">
    <div class="platform-tabs" role="tablist" aria-label="选择操作系统">
      <button
        v-for="p in platforms"
        :key="p.id"
        type="button"
        role="tab"
        :aria-selected="activePlatform === p.id"
        :class="{ on: activePlatform === p.id }"
        @click="activePlatform = p.id"
      >
        {{ p.label }}
      </button>
    </div>

    <p class="platform-summary">{{ current.summary }}</p>

    <div class="clients-grid">
      <article v-for="c in current.clients" :key="c.name" class="client-card">
        <div class="cc-head">
          <h3>{{ c.name }}</h3>
          <span class="cc-badge">{{ c.badge }}</span>
        </div>
        <div class="cc-meta">
          <span>授权：{{ c.license }}</span>
          <span>内核：{{ c.core }}</span>
        </div>
        <p class="cc-proto"><strong>支持协议：</strong>{{ c.protocols }}</p>
        <p class="cc-file"><strong>下载选包提示：</strong>{{ c.fileTip }}</p>
        <p class="cc-note">{{ c.note }}</p>
        <div class="cc-actions">
          <a
            :href="c.officialUrl"
            target="_blank"
            rel="nofollow noopener noreferrer"
            class="btn-cta"
          >
            {{ c.officialLabel }}
          </a>
          <a :href="c.guideLink" class="btn-alt">配置教程 →</a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.client-selector {
  margin: 22px 0 32px;
}

.platform-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.platform-tabs button {
  min-height: 42px;
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid var(--border-strong);
  background: #ffffff;
  font-size: 14px;
  font-weight: 700;
  color: var(--ink-2);
}

.platform-tabs button.on {
  background: var(--p);
  border-color: var(--p);
  color: #ffffff;
}

.platform-summary {
  margin: 0 0 16px;
  padding: 12px 16px;
  background: #f4f2ff;
  border-radius: 12px;
  font-size: 14px;
  color: #2f2c4d;
}

.clients-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.client-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.cc-head h3 {
  margin: 0;
  font-size: 19px;
  color: var(--ink);
}

.cc-badge {
  font-size: 11.5px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--lime);
  color: var(--lime-ink);
}

.cc-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12.5px;
  color: var(--ink-3);
}

.cc-proto,
.cc-file,
.cc-note {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ink-2);
}

.cc-file {
  background: #f8f8fd;
  border: 1px solid #e7e6f4;
  border-radius: 9px;
  padding: 8px 10px;
}

.cc-actions {
  margin-top: auto;
  padding-top: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 820px) {
  .clients-grid {
    grid-template-columns: 1fr;
  }
}
</style>
