import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

fs.mkdirSync('data', { recursive: true });
const tmpFile = path.resolve('reports/.tmp-brands-bundle.mjs');

await esbuild.build({
  entryPoints: ['docs/data/brands.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: tmpFile
});

const { BRANDS, ALL_PLANS, BRAND_SOURCES, BRAND_LINKS } = await import(pathToFileURL(tmpFile).href);
fs.unlinkSync(tmpFile);

const tierMap = {
  official: 'A',
  user_provided: 'C',
  historical: 'C',
  third_party: 'D',
  editorial: 'D',
  measured: 'A',
  unknown: 'D'
};

const brandsJson = BRANDS.map((b) => ({
  id: b.id,
  slug: b.slug,
  name: b.name,
  officialEnglishName: b.officialEnglishName,
  displayOrder: b.displayOrder,
  featured: b.featured,
  logo: b.logo,
  logoStatus: b.logoStatus,
  logoSource: b.logoSource,
  shortIntro: b.shortIntro,
  description: b.description,
  entryPlanSummary: b.entryPlanSummary,
  traffic: b.traffic,
  annualSummary: b.annualSummary,
  multiplier: null,
  resetCycle: b.resetCycle,
  routes: b.routes,
  protocols: b.protocols === '以官网订阅说明为准' ? null : b.protocols,
  regions: b.regions,
  supportedClients: b.supportedClients,
  deviceLimit: b.deviceLimit,
  refundPolicy: null,
  affiliateUrl: b.affiliateUrl,
  credibilityTier: tierMap[b.dataStatus] || 'D',
  dataStatus: b.dataStatus,
  verifiedAt: b.verifiedAt,
  updatedAt: b.updatedAt
}));

const plansJson = ALL_PLANS.map((p) => ({
  ...p,
  credibilityTier: tierMap[p.evidenceLevel] || 'D'
}));

const sourcesJson = BRAND_SOURCES.map((s) => ({
  ...s,
  credibilityTier: tierMap[s.evidenceLevel] || 'D'
}));

const observationsJson = BRAND_LINKS.map((l) => ({
  brandId: l.brandId,
  probeDate: l.probeDate,
  probeStatus: l.probeStatus,
  affiliateUrl: l.affiliateUrl,
  credibilityTier: 'A',
  note:
    l.probeStatus === 'reachable-loader'
      ? '公开 HTTP GET 返回 200（前端线路检测页），未公开免登录套餐 API'
      : '公开 HTTP GET 8 秒超时，保留站长指定原样注册链接'
}));

const changesJson = [
  {
    date: '2026-12-18',
    type: 'initial-build',
    summary: '完成 12 家品牌数据库建档、WebP Logo 本地化、69 页静态站构建与 SEO/Schema 审计',
    affectedUrls: ['/', '/brands/*', '/ranking/', '/choose/', '/compare/', '/tools/', '/year/2026/', '/year/2027/']
  }
];

fs.writeFileSync('data/brands.json', JSON.stringify(brandsJson, null, 2));
fs.writeFileSync('data/plans.json', JSON.stringify(plansJson, null, 2));
fs.writeFileSync('data/sources.json', JSON.stringify(sourcesJson, null, 2));
fs.writeFileSync('data/observations.json', JSON.stringify(observationsJson, null, 2));
fs.writeFileSync('data/changes.json', JSON.stringify(changesJson, null, 2));

console.log('Exported data/*.json:', {
  brands: brandsJson.length,
  plans: plansJson.length,
  sources: sourcesJson.length,
  observations: observationsJson.length,
  changes: changesJson.length
});
