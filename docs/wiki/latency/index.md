---
layout: article
title: 延迟只有几十毫秒，网页仍然卡在哪里？DNS、握手与首字节
description: 拆解客户端 Ping 延迟很低但浏览器依然转圈卡顿的四个环节：本地 DNS 阻塞、TLS 握手往返、HTTP 首字节等待（TTFB）与并发阻塞。
---

# 延迟只有几十毫秒，网页仍然卡在哪里？DNS、握手与首字节

## 直接结论

客户端列表里显示的 `45ms` 往往只是**单一一次 TCP 连通或 URL-Test 测速结果**，它不代表完整网页加载的耗时。真实打开一个复杂网页时，浏览器要经历 **DNS 解析 → 建立加密通道（TLS 握手）→ 等待服务器返回首字节（TTFB）→ 加载几十个静态资源**。只要其中 DNS 或 TLS 发生丢包重传，45ms 的节点一样会卡出 5 秒以上的白屏。

## 网页卡顿的四个常见断点

| 环节 | 耗时暴涨的典型表现 | 怎么用浏览器开发者工具验证 |
| --- | --- | --- |
| 1. 本地 DNS 查询阻塞 | 浏览器左下角长期显示「正在解析主机…」 | Network 面板 Timing 中 `DNS Lookup` 超过 500ms |
| 2. TLS 握手丢包 | 显示「正在建立安全连接…」，偶发直接重置 | Timing 中 `SSL / TLS` 耗时异常或直接 `ERR_CONNECTION_RESET` |
| 3. 首字节等待（TTFB） | 连接已建立但目标服务器迟迟不吐出页面 | `Waiting for server response` 超过 1.5 秒（可能是落地机过载或目标站限流） |
| 4. 浏览器扩展或 HTTP/3 冲突 | 特定网站卡死，换无痕模式却很快 | 关闭 QUIC (`chrome://flags/#enable-quic`) 或禁用冲突扩展对比 |

## 实操排错顺序

1. 按 `F12` 打开浏览器开发者工具切换到 `Network` 标签，刷新卡顿页面；
2. 点击第一条主文档请求，查看 `Timing` 瀑布图里究竟是哪一段色块最长；
3. 如果是 `DNS Lookup` 慢，重点检查 [系统 DNS 和客户端 DNS 谁在处理查询](/wiki/dns/)；如果是 `Initial connection / SSL` 慢，则尝试更换同地区另一条节点或切换传输入口。

## 延伸阅读

- **所属专题**：[04 网络性能与稳定性专题](/wiki/performance/) | [机场网络知识库总览](/wiki/)
- **深度原理**：[RTT、延迟、抖动与丢包完整解释](/wiki/network/rtt-latency-jitter-loss/) | [TTFB 与网页加载拆解](/wiki/network/ttfb-explained/) | [如何用 DevTools 定位网页卡顿](/wiki/performance/devtools-bottleneck/) | [晚高峰拥堵诊断](/wiki/performance/evening-congestion/)
