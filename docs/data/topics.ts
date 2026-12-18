export interface TopicArticleMeta {
  category: 'choose' | 'guides' | 'wiki' | 'clients' | 'ai' | 'fix';
  categoryLabel: string;
  slug: string;
  title: string;
  summary: string;
  keywords: string[];
  link: string;
}

export interface CategoryHubMeta {
  id: 'choose' | 'guides' | 'wiki' | 'clients' | 'ai' | 'fix';
  title: string;
  subtitle: string;
  link: string;
  icon: 'compass' | 'book' | 'layers' | 'terminal' | 'sparkle' | 'wrench';
}

export const CATEGORY_HUBS: CategoryHubMeta[] = [
  {
    id: 'guides',
    title: '选购科普',
    subtitle: '先算流量与倍率',
    link: '/guides/',
    icon: 'book'
  },
  {
    id: 'wiki',
    title: '知识库',
    subtitle: '读懂线路与协议',
    link: '/wiki/',
    icon: 'layers'
  },
  {
    id: 'clients',
    title: '客户端',
    subtitle: '检查订阅兼容性',
    link: '/clients/',
    icon: 'terminal'
  },
  {
    id: 'ai',
    title: 'AI 工具',
    subtitle: '区分网页、应用与 API',
    link: '/ai/',
    icon: 'sparkle'
  },
  {
    id: 'choose',
    title: '选购与比较',
    subtitle: '按预算与场景决策',
    link: '/choose/',
    icon: 'compass'
  },
  {
    id: 'fix',
    title: '故障排查',
    subtitle: '单变量逐层定位',
    link: '/fix/',
    icon: 'wrench'
  }
];

