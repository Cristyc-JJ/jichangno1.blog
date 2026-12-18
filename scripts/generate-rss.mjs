import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('docs/.vitepress/dist');
const HOSTNAME = 'https://jichangno1.blog';

const items = [
  { title: '机场推荐榜｜2026 年 12 家品牌对比与 2027 选购指南', link: `${HOSTNAME}/`, desc: '12 家机场套餐与使用条件透明对照。' },
  { title: '边缘节点怎么样｜月付刷新与不限时流量包选购档案', link: `${HOSTNAME}/brands/edgenova/`, desc: '本站唯一主推品牌边缘节点完整档案。' },
  { title: '2026机场推荐｜2026 年 12 家品牌套餐线索与常规档回顾', link: `${HOSTNAME}/year/2026/`, desc: '2026 年有明确整理日期的套餐线索回顾。' },
  { title: '2027机场推荐前瞻｜跨年续费与长期订阅核查清单', link: `${HOSTNAME}/year/2027/`, desc: '2027 年跨年续费、周期重置与迁移核对。' },
  { title: '极连云和光年梯同价时，10GB 差额什么时候有用？', link: `${HOSTNAME}/choose/same-budget/`, desc: '按月用量 65/105/130GB 三组情境核算流量缺口。' },
  { title: '100GB 实际能用多少？拆开双向计费、倍率与重置日期', link: `${HOSTNAME}/guides/traffic/`, desc: '算清单双向计费与节点倍率损耗。' }
];

const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>机场No.1</title>
    <link>${HOSTNAME}/</link>
    <description>机场No.1 整理 12 家机场套餐与使用条件、流量成本计算、客户端教程与故障排查。</description>
    <language>zh-CN</language>
    ${items
      .map(
        (i) => `<item>
      <title><![CDATA[${i.title}]]></title>
      <link>${i.link}</link>
      <guid>${i.link}</guid>
      <description><![CDATA[${i.desc}]]></description>
    </item>`
      )
      .join('\n    ')}
  </channel>
</rss>
`;

if (fs.existsSync(DIST_DIR)) {
  fs.writeFileSync(path.join(DIST_DIR, 'rss.xml'), rss, 'utf8');
  console.log('Generated rss.xml in dist');
}
