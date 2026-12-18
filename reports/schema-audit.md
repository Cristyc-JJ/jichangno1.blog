# 结构化数据（Schema / JSON-LD）审计报告

| 页面类型 | 输出 JSON-LD 类型 | 核心字段核验 | 合规性结论 |
| --- | --- | --- | --- |
| 首页 `/` | `@graph`: `Organization` + `WebSite` + `WebPage` | `name`、`url`、`logo`、`inLanguage: zh-CN`、`datePublished`、`dateModified` | 符合 Google/Bing 规范，未输出已退役 `SearchAction` |
| 排行榜 `/ranking/` | `BreadcrumbList` + `ItemList` | `numberOfItems: 12`、`itemListOrder: ItemListOrderAscending`、序号 1–12 与默认列表一致 | 通过 |
| 栏目枢纽页（`/brands/` 等 7 页） | `BreadcrumbList` + `CollectionPage` | `name`、`description`、`url`、`isPartOf` | 通过 |
| 品牌档案与专题文章 | `BreadcrumbList` + `Article` / `TechArticle` | `headline`、`description`、`image`、`datePublished`、`dateModified`、`author`、`publisher` | 通过，零虚构 `Review` / `AggregateRating` / `Offer` |
| 404 页面 | 无（带 `noindex, nofollow`） | — | 正确排除 |
