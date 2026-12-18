---
layout: article
title: OpenAI Codex（OpenAI）使用与网络连接指南｜功能、限制与常见问题
description: OpenAI 官方终端编程代理（Codex CLI）与云端异步代码沙箱体系。全面梳理 OpenAI Codex 的核心功能、账号订阅限制、API 情况、网络出口需求与常见连接排查。
date: 2026-12-18
updatedAt: 2026-12-18
---

# OpenAI Codex（OpenAI）：使用与网络连接指南

<AiToolProfile slug="openai-codex" />

> **核心定位**：OpenAI 官方终端编程代理（Codex CLI）与云端异步代码沙箱体系

## 一、产品简介与基础档案

现代 OpenAI Codex 包含两大形态：一是开源本地终端 Agent（Codex CLI），二是集成在 ChatGPT 中的云端编程沙箱任务系统（连接 GitHub 仓库在云端并发改代码提 PR）。旧版 `code-davinci` API 已退役，当前核心为新版 Codex CLI 与云端代理。

| 档案字段 | 核验信息 |
| --- | --- |
| **官方名称** | OpenAI Codex |
| **开发商 / 品牌** | OpenAI |
| **所属分类** | [AI 编程与开发](/ai/coding/) |
| **服务状态** | 正常运营（Codex CLI 开源终端 & ChatGPT 云端编程代理） |
| **官方网站** | https://openai.com/codex/ |
| **平台与客户端** | CLI（macOS / Linux / Windows）、ChatGPT Web（云端沙箱） |
| **API / 开发接口** | 底层基于 OpenAI Responses / Chat Completions API |
| **图标资源状态** | 已本地化官方图标（OpenAI Codex 官方品牌标识（@lobehub/icons-static-svg 本地化）） |

## 二、核心功能与使用场景

### 2.1 核心功能
- 本地终端读写文件与执行命令（Codex CLI）
- ChatGPT 内云端独立容器并行处理多任务
- 支持 ChatGPT 账号登录或 OpenAI API Key

### 2.2 主要使用场景与适合人群
- **典型场景**：本地终端自动化脚本与代码修复；云端后台批量修 Bug 并自动生成 PR
- **适合人群**：OpenAI 生态开发者与 GitHub 协作团队

## 三、主要优势、使用限制与账号订阅注意事项

### 3.1 主要优势
- 同时兼顾本地 CLI 实时控制与云端并行沙箱

### 3.2 使用限制与账号订阅注意
- 云端版需授权连接 GitHub 仓库
- 本地 CLI 同样依赖终端代理环境
- **账号与订阅提示**：Plus/Pro 用户可使用云端及绑定 CLI；API 模式按 OpenAI Platform 独立余额扣费。

## 四、网络连接需求与常见连接问题排查

### 4.1 网络连接需求
本地运行 Codex CLI 需开启 TUN 模式或终端代理环境变量，保持固定非受限地区出口，避免频繁断连。

### 4.2 常见连接异常与区分要点
- CLI 授权 OAuth 回调本地端口超时
- 终端提示连接 `api.openai.com` 失败

> 若你在使用 **OpenAI Codex** 时同时关注AI 编程与开发场景下的节点成本与稳定性，可前往 [十二家机场完整排行榜](/ranking/) 或 [边缘节点品牌档案](/brands/edgenova/) 对照套餐口径。

## 五、常见问题 FAQ

**问：现在的 OpenAI Codex 是已经停掉的那个旧模型吗？**  
答：不是。早期 `code-davinci` 模型已退役，目前 OpenAI Codex 指的是开源本地 Codex CLI 与 ChatGPT 内的云端软件工程代理。

## 六、相关知识、教程与资料来源

- **所属分类与总览**：[AI 编程与开发](/ai/coding/) | [AI 工具图鉴与网络连接指南](/ai/)
- **相关网络知识**：[AI 编程工具完整指南](/ai/coding-tools/) | [AI API 与网页使用区别](/ai/api/)
- **相关客户端与排障**：[TUN 虚拟网卡接管终端](/wiki/clients/tun-mode-principles/)
- **参考资料来源**：OpenAI Codex 官方发布与 GitHub 开源仓库（整理更新时间：2026-12-18）
