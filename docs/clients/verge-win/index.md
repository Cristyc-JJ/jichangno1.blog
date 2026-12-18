---
layout: article
title: Windows 11 的 Clash Verge Rev 初次导入与规则检查
description: Windows 11 系统下安装核验 Clash Verge Rev 官方开源版、导入订阅配置、检查分流规则模式以及一键恢复系统原代理设置的完整步骤。
---

# Windows 11 的 Clash Verge Rev 初次导入与规则检查

## 直接结论

在 Windows 11 上初次使用 **Clash Verge Rev**，核心顺序是：**① 从官方 GitHub Releases 核验安装 → ② 记录并确认 Windows 原系统代理处于关闭状态 → ③ 在「订阅（Profiles）」栏导入链接并选中激活 → ④ 切换到「规则（Rule）」模式与对应节点后再开启「系统代理」**。万一出现全网断网，只需要关闭「系统代理」开关或退出软件即可瞬间恢复原状。

## 第一步：核验官方安装来源

- 仅从 Clash Verge Rev 的官方开源仓库（GitHub `clash-verge-rev/clash-verge-rev` Releases 页面）下载对应 Windows `x64-setup.exe` 安装包，切勿从搜索引擎竞价广告页下载来路不明的「中文绿色破解版」。
- 安装完成后首次启动，Windows 防火墙若弹出网络访问询问，允许在「专用网络」下通信。

## 第二步：导入订阅与检查规则

1. 登录你所购买品牌的官网后台，复制「Clash / Mihomo 订阅链接」；
2. 打开 Clash Verge Rev 左侧菜单的 **订阅（Profiles）**，把链接粘贴进顶部输入框，点击 **导入（Import）**；
3. 导入成功后，**务必单击选中该配置卡片**（卡片高亮表示当前生效配置）；
4. 切换到左侧 **代理（Proxies）** 页面，确认顶部模式为 **规则（Rule）**，而不是全局（Global）或直连（Direct）；
5. 在策略组中展开节点列表，手动选择一个常用地区节点，然后再回到 **设置（Settings）** 打开 **系统代理（System Proxy）**。

## 第三步：恢复 Windows 11 原代理设置（应急回滚）

如果遇到软件异常退出导致系统代理端口残留、国内网页全部打不开：
1. 按 `Win + I` 打开 Windows 11 **设置 → 网络和 Internet → 代理**；
2. 找到「手动设置代理」右侧的 **编辑** 按钮；
3. 将「使用代理服务器」开关拨回 **关闭** 并保存，所有常规网页会立即恢复直连。
