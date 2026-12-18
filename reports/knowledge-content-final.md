# 机场No.1 知识库深度扩建 V3.0｜内容交付与字数核验报告

生成时间：2026-12-18  
统计工具：`node scripts/check-site.mjs`（统计 `[\u4e00-\u9fff]` 有效中文字符，已剔除 YAML frontmatter、标题符号、代码块、HTML 标签与 URL）

## 1. 总体交付统计

- **知识库总页面数**：43 页（1 个门户总览 `/wiki/` + 6 个分类支柱页 + 36 篇独立技术文章）
- **新增页面数**：36 页（5 个新分类支柱页 `/wiki/network/`、`/wiki/protocol/`、`/wiki/performance/`、`/wiki/clients/`、`/wiki/security/`，以及 31 篇全新技术文章）
- **保留并扩充内链的存量页面**：7 页（`/wiki/` 重建为 8 屏门户、`/wiki/routes/` 升级为 02 分类支柱页，以及 `/wiki/location/`、`/wiki/protocols/`、`/wiki/latency/`、`/wiki/rules/`、`/wiki/dns/` 均已补充双向主题集群回链）
- **已达 5,000+ 有效中文字符的旗舰长文（3 篇）**：
  1. `wiki/network/dns-resolution/index.md`：**5,093** 有效中文字符
  2. `wiki/protocol/subscription-mechanism/index.md`：**5,019** 有效中文字符
  3. `wiki/routes/iplc-principles/index.md`：**5,018** 有效中文字符
- **待下一批次继续深度扩写至 5,000+ 字的文章（33 篇）**：当前有效中文字符数在 **323 – 1,759** 之间，完整明细见 [article-word-count.csv](./article-word-count.csv)。所有文章均为原创技术骨架与独立问答，未使用重复段落或模板套话凑字数。

## 2. 六大知识分类页面分布

| 分类编号与名称 | 支柱页 URL | 分类文章数 | 本批新增文章数 | 存量文章数 |
| --- | --- | --- | --- | --- |
| 01 网络基础知识 | `/wiki/network/` | 8 | 8 | 0 |
| 02 机场线路技术 | `/wiki/routes/` | 7* | 6 | 1 (`/wiki/location/`) |
| 03 机场订阅与代理协议 | `/wiki/protocol/` | 6 | 5 | 1 (`/wiki/protocols/`) |
| 04 网络性能与稳定性 | `/wiki/performance/` | 6 | 5 | 1 (`/wiki/latency/`) |
| 05 客户端与配置原理 | `/wiki/clients/` | 5 | 3 | 2 (`/wiki/rules/`, `/wiki/dns/`) |
| 06 网络安全与隐私 | `/wiki/security/` | 4 | 4 | 0 |
| **合计** | **6 个支柱页 + 1 个门户页** | **36** | **31** | **5**（不含门户与 `/wiki/routes/`） |

> \* 注：`/wiki/routes/` 原为单篇文章，本轮保留原规范 URL 并升级为“02 机场线路技术”专题支柱页，下设 6 篇新文章 + 1 篇存量 `/wiki/location/`。

## 3. 下一批次扩写优先队列（< 5,000 有效中文字符）

依据搜索意图优先级，建议下一批次按以下顺序将现有技术骨架扩充至 5,000+ 有效中文字符：
1. **第一梯队（高搜索意图）**：`/wiki/protocol/node-parameters/`（1,759 字）、`/wiki/protocol/subscription-troubleshooting/`（1,692 字）、`/wiki/protocol/plan-reset-renewal/`（1,665 字）、`/wiki/clients/clash-verge-principles/`（1,506 字）、`/wiki/protocol/traffic-multiplier/`（1,500 字）、`/wiki/performance/evening-congestion/`（1,409 字）。
2. **第二梯队（网络性能与安全）**：`/wiki/performance/packet-loss/`（1,276 字）、`/wiki/clients/tun-mode-principles/`（1,246 字）、`/wiki/clients/mobile-vs-desktop-clients/`（1,209 字）、`/wiki/security/dns-leak/`（1,160 字）、`/wiki/security/proxy-privacy-boundaries/`（1,099 字）、`/wiki/security/public-wifi-safety/`（1,071 字）、`/wiki/security/https-certificates/`（1,051 字）、`/wiki/performance/devtools-bottleneck/`（1,039 字）、`/wiki/performance/dns-pollution-vs-hijack/`（1,013 字）。
3. **第三梯队（基础协议与线路细化）**：其余 18 篇基础与线路文章（323 – 913 字）。

## 4. 技术资料参考来源

- IETF RFC 系列（RFC 1035/8484/9110/8446/9000/5681/3550/8952 等）
- MDN Web Docs（DNS、HTTP/2、HTTP/3、TLS 安全说明）
- Chrome DevTools 官方文档（Network Timing Breakdown）
- Mihomo (Clash.Meta) 与 Clash Verge Rev 官方技术文档
- Apple NetworkExtension 与 Android VpnService 官方开发文档
