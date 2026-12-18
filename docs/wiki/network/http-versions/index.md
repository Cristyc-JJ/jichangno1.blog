---
layout: article
title: HTTP/1.1、HTTP/2 与 HTTP/3：网页传输机制对比
description: 依据 RFC 9110/9113/9114 对比 HTTP/1.1 队头阻塞、HTTP/2 多路复用与基于 QUIC 的 HTTP/3，并说明浏览器关闭 QUIC 解决代理卡顿的原因。
---

# HTTP/1.1、HTTP/2 与 HTTP/3：网页传输机制对比

<SourceNote title="技术参考与适用范围" tier-label="01 网络基础知识" date="2026-12-18">
  <p>本文依据 IETF RFC 9112 (HTTP/1.1)、RFC 9113 (HTTP/2) 与 RFC 9114 (HTTP/3) 编写。所属专题：<a href="/wiki/network/">01 网络基础知识</a> | <a href="/wiki/">知识库首页</a>。</p>
</SourceNote>

## 直接结论

网页传输协议的三次大版本演进，核心都是在解决「一个页面包含几十上百个 JS/CSS/图片资源时，如何更快、更省握手地并发传完」：**HTTP/1.1** 受限于每条 TCP 连接串行排队；**HTTP/2** 在单条 TCP 连接内实现了多路复用，但依然受困于底层的 TCP 队头阻塞；**HTTP/3** 则彻底抛弃 TCP 改用基于 UDP 的 [QUIC 协议](/wiki/network/quic-protocol/)，消除了跨流队头阻塞。但在部分限制 UDP 转发或对 UDP 限速的代理网络下，关闭浏览器 QUIC（回退到 HTTP/2）反而能解决特定网站卡顿。

## 三代 HTTP 协议核心对比

| 特性维度 | HTTP/1.1 | HTTP/2 | HTTP/3 |
| --- | --- | --- | --- |
| 底层传输协议 | TCP | TCP | UDP ([QUIC](/wiki/network/quic-protocol/)) |
| 多路复用 | 不支持（浏览器被迫开 6 个并发 TCP） | 支持单连接多流并发 | 原生支持，且各流独立重传 |
| 队头阻塞（HOL） | 应用层 + TCP 层均阻塞 | 消除应用层，但**TCP 丢包仍卡住全部流** | **彻底消除跨流队头阻塞** |
| 头部压缩 | 明文重复头，开销大 | HPACK 压缩 | QPACK 压缩 |
| 弱网/代理兼容性 | 极高 | 极高 | 依赖代理节点是否完善支持 UDP 转发 |

## 机场代理场景下的实操注意

由于 HTTP/3 走 UDP 443 端口，如果你使用的机场节点未开启 UDP 转发，或者本地宽带运营商在晚高峰对高并发 UDP 包做了 QoS 限速，浏览器尝试 HTTP/3 失败并等待回退 HTTP/2 的过程会造成明显停顿。当你发现 YouTube 或 Google 服务偶尔转圈卡死但其他网页正常时，可以在浏览器地址栏输入 `chrome://flags/#enable-quic` 将其设为 `Disabled` 测试对照。

## 相关知识

- **下游**：[QUIC 协议原理](/wiki/network/quic-protocol/) | [TTFB 与网页加载](/wiki/network/ttfb-explained/) | [浏览器 DevTools 定位网页卡顿](/wiki/performance/devtools-bottleneck/)
