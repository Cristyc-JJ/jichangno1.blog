# 全站可索引性与抓取审计报告（Indexability Audit）

- **审计对象**：`docs/.vitepress/dist/` 全量 69 个静态 HTML 文件（68 个可索引规范页 + 1 个 `404.html`）。
- **HTTP 与状态**：本地预览服务 `http://localhost:4179/` 实测全部规范页返回 `200 OK`，静态 CSS/JS/WebP 资源全部 `200 OK`。
- **Noindex 检查**：全站仅 `404.html` 携带 `<meta name="robots" content="noindex, nofollow">`，其余 68 个规范页均允许索引。
- **Canonical 检查**：68 个规范页均具备唯一绝对自指 `<link rel="canonical" href="https://jichangno1.blog/...">`。
- **Title / H1 唯一性**：68 个规范页 Title 全部唯一，每页严格仅 1 个 `<h1>`。
- **非 JS 初始 HTML 可读性**：首页 12 家品牌、排行榜静态对比表、品牌档案参数表及 FAQ 均在初始 HTML 中完整直出。
- **重复内容查重**：`bing-blog-seo/scripts/overlap.mjs` 扫描 69 篇 Markdown，`duplicateTitles: []`、`repeatedParagraphs: []`。
