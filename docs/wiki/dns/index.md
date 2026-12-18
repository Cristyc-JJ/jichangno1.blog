---
layout: article
title: 系统 DNS 和客户端 DNS 谁在处理查询？用同一域名说明缓存
description: 追踪一个域名请求在操作系统 DNS、浏览器 DoH 与代理客户端 Fake-IP 之间的流向，并演示如何清理缓存验证解析生效。
---

# 系统 DNS 和客户端 DNS 谁在处理查询？用同一域名说明缓存

## 直接结论

开启代理后，如果你在客户端里改了规则或切换了节点，网页却依然连向老旧的错误 IP，十有八九是因为**系统 DNS 缓存**或**浏览器自带的安全 DNS（DoH）**抢在代理客户端之前给出了旧结果。

## 以访问 `github.com` 为例追踪查询顺序

1. **浏览器自身缓存与 DoH**：现代 Chrome / Edge 如果开启了「使用安全 DNS（DoH）」，可能会绕过系统默认 DNS 直接向公共 DoH 服务器查询，导致客户端的 `Fake-IP` 分流规则失效；
2. **操作系统本地 DNS 缓存**：Windows 或 macOS 会把最近查询过的域名结果留在内存缓存里几分钟到几小时；
3. **代理客户端内置 DNS（如 Mihomo DNS 模块）**：当系统代理或 TUN 接管请求后，客户端本应负责把国内域名交给本地 DNS 解析（直连），把海外域名交由远端节点或 Fake-IP 处理，避免「本地 DNS 污染」或「国内 CDN 调度到国外」。

## 验证与清理缓存步骤

- **Windows 11 清理系统缓存**：在终端运行 `ipconfig /flushdns`；
- **浏览器侧检查**：在 Chrome 设置搜索 `安全 DNS`，如果开启代理时出现分流异常，尝试暂时关闭浏览器的自定义 DoH，统一交由代理客户端处理 DNS；
- **关闭浏览器缓存测试**：打开无痕窗口并勾选开发者工具 `Disable cache`，再刷新页面验证规则是否已经按预期生效。

## 延伸阅读

- **所属专题**：[05 客户端与配置原理专题](/wiki/clients/) | [01 网络基础知识专题](/wiki/network/)
- **深度原理**：[DNS 完整解析过程](/wiki/network/dns-resolution/) | [DNS 污染、劫持与解析失败的区别](/wiki/performance/dns-pollution-vs-hijack/) | [DNS 泄漏是什么及如何检测](/wiki/security/dns-leak/) | [Clash Verge Rev 工作原理](/wiki/clients/clash-verge-principles/)
