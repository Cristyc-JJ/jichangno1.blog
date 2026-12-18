export interface NavChild {
  text: string;
  link: string;
}

export interface PortalNavItem {
  id: string;
  text: string;
  link: string;
  matchPrefix?: string;
  children?: NavChild[];
}

export const PORTAL_NAV: PortalNavItem[] = [
  {
    id: 'recommend',
    text: '机场推荐',
    link: '/#rank',
    matchPrefix: '/year',
    children: [
      { text: '本站唯一主推：边缘节点', link: '/brands/edgenova/' },
      { text: '2026 机场推荐回顾', link: '/year/2026/' },
      { text: '2027 跨年续费前瞻', link: '/year/2027/' },
      { text: '三步条件选机场', link: '/choose/' }
    ]
  },
  {
    id: 'ranking',
    text: '完整榜单',
    link: '/ranking/',
    matchPrefix: '/ranking',
    children: [
      { text: '12 家综合同口径排行榜', link: '/ranking/' },
      { text: '2–4 家套餐并排对比', link: '/compare/' },
      { text: '同价 10GB 差额对比', link: '/choose/same-budget/' },
      { text: '月付 vs 流量包分界点', link: '/choose/irregular/' }
    ]
  },
  {
    id: 'brands',
    text: '品牌数据库',
    link: '/brands/',
    matchPrefix: '/brands',
    children: [
      { text: '12 家品牌档案总库', link: '/brands/' },
      { text: '01 边缘节点（主推）', link: '/brands/edgenova/' },
      { text: '02 极连云 · 100GB 轻量', link: '/brands/jilianyun/' },
      { text: '03 光年梯 · 110GB 临界', link: '/brands/guangnianti/' },
      { text: '04 速界 · 150GB 跨周期', link: '/brands/speedworld/' }
    ]
  },
  {
    id: 'guides',
    text: '选购科普',
    link: '/guides/',
    matchPrefix: '/guides',
    children: [
      { text: '新手第一月检查表', link: '/choose/beginner/' },
      { text: '年付实付与续费账单', link: '/guides/price/' },
      { text: '100GB 与倍率真实损耗', link: '/guides/traffic/' },
      { text: '30 天与自然月重置差异', link: '/guides/reset/' },
      { text: '设备数与出口 IP 上限', link: '/guides/devices/' },
      { text: '排障截图隐私脱敏规范', link: '/guides/privacy/' }
    ]
  },
  {
    id: 'wiki',
    text: '知识库',
    link: '/wiki/',
    matchPrefix: '/wiki',
    children: [
      { text: 'IPLC、IEPL 与 BGP 区别', link: '/wiki/routes/' },
      { text: '低延迟为何网页仍卡顿', link: '/wiki/latency/' },
      { text: '协议、传输与订阅兼容性', link: '/wiki/protocols/' },
      { text: '系统代理、规则与 TUN', link: '/wiki/rules/' },
      { text: '系统 DNS 与客户端 DNS', link: '/wiki/dns/' },
      { text: '节点地区与出口 IP 识别', link: '/wiki/location/' }
    ]
  },
  {
    id: 'clients',
    text: '客户端',
    link: '/clients/',
    matchPrefix: '/clients',
    children: [
      { text: '客户端下载与选包指南', link: '/clients/' },
      { text: 'Windows · Clash Verge Rev', link: '/clients/verge-win/' },
      { text: 'iPhone · 小火箭空列表', link: '/clients/shadowrocket/' },
      { text: 'Windows · v2rayN 过滤排查', link: '/clients/v2rayn/' },
      { text: 'macOS / iOS · Stash 覆写', link: '/clients/stash/' },
      { text: 'Clash 与 Mihomo 内核匹配', link: '/clients/clash/' }
    ]
  },
  {
    id: 'ai',
    text: 'AI与流媒体',
    link: '/ai/',
    matchPrefix: '/ai',
    children: [
      { text: '三大 AI 中文校对对比法', link: '/ai/chooser/' },
      { text: '网页能登但 API 报错排查', link: '/ai/api/' },
      { text: 'ChatGPT 文件上传失败', link: '/ai/chatgpt/' },
      { text: 'Claude 长文档摘要抽查', link: '/ai/claude/' },
      { text: 'Gemini 多端差异排查', link: '/ai/gemini/' },
      { text: 'AI 编程助手上下文异常', link: '/ai/coding/' }
    ]
  },
  {
    id: 'fix',
    text: '故障排查',
    link: '/fix/',
    matchPrefix: '/fix',
    children: [
      { text: '三分支快速症状分诊', link: '/fix/' },
      { text: '热点正常宽带超时排查', link: '/fix/network/' },
      { text: '订阅更新失败原因区分', link: '/fix/refresh/' },
      { text: '连接成功打不开网页恢复', link: '/fix/connected/' },
      { text: 'GitHub 与 GitLab 打不开', link: '/fix/github/' },
      { text: '晚间卡顿区分 Wi-Fi 与线路', link: '/fix/evening/' }
    ]
  },
  {
    id: 'tools',
    text: '实用工具',
    link: '/tools/',
    matchPrefix: '/tools',
    children: [
      { text: '流量倍率与单位成本计算器', link: '/tools/' },
      { text: '三步条件机场选购助手', link: '/choose/' },
      { text: '2–4 家套餐并排对比', link: '/compare/' },
      { text: '榜单规则与资料口径', link: '/method/' },
      { text: '全站资料更新记录', link: '/changes/' }
    ]
  }
];

export const TOP_NAV = PORTAL_NAV;

export const QUICK_HUB_LINKS = [
  { text: '三步选机场', link: '/choose/' },
  { text: '套餐对比', link: '/compare/' },
  { text: '故障排查', link: '/fix/' },
  { text: '品牌档案库', link: '/brands/' },
  { text: '成本计算器', link: '/tools/' }
];

export const FOOTER_COLUMNS = [
  {
    title: '站点介绍',
    links: [
      { text: '关于机场No.1', link: '/about/' },
      { text: '榜单规则与口径', link: '/method/' },
      { text: '资料变更记录', link: '/changes/' },
      { text: '纠错与反馈', link: '/corrections/' }
    ]
  },
  {
    title: '选购与榜单',
    links: [
      { text: '首页机场推荐榜', link: '/' },
      { text: '三步条件筛选', link: '/choose/' },
      { text: '12 家完整排行榜', link: '/ranking/' },
      { text: '2026 年度套餐回顾', link: '/year/2026/' },
      { text: '2027 跨年续费指南', link: '/year/2027/' },
      { text: '套餐并排对比', link: '/compare/' }
    ]
  },
  {
    title: '知识与服务',
    links: [
      { text: '选购科普入门', link: '/guides/' },
      { text: '线路与协议知识库', link: '/wiki/' },
      { text: '客户端配置与下载', link: '/clients/' },
      { text: 'AI 工具连接指南', link: '/ai/' },
      { text: '故障分诊与排查', link: '/fix/' },
      { text: '用量与成本计算器', link: '/tools/' }
    ]
  }
];

export const LEGAL_LINKS = [
  { text: '关于我们', link: '/about/' },
  { text: '隐私政策', link: '/privacy/' },
  { text: '使用条款', link: '/terms/' },
  { text: '免责声明', link: '/disclaimer/' },
  { text: '纠错入口', link: '/corrections/' },
  { text: '更新记录', link: '/changes/' },
  { text: 'Sitemap', link: '/sitemap.xml', external: true }
];
