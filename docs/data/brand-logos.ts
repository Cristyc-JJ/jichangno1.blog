export interface BrandLogoMeta {
  brandId: string;
  logo: string;
  sealChar: string;
  logoStatus: 'verified' | 'temporary-seal' | 'missing';
  logoSource: string;
  format: 'image/webp' | 'image/svg+xml' | 'image/png';
}

export const BRAND_LOGOS: Record<string, BrandLogoMeta> = {
  edgenova: {
    brandId: 'edgenova',
    logo: '/brand-logos/edgenova.webp',
    sealChar: '边',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（EdgeNova），无第三方水印',
    format: 'image/webp'
  },
  jilianyun: {
    brandId: 'jilianyun',
    logo: '/brand-logos/jilianyun.webp',
    sealChar: '极',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（极连云 JILIANYUN），无第三方水印',
    format: 'image/webp'
  },
  guangnianti: {
    brandId: 'guangnianti',
    logo: '/brand-logos/guangnianti.webp',
    sealChar: '光',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（光年梯机场），无第三方水印',
    format: 'image/webp'
  },
  speedworld: {
    brandId: 'speedworld',
    logo: '/brand-logos/speedworld.webp',
    sealChar: '速',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（速界），无第三方水印',
    format: 'image/webp'
  },
  kuaili: {
    brandId: 'kuaili',
    logo: '/brand-logos/kuaili.webp',
    sealChar: '快',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（快狸），无第三方水印',
    format: 'image/webp'
  },
  kexinyun: {
    brandId: 'kexinyun',
    logo: '/brand-logos/kexinyun.webp',
    sealChar: '可',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（可信云），无第三方水印',
    format: 'image/webp'
  },
  yunjiexian: {
    brandId: 'yunjiexian',
    logo: '/brand-logos/yunjiexian.webp',
    sealChar: '云',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（云界线），无第三方水印',
    format: 'image/webp'
  },
  dalaoyun: {
    brandId: 'dalaoyun',
    logo: '/brand-logos/dalaoyun.webp',
    sealChar: '大',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（大佬云），无第三方水印',
    format: 'image/webp'
  },
  huanqiuti: {
    brandId: 'huanqiuti',
    logo: '/brand-logos/huanqiuti.webp',
    sealChar: '环',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（环球梯），无第三方水印',
    format: 'image/webp'
  },
  shandianshu: {
    brandId: 'shandianshu',
    logo: '/brand-logos/shandianshu.webp',
    sealChar: '闪',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（闪电鼠），无第三方水印',
    format: 'image/webp'
  },
  liulianyun: {
    brandId: 'liulianyun',
    logo: '/brand-logos/liulianyun.webp',
    sealChar: '榴',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（榴莲云），无第三方水印',
    format: 'image/webp'
  },
  shenxing: {
    brandId: 'shenxing',
    logo: '/brand-logos/shenxing.webp',
    sealChar: '神',
    logoStatus: 'verified',
    logoSource: '核验后本地化保存 WebP 品牌图（神行加速），无第三方水印',
    format: 'image/webp'
  }
};
