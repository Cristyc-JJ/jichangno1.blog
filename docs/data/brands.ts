import { BRAND_LOGOS } from './brand-logos';
import { BRAND_LINKS } from './brand-links';
import { ALL_PLANS, type BrandPlan } from './plans';
import { BRAND_FAQS, type BrandFaqItem } from './brand-faq';
import { BRAND_SOURCES, type EvidenceLevel } from './brand-sources';

export { BRAND_LINKS, BRAND_LOGOS, ALL_PLANS, BRAND_FAQS, BRAND_SOURCES };
export type { BrandPlan, BrandFaqItem, EvidenceLevel };

export interface Brand {
  id: string;
  slug: string;
  name: string;
  officialEnglishName: string | null;
  displayOrder: number;
  order: string;
  orderNum: number;
  featured: boolean;
  pinned: boolean;
  priority: number;
  sealChar: string;
  logo: string | null;
  logoSource: string;
  logoStatus: 'verified' | 'temporary-seal' | 'missing';
  affiliateUrl: string;
  affiliateUrls?: string[];
  topicGroup: 'usage-budget' | 'billing-cycle' | 'device-route';
  topicLabel: string;
  tagline: string;
  question: string;
  // Layer 1 (40-80 chars): directory, sidebar, search
  shortIntro: string;
  // Layer 2 (120-200 chars): home ranking & hero cards
  description: string;
  // Compatibility alias
  intro: string;
  // Layer 3 (200-350 chars): recommendation rationale
  recommendationReason: string;
  positioning: string;
  features: string[];
  advantages: string[];
  limitations: string[];
  suitableFor: string[];
  notSuitableFor: string[];
  preBuyQuestions: string[];
  plans: BrandPlan[];
  monthlyPlans: BrandPlan[];
  annualPlans: BrandPlan[];
  oneTimePlans: BrandPlan[];
  entryPlanSummary: string;
  traffic: string;
  annualSummary: string;
  multiplier: string;
  resetCycle: string;
  routes: string;
  protocols: string;
  regions: string;
  nodeCount: string;
  deviceLimit: string;
  supportedSystems: string;
  supportedClients: string;
  aiSupport: string;
  streamingSupport: string;
  paymentMethods: string;
  refundPolicy: string;
  coupon: string | null;
  couponConditions: string;
  faq: BrandFaqItem[];
  relatedArticles: { title: string; link: string }[];
  relatedBrands: string[];
  sources: string[];
  dataStatus: EvidenceLevel;
  verifiedAt: string;
  updatedAt: string;
}

interface RawBrandSeed {
  id: string;
  slug: string;
  name: string;
  officialEnglishName: string | null;
  displayOrder: number;
  featured: boolean;
  topicGroup: 'usage-budget' | 'billing-cycle' | 'device-route';
  topicLabel: string;
  tagline: string;
  question: string;
  shortIntro: string;
  description: string;
  recommendationReason: string;
  positioning: string;
  features: string[];
  advantages: string[];
  limitations: string[];
  suitableFor: string[];
  notSuitableFor: string[];
  preBuyQuestions: string[];
  entryPlanSummary: string;
  traffic: string;
  annualSummary: string;
  multiplier: string;
  resetCycle: string;
  routes: string;
  protocols: string;
  regions: string;
  nodeCount: string;
  deviceLimit: string;
  supportedSystems: string;
  supportedClients: string;
  aiSupport: string;
  streamingSupport: string;
  paymentMethods: string;
  refundPolicy: string;
  coupon: string | null;
  couponConditions: string;
  relatedArticles: { title: string; link: string }[];
  relatedBrands: string[];
  sources: string[];
  dataStatus: EvidenceLevel;
}

