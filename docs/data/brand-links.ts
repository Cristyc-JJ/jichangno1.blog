export interface BrandAffiliateLink {
  brandId: string;
  affiliateUrl: string;
  affiliateUrls?: string[];
  internalPath: string;
  rel: 'sponsored nofollow noopener noreferrer';
  target: '_blank';
  probeStatus: 'reachable-loader' | 'timeout';
  probeDate: string;
}

export const BRAND_LINKS: BrandAffiliateLink[] = [
  {
    brandId: 'edgenova',
    affiliateUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    affiliateUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9'
    ],
    internalPath: '/brands/edgenova/',
    rel: 'sponsored nofollow noopener noreferrer',
    target: '_blank',
    probeStatus: 'reachable-loader',
    probeDate: '2026-12-23'
  },
  { brandId: 'jilianyun', affiliateUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5', internalPath: '/brands/jilianyun/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'timeout', probeDate: '2026-12-18' },
  { brandId: 'guangnianti', affiliateUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz', internalPath: '/brands/guangnianti/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'reachable-loader', probeDate: '2026-12-18' },
  { brandId: 'speedworld', affiliateUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY', internalPath: '/brands/speedworld/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'timeout', probeDate: '2026-12-18' },
  { brandId: 'kuaili', affiliateUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU', internalPath: '/brands/kuaili/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'reachable-loader', probeDate: '2026-12-18' },
  { brandId: 'kexinyun', affiliateUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx', internalPath: '/brands/kexinyun/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'reachable-loader', probeDate: '2026-12-18' },
  { brandId: 'yunjiexian', affiliateUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT', internalPath: '/brands/yunjiexian/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'timeout', probeDate: '2026-12-18' },
  { brandId: 'dalaoyun', affiliateUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf', internalPath: '/brands/dalaoyun/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'timeout', probeDate: '2026-12-18' },
  { brandId: 'huanqiuti', affiliateUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF', internalPath: '/brands/huanqiuti/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'timeout', probeDate: '2026-12-18' },
  { brandId: 'shandianshu', affiliateUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9', internalPath: '/brands/shandianshu/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'reachable-loader', probeDate: '2026-12-18' },
  { brandId: 'liulianyun', affiliateUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v', internalPath: '/brands/liulianyun/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'timeout', probeDate: '2026-12-18' },
  { brandId: 'shenxing', affiliateUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO', internalPath: '/brands/shenxing/', rel: 'sponsored nofollow noopener noreferrer', target: '_blank', probeStatus: 'timeout', probeDate: '2026-12-18' }
];
