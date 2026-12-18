---
layout: hub
title: 机场网络知识库｜从网络基础、线路协议到客户端原理的完整技术指南
description: 从网络基础（DNS/TCP/TLS/HTTP/QUIC）、机场线路（IPLC/IEPL/BGP）、代理协议与流量倍率，到客户端配置原理与安全隐私边界的系统化中文知识库。
---

# 机场网络知识库

从网络基础、机场线路、代理协议到客户端配置与故障诊断，系统理解机场网络技术。本知识库以 RFC/IETF 标准、MDN 与主流开源内核（Mihomo / Xray-core）文档为工程参照，严格区分**通用网络原理**与**特定商家的真实套餐能力**。

<div class="wiki-hero-actions">
  <a href="#learning-path" class="btn-cta">按新手学习路线阅读 ↓</a>
  <a href="/choose/" class="btn-alt">去选机场（三步筛选）</a>
  <a href="/tools/" class="btn-alt">流量倍率成本计算器</a>
</div>

## 六大知识分类总览（36+ 篇系统技术文档）

<div class="wiki-cat-grid">
  <section class="wiki-cat-card">
    <div class="wc-head"><span class="wc-num">01</span><h3><a href="/wiki/network/">网络基础知识</a></h3><span class="wc-count">8 篇</span></div>
    <p>理解域名解析、连接建立、加密握手与现代网页传输机制，建立排查任何网络故障的底层坐标系。</p>
    <ul>
      <li><a href="/wiki/network/dns-resolution/">DNS 完整解析过程（核心支柱）</a></li>
      <li><a href="/wiki/network/tcp-handshake/">TCP 三次握手与四次挥手</a></li>
      <li><a href="/wiki/network/tls-handshake/">TLS 握手原理与 HTTPS 加密</a></li>
    </ul>
    <a href="/wiki/network/" class="wc-more">进入 01 网络基础知识专题 →</a>
  </section>

  <section class="wiki-cat-card">
    <div class="wc-head"><span class="wc-num">02</span><h3><a href="/wiki/routes/">机场线路技术</a></h3><span class="wc-count">7 篇</span></div>
    <p>拆解国内入口、跨境传输段与境外落地出口三段架构，辨别 IPLC、IEPL、BGP 与普通公网中转的真实边界。</p>
    <ul>
      <li><a href="/wiki/routes/iplc-principles/">IPLC 专线原理与常见误解</a></li>
      <li><a href="/wiki/routes/iepl-vs-iplc/">IEPL 专线原理与 IPLC 差异</a></li>
      <li><a href="/wiki/location/">节点地区、出口 IP 与识别差异</a></li>
    </ul>
    <a href="/wiki/routes/" class="wc-more">进入 02 机场线路技术专题 →</a>
  </section>

  <section class="wiki-cat-card">
    <div class="wc-head"><span class="wc-num">03</span><h3><a href="/wiki/protocol/">机场订阅与代理协议</a></h3><span class="wc-count">6 篇</span></div>
    <p>看懂订阅链接的下发机制、节点参数、流量倍率扣费逻辑、协议兼容性以及套餐刷新与到期规则。</p>
    <ul>
      <li><a href="/wiki/protocol/subscription-mechanism/">机场订阅是什么：更新与下发机制</a></li>
      <li><a href="/wiki/protocol/traffic-multiplier/">流量倍率如何影响实际可用额度</a></li>
      <li><a href="/wiki/protocols/">协议、传输方式与订阅格式核对</a></li>
    </ul>
    <a href="/wiki/protocol/" class="wc-more">进入 03 订阅与协议专题 →</a>
  </section>

  <section class="wiki-cat-card">
    <div class="wc-head"><span class="wc-num">04</span><h3><a href="/wiki/performance/">网络性能与稳定性</a></h3><span class="wc-count">6 篇</span></div>
    <p>区分 Ping 延迟、抖动、丢包与 TTFB，用浏览器 DevTools 和可控对照法准确定位晚高峰卡顿根因。</p>
    <ul>
      <li><a href="/wiki/latency/">为什么低延迟不代表网页加载快？</a></li>
      <li><a href="/wiki/performance/packet-loss/">网络丢包的成因、检测与判断</a></li>
      <li><a href="/wiki/performance/evening-congestion/">晚高峰拥堵的常见原因与诊断</a></li>
    </ul>
    <a href="/wiki/performance/" class="wc-more">进入 04 网络性能与稳定性专题 →</a>
  </section>

  <section class="wiki-cat-card">
    <div class="wc-head"><span class="wc-num">05</span><h3><a href="/wiki/clients/">客户端与配置原理</a></h3><span class="wc-count">5 篇</span></div>
    <p>深入 Clash Verge Rev、规则/全局模式、TUN 虚拟网卡、Fake-IP 解析以及 Shadowrocket/Stash 的底层差异。</p>
    <ul>
      <li><a href="/wiki/clients/clash-verge-principles/">Clash Verge Rev 工作原理与配置体系</a></li>
      <li><a href="/wiki/rules/">规则模式、全局模式与 TUN 区别</a></li>
      <li><a href="/wiki/dns/">DNS 配置、Fake-IP 与真实 IP 机制</a></li>
    </ul>
    <a href="/wiki/clients/" class="wc-more">进入 05 客户端与配置原理专题 →</a>
  </section>

  <section class="wiki-cat-card">
    <div class="wc-head"><span class="wc-num">06</span><h3><a href="/wiki/security/">网络安全与隐私</a></h3><span class="wc-count">4 篇</span></div>
    <p>客观理解 DNS 泄漏、TLS 证书校验、代理链路的隐私边界与公共 Wi-Fi 安全操作，不夸大匿名承诺。</p>
    <ul>
      <li><a href="/wiki/security/dns-leak/">DNS 泄漏是什么？如何检测与理解</a></li>
      <li><a href="/wiki/security/https-certificates/">HTTPS 证书、加密与证书错误</a></li>
      <li><a href="/wiki/security/public-wifi-safety/">公共 Wi-Fi、代理与账号安全</a></li>
    </ul>
    <a href="/wiki/security/" class="wc-more">进入 06 网络安全与隐私专题 →</a>
  </section>