const RAW_BRANDS: RawBrandSeed[] = [
  {
    id: 'edgenova',
    slug: 'edgenova',
    name: '边缘节点',
    officialEnglishName: 'EdgeNova',
    displayOrder: 1,
    featured: true,
    topicGroup: 'billing-cycle',
    topicLabel: '月付与流量包',
    tagline: '本站唯一主推 · 月付与流量包',
    question: '使用频率不固定，先看哪种付费方式？',
    shortIntro: '唯一主推品牌，公开线索同时涵盖按月刷新套餐与不限时流量包，适合按使用频率拆分比价。',
    description: '边缘节点（EdgeNova）是机场No.1 唯一商业主推品牌，公开历史线索同时列出月付刷新档（参考 ¥22/120GB）与不限时流量包（参考 ¥100/100GB、¥168/200GB）。日常稳定办公与出差备用可分开核对有效期、倍率及续购条件，避免把整包流量误当月度额度。',
    recommendationReason: '边缘节点适合作为首站核对基准：一方面它同时覆盖「包月循环」与「不限时按量留存」两类结构，能直接匹配稳定办公与阶段性出差两种完全不同的账目模型；另一方面本站已为其建立最完整的核验档案与自测方法论，在价格排序中同样按客观口径参与比较。',
    positioning: '同时涵盖按月刷新套餐与不限时流量包线索的综合型主推品牌，适合先按自身使用频率拆分计费方式再作选择。',
    features: ['月付刷新与不限时流量包双形态线索', '历史线索提及 IPLC 专线', '支持按需启用避免闲置月浪费'],
    advantages: ['同时兼容高频月度办公与低频出差备用两类计费场景', '存在多种容量阶梯线索便于横向核算单位成本', '本站提供最完整的购买前核验清单与首月自测日志'],
    limitations: ['两份历史记录年付（¥89 vs ¥98）及流量包（100GB vs 200GB）记录存在差异，须以结账页实时档位为准', '公开入口为前端线路检测页，未暴露免登录实时节点与倍率接口'],
    suitableFor: ['日常稳定办公且希望保留按月核算习惯的用户', '仅在出差、阶段性检索或备用场景使用，希望评估不限时流量包的用户', '愿意买前核对当期倍率与客户端支持的理性选购者'],
    notSuitableFor: ['未核对流量包长期闲置回收条款就大额预付的用户', '期待无需核实即可获得固定低延迟或全流媒体解锁保证的用户'],
    preBuyQuestions: [
      '当前在售月付档与不限时流量包的具体价格、可用地区及节点倍率是多少？',
      '不限时流量包是否存在账户长期未登录或无流量即回收的条款？',
      '同时在线设备数、出口 IP 上限与第三方客户端（Clash Verge Rev / Shadowrocket）支持情况如何？'
    ],
    entryPlanSummary: '参考月付 ¥22 / 120GB（另有不限时包线索）',
    traffic: '月付 120GB 线索；不限时 100GB / 200GB 线索',
    annualSummary: '参考年付 ¥89 / ¥98 线索（两站记录差异，以结账页为准）',
    multiplier: '待结账页逐节点核对（不同地区可能不同）',
    resetCycle: '月付按月刷新；流量包按量留存（需核实活跃期限）',
    routes: '线索提及 IPLC 专线（需在后台区分普通中转与专线节点）',
    protocols: '现代主流协议需登录后台订阅说明确认',
    regions: '常见亚太与欧美主要节点方向（具体列表以登录后台为准）',
    nodeCount: '以官网实时节点表为准（不虚构具体条数）',
    deviceLimit: '需登录后台核对同时在线设备与出口 IP 上限',
    supportedSystems: 'Windows / macOS / iOS / Android（以订阅兼容性为准）',
    supportedClients: '建议核对 Clash Verge Rev、Shadowrocket、v2rayN、Stash 订阅导出',
    aiSupport: '取决于实际落地出口 IP 与账号地区风控，无全解锁保证',
    streamingSupport: '无未经统一实测的流媒体全解锁保证，买前以小额试水验证',
    paymentMethods: '以官网结账页实时通道为准',
    refundPolicy: '购买前请在官网条款页核实退款与试用规定',
    coupon: 'xk808',
    couponConditions: '历史优惠码线索，适用周期与有效状态须在结账页实测校验',
    relatedArticles: [
      { title: '每年只用三个月，边缘节点的月付和流量包怎么比较？', link: '/choose/irregular/' },
      { title: '100GB 实际能用多少？拆开双向计费、倍率与重置日期', link: '/guides/traffic/' },
      { title: 'Windows 11 的 Clash Verge Rev 初次导入与规则检查', link: '/clients/verge-win/' }
    ],
    relatedBrands: ['jilianyun', 'guangnianti', 'speedworld'],
    sources: ['src-user-links', 'src-official-probe', 'src-ref-a', 'src-ref-b', 'src-owner-archive', 'src-editorial'],
    dataStatus: 'third_party'
  },
  {
    id: 'jilianyun',
    slug: 'jilianyun',
    name: '极连云',
    officialEnglishName: 'JiLianYun',
    displayOrder: 2,
    featured: false,
    topicGroup: 'usage-budget',
    topicLabel: '轻量月付',
    tagline: '轻量月付 · 100GB 入门比价',
    question: '每月 100GB 用得完吗？',
    shortIntro: '历史线索以 ¥18/月 100GB 轻量月付为核心，另有 96 元年付体验与 600GB 不限时包线索。',
    description: '极连云（JiLianYun）在多份历史与第三方资料中均出现过 ¥18/月 100GB 轻量入门档，同时另有 96 元年付体验套餐、最高 1TB 月流量档位与 399 元 600GB 不限时包线索。选购重点在于核实家里两台设备并发限制，以及 IPLC 与 IEPL 线路记录的真实归属。',
    recommendationReason: '对于每月实际传输量稳定在 60GB–80GB 之间、主要用来查阅文档、收发邮件与网页端 AI 问答的个人用户，极连云历史上的 ¥18/100GB 轻量档提供了清晰的低试错预算锚点。同时其大流量与不限时包线索也便于与光年梯、边缘节点展开同口径对照。',
    positioning: '历史资料中以 100GB 轻量月付档为主要切入点的品牌，适合中低用量用户核对设备并发与实际传输需求。',
    features: ['¥18/100GB 轻量月付线索', '兼有 ¥96 年付体验与 ¥399/600GB 不限时线索', '最高 1TB 阶梯档位线索'],
    advantages: ['入门档预算门槛清晰，适合 60–80GB 轻度办公试错', '从轻量月付到大流量包跨度完整'],
    limitations: ['第三方线索（IPLC）与站长历史归档（IEPL）存在线路名称冲突，须按具体套餐核实', '2026-12-18 公开探测入口请求 8 秒超时，需在自己网络下确认加载'],
    suitableFor: ['每月实际传输量在 60GB–80GB 左右的轻中度用户', '希望以较低月付门槛开始试水、暂不考虑年付的用户'],
    notSuitableFor: ['经常下载大体积视频或未核算倍率就买 100GB 的重度用户', '未确认双网络出口 IP 上限就多人共用账号的用户'],
    preBuyQuestions: [
      '当前 100GB 入门月付档与 ¥96 年付体验档是否仍在售，实时结账金额是多少？',
      'IPLC 与 IEPL 线路描述分别对应哪个套餐等级，BGP 中转节点倍率是多少？',
      '家里电脑连宽带、手机切 5G 同时在线时，是否限制出口 IP 数量？'
    ],
    entryPlanSummary: '参考月付 ¥18 / 100GB（另有 ¥96 年付体验线索）',
    traffic: '入门 100GB/月线索（高阶线索至 1TB；另有 600GB 不限时线索）',
    annualSummary: '参考年付体验 ¥96 线索（每月额度以官网为准）',
    multiplier: '待结账页核对（常见需留意专线节点倍率）',
    resetCycle: '按月重置（需核对购买日或自然月 1 号）',
    routes: 'IPLC（历史资料）与 IEPL（历史归档）记录并存，含 BGP 中转线索',
    protocols: '以官网后台订阅格式说明为准',
    regions: '常规亚太与欧美主流方向（具体以登录后台为准）',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需核实两台常用设备及多出口 IP 并发规则',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: '购买前核对 Clash Verge Rev、Shadowrocket 通用订阅支持',
    aiSupport: '需按实际落地节点验证，不作全解锁承诺',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'JLY888',
    couponConditions: '历史优惠码线索，适用档位与有效性须在结账页实测验证',
    relatedArticles: [
      { title: '极连云和光年梯同价时，10GB 差额什么时候有用？', link: '/choose/same-budget/' },
      { title: '设备数、在线连接数、登录 IP 数为什么不能混用？', link: '/guides/devices/' }
    ],
    relatedBrands: ['guangnianti', 'edgenova', 'kexinyun'],
    sources: ['src-user-links', 'src-ref-a', 'src-ref-b', 'src-owner-archive', 'src-editorial'],
    dataStatus: 'third_party'
  },
  {
    id: 'guangnianti',
    slug: 'guangnianti',
    name: '光年梯',
    officialEnglishName: 'Lightyear',
    displayOrder: 3,
    featured: false,
    topicGroup: 'usage-budget',
    topicLabel: '同价多流量',
    tagline: '同价多流量 · 110GB 临界对比',
    question: '同价多出的 10GB 值多少？',
    shortIntro: '历史线索列 ¥18/月 110GB，另见 ¥89 限时年付与 ¥680/月独享线路，需严防混用档位参数。',
    description: '光年梯在历史参考线索中以「¥18/月 110GB」常与极连云同价对比，同时行业资料还记录过 ¥89 限时年付与 ¥680/月独享线路资源。普通用户应严格把普通入门档与高价独享定制档区分开，重点核算 10GB 差额在自身倍率下的真实价值。',
    recommendationReason: '当你的月度实测消耗恰好落在 95GB–110GB 的临界区间（或在 1.5 倍率下折合 66GB–73GB）时，同价位多出的 10GB 能直接免去月底断网或购买重置包的麻烦；反之若每月只用 60GB，则应把决策重心放在设备并发与客户端兼容上。',
    positioning: '在同价位历史记录中标出 110GB 额度的品牌，适合接近 100GB 临界用量的用户对比倍率与实际可用空间。',
    features: ['¥18/110GB 临界流量线索', '普通套餐与 ¥680 独享档严格分界', '曾见 ¥89 限时年付线索'],
    advantages: ['110GB 对 100GB 临界用量人群多出一层缓冲空间', '定位清晰，便于与极连云直接作同价对照'],
    limitations: ['IPLC 与 IEPL 资料记录存在交叉，且独享档说明绝不能套用到入门档', '限时年付线索不可视作长期固定价格'],
    suitableFor: ['月实际传输量在 95GB–105GB 边缘、容易超额的用户', '会主动核算节点倍率并对比同价位流量上限的用户'],
    notSuitableFor: ['误把 ¥680 独享线路宣传当成 ¥18 入门档权益的用户', '月用量低于 50GB 却只看账面 GB 大小的用户'],
    preBuyQuestions: [
      '当前入门月付档的实时售价、每月流量及常见地区倍率是多少？',
      '普通套餐与独享资源在节点池、并发数和稳定性保障上如何划分？',
      '若后台存在限时年付，续费时是否恢复原价？'
    ],
    entryPlanSummary: '参考月付 ¥18 / 110GB（另有独享档独立存在）',
    traffic: '入门 110GB/月线索',
    annualSummary: '参考限时年付 ¥89 线索（需核实是否同档）',
    multiplier: '待结账页核对',
    resetCycle: '按月重置',
    routes: 'IPLC / IEPL 线索交叉，普通档与独享档须分开核对',
    protocols: '以官网订阅说明为准',
    regions: '主流常用地区（具体以登录后台为准）',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需登录后台核对',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: '购买前核对 Clash Verge Rev 与 Shadowrocket 兼容导出',
    aiSupport: '取决于实际落地节点与风控状态',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'GNT80',
    couponConditions: '历史优惠码线索，适用性须在结账页实测验证',
    relatedArticles: [
      { title: '极连云和光年梯同价时，10GB 差额什么时候有用？', link: '/choose/same-budget/' },
      { title: '100GB 实际能用多少？拆开双向计费、倍率与重置日期', link: '/guides/traffic/' }
    ],
    relatedBrands: ['jilianyun', 'speedworld', 'edgenova'],
    sources: ['src-user-links', 'src-official-probe', 'src-ref-a', 'src-ref-b', 'src-owner-archive'],
    dataStatus: 'third_party'
  },
  {
    id: 'speedworld',
    slug: 'speedworld',
    name: '速界',
    officialEnglishName: 'SpeedWorld',
    displayOrder: 4,
    featured: false,
    topicGroup: 'billing-cycle',
    topicLabel: '跨周期比价',
    tagline: '跨周期比价 · 150GB 大流量阶梯',
    question: '长周期付款能节省多少？',
    shortIntro: '历史线索覆盖 ¥25/月 150GB 至 1200GB 多档，另见 ¥255 起年付与 ¥15 活动月付记录。',
    description: '速界（SpeedWorld）在历史与第三方线索中呈现 150GB–1200GB 的中大流量范围（入门参考 ¥25/月 150GB），并记录过季度、半年、年付（¥255 起线索）及活动月付 ¥15 线索。核心选购功课是核对年付是否对应 150GB 同档，并把首期活动价与续费原价分开算。',
    recommendationReason: '对于每月实际流量稳定在 110GB–140GB、100GB 入门档明显吃紧的用户，速界 150GB 参考档与多周期结构提供了清晰的核算样本。只要先用单月验证本地宽带与 VLESS 内核兼容性，再核算年付回本临界月数，就能避免长周期预付风险。',
    positioning: '适合用于比较同一档位不同付款周期（月/季/半年/年）真实节省比例与首续费价差的品牌。',
    features: ['150GB–1200GB 多档流量范围线索', '涵盖月付/季付/半年付/年付多周期', '线索提及 IEPL 与 VLESS 协议'],
    advantages: ['150GB 起步容量较充裕，适合高频会议与代码拉取', '多周期结构便于长期使用者核算预付折扣'],
    limitations: ['¥255 起年付线索尚未确认是否完全对应 150GB 同档', '若使用 VLESS 协议，停更的老旧原版 Clash 客户端无法兼容，需用 Mihomo/Xray 内核'],
    suitableFor: ['每月需要 110GB–140GB 以上流量的办公与开发用户', '习惯先月付试错再核算年付回本周期的理性买家'],
    notSuitableFor: ['未测试单月兼容就直接年付的新手', '把历史 ¥15 活动月付当成长期常规售价的用户'],
    preBuyQuestions: [
      '当前 150GB 月付档与年付方案在地区节点和倍率上是否完全一致？',
      '年付流量是按自然月 1 号重置还是每 30 天滚动重置？',
      '若后台节点采用 VLESS，是否已提供 Clash Verge Rev（Mihomo）一键转换订阅？'
    ],
    entryPlanSummary: '参考月付 ¥25 / 150GB（年付线索 ¥255 起）',
    traffic: '150GB – 1200GB 多档线索',
    annualSummary: '参考年付 ¥255 起（未确认是否对应 150GB 同档）',
    multiplier: '待结账页核对',
    resetCycle: '按月恢复',
    routes: '线索提及 IEPL 专线',
    protocols: '线索提及 VLESS（需 Mihomo / Xray / 新版小火箭内核）',
    regions: '主流亚太与欧美方向（以登录后台为准）',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需登录后台核对并发与设备数限制',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: 'Clash Verge Rev (Mihomo)、Shadowrocket、v2rayN (Xray/sing-box)',
    aiSupport: '取决于实际落地节点与账号条件',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'sujie888',
    couponConditions: '历史优惠码线索，首期优惠与续费原价须分开核对',
    relatedArticles: [
      { title: '2026 年底买年付，2027 年换设备或中途停用怎么办？', link: '/choose/renewal/' },
      { title: 'Clash 配置与 Mihomo 内核版本如何匹配？', link: '/clients/clash/' }
    ],
    relatedBrands: ['edgenova', 'guangnianti', 'kexinyun'],
    sources: ['src-user-links', 'src-ref-a', 'src-ref-b', 'src-owner-archive'],
    dataStatus: 'third_party'
  },
  {
    id: 'kuaili',
    slug: 'kuaili',
    name: '快狸',
    officialEnglishName: 'KuaiLi',
    displayOrder: 5,
    featured: false,
    topicGroup: 'device-route',
    topicLabel: '客户端限制',
    tagline: '客户端限制 · 多档阶梯入门',
    question: '手上的客户端能继续用吗？',
    shortIntro: '历史资料覆盖 ¥15/50GB 至 ¥180/1TB 五档，购买前须优先核实第三方 Clash/小火箭导入权限。',
    description: '快狸（KuaiLi）在历史档案中出现过 ¥15/50GB、¥22/100GB、¥35/250GB、¥95/500GB 与 ¥180/1TB 五档梯度线索，兼有 BGP 中转与专线备份描述。最关键的核验动作是确认所选套餐能否导出 Clash 或 Shadowrocket 通用订阅，而非仅限自有应用登录。',
    recommendationReason: '如果你预算极低、每月只需要 50GB 以内处理邮件和文字检索，或者需要从 50GB 逐步试探升级到 250GB，快狸的多档位线索值得纳入对比；前提是先在注册后确认自己常用的第三方开源客户端能够直接导入订阅。',
    positioning: '历史资料覆盖多档流量阶梯的品牌，选购核心在于核实第三方客户端订阅格式支持与中转方式。',
    features: ['50GB 起步的五档历史流量阶梯', 'BGP 中转与专线备份线索', '自有应用与第三方订阅权限需区分'],
    advantages: ['50GB 入门档总价门槛极低，适合超轻度文字检索试错', '多档阶梯跨度大，便于按实际用量逐步调整'],
    limitations: ['部分套餐可能限制第三方客户端订阅导出，不利于路由器或自定义规则用户', '50GB 额度在视频或高频会议下消耗极快'],
    suitableFor: ['仅做文字检索、邮箱与低频 AI 对话的超轻度入门用户', '购买前会主动核实订阅导出格式的用户'],
    notSuitableFor: ['未确认是否支持 Clash/Shadowrocket 订阅就直接付款的重度自定义用户'],
    preBuyQuestions: [
      '当前 50GB / 100GB 等各档套餐是否均开放标准 Clash / Shadowrocket 通用订阅导出？',
      '各档位在 BGP 中转与专线备份节点数量上有哪些区分？',
      '同时在线设备数与允许出口 IP 上限是多少？'
    ],
    entryPlanSummary: '参考月付 ¥15 / 50GB 起（另有 100GB–1TB 历史多档）',
    traffic: '50GB / 100GB / 250GB / 500GB / 1TB 历史线索',
    annualSummary: '以官网实时周期页为准',
    multiplier: '待结账页核对',
    resetCycle: '按月重置',
    routes: 'BGP 中转与专线备份线索（中转方式需复核）',
    protocols: '以官网订阅说明为准',
    regions: '常规主流地区（以登录后台为准）',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需登录后台核对并发与客户端授权限制',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: '购买前务必确认第三方 Clash / Shadowrocket 订阅导出权限',
    aiSupport: '取决于实际落地节点与账号状态',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'kl888',
    couponConditions: '历史优惠码线索，入门档是否适用须在结账页实测验证',
    relatedArticles: [
      { title: '订阅、节点和客户端分别是什么？换手机时哪些信息要保留？', link: '/guides/subscription/' },
      { title: 'iPhone 小火箭导入后只看到空列表，怎么确认订阅类型？', link: '/clients/shadowrocket/' }
    ],
    relatedBrands: ['kexinyun', 'jilianyun', 'edgenova'],
    sources: ['src-user-links', 'src-official-probe', 'src-ref-a', 'src-ref-b', 'src-owner-archive'],
    dataStatus: 'historical'
  },
  {
    id: 'kexinyun',
    slug: 'kexinyun',
    name: '可信云',
    officialEnglishName: 'Kosing Cloud',
    displayOrder: 6,
    featured: false,
    topicGroup: 'usage-budget',
    topicLabel: '月付与年付',
    tagline: '月付与年付 · 60GB 与 150GB 双档',
    question: '60GB 和 150GB 怎样选？',
    shortIntro: '站长曾提供 ¥15/60GB、¥25/150GB 与 ¥96/年(每月60GB) 线索，IEPL 专线覆盖五大常见地区。',
    description: '可信云（Kosing Cloud）资料中同时存在 60GB 轻度档（月付 ¥15 线索、年付 ¥96 线索）与 150GB 中度档（月付 ¥25 线索），线索提及 IEPL 专线及香港、台湾、日本、新加坡、美国等地区，适配四大主流系统。选购关键在于算清视频会议双向流量上传是否会打穿 60GB。',
    recommendationReason: '如果你只在周末或下班后轻度使用、且确认每月双向流量不超过 45GB，可信云 60GB 档位与 ¥96 年付线索具备清晰的轻量化预算优势；如果日常需要频繁远程视频会议或代码仓库同步，直接对照它的 150GB 档位更稳妥。',
    positioning: '历史资料中呈现轻度（60GB）与中度（150GB）双档跨度的品牌，适合按周末备用或高频视频会议场景区分。',
    features: ['60GB 轻用与 150GB 办公双档线索', '¥96 年付(每月 60GB) 站长历史线索', 'IEPL 专线与五大主流地区线索'],
    advantages: ['60GB 与 150GB 跨度明确，分别对应周末轻用与全天候办公', '四大系统（Win/Mac/iOS/Android）线索覆盖完整'],
    limitations: ['双向计费下视频会议上传流量消耗大，60GB 极易低估', '注册入口主机名包含下划线 shadow_vps，须留意证书与最终落点'],
    suitableFor: ['周末轻度查资料、低频使用的预算敏感型用户（60GB 档）', '需要日常视频会议与多国节点的中度办公用户（150GB 档）'],
    notSuitableFor: ['只算下载不算上传却选择 60GB 档位的视频会议用户', '未核实刷新日与第三方订阅格式就盲目年付的用户'],
    preBuyQuestions: [
      '当前 60GB 与 150GB 月付、¥96 年付档的实时售价与刷新日规则是什么？',
      'IEPL 专线在各地区节点上的扣费倍率是多少？',
      '访问 shadow_vps.kosingaff.com 跳转后的注册页面及证书是否正常？'
    ],
    entryPlanSummary: '参考月付 ¥15 / 60GB · ¥25 / 150GB · 年付 ¥96(月60GB)',
    traffic: '60GB/月 或 150GB/月 线索',
    annualSummary: '参考年付 ¥96（每月 60GB 线索）',
    multiplier: '待结账页核对',
    resetCycle: '刷新日需购买前核实',
    routes: '线索提及 IEPL 专线',
    protocols: '以官网订阅格式说明为准',
    regions: '线索提及香港、台湾、日本、新加坡、美国等',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需登录后台核对',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: '购买前核对 Clash Verge Rev 与 Shadowrocket 支持情况',
    aiSupport: '取决于实际落地地区与账号条件',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'kxy80',
    couponConditions: '历史优惠码线索，特价年付档可能不叠加使用',
    relatedArticles: [
      { title: '100GB 实际能用多少？拆开双向计费、倍率与重置日期', link: '/guides/traffic/' },
      { title: '每 30 天重置和自然月重置，碰到二月有什么区别？', link: '/guides/reset/' }
    ],
    relatedBrands: ['kuaili', 'jilianyun', 'speedworld'],
    sources: ['src-user-links', 'src-official-probe', 'src-ref-a', 'src-ref-b', 'src-owner-archive'],
    dataStatus: 'user_provided'
  },
  {
    id: 'yunjiexian',
    slug: 'yunjiexian',
    name: '云界线',
    officialEnglishName: 'YunJieXian',
    displayOrder: 7,
    featured: false,
    topicGroup: 'billing-cycle',
    topicLabel: '首购与续费',
    tagline: '首购与续费 · IEPL 双入口',
    question: '折扣适用于哪一期？',
    shortIntro: '历史线索列月原价 ¥22、折后 ¥15.4 及年付每月 60GB（未给总价），重点拆解首购与续费价差。',
    description: '云界线在参考资料中同时出现过月原价 ¥22、历史优惠后 ¥15.4（优惠码 yjx888），以及 IEPL 基础专线、双入口和年付每月 60GB（未标明总价）线索。购买核心是分清首次付款、适用周期与下次续费原价，并确认闲置月份流量不结转的影响。',
    recommendationReason: '适合懂得精算「首期优惠 vs 长期原价续费」的理性用户。在先用月付或短周期核实双入口在本地宽带的实际表现后，再根据自身月度连续性决定是否续费，避免把一次性首购折扣误算成长期固定月费。',
    positioning: '以拆解首购折后价与原价续费差异为观察重点的品牌，适合谨慎计算长期持有成本的用户。',
    features: ['月原价 ¥22 与历史折后 ¥15.4 对照', 'IEPL 基础专线与双入口线索', '年付每月 60GB 历史归档线索'],
    advantages: ['双入口设计在跨网波动时提供备选接入路径', '首购优惠门槛较低（若当期活动仍有效）'],
    limitations: ['年付线索缺失总价数字，2026-12-18 探测超时，实时报价须登录核实', '闲置月份额度不结转'],
    suitableFor: ['会分开核算首购金额与续费原价的理性买家', '月用量在 60GB 左右、需要双入口备选接入的用户'],
    notSuitableFor: ['误以为闲置月份流量可累积结转的极低频备用用户'],
    preBuyQuestions: [
      '当前月付实时价格及优惠码 yjx888 是否仍有效，仅限首期还是循环折扣？',
      '年付每月 60GB 档位当前是否仍在售，对应实付总价是多少？',
      'IEPL 基础专线与双入口在客户端中如何区分选择？'
    ],
    entryPlanSummary: '参考月原价 ¥22（历史折后 ¥15.4 线索）',
    traffic: '历史年付线索每月 60GB（月付额度以官网为准）',
    annualSummary: '历史归档年付每月 60GB（未给总价）',
    multiplier: '待结账页核对',
    resetCycle: '按月刷新（闲置月不结转）',
    routes: 'IEPL 基础专线与双入口线索',
    protocols: '以官网订阅说明为准',
    regions: '常规主流地区（以登录后台为准）',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需登录后台核对',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: '购买前核对 Clash Verge Rev 与 Shadowrocket 支持',
    aiSupport: '取决于落地节点与账号条件',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'yjx888',
    couponConditions: '历史优惠码线索，需核对适用周期与续费原价',
    relatedArticles: [
      { title: '年付写着每月几元，结账金额怎么算？首购券与续费分开列', link: '/guides/price/' },
      { title: '每年只用三个月，边缘节点的月付和流量包怎么比较？', link: '/choose/irregular/' }
    ],
    relatedBrands: ['shandianshu', 'dalaoyun', 'edgenova'],
    sources: ['src-user-links', 'src-ref-a', 'src-ref-b', 'src-owner-archive'],
    dataStatus: 'third_party'
  },
  {
    id: 'dalaoyun',
    slug: 'dalaoyun',
    name: '大佬云',
    officialEnglishName: 'DaLaoYun',
    displayOrder: 8,
    featured: false,
    topicGroup: 'device-route',
    topicLabel: '多设备使用',
    tagline: '多设备使用 · 多线 IEPL 与 BGP',
    question: '手机和电脑能同时在线吗？',
    shortIntro: '历史线索列月原价 ¥23、折后 ¥16.1 及多线 IEPL/BGP，重点核查多设备与出口 IP 并发上限。',
    description: '大佬云的参考线索提及月原价 ¥23、历史折后 ¥16.1（优惠码 dly88 及其他记录差异）、低预算年付线索，以及多线 IEPL 与 BGP 网络。选购前最值得单独确认的是：安装设备数、同时连接数与允许几个公网出口 IP，特别是家里电脑与外出手机 5G 同时在线时的并发规则。',
    recommendationReason: '面向拥有手机、笔记本、台式机和平板等多终端设备的个人用户，大佬云的档案重点帮你提前排雷「不限安装数却限出口 IP 数」的常见风控规则。确认并发规则契合后再购买，能有效避免多设备切换时被误封或断流。',
    positioning: '重点在于核查“安装设备数 / 同时连接数 / 出口 IP 上限”三项并发规则的品牌，适合多终端混合网络环境用户。',
    features: ['多线 IEPL 与 BGP 网络线索', '月原价 ¥23 与历史折后 ¥16.1 线索', '多设备与家庭使用并发边界核查'],
    advantages: ['BGP 与多线 IEPL 线索适合跨宽带环境接入', '明确的多终端规则核查框架可减少并发踩坑'],
    limitations: ['不同记录中的优惠码与低预算年付详情存在差异，2026-12-18 探测超时', '严禁未核实出口 IP 上限就多人共享账号'],
    suitableFor: ['同时在桌面端与移动端切换使用的个人多设备用户', '愿意提前核对并发 IP 上限并规范开启规则分流的用户'],
    notSuitableFor: ['打算多人异地合租账号却不看风控限制的用户'],
    preBuyQuestions: [
      '各套餐对「可安装设备数」「同时连接数」「同时允许出口 IP 数」分别限制多少？',
      '多线 IEPL 与 BGP 节点在入门档和年付档中的具体分配规则是什么？',
      '当前结账页原价与可用优惠码（如 dly88）的实时扣减结果是多少？'
    ],
    entryPlanSummary: '参考月原价 ¥23（历史折后 ¥16.1 线索）',
    traffic: '历史年付线索每月 60GB（各档实时额度以官网为准）',
    annualSummary: '存在低预算年付历史线索（具体总价以官网为准）',
    multiplier: '待结账页核对',
    resetCycle: '按月刷新',
    routes: '多线 IEPL 与 BGP 网络线索',
    protocols: '以官网订阅说明为准',
    regions: '常规主流地区（以登录后台为准）',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需逐档确认安装数、在线连接数与出口 IP 上限',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: '购买前核对 Clash Verge Rev、Shadowrocket 与 v2rayN 支持',
    aiSupport: '取决于实际落地节点与账号状态',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'dly88',
    couponConditions: '历史优惠码线索存在多记录差异，须在结账页实测校验',
    relatedArticles: [
      { title: '设备数、在线连接数、登录 IP 数为什么不能混用？', link: '/guides/devices/' },
      { title: '同一配置手机可用、电脑不可用，如何核查代理冲突？', link: '/fix/one-device/' }
    ],
    relatedBrands: ['yunjiexian', 'huanqiuti', 'shandianshu'],
    sources: ['src-user-links', 'src-ref-a', 'src-ref-b', 'src-owner-archive'],
    dataStatus: 'third_party'
  },
  {
    id: 'huanqiuti',
    slug: 'huanqiuti',
    name: '环球梯',
    officialEnglishName: 'HuanQiuTi',
    displayOrder: 9,
    featured: false,
    topicGroup: 'device-route',
    topicLabel: '地区与线路',
    tagline: '地区与线路 · BGP 中转与 IEPL',
    question: '常用地区包含在入门档里吗？',
    shortIntro: '历史线索列月原价 ¥22、折后 ¥15.4 及 BGP/IEPL 分档，强调先核对必用地区归属。',
    description: '环球梯在参考资料中提及月原价 ¥22、历史折后 ¥15.4（优惠码 HQ66）、年付每月 60GB，以及 BGP 中转与 IEPL 专线。对有特定国家/地区方向刚需的用户，选购重点在于列清日常必用的 2–3 个地区，核对它们是否包含在入门档内及对应倍率。',
    recommendationReason: '适合对特定地区节点（如日本、新加坡或欧美特定落地）有明确方向要求的用户。本站拒绝沿用旧站推广码，坚持使用站长指定独立入口，并引导你按「具体可用地区 × 倍率」而非空洞的地区总数来做选择。',
    positioning: '强调按“具体常用地区、所属档位与对应倍率”核查的品牌，避免仅凭宣传的地区总数做购买决策。',
    features: ['BGP 中转与 IEPL 专线分档线索', '月原价 ¥22 与历史折后 ¥15.4 线索', '按常用地区清单核验入门档权限'],
    advantages: ['聚焦地区归属与倍率匹配，避免买了入门档却用不上刚需地区', '兼顾 BGP 中转与专线分档线索'],
    limitations: ['2026-12-18 公开探测请求超时，实时节点国家和地区清单须登录后确认', '冷门地区往往存在更高倍率或更高档位门槛'],
    suitableFor: ['对特定海外访问地区有明确清单需求的用户', '愿意买前逐一核对入门档地区权限与倍率的买家'],
    notSuitableFor: ['只看地区总数宣传而不核查基础套餐实际可用地区的用户'],
    preBuyQuestions: [
      '当前入门档与高阶档分别包含哪些具体国家/地区节点？',
      'BGP 中转节点与 IEPL 专线节点的流量倍率如何区分？',
      '当前实时售价与历史优惠码 HQ66 的适用条件是什么？'
    ],
    entryPlanSummary: '参考月原价 ¥22（历史折后 ¥15.4 线索）',
    traffic: '历史年付线索每月 60GB（各档实时额度以官网为准）',
    annualSummary: '历史年付线索每月 60GB（总价以官网为准）',
    multiplier: '待结账页按地区逐一核对',
    resetCycle: '按月刷新',
    routes: 'BGP 中转与 IEPL 专线分档线索',
    protocols: '以官网订阅说明为准',
    regions: '以官网分档地区列表为准（先核对必用地区）',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需登录后台核对',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: '购买前核对 Clash Verge Rev 与 Shadowrocket 支持',
    aiSupport: '取决于实际落地地区与目标平台风控',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'HQ66',
    couponConditions: '历史优惠码线索，拒绝沿用任何旧站推广码',
    relatedArticles: [
      { title: '节点名称、出口 IP 地区与网站识别地区为什么不一致？', link: '/wiki/location/' },
      { title: 'IPLC、IEPL 和 BGP 分别描述什么？', link: '/wiki/routes/' }
    ],
    relatedBrands: ['shandianshu', 'liulianyun', 'dalaoyun'],
    sources: ['src-user-links', 'src-ref-a', 'src-ref-b', 'src-owner-archive'],
    dataStatus: 'third_party'
  },
  {
    id: 'shandianshu',
    slug: 'shandianshu',
    name: '闪电鼠',
    officialEnglishName: 'ShanDianShu',
    displayOrder: 10,
    featured: false,
    topicGroup: 'device-route',
    topicLabel: '入口与切换',
    tagline: '入口与切换 · IEPL 双入口线索',
    question: '双入口在什么情况下有用？',
    shortIntro: '历史线索列月原价 ¥22、折后 ¥15.4 与 IEPL 双入口，适合宽带与热点差异显著的用户。',
    description: '闪电鼠在公开与历史资料中提及月原价 ¥22、历史折后 ¥15.4（优惠码 sd88）、年付每月 60GB 及 IEPL 双入口线路。核心选购逻辑是确认双入口的适用套餐范围以及客户端能否手动切换，用同一设备与地区在不同宽带和手机热点下做单变量比较。',
    recommendationReason: '如果你所在地区的家庭宽带与手机蜂窝热点在晚间访问体验差异很大，支持手动切换双入口的架构能为你多提供一条备选接入路径；但请记住入口数量本身不等于晚高峰速度保证，仍需先用单月实测验证。',
    positioning: '以“双入口切换机制”为主要核验切入点的品牌，适合关注不同运营商宽带与移动热点下手动切换能力的用户。',
    features: ['IEPL 双入口线路线索', '月原价 ¥22 与历史折后 ¥15.4 线索', '支持跨宽带/热点单变量切换对比'],
    advantages: ['双入口在单一接入机房维护或跨网拥堵时具备手动切换余地', '公开探测首页线路检测页可正常响应'],
    limitations: ['双入口不能单独证明晚高峰绝对稳定，须自行按多日记录表测试', '需确认入门档是否完整包含双入口节点'],
    suitableFor: ['经常在家庭宽带与 5G 手机热点间切换使用的用户', '会手动在客户端切换入口节点进行对照的用户'],
    notSuitableFor: ['把双入口直接等同于「永不卡顿」保证的用户'],
    preBuyQuestions: [
      'IEPL 双入口是否覆盖全部在售套餐，客户端中如何手动切换不同入口？',
      '当前实时售价与优惠码 sd88 的适用周期是多少？',
      '若存在年付 60GB 档，刷新日与设备并发限制如何规定？'
    ],
    entryPlanSummary: '参考月原价 ¥22（历史折后 ¥15.4 线索）',
    traffic: '历史年付线索每月 60GB（各档实时额度以官网为准）',
    annualSummary: '历史年付线索每月 60GB（总价以官网为准）',
    multiplier: '待结账页核对',
    resetCycle: '按月刷新',
    routes: 'IEPL 双入口线路线索',
    protocols: '以官网订阅说明为准',
    regions: '常规主流地区（以登录后台为准）',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需登录后台核对',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: '购买前核对 Clash Verge Rev 与 Shadowrocket 手动选组支持',
    aiSupport: '取决于实际落地地区与账号条件',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'sd88',
    couponConditions: '历史优惠码线索，适用期须在结账页实测校验',
    relatedArticles: [
      { title: '手机热点正常，家里宽带全部超时，怎样只改变一个变量？', link: '/fix/network/' },
      { title: '白天可用、晚上卡顿，怎样区分 Wi-Fi 拥堵和线路波动？', link: '/fix/evening/' }
    ],
    relatedBrands: ['yunjiexian', 'huanqiuti', 'edgenova'],
    sources: ['src-user-links', 'src-official-probe', 'src-ref-a', 'src-ref-b', 'src-owner-archive'],
    dataStatus: 'third_party'
  },
  {
    id: 'liulianyun',
    slug: 'liulianyun',
    name: '榴莲云',
    officialEnglishName: 'LiuLianYun',
    displayOrder: 11,
    featured: false,
    topicGroup: 'device-route',
    topicLabel: '套餐分档',
    tagline: '套餐分档 · IPLC/IEPL 权益边界',
    question: '不同线路是否需要升级？',
    shortIntro: '历史线索列月原价 ¥24、折后 ¥16.8，出现 IPLC 与 IEPL 两种描述，重点核对升降档规则。',
    description: '榴莲云在参考资料中出现月原价 ¥24、历史折后 ¥16.8（优惠码 ll88）及年付每月 60GB 记录，同时历史记录 A 提及 IPLC 与 IEPL 组合，而站长历史档案 C 仅列 IEPL 且协议未知。选购时需先明确基础档与高阶档的线路与地区边界，以及中途升级时剩余流量的处理方式。',
    recommendationReason: '适合打算先买基础档测试常用地区、日后可能根据需求升级套餐的用户。提前把「基础档含哪些专线」「升级时旧套餐剩余价值是否折抵」问清楚，能有效避免中途换档造成余额浪费。',
    positioning: '重点在于核实基础档与高阶档的线路边界及套餐升降级折算规则的品牌。',
    features: ['IPLC 与 IEPL 组合资料线索（存在来源差异）', '月原价 ¥24 与历史折后 ¥16.8 线索', '基础档与升级档权益边界核查'],
    advantages: ['从基础档试水再到高阶档升级的路径清晰'],
    limitations: ['IPLC/IEPL 实际归属与传输协议目前标注为待核实，2026-12-18 探测超时', '中途换档若面板不支持折抵，可能导致剩余天数作废'],
    suitableFor: ['先试水基础档、未来可能按地区需求升档的用户', '会在升级前核对剩余流量与折抵规则的谨慎买家'],
    notSuitableFor: ['不看套餐边界说明就默认最低档含全部专线与地区的用户'],
    preBuyQuestions: [
      '当前实际采用 IPLC、IEPL 还是混合中转，基础档与高级档如何划分地区？',
      '采用何种传输协议，是否兼容 Clash Verge Rev（Mihomo）与 Shadowrocket？',
      '有效期内升级套餐时，原套餐剩余天数与流量是折抵还是直接覆盖清零？'
    ],
    entryPlanSummary: '参考月原价 ¥24（历史折后 ¥16.8 线索）',
    traffic: '历史年付线索每月 60GB（各档实时额度以官网为准）',
    annualSummary: '历史年付线索每月 60GB（总价以官网为准）',
    multiplier: '待结账页核对',
    resetCycle: '按月刷新',
    routes: 'IPLC+IEPL（历史记录 A）与 IEPL（历史归档 C）记录冲突，待后台确认',
    protocols: '未知（需登录后查看订阅协议列表）',
    regions: '需核对基础档与高级档地区差异',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需登录后台核对',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: '购买前核对 Clash / Shadowrocket 支持与协议内核要求',
    aiSupport: '取决于实际落地地区与账号条件',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'll88',
    couponConditions: '历史优惠码线索，适用条件以结账页为准',
    relatedArticles: [
      { title: '协议、传输方式和订阅格式怎么区分？附兼容性核对表', link: '/wiki/protocols/' },
      { title: 'Clash 配置与 Mihomo 内核版本如何匹配？', link: '/clients/clash/' }
    ],
    relatedBrands: ['huanqiuti', 'speedworld', 'shenxing'],
    sources: ['src-user-links', 'src-ref-a', 'src-ref-b', 'src-owner-archive'],
    dataStatus: 'historical'
  },
  {
    id: 'shenxing',
    slug: 'shenxing',
    name: '神行加速',
    officialEnglishName: 'ShenXing',
    displayOrder: 12,
    featured: false,
    topicGroup: 'billing-cycle',
    topicLabel: '年付与重置',
    tagline: '年付与重置 · 120GB 月额年付线索',
    question: '付款日和流量刷新日相同吗？',
    shortIntro: '历史线索列月原价 ¥23、折后 ¥16.1 及年付每月 120GB（未给总价），重点核查刷新日与重置费。',
    description: '神行加速在参考资料中记录过月原价 ¥23、历史折后 ¥16.1（优惠码 sx0077）、IEPL 线路、自动选路线索，以及年付每月 120GB（未标明总价）的历史归档。长期订阅前最关键的是核实付款日与流量刷新日是否一致，以及当月用尽后能否单独购买重置包。',
    recommendationReason: '适合每月用量较规律（约 80GB–110GB）、打算长期连续订阅并避开月末下单陷阱的用户。核清自然月 1 号刷新与每 30 天滚动刷新的日历差异（尤其是 2 月），能确保你的每一元预付都用到实处。',
    positioning: '重点围绕“按年付费、按月重置”周期机制展开核验的品牌，适合关注流量刷新日与中途重置费用的长期用户。',
    features: ['年付每月 120GB 历史归档线索', '月原价 ¥23 与历史折后 ¥16.1 线索', 'IEPL 线路与自动选路线索'],
    advantages: ['120GB 月度额度线索对中度日常办公留有较宽缓冲', '自动选路与策略组配合方便日常免手动切换'],
    limitations: ['历史年付记录缺失实付总价，2026-12-18 探测超时，实时报价须登录核实', '自动选路可能选中高倍率节点，仍需手动查看倍率'],
    suitableFor: ['每月稳定消耗 80GB–110GB、计划长期规律使用的个人用户', '购买前会确认刷新日历与超额重置费用的谨慎买家'],
    notSuitableFor: ['在自然月最后几天购买却以为首月流量会顺延到下个月的新手'],
    preBuyQuestions: [
      '当前月付及 120GB 年付档的实时售价与优惠码 sx0077 新客限制是什么？',
      '流量刷新日是按购买日顺延 30 天，还是固定自然月 1 号？',
      '当月流量提前用尽后是否支持单独重置，重置费用如何计算？'
    ],
    entryPlanSummary: '参考月原价 ¥23（历史折后 ¥16.1 线索）',
    traffic: '历史年付线索每月 120GB（月付实时额度以官网为准）',
    annualSummary: '历史年付每月 120GB（未给总价，须登录结账页确认）',
    multiplier: '待结账页核对（自动选路需留意节点倍率）',
    resetCycle: '购买前重点核实购买日顺延 vs 自然月 1 号',
    routes: 'IEPL 线路与自动选路线索',
    protocols: '以官网订阅说明为准',
    regions: '常规主流地区（以登录后台为准）',
    nodeCount: '以官网实时节点表为准',
    deviceLimit: '需登录后台核对',
    supportedSystems: 'Windows / macOS / iOS / Android',
    supportedClients: '购买前核对 Clash Verge Rev、Shadowrocket 与 v2rayN 支持',
    aiSupport: '取决于实际落地地区与账号条件',
    streamingSupport: '无未实测解锁保证',
    paymentMethods: '以官网结账页为准',
    refundPolicy: '以官网服务条款为准',
    coupon: 'sx0077',
    couponConditions: '历史优惠码线索，需核对新客限制与续费原价',
    relatedArticles: [
      { title: '每 30 天重置和自然月重置，碰到二月有什么区别？', link: '/guides/reset/' },
      { title: '2027 机场推荐前瞻｜跨年续费时要看什么', link: '/year/2027/' }
    ],
    relatedBrands: ['speedworld', 'edgenova', 'liulianyun'],
    sources: ['src-user-links', 'src-ref-a', 'src-ref-b', 'src-owner-archive'],
    dataStatus: 'third_party'
  }
];

