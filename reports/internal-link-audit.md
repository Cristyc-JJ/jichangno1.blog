# 机场No.1 知识库内链审计报告

生成时间：2026-12-18  
数据源：`reports/internal-link-map.csv`（由 `scripts/generate-seo-reports.mjs` 从 `docs/.vitepress/dist/` 构建产物真实提取）

## 1. 审计结论摘要

- **全站内链总数**：516 条（见 `reports/internal-link-map.csv`）
- **知识库覆盖 URL 数**：43 个（1 个门户总览 + 6 个分类支柱页 + 36 篇深度文章）
- **孤立页面数（0 入链）**：**0**（全部 43 个 `/wiki/*` 页面均至少被知识库首页、对应分类支柱页或相关文章链接）
- **死胡同页面数（0 出链）**：**0**（全部 43 个 `/wiki/*` 页面均具备向上返回所属专题、横向关联技术及向下衔接实操/选购的内链）
- **死链数（Broken Links）**：**0**（经 `npm.cmd run audit` 检查 `docs/.vitepress/dist/` 全部 105 个 HTML 页面，0 失效内链）

## 2. 双向主题集群（Hub-and-Spoke）结构

1. **顶层枢纽**：`/wiki/`（机场网络知识库总览）链接至全部 6 个分类支柱页及高频入门路径文章。
2. **六大支柱页**：
   - `/wiki/network/` ↔ 8 篇网络基础文章
   - `/wiki/routes/` ↔ 6 篇线路新文 + `/wiki/location/`
   - `/wiki/protocol/` ↔ 5 篇协议新文 + `/wiki/protocols/`
   - `/wiki/performance/` ↔ 5 篇性能新文 + `/wiki/latency/`
   - `/wiki/clients/` ↔ 3 篇客户端新文 + `/wiki/rules/` + `/wiki/dns/`
   - `/wiki/security/` ↔ 4 篇安全与隐私文章
3. **跨集群双向闭环**：
   - DNS 集群：`/wiki/network/dns-resolution/` ↔ `/wiki/performance/dns-pollution-vs-hijack/` ↔ `/wiki/security/dns-leak/` ↔ `/wiki/dns/` ↔ `/wiki/clients/clash-verge-principles/`
   - 线路与稳定性集群：`/wiki/routes/iplc-principles/` ↔ `/wiki/routes/iepl-vs-iplc/` ↔ `/wiki/routes/route-comparison/` ↔ `/wiki/performance/evening-congestion/` ↔ `/wiki/performance/packet-loss/` ↔ `/ranking/`
   - 订阅与排障集群：`/wiki/protocol/subscription-mechanism/` ↔ `/wiki/protocol/node-parameters/` ↔ `/wiki/protocol/subscription-troubleshooting/` ↔ `/fix/` ↔ `/clients/`
   - 成本与选购集群：`/wiki/protocol/traffic-multiplier/` ↔ `/wiki/protocol/plan-reset-renewal/` ↔ `/tools/` ↔ `/compare/` ↔ `/brands/edgenova/`
