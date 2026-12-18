---
layout: hub
title: 05 客户端与配置原理｜Clash Verge Rev、规则模式、TUN 网卡与 Fake-IP
description: 机场网络知识库 05 分类枢纽页，深入解释 Clash Verge Rev 工作原理、规则/全局/直连模式、TUN 虚拟网卡、DNS 与 Fake-IP 机制及跨端客户端差异。
---

# 05 客户端与配置原理（5 篇技术专题）

只知道「点开关」很容易在终端代理失败、公司 VPN 冲突或规则失效时束手无策。本分类专注于图形界面背后的内核工作机制。

[← 上一专题：04 网络性能与稳定性](/wiki/performance/) | [下一专题：06 网络安全与隐私 →](/wiki/security/)

## 本分类全部文章索引（5 篇）

1. [Clash Verge Rev 工作原理与配置体系](/wiki/clients/clash-verge-principles/) — Tauri 前端、Mihomo 侧车内核、Profiles 与 Merge 覆写流水线。
2. [系统代理、规则模式与 TUN 各自负责哪一步？](/wiki/rules/) — 入口接管（系统代理 vs TUN）与分流决策（Rule vs Global）的双维分工。
3. [TUN 虚拟网卡工作原理](/wiki/clients/tun-mode-principles/) — WinTun / `utun` 路由表接管、数据包封装与和传统 VPN 的冲突排查。
4. [系统 DNS 和客户端 DNS 谁在处理查询？用同一域名说明缓存](/wiki/dns/) — Redir-Host 与 Fake-IP（`198.18.0.0/16`）解析流向与缓存刷新。
5. [Shadowrocket、Stash 与桌面客户端的使用差异](/wiki/clients/mobile-vs-desktop-clients/) — iOS NEPacketTunnelProvider 内存限制、内核生态与规则移植差异。

> 需要下载各系统官方客户端？前往 [客户端下载与选包中心](/clients/)。