export const BRANDS: Brand[] = RAW_BRANDS.map((raw) => {
  const logoMeta = BRAND_LOGOS[raw.id];
  const linkMeta = BRAND_LINKS.find((l) => l.brandId === raw.id)!;
  const brandPlans = ALL_PLANS.filter((p) => p.brandId === raw.id);
  const faq = BRAND_FAQS[raw.id] || [];
  const orderStr = String(raw.displayOrder).padStart(2, '0');

  return {
    ...raw,
    pinned: raw.id === 'edgenova',
    priority: raw.id === 'edgenova' ? 0 : raw.displayOrder,
    order: orderStr,
    orderNum: raw.displayOrder,
    sealChar: logoMeta?.sealChar || raw.name.slice(0, 1),
    logo: logoMeta?.logo || null,
    logoSource: logoMeta?.logoSource || '临时单字章',
    logoStatus: logoMeta?.logoStatus || 'temporary-seal',
    affiliateUrl: linkMeta.affiliateUrl,
    affiliateUrls: linkMeta.affiliateUrls,
    intro: raw.description,
    plans: brandPlans,
    monthlyPlans: brandPlans.filter((p) => p.payCycle === 'monthly'),
    annualPlans: brandPlans.filter((p) => p.payCycle === 'yearly'),
    oneTimePlans: brandPlans.filter((p) => p.payCycle === 'one-time'),
    faq,
    verifiedAt: '2026-12-18',
    updatedAt: '2026-12-18'
  };
});

export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getPlansByBrandId(brandId: string): BrandPlan[] {
  return ALL_PLANS.filter((p) => p.brandId === brandId);
}
