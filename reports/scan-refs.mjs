import fs from 'node:fs';

const REFS = [
  { name: 'fanqiangjichang', base: 'https://fanqiangjichang.cc' },
  { name: 'jichangssr', base: 'https://jichangssr.vip' }
];

const BRAND_KEYWORDS = [
  '边缘节点', '极连云', '光年梯', '速界', '快狸', '可信云',
  '云界线', '大佬云', '环球梯', '闪电鼠', '榴莲云', '神行加速'
];

async function fetchText(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    return { status: res.status, text: await res.text(), url: res.url };
  } catch (err) {
    return { status: 0, error: err.message, url };
  } finally {
    clearTimeout(t);
  }
}

const output = {};

for (const ref of REFS) {
  const home = await fetchText(ref.base + '/');
  const robots = await fetchText(ref.base + '/robots.txt');
  const sitemap = await fetchText(ref.base + '/sitemap-index.xml');
  const sitemapAlt = sitemap.status === 200 ? sitemap : await fetchText(ref.base + '/sitemap.xml');

  const html = home.text || '';
  const internalUrls = new Set();
  for (const m of html.matchAll(/href=["']([^"']+)["']/gi)) {
    const href = m[1];
    if (href.startsWith('/') && !href.startsWith('//') && !href.includes('.css') && !href.includes('.js')) {
      internalUrls.add(ref.base + href.split('#')[0]);
    } else if (href.startsWith(ref.base)) {
      internalUrls.add(href.split('#')[0]);
    }
  }

  // Also parse sitemap URLs if present
  const sitemapUrls = [];
  if (sitemapAlt.text) {
    for (const m of sitemapAlt.text.matchAll(/<loc>([^<]+)<\/loc>/gi)) {
      sitemapUrls.push(m[1]);
    }
  }

  // Extract images / logos from home
  const homeImgs = [];
  for (const m of html.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)) {
    homeImgs.push(m[1]);
  }

  // Find candidate brand detail pages from internalUrls + sitemapUrls
  const allCandidates = [...new Set([...internalUrls, ...sitemapUrls])];
  const brandPages = allCandidates.filter((u) =>
    /edgenova|jilian|guangnian|speedworld|kuaili|kexin|yunjiexian|dalaoyun|huanqiu|shandianshu|liulian|shenxing|brand|airport|jichang|review/i.test(u)
  ).slice(0, 30);

  const brandDetails = [];
  for (const bp of brandPages) {
    const page = await fetchText(bp);
    const pHtml = page.text || '';
    const title = (pHtml.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || '';
    const h1 = (pHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.replace(/<[^>]+>/g, '').trim() || '';
    const imgs = [...pHtml.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1]);
    const matchedBrands = BRAND_KEYWORDS.filter((k) => pHtml.includes(k));
    // Extract price/traffic snippets (¥... / GB)
    const prices = [...new Set([...pHtml.matchAll(/(?:¥|￥)\s*\d+(?:\.\d+)?/g)].map((m) => m[0]))].slice(0, 12);
    const traffics = [...new Set([...pHtml.matchAll(/\d+\s*(?:GB|TB)/gi)].map((m) => m[0]))].slice(0, 12);
    const coupons = [...new Set([...pHtml.matchAll(/(?:xk808|JLY888|GNT80|sujie888|kl888|kxy80|yjx888|dly88|HQ66|sd88|ll88|sx0077)/gi)].map((m) => m[0]))];
    brandDetails.push({
      url: bp,
      status: page.status,
      title: title.trim(),
      h1,
      matchedBrands,
      prices,
      traffics,
      coupons,
      imgs: [...new Set(imgs)].slice(0, 15)
    });
  }

  output[ref.name] = {
    homeStatus: home.status,
    robotsStatus: robots.status,
    robotsPreview: (robots.text || '').slice(0, 400),
    sitemapUrlCount: sitemapUrls.length,
    sitemapUrlsSample: sitemapUrls.slice(0, 25),
    homeImgs: [...new Set(homeImgs)].slice(0, 25),
    brandDetails
  };
}

fs.writeFileSync('reports/reference-brand-audit.json', JSON.stringify(output, null, 2));
console.log('Saved reports/reference-brand-audit.json');
for (const [k, v] of Object.entries(output)) {
  console.log(k, {
    homeStatus: v.homeStatus,
    robotsStatus: v.robotsStatus,
    sitemapUrlCount: v.sitemapUrlCount,
    brandPagesScanned: v.brandDetails.length,
    homeImgsCount: v.homeImgs.length
  });
}
