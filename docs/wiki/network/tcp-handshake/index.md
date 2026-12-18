---
layout: article
title: TCP 三次握手与四次挥手：连接建立、断开及常见故障
description: 依据 RFC 9293（TCP 规范）拆解 SYN/SYN-ACK/ACK 三次握手、四次挥手 TIME_WAIT 状态、半开连接队列溢出及代理中转下的分段握手原理。
---

# TCP 三次握手与四次挥手：连接建立、断开及常见故障

<SourceNote title="技术参考与适用范围" tier-label="01 网络基础知识" date="2026-12-18">
  <p>本文依据 IETF RFC 9293（Transmission Control Protocol）编写，解释标准 TCP 连接建立与断开机制，以及在代理中转架构下的分段握手特征。所属专题：<a href="/wiki/network/">01 网络基础知识</a> | <a href="/wiki/">知识库首页</a>。</p>
</SourceNote>

## 直接结论

浏览器拿到 [DNS 解析](/wiki/network/dns-resolution/) 返回的 IP 地址后，在真正发送网页请求前，必须先通过 **TCP 三次握手** 确认双方都具备「发送与接收」能力并同步初始序列号（ISN）；通信结束时，由于 TCP 是全双工通道，双方必须通过 **四次挥手** 各自独立关闭发送方向。在代理与机场使用场景中，一次端到端访问往往被拆成「本地设备 ↔ 入口服务器」与「入口/中转 ↔ 落地服务器 ↔ 目标网站」等多段独立 TCP 握手，这也是为什么中转线路比直连往往更容易改善远距离丢包重传的原因。

## 一、三次握手的完整状态机

1. **第一次握手（`SYN`, Client → `SYN_SENT`）**：客户端随机生成初始序列号 `seq = x`，向服务器目标端口（如 `443`）发送 `SYN` 标志位报文。若此处超时无响应，通常意味着目标端口未开放、被防火墙丢弃或中间路由不可达。
2. **第二次握手（`SYN + ACK`, Server → `SYN_RCVD`）**：服务器收到 `SYN` 后，分配内核半连接队列（SYN Queue）资源，返回 `SYN = 1, ACK = 1`，确认号 `ack = x + 1`，并携带服务器自己的初始序列号 `seq = y`。
3. **第三次握手（`ACK`, Client → `ESTABLISHED`）**：客户端收到 `SYN + ACK` 后确认自身接收与发送均正常，回复 `ACK = 1, ack = y + 1`。服务器收到后将连接移入全连接队列（Accept Queue），双方正式进入 `ESTABLISHED` 数据传输态。

**为什么不能是两次握手？**  
如果仅用两次握手，当网络中滞留的旧 `SYN` 报文延迟到达服务器时，服务器会误以为客户端发起了新连接并一直分配内存等待数据，造成资源白白耗尽；第三次握手确保了客户端对当前连接有效性的最终确认。

## 二、四次挥手与 `TIME_WAIT` 的工程意义

1. **主动关闭方发送 `FIN`**：表示「我已没有数据要发给你，但我仍可接收你的剩余数据」。
2. **被动关闭方回复 `ACK`**：进入 `CLOSE_WAIT`，此时若服务端程序存在 Bug 未及时关闭 Socket，连接会大量堆积在 `CLOSE_WAIT`。
3. **被动关闭方发送 `FIN`**：待数据发送完毕后，向主动方发出 `FIN`。
4. **主动关闭方回复 `ACK` 并进入 `TIME_WAIT`（持续 `2MSL`）**：`2MSL`（Maximum Segment Lifetime，通常 60–120 秒）确保两件事——万一最后一个 `ACK` 丢失，被动方重传 `FIN` 时主动方还能再次应答；同时让本次连接的旧迷途数据包在网络中自然消亡，避免污染复用同一四元组的新连接。

## 三、机场与代理场景下的分段握手与常见故障

- **本地到入口的快速握手**：在使用 [中转线路](/wiki/routes/relay-routes/) 或 [BGP 接入](/wiki/routes/bgp-routing/) 时，你的设备只需与距离很近的国内入口机房完成三次握手（往返耗时通常仅几十毫秒），极大降低了初始握手阶段受国际公网丢包的影响。
- **常见故障定位**：
  - 抓包或日志出现 `SYN timeout` / `Connection timed out`：说明连第一跳入口或目标端口都没握手成功，优先按 [手机热点正常宽带超时排查](/fix/network/) 检查本地网络或端口拦截。
  - 出现 `Connection reset by peer (RST)`：说明连接在握手或传输中途被对端或中间设备强制复位，常见于端口协议特征异常或服务端并发超限（参考 [设备数与并发连接数限制](/guides/devices/)）。

## 四、相关知识与下一步

- **前置与横向**：[DNS 完整解析过程](/wiki/network/dns-resolution/) | [RTT、延迟、抖动与丢包](/wiki/network/rtt-latency-jitter-loss/)
- **下游深入**：[TLS 握手原理](/wiki/network/tls-handshake/) | [HTTP/1.1、HTTP/2 与 HTTP/3 对比](/wiki/network/http-versions/) | [QUIC 协议原理](/wiki/network/quic-protocol/)
