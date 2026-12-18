export type AiCategoryId = 'chat' | 'coding' | 'image-video' | 'audio-efficiency';

export interface AiToolFaq {
  q: string;
  a: string;
}

export interface AiToolRecord {
  id: string;
  slug: string;
  name: string;
  category: AiCategoryId;
  categoryLabel: string;
  vendor: string;
  logo: string | null;
  logoStatus: 'verified' | 'missing';
  logoSource: string;
  sealChar: string;
  officialUrl: string;
  status: string;
  positioning: string;
  description: string;
  features: string[];
  useCases: string[];
  suitableFor: string[];
  advantages: string[];
  limitations: string[];
  platforms: string;
  accountNotes: string;
  apiSupport: string;
  networkNeeds: string;
  commonIssues: string[];
  relatedWiki: { label: string; link: string }[];
  relatedClients: { label: string; link: string }[];
  faq: AiToolFaq[];
  sources: string[];
  updatedAt: string;
}

export interface AiCategoryMeta {
  id: AiCategoryId;
  title: string;
  subtitle: string;
  link: string;
  count: number;
}

export const AI_CATEGORIES: AiCategoryMeta[] = [
  {
    id: 'chat',
    title: 'A. AI 对话与大模型',
    subtitle: '通用对话、长文档推理、实时联网检索与多模型聚合助手',
    link: '/ai/chat/',
    count: 11
  },
  {
    id: 'coding',
    title: 'B. AI 编程与开发',
    subtitle: '命令行 Agent、AI 原生 IDE、代码补全与自动化工程助手',
    link: '/ai/coding/',
    count: 11
  },
  {
    id: 'image-video',
    title: 'C. AI 图像与视频',
    subtitle: '文生图、图生视频、商业视觉排版与二次元创作平台',
    link: '/ai/image-video/',
    count: 9
  },
  {
    id: 'audio-efficiency',
    title: 'D. AI 音频与效率',
    subtitle: '音乐生成、高拟真语音合成、笔记协作与图像精修效率工具',
    link: '/ai/audio-efficiency/',
    count: 5
  }
];

