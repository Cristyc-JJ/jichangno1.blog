---
title: Clash Verge Rev 工作原理与配置体系：内核调度、策略组、规则引擎与覆写脚本
description: 深度拆解 Clash Verge Rev 的前端界面与 Mihomo (Clash.Meta) 核心解耦架构、Profiles 订阅、Merge/Script 全局覆写与规则匹配执行顺序。
date: 2026-12-18
updatedAt: 2026-12-18
---

# Clash Verge Rev 工作原理与配置体系：内核调度、策略组、规则引擎与覆写脚本

> **直接结论**：Clash Verge Rev 并不是一个“独立发包软件”，而是一个基于 Tauri（Rust + WebView）构建的**图形化控制面板**，真正处理代理连接、DNS 劫持与分流路由的是它后台拉起的 **Mihomo（原 Clash.Meta）核心进程**。理解“图形界面 → Merge/Script 覆写 → Mihomo 内核 YAML 编译 → 规则引擎自上而下匹配”的完整链路，你就掌握了排查几乎所有桌面端分流失效、订阅冲突与配置不生效问题的钥匙。

## 一、适用读者与前置知识

本文面向在 Windows、macOS 或 Linux 上使用 Clash Verge Rev 的用户，尤其是希望看懂订阅配置文件结构、学会使用全局扩展覆写（Merge/Script）来定制规则的进阶玩家。建议先阅读[机场订阅工作机制](/wiki/protocol/subscription-mechanism/)与[规则模式、全局模式和直连模式区别](/wiki/rules/)。

---

## 二、前后端分离架构：UI 壳子与 Mihomo 内核

在 Clash Verge Rev 的运行目录下，核心组件分为两层：
1. **GUI 控制层（Clash Verge Rev 主程序）**：负责系统托盘图标、订阅链接定时拉取、本地配置文件存储、系统代理开关（修改 Windows 注册表或 macOS `networksetup`）、以及将你的鼠标点击转换为 RESTful API 请求。
2. **代理转发内核（`verge-mihomo` / `mihomo`）**：一个无界面的高性能 Go 语言网络进程，默认监听本地回环端口（如混合端口 `7897` 或 `7890`）以及内部控制端口（`9097`）。当你在界面上切换节点时，其实是 UI 向内核本地 API 发送了一条 `PUT /proxies/...` 指令。

这种解耦架构带来了一个重要排查常识：**即使你把 Clash Verge Rev 的窗口彻底关掉（或前端渲染白屏），只要后台内核进程还在运行，代理依然在工作；反之如果内核进程被杀毒软件拦截退出，前端界面即便能打开，所有端口也都是不通的。**

---

## 三、Mihomo 配置文件的四大核心区块

一份完整的 Clash/Mihomo YAML 配置文件主要包含以下四个核心逻辑块：

### 3.1 基础端口与模式（`mixed-port`、`mode`、`allow-lan`）

- **`mixed-port`**：同时支持 HTTP 与 SOCKS5 协议的混合入站端口，浏览器与终端工具统一连接这一个端口即可。
- **`mode`**：`rule`（按规则分流）、`global`（全部流量进 `GLOBAL` 组）、`direct`（全部直连）。三者详细差异见[规则、全局与直连模式专题](/wiki/rules/)。
- **`allow-lan`**：是否允许局域网内其他设备（如同一 Wi-Fi 下的手机、Switch 游戏机）把这台电脑当成网关代理使用。

### 3.2 `dns` 模块与 `Fake-IP` / `Redir-Host` 模式

Mihomo 内置了一个高性能本地 DNS 服务器。在 `redir-host` 模式下，内核先向真实上游解析出目标 IP 再进行规则判定；而在现代默认的 `fake-ip` 模式下，内核会先秒回一个 `198.18.0.1/16` 保留网段的虚拟 IP 给浏览器，同时记住“这个虚拟 IP 对应哪个域名”，从而在匹配域名规则时**无需等待远程 DNS 返回就能瞬间完成本地决策**，大幅缩短网页首包等待并杜绝本地 DNS 污染泄露。更多 DNS 细节可参考[DNS 与机场使用关系](/wiki/dns/)及[TUN 虚拟网卡原理](/wiki/clients/tun-mode-principles/)。

### 3.3 `proxies` 与 `proxy-groups`（节点池与策略组嵌套）