export const TOPIC_ARTICLES: TopicArticleMeta[] = [
  // choose (6)
  {
    category: 'choose',
    categoryLabel: '选购与比较',
    slug: 'same-budget',
    title: '极连云和光年梯同价时，10GB 差额什么时候有用？',
    summary: '按月用量 65GB、105GB、130GB 三组情境核算流量缺口，拆解同价不同额度的真实边界。',
    keywords: ['极连云', '光年梯', '10GB', '月用量', '流量缺口'],
    link: '/choose/same-budget/'
  },
  {
    category: 'choose',
    categoryLabel: '选购与比较',
    slug: 'irregular',
    title: '每年只用三个月，边缘节点的月付和流量包怎么比较？',
    summary: '对比按月刷新套餐与不限时流量包的有效期、跨月剩余与总成本分界点。',
    keywords: ['边缘节点', '月付', '流量包', '不限时', '出差备用'],
    link: '/choose/irregular/'
  },
  {
    category: 'choose',
    categoryLabel: '选购与比较',
    slug: 'renewal',
    title: '2026 年底买年付，2027 年换设备或中途停用怎么办？',
    summary: '跨年续费与设备迁移核对清单，厘清沉没成本、重置周期与账户留存条件。',
    keywords: ['2026机场推荐', '2027机场推荐', '年付', '跨年续费', '换设备'],
    link: '/choose/renewal/'
  },
  {
    category: 'choose',
    categoryLabel: '选购与比较',
    slug: 'speed',
    title: '高速机场推荐怎么看？下载耗时、首包等待与单位换算',
    summary: '区分带宽标称、Mbps 与 MB/s 换算、首包等待（TTFB）及真实文件下载耗时。',
    keywords: ['高速机场推荐', '下载耗时', '首包等待', 'Mbps换算'],
    link: '/choose/speed/'
  },
  {
    category: 'choose',
    categoryLabel: '选购与比较',
    slug: 'stability',
    title: '稳定机场怎么挑？家庭宽带晚间 20–23 点多日记录方法',
    summary: '给出可复现的晚高峰多日记录表模板，区分断线、延迟波动与服务端异常。',
    keywords: ['稳定机场', '晚高峰', '多日记录', '丢包与断线'],
    link: '/choose/stability/'
  },
  {
    category: 'choose',
    categoryLabel: '选购与比较',
    slug: 'beginner',
    title: '第一次买机场，先试一个月应该检查什么？',
    summary: '按付款前、首日导入与续费前三个阶段列出新人必查项，避免盲目长周期预付。',
    keywords: ['新手买机场', '试用一个月', '机场入门检查'],
    link: '/choose/beginner/'
  },

  // guides (6)
  {
    category: 'guides',
    categoryLabel: '选购科普',
    slug: 'subscription',
    title: '订阅、节点和客户端分别是什么？换手机时哪些信息要保留？',
    summary: '厘清订阅链接、节点列表与客户端软件的三层关系，以及换机备份清单。',
    keywords: ['订阅链接', '节点', '客户端', '换手机备份'],
    link: '/guides/subscription/'
  },
  {
    category: 'guides',
    categoryLabel: '选购科普',
    slug: 'traffic',
    title: '100GB 实际能用多少？拆开双向计费、倍率与重置日期',
    summary: '用具体算例说明单向/双向计费与 1.5 倍、2 倍节点对实际可用流量的影响。',
    keywords: ['100GB流量', '双向计费', '流量倍率', '重置日期'],
    link: '/guides/traffic/'
  },
  {
    category: 'guides',
    categoryLabel: '选购科普',
    slug: 'reset',
    title: '每 30 天重置和自然月重置，碰到二月有什么区别？',
    summary: '对比固定 30 天滚动重置与自然月 1 号/购买日重置在跨月与二月的额度差异。',
    keywords: ['30天重置', '自然月重置', '流量刷新日'],
    link: '/guides/reset/'
  },
  {
    category: 'guides',
    categoryLabel: '选购科普',
    slug: 'devices',
    title: '设备数、在线连接数、登录 IP 数为什么不能混用？',
    summary: '拆解安装设备数、并发 TCP 连接与出口 IP 上限在多终端场景下的触发边界。',
    keywords: ['设备数限制', '在线连接数', '出口IP数', '多设备'],
    link: '/guides/devices/'
  },
  {
    category: 'guides',
    categoryLabel: '选购科普',
    slug: 'price',
    title: '年付写着每月几元，结账金额怎么算？首购券与续费分开列',
    summary: '还原折算月均价背后的实付总额、首购优惠适用期与原价续费账单逻辑。',
    keywords: ['年付', '结账金额', '首购优惠', '续费原价'],
    link: '/guides/price/'
  },
  {
    category: 'guides',
    categoryLabel: '选购科普',
    slug: 'privacy',
    title: '发排障截图前，订阅地址、令牌和账单里哪些部分要遮住？',
    summary: '排障求助时的隐私脱敏清单：订阅 Token、UUID、邮箱与订单流水号处理方法。',
    keywords: ['排障截图', '订阅地址脱敏', '隐私保护'],
    link: '/guides/privacy/'
  },

  // wiki (6)
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'routes',
    title: 'IPLC、IEPL 和 BGP 分别描述什么？入口、跨境段与出口关系',
    summary: '拆解公网中转、BGP 多线接入、IPLC 与 IEPL 专线的网络分段与排查意义。',
    keywords: ['IPLC', 'IEPL', 'BGP', '跨境专线', '中转'],
    link: '/wiki/routes/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'latency',
    title: '延迟只有几十毫秒，网页仍然卡在哪里？DNS、握手与首字节',
    summary: '解释 Ping 延迟与真实网页加载慢的脱节原因：DNS 解析、TLS 握手与 TTFB。',
    keywords: ['低延迟网页卡顿', 'DNS解析', 'TLS握手', 'TTFB'],
    link: '/wiki/latency/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'protocols',
    title: '协议、传输方式和订阅格式怎么区分？附兼容性核对表',
    summary: '区分代理协议、传输层封装与客户端订阅格式，快速排查导入失败原因。',
    keywords: ['代理协议', '传输方式', '订阅格式', '兼容性'],
    link: '/wiki/protocols/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'rules',
    title: '系统代理、规则模式与 TUN 各自负责哪一步？',
    summary: '对比 HTTP/SOCKS 系统代理与虚拟网卡 TUN 模式的接管范围及终端应用适配。',
    keywords: ['系统代理', '规则模式', 'TUN模式', '分流'],
    link: '/wiki/rules/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'dns',
    title: '系统 DNS 和客户端 DNS 谁在处理查询？用同一域名说明缓存',
    summary: '追踪 DNS 请求在操作系统、浏览器 DoH 与代理客户端之间的流向与缓存刷新。',
    keywords: ['系统DNS', '客户端DNS', 'DNS缓存', 'Fake-IP'],
    link: '/wiki/dns/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'location',
    title: '节点名称、出口 IP 地区与网站识别地区为什么不一致？',
    summary: '说明线路落地、GeoIP 数据库更新滞后与网站风控地区判定的差异。',
    keywords: ['节点地区', '出口IP', 'GeoIP', '地区识别'],
    link: '/wiki/location/'
  },
  // wiki expanded pillars & deep articles
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'wiki-network',
    title: '01 网络基础知识专题：DNS、TCP、TLS、IP 与 HTTP/QUIC',
    summary: '系统拆解域名解析、三次握手、TLS 加密、IPv4/IPv6、RTT 与 HTTP/3 核心协议原理。',
    keywords: ['网络基础', 'DNS', 'TCP', 'TLS', 'QUIC', 'TTFB'],
    link: '/wiki/network/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'dns-resolution',
    title: 'DNS 完整解析过程：从域名输入到网页打开的全过程',
    summary: '完整追踪浏览器缓存、递归解析、根/权威服务器迭代与 DoH/DoT 加密查询，并附机场 Fake-IP 协同机制。',
    keywords: ['DNS解析', 'DoH', 'DoT', 'Fake-IP', '递归解析'],
    link: '/wiki/network/dns-resolution/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'tcp-handshake',
    title: 'TCP 三次握手与四次挥手：连接建立、断开及常见故障',
    summary: '解析 SYN/ACK 状态机、TIME_WAIT 与拥塞控制对代理并发和端口复用排障的实际意义。',
    keywords: ['TCP三次握手', '四次挥手', 'TIME_WAIT', '拥塞控制'],
    link: '/wiki/network/tcp-handshake/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'tls-handshake',
    title: 'TLS 握手原理：HTTPS 加密连接是如何建立的',
    summary: '详解 TLS 1.2 与 TLS 1.3 握手、SNI 扩展、ALPN 协商与代理协议加密伪装边界。',
    keywords: ['TLS握手', 'HTTPS', 'SNI', 'ALPN', 'TLS 1.3'],
    link: '/wiki/network/tls-handshake/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'ipv4-vs-ipv6',
    title: 'IP 地址、IPv4 与 IPv6：网络地址、出口和访问差异',
    summary: '对比 IPv4 与 IPv6 协议栈、NAT 地址转换、双栈回退以及代理环境中 IPv6 泄漏排查。',
    keywords: ['IPv4', 'IPv6', 'NAT', '双栈', '出口IP'],
    link: '/wiki/network/ipv4-vs-ipv6/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'rtt-latency-jitter-loss',
    title: 'RTT、延迟、抖动与丢包：网络质量指标完整解释',
    summary: '区分 ICMP Ping、TCP RTT 与真实应用首包耗时，量化抖动与丢包对吞吐的影响。',
    keywords: ['RTT', '网络延迟', '抖动', '丢包率', 'Ping'],
    link: '/wiki/network/rtt-latency-jitter-loss/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'http-versions',
    title: 'HTTP/1.1、HTTP/2 与 HTTP/3：网页传输机制对比',
    summary: '对比三代 HTTP 协议的多路复用、队头阻塞消除与机场代理环境下的兼容表现。',
    keywords: ['HTTP/1.1', 'HTTP/2', 'HTTP/3', '多路复用'],
    link: '/wiki/network/http-versions/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'quic-protocol',
    title: 'QUIC 协议原理：连接建立、迁移与传输优化',
    summary: '拆解基于 UDP 的 QUIC 0-RTT、连接迁移特性与 Hysteria2/TUIC 及运营商 UDP QoS 关系。',
    keywords: ['QUIC', 'UDP', 'Hysteria2', 'TUIC', '连接迁移'],
    link: '/wiki/network/quic-protocol/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'ttfb-explained',
    title: 'TTFB 与网页加载：如何区分服务器等待和前端资源加载',
    summary: '定位首字节等待时间（TTFB）与内容下载耗时的区别，避免把目标站算力慢误判为节点慢。',
    keywords: ['TTFB', '首字节时间', '网页加载', 'DevTools'],
    link: '/wiki/network/ttfb-explained/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'iplc-principles',
    title: 'IPLC 专线原理：线路结构、适用场景与常见误解',
    summary: '深度剖析 IPLC 二层点对点专线的物理架构、成本边界与真实机场使用中的核验要点。',
    keywords: ['IPLC专线', '跨境专线', '专线原理', '机场线路'],
    link: '/wiki/routes/iplc-principles/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'iepl-vs-iplc',
    title: 'IEPL 专线原理：与 IPLC 的差异及实际选购注意事项',
    summary: '从技术层级与运营商传输机制对比 IEPL 与 IPLC，识别常见线路宣传话术边界。',
    keywords: ['IEPL', 'IPLC区别', '专线机场', '线路选购'],
    link: '/wiki/routes/iepl-vs-iplc/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'bgp-routing',
    title: 'BGP 网络：多线接入、路由选择与网络出口',
    summary: '解析 BGP 自治系统（AS）选路、国内三网优化入口与普通跨网中转的延迟差异。',
    keywords: ['BGP多线', 'BGP中转', 'AS路由', '跨网互联'],
    link: '/wiki/routes/bgp-routing/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'relay-routes',
    title: '中转线路：入口、传输与出口的工作方式',
    summary: '拆解入口机房转发、隧道封装与海外落地出口的三段式协作及排障位置区分。',
    keywords: ['中转线路', '入口机房', '落地节点', '隧道转发'],
    link: '/wiki/routes/relay-routes/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'route-comparison',
    title: '专线、中转与普通公网：网络路径和使用条件对比',
    summary: '同口径对比三类线路在高峰稳定性、价格成本与适用场景上的优缺点。',
    keywords: ['专线对比中转', '公网直连', '线路对比'],
    link: '/wiki/routes/route-comparison/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'route-stability-impact',
    title: '机场线路如何影响延迟、丢包和访问稳定性',
    summary: '从物理跳数、国际出口拥塞与跨境隧道负载分析影响日常体验的核心工程要素。',
    keywords: ['机场稳定性', '线路丢包', '晚高峰延迟'],
    link: '/wiki/routes/route-stability-impact/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'wiki-protocol',
    title: '03 机场订阅与代理协议专题',
    summary: '系统讲解订阅下发机制、节点参数字段、流量倍率换算、订阅排障与续费周期。',
    keywords: ['机场订阅', '代理协议', '流量倍率', '套餐刷新'],
    link: '/wiki/protocol/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'subscription-mechanism',
    title: '机场订阅是什么：订阅地址、节点信息和更新机制',
    summary: '深度剖析 HTTP 订阅拉取、Subscription-Userinfo、Proxy-Provider 缓存与 Token 安全轮换。',
    keywords: ['机场订阅', 'Subscription-Userinfo', 'Proxy-Provider', 'Token安全'],
    link: '/wiki/protocol/subscription-mechanism/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'node-parameters',
    title: '代理节点完整解析：服务器、端口、协议与传输参数',
    summary: '逐项拆解 server、port、UUID、cipher、SNI、ALPN、WS/gRPC 与 Reality 字段含义。',
    keywords: ['代理节点', 'SNI', 'ALPN', 'Reality', '节点参数'],
    link: '/wiki/protocol/node-parameters/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'traffic-multiplier',
    title: '机场流量倍率是什么意思：计费与单 GB 成本换算',
    summary: '说明 0.5x/1x/2x/5x 倍率计费原理、有效可用流量公式及避开高倍率陷阱的方法。',
    keywords: ['流量倍率', '机场计费', '单GB成本', '倍率换算'],
    link: '/wiki/protocol/traffic-multiplier/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'subscription-troubleshooting',
    title: '订阅更新失败的原因及完整排查方法',
    summary: '排查域名屏蔽、代理环路、系统时间 x509 报错、内核版本冲突与 Token 失效五步法。',
    keywords: ['订阅更新失败', 'x509错误', '订阅超时', '403错误'],
    link: '/wiki/protocol/subscription-troubleshooting/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'plan-reset-renewal',
    title: '机场套餐、流量刷新、到期与续费机制详解',
    summary: '区分购买日刷新、自然月刷新、年付月额度与不限时流量包，避开升降档覆盖坑。',
    keywords: ['流量刷新', '不限时流量包', '年付月额度', '机场续费'],
    link: '/wiki/protocol/plan-reset-renewal/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'wiki-performance',
    title: '04 网络性能与稳定性专题',
    summary: '聚焦丢包、抖动、DNS 污染与劫持区分、DevTools 瀑布流分析与晚高峰拥堵定位。',
    keywords: ['网络性能', '丢包', '抖动', '晚高峰拥堵'],
    link: '/wiki/performance/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'packet-loss',
    title: '网络丢包的形成原因、检测方式和判断方法',
    summary: '用 Ping 与 MTR/NextTrace 区分伪丢包、本地 Wi-Fi 丢包与跨境骨干网真实丢包。',
    keywords: ['网络丢包', 'MTR检测', 'Ping丢包', 'TCP重传'],
    link: '/wiki/performance/packet-loss/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'network-jitter',
    title: '网络抖动是什么？如何影响视频、网页与实时通信',
    summary: '分析 Bufferbloat 与 Jitter 对语音会议、SSH 与 AI 流式输出卡顿的实际影响。',
    keywords: ['网络抖动', 'Jitter', 'Bufferbloat', '会议卡顿'],
    link: '/wiki/performance/network-jitter/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'dns-pollution-vs-hijack',
    title: 'DNS 污染、DNS 劫持与解析失败的区别',
    summary: '厘清路径抢答污染、本地 ISP/路由器劫持与 NXDOMAIN 解析超时的原理及处理手段。',
    keywords: ['DNS污染', 'DNS劫持', '解析失败', 'DoH'],
    link: '/wiki/performance/dns-pollution-vs-hijack/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'devtools-bottleneck',
    title: '如何通过浏览器开发者工具定位网页卡顿',
    summary: '实战解读 Chrome/Edge DevTools Network Timing 瀑布流，精准定位瓶颈所在环节。',
    keywords: ['DevTools', 'Network瀑布流', '网页卡顿定位', 'TTFB排查'],
    link: '/wiki/performance/devtools-bottleneck/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'evening-congestion',
    title: '晚高峰网络拥堵的常见原因与诊断方法',
    summary: '用四步对照测试法快速判断晚间卡顿出在自家宽带、机场共享入口还是热门落地机。',
    keywords: ['晚高峰拥堵', '机场晚间慢', '入口超售', '热点对照'],
    link: '/wiki/performance/evening-congestion/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'wiki-clients',
    title: '05 客户端与配置原理专题',
    summary: '剖析 Clash Verge Rev 与 Mihomo 内核、TUN 虚拟网卡以及移动端与桌面端架构差异。',
    keywords: ['客户端原理', 'Clash Verge Rev', 'TUN模式', 'Mihomo'],
    link: '/wiki/clients/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'clash-verge-principles',
    title: 'Clash Verge Rev 工作原理与配置体系',
    summary: '解析前后端分离架构、策略组嵌套、规则瀑布流匹配与 Merge/Script 扩展覆写。',
    keywords: ['Clash Verge Rev', 'Mihomo', 'Merge覆写', '策略组'],
    link: '/wiki/clients/clash-verge-principles/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'tun-mode-principles',
    title: 'TUN 虚拟网卡工作原理与终端接管机制',
    summary: '对比系统代理与 TUN 三层路由接管原理，解决命令行、游戏与 UWP 应用代理无效问题。',
    keywords: ['TUN模式', '虚拟网卡', '系统代理区别', 'Wintun'],
    link: '/wiki/clients/tun-mode-principles/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'mobile-vs-desktop-clients',
    title: 'Shadowrocket、Stash 与桌面客户端的使用差异',
    summary: '对比 iOS NetworkExtension、Android VpnService 与桌面客户端在后台保活和格式上的差异。',
    keywords: ['Shadowrocket', 'Stash', 'v2rayN', '手机客户端'],
    link: '/wiki/clients/mobile-vs-desktop-clients/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'wiki-security',
    title: '06 网络安全与隐私专题',
    summary: '客观探讨 DNS 泄漏、HTTPS 端到端加密证书、商业代理隐私边界与公共 Wi-Fi 安全。',
    keywords: ['DNS泄漏', 'HTTPS证书', '代理隐私', '公共WiFi安全'],
    link: '/wiki/security/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'dns-leak',
    title: 'DNS 泄漏是什么：形成原因与检测结果解读',
    summary: '解释明文 UDP 53 泄漏、IPv6 抢跑与规则模式下“国内 DNS”正常分流的正确区分方法。',
    keywords: ['DNS泄漏', 'DNS Leak', 'IPv6泄漏', 'Fake-IP'],
    link: '/wiki/security/dns-leak/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'https-certificates',
    title: 'HTTPS 证书、加密连接与常见证书错误排查',
    summary: '阐明外层代理隧道与内层端到端 HTTPS 的双重加密关系，解释机场到底能看到什么。',
    keywords: ['HTTPS证书', '端到端加密', '中间人', 'skip-cert-verify'],
    link: '/wiki/security/https-certificates/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'proxy-privacy-boundaries',
    title: '代理网络中的 IP 地址、DNS 与隐私边界',
    summary: '客观评估商业机场的真实匿名边界，提供邮箱隔离、固定节点区域等实用安全习惯。',
    keywords: ['隐私边界', '出口IP', '账号隔离', '零日志边界'],
    link: '/wiki/security/proxy-privacy-boundaries/'
  },
  {
    category: 'wiki',
    categoryLabel: '技术知识库',
    slug: 'public-wifi-safety',
    title: '公共 Wi-Fi、代理连接与账号安全注意事项',
    summary: '说明酒店、咖啡馆热点先过 Captive Portal 再开代理的顺序及关闭局域网共享的重要性。',
    keywords: ['公共WiFi', 'Captive Portal', 'allow-lan', '酒店上网'],
    link: '/wiki/security/public-wifi-safety/'
  },

  // clients (6)
  {
    category: 'clients',
    categoryLabel: '客户端教程',
    slug: 'verge-win',
    title: 'Windows 11 的 Clash Verge Rev 初次导入与规则检查',
    summary: '涵盖官方开源发布来源核验、订阅导入、规则切换及恢复系统原代理设置步骤。',
    keywords: ['Clash Verge Rev', 'Windows 11', '订阅导入', '恢复代理'],
    link: '/clients/verge-win/'
  },
  {
    category: 'clients',
    categoryLabel: '客户端教程',
    slug: 'shadowrocket',
    title: 'iPhone 小火箭导入后只看到空列表，怎么确认订阅类型？',
    summary: '排查 Shadowrocket 导入空白列表时的编码格式、响应内容与 UA 兼容问题。',
    keywords: ['小火箭', 'Shadowrocket', 'iPhone', '空列表'],
    link: '/clients/shadowrocket/'
  },
  {
    category: 'clients',
    categoryLabel: '客户端教程',
    slug: 'v2rayn',
    title: 'v2rayN 更新订阅后条目变少，怎样查分组与过滤？',
    summary: '检查 v2rayN 分组切换、别名过滤正则表达式以及订阅更新后的核心匹配。',
    keywords: ['v2rayN', '订阅更新', '节点变少', '过滤规则'],
    link: '/clients/v2rayn/'
  },
  {
    category: 'clients',
    categoryLabel: '客户端教程',
    slug: 'stash',
    title: 'Stash 更新配置前如何保存本地修改与策略选择？',
    summary: '使用覆写（Override）机制保留 Stash 本地规则与策略组选择，防止更新覆盖。',
    keywords: ['Stash', '覆写规则', '策略组保存', 'macOS', 'iOS'],
    link: '/clients/stash/'
  },
  {
    category: 'clients',
    categoryLabel: '客户端教程',
    slug: 'clash',
    title: 'Clash 配置与 Mihomo 内核版本如何匹配？区分项目、内核与图形界面',
    summary: '厘清原版 Clash 与 Mihomo（Clash.Meta）内核的语法差异及图形界面对应关系。',
    keywords: ['Clash', 'Mihomo', '内核匹配', '配置兼容'],
    link: '/clients/clash/'
  },
  {
    category: 'clients',
    categoryLabel: '客户端教程',
    slug: 'migrate',
    title: '从 Windows 换到 macOS，哪些设置不应直接照搬？',
    summary: '跨平台迁移指南：系统代理端口、TUN 权限、开机自启与本地脚本路径差异。',
    keywords: ['Windows换macOS', '客户端迁移', '配置移植'],
    link: '/clients/migrate/'
  },

  // ai (6)
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'chooser',
    title: 'ChatGPT、Claude、Gemini 用于中文长文校对，如何用匿名样本比较？',
    summary: '设计标准化的中文长文脱敏测试样本与多维度评分空表，避免主观印象选型。',
    keywords: ['ChatGPT', 'Claude', 'Gemini', '中文校对', '对比评分'],
    link: '/ai/chooser/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'api',
    title: '网页能登录，为什么 API 仍报错？按权限、计费、配额、网络分支处理',
    summary: '区分网页订阅与 API 独立计费体系，逐项排查 401/403/429 与地区限制报错。',
    keywords: ['API报错', 'ChatGPT API', 'Claude API', '配额与计费'],
    link: '/ai/api/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'chatgpt',
    title: 'ChatGPT 文件上传失败，如何检查文件、账号限制和服务状态？',
    summary: '核查文件大小、格式支持、免费与付费账号配额限制及 OpenAI 官方状态页。',
    keywords: ['ChatGPT', '文件上传失败', '账号限制'],
    link: '/ai/chatgpt/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'claude',
    title: 'Claude 长文档摘要怎样抽查遗漏和引文位置？',
    summary: '长上下文文档处理中的分块抽检、页码锚定与幻觉核验工作流。',
    keywords: ['Claude', '长文档摘要', '引文核查'],
    link: '/ai/claude/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'gemini',
    title: 'Gemini 移动端和网页功能不同，先检查账号类型、地区和版本',
    summary: '排查个人账号与 Workspace 账号、地区可用性及客户端版本导致的功能差异。',
    keywords: ['Gemini', '移动端', '网页版差异', '账号地区'],
    link: '/ai/gemini/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'coding',
    title: 'AI 编程助手读不到项目，怎么区分工作区权限、索引范围和连接问题？',
    summary: '定位 IDE 编程助手无法读取上下文时的工作区授权、忽略规则与网络代理配置。',
    keywords: ['AI编程助手', '工作区权限', '索引范围', 'IDE代理'],
    link: '/ai/coding/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-chat-hub',
    title: 'A. AI 对话与大模型专区（11 款工具图鉴）',
    summary: '收录 ChatGPT、Claude、Gemini、DeepSeek、Grok、Qwen、Kimi、Perplexity、Poe、Manus 与 Genspark。',
    keywords: ['AI对话', '大模型', 'ChatGPT', 'Claude', 'DeepSeek'],
    link: '/ai/chat/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-image-video-hub',
    title: 'C. AI 图像与视频生成工具专区（9 款）',
    summary: '收录 Midjourney、DALL·E、Sora、Ideogram、Krea、Runway、Kling（可灵）、Pika 与 NovelAI。',
    keywords: ['AI图像', 'AI视频', 'Midjourney', 'Sora', 'Kling'],
    link: '/ai/image-video/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-audio-efficiency-hub',
    title: 'D. AI 音频与效率工具专区（5 款）',
    summary: '收录 Suno、ElevenLabs、Notion AI、Photoroom 与 Magnific AI 效率与创作工具。',
    keywords: ['AI音频', 'Suno', 'ElevenLabs', 'Notion AI', 'Photoroom'],
    link: '/ai/audio-efficiency/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-overview',
    title: '2026—2027 年主流 AI 工具完整指南：36 款工具功能与场景对比',
    summary: '按对话、编程、视觉与音频效率四大象限对比 36 款 AI 工具的分工、网络画像与组合方案。',
    keywords: ['AI工具指南', '36款AI工具', '2026 AI对比'],
    link: '/ai/overview/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-deepseek-domestic',
    title: 'DeepSeek 与国产 AI 工具使用指南：直连分流与 API 搭配',
    summary: '说明 DeepSeek、Kimi、Qwen 与国内版可灵必须走直连的原因及高性价比 API 搭配策略。',
    keywords: ['DeepSeek', 'Kimi', '国产AI直连', '规则分流'],
    link: '/ai/deepseek-domestic/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-coding-tools',
    title: 'AI 编程工具完整指南：Claude Code、Codex、Cursor、Windsurf 与 Antigravity',
    summary: '对比终端 CLI、AI 原生 IDE 与自带 API 开源插件的网络接管与 TUN 模式配置。',
    keywords: ['Claude Code', 'Codex', 'Cursor', 'Windsurf', 'Antigravity'],
    link: '/ai/coding-tools/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-image-video-guide',
    title: 'AI 图像和视频生成工具对比：Midjourney、Sora、Kling、Runway 等',
    summary: '对比 9 款视觉创作工具的带宽、流量倍率与地区开放边界。',
    keywords: ['Midjourney', 'Sora', 'Runway', 'Kling', 'AI视频'],
    link: '/ai/image-video-guide/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-audio-efficiency-guide',
    title: 'AI 音频与效率工具指南：Suno、ElevenLabs、Notion AI 等',
    summary: '梳理音频流低抖动传输、Notion 桌面端接管与电商批量修图上传要点。',
    keywords: ['Suno', 'ElevenLabs', 'Notion AI', 'Photoroom'],
    link: '/ai/audio-efficiency-guide/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-network',
    title: 'AI 工具的网络连接原理：SSE、WebSocket、长连接与文件传输',
    summary: '从协议层拆解流式打字、实时语音画布与对象存储直传的网络需求与 Fallback 策略。',
    keywords: ['SSE', 'WebSocket', 'AI长连接', '文件直传'],
    link: '/ai/network/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-troubleshooting',
    title: 'AI 工具连接异常排查：超时、流式中断、上传失败与 API 错误',
    summary: '四维归因矩阵快速区分官方宕机、地区风控、TUN 未开启与链路丢包。',
    keywords: ['AI报错排查', '流式中断', 'TUN模式', 'API 429'],
    link: '/ai/troubleshooting/'
  },
  {
    category: 'ai',
    categoryLabel: 'AI 工具',
    slug: 'ai-task-guide',
    title: '如何根据实际任务选择 AI 工具：写作、编程、图像、视频与检索',
    summary: '告别盲目订阅，按五大高频场景提供主备 AI 工具理性选型表。',
    keywords: ['AI选型', '写作AI', '编程AI', '图像视频AI'],
    link: '/ai/task-guide/'
  },

  // fix (6)
  {
    category: 'fix',
    categoryLabel: '故障排查',
    slug: 'network',
    title: '手机热点正常，家里宽带全部超时，怎样只改变一个变量？',
    summary: '单变量隔离排查：路由 DNS 劫持、IPv6 优先回退与本地宽带运营商链路测试。',
    keywords: ['宽带超时', '手机热点正常', '单变量排查'],
    link: '/fix/network/'
  },
  {
    category: 'fix',
    categoryLabel: '故障排查',
    slug: 'github',
    title: 'GitHub 和 GitLab 同时打不开，其他网站正常，怎么定位共同环节？',
    summary: '排查分流规则误直连、Git 客户端未走代理端口及 SSH 22 端口连通性问题。',
    keywords: ['GitHub打不开', 'GitLab超时', 'Git代理设置'],
    link: '/fix/github/'
  },
  {
    category: 'fix',
    categoryLabel: '故障排查',
    slug: 'refresh',
    title: '订阅更新失败，如何区分过期、异常响应和格式错误？',
    summary: '通过 curl/浏览器响应状态、套餐到期状态与 YAML/Base64 格式校验定位订阅失败。',
    keywords: ['订阅更新', '订阅失败', '格式错误'],
    link: '/fix/refresh/'
  },
  {
    category: 'fix',
    categoryLabel: '故障排查',
    slug: 'connected',
    title: '客户端显示连接成功但浏览器打不开，怎样逐层恢复？',
    summary: '从系统代理接管、浏览器扩展冲突、节点可用性到本地端口占用逐层恢复连接。',
    keywords: ['连接成功打不开网页', '系统代理冲突', '逐层恢复'],
    link: '/fix/connected/'
  },
  {
    category: 'fix',
    categoryLabel: '故障排查',
    slug: 'evening',
    title: '白天可用、晚上卡顿，怎样区分 Wi-Fi 拥堵和线路波动？',
    summary: '用有线直连对照、局域网网关延迟与多时段记录区分内网拥堵与跨境线路波动。',
    keywords: ['晚上卡顿', 'Wi-Fi拥堵', '晚高峰排查'],
    link: '/fix/evening/'
  },
  {
    category: 'fix',
    categoryLabel: '故障排查',
    slug: 'one-device',
    title: '同一配置手机可用、电脑不可用，如何核查代理冲突与残留设置？',
    summary: '排查 Windows/macOS 系统时间偏差、残留环境变量、多代理软件冲突与防火墙拦截。',
    keywords: ['手机可用电脑不可用', '系统时间', '代理冲突'],
    link: '/fix/one-device/'
  }
];

export function getTopicsByCategory(category: TopicArticleMeta['category']): TopicArticleMeta[] {
  return TOPIC_ARTICLES.filter((t) => t.category === category);
}
