---
layout: article
title: Cline（Cline Bot Inc.（开源社区））使用与网络连接指南｜功能、限制与常见问题
description: 透明可控的开源自主编程插件，支持自带任意 API 与逐步审批文件/终端操作。全面梳理 Cline 的核心功能、账号订阅限制、API 情况、网络出口需求与常见连接排查。
date: 2026-12-18
updatedAt: 2026-12-18
---

# Cline（Cline Bot Inc.（开源社区））：使用与网络连接指南

<AiToolProfile slug="cline" />

> **核心定位**：透明可控的开源自主编程插件，支持自带任意 API 与逐步审批文件/终端操作

## 一、产品简介与基础档案

Cline 是一款完全开源的编辑器扩展，不绑定特定订阅，允许开发者自由接入 Anthropic、OpenAI、DeepSeek、OpenRouter 或本地 Ollama 模型，每一步改文件或执行终端命令均可由用户审阅批准。

| 档案字段 | 核验信息 |
| --- | --- |
| **官方名称** | Cline |
| **开发商 / 品牌** | Cline Bot Inc.（开源社区） |
| **所属分类** | [AI 编程与开发](/ai/coding/) |
| **服务状态** | 正常运营（VS Code / JetBrains 开源扩展） |
| **官方网站** | https://cline.bot/ |
| **平台与客户端** | VS Code、Cursor、Windsurf 等扩展兼容编辑器 |
| **API / 开发接口** | 兼容 Anthropic、OpenAI、Gemini、DeepSeek、OpenRouter、Bedrock、Vertex 等几乎所有接口 |
| **图标资源状态** | 已本地化官方图标（Cline 官方品牌标识（@lobehub/icons-static-svg 本地化）） |

## 二、核心功能与使用场景

### 2.1 核心功能
- 开源免费扩展，自带 API Key（BYOK）完全透明计费
- 支持 Plan（规划）与 Act（执行）双模式
- 内置无头浏览器操作与 MCP 扩展协议

### 2.2 主要使用场景与适合人群
- **典型场景**：按需充值 API 精确控制花费；混合搭配 DeepSeek 与 Claude 进行成本优化
- **适合人群**：不想被月付订阅绑定、喜欢精细控制 API 成本与模型选择的开发者

## 三、主要优势、使用限制与账号订阅注意事项

### 3.1 主要优势
- 无中间商加价，每次请求消耗多少 Token 实时可见

### 3.2 使用限制与账号订阅注意
- 没有统一月费封顶，复杂长任务如果接入高价 API 账单上升较快
- **账号与订阅提示**：扩展本身免费，费用直接交给所选 API 提供商。

## 四、网络连接需求与常见连接问题排查

### 4.1 网络连接需求
若接入 DeepSeek 等国内 API，应确保对应域名走直连；若接入 Claude/OpenAI/OpenRouter，则需确保编辑器扩展网络走稳定海外代理。

### 4.2 常见连接异常与区分要点
- API 调用返回 `401`/`403`（Key 错填、余额不足或所选出口 IP 被 API 供应商拦截）
- 流式响应中断报错

> 若你在使用 **Cline** 时同时关注AI 编程与开发场景下的节点成本与稳定性，可前往 [十二家机场完整排行榜](/ranking/) 或 [边缘节点品牌档案](/brands/edgenova/) 对照套餐口径。

## 五、常见问题 FAQ

**问：Cline 报 API Request Failed 一定是节点问题吗？**  
答：不一定。先看状态码：`401` 是 Key 错误，`402/429` 多为余额或速率上限，只有 `ETIMEDOUT`/`ECONNRESET` 才重点排查网络与代理设置。

## 六、相关知识、教程与资料来源

- **所属分类与总览**：[AI 编程与开发](/ai/coding/) | [AI 工具图鉴与网络连接指南](/ai/)
- **相关网络知识**：[AI API 与网页使用区别](/ai/api/) | [AI 编程助手排查](/ai/coding/)
- **相关客户端与排障**：[AI 工具连接异常排查](/ai/troubleshooting/)
- **参考资料来源**：Cline 官方文档与 GitHub 仓库（整理更新时间：2026-12-18）
