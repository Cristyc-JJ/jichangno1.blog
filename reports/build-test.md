# 机场No.1 V4.0 构建、测试与浏览器验收记录

执行日期：2026-12-18  
执行环境：Windows PowerShell + Node v24.21.0 + VitePress v1.6.4 + Chrome DevTools MCP

## 1. 自动化工程命令实测结果

| 检查项 | 命令 | 实测结果 | 状态 |
| --- | --- | --- | --- |
| 品牌永久置顶单测 | `npm.cmd test` | `ALL PINNED ORDER TESTS PASSED (9/9 suites)` | 通过 |
| 内容去重检查 | `node .../bing-blog-seo/scripts/overlap.mjs "docs"` | `files: 152`, `duplicateTitles: []`, `repeatedParagraphs: []` | 通过 |
| 生产构建 | `npm.cmd run build` | 152 页构建完成，生成 `sitemap.xml` 与 `rss.xml` | 通过 |
| 全站链接与规范审计 | `npm.cmd run audit` | `totalHtmlPages: 152`, `affiliatesFound: 12`, `issueCount: 0` | 通过 |
| Bing 静态产物检查 | `node .../bing-blog-seo/scripts/check.mjs` | `html: 151`, `reachable: 151`, `findings: 0` | 通过 |

## 2. Chrome DevTools 真机视口实测（`http://localhost:4179/`）

- `/guides/`（1440×900）：`overflowX: false`、`<CostCalculator />` 正常挂载、0 控制台错误。
- `/ai/`（1440×900 & 390×844）：36 张 AI 工具卡片渲染、`35` 张本地官方图标 `brokenCount: 0`、`1` 张缺失图标（Magnific AI）使用文字标识、`overflowX: false`、0 控制台错误。
- `/ai/tools/chatgpt/`、`http://localhost:4179/wiki/`、`/wiki/network/dns-resolution/`：桌面端与移动端均 `overflowX: false`，0 控制台报错。
