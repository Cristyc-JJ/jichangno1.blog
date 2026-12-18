---
layout: hub
title: B. AI 编程与开发工具专区（11 款）｜IDE、CLI 与代理连接排查
description: 收录 Claude Code、OpenAI Codex、Gemini CLI、Cursor、Windsurf、GitHub Copilot、Antigravity、Cline、Roo Code、OpenCode 与 Aider 11 款开发工具，附工作区与代理排查。
date: 2026-12-18
updatedAt: 2026-12-18
---

# B. AI 编程与开发（11 款）

本分类收录命令行自主编程 Agent、AI 原生桌面 IDE 与开源编辑器扩展。与网页对话不同，**终端 CLI 与 IDE 后台语言服务器经常无视浏览器系统代理**，这也是开发环境下最频繁报错的原因。

<AiToolDirectory category="coding" :hide-filter="true" />

---

## AI 编程助手读不到项目，怎么区分工作区权限、索引范围和连接问题？

### 直接结论

IDE 里的 AI 编程助手（如 Copilot、Cursor、Antigravity 等扩展或内置面板）提示「无法读取当前项目」或回答完全脱离你的代码库，不要只盯着网络节点看。按 **「工作区信任授权 → 索引忽略规则 → 独立进程代理连接」** 顺序排查，三分钟就能准确定位。

### 三大常见原因定位表

| 排查层级 | 典型症状 | 如何验证与修复 |
| --- | --- | --- |
| **1. 工作区权限（Workspace Trust）** | 刚打开新克隆的仓库，助手提示受限模式或无法读取文件 | 检查 IDE 左下角或顶部是否处于「Restricted Mode（受限模式）」，确认项目来源安全后点击「信任此工作区」 |
| **2. 索引范围（`.gitignore` / `.cursorignore`）** | 助手能读普通代码，但死活读不到某个目录或 `.env.example` / `docs` | 检查根目录 `.gitignore` 及助手专属忽略文件是否把该目录屏蔽了；大型 `node_modules` 或构建产物目录被默认跳过属于正常保护 |
| **3. 独立后端连接（代理未接管）** | 能输入问题但一直转圈、报 `FetchError` 或无法同步远程向量索引 | IDE 插件的语言服务器常作为独立 Node/Rust 子进程运行，可能不读取浏览器代理；在 IDE 设置中明确配置 `http.proxy`，或开启客户端 **TUN 模式** |

## 关联专题与深度阅读

- [AI 编程工具完整指南（Claude Code/Codex/Cursor/Windsurf/Antigravity）](/ai/coding-tools/)
- [AI API 与网页使用区别](/ai/api/) | [TUN 虚拟网卡工作原理](/wiki/clients/tun-mode-principles/) | [AI 连接异常排查](/ai/troubleshooting/)
- [返回 AI 工具图鉴首页](/ai/)
