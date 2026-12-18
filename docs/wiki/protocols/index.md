---
layout: article
title: 协议、传输方式和订阅格式怎么区分？附兼容性核对表
description: 厘清代理协议、传输层封装与客户端订阅格式三者的区别，提供主流客户端（Clash Verge Rev、Shadowrocket、v2rayN、Stash）兼容性核对表。
---

# 协议、传输方式和订阅格式怎么区分？附兼容性核对表

## 直接结论

「导入订阅失败」和「导入后连不上」经常被混为一谈。实际上，**订阅格式**决定客户端能不能把节点列表读出来（比如 YAML 还是 Base64），**代理协议**决定怎么加密鉴权（比如 Shadowsocks、Trojan、VMess、VLESS、Hysteria2），而**传输方式**决定数据包长什么样（比如 TCP、WebSocket、gRPC、Reality）。三者必须全部与客户端内核匹配。

## 主流客户端兼容性核对表

| 客户端名称 | 适用系统 | 底层核心 | 原生订阅格式 | 常见协议兼容要点 |
| --- | --- | --- | --- | --- |
| **Clash Verge Rev** | Windows / macOS / Linux | Mihomo（Clash.Meta） | Clash YAML | 支持 SS、Trojan、VMess、VLESS（含 Reality）、Hysteria2 等现代协议 |
| **Shadowrocket** | iOS / iPadOS | 自研多协议内核 | Base64 / SIP008 / YAML | 兼容性极广，但部分最新传输参数需更新到近期 App Store 版本 |
| **v2rayN** | Windows | Xray-core / sing-box / Mihomo | Base64 / JSON / YAML | 需在设置中确保所选核心（Core）支持对应协议（如 VLESS+Reality 需 Xray 或 sing-box/Mihomo） |
| **Stash** | macOS / iOS | 基于 Clash 扩展内核 | Clash YAML | 支持 Clash 规则生态与现代主流协议，建议保持版本更新 |

## 遇到导入报错或节点空白怎么查？

1. 如果提示「YAML 格式错误」或列表为空：检查是不是把 Base64 通用链接直接填进了只认 Clash YAML 的旧客户端，或者订阅链接过期返回了 HTML 登录页（参考 [订阅更新失败排查](/fix/refresh/)）。
2. 如果列表里有节点，但某几个节点图标灰色或报错 `unsupported protocol`：说明你的客户端内核版本太老，例如用停更的原版 Clash 内核去读取 VLESS/Hysteria2 配置（参考 [Clash 与 Mihomo 内核匹配](/clients/clash/)）。

## 延伸阅读

- **所属专题**：[03 机场订阅与代理协议专题](/wiki/protocol/) | [机场网络知识库总览](/wiki/)
- **深度原理**：[机场订阅工作机制](/wiki/protocol/subscription-mechanism/) | [代理节点完整解析](/wiki/protocol/node-parameters/) | [订阅更新失败完整排查](/wiki/protocol/subscription-troubleshooting/) | [移动端与桌面端客户端差异](/wiki/clients/mobile-vs-desktop-clients/)
