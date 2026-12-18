# SEO 深度升级变更日志（V3.0）

| 日期 | 变更模块 | 变更内容 | 影响范围 |
| --- | --- | --- | --- |
| 2026-12-18 | `docs/.vitepress/config.mts` | 为 `sitemap.xml` 注入 `lastmod: 2026-12-18`；为首页增加 `Organization`+`WebSite`+`WebPage` 图谱，为枢纽页增加 `CollectionPage`，为文章与品牌页完善 `Article`/`TechArticle` 的 `datePublished`、`dateModified`、`author` 与 `image`。 | 全站 68 个规范页与 `sitemap.xml` |
| 2026-12-18 | `docs/index.md` | 新增「排名依据与数据可信度说明」与 4 题直答型「首页选购常见问题（FAQ）」。 | `/` 首页 |
| 2026-12-18 | `data/*.json` & `scripts/export-json-data.mjs` | 从 TypeScript 数据源导出 `brands.json`、`plans.json`、`sources.json`、`observations.json`、`changes.json`，落地 A/B/C/D 可信度分级与 `null` 未知值规范。 | 数据层与工程脚本 |
| 2026-12-18 | `reports/*` | 完成 19 份 SEO 诊断、竞品、关键词、内容、Schema、性能与验收报告。 | `reports/`（不进公开 `dist`） |
