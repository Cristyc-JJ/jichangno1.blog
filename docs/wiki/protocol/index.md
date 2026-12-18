---
layout: hub
title: 03 机场订阅与代理协议｜订阅机制、节点参数、流量倍率与续费周期
description: 机场网络知识库 03 分类枢纽页，涵盖订阅地址下发与更新机制、节点参数解析、流量倍率计算、常见代理协议原理、订阅失败排查及套餐刷新规则。
---

# 03 机场订阅与代理协议（6 篇技术专题）

选好线路之后，决定你每天「能不能顺利连上、流量够不够用」的，正是订阅下发格式、代理协议与计费倍率规则。

[← 上一专题：02 机场线路技术](/wiki/routes/) | [下一专题：04 网络性能与稳定性 →](/wiki/performance/)

## 本分类全部文章索引（6 篇）

1. [机场订阅是什么：订阅地址、节点信息和更新机制](/wiki/protocol/subscription-mechanism/) — HTTPS 拉取、UA 识别、Base64/YAML 下发与 Token 泄露防护。
2. [代理节点完整解析：服务器、端口、协议和参数](/wiki/protocol/node-parameters/) — 拆解 `server`、`port`、`uuid/password`、`sni`、`alpn` 与传输参数。
3. [流量倍率是什么：不同倍率如何影响实际可用流量](/wiki/protocol/traffic-multiplier/) — 单双向计费与 0.5x/1x/1.5x/2x 倍率下的实际物理传输上限。
4. [协议、传输方式和订阅格式怎么区分？附兼容性核对表](/wiki/protocols/) — SS、Trojan、VMess、VLESS、Hysteria2 与客户端内核兼容边界。
5. [订阅更新失败的原因及完整排查方法](/wiki/protocol/subscription-troubleshooting/) — 区分域名超时、403/HTML 登录页响应与 YAML 解析错误。
6. [机场套餐、流量刷新、到期与续费机制](/wiki/protocol/plan-reset-renewal/) — 自然月 1 号重置、30 天滚动重置与不限时流量包的账目边界。
