import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('docs/.vitepress/dist');
const DOCS = path.resolve('docs');

function walk(dir, ext, skipDirs = []) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.includes(e.name)) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(f, ext, skipDirs));
    else if (e.name.endsWith(ext)) out.push(f);
  }
  return out;
}

// 1. url-inventory.csv from real dist HTML
const htmlFiles = walk(DIST, '.html');
const urlRows = ['url,file,status,indexable,title,h1_count,canonical,schema_types'];
for (const f of htmlFiles) {
  const rel = path.relative(DIST, f).replace(/\\/g, '/');
  const html = fs.readFileSync(f, 'utf8');
  const url = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '');
  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || '';
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  const canon = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) || [])[1] || '';
  const noindex = html.includes('noindex');
  const schemas = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => {
      try {
        const obj = JSON.parse(m[1]);
        if (obj['@graph']) return obj['@graph'].map((g) => g['@type']).join('+');
        return obj['@type'] || 'jsonld';
      } catch {
        return 'invalid';
      }
    })
    .join(';');
  urlRows.push([url, rel, rel === '404.html' ? 404 : 200, !noindex, `"${title.replace(/"/g, '""')}"`, h1Count, canon, `"${schemas}"`].join(','));
}
fs.writeFileSync('reports/url-inventory.csv', urlRows.join('\n'));

// 2. content-inventory.csv & internal-link-map.csv from docs/*.md
const mdFiles = walk(DOCS, '.md', ['.vitepress', 'public', 'data']);
const contentRows = ['file,url,title,cjk_chars,internal_link_count'];
const linkRows = ['source_url,target_url'];

for (const f of mdFiles) {
  const rel = path.relative(DOCS, f).replace(/\\/g, '/');
  const raw = fs.readFileSync(f, 'utf8');
  const url = rel === 'index.md' ? '/' : '/' + rel.replace(/index\.md$/, '').replace(/\.md$/, '');
  const titleMatch = raw.match(/^title:\s*(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : rel;
  let text = raw
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/^#{1,6}\s+.*$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;

  const links = [...raw.matchAll(/\[[^\]]+\]\((\/[^)#\s]+)\)/g)].map((m) => m[1]);
  for (const tgt of new Set(links)) {
    linkRows.push([url, tgt].join(','));
  }
  contentRows.push([rel, url, `"${title.replace(/"/g, '""')}"`, cjk, new Set(links).size].join(','));
}
fs.writeFileSync('reports/content-inventory.csv', contentRows.join('\n'));
fs.writeFileSync('reports/internal-link-map.csv', linkRows.join('\n'));

// 3. brand-verification.csv from data/brands.json
const brands = JSON.parse(fs.readFileSync('data/brands.json', 'utf8'));
const bvRows = ['order,slug,name,featured,logo_status,credibility_tier,data_status,affiliate_url,verified_at'];
for (const b of brands) {
  bvRows.push([b.displayOrder, b.slug, b.name, b.featured, b.logoStatus, b.credibilityTier, b.dataStatus, b.affiliateUrl, b.verifiedAt].join(','));
}
fs.writeFileSync('reports/brand-verification.csv', bvRows.join('\n'));

console.log('Generated CSV reports:', {
  urls: urlRows.length - 1,
  contents: contentRows.length - 1,
  links: linkRows.length - 1,
  brands: bvRows.length - 1
});
