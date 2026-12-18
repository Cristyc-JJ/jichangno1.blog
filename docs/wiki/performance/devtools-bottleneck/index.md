---
title: 如何通过浏览器开发者工具定位网页卡顿：Network 瀑布流与阶段耗时拆解
description: 教普通用户与技术人员利用 Chrome/Edge DevTools 的 Network 瀑布流（Queueing、DNS、TCP、TLS、TTFB、Download），一眼分清网页慢是电脑卡、机场慢还是目标网站自身卡。
date: 2026-12-18
updatedAt: 2026-12-18
---

# 如何通过浏览器开发者工具定位网页卡顿：Network 瀑布流与阶段耗时拆解

> **直接结论**：觉得“挂了代理打开网页还是很慢”，千万别只凭感觉猜。按 `F12` 打开浏览器开发者工具（DevTools）切换到 `Network`（网络）面板并刷新页面，查看 `Timing` 瀑布流：如果 **`Initial connection` / `SSL` 耗时极长或直接 `Pending/Failed`**，重点查本地到机场节点的连通性；如果 **`Waiting for server response (TTFB)` 极长**，通常是节点落地到目标服务器太慢或目标服务器自身算力瓶颈；如果 **`Content Download` 耗时极长**，才是节点下行带宽不足。

## 一、适用读者与前置知识

本文面向希望摆脱“盲猜节点好坏”、想用客观工程证据排查网页加载慢的用户。建议结合[TTFB 与网页加载拆解](/wiki/network/ttfb-explained/)与[HTTP/1.1、HTTP/2 与 HTTP/3 对比](/wiki/network/http-versions/)一起学习。

---

## 二、打开 Network 面板前的三个关键设置

按 `F12`（macOS 为 `Cmd + Option + I`）打开 Chrome / Edge 开发者工具，切到 **Network** 标签页：
1. 勾选 **Disable cache（停用缓存）**：避免浏览器直接读取本地缓存掩盖真实网络请求耗时。
2. 勾选 **Preserve log（保留日志）**：防止页面发生 301/302 重定向跳转时把最初的请求记录清空。
3. 确认筛选器选在 **All**，然后按 `Ctrl + R` / `F5` 重新加载页面。

---

## 三、读懂 Timing 瀑布流的六大核心阶段

点击任意一个耗时较长的主文档请求（或核心接口请求），切换到右侧 **Timing** 子标签页，你会看到一条彩色的瀑布时间轴：

1. **Queueing / Stalled（排队与阻塞）**：请求还没发出浏览器。若这里耗时长，往往是浏览器同域名并发连接数占满（HTTP/1.1 常见），或本地代理客户端/浏览器扩展程序正在阻塞检查请求。
2. **DNS Lookup（域名解析）**：如果这里花了数百毫秒，或者干脆卡住报错，说明本地或代理客户端的 DNS 配置有问题（详见[DNS 解析](/wiki/network/dns-resolution/)与[DNS 污染排查](/wiki/performance/dns-pollution-vs-hijack/)）。注意在代理模式下，若客户端接管域名解析，浏览器看到的 DNS 耗时可能接近 `0ms`（本地直接交给代理端口）。
3. **Initial connection（建立连接 / TCP）**：在直连模式下代表与目标服务器完成 TCP 握手的时间；在代理模式下，由于本机只需先和本地 Clash 端口（`127.0.0.1:7890`）建立连接，部分客户端会先秒回本地握手成功，实际跨海连接耗时往往并入后续的 SSL 或 TTFB 阶段。
4. **SSL（TLS 握手）**：在直连或透明代理环境下，代表完成 [TLS 加密握手](/wiki/network/tls-handshake/) 的耗时。如果该阶段频繁卡在 `1000ms` 以上甚至失败，说明连接链路存在高丢包或 SNI 干扰。
5. **Waiting for server response（TTFB）**：从请求发完到收到服务端第一个响应字节的等待时间。**这是最容易被误解的阶段**：它包含了“机场节点往返目标源站的网络延迟 + 目标服务器后端数据库查询/AI 推理生成首字的耗时”。例如 ChatGPT 生成长回复前思考 2 秒，这 2 秒全都算在 TTFB 里，换再快的机场也无法缩短目标服务器的思考时间。
6. **Content Download（内容下载）**：真正接收大体积 JS、图片或视频分片的时间。如果一个 5MB 的 JS 文件下载了 15 秒，说明当前节点的**持续下载带宽不足或遭遇严重丢包降速**。

---

## 四、常见问题 FAQ

**问：瀑布流里看到某个第三方域名（如 `fonts.googleapis.com` 或广告统计脚本）一直转圈卡住，但主体其实已经出来了，这算机场问题吗？**  
答：如果只有某个特定第三方域名卡住而主体页面秒开，往往是该第三方源站本身故障，或者是你的客户端分流规则把那个脚本错误放进了“直连（DIRECT）”而国内正好打不开它。

**问：DevTools 里显示 `ERR_CONNECTION_RESET` 或 `ERR_TIMED_OUT` 该看哪里？**  
答：先看 `Remote Address` 栏：如果显示的是 `127.0.0.1:7890`，说明请求确实发给了本地代理软件，问题出在代理节点本身不通或客户端规则错误；如果显示的是一个公网 IP（且不是你本机代理端口），说明请求绕过了系统代理直接发向公网了。

---

## 五、相关知识与参考资料

- **上游与前置**：[04 网络性能与稳定性专题](/wiki/performance/) | [TTFB 与网页加载拆解](/wiki/network/ttfb-explained/)
- **下游与横向**：[为什么低延迟不代表网页加载快](/wiki/latency/) | [网络丢包形成原因与检测](/wiki/performance/packet-loss/) | [晚高峰网络拥堵诊断](/wiki/performance/evening-congestion/)
- **参考资料**：Chrome DevTools 官方文档（Network Reference & Timing Breakdown）。（整理更新时间：2026-12-18）
