---
layout: hub
title: 04 网络性能与稳定性｜低延迟卡顿、丢包、抖动、DNS 污染与晚高峰诊断
description: 机场网络知识库 04 分类枢纽页，聚焦低延迟为何网页卡、丢包检测、网络抖动、DNS 污染与劫持区别、浏览器 DevTools 诊断及晚高峰拥堵排查。
---

# 04 网络性能与稳定性（6 篇技术专题）

客户端列表里的绿色延迟数字常常具有欺骗性。本分类教你用工程指标与浏览器工具定位真实的性能瓶颈。

[← 上一专题：03 机场订阅与代理协议](/wiki/protocol/) | [下一专题：05 客户端与配置原理 →](/wiki/clients/)

## 本分类全部文章索引（6 篇）

1. [延迟只有几十毫秒，网页仍然卡在哪里？DNS、握手与首字节](/wiki/latency/) — 为什么 Ping 只有 40ms 但网页白屏 5 秒。
2. [网络丢包的形成原因、检测方式和判断方法](/wiki/performance/packet-loss/) — 区分本地 Wi-Fi 丢包、宽带跨网丢包与远端链路丢包。
3. [网络抖动是什么？如何影响视频、网页与实时通信](/wiki/performance/network-jitter/) — 延迟方差对视频会议卡顿、语音断续与 TCP 吞吐的真实影响。
4. [DNS 污染、DNS 劫持与解析失败的区别](/wiki/performance/dns-pollution-vs-hijack/) — 三类域名异常的特征对比与客户端防污染机制。
5. [如何通过浏览器开发者工具定位网页卡顿](/wiki/performance/devtools-bottleneck/) — 读懂 Network Waterfall 中的 DNS、TLS、TTFB 与 Content Download。
6. [晚高峰网络拥堵的常见原因与诊断方法](/wiki/performance/evening-congestion/) — 20:00–23:00 局域网信道、运营商 QoS 与服务端负载的多日记录排查。
