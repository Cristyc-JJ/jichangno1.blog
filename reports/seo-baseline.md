# 机场No.1 全站 SEO 现状基线报告

## 一、VitePress SSR 与可抓取性基线检查（2026-12-18）

经对 `docs/.vitepress/dist/` 下全部 69 个静态 HTML 文件执行初始源码检查，确认以下核心事实：
1. **完整 SSR 静态 HTML 输出**：VitePress 构建时已将 `NumberOneStage.vue`、`RankList.vue`、`BrandDetailPanel.vue`、`BrandDirectoryGrid.vue`、`PlanMatrix.vue` 等 Vue 组件完整服务端渲染为静态 HTML，搜索引擎爬虫无需执行 JavaScript 即可在初始 HTML 中直接读取 `<h1>`、12 家品牌简介、套餐对比表与 FAQ。
2. **标准语义化导航**：全站内链与顶部/左侧/页脚导航均使用标准 `<a href="...">`，68 个可索引页面 100% 从首页可达。
3. **Robots 与 Sitemap**：`robots.txt` 允许抓取全部公共页并声明 `https://jichangno1.blog/sitemap.xml`；`404.html` 独立存在且带 `noindex, nofollow`，未污染 `sitemap.xml`。

## 二、基线阶段检出的待优化问题汇总

| 编号 | 级别 | 涉及范围 | 问题描述 | 修复计划 |
| --- | --- | --- | --- | --- |
| SEO-01 | P1 | `docs/.vitepress/dist/sitemap.xml` | `sitemap.xml` 缺少 `<lastmod>` 标签 | 在 `config.mts` `sitemap.transformItems` 注入真实更新日期 `2026-12-18` |
| SEO-02 | P1 | 首页 `/` (`docs/index.md`) | 首页底部缺少针对「机场推荐榜」的直答型 FAQ 与编辑方法论摘要 | 在 `docs/index.md` 补充排名依据与首页核心 FAQ |
| SEO-03 | P1 | 全站 JSON-LD (`config.mts`) | `Article`/`TechArticle` 缺少 `datePublished`、`dateModified`、`author`、`image`；目录页缺少 `CollectionPage`；首页缺少 `Organization` 与 `WebPage` | 升级 `transformHead` 完善所有页面 Schema 且严禁虚构评分/价格 |
| SEO-04 | P2 | `data/*.json` | 缺少独立的 `data/brands.json`、`data/plans.json`、`data/sources.json`、`data/observations.json`、`data/changes.json` 及 A/B/C/D 资料可信度分级导出 | 新增构建期同步脚本生成完整 JSON 数据层 |
| SEO-05 | P2 | 品牌档案 `/brands/*`（除 `edgenova` 外 11 家） | 正文 Markdown 字数（581–1,901 字符）低于 5,000 字符深度目标 | 标记在待扩写工单与报告中，不以重复模板或空话凑字数 |