- **`proxies`**：存放机场下发的所有原始节点对象（服务器、端口、协议、密码），详情见[代理节点完整解析](/wiki/protocol/node-parameters/)。
- **`proxy-groups`**：策略组是 Clash 体系的灵魂。常见类型包括：
  - `select`（手动选择）：完全由你指定走哪个节点或子策略组。
  - `url-test`（自动测速）：定时向测试 URL 发送请求，自动选择延迟最低的节点。
  - `fallback`（故障转移）：按列表顺序优先使用第一个可用节点，只有当它连续超时失效时才自动切到下一个，避免 `url-test` 频繁横跳导致 AI 或网银账号 IP 变动风控。
  - `load-balance`（负载均衡）：把并发请求分散到多个节点（注意：访问需固定 IP 登录状态的网站或 AI 工具时**切忌使用负载均衡**）。

### 3.4 `rules`（自上而下的单向瀑布流匹配）

规则引擎严格遵循**从第一行到最后一行依次匹配，命中即止（First Match Wins）**的原则：
```yaml
rules:
  - DOMAIN-SUFFIX,openai.com,🤖 AI专用组
  - DOMAIN-KEYWORD,google,🚀 节点选择
  - GEOIP,CN,DIRECT
  - MATCH,🐟 漏网之鱼
```
**最容易踩坑的顺序错误**：如果你把 `MATCH,DIRECT` 放在了前面，后面的所有规则都将永远不会被执行；同理，如果机场规则把 `GEOIP,CN,DIRECT` 放在最前面，而某个 `DOMAIN` 规则放在它后面，就可能触发一次额外的本地 DNS 查询来判断该域名 IP 是否属于中国（即 `no-resolve` 缺失引发的潜在 DNS 泄漏风险）。

---

## 四、Merge 与 Script 全局扩展覆写：不改原订阅的定制方式

许多用户喜欢手动修改订阅文件里的规则，但**一旦点击“更新订阅”，机场新下发的文本会直接把你的手动修改全部覆盖清空**。

Clash Verge Rev 提供了**全局扩展覆写配置（Merge YAML）与扩展脚本（JavaScript Script）**来彻底解决这一痛点：
- **原理**：每次你更新订阅或切换配置时，软件不会直接把原始订阅喂给 Mihomo，而是先执行你的 Merge 合并或 JS 脚本，在内存中动态把你的自定义规则（例如强制把某个内网域名直连、或把 Claude 单独指派给美国节点、`prepend-rules` 插在最前）注入最终生成的 `clash-verge.yaml` 中，再热重载给内核。
- **工程优势**：机场无论何时更新节点、增删落地服务器，你的个人分流规则与特殊代理设置都能**永久保留且自动生效**。

---

## 五、常见问题 FAQ

**问：为什么我在 Clash Verge Rev 里改了设置，但感觉好像没生效？**  
答：请依次核对三件事：1) 顶部或左侧是否真的开启了“系统代理”或“TUN 模式”；2) 如果使用了自建全局扩展脚本（Script），确认脚本没有语法报错导致覆写回退；3) 修改底层 YAML 后查看“日志（Logs）”面板是否有红色告警，确认内核成功 Reload。

**问：Clash Verge Rev 和已经停更的 Clash for Windows 订阅通用吗？**  
答：绝大多数兼容，且 Clash Verge Rev 内置的 Mihomo 内核向后兼容传统 Clash 配置同时新增支持了 `VLESS`、`Reality`、`Hysteria2`、`TUIC` 与 `SS2022` 等新协议。如机场使用了这些新协议，必须使用 Clash Verge Rev 等基于 Mihomo 的现代客户端。

---

## 六、相关知识与参考资料

- **上游与前置**：[05 客户端与配置原理专题](/wiki/clients/) | [机场订阅工作机制](/wiki/protocol/subscription-mechanism/)
- **下游与横向**：[TUN 虚拟网卡工作原理](/wiki/clients/tun-mode-principles/) | [移动端与桌面端客户端差异](/wiki/clients/mobile-vs-desktop-clients/) | [规则、全局与直连模式区别](/wiki/rules/)
- **下载与实操**：[客户端工具与官方下载](/clients/) | [订阅更新失败排查](/wiki/protocol/subscription-troubleshooting/)
- **参考资料**：Clash Verge Rev 官方文档、Mihomo (Clash.Meta) 内核配置指南。（整理更新时间：2026-12-18）
