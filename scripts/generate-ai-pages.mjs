import fs from 'node:fs';
import path from 'node:path';
import { AI_TOOLS, AI_CATEGORIES } from '../docs/data/ai-tools.ts';

fs.mkdirSync('data', { recursive: true });
fs.writeFileSync(
  'data/ai-tools.json',
  JSON.stringify({ updatedAt: '2026-12-18', categories: AI_CATEGORIES, tools: AI_TOOLS }, null, 2),
  'utf8'
);

const catSlugMap = {
  chat: '/ai/chat/',
  coding: '/ai/coding/',
  'image-video': '/ai/image-video/',
  'audio-efficiency': '/ai/audio-efficiency/'
};

for (const tool of AI_TOOLS) {
  const dir = path.join('docs', 'ai', 'tools', tool.slug);
  fs.mkdirSync(dir, { recursive: true });
  const md = `---
layout: article
title: ${tool.name}（${tool.vendor}）使用与网络连接指南｜功能、限制与常见问题
description: ${tool.positioning}。全面梳理 ${tool.name} 的核心功能、账号订阅限制、API 情况、网络出口需求与常见连接排查。
date: 2026-12-18
updatedAt: ${tool.updatedAt}
---

# ${tool.name}（${tool.vendor}）：使用与网络连接指南

<AiToolProfile slug="${tool.slug}" />

> **核心定位**：${tool.positioning}

## 一、产品简介与基础档案

${tool.description}

| 档案字段 | 核验信息 |
| --- | --- |
| **官方名称** | ${tool.name} |
| **开发商 / 品牌** | ${tool.vendor} |
| **所属分类** | [${tool.categoryLabel}](${catSlugMap[tool.category]}) |
| **服务状态** | ${tool.status} |
| **官方网站** | ${tool.officialUrl} |
| **平台与客户端** | ${tool.platforms} |
| **API / 开发接口** | ${tool.apiSupport} |
| **图标资源状态** | ${tool.logoStatus === 'verified' ? '已本地化官方图标' : '缺失官方矢量图（使用文字标识）'}（${tool.logoSource}） |

## 二、核心功能与使用场景

### 2.1 核心功能
${tool.features.map((f) => `- ${f}`).join('\n')}

### 2.2 主要使用场景与适合人群
- **典型场景**：${tool.useCases.join('；')}
- **适合人群**：${tool.suitableFor.join('；')}

## 三、主要优势、使用限制与账号订阅注意事项

### 3.1 主要优势
${tool.advantages.map((a) => `- ${a}`).join('\n')}

### 3.2 使用限制与账号订阅注意
${tool.limitations.map((l) => `- ${l}`).join('\n')}
- **账号与订阅提示**：${tool.accountNotes}

## 四、网络连接需求与常见连接问题排查

### 4.1 网络连接需求
${tool.networkNeeds}

### 4.2 常见连接异常与区分要点
${tool.commonIssues.map((c) => `- ${c}`).join('\n')}

> 若你在使用 **${tool.name}** 时同时关注${tool.categoryLabel}场景下的节点成本与稳定性，可前往 [十二家机场完整排行榜](/ranking/) 或 [边缘节点品牌档案](/brands/edgenova/) 对照套餐口径。

## 五、常见问题 FAQ

${tool.faq.map((item) => `**问：${item.q}**  \n答：${item.a}`).join('\n\n')}

## 六、相关知识、教程与资料来源

- **所属分类与总览**：[${tool.categoryLabel}](${catSlugMap[tool.category]}) | [AI 工具图鉴与网络连接指南](/ai/)
- **相关网络知识**：${tool.relatedWiki.map((w) => `[${w.label}](${w.link})`).join(' | ')}
- **相关客户端与排障**：${tool.relatedClients.map((c) => `[${c.label}](${c.link})`).join(' | ')}
- **参考资料来源**：${tool.sources.join('、')}（整理更新时间：${tool.updatedAt}）
`;
  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf8');
}

console.log('Exported data/ai-tools.json and generated', AI_TOOLS.length, 'tool profile pages.');
