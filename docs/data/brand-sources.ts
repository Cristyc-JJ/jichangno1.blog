export type EvidenceLevel =
  | 'user_provided'
  | 'official'
  | 'third_party'
  | 'historical'
  | 'editorial'
  | 'measured'
  | 'unknown';

export interface SourceRecord {
  id: string;
  evidenceLevel: EvidenceLevel;
  label: string;
  date: string;
  url?: string;
  note: string;
}

export const BRAND_SOURCES: SourceRecord[] = [
  {
    id: 'src-user-links',
    evidenceLevel: 'user_provided',
    label: '站长指定收录清单与商业入口',
    date: '2026-12-18',
    note: '十二家固定收录顺序、唯一主推（仅边缘节点）及原样注册链接均由站长直接提供。'
  },
  {
    id: 'src-official-probe',
    evidenceLevel: 'official',
    label: '公开入口 HTTP 探测',
    date: '2026-12-18',
    note: '对 12 个注册入口执行公开 HTTP GET 探测；边缘节点、光年梯、快狸、可信云、闪电鼠返回 200 前端线路检测页，其余 7 家 8 秒超时。'
  },
  {
    id: 'src-ref-a',
    evidenceLevel: 'third_party',
    label: '公开历史参数与品牌图形档案 A',
    date: '2026-12-18',
    note: '仅作历史参数、套餐线索与品牌图形核验参考，不作为本站独立实测结论。'
  },
  {
    id: 'src-ref-b',
    evidenceLevel: 'third_party',
    label: '公开历史套餐与资料档案 B',
    date: '2026-12-18',
    note: '仅作知识结构、历史套餐线索与品牌图形核验参考，不作为本站独立实测结论。'
  },
  {
    id: 'src-owner-archive',
    evidenceLevel: 'historical',
    label: '站长历史归档资料 V2.2',
    date: '2026-12-18',
    note: '历史档位与线路记录线索（含行号归档），部分字段与第三方存在差异，已逐项在冲突清单标注。'
  },
  {
    id: 'src-editorial',
    evidenceLevel: 'editorial',
    label: '机场No.1 编辑方法论分析',
    date: '2026-12-18',
    note: '基于流量倍率、周期重置日历、并发与客户端兼容性的客观推演与选购核查建议。'
  }
];