export const AI_TOOLS: AiToolRecord[] = [
  // ==================== A. AI 对话与大模型 (11) ====================
  {
    id: 'chatgpt',
    slug: 'chatgpt',
    name: 'ChatGPT',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: 'OpenAI',
    logo: '/logos/ai/chatgpt.svg',
    logoStatus: 'verified',
    logoSource: 'OpenAI 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'G',
    officialUrl: 'https://chatgpt.com/',
    status: '正常运营（Web / Desktop / Mobile / API）',
    positioning: '综合能力最均衡的通用大模型对话、语音交互与多模态分析入口',
    description: 'ChatGPT 是 OpenAI 推出的旗舰级对话式 AI 平台，覆盖文本推理、联网搜索、文件解析、数据分析与实时语音对话。在网络侧，ChatGPT 同时依赖稳定的 HTTPS 长连接（SSE 流式输出）与文件直传域名，对出口 IP 清洁度及账号地区一致性较为敏感。',
    features: ['多模态对话与识图分析', 'Canvas 协作编辑与代码运行沙箱', 'Deep Research 深度联网检索', '实时语音对话（Advanced Voice）'],
    useCases: ['跨语言写作与文档润色', 'PDF/Excel 表格上传分析', '日常技术问答与报错初筛', '多轮语音口语练习'],
    suitableFor: ['需要一站式图文语音能力的日常用户', '高频处理文档与表格的职场办公人群'],
    advantages: ['生态成熟，桌面端与移动端同步完整', '语音、画布与联网检索工具链整合度高'],
    limitations: ['部分海外地区未开放或对数据中心共享 IP 触发人机验证', '高级模型与深度研究存在配额上限'],
    platforms: 'Web（chatgpt.com）、Windows/macOS 桌面端、iOS/Android App',
    accountNotes: '网页端 Plus/Pro 订阅与 OpenAI Platform API 计费完全独立，互不通用。',
    apiSupport: '提供独立开发者 API（platform.openai.com），支持 REST 与 Realtime WebSocket',
    networkNeeds: '需稳定的非受限地区海外出口（常见如美、日、新等），建议启用流式长连接支持并固定单一地区节点，避免短时间跨国跳 IP。',
    commonIssues: ['Cloudflare 反复弹窗或提示 Unusual activity（共享出口 IP 滥用风控）', '文件上传卡在转圈（上传域名未走代理或网络丢包）', '桌面端无法登录（未开 TUN 模式导致桌面进程绕过系统代理）'],
    relatedWiki: [
      { label: 'SSE 与长连接原理', link: '/ai/network/' },
      { label: 'TUN 虚拟网卡工作原理', link: '/wiki/clients/tun-mode-principles/' }
    ],
    relatedClients: [
      { label: 'Clash Verge Rev 入门', link: '/clients/verge-win/' },
      { label: 'AI 工具连接异常排查', link: '/ai/troubleshooting/' }
    ],
    faq: [
      { q: '为什么网页能打开 ChatGPT，桌面客户端却一直转圈？', a: '桌面应用常不完全遵循系统 HTTP 代理，建议开启客户端 TUN 模式或在设置中明确配置代理端口。' },
      { q: 'ChatGPT Plus 会员能直接拿来调 API 吗？', a: '不能。OpenAI 将消费级网页会员与开发者 API 拆分为两套独立账单体系。' }
    ],
    sources: ['OpenAI 官方文档与帮助中心'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'claude',
    slug: 'claude',
    name: 'Claude',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: 'Anthropic',
    logo: '/logos/ai/claude.svg',
    logoStatus: 'verified',
    logoSource: 'Anthropic Claude 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'C',
    officialUrl: 'https://claude.ai/',
    status: '正常运营（Web / Desktop / Mobile / API）',
    positioning: '长上下文逻辑推理、中文自然表达与 Artifacts 交互式产出主力模型',
    description: 'Claude 由 Anthropic 开发，以严谨的长文档理解、较低的套话感与 Artifacts 实时预览窗口著称。需要注意的是，Anthropic 对注册手机号、支付卡发卡地与出口 IP 地区一致性的风控在主流平台中最为严格，账号异常往往源于风控而非单纯网速。',
    features: ['超长上下文窗口与 Projects 知识库', 'Artifacts 实时代码/图表预览', '严谨的指令遵循与代码重构能力'],
    useCases: ['数万字合同或技术白皮书精读', '复杂逻辑梳理与长篇技术写作', '配合 Claude Code 进行工程开发'],
    suitableFor: ['长文档研究者、内容创作者与软件工程师'],
    advantages: ['长文逻辑连贯性强，代码生成质量高', 'Artifacts 非常适合原型快速预览'],
    limitations: ['新账号风控极为敏感，频繁切换节点极易触发封号', '免费版与 Pro 版在高峰期均有严格消息配额'],
    platforms: 'Web（claude.ai）、Windows/macOS 桌面端、iOS/Android App',
    accountNotes: '切忌在短时间内切换不同国家节点登录同一账号，建议使用固定地区的故障转移（Fallback）策略组。',
    apiSupport: '提供 Anthropic Console API（console.anthropic.com），支持 Messages API 与 Prompt Caching',
    networkNeeds: '强烈建议固定单一支持地区的稳定节点（如美、英、日等），避免使用负载均衡或频繁测速切换。',
    commonIssues: ['登录后不久弹出账号被禁用提示（多与注册来源、IP 频繁变动或高风险共享 IP 相关）', '长文本生成中途断流（SSE 长连接超时或晚高峰丢包）'],
    relatedWiki: [
      { label: 'Claude 长文档与工作流指南', link: '/ai/claude/' },
      { label: '代理网络隐私与账号固定区域建议', link: '/wiki/security/proxy-privacy-boundaries/' }
    ],
    relatedClients: [
      { label: 'Clash Verge Rev 策略组原理', link: '/wiki/clients/clash-verge-principles/' },
      { label: 'AI 连接异常排查', link: '/ai/troubleshooting/' }
    ],
    faq: [
      { q: '为什么 Claude 刚注册充值就封号？', a: 'Anthropic 会综合评估出口 IP 历史信誉、账号注册环境与支付风控；使用高纯净度固定地区节点且避免多端高频切 IP 有助于降低误判，但仍受官方风控规则约束。' },
      { q: 'Claude 网页端和 Claude Code 是同一个账号吗？', a: 'Claude Pro/Max 订阅可授权登录 Claude Code，也可以选择按 Anthropic API 余额单独计费。' }
    ],
    sources: ['Anthropic 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'gemini',
    slug: 'gemini',
    name: 'Gemini',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: 'Google',
    logo: '/logos/ai/gemini.svg',
    logoStatus: 'verified',
    logoSource: 'Google Gemini 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'G',
    officialUrl: 'https://gemini.google.com/',
    status: '正常运营（Web / Mobile / Google Workspace / API）',
    positioning: '原生多模态长上下文模型，深度嵌入 Google 搜索与 Workspace 办公生态',
    description: 'Gemini 依托 Google 基础设施，支持超长上下文、原生音视频与 PDF 理解，并与 Gmail、Google Docs、Drive 深度打通。由于 Google 账号本身的地区属性与 Workspace 管理员策略也会影响功能开关，很多“看不到新功能”其实是账号归属地问题而非节点故障。',
    features: ['原生视频、音频与百万级上下文解析', '深度整合 Google Search 与 Workspace', 'Gems 自定义助手与 Deep Research'],
    useCases: ['超长 PDF/视频内容提取', 'Google Docs/Gmail 协同撰写', '跨语种信息实时检索'],
    suitableFor: ['重度 Google 生态用户、科研人员与多模态分析用户'],
    advantages: ['对超长文本与音视频原生理解成本低', 'Google AI Studio 提供高性价比开发者测试入口'],
    limitations: ['部分功能在 Google Workspace 教育/企业账号受管理员权限限制', '对出口 IP 归属国（如部分地区不可用）校验严格'],
    platforms: 'Web（gemini.google.com）、Google AI Studio（aistudio.google.com）、Android/iOS App',
    accountNotes: '个人 Google 账号与企业 Workspace 账号的功能开放节奏不同，且 Google 账号地区设置会影响可用性。',
    apiSupport: '提供 Google AI Studio（Gemini API）与 Google Cloud Vertex AI 接口',
    networkNeeds: '需确保节点出口 IP 归属受支持的国家/地区（如美国、日本、新加坡等），且 DNS 解析不将 Google 域名误分流至受限节点。',
    commonIssues: ['打开提示当前地区不支持（出口 IP 被 Google GeoIP 库判定为不受支持地区，如香港）', '手机 App 功能与网页不同（账号地区或客户端版本差异）'],
    relatedWiki: [
      { label: 'Gemini 多模态与生态指南', link: '/ai/gemini/' },
      { label: '节点名称与出口 IP 地区差异', link: '/wiki/location/' }
    ],
    relatedClients: [
      { label: 'iPhone 与桌面端客户端差异', link: '/wiki/clients/mobile-vs-desktop-clients/' },
      { label: 'DNS 泄漏检测', link: '/wiki/security/dns-leak/' }
    ],
    faq: [
      { q: '为什么连了香港节点打不开 Gemini，切到新加坡或美国就好了？', a: 'Google Gemini 官方未在部分地区（包括香港）提供服务，需切换到受支持的节点地区出口。' },
      { q: 'Gemini 网页版和 AI Studio 有什么区别？', a: 'Gemini 网页版面向日常消费用户；Google AI Studio 面向开发者调试提示词与获取 API Key，两者配额与隐私条款不同。' }
    ],
    sources: ['Google Gemini 与 AI Studio 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'deepseek',
    slug: 'deepseek',
    name: 'DeepSeek',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: 'DeepSeek（深度求索）',
    logo: '/logos/ai/deepseek.svg',
    logoStatus: 'verified',
    logoSource: 'DeepSeek 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'D',
    officialUrl: 'https://chat.deepseek.com/',
    status: '正常运营（国内直连 / Web / App / API）',
    positioning: '高性价比中文推理与代码大模型，国内可直接访问且 API 成本极具竞争力',
    description: 'DeepSeek 以强逻辑推理（R1 系列）与高性价比通用/编程能力（V3 系列）成为国内及全球开发者常用模型。与海外大模型不同，DeepSeek 官网与 API 在国内网络环境下**无需海外代理即可直连**；相反，如果客户端分流规则误将它走海外代理，在高峰期反而可能变慢或触发异常验证。',
    features: ['深度思考（R1）显式推理链展示', '联网搜索与文档解析', '极低单价的 OpenAI 兼容 API'],
    useCases: ['中文复杂逻辑推演与数学物理辅助', '低成本接入 Cline / Roo Code / Cursor', '日常国内直连快速问答'],
    suitableFor: ['注重推理透明度与 API 成本的中文用户与开发者'],
    advantages: ['国内直连零跨境延迟，无需额外折腾海外账号', 'API 价格远低于主流海外闭源模型'],
    limitations: ['高峰期官方网页端偶发“服务器繁忙”提示', '官方服务在部分场景受本地合规审计限制'],
    platforms: 'Web（chat.deepseek.com）、iOS/Android App、开放平台（platform.deepseek.com）',
    accountNotes: '国内手机号或邮箱即可注册，API 支持人民币直接充值。',
    apiSupport: '提供标准 OpenAI 兼容格式的 REST API，支持上下文缓存（Context Caching）',
    networkNeeds: '国内网络环境下应**优先设置为直连（DIRECT）**；仅当使用海外第三方托管节点（如 OpenRouter / Groq）调用 DeepSeek 时才需代理。',
    commonIssues: ['提示“服务器繁忙”（官方算力高峰排队，与本地机场无关）', '开着全局代理访问速度变慢（国内服务被绕道海外再回源）'],
    relatedWiki: [
      { label: 'DeepSeek 与国产 AI 使用指南', link: '/ai/deepseek-domestic/' },
      { label: '规则模式与直连分流原理', link: '/wiki/rules/' }
    ],
    relatedClients: [
      { label: 'Clash Verge Rev 分流配置', link: '/wiki/clients/clash-verge-principles/' }
    ],
    faq: [
      { q: '为什么挂了机场之后 DeepSeek 反而更卡了？', a: '因为 DeepSeek 服务器在国内。开启全局模式会把流量先送去香港/美国再绕回国内，应在客户端规则模式中确保其走 DIRECT 直连。' },
      { q: 'DeepSeek 显示“服务器繁忙”换好一点的机场能解决吗？', a: '不能。该报错源于官方后端推理集群并发饱和，属于上游服务负载问题。' }
    ],
    sources: ['DeepSeek 官方文档与开放平台说明'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'grok',
    slug: 'grok',
    name: 'Grok',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: 'xAI',
    logo: '/logos/ai/grok.svg',
    logoStatus: 'verified',
    logoSource: 'xAI Grok 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'X',
    officialUrl: 'https://grok.com/',
    status: '正常运营（Web / X 平台 / iOS / API）',
    positioning: '融合 X（原 Twitter）实时动态与独立推理能力的多模态大模型',
    description: 'Grok 由马斯克旗下 xAI 打造，既可通过独立官网 `grok.com` 和移动端访问，也深度集成在 X 平台中，擅长抓取实时热点讨论、多模态识图与快速编程问答。',
    features: ['实时 X 社交动态与网页联合检索', '图像生成与视觉理解', '独立 Grok 官网与 API 控制台'],
    useCases: ['追踪海外即时科技动态与舆情聚合', '日常技术与创意对话'],
    suitableFor: ['关注海外实时资讯的研发、媒体与内容从业者'],
    advantages: ['实时信息检索时效性强，风格直接少束缚'],
    limitations: ['部分高配额能力依赖 X Premium+ 或独立订阅', '对 X 账号异常风控同样敏感'],
    platforms: 'Web（grok.com / x.com）、iOS App、xAI Console',
    accountNotes: '可通过 X 账号或独立邮箱登录；使用 X 账号绑定时注意保持登录环境稳定。',
    apiSupport: '提供 xAI API（console.x.ai），兼容 OpenAI SDK 格式',
    networkNeeds: '需要稳定可访问海外服务的节点（常见美/日/新等），确保 X 相关媒体资源域名同步走代理。',
    commonIssues: ['X 嵌入页面图片加载不出（媒体 CDN 域名未被分流规则覆盖）', 'Cloudflare 验证循环'],
    relatedWiki: [
      { label: '规则模式与域名分流', link: '/wiki/rules/' },
      { label: '主流 AI 工具全景指南', link: '/ai/overview/' }
    ],
    relatedClients: [
      { label: 'Clash Verge Rev 工作原理', link: '/wiki/clients/clash-verge-principles/' }
    ],
    faq: [
      { q: '不买 X 会员能用 Grok 吗？', a: 'xAI 已在 grok.com 与部分地区提供免费基础额度，但高频调用或新特性仍需订阅。' }
    ],
    sources: ['xAI 官方文档与 grok.com'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'qwen',
    slug: 'qwen',
    name: 'Qwen（通义千问）',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: '阿里巴巴（Alibaba Cloud）',
    logo: '/logos/ai/qwen.svg',
    logoStatus: 'verified',
    logoSource: 'Qwen 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'Q',
    officialUrl: 'https://chat.qwen.ai/',
    status: '正常运营（Web / 通义 App / 阿里云百炼 API）',
    positioning: '开源权重生态最丰富的中文与多语言全模态模型家族',
    description: 'Qwen（通义千问）覆盖通用对话、Qwen-Coder 编程专项与视觉理解，同时提供面向国际开发者的 `chat.qwen.ai` 与国内通义千问 App/阿里云百炼平台。',
    features: ['中英文双语与多语种均衡表现', 'Qwen-Coder 代码生成专精分支', '长文档解析与网页 Artifacts'],
    useCases: ['中文办公与长文本处理', '代码补全与本地开源模型对照测试'],
    suitableFor: ['国内开发团队、中文内容创作者及本地部署研究者'],
    advantages: ['国内直连高速稳定，开源模型家族完整'],
    limitations: ['国际版 chat.qwen.ai 与国内版通义网页账号体系及功能节奏略有差异'],
    platforms: 'Web（tongyi.aliyun.com / chat.qwen.ai）、App、阿里云百炼控制台',
    accountNotes: '国内版支持支付宝/阿里云账号；国际版支持独立邮箱/Google 登录。',
    apiSupport: '阿里云百炼（DashScope）提供 OpenAI 兼容 API',
    networkNeeds: '国内版与阿里云百炼 API 应配置为**直连（DIRECT）**；海外访问 `chat.qwen.ai` 常规网络即可。',
    commonIssues: ['开着全局代理调用阿里云百炼 API 延迟升高'],
    relatedWiki: [
      { label: 'DeepSeek 与国产 AI 使用指南', link: '/ai/deepseek-domestic/' }
    ],
    relatedClients: [
      { label: '系统代理与规则模式', link: '/wiki/rules/' }
    ],
    faq: [
      { q: '阿里云百炼的 Qwen API 需要海外节点吗？', a: '不需要，国内直连延迟最低、稳定性最好。' }
    ],
    sources: ['Qwen 官方发布与阿里云百炼文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'kimi',
    slug: 'kimi',
    name: 'Kimi',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: '月之暗面（Moonshot AI）',
    logo: '/logos/ai/kimi.svg',
    logoStatus: 'verified',
    logoSource: 'Kimi 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'K',
    officialUrl: 'https://kimi.moonshot.cn/',
    status: '正常运营（国内直连 / Web / App / API）',
    positioning: '专注超长中文文本解析、学术论文检索与多文件汇总的国产主力助手',
    description: 'Kimi 由月之暗面开发，以支持数十万字文件上传、网页联网溯源与较强中文阅读体验闻名，是国内科研与办公人群处理长 PDF 资料的高频工具。',
    features: ['一次性解析多份长 PDF/Word/网页', '带引用标注的联网信息整理', 'Kimi 探索版深度多步检索'],
    useCases: ['批量研读财报与学术文献', '快速提炼长篇资料要点'],
    suitableFor: ['学生、研究分析师与需要高频整理中文资料的办公用户'],
    advantages: ['国内直连速度极快，文件上传体积友好', '免费额度足以覆盖日常轻量检索'],
    limitations: ['复杂工程代码重构能力相比顶尖编程专精模型略弱'],
    platforms: 'Web（kimi.moonshot.cn）、iOS/Android App、浏览器插件',
    accountNotes: '国内手机号直接登录，Open Platform API 独立充值。',
    apiSupport: 'Moonshot AI 开放平台（platform.moonshot.cn），兼容 OpenAI 接口',
    networkNeeds: '国内服务，客户端规则模式应设为**直连（DIRECT）**，切忌走海外代理绕路。',
    commonIssues: ['挂代理后上传大文件失败或速度变慢（误走海外代理绕回国内）'],
    relatedWiki: [
      { label: 'DeepSeek 与国产 AI 使用指南', link: '/ai/deepseek-domestic/' }
    ],
    relatedClients: [
      { label: '规则模式分流说明', link: '/wiki/rules/' }
    ],
    faq: [
      { q: '使用 Kimi 需要开机场吗？', a: '不需要，Kimi 为国内直连服务，开全局代理反而会降低响应速度。' }
    ],
    sources: ['Moonshot AI 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'perplexity',
    slug: 'perplexity',
    name: 'Perplexity',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: 'Perplexity AI',
    logo: '/logos/ai/perplexity.svg',
    logoStatus: 'verified',
    logoSource: 'Perplexity 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'P',
    officialUrl: 'https://www.perplexity.ai/',
    status: '正常运营（Web / Desktop / Mobile / Sonar API）',
    positioning: '以实时联网检索、多源引文溯源为核心的 AI 搜索引擎',
    description: 'Perplexity 将传统搜索引擎与大模型总结结合，每次回答都附带可点击的原始网页引用来源，Pro 用户还可切换底层模型（如 Claude、GPT 或 Sonar）。',
    features: ['实时网页检索与逐句引用来源标注', 'Pro Search 多步拆解追问', 'Spaces 团队与个人专题知识库'],
    useCases: ['快速调研陌生行业与核查事实来源', '替代传统广告过多的搜索引擎'],
    suitableFor: ['调研人员、产品经理、学生与需要快速查证资料的用户'],
    advantages: ['大大降低大模型幻觉率，每条结论可溯源', '界面清爽直接'],
    limitations: ['部分高墙或防爬虫网站可能无法被其抓取摘要', '深度长代码编写不如专门编程工具'],
    platforms: 'Web（perplexity.ai）、macOS/Windows App、iOS/Android App',
    accountNotes: '部分机场高风险共享 IP 可能触发 Cloudflare 安全检查页面。',
    apiSupport: '提供 Sonar API，支持带联网检索结果的编程调用',
    networkNeeds: '需要稳定访问海外网络，且节点出口 IP 尽量避开频繁弹出验证码的极低信誉段。',
    commonIssues: ['打开停留在 Cloudflare 浏览器检查转圈', '图片或引用预览图加载慢'],
    relatedWiki: [
      { label: '主流 AI 工具全景指南', link: '/ai/overview/' },
      { label: '如何按任务选 AI 工具', link: '/ai/task-guide/' }
    ],
    relatedClients: [
      { label: 'DevTools 定位网页卡顿', link: '/wiki/performance/devtools-bottleneck/' }
    ],
    faq: [
      { q: 'Perplexity 和 ChatGPT 联网搜索有什么区别？', a: 'Perplexity 原生为“搜索优先”架构，引文列表展示更全面；ChatGPT 更偏综合对话与推理协同。' }
    ],
    sources: ['Perplexity AI 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'poe',
    slug: 'poe',
    name: 'Poe',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: 'Quora',
    logo: '/logos/ai/poe.svg',
    logoStatus: 'verified',
    logoSource: 'Poe 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'P',
    officialUrl: 'https://poe.com/',
    status: '正常运营（Web / Desktop / Mobile）',
    positioning: '一站式多模型聚合订阅平台，用单份积分池调用主流闭源与图像模型',
    description: 'Poe 由 Quora 推出，将 GPT、Claude、Gemini、Flux、Runway 等数十种文本与图像/视频模型聚合在同一个聊天界面中，通过“计算积分（Compute Points）”统一扣费，免去分别订阅多家的繁琐。',
    features: ['单一账号切换几十款全球主流大模型', '自定义 Bot 提示词与知识库分享', '按月/按年积分池灵活消耗'],
    useCases: ['同一问题横向对比多家模型回答', '不想为单个模型单独办海外信用卡的用户'],
    suitableFor: ['希望一份订阅体验多款模型、或通过 App Store 内购订阅的用户'],
    advantages: ['订阅门槛低（支持苹果 App Store 等正规内购）', '官方对账号风控比单一模型厂商更温和'],
    limitations: ['重度使用高单价长上下文模型时积分消耗较快', '部分前沿原生工作区功能（如 Claude Artifacts 完整版）有差异'],
    platforms: 'Web（poe.com）、Windows/macOS 桌面端、iOS/Android App',
    accountNotes: '积分按订阅周期刷新，调用不同模型消耗积分差异极大。',
    apiSupport: '提供 Poe Creator Bot API，不定位为通用大模型底层商用 API 网关',
    networkNeeds: '需要稳定的海外代理访问 `poe.com` 及相关静态资源域名。',
    commonIssues: ['同时开启多个标签页并发流式输出时偶发断流', '移动端 WebSocket 断网重连提示'],
    relatedWiki: [
      { label: '主流 AI 工具全景指南', link: '/ai/overview/' },
      { label: 'SSE 与 WebSocket 长连接原理', link: '/ai/network/' }
    ],
    relatedClients: [
      { label: 'Shadowrocket 与桌面客户端差异', link: '/wiki/clients/mobile-vs-desktop-clients/' }
    ],
    faq: [
      { q: '为什么用 Poe 调用 Claude 不容易像官网那样封号？', a: 'Poe 由 Quora 作为官方商业聚合方统一向模型厂商采购 API，面向终端用户的账号风控体系与 Anthropic 官网独立。' }
    ],
    sources: ['Poe 官方帮助中心'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'manus',
    slug: 'manus',
    name: 'Manus',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: 'Butterfly Effect（Manus AI）',
    logo: '/logos/ai/manus.svg',
    logoStatus: 'verified',
    logoSource: 'Manus 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'M',
    officialUrl: 'https://manus.im/',
    status: '正常运营（Web 异步云端任务）',
    positioning: '云端沙箱异步执行型通用 AI Agent，自动规划并交付完整研究/网页/文件成果',
    description: 'Manus 定位为通用自主智能体（General AI Agent），用户在网页下达复杂目标后，它会在云端虚拟沙箱中自主拆解步骤、调用浏览器检索、编写并运行脚本，最终交付表格、网页或分析报告。',
    features: ['云端独立虚拟机自动浏览与脚本执行', '异步后台运行，支持断线后回看回放', '直接打包交付文档、图表与部署网页'],
    useCases: ['多网页批量调研与竞品资料整理', '复杂数据清洗并自动输出报告'],
    suitableFor: ['需要交付完整中间产物而非单轮对话的用户'],
    advantages: ['任务在云端执行，不依赖本地电脑一直开着', '过程可回放可接管'],
    limitations: ['复杂长任务耗时较长且积分/点数消耗明显', '云端沙箱同样可能遇到目标网站反爬限制'],
    platforms: 'Web（manus.im）、移动端 App',
    accountNotes: '按任务复杂度消耗信用点数（Credits），使用前注意预估步骤成本。',
    apiSupport: '主要面向端到端 Web 工作台交付',
    networkNeeds: '访问 `manus.im` 与任务实时状态流（WebSocket/SSE）需稳定海外代理，但在任务运行期间即便本机短暂断网，云端沙箱也不会中断。',
    commonIssues: ['页面长时间静止以为卡死（实为云端异步执行中，需观察任务日志流）'],
    relatedWiki: [
      { label: 'AI 工具长连接原理', link: '/ai/network/' },
      { label: '如何按任务选择 AI 工具', link: '/ai/task-guide/' }
    ],
    relatedClients: [
      { label: '网络抖动对实时状态流的影响', link: '/wiki/performance/network-jitter/' }
    ],
    faq: [
      { q: '运行 Manus 任务时电脑休眠或断网会失败吗？', a: '不会，实际执行在云端沙箱完成，重新连网打开任务页面即可继续查看进度与结果。' }
    ],
    sources: ['Manus 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'genspark',
    slug: 'genspark',
    name: 'Genspark',
    category: 'chat',
    categoryLabel: 'AI 对话与大模型',
    vendor: 'MainFunc（Genspark）',
    logo: '/logos/ai/genspark.png',
    logoStatus: 'verified',
    logoSource: 'Genspark 官方网站公开品牌图标（genspark.ai 本地化）',
    sealChar: 'G',
    officialUrl: 'https://www.genspark.ai/',
    status: '正常运营（Web / Super Agent）',
    positioning: '结合多模型交叉验证（Mixture-of-Agents）与 AI 幻灯片/专题页生成的超级智能体',
    description: 'Genspark 从 Sparkpage 专题生成发展为包含 Super Agent、AI Slides 与多模型聚合在内的综合性检索与生产力工作台，适合快速生成结构化报告与演示文稿。',
    features: ['Sparkpage 实时聚合专题页生成', 'AI Slides 演示文稿自动排版', '多模型协同交叉核验'],
    useCases: ['行业快报与 PPT 初稿制作', '多维度信息比对检索'],
    suitableFor: ['咨询顾问、运营策划与需快速搭建演示文稿的职场人士'],
    advantages: ['专题页与幻灯片结构化产出直观省时'],
    limitations: ['复杂定制排版仍需导出后手动微调', '高峰期生成多页幻灯片等待时间较长'],
    platforms: 'Web（genspark.ai）',
    accountNotes: '提供基础免费额度，高频使用 Super Agent 需订阅对应套餐。',
    apiSupport: '主要面向 Web 端整合工作流',
    networkNeeds: '需要稳定海外节点加载生成的动态预览与图片资源，避免因断流导致多页幻灯片生成状态丢失。',
    commonIssues: ['生成过程中预览图或外部引用资源加载超时'],
    relatedWiki: [
      { label: '主流 AI 工具全景指南', link: '/ai/overview/' }
    ],
    relatedClients: [
      { label: 'DevTools 排查加载超时', link: '/wiki/performance/devtools-bottleneck/' }
    ],
    faq: [
      { q: 'Genspark 与 Perplexity 定位有什么不同？', a: 'Perplexity 更侧重问答式精准搜索与引文；Genspark 侧重直接产出完整的专题网页（Sparkpage）、幻灯片与多 Agent 执行结果。' }
    ],
    sources: ['Genspark 官方网站'],
    updatedAt: '2026-12-18'
  },

  // ==================== B. AI 编程与开发 (11) ====================
  {
    id: 'claude-code',
    slug: 'claude-code',
    name: 'Claude Code',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'Anthropic',
    logo: '/logos/ai/claude-code.svg',
    logoStatus: 'verified',
    logoSource: 'Anthropic Claude Code 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'C',
    officialUrl: 'https://docs.anthropic.com/en/docs/claude-code/overview',
    status: '正常运营（CLI / IDE 扩展）',
    positioning: '运行在终端中的官方自主编程智能体，直接读写本地代码库、执行测试与提交修改',
    description: 'Claude Code 是 Anthropic 官方推出的终端编程代理工具（CLI），无需切换 IDE 即可理解整个 Git 仓库结构、跨文件重构并运行本地构建命令。由于它属于终端命令行进程，**系统 HTTP 代理经常无法自动接管它，是最常需要开启 TUN 模式或配置终端环境变量的工具之一**。',
    features: ['全仓库上下文检索与多文件联动编辑', '终端内直接执行测试、Lint 与构建并自修复', '支持 Claude Pro/Max 订阅授权或 API 按量计费'],
    useCases: ['中大型代码库跨文件重构', '自动化定位测试报错并连续修复', '大型项目代码架构梳理'],
    suitableFor: ['熟悉终端与 Git 工作流的全栈及后端工程师'],
    advantages: ['对长链条工程任务完成度极高，与底层命令行深度融合'],
    limitations: ['单次复杂多步任务 Token 消耗大', '受 Anthropic 严格地区与账号风控限制'],
    platforms: 'macOS / Linux / Windows (WSL/PowerShell) 终端 CLI、VS Code / JetBrains 插件',
    accountNotes: '注意区分 OAuth 订阅登录与 `ANTHROPIC_API_KEY` 计费；切忌高频更换不同国家节点以免触发账号风控。',
    apiSupport: '原生对接 Anthropic API、Amazon Bedrock 与 Google Vertex AI',
    networkNeeds: '必须保证命令行终端流量走固定地区稳定代理（推荐开启客户端 **TUN 模式** 或明确设置 `HTTPS_PROXY`），且需支撑长时间连续 API 请求不断连。',
    commonIssues: ['浏览器能上 Claude，终端运行 `claude` 却直接超时（命令行未走系统代理）', '长重构执行到一半报 `ECONNRESET` 或 `429`（网络断流或触发速率上限）'],
    relatedWiki: [
      { label: 'AI 编程工具完整指南', link: '/ai/coding-tools/' },
      { label: 'TUN 虚拟网卡工作原理', link: '/wiki/clients/tun-mode-principles/' }
    ],
    relatedClients: [
      { label: 'Clash Verge Rev 工作原理', link: '/wiki/clients/clash-verge-principles/' },
      { label: 'AI 工具连接异常排查', link: '/ai/troubleshooting/' }
    ],
    faq: [
      { q: '为什么网页端 Claude 正常，终端里的 Claude Code 一直连不上？', a: '绝大多数终端 CLI 不自动读取 Windows/macOS 的“系统代理”。开启 Clash Verge Rev 的 TUN 模式，或在终端配置 `HTTP_PROXY` / `HTTPS_PROXY` 即可解决。' }
    ],
    sources: ['Anthropic Claude Code 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'openai-codex',
    slug: 'openai-codex',
    name: 'OpenAI Codex',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'OpenAI',
    logo: '/logos/ai/openai-codex.svg',
    logoStatus: 'verified',
    logoSource: 'OpenAI Codex 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'O',
    officialUrl: 'https://openai.com/codex/',
    status: '正常运营（Codex CLI 开源终端 & ChatGPT 云端编程代理）',
    positioning: 'OpenAI 官方终端编程代理（Codex CLI）与云端异步代码沙箱体系',
    description: '现代 OpenAI Codex 包含两大形态：一是开源本地终端 Agent（Codex CLI），二是集成在 ChatGPT 中的云端编程沙箱任务系统（连接 GitHub 仓库在云端并发改代码提 PR）。旧版 `code-davinci` API 已退役，当前核心为新版 Codex CLI 与云端代理。',
    features: ['本地终端读写文件与执行命令（Codex CLI）', 'ChatGPT 内云端独立容器并行处理多任务', '支持 ChatGPT 账号登录或 OpenAI API Key'],
    useCases: ['本地终端自动化脚本与代码修复', '云端后台批量修 Bug 并自动生成 PR'],
    suitableFor: ['OpenAI 生态开发者与 GitHub 协作团队'],
    advantages: ['同时兼顾本地 CLI 实时控制与云端并行沙箱'],
    limitations: ['云端版需授权连接 GitHub 仓库', '本地 CLI 同样依赖终端代理环境'],
    platforms: 'CLI（macOS / Linux / Windows）、ChatGPT Web（云端沙箱）',
    accountNotes: 'Plus/Pro 用户可使用云端及绑定 CLI；API 模式按 OpenAI Platform 独立余额扣费。',
    apiSupport: '底层基于 OpenAI Responses / Chat Completions API',
    networkNeeds: '本地运行 Codex CLI 需开启 TUN 模式或终端代理环境变量，保持固定非受限地区出口，避免频繁断连。',
    commonIssues: ['CLI 授权 OAuth 回调本地端口超时', '终端提示连接 `api.openai.com` 失败'],
    relatedWiki: [
      { label: 'AI 编程工具完整指南', link: '/ai/coding-tools/' },
      { label: 'AI API 与网页使用区别', link: '/ai/api/' }
    ],
    relatedClients: [
      { label: 'TUN 虚拟网卡接管终端', link: '/wiki/clients/tun-mode-principles/' }
    ],
    faq: [
      { q: '现在的 OpenAI Codex 是已经停掉的那个旧模型吗？', a: '不是。早期 `code-davinci` 模型已退役，目前 OpenAI Codex 指的是开源本地 Codex CLI 与 ChatGPT 内的云端软件工程代理。' }
    ],
    sources: ['OpenAI Codex 官方发布与 GitHub 开源仓库'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'gemini-cli',
    slug: 'gemini-cli',
    name: 'Gemini CLI',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'Google',
    logo: '/logos/ai/gemini-cli.svg',
    logoStatus: 'verified',
    logoSource: 'Google Gemini 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'G',
    officialUrl: 'https://github.com/google-gemini/gemini-cli',
    status: '正常运营（开源终端 CLI）',
    positioning: 'Google 官方开源终端 AI Agent，结合百万级上下文窗口与慷慨免费额度',
    description: 'Gemini CLI 是 Google 开源的命令行智能体工具，支持使用个人 Google 账号登录获取较高免费每日请求配额，也可接入 Gemini API Key，适合在终端里快速分析大仓库或执行自动化工具链（MCP）。',
    features: ['开源可审计，原生支持 MCP 外部工具扩展', '个人 Google 账号登录享有高免费调用额度', '超长上下文一次性读取大型代码库'],
    useCases: ['零 API 预算起步体验终端 AI 编程', '大仓库全局检索与文档生成'],
    suitableFor: ['个人开发者、开源贡献者与终端重度用户'],
    advantages: ['开源免费且个人账号免费配额门槛极低'],
    limitations: ['连续复杂编辑的精准度有时略逊于顶级闭源付费编程代理'],
    platforms: 'Node.js 跨平台 CLI（Windows / macOS / Linux）',
    accountNotes: '注意使用非受限地区的 Google 账号，且避免在受限出口（如香港 IP）下调用。',
    apiSupport: '支持 Google 登录 OAuth 与 Gemini API / Vertex AI',
    networkNeeds: '需要配置终端代理或开启 **TUN 模式**，确保向 Google OAuth 与 `generativelanguage.googleapis.com` 发起的请求走受支持地区节点。',
    commonIssues: ['OAuth 浏览器登录成功但终端一直等待或报错地区不支持', 'Node.js 默认不走 Windows 系统代理导致直接超时'],
    relatedWiki: [
      { label: 'AI 编程工具完整指南', link: '/ai/coding-tools/' },
      { label: 'Gemini 生态与地区限制说明', link: '/ai/gemini/' }
    ],
    relatedClients: [
      { label: 'TUN 虚拟网卡原理', link: '/wiki/clients/tun-mode-principles/' }
    ],
    faq: [
      { q: 'Node.js 命令行运行 Gemini CLI 为什么开了 Clash 系统代理还是报超时？', a: 'Node.js 原生 `fetch` 默认不读取系统代理设置，需开启 TUN 模式或设置 `HTTPS_PROXY` 环境变量。' }
    ],
    sources: ['Google Gemini CLI 官方 GitHub 仓库'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'cursor',
    slug: 'cursor',
    name: 'Cursor',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'Anysphere',
    logo: '/logos/ai/cursor.svg',
    logoStatus: 'verified',
    logoSource: 'Cursor 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'C',
    officialUrl: 'https://www.cursor.com/',
    status: '正常运营（Windows / macOS / Linux IDE）',
    positioning: '主流 AI 原生代码编辑器，以 Tab 预测补全与 Composer/Agent 多文件协作著称',
    description: 'Cursor 基于 VS Code 深度改造，将代码库向量索引、多模型切换与 Agent 模式集成在桌面 IDE 中。在使用网络侧，Cursor 同时依赖稳定的长连接以及后台代码库索引上传，若遇到索引卡住或 HTTP/2 代理兼容报错，常需核查网络模式或关闭 HTTP/2 强制选项。',
    features: ['Cursor Tab 跨行代码预测补全', 'Agent 模式自主改写文件并跑终端', '本地项目自动索引（Codebase Indexing）'],
    useCases: ['日常全栈项目开发与重构', '快速将需求文档落地为可运行工程'],
    suitableFor: ['职业程序员、独立开发者与技术创业者'],
    advantages: ['Tab 补全与上下文感知体验成熟，插件无缝兼容 VS Code'],
    limitations: ['快速请求配额用尽后会降速或按用量计费', '重度依赖稳定低抖动网络'],
    platforms: 'Windows / macOS / Linux 桌面端',
    accountNotes: 'Pro 订阅包含月度快速调用额度；支持自带 API Key（BYOK）但部分专属功能（如 Tab）仍依赖官方订阅。',
    apiSupport: '支持在设置中接入自定义 OpenAI / Anthropic / Gemini API Key',
    networkNeeds: '需要低抖动、不频繁断流的代理通道；在部分代理环境下，如果遇到 `Connection failed` 或 `HTTP/2` 报错，可在 Cursor 设置中切换 HTTP/1.1 兼容模式并开启 TUN 模式。',
    commonIssues: ['代码库索引（Indexing）一直停在某百分比不动（高丢包或单文件过大）', 'Agent 对话报 `Connection failed`（代理端口未接管 Electron/HTTP2 流量）'],
    relatedWiki: [
      { label: 'AI 编程工具完整指南', link: '/ai/coding-tools/' },
      { label: 'AI 编程助手工作区与连接排查', link: '/ai/coding/' }
    ],
    relatedClients: [
      { label: 'TUN 虚拟网卡工作原理', link: '/wiki/clients/tun-mode-principles/' },
      { label: 'HTTP/1.1 与 HTTP/2 差异', link: '/wiki/network/http-versions/' }
    ],
    faq: [
      { q: '为什么 Cursor 的对话能用，但代码索引一直转圈失败？', a: '除了检查 `.cursorignore` 是否把 `node_modules` 或大体积静态资源放进索引外，晚高峰高丢包也容易导致批量向量上传中断。' }
    ],
    sources: ['Cursor 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'windsurf',
    slug: 'windsurf',
    name: 'Windsurf',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'Codeium / Windsurf',
    logo: '/logos/ai/windsurf.svg',
    logoStatus: 'verified',
    logoSource: 'Windsurf 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'W',
    officialUrl: 'https://windsurf.com/',
    status: '正常运营（Windows / macOS / Linux IDE）',
    positioning: '注重 Cascade 深度上下文协同与自动流式感知的 AI 原生 IDE',
    description: 'Windsurf（原 Codeium 团队打造）围绕 Cascade 引擎提供深度的代码编辑、终端协同与实时状态感知，支持多模型调度，与 Cursor 构成桌面 AI IDE 的直接竞争。',
    features: ['Cascade 跨文件协同推理与命令执行', 'Supercomplete 意图预测补全', '本地实时预览与网页交互调试'],
    useCases: ['前后端联动开发与自动修复报错', '替代传统编辑器提升编码速度'],
    suitableFor: ['追求流畅上下文同步的开发者'],
    advantages: ['对编辑器当前光标、终端输出与编辑历史的实时状态感知较好'],
    limitations: ['与 Cursor 类似，需持续联网并受月度积分/配额限制'],
    platforms: 'Windows / macOS / Linux 桌面端（同时提供 Codeium/Windsurf 插件）',
    accountNotes: '按月度 Prompt/Flow Credits 计费。',
    apiSupport: '由官方云端统一托管模型调度',
    networkNeeds: '桌面端需配合系统代理或 TUN 模式稳定连接官方云端推理服务，避免高抖动造成流式中断。',
    commonIssues: ['Cascade 长对话中途断开连接', '插件市场或登录回调超时'],
    relatedWiki: [
      { label: 'AI 编程工具完整指南', link: '/ai/coding-tools/' },
      { label: 'AI 编程助手排查', link: '/ai/coding/' }
    ],
    relatedClients: [
      { label: 'Clash Verge Rev 工作原理', link: '/wiki/clients/clash-verge-principles/' }
    ],
    faq: [
      { q: 'Windsurf 和以前的 Codeium 插件是什么关系？', a: 'Windsurf 由 Codeium 团队推出，已作为主力 AI IDE 品牌独立演进，同时保留对主流编辑器的插件支持。' }
    ],
    sources: ['Windsurf 官方网站与文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'github-copilot',
    slug: 'github-copilot',
    name: 'GitHub Copilot',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'GitHub (Microsoft)',
    logo: '/logos/ai/github-copilot.svg',
    logoStatus: 'verified',
    logoSource: 'GitHub Copilot 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'C',
    officialUrl: 'https://github.com/features/copilot',
    status: '正常运营（VS Code / JetBrains / GitHub Web）',
    positioning: '原生深度集成于 VS Code、JetBrains 与 GitHub 生态的企业级编程助手',
    description: 'GitHub Copilot 依托微软与 GitHub 生态，提供行内自动补全、Copilot Chat、多模型选择以及 GitHub PR 自动审查与 Coding Agent。对企业合规要求严格、且本身重度使用 VS Code / JetBrains 的团队极为友好。',
    features: ['极低延迟的行内代码补全', '支持在面板内切换 Claude、GPT 与 Gemini 等模型', 'GitHub PR 自动摘要与 Coding Agent'],
    useCases: ['企业规范环境下的日常辅助编码', 'GitHub 仓库内自动化修 Issue 与代码审查'],
    suitableFor: ['VS Code / JetBrains 用户、高校学生认证用户及企业研发团队'],
    advantages: ['对 GitHub 学生包与企业账单极其友好，IDE 原生集成度最高'],
    limitations: ['部分高级模型的月度高级请求次数有配额上限'],
    platforms: 'VS Code、Visual Studio、JetBrains 系列、Xcode、GitHub.com',
    accountNotes: '提供免费基础版（有限额度）、Pro、Pro+ 及学生免费认证。',
    apiSupport: '通过 GitHub Models 与扩展体系提供集成能力',
    networkNeeds: '需要稳定连接 `github.com` 与 `api.githubcopilot.com`；国内直连 GitHub 常出现间歇性 TLS 重置，建议开启稳定规则分流或 TUN 模式。',
    commonIssues: ['右下角 Copilot 图标一直转圈或提示 `unable to verify first certificate`（企业代理证书或代理规则冲突）', '行内补全延迟极高（节点往返 RTT 过高）'],
    relatedWiki: [
      { label: 'HTTPS 证书与加密校验', link: '/wiki/security/https-certificates/' },
      { label: 'AI 编程助手排查', link: '/ai/coding/' }
    ],
    relatedClients: [
      { label: 'TUN 虚拟网卡工作原理', link: '/wiki/clients/tun-mode-principles/' }
    ],
    faq: [
      { q: '为什么 GitHub 网页打得开，VS Code 里的 Copilot 却报网络超时？', a: 'VS Code 扩展宿主有时未正确继承系统代理，或 `githubcopilot.com` 域名未纳入规则列表，检查 VS Code `http.proxy` 设置或开启 TUN 即可。' }
    ],
    sources: ['GitHub Copilot 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'antigravity',
    slug: 'antigravity',
    name: 'Antigravity',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'Google DeepMind',
    logo: '/logos/ai/antigravity.svg',
    logoStatus: 'verified',
    logoSource: 'Antigravity 官方标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'A',
    officialUrl: 'https://antigravity.google/',
    status: '正常运营（Agentic AI IDE & 开发工作台）',
    positioning: '面向自主软件工程的 Agentic 开发平台，整合终端、浏览器与多步任务协同',
    description: 'Antigravity 是由 Google DeepMind 打造的智能体编程与开发平台，支持多子代理协作、本地工作区代码修改、终端命令执行与内置浏览器自动验收，适合处理需要端到端规划、编码与测试验证的复杂工程任务。',
    features: ['自主多步工程规划与代码实施', '内置终端执行、测试验证与浏览器可视化调试', '支持插件、自定义技能（Skills）与 MCP 工具扩展'],
    useCases: ['复杂全栈工程重构与自动化搭建', '需要结合浏览器 UI 实测的端到端开发'],
    suitableFor: ['希望通过高自主度 Agent 加速全流程交付的开发者'],
    advantages: ['将代码编辑、命令行运行与浏览器视觉验证整合为闭环工作流'],
    limitations: ['底层依赖云端大模型推理配额与稳定的网络连接'],
    platforms: '桌面端开发工作台与 CLI',
    accountNotes: '登录 Google 账号体系并遵循对应地区与配额规则。',
    apiSupport: '支持通过 MCP Server 扩展连接外部工具与文档检索',
    networkNeeds: '需要稳定连接 Google AI 服务与开发资源仓库，桌面端与后台语言服务器建议在客户端开启 **TUN 模式** 保证终端工具链与浏览器组件顺畅通信。',
    commonIssues: ['本地工具执行正常但远程模型请求断流（晚高峰网络丢包或未接管后台进程）', '部分受限地区节点无法正常登录鉴权'],
    relatedWiki: [
      { label: 'AI 编程工具完整指南', link: '/ai/coding-tools/' },
      { label: 'TUN 虚拟网卡工作原理', link: '/wiki/clients/tun-mode-principles/' }
    ],
    relatedClients: [
      { label: 'Clash Verge Rev 工作原理', link: '/wiki/clients/clash-verge-principles/' },
      { label: 'AI 工具连接异常排查', link: '/ai/troubleshooting/' }
    ],
    faq: [
      { q: '使用 Antigravity 时为什么建议开启 TUN 模式？', a: '因为 Agent 工作流会同时调用桌面 UI、终端命令、包管理器与内置浏览器，TUN 模式能在网络层统一接管这些子进程，避免遗漏。' }
    ],
    sources: ['Google Antigravity 官方资料'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'cline',
    slug: 'cline',
    name: 'Cline',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'Cline Bot Inc.（开源社区）',
    logo: '/logos/ai/cline.svg',
    logoStatus: 'verified',
    logoSource: 'Cline 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'C',
    officialUrl: 'https://cline.bot/',
    status: '正常运营（VS Code / JetBrains 开源扩展）',
    positioning: '透明可控的开源自主编程插件，支持自带任意 API 与逐步审批文件/终端操作',
    description: 'Cline 是一款完全开源的编辑器扩展，不绑定特定订阅，允许开发者自由接入 Anthropic、OpenAI、DeepSeek、OpenRouter 或本地 Ollama 模型，每一步改文件或执行终端命令均可由用户审阅批准。',
    features: ['开源免费扩展，自带 API Key（BYOK）完全透明计费', '支持 Plan（规划）与 Act（执行）双模式', '内置无头浏览器操作与 MCP 扩展协议'],
    useCases: ['按需充值 API 精确控制花费', '混合搭配 DeepSeek 与 Claude 进行成本优化'],
    suitableFor: ['不想被月付订阅绑定、喜欢精细控制 API 成本与模型选择的开发者'],
    advantages: ['无中间商加价，每次请求消耗多少 Token 实时可见'],
    limitations: ['没有统一月费封顶，复杂长任务如果接入高价 API 账单上升较快'],
    platforms: 'VS Code、Cursor、Windsurf 等扩展兼容编辑器',
    accountNotes: '扩展本身免费，费用直接交给所选 API 提供商。',
    apiSupport: '兼容 Anthropic、OpenAI、Gemini、DeepSeek、OpenRouter、Bedrock、Vertex 等几乎所有接口',
    networkNeeds: '若接入 DeepSeek 等国内 API，应确保对应域名走直连；若接入 Claude/OpenAI/OpenRouter，则需确保编辑器扩展网络走稳定海外代理。',
    commonIssues: ['API 调用返回 `401`/`403`（Key 错填、余额不足或所选出口 IP 被 API 供应商拦截）', '流式响应中断报错'],
    relatedWiki: [
      { label: 'AI API 与网页使用区别', link: '/ai/api/' },
      { label: 'AI 编程助手排查', link: '/ai/coding/' }
    ],
    relatedClients: [
      { label: 'AI 工具连接异常排查', link: '/ai/troubleshooting/' }
    ],
    faq: [
      { q: 'Cline 报 API Request Failed 一定是节点问题吗？', a: '不一定。先看状态码：`401` 是 Key 错误，`402/429` 多为余额或速率上限，只有 `ETIMEDOUT`/`ECONNRESET` 才重点排查网络与代理设置。' }
    ],
    sources: ['Cline 官方文档与 GitHub 仓库'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'roo-code',
    slug: 'roo-code',
    name: 'Roo Code',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'Roo Code（开源社区）',
    logo: '/logos/ai/roo-code.svg',
    logoStatus: 'verified',
    logoSource: 'Roo Code 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'R',
    officialUrl: 'https://roocode.com/',
    status: '正常运营（VS Code 开源扩展）',
    positioning: '从 Cline 分支演化而来的多角色（Architect/Code/Debug）自定义开源编程代理',
    description: 'Roo Code（原 Roo Cline）在保留自带 API 透明架构的基础上，强化了自定义模式（如架构师模式、编码模式、调试模式）和自动审批策略，适合为不同环节分配不同价格的模型。',
    features: ['多角色 Custom Modes 灵活切换不同模型', '支持自动审批安全只读命令', '全开源且支持 MCP 工具调用'],
    useCases: ['用贵模型做架构规划，用低价模型写具体代码与单测'],
    suitableFor: ['注重工程自动化与成本分层的资深插件用户'],
    advantages: ['自定义程度极高，可针对不同工作流微调提示词与权限'],
    limitations: ['配置项较多，新手上手学习成本高于开箱即用的 IDE'],
    platforms: 'VS Code 及其衍生编辑器',
    accountNotes: '开源免费，自带 API Key。',
    apiSupport: '兼容主流云端与本地大模型 API',
    networkNeeds: '与 Cline 一致，按实际配置的 API 端点决定直连或代理路径。',
    commonIssues: ['同时配置多个模型切换时，某海外 API 遇到地区限制而国内 API 正常'],
    relatedWiki: [
      { label: 'AI 编程工具完整指南', link: '/ai/coding-tools/' },
      { label: 'AI API 与网页区别', link: '/ai/api/' }
    ],
    relatedClients: [
      { label: '规则模式与分流', link: '/wiki/rules/' }
    ],
    faq: [
      { q: 'Roo Code 和 Cline 该选哪个？', a: '两者同源且均免费开源：Cline 更简洁稳重；Roo Code 在多角色拆分和细粒度自动化控制上更激进。' }
    ],
    sources: ['Roo Code 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'opencode',
    slug: 'opencode',
    name: 'OpenCode',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'OpenCode（SST 开源团队）',
    logo: '/logos/ai/opencode.svg',
    logoStatus: 'verified',
    logoSource: 'OpenCode 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'O',
    officialUrl: 'https://opencode.ai/',
    status: '正常运营（开源终端 TUI 编程工具）',
    positioning: '注重终端原生美观体验与多模型自由切换的开源 CLI 编程助手',
    description: 'OpenCode 是一个专为终端打造的开源 AI 编程代理（TUI），提供类似现代编辑器的交互体验、LSP 语言服务器集成以及对数十家模型提供商的开箱即用支持。',
    features: ['精致的终端 TUI 交互与实时 Diff 展示', '原生集成 LSP 提升类型报错感知', '支持自带主流 API 或 OAuth 认证'],
    useCases: ['SSH 远程服务器或纯终端环境开发', '偏好轻量化 CLI 的工程师'],
    suitableFor: ['Vim/Neovim 用户与习惯纯键盘终端开发的程序员'],
    advantages: ['开源免费、无供应商锁定、终端响应轻量'],
    limitations: ['纯终端交互对不熟悉命令行的用户不够友好'],
    platforms: 'macOS / Linux / Windows 终端',
    accountNotes: '工具开源免费，模型调用使用自有 API 账号。',
    apiSupport: '支持 Anthropic、OpenAI、Google、DeepSeek、OpenRouter 等',
    networkNeeds: '作为纯终端程序，在连接海外 API 时务必确保终端代理环境变量已生效或开启客户端 **TUN 模式**。',
    commonIssues: ['在远程 SSH 或本地终端启动后拉取模型列表超时'],
    relatedWiki: [
      { label: 'AI 编程工具完整指南', link: '/ai/coding-tools/' },
      { label: 'TUN 虚拟网卡原理', link: '/wiki/clients/tun-mode-principles/' }
    ],
    relatedClients: [
      { label: 'AI 连接异常排查', link: '/ai/troubleshooting/' }
    ],
    faq: [
      { q: 'OpenCode 必须在本地电脑运行吗？', a: '它也可以通过 SSH 在远端 Linux 开发机上运行，此时网络取决于那台远程开发机自身的出网环境。' }
    ],
    sources: ['OpenCode 官方文档与 GitHub'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'aider',
    slug: 'aider',
    name: 'Aider',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    vendor: 'Aider AI（Paul Gauthier 开源）',
    logo: '/logos/ai/aider.png',
    logoStatus: 'verified',
    logoSource: 'Aider 官方网站公开品牌图标（aider.chat 本地化）',
    sealChar: 'A',
    officialUrl: 'https://aider.chat/',
    status: '正常运营（Python 开源 CLI）',
    positioning: '极客口碑极佳的老牌开源 Git 结对编程命令行工具',
    description: 'Aider 是最早一批走红的终端结对编程工具，以清晰的 Repo Map（仓库结构图）机制和自动规范的 Git Commit 工作流著称，Token 控制极为克制透明。',
    features: ['Repo Map 自动提炼大仓库调用图', '每次编辑自动生成清晰 Git Commit 方便回滚', '支持语音编程与网页代码对照'],
    useCases: ['严格需要 Git 版本追踪与精细控制上下文 Token 的开发任务'],
    suitableFor: ['熟悉 Git、Python 环境的资深开发者'],
    advantages: ['非常省 Token、稳定可靠、完全开源可审计'],
    limitations: ['缺少图形化面板，需要自己通过命令行指定关注文件'],
    platforms: 'Python 跨平台 CLI（Windows / macOS / Linux）',
    accountNotes: '开源免费，自带 API Key。',
    apiSupport: '通过 LiteLLM 适配几乎所有主流云端与本地模型',
    networkNeeds: 'Python CLI 环境下若调用海外模型，需要配置终端 `HTTP_PROXY`/`HTTPS_PROXY` 或开启 **TUN 模式**。',
    commonIssues: ['Python `httpx` / `litellm` 报错 SSL 证书校验失败或代理端口未读入'],
    relatedWiki: [
      { label: 'AI 编程工具完整指南', link: '/ai/coding-tools/' },
      { label: 'HTTPS 证书与加密校验', link: '/wiki/security/https-certificates/' }
    ],
    relatedClients: [
      { label: 'TUN 虚拟网卡原理', link: '/wiki/clients/tun-mode-principles/' }
    ],
    faq: [
      { q: '为什么 Aider 在 Windows 下明明开了代理还是连接失败？', a: '请检查是否开启了 TUN 模式，或者是否正确设置了全大写的 `HTTPS_PROXY` 环境变量。' }
    ],
    sources: ['Aider 官方文档'],
    updatedAt: '2026-12-18'
  },

  // ==================== C. AI 图像与视频 (9) ====================
  {
    id: 'midjourney',
    slug: 'midjourney',
    name: 'Midjourney',
    category: 'image-video',
    categoryLabel: 'AI 图像与视频',
    vendor: 'Midjourney, Inc.',
    logo: '/logos/ai/midjourney.svg',
    logoStatus: 'verified',
    logoSource: 'Midjourney 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'M',
    officialUrl: 'https://www.midjourney.com/',
    status: '正常运营（Web 独立创作台 + Discord）',
    positioning: '以审美质感、光影表现力与风格一致性见长的旗舰级 AI 图像生成平台',
    description: 'Midjourney 现已全面开放官方 Web 创作台（`midjourney.com`），不再强制要求通过 Discord 机器人出图，同时保留 Discord 社区互通。在网络层，批量高清图预览与参考图上传会持续消耗较多带宽流量。',
    features: ['官方 Web 可视化参数面板与局部重绘', 'Style Reference / Character Reference 风格与角色一致性控制', '高分辨率放大（Upscale）与批量预览'],
    useCases: ['商业海报、概念艺术与游戏原画灵感', '产品宣传视觉与排版配图'],
    suitableFor: ['设计师、插画师、自媒体视觉创作者'],
    advantages: ['默认出图审美上限高，社区风格词库丰富'],
    limitations: ['无免费试用（需付费订阅），严格精确中文文字排版能力相对弱于 Ideogram'],
    platforms: 'Web（midjourney.com）、Discord 客户端',
    accountNotes: '按月/年订阅不同 Fast GPU 时长，Basic 及以上套餐支持标准商业授权边界。',
    apiSupport: '官方暂未向公众开放标准 REST 出图 API',
    networkNeeds: '需要稳定代理访问 `midjourney.com` 与图片 CDN；如仍通过 Discord 使用，需同时保障 Discord WebSocket 语音/图片通道畅通。',
    commonIssues: ['网页画廊缩略图加载缓慢或裂图（图片 CDN 流量较大且晚高峰节点带宽不足）', '参考图上传失败'],
    relatedWiki: [
      { label: 'AI 图像与视频工具对比', link: '/ai/image-video-guide/' },
      { label: '流量倍率与高清图片消耗', link: '/wiki/protocol/traffic-multiplier/' }
    ],
    relatedClients: [
      { label: 'DevTools 排查资源下载慢', link: '/wiki/performance/devtools-bottleneck/' }
    ],
    faq: [
      { q: '用 Midjourney 看大量高清图，对机场流量消耗大吗？', a: '比纯文本对话大得多。频繁刷 Explore 画廊与批量下载无损大图会消耗可观流量，建议留意套餐余额与节点倍率。' }
    ],
    sources: ['Midjourney 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'dalle',
    slug: 'dalle',
    name: 'DALL·E（ChatGPT 图像生成）',
    category: 'image-video',
    categoryLabel: 'AI 图像与视频',
    vendor: 'OpenAI',
    logo: '/logos/ai/dalle.svg',
    logoStatus: 'verified',
    logoSource: 'OpenAI DALL·E 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'D',
    officialUrl: 'https://openai.com/index/dall-e-3/',
    status: '已演进整合（当前主要由 ChatGPT 原生图像生成 / GPT Image API 承接）',
    positioning: '深度融入对话式修改体验的 OpenAI 图像生成能力（含原 DALL·E 3 与新一代原生图像模型）',
    description: 'OpenAI 已将独立的图像生成演进并深度整合进 ChatGPT 原生多模态图像生成（及 API 侧的 `gpt-image` 与 `dall-e-3` 接口）。用户无需学习复杂参数后缀，直接用自然语言多轮对话即可完成出图与局部修改。',
    features: ['自然语言多轮对话精准改图', '极强的指令理解与复杂场景元素遵循', '支持在图像中生成清晰英文及部分文字'],
    useCases: ['随对话需求快速配图', '用口语指令微调图片细节'],
    suitableFor: ['已经订阅 ChatGPT、追求“零参数学习成本”配图的普通用户'],
    advantages: ['语义理解极其精准，不用背诵复杂画质提示词'],
    limitations: ['独立旧站体验已逐步被 ChatGPT 原生生图替代；内容安全审核较严格'],
    platforms: 'ChatGPT Web/App 内置、OpenAI API',
    accountNotes: '随 ChatGPT 账号配额或 OpenAI API 按张计费。',
    apiSupport: 'OpenAI Images API（支持 `gpt-image-1` 与旧款 `dall-e-3`）',
    networkNeeds: '与 ChatGPT 网页/API 网络要求一致，需保持出口地区稳定。',
    commonIssues: ['图片生成到最后一步显示破损图标（下载图片文件流时连接中断）'],
    relatedWiki: [
      { label: 'ChatGPT 使用与网络指南', link: '/ai/chatgpt/' },
      { label: 'AI 图像与视频工具对比', link: '/ai/image-video-guide/' }
    ],
    relatedClients: [
      { label: 'AI 连接异常排查', link: '/ai/troubleshooting/' }
    ],
    faq: [
      { q: '现在还需要单独找 DALL·E 官网入口吗？', a: '不需要，直接在 ChatGPT 对话框描述画图需求即可调用 OpenAI 最新的原生图像生成模型。' }
    ],
    sources: ['OpenAI 官方帮助文档与 Images API 说明'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'sora',
    slug: 'sora',
    name: 'Sora',
    category: 'image-video',
    categoryLabel: 'AI 图像与视频',
    vendor: 'OpenAI',
    logo: '/logos/ai/sora.svg',
    logoStatus: 'verified',
    logoSource: 'OpenAI Sora 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'S',
    officialUrl: 'https://sora.com/',
    status: '正常运营（Web / iOS 等，部分地区受限）',
    positioning: 'OpenAI 推出的文生视频、图生视频与分镜故事板（Storyboard）创作平台',
    description: 'Sora（`sora.com`）将文本、图片甚至现有视频片段转化为高连贯性视频，并提供 Remix、Re-cut 与 Storyboard 等精细时间轴控制功能。视频生成属于重资产任务：**上传参考素材、轮询渲染状态、在线预览高清 MP4 与下载成片都会带来远高于文字聊天的数据吞吐量**。',
    features: ['文生视频、图生视频与视频延展（Extend）', 'Storyboard 分镜时间轴精确编排', 'Loop 循环与 Blend 镜头融合'],
    useCases: ['创意短片分镜预演', '社媒概念短视频生成'],
    suitableFor: ['影视前期分镜师、广告创意人与 AI 视频探索者'],
    advantages: ['物理规律模拟与时间轴分镜工具完整'],
    limitations: ['开放地区较部分文字服务更窄，生成排队与算力消耗门槛高'],
    platforms: 'Web（sora.com）、特定地区移动端 App',
    accountNotes: '集成在 ChatGPT Plus / Pro 等付费体系中，高分辨率无水印与并发数受套餐档位限制。',
    apiSupport: '开放状态随 OpenAI 平台迭代更新，以官方控制台为准',
    networkNeeds: '必须使用 Sora 官方支持地区的稳定高速节点（如美国等），且节点下行带宽要足够支撑高清 MP4 预览与下载，同时留意套餐总流量额度。',
    commonIssues: ['提示“Sora is not available in your country”（出口 IP 所在国不在 Sora 开放名单中，例如部分欧洲或受限地区）', '视频列表预览卡顿缓冲'],
    relatedWiki: [
      { label: 'AI 图像与视频工具对比', link: '/ai/image-video-guide/' },
      { label: '晚高峰拥堵与带宽排查', link: '/wiki/performance/evening-congestion/' }
    ],
    relatedClients: [
      { label: '流量倍率与大文件损耗', link: '/wiki/protocol/traffic-multiplier/' }
    ],
    faq: [
      { q: '为什么我的节点能上 ChatGPT，打开 Sora 却提示地区不可用？', a: 'Sora 的地区开放清单通常比 ChatGPT 更严格，需切换至美国等明确开放 Sora 的节点出口。' }
    ],
    sources: ['OpenAI Sora 帮助中心'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'ideogram',
    slug: 'ideogram',
    name: 'Ideogram',
    category: 'image-video',
    categoryLabel: 'AI 图像与视频',
    vendor: 'Ideogram AI',
    logo: '/logos/ai/ideogram.svg',
    logoStatus: 'verified',
    logoSource: 'Ideogram 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'I',
    officialUrl: 'https://ideogram.ai/',
    status: '正常运营（Web / iOS / API）',
    positioning: '以海报排版与图片内精准英文/艺术字渲染能力闻名的图像生成平台',
    description: 'Ideogram 长期在“图内文字拼写准确率”与平面海报排版方面表现突出，支持 Canvas 画布局部编辑与色板锁定，非常适合需要直接出带文字的海报、T恤印花或封面配图。',
    features: ['高准确率的图内英文排版与字体设计', 'Color Palette 品牌色板约束', 'Magic Prompt 自动润色'],
    useCases: ['活动海报、书籍封面、Logo 草图与社媒横幅'],
    suitableFor: ['运营美工、平面设计师与电商从业者'],
    advantages: ['文字渲染准确率极高，免费账号也有基础生成积分'],
    limitations: ['复杂中文汉字的原生直接渲染依然存在笔画变形可能'],
    platforms: 'Web（ideogram.ai）、iOS App',
    accountNotes: '免费用户生成图默认公开可见，隐私出图需订阅付费套餐。',
    apiSupport: '提供 Ideogram API，按生成分辨率与质量分级计费',
    networkNeeds: '需要稳定访问海外网页与图像预览 CDN。',
    commonIssues: ['Canvas 画布加载大图时响应偏慢'],
    relatedWiki: [
      { label: 'AI 图像与视频工具对比', link: '/ai/image-video-guide/' }
    ],
    relatedClients: [
      { label: 'DevTools 定位图片加载', link: '/wiki/performance/devtools-bottleneck/' }
    ],
    faq: [
      { q: 'Ideogram 和 Midjourney 怎么搭配？', a: '需要纯艺术质感与人物光影选 Midjourney；需要海报大字排版和精准英文标语选 Ideogram。' }
    ],
    sources: ['Ideogram 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'krea',
    slug: 'krea',
    name: 'Krea',
    category: 'image-video',
    categoryLabel: 'AI 图像与视频',
    vendor: 'Krea AI',
    logo: '/logos/ai/krea.svg',
    logoStatus: 'verified',
    logoSource: 'Krea 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'K',
    officialUrl: 'https://www.krea.ai/',
    status: '正常运营（Web 实时画布 & 视频/增强平台）',
    positioning: '主打实时交互画布（Realtime Canvas）与图像高清放大的创意平台',
    description: 'Krea 以“一边在左边画色块/涂鸦，右边毫秒级实时出图”闻名，并整合了图像清晰度增强（Upscaler）、多模型视频生成与风格训练工作流。由于实时画布依赖高频 WebSocket/WebRTC 数据推送，**它对网络延迟与抖动极为敏感**。',
    features: ['实时涂鸦转高清画面（Realtime Generation）', 'AI 皮肤与材质细节无损放大', '多模型视频与 LoRA 风格训练集成'],
    useCases: ['实时构图探索与快速方案迭代', '低分辨率模糊废片高清修复'],
    suitableFor: ['建筑/工业设计师、视觉艺术家与电商修图师'],
    advantages: ['实时交互反馈极快，大幅缩短“抽卡等待”时间'],
    limitations: ['高质量放大与视频消耗算力点数较快'],
    platforms: 'Web（krea.ai）',
    accountNotes: '按算力点数消耗，实时画布每拖动一次都会触发后台渲染帧推送。',
    apiSupport: '主要通过 Web 工作台提供服务',
    networkNeeds: '实时画布依赖高频长连接与图片帧流传输，**尽量选择低延迟、低抖动的近距离节点（如港/日/新）**，避免高丢包环境。',
    commonIssues: ['拖动左侧画笔后右侧画面半天不动或断线提示（WebSocket 丢包或晚高峰抖动）'],
    relatedWiki: [
      { label: 'AI 工具长连接与 WebSocket 原理', link: '/ai/network/' },
      { label: '网络抖动对实时交互的影响', link: '/wiki/performance/network-jitter/' }
    ],
    relatedClients: [
      { label: '节点抖动与丢包排查', link: '/wiki/performance/packet-loss/' }
    ],
    faq: [
      { q: '为什么 Krea 实时画布感觉一卡一卡的？', a: '每次鼠标移动都要把画布变化传到海外 GPU 推理并把结果帧传回，对网络 RTT 与抖动要求远高于普通文生图。' }
    ],
    sources: ['Krea AI 官方网站'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'runway',
    slug: 'runway',
    name: 'Runway',
    category: 'image-video',
    categoryLabel: 'AI 图像与视频',
    vendor: 'Runway AI',
    logo: '/logos/ai/runway.svg',
    logoStatus: 'verified',
    logoSource: 'Runway 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'R',
    officialUrl: 'https://runwayml.com/',
    status: '正常运营（Web / iOS / API）',
    positioning: '面向影视后期与专业创作者的 AI 视频生成（Gen-3/Gen-4 系列）与剪辑套件',
    description: 'Runway 是最早商业化落地的 AI 视频平台之一，提供专业运镜控制（Camera Control）、运动笔刷、绿幕抠像与视频风格重绘，支持浏览器端在线剪辑与团队资产管理。',
    features: ['高精度运镜控制与关键帧首尾帧插值', '运动笔刷（Motion Brush）局部指定运动轨迹', '视频去背、对口型与在线非线性剪辑'],
    useCases: ['广告片特效片段生成', '静态产品图转动态展示视频'],
    suitableFor: ['视频剪辑师、广告制作团队与视觉设计师'],
    advantages: ['可控参数丰富，商业影视工作流集成成熟'],
    limitations: ['生成高规格视频积分消耗很快，大体积素材上传对上行网速有要求'],
    platforms: 'Web（app.runwayml.com）、iOS App',
    accountNotes: '各档位每月发放固定 Credits；Unlimited 套餐存在“Relaxed 慢速队列”机制。',
    apiSupport: '提供官方 Runway Developer API（docs.dev.runwayml.com）',
    networkNeeds: '上传高码率视频素材与下载无水印成片需要稳定的上下行代理带宽；建议使用高速稳定节点，防止大文件上传中途超时重传。',
    commonIssues: ['本地 MP4 参考视频上传进度条卡在 99%（上行链路超时或节点切换导致会话变更）'],
    relatedWiki: [
      { label: 'AI 图像与视频工具对比', link: '/ai/image-video-guide/' },
      { label: 'AI 连接异常排查', link: '/ai/troubleshooting/' }
    ],
    relatedClients: [
      { label: '网络丢包排查', link: '/wiki/performance/packet-loss/' }
    ],
    faq: [
      { q: '上传参考视频到 Runway 总是失败怎么办？', a: '先压缩参考视频体积至官方建议范围，并确保上传过程中客户端策略组不要自动切换节点。' }
    ],
    sources: ['Runway 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'kling',
    slug: 'kling',
    name: 'Kling（可灵）',
    category: 'image-video',
    categoryLabel: 'AI 图像与视频',
    vendor: '快手（Kuaishou）',
    logo: '/logos/ai/kling.svg',
    logoStatus: 'verified',
    logoSource: 'Kling 可灵官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'K',
    officialUrl: 'https://klingai.kuaishou.com/',
    status: '正常运营（国内可灵 `klingai.kuaishou.com` & 国际版 `klingai.com`）',
    positioning: '支持长时间高清生成、复杂物理运动与人物动作一致性的国产主力视频模型',
    description: '可灵（Kling）由快手大模型团队研发，在人物表情自然度、复杂大幅度肢体运动以及对中文提示词的原生理解上表现出色。**注意区分国内版与国际版入口**：国内版可直连高速访问，国际版面向海外账号。',
    features: ['文生视频与首尾帧可控生成', 'AI 模特虚拟试穿与动作迁移', '对口型与音效同步生成'],
    useCases: ['电商产品动态演示与短视频创作', '中文分镜脚本直接转视频'],
    suitableFor: ['电商卖家、短视频创作者与国内视觉团队'],
    advantages: ['国内版无需跨境代理，直连上传下载极快；中文语义理解强'],
    limitations: ['免费排队队列在高峰期耗时较长，高频商用需购买会员灵感值'],
    platforms: '国内 Web（klingai.kuaishou.com）/ App、国际 Web（klingai.com）',
    accountNotes: '国内版与国际版账号体系与会员资产彼此独立。',
    apiSupport: '提供可灵开放平台企业/开发者 API',
    networkNeeds: '使用**国内版可灵时，务必保持直连（DIRECT）**以充分发挥本地宽带满速上传下载优势；仅访问国际版 `klingai.com` 时才走代理。',
    commonIssues: ['开着全局代理用国内可灵导致视频下载极慢且白白扣光机场流量'],
    relatedWiki: [
      { label: 'DeepSeek 与国产 AI 使用指南', link: '/ai/deepseek-domestic/' },
      { label: 'AI 图像与视频工具对比', link: '/ai/image-video-guide/' }
    ],
    relatedClients: [
      { label: '规则模式与直连分流', link: '/wiki/rules/' }
    ],
    faq: [
      { q: '用可灵 AI 生成视频需要开机场吗？', a: '使用国内版（`klingai.kuaishou.com`）完全不需要，请确保规则模式将其设为直连。' }
    ],
    sources: ['可灵 AI 官方网站'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'pika',
    slug: 'pika',
    name: 'Pika',
    category: 'image-video',
    categoryLabel: 'AI 图像与视频',
    vendor: 'Pika Labs',
    logo: '/logos/ai/pika.svg',
    logoStatus: 'verified',
    logoSource: 'Pika 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'P',
    officialUrl: 'https://pika.art/',
    status: '正常运营（Web / iOS App）',
    positioning: '注重创意特效（Pikaffects）、局部修改与轻量化短片创作的 AI 视频平台',
    description: 'Pika 以轻松好玩的创意特效（如挤压、融化、爆炸等 Pikaffects）、局部区域重绘与角色表情控制走红，操作门槛比专业影视工具更低，适合快速制作社交媒体的吸睛短视频。',
    features: ['Pikaffects 创意物理特效模板', 'Scene Ingredients 多元素同框融合', '音效同步与口型匹配'],
    useCases: ['社交媒体趣味短视频与创意广告特效'],
    suitableFor: ['社媒运营、短视频自媒体与创意爱好者'],
    advantages: ['上手极快，特效玩法丰富有趣'],
    limitations: ['写实长镜头电影级连贯性不如 Sora 或专业工作流工具'],
    platforms: 'Web（pika.art）、iOS App',
    accountNotes: '提供基础免费积分体验，高画质无水印导出需订阅付费档位。',
    apiSupport: '主要通过 Web 与 App 提供服务',
    networkNeeds: '需稳定访问海外代理以加载网页预览视频与上传素材图。',
    commonIssues: ['预览视频列表同时自动播放占用较多代理下行带宽'],
    relatedWiki: [
      { label: 'AI 图像与视频工具对比', link: '/ai/image-video-guide/' }
    ],
    relatedClients: [
      { label: '套餐流量核算指南', link: '/guides/traffic/' }
    ],
    faq: [
      { q: 'Pika 网页版一打开就加载很多视频流，很费流量吗？', a: '是的，瀑布流首页会预加载多个短片预览，如果流量套餐较紧，建议生成后及时下载到本地查看并关闭多余标签页。' }
    ],
    sources: ['Pika 官方网站'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'novelai',
    slug: 'novelai',
    name: 'NovelAI',
    category: 'image-video',
    categoryLabel: 'AI 图像与视频',
    vendor: 'Anlatan',
    logo: '/logos/ai/novelai.svg',
    logoStatus: 'verified',
    logoSource: 'NovelAI 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'N',
    officialUrl: 'https://novelai.net/',
    status: '正常运营（Web）',
    positioning: '专注日系二次元动漫插画生成与交互式小说创作的垂直平台',
    description: 'NovelAI 长期深耕日系动漫（Anime）画风与小说续写，对 Danbooru 标签体系支持极好，配合精确的 Vibe Transfer 与角色特征控制，是二次元同人及游戏立绘圈层的常用工具。',
    features: ['高度精准的动漫标签（Tags）与权重语法控制', 'Vibe Transfer 画风/构图迁移', '长篇交互式英文小说续写引擎'],
    useCases: ['二次元角色设定草图与同人插画', '英文互动小说创作'],
    suitableFor: ['二次元插画师、游戏美术策划与文字创作者'],
    advantages: ['动漫风格稳定性与标签响应极高，Opus 档位标准尺寸无限出图'],
    limitations: ['写实摄影与商业平面排版不是其强项；无官方原生中文界面'],
    platforms: 'Web（novelai.net）',
    accountNotes: '按月消耗 Anlas 点数，Opus 最高档位在常规分辨率下免扣点。',
    apiSupport: '提供官方认证账号 API 调用文档（需遵循其服务条款）',
    networkNeeds: '需要稳定海外连接，频繁批量生成 PNG 原图时建议选择带宽充足且延迟稳定的节点。',
    commonIssues: ['连续高速点击生成时偶发 `429` 或图片下载不完整'],
    relatedWiki: [
      { label: 'AI 图像与视频工具对比', link: '/ai/image-video-guide/' }
    ],
    relatedClients: [
      { label: '网络丢包排查', link: '/wiki/performance/packet-loss/' }
    ],
    faq: [
      { q: 'NovelAI 生成的 PNG 图片体积大吗？', a: '单张高清无损 PNG 通常在 1MB–4MB 之间，高频批量抽卡也会明显消耗套餐流量。' }
    ],
    sources: ['NovelAI 官方文档'],
    updatedAt: '2026-12-18'
  },

  // ==================== D. AI 音频与效率 (5) ====================
  {
    id: 'suno',
    slug: 'suno',
    name: 'Suno',
    category: 'audio-efficiency',
    categoryLabel: 'AI 音频与效率',
    vendor: 'Suno, Inc.',
    logo: '/logos/ai/suno.svg',
    logoStatus: 'verified',
    logoSource: 'Suno 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'S',
    officialUrl: 'https://suno.com/',
    status: '正常运营（Web / iOS / Android）',
    positioning: '输入歌词或风格描述即可生成带人声演唱与完整编曲的 AI 音乐创作平台',
    description: 'Suno 支持生成多语种（含自然中文咬字）的完整歌曲，覆盖摇滚、民谣、电子、说唱与影视配乐，并支持歌曲延展、分轨（Stems）提取与人声翻唱替换。',
    features: ['文本/自定义歌词一键生成完整词曲编唱', '片段延展（Extend）与局部歌词替换', '人声与伴奏分轨导出'],
    useCases: ['短视频背景配乐（BGM）', '播客片头曲与音乐原型 Demo'],
    suitableFor: ['视频创作者、音乐制作人与播客主播'],
    advantages: ['人声自然度高，中文歌曲吐字流畅，免费版每天赠送体验积分'],
    limitations: ['免费版生成的音乐不可商用；复杂段落结构微调仍需反复抽卡'],
    platforms: 'Web（suno.com）、iOS/Android App',
    accountNotes: '只有 Pro / Premier 付费期间生成的歌曲才享有对应商业使用权（以官方条款为准）。',
    apiSupport: '暂未向公众开放官方通用自助 API',
    networkNeeds: '需要稳定海外节点加载音频流（MP3/WAV 下载）与上传本地参考音频片段，避免播放卡顿。',
    commonIssues: ['点击播放进度条半天不加载（音频流 CDN 被限速或丢包）', '登录人机验证失败'],
    relatedWiki: [
      { label: 'AI 音频与效率工具指南', link: '/ai/audio-efficiency-guide/' },
      { label: 'AI 工具长连接与文件传输', link: '/ai/network/' }
    ],
    relatedClients: [
      { label: 'DevTools 定位资源加载', link: '/wiki/performance/devtools-bottleneck/' }
    ],
    faq: [
      { q: 'Suno 下载 WAV 无损音轨很慢怎么办？', a: 'WAV 单首文件可达数十 MB，可切换至带宽更充裕的节点下载，或优先下载 MP3 版本试听。' }
    ],
    sources: ['Suno 官方帮助中心'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'elevenlabs',
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    category: 'audio-efficiency',
    categoryLabel: 'AI 音频与效率',
    vendor: 'ElevenLabs',
    logo: '/logos/ai/elevenlabs.svg',
    logoStatus: 'verified',
    logoSource: 'ElevenLabs 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'E',
    officialUrl: 'https://elevenlabs.io/',
    status: '正常运营（Web / API / Conversational AI）',
    positioning: '行业标杆级超拟真语音合成（TTS）、声音克隆与多语种视频配音翻译平台',
    description: 'ElevenLabs 提供极高情感表现力的多语种配音、即时声音克隆（Voice Cloning）、环境音效生成与低延迟实时对话语音 API，广泛用于海外自媒体配音、有声书制作与 AI 语音客服。',
    features: ['高情感张力多语种 TTS 配音', '数分钟样本克隆专属音色', 'AI Dubbing 视频原声翻译并保留原音色'],
    useCases: ['YouTube / TikTok 多语种视频配音', '有声读物制作与游戏 NPC 配音'],
    suitableFor: ['出海视频创作者、有声内容团队与语音应用开发者'],
    advantages: ['情感停顿、呼吸感与跨语种口音还原度极高'],
    limitations: ['高质量配音字符配额成本相对较高，对异常注册共享 IP 也有一定风控'],
    platforms: 'Web（elevenlabs.io）、iOS Reader App、开发者 API',
    accountNotes: '按字符数（Characters）计费，多账号同 IP 注册免费体验极易触发反滥用拦截。',
    apiSupport: '提供低延迟 REST 与 WebSocket 流式语音合成 API',
    networkNeeds: 'Web 端试听与 API 流式语音需要低抖动代理连接；若在同一节点下多人高频注册免费账号，可能遇到风控提示。',
    commonIssues: ['免费账号提示“Unusual activity detected”（共享节点 IP 上有大量同类型免费注册行为）'],
    relatedWiki: [
      { label: 'AI 音频与效率工具指南', link: '/ai/audio-efficiency-guide/' },
      { label: '代理网络隐私与 IP 共享特征', link: '/wiki/security/proxy-privacy-boundaries/' }
    ],
    relatedClients: [
      { label: 'AI 连接异常排查', link: '/ai/troubleshooting/' }
    ],
    faq: [
      { q: '为什么新注册 ElevenLabs 还没生成几句话就被限制免费额度？', a: 'ElevenLabs 对共享数据中心 IP 上的批量免费注册风控极严，常见提示为 Unusual activity，并非单纯网络不通。' }
    ],
    sources: ['ElevenLabs 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'notion-ai',
    slug: 'notion-ai',
    name: 'Notion AI',
    category: 'audio-efficiency',
    categoryLabel: 'AI 音频与效率',
    vendor: 'Notion Labs',
    logo: '/logos/ai/notion-ai.svg',
    logoStatus: 'verified',
    logoSource: 'Notion 官方品牌标识（@lobehub/icons-static-svg 本地化）',
    sealChar: 'N',
    officialUrl: 'https://www.notion.com/product/ai',
    status: '正常运营（Notion Web / Desktop / Mobile 内置）',
    positioning: '深度嵌入 Notion 个人与团队知识库的 AI 问答、文档总结与表格自动填充助手',
    description: 'Notion AI 直接运行在你的 Notion 工作区内部，能够跨页面检索团队历史文档（Q&A）、自动将会议纪要提炼为待办清单、并接入外部连接器检索 Slack/Drive 资料。',
    features: ['工作区跨文档知识库问答（Notion Q&A）', '数据库属性（Summary/Tags）批量自动填充', '会议纪要总结与多语言翻译'],
    useCases: ['团队 Wiki 智能检索', '个人笔记整理与项目复盘总结'],
    suitableFor: ['已经将笔记与协作体系建立在 Notion 上的个人与团队'],
    advantages: ['免去在知识库与外部聊天框之间反复复制粘贴的割裂感'],
    limitations: ['独立外挂式思考能力不及专用大模型工作台，需依托 Notion 订阅体系'],
    platforms: 'Notion Web、Windows/macOS 桌面端、iOS/Android App',
    accountNotes: '按 Notion Workspace 成员席位附加订阅（Business/Enterprise 等计划已逐步整合包含）。',
    apiSupport: '通过 Notion 官方 REST API 读写页面与数据库，AI 能力内嵌在工作区端',
    networkNeeds: 'Notion 国内直连时常出现图片与同步缓慢，建议通过稳定的规则分流节点访问；桌面端若遇同步卡顿可检查 TUN 或客户端代理设置。',
    commonIssues: ['Notion 桌面端打开后一直在转圈加载页面（Electron 应用代理未生效或 DNS 污染）'],
    relatedWiki: [
      { label: 'AI 音频与效率工具指南', link: '/ai/audio-efficiency-guide/' },
      { label: '系统代理与 TUN 接管差异', link: '/wiki/clients/tun-mode-principles/' }
    ],
    relatedClients: [
      { label: 'Clash Verge Rev 入门', link: '/clients/verge-win/' }
    ],
    faq: [
      { q: '为什么浏览器里 Notion 很快，Notion 桌面客户端却一直转圈？', a: 'Notion 桌面客户端有时不读取某些局部代理规则，开启系统代理全局匹配规则或打开 TUN 模式即可。' }
    ],
    sources: ['Notion 官方帮助中心'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'photoroom',
    slug: 'photoroom',
    name: 'Photoroom',
    category: 'audio-efficiency',
    categoryLabel: 'AI 音频与效率',
    vendor: 'Photoroom',
    logo: '/logos/ai/photoroom.ico',
    logoStatus: 'verified',
    logoSource: 'Photoroom 官方网站公开图标（photoroom.com 本地化）',
    sealChar: 'P',
    officialUrl: 'https://www.photoroom.com/',
    status: '正常运营（Web / iOS / Android / API）',
    positioning: '面向电商商品图与人像处理的专业级 AI 抠图、白底图与场景替换工具',
    description: 'Photoroom 专注于电商视觉效率：毫秒级发丝级抠图、一键生成自然光影的商品摆拍背景、批量调整多平台电商尺寸（Amazon、Shopify 等），兼顾手机 App 与网页批处理。',
    features: ['高精度主体抠图与 AI 自然阴影生成', '批量商品背景替换与尺寸模板套用', '魔术橡皮擦除杂物'],
    useCases: ['跨境电商商品主图批量制作', '证件照与个人头像快速换背景'],
    suitableFor: ['跨境电商卖家、独立站运营与微商/社媒修图人员'],
    advantages: ['对电商产品边缘与阴影贴合度处理极其自然，批处理效率高'],
    limitations: ['免费版导出含水印且不支持批量高清处理'],
    platforms: 'Web（app.photoroom.com）、iOS/Android App',
    accountNotes: 'App Store/Google Play 与网页端订阅各自按账户同步。',
    apiSupport: '提供 Photoroom Image Editing API（面向电商平台批处理自动化）',
    networkNeeds: '批量上传高分辨率商品原图并下载处理结果时，需要稳定的上行与下行代理速度。',
    commonIssues: ['批量处理几十张大图时部分图片上传超时'],
    relatedWiki: [
      { label: 'AI 音频与效率工具指南', link: '/ai/audio-efficiency-guide/' }
    ],
    relatedClients: [
      { label: 'DevTools 排查上传超时', link: '/wiki/performance/devtools-bottleneck/' }
    ],
    faq: [
      { q: 'Photoroom 适合做电商白底图吗？', a: '非常适合，它是目前跨境电商圈处理白底图与 AI 场景图效率最高的专用工具之一。' }
    ],
    sources: ['Photoroom 官方文档'],
    updatedAt: '2026-12-18'
  },
  {
    id: 'magnific-ai',
    slug: 'magnific-ai',
    name: 'Magnific AI',
    category: 'audio-efficiency',
    categoryLabel: 'AI 音频与效率',
    vendor: 'Magnific AI (Freepik 旗下)',
    logo: null,
    logoStatus: 'missing',
    logoSource: '官网资源返回非标准静态图标，暂未收录官方矢量/高清 Logo，使用文字标识替代并在审计清单中标明',
    sealChar: 'M',
    officialUrl: 'https://magnific.ai/',
    status: '正常运营（Web，现已加入 Freepik 生态体系）',
    positioning: '注重“创意重绘式”皮肤、建筑与材质纹理生成的旗舰级 AI 图像放大工具',
    description: 'Magnific AI 不只是传统插值放大，而是允许用户调节“幻觉强度（Creativity/Resemblance）”，在把低清图或 AI 初稿放大的同时补充极其惊人的皮肤毛孔、织物纹理与金属反光细节。现已被 Freepik 收购并保持独立入口与生态协同。',
    features: ['Creative Upscaler 创意纹理重绘放大', 'Relight 重新打光与风格迁移', '精密参数控制保留原图结构'],
    useCases: ['Midjourney/SD 作品商业印刷级超分放大', '3D 渲染效果图细节增强'],
    suitableFor: ['高阶商业修图师、3D 建筑可视化师与游戏美术'],
    advantages: ['纹理细节补充能力在业内口碑极佳'],
    limitations: ['定价门槛偏高，且输出超大尺寸图片对上传/下载带宽有一定消耗'],
    platforms: 'Web（magnific.ai）',
    accountNotes: '按月度代币（Tokens）消耗，不同放大倍数与分辨率消耗差异大；目前已并入 Freepik 旗下产品矩阵。',
    apiSupport: '主要通过 Web 平台及 Freepik API 生态提供',
    networkNeeds: '上传与下载数千万像素的高清大图需要稳定的上下行代理带宽，避免下载中途中断浪费代币。',
    commonIssues: ['生成超大图后预览/下载原图缓慢'],
    relatedWiki: [
      { label: 'AI 音频与效率工具指南', link: '/ai/audio-efficiency-guide/' },
      { label: 'AI 图像与视频工具对比', link: '/ai/image-video-guide/' }
    ],
    relatedClients: [
      { label: '网络丢包排查', link: '/wiki/performance/packet-loss/' }
    ],
    faq: [
      { q: 'Magnific AI 和普通开源超分放大有什么区别？', a: '普通超分只做锐化与清晰度还原；Magnific AI 会在放大过程中“合理脑补”真实微距纹理，代价是如果参数调太高会轻微改变原图细节。' }
    ],
    sources: ['Magnific AI 官方网站与 Freepik 公告'],
    updatedAt: '2026-12-18'
  }
];

export function getAiToolsByCategory(cat: AiCategoryId): AiToolRecord[] {
  return AI_TOOLS.filter((t) => t.category === cat);
}

export function getAiToolBySlug(slug: string): AiToolRecord | undefined {
  return AI_TOOLS.find((t) => t.slug === slug);
}
