import fs from 'node:fs';
import { AI_TOOLS } from '../docs/data/ai-tools.ts';
import { BRAND_LOGOS } from '../docs/data/brand-logos.ts';

const BRANDS = JSON.parse(fs.readFileSync('data/brands.json', 'utf8'));

const checkRaw = fs.readFileSync('reports/check-site-v4.json', 'utf8').replace(/^\uFEFF/, '');
const check = JSON.parse(checkRaw);
const cjkMap = new Map(check.map((c) => [c.file, c.cjkChars]));

// 1. article-word-count.csv (all 152 pages)
const wcHeader = 'file,url,section,cjkChars,meets_5000\n';
const wcRows = check.map((p) => {
  const url = '/' + p.file.replace(/index\.md$/, '').replace(/^index\.md$/, '');
  const sec = p.file.includes('/') ? p.file.split('/')[0] : 'root';
  return [p.file, url, sec, p.cjkChars, p.cjkChars >= 5000 ? 'yes' : 'no'].join(',');
});
fs.writeFileSync('reports/article-word-count.csv', '\uFEFF' + wcHeader + wcRows.join('\n'), 'utf8');

// 2. ai-tool-inventory.csv (36 tools)
const aiHeader = 'slug,name,category,vendor,officialUrl,logoPath,logoStatus,profileUrl,cjkChars,status\n';
const aiRows = AI_TOOLS.map((t) => {
  const f = `ai/tools/${t.slug}/index.md`;
  const cjk = cjkMap.get(f) || 0;
  return [
    t.slug,
    `"${t.name}"`,
    t.category,
    `"${t.vendor}"`,
    t.officialUrl,
    t.logo || 'none',
    t.logoStatus,
    `/ai/tools/${t.slug}/`,
    cjk,
    `"${t.status}"`
  ].join(',');
});
fs.writeFileSync('reports/ai-tool-inventory.csv', '\uFEFF' + aiHeader + aiRows.join('\n'), 'utf8');

// 3. logo-asset-audit.csv (12 airports + 36 AI tools)
const logoHeader = 'assetType,slug,name,localPath,sourceDescription,verifiedDate,format,status\n';
const airportRows = BRANDS.map((b) => {
  const m = BRAND_LOGOS[b.id];
  return ['airport', b.slug, `"${b.name}"`, m.logo, `"${m.logoSource}"`, '2026-12-18', m.format, m.logoStatus].join(',');
});
const aiLogoRows = AI_TOOLS.map((t) => {
  const fmt = t.logo ? (t.logo.endsWith('.svg') ? 'image/svg+xml' : t.logo.endsWith('.png') ? 'image/png' : 'image/x-icon') : 'text-seal';
  return ['ai_tool', t.slug, `"${t.name}"`, t.logo || 'none', `"${t.logoSource}"`, t.updatedAt, fmt, t.logoStatus].join(',');
});
fs.writeFileSync('reports/logo-asset-audit.csv', '\uFEFF' + logoHeader + [...airportRows, ...aiLogoRows].join('\n'), 'utf8');

// 4. ai-internal-links.csv & chooser-internal-links.csv
const linkLines = fs.readFileSync('reports/internal-link-map.csv', 'utf8').replace(/^\uFEFF/, '').trim().split('\n');
const linkHeader = linkLines[0];
const aiLinks = linkLines.slice(1).filter((l) => l.startsWith('/ai/') || l.includes(',/ai/'));
const chooserLinks = linkLines.slice(1).filter((l) => l.startsWith('/guides/') || l.includes(',/guides/'));
fs.writeFileSync('reports/ai-internal-links.csv', '\uFEFF' + [linkHeader, ...aiLinks].join('\n'), 'utf8');
fs.writeFileSync('reports/chooser-internal-links.csv', '\uFEFF' + [linkHeader, ...chooserLinks].join('\n'), 'utf8');

console.log('Guides CJK:');
check.filter((f) => f.file.startsWith('guides/')).forEach((f) => console.log(' ', f.file, f.cjkChars));
console.log('AI Pillar Guides CJK:');
check.filter((f) => f.file.startsWith('ai/') && !f.file.startsWith('ai/tools/')).forEach((f) => console.log(' ', f.file, f.cjkChars));
console.log('Total 5000+ pages:', check.filter((f) => f.cjkChars >= 5000).map((f) => `${f.file}:${f.cjkChars}`));
console.log('AI internal links:', aiLinks.length, 'Chooser internal links:', chooserLinks.length);
