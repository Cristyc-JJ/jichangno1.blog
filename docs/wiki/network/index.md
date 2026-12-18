---
layout: hub
title: 01 网络基础知识｜DNS、TCP、TLS、IPv6、HTTP/3 与 QUIC 深度原理
description: 机场网络知识库 01 分类枢纽页，系统覆盖 DNS 完整解析、TCP 三次握手与四次挥手、TLS 握手、IPv4/IPv6、RTT/抖动/丢包、HTTP/1.1–3、QUIC 与 TTFB。
---

# 01 网络基础知识（8 篇技术专题）

理解机场与代理工具的底层行为，离不开对标准互联网协议栈的准确认知。本分类以 RFC 与浏览器工程实践为准绳，按从域名解析到应用层传输的完整链路拆解 8 大核心主题。

[← 返回机场网络知识库总览](/wiki/) | [下一专题：02 机场线路技术 →](/wiki/routes/)

## 本分类全部文章索引

1. [DNS 完整解析过程：从域名输入到网页打开的全过程](/wiki/network/dns-resolution/) — 递归查询、权威应答、TTL 缓存与代理场景下的本地/远端解析边界。
2. [TCP 三次握手与四次挥手：连接建立、断开及常见故障](/wiki/network/tcp-handshake/) — SYN/ACK 状态机、半开连接、SYN 超时与代理中转下的分段握手。
3. [TLS 握手原理：HTTPS 加密连接是如何建立的](/wiki/network/tls-handshake/) — TLS 1.2 与 TLS 1.3 往返次数、ALPN、SNI 暴露与证书校验。
4. [IP 地址、IPv4 与 IPv6：网络地址、出口和访问差异](/wiki/network/ipv4-vs-ipv6/) — 公网/私网地址、NAT 映射、双栈优先回退（Happy Eyeballs）与代理出口差异。
5. [RTT、延迟、抖动与丢包：网络质量指标完整解释](/wiki/network/rtt-latency-jitter-loss/) — 四个常被混用的网络指标定义、测量口径与真实体感权重。
6. [HTTP/1.1、HTTP/2 与 HTTP/3：网页传输机制对比](/wiki/network/http-versions/) — 队头阻塞、多路复用与基于 UDP 的 HTTP/3 在弱网下的表现差异。
7. [QUIC 协议原理：连接建立、迁移与传输优化](/wiki/network/quic-protocol/) — 0-RTT/1-RTT、连接 ID（切换 Wi-Fi/5G 不掉线）与运营商 UDP QoS 冲突。
8. [TTFB 与网页加载：如何区分服务器等待和前端资源加载](/wiki/network/ttfb-explained/) — 用首字节时间（TTFB）拆解后端/代理等待与浏览器渲染耗时。
