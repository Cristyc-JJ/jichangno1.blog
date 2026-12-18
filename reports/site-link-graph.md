# 全站主题集群内链图谱（V4.0）

```mermaid
flowchart TB
  HOME["/ 首页（机场推荐 · 边缘节点永久置顶）"]
  RANK["/ranking/ 十二家完整排行榜"]
  BRANDS["/brands/{slug}/ 12家品牌档案"]
  GUIDES["/guides/ 机场选购科普中心 (5000+字 & 计算器)"]
  AI["/ai/ AI工具图鉴 (36款工具 + 12篇专题)"]
  WIKI["/wiki/ 网络技术知识库 (43页 · 6大集群)"]
  CLIENTS["/clients/ 客户端下载指南"]
  FIX["/fix/ 故障排查中心"]
  TOOLS["/tools/ 流量成本计算器"]

  HOME --> RANK & BRANDS & GUIDES & AI & WIKI & CLIENTS & FIX & TOOLS
  GUIDES <--> TOOLS & RANK & BRANDS
  GUIDES <--> WIKI & CLIENTS
  AI <--> WIKI & CLIENTS & FIX & RANK
  WIKI <--> CLIENTS & FIX & BRANDS
```

- **全站内链总数**：987 条（见 [internal-link-map.csv](./internal-link-map.csv)）
- **AI 专区相关内链**：429 条（见 [ai-internal-links.csv](./ai-internal-links.csv)）
- **选购科普相关内链**：89 条（见 [chooser-internal-links.csv](./chooser-internal-links.csv)）
- **全站死链数**：0（经 `npm.cmd run audit` 逐页检查全部 152 个 HTML 文件）
