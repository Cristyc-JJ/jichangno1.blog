import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('docs/.vitepress/dist');
const HOSTNAME = 'https://jichangno1.blog';

const EXPECTED_AFFILIATES = [
  'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
  'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
  'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
  'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
  'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
  'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
  'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
  'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
  'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
  'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
  'https://fugui0077.shenxingaff.com/#/?code=5L345JjO'
];

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist directory not found:', DIST_DIR);
  process.exit(1);
}

const htmlFiles = walkHtml(DIST_DIR);
const issues = [];
const titles = new Map();
const foundAffiliates = new Set();

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  if (!html.includes('lang="zh-CN"')) {
    issues.push({ file: rel, issue: 'Missing lang="zh-CN"' });
  }

  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) {
    issues.push({ file: rel, issue: 'Missing <title>' });
  } else if (rel !== '404.html') {
    if (titles.has(title)) {
      issues.push({ file: rel, issue: `Duplicate title with ${titles.get(title)}: ${title}` });
    } else {
      titles.set(title, rel);
    }
  }

  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1 && rel !== '404.html') {
    issues.push({ file: rel, issue: `Expected 1 <h1>, found ${h1Count}` });
  }

  if (rel !== '404.html') {
    const canonMatch = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
    if (!canonMatch || !canonMatch[1].startsWith(HOSTNAME)) {
      issues.push({ file: rel, issue: 'Missing or invalid canonical URL' });
    }
  }

  // Check affiliate links and rel attributes
  const anchorMatches = [...html.matchAll(/<a\b([^>]*?)href="([^"]+)"([^>]*)>/gi)];
  for (const m of anchorMatches) {
    const attrs = `${m[1]} ${m[3]}`;
    const href = m[2];
    if (EXPECTED_AFFILIATES.includes(href)) {
      foundAffiliates.add(href);
      if (!attrs.includes('sponsored') || !attrs.includes('nofollow') || !attrs.includes('noopener')) {
        issues.push({ file: rel, issue: `Affiliate link missing required rel attributes: ${href}` });
      }
    }
  }

  // Check internal links exist
  for (const m of anchorMatches) {
    const href = m[2];
    if (href.startsWith('/') && !href.startsWith('//') && !href.includes('#')) {
      const clean = href.split('?')[0];
      if (clean === '/sitemap.xml' || clean === '/robots.txt') continue;
      const target1 = path.join(DIST_DIR, clean, 'index.html');
      const target2 = path.join(DIST_DIR, clean.replace(/\/$/, '') + '.html');
      const target3 = path.join(DIST_DIR, clean);
      if (!fs.existsSync(target1) && !fs.existsSync(target2) && !fs.existsSync(target3)) {
        issues.push({ file: rel, issue: `Broken internal link: ${href}` });
      }
    }
  }
}

for (const aff of EXPECTED_AFFILIATES) {
  if (!foundAffiliates.has(aff)) {
    issues.push({ file: 'GLOBAL', issue: `Affiliate URL not found in rendered HTML: ${aff}` });
  }
}

const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
const robotsPath = path.join(DIST_DIR, 'robots.txt');
if (!fs.existsSync(sitemapPath)) issues.push({ file: 'sitemap.xml', issue: 'Missing sitemap.xml' });
if (!fs.existsSync(robotsPath)) issues.push({ file: 'robots.txt', issue: 'Missing robots.txt' });

const summary = {
  totalHtmlPages: htmlFiles.length,
  affiliatesFound: foundAffiliates.size,
  sitemapExists: fs.existsSync(sitemapPath),
  robotsExists: fs.existsSync(robotsPath),
  issueCount: issues.length,
  issues
};

fs.writeFileSync('reports/static-audit.json', JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
if (issues.length > 0) process.exitCode = 1;
