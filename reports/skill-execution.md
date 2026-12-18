# Antigravity Skill 实际调用与执行记录

| Skill 名称 | 本机安装状态 | 调用阶段 | 执行内容 | 产出文件与验证结果 | 缺失/备注 |
| --- | --- | --- | --- | --- | --- |
| `bing-blog-seo` | 已安装 | SEO 研究、审计与验收 | 读取 `SKILL.md`；运行 `scripts/overlap.mjs` 查重（69 篇零重复）；运行 `scripts/check.mjs` 检查静态产物（68 页全部可达与入图）。 | `reports/overlap-report.json`、`reports/bing-check.json` | 无 Bing 后台凭据，上线后需人工验证 |
| `competitors` | 已安装 | SEO 研究与竞品对比 | 读取 `SKILL.md`；遵循证据纪律，扫描 5 个竞品 URL（4 个 200、1 个超时），输出竞品对比与缺口报告。 | `reports/competitor-analysis.md`、`reports/competitor-keyword-gap.md` | 严格禁止复制竞品文案与无来源评分 |
| `site-architecture` | 已安装 | 信息架构规划 | 读取 `SKILL.md`；规划扁平 3 层内可达架构（`/`、`/choose/`、`/ranking/`、`/brands/*`、六大栏目及合规页）。 | `reports/intents.csv`、`reports/competitor-structure-map.md` | 全站 68 个索引页均从首页 3 跳内可达 |
| `content-strategy` | 已安装 | 原创内容集群建设 | 读取 `SKILL.md`；实施信息增量门槛，建设 6 大集群 36 篇专题文 + 12 家品牌档案。 | `reports/content-inventory.csv`、`reports/content-gap.md` | 01 边缘节点已达 6,807+ 字符，其余 11 家列为待扩写 |
| `ui-ux-pro-max` | 已安装 | 视觉设计与排版检查 | 运行 `scripts/search.py --design-system`；执行无 emoji 图标、tabular-nums 表格数字、焦距与响应式规范。 | `BrandLogo.vue`、`RankList.vue`、`PlanMatrix.vue` | 已保留专属银白+极光紫+酸橙视觉体系 |
| `impeccable` | 已安装 | 界面工艺与可读性检查 | 读取 `SKILL.md` 与 `reference/craft-floor.md`；检查对比度、行宽（38–44 汉字）、焦点环与非 JS 回退。 | `docs/.vitepress/theme/style.css`、`Layout.vue` | 全部页面均无横向溢出 |
| `seo-audit` | 已安装 | 全站技术 SEO 审计 | 读取 `SKILL.md`；核查 SSR 初始 HTML、Canonical、Title/H1 唯一性、`robots.txt`、`sitemap.xml` 与 HTTP 状态。 | `reports/seo-baseline.md`、`reports/seo-issues.csv`、`reports/indexability-audit.md` | 已定位并修复 Sitemap `lastmod` 与首页 FAQ 缺口 |
| `schema` | 已安装 | 结构化数据升级 | 读取 `SKILL.md`；按 Google 2026 最新支持规范配置 `WebSite`、`Organization`、`WebPage`、`CollectionPage`、`ItemList`、`BreadcrumbList`、`Article`/`TechArticle`。 | `docs/.vitepress/config.mts`、`reports/schema-audit.md` | 不虚构 `Review` / `AggregateRating` / `Offer` |
| `ai-seo` | 已安装 | GEO/AEO 结构化可引用优化 | 读取 `SKILL.md`；每篇正文首屏直接回答核心问题，提供清晰对照表与可独立引用的 FAQ 结论。 | 首页 FAQ、品牌数据面板、36 篇首屏结论 | 避免空泛套话与 AI 腔 |
| `chrome-devtools` | 已安装（MCP） | 真实浏览器验收 | 实测 PC（`1366×768`）与手机（`390×844`）渲染、12 家 WebP Logo 解码、价格排序、无控制台报错及截图。 | `reports/final-acceptance.md` 与多端真实截图 | 禁止在线注册/下单，仅验证本地预览 |
