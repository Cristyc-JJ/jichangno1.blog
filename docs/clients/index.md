---
layout: hub
title: 客户端工具与官方下载｜电脑和手机分别装什么（Clash / 小火箭 / v2rayN / v2rayNG）
description: 按 Windows、macOS、iOS、Android 与 Linux 推荐官方开源客户端与正版商店入口，拆解下载页选包方法、共用订阅规则与配置恢复教程。
---

# 客户端工具与官方下载：电脑和手机分别装什么？

选好机场套餐后，还需要在电脑和手机上安装对应的**代理客户端**。本板块整理了 2026 年主流系统对应的官方开源 GitHub Releases 与正版 App Store 入口，严禁从搜索引擎竞价广告或来路不明网盘下载修改版安装包。

<SourceNote title="安全下载与安装原则" tier-label="官方开源/正版商店" date="2026-12-18">
  <p>安装前请核对仓库作者与包名；导入新订阅前先保留系统原代理设置。本站所有教程仅基于公开文档与内核规范，<strong>不使用伪造界面截图</strong>。</p>
</SourceNote>

## 按设备选择工具与下载选包指南

<ClientDownloadSelector />

## 下载页那么多文件，点哪个？

打开 GitHub Releases 页面时，新手常被十几个压缩包看花眼。按以下四条对照即可：

- **Windows 电脑**：绝大部分现代电脑为 64 位 Intel/AMD 处理器，选带 `x64-setup.exe`（安装版）或 `windows-64` 的压缩包；`arm64` 仅限高通骁龙笔记本；`386` / `ia32` 为古老 32 位系统。
- **macOS (Mac)**：M1 / M2 / M3 / M4 芯片全部选 `arm64.dmg` 或 `aarch64.dmg`；早期 Intel 芯片 Mac 选 `x64.dmg`。
- **Android 手机**：近几年主流安卓手机全部选 `arm64-v8a.apk`；如果不确定 CPU 架构，直接选 `universal.apk`（通用包）。
- **iPhone / iPad**：无法直接安装 GitHub 下的安装包，需使用非国区 Apple ID 在官方 App Store 购买并下载 Shadowrocket 或 Stash（切勿登录陌生共享 ID）。

## 电脑和手机能用同一条订阅吗？

**可以。** 同一家机场后台生成的订阅地址可以同时导入你的电脑和手机客户端（详见 [订阅、节点和客户端分别是什么](/guides/subscription/)），但需注意两点：
1. **格式匹配**：Clash Verge Rev、Stash 需导入 Clash YAML 订阅；iOS 小火箭（Shadowrocket）与 v2rayNG 优先导入通用 Base64 订阅；
2. **并发 IP 限制**：电脑连家里宽带、手机切到 5G 热点同时开启代理时，会占用 **2 个不同的公网出口 IP**（详见 [设备数、在线连接数、登录 IP 数为什么不能混用](/guides/devices/)）。

## 常见客户端专题教程（6 篇）

| 适用平台 | 核心解决的问题 | 进入教程 |
| --- | --- | --- |
| Windows 11 · Clash Verge Rev | 初次订阅导入、规则检查与系统代理一键恢复 | [Clash Verge Rev 初次导入指南](/clients/verge-win/) |
| iPhone · Shadowrocket（小火箭） | 导入后只看到空列表时的订阅类型与 UA 排查 | [小火箭导入空列表排查](/clients/shadowrocket/) |
| Windows · v2rayN | 更新订阅后节点条目变少的分组与正则过滤检查 | [v2rayN 订阅条目变少排查](/clients/v2rayn/) |
| macOS / iOS · Stash | 更新订阅前用覆写（Override）保存本地修改 | [Stash 本地配置与策略保存](/clients/stash/) |
| 跨平台 · Clash / Mihomo 内核 | 区分项目、内核与图形界面，解决配置语法报错 | [Clash 配置与 Mihomo 内核匹配](/clients/clash/) |
| Windows → macOS 跨系统迁移 | 端口、TUN 权限、开机自启与脚本路径移植避坑 | [Windows 换到 macOS 迁移清单](/clients/migrate/) |

遇到「客户端显示已连接但浏览器打不开网页」？直接前往 [逐层恢复排查指南](/fix/connected/)。
