---
layout: article
title: AI 编程工具完整指南：Claude Code、Codex、Cursor、Windsurf 与 Antigravity
description: 横向对比终端 CLI（Claude Code、OpenAI Codex、Gemini CLI、OpenCode、Aider）、AI 原生 IDE（Cursor、Windsurf、Antigravity）与编辑器插件的网络连接与工程选型。
date: 2026-12-18
updatedAt: 2026-12-18
---

# AI 编程工具完整指南：Claude Code、Codex、Cursor、Windsurf 与 Antigravity

> **直接结论**：AI 编程工具已分化为**终端自主代理（CLI Agent）**、**AI 原生工作台/IDE**与**开源插件（BYOK）**三大形态。在网络连通上，它们与浏览器聊天最大的区别在于：**命令行进程和后台语言服务器往往不读取“系统 HTTP 代理”**，因此在 Windows/macOS 上开启客户端 **TUN 虚拟网卡模式**，几乎是顺畅使用 AI 编程工具的必备前提。

## 一、三大形态与 11 款编程工具横向定位

1. **终端 CLI 自主编程代理**：代表为 [Claude Code](/ai/tools/claude-code/)、[OpenAI Codex](/ai/tools/openai-codex/)、[Gemini CLI](/ai/tools/gemini-cli/)、[OpenCode](/ai/tools/opencode/) 与 [Aider](/ai/tools/aider/)。它们直接跑在 PowerShell、WSL 或 macOS Terminal 中，优势是能自主运行测试、查看终端报错并形成闭环修改。
2. **AI 原生 IDE 与智能体工作台**：代表为 [Cursor](/ai/tools/cursor/)、[Windsurf](/ai/tools/windsurf/)、[Antigravity](/ai/tools/antigravity/) 与深度集成的 [GitHub Copilot](/ai/tools/github-copilot/)。优势是可视化 Diff 审阅、Tab 预测补全与内置浏览器/容器协同。
3. **开源自带 API（BYOK）插件**：代表为 [Cline](/ai/tools/cline/) 与 [Roo Code](/ai/tools/roo-code/)。不绑定月费订阅，按实际 Token 消耗直连各家 API。

## 二、为什么编程工具最容易出现“浏览器能用，IDE/终端却连不上”？

- **原因 A（Node/Python/Go 进程不认系统代理）**：Windows 的系统代理只是注册表里的建议项，终端里的 `claude`、`codex`、`gemini` 或 IDE 启动的后台子进程经常直接直连公网导致超时。解法见 [TUN 虚拟网卡工作原理](/wiki/clients/tun-mode-principles/)，或手动导出 `HTTPS_PROXY=http://127.0.0.1:7897`。
- **原因 B（HTTP/2 与长连接中断）**：代码库向量索引与多文件 Agent 连续工具调用会维持长时间活跃连接，晚高峰丢包会导致编辑写到一半报错回滚。
- **原因 C（地区出口 IP 风控）**：使用 [Claude Code](/ai/tools/claude-code/) 或 [Gemini CLI](/ai/tools/gemini-cli/) 时，务必确保出口 IP 位于官方支持国家且保持固定区域（推荐使用 `Fallback` 策略组而非频繁切换各国节点）。

## 三、相关链接

- **分类专题**：[B. AI 编程与开发专区（11 款）](/ai/coding/) | [AI 工具图鉴首页](/ai/)
- **网络与排障**：[AI API 与网页使用区别](/ai/api/) | [AI 连接异常排查](/ai/troubleshooting/) | [Clash Verge Rev 配置原理](/wiki/clients/clash-verge-principles/)（整理更新时间：2026-12-18）
