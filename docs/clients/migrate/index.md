---
layout: article
title: 从 Windows 换到 macOS，哪些设置不应直接照搬？
description: 跨平台更换电脑时，拆解 Windows 与 macOS 在本地代理端口、TUN 虚拟网卡权限、开机自启机制与配置文件路径上的核心差异。
---

# 从 Windows 换到 macOS，哪些设置不应直接照搬？

## 直接结论

从 Windows 换到 macOS（MacBook / Mac mini）时，**绝对不要把 Windows 里的客户端配置文件夹直接复制粘贴到 macOS 的 Application Support 目录里**。两套系统在虚拟网卡权限、脚本路径格式、快捷键与系统代理接管机制上完全不同，强行照搬只会导致软件闪退或全局断网。

## 四项绝对不能直接照搬的设置

| 设置项 | Windows 11 常见习惯 | macOS 正确做法 | 照搬后的常见故障 |
| --- | --- | --- | --- |
| **TUN 模式权限与服务** | 依赖 Windows 服务模式或 WinTun 驱动 | 依赖 macOS 系统网络扩展 / 授权助手（Helper）及 `utun` 接口 | 直接复制配置开启 TUN 会报权限错误或无法创建路由 |
| **本地文件与脚本路径** | 反斜杠路径 `C:\Users\...\rules.yaml` | 正斜杠路径 `/Users/.../rules.yaml` | 覆写规则或本地规则集全部找不到文件而失效 |
| **终端代理环境变量** | PowerShell `$env:HTTP_PROXY` 或 CMD `set` | zsh/bash 下的 `export http_proxy=...` | 在 Mac 终端直接执行 Windows 脚本会直接语法报错 |
| **系统代理残留清理** | 系统设置 → 网络和 Internet → 代理 | 系统设置 → 网络 → Wi-Fi/以太网 → 详细信息 → 代理 | 异常退出时需在 macOS 网络设置里手动取消网页代理与 SOCKS 代理勾选 |

## 推荐的 3 分钟干净迁移流程

1. 在新 Mac 上从官方开源仓库重新安装 macOS 版本（如 Apple Silicon `arm64` 版 Clash Verge Rev 或 Stash）；
2. 登录机场官网重新复制订阅 URL 导入；
3. 若原本写过自定义分流规则，仅把纯文本规则片段复制过来，重新在 macOS 客户端的覆写面板里保存一次。
