---
layout: article
title: TLS 握手原理：HTTPS 加密连接是如何建立的
description: 依据 RFC 8446（TLS 1.3）与 RFC 5246（TLS 1.2），拆解 HTTPS 加密握手过程、密钥协商、ALPN、SNI 指示与代理场景下的加密边界。
---

# TLS 握手原理：HTTPS 加密连接是如何建立的

<SourceNote title="技术参考与适用范围" tier-label="01 网络基础知识" date="2026-12-18">
  <p>本文依据 IETF RFC 8446（TLS 1.3）与 MDN Web Docs 编写。所属专题：<a href="/wiki/network/">01 网络基础知识</a> | <a href="/wiki/">知识库首页</a>。</p>
</SourceNote>

## 直接结论

[TCP 三次握手](/wiki/network/tcp-handshake/) 只建立了一条「明文管道」，真正保证你输入的账号、密码和网页内容不被沿途路由器窃听或篡改的，是紧随其后的 **TLS（Transport Layer Security）握手**。现代主流网站已普遍采用 **TLS 1.3**，将传统 TLS 1.2 需要 2 个往返（2-RTT）的密钥协商压缩到了 **1-RTT**（会话复用甚至可做到 0-RTT），大幅降低了跨国访问时的首包等待时间（[TTFB](/wiki/network/ttfb-explained/)）。

## 一、TLS 1.3 的核心握手流程（1-RTT）

1. **ClientHello**：客户端在第一包中同时发送三样关键信息——支持的 TLS 版本与加密套件列表、`Key Share`（客户端生成的临时 ECDHE 公钥参数），以及 **SNI（Server Name Indication，服务器名称指示）** 与 **ALPN（应用层协议协商，如 `h2` 或 `http/1.1`）**。
2. **ServerHello + 证书 + Finished**：服务器选定加密套件并返回自己的 `Key Share`，此时双方已具备计算出对称会话密钥的全部材料！因此服务器紧接着在同一轮往返中用刚协商出的密钥加密发送数字证书（`Certificate`）、签名验证（`CertificateVerify`）与握手结束标识（`Finished`）。
3. **客户端校验证书并立即发送加密 HTTP 请求**：客户端验证证书链是否由受信任 CA 签发、域名是否匹配以及系统时间是否在证书有效期内；校验通过后回复 `Finished`，同时直接把第一条加密后的 HTTP 请求发出去。

## 二、为什么 SNI 暴露与系统时间偏差会导致代理连接失败？

- **SNI 暴露问题**：在未启用 ECH（Encrypted Client Hello）的标准 TLS 1.2/1.3 中，第一包 `ClientHello` 里的目标域名 `SNI` 是明文的——这是为了同一台服务器托管多个 HTTPS 网站时知道该出示哪张证书。代理协议（如 Trojan、VLESS+TLS/Reality）之所以要外包一层 TLS 或伪装目标 SNI，正是为了在加密隧道外层呈现正常的 HTTPS 握手特征。
- **系统时间偏差导致握手直接失败**：TLS 证书包含严格的 `Not Before` 与 `Not After` 有效期。如果台式机或双系统电脑时钟偏差超过数小时甚至年份错误，客户端或浏览器会直接判定证书过期/未生效而中断连接（详见 [同一配置手机可用电脑不可用排查](/fix/one-device/)）。

## 三、TLS 与代理服务器之间的隐私边界

开启机场代理访问 `https://example.com` 时，**机场服务器看到的是你已经加密过的 HTTPS 密文**，它能知道你访问了哪个域名（通过 CONNECT 或 SNI）以及传输了多少字节流量，但**无法解密你在 HTTPS 网页内填写的密码、聊天内容或表单数据**——前提是你的设备上没有安装第三方未知根证书（详见 [HTTPS 证书、加密连接与证书错误](/wiki/security/https-certificates/)）。

## 四、相关知识与下一步

- **前置**：[DNS 完整解析过程](/wiki/network/dns-resolution/) | [TCP 三次握手与四次挥手](/wiki/network/tcp-handshake/)
- **横向与实操**：[HTTPS 证书与证书错误](/wiki/security/https-certificates/) | [TTFB 与网页加载](/wiki/network/ttfb-explained/) | [HTTP/1.1 到 HTTP/3 对比](/wiki/network/http-versions/)