</div>

## 新手学习路线 {#learning-path}

建议按以下顺序建立完整认知，每一步都可点击直达对应深度文档：

`1. DNS 解析` ([DNS 完整解析](/wiki/network/dns-resolution/)) → `2. TCP 连接` ([三次握手与挥手](/wiki/network/tcp-handshake/)) → `3. TLS 加密` ([TLS 握手原理](/wiki/network/tls-handshake/)) → `4. HTTP/QUIC` ([HTTP/1.1 到 HTTP/3](/wiki/network/http-versions/)) → `5. 机场线路` ([IPLC 与 IEPL](/wiki/routes/iplc-principles/)) → `6. 订阅与协议` ([订阅机制与倍率](/wiki/protocol/subscription-mechanism/)) → `7. 客户端与 TUN` ([Clash Verge Rev 原理](/wiki/clients/clash-verge-principles/)) → `8. 故障排查` ([故障分诊中心](/fix/))

## 核心专题快速直达

- **机场线路专题**：对比 [IPLC 原理](/wiki/routes/iplc-principles/)、[IEPL 与 IPLC 差异](/wiki/routes/iepl-vs-iplc/)、[BGP 多线接入](/wiki/routes/bgp-routing/) 与 [中转线路工作方式](/wiki/routes/relay-routes/)，再结合 [边缘节点档案](/brands/edgenova/) 与 [完整排行榜](/ranking/) 核对具体套餐。
- **客户端原理专题**：搞懂 [规则模式与 TUN](/wiki/rules/)、[Fake-IP 解析](/wiki/dns/) 与 [iOS/Mac/PC 客户端差异](/wiki/clients/mobile-vs-desktop-clients/) 后，前往 [客户端下载中心](/clients/) 挑选对应软件。
- **网络性能与排障**：分清 [网络抖动](/wiki/performance/network-jitter/)、[DNS 污染与劫持](/wiki/performance/dns-pollution-vs-hijack/) 与 [DevTools 卡顿定位](/wiki/performance/devtools-bottleneck/)，配合 [单变量排障指南](/fix/network/) 逐层恢复。

## 近期更新与常见问题（FAQ）

<div class="wiki-faq">
  <details open>
    <summary>为什么知识库把「通用网络原理」和「具体机场商家」严格分开写？</summary>
    <p>技术原理（如 DNS 解析、IPLC 跨境专线、TUN 虚拟网卡）是客观工程事实；而具体某家机场的套餐是否真包含专线、倍率如何扣费，会随商家运营调整而变化，必须在 <a href="/brands/">品牌档案库</a> 中按证据分级核验。</p>
  </details>
  <details open>
    <summary>普通用户买机场前，最先看哪三篇知识文章就能避开 80% 的坑？</summary>
    <p>推荐先读 <a href="/wiki/protocol/traffic-multiplier/">流量倍率原理</a>、<a href="/wiki/routes/iplc-principles/">IPLC 专线原理与误解</a> 和 <a href="/wiki/rules/">系统代理与 TUN 模式的区别</a>，再用 <a href="/tools/">成本计算器</a> 算清账目。</p>
  </details>
  <details open>
    <summary>延迟测试只有 35ms，为什么打开海外网页或 AI 工具还是很慢？</summary>
    <p>Ping 延迟只反映单次往返时间，真实网页加载还受 DNS 查询阻塞、TLS 握手丢包和首字节等待（TTFB）影响，可查阅 <a href="/wiki/latency/">低延迟却卡顿分析</a> 与 <a href="/wiki/network/ttfb-explained/">TTFB 与网页加载</a>。</p>
  </details>
</div>

<style>
.wiki-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 18px 0 28px;
}

.wiki-cat-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin: 18px 0 32px;
}

.wiki-cat-card {
  background: #ffffff;
  border: 1px solid #e3e2f2;
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wc-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.wc-num {
  font-weight: 900;
  font-style: italic;
  color: #5834e7;
  font-size: 20px;
}

.wc-head h3 {
  margin: 0;
  font-size: 18px;
  flex: 1;
}

.wc-head h3 a {
  color: #19182d;
}

.wc-head h3 a:hover {
  color: #5834e7;
}

.wc-count {
  font-size: 12px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  background: #f2efff;
  color: #5834e7;
}

.wiki-cat-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: #4a4964;
}

.wiki-cat-card ul {
  margin: 0;
  padding-left: 1.2em;
  font-size: 13.5px;
  color: #19182d;
  display: grid;
  gap: 4px;
}

.wiki-cat-card ul a {
  color: #5834e7;
}

.wc-more {
  margin-top: auto;
  padding-top: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #5834e7;
}

.wiki-faq {
  display: grid;
  gap: 10px;
  margin-top: 14px;
}

.wiki-faq details {
  background: #ffffff;
  border: 1px solid #e3e2f2;
  border-radius: 12px;
  padding: 12px 16px;
}

.wiki-faq summary {
  cursor: pointer;
  font-weight: 700;
  color: #19182d;
}

.wiki-faq p {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: #4a4964;
}

@media (max-width: 820px) {
  .wiki-cat-grid {
    grid-template-columns: 1fr;
  }
}
</style>
