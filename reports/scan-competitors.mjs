import fs from 'node:fs';

const TARGETS = [
  'https://www.findjichang.com/',
  'https://www.findjichang.com/ranking/',
  'https://jichangmom.mom/ranking/',
  'https://jichangmom.mom/tier-list/',
  'https://ab.blog/airport-recommendation/'
];

async function scan(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: ctrl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const html = await res.text();
    const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || '';
    const desc = (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || [])[1] || '';
    const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
    const h2 = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim()).slice(0, 15);
    const schemas = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m => {
      try { return JSON.parse(m[1])['@type'] || 'parsed'; } catch { return 'invalid'; }
    });
    const navLinks = [...html.matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)]
      .slice(0, 30)
      .map(m => ({ href: m[1], text: m[2].replace(/<[^>]+>/g, '').trim().slice(0, 30) }));
    const canonical = (html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) || [])[1] || '';
    return {
      url,
      finalUrl: res.url,
      status: res.status,
      htmlLength: html.length,
      title,
      desc,
      canonical,
      h1,
      h2,
      schemas,
      navSample: navLinks.slice(0, 12)
    };
  } catch (err) {
    return { url, status: 0, error: err.message };
  } finally {
    clearTimeout(t);
  }
}

const results = await Promise.all(TARGETS.map(scan));
fs.writeFileSync('reports/competitor-scan-raw.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results.map(r => ({
  url: r.url,
  status: r.status,
  error: r.error,
  title: r.title,
  h1: r.h1,
  schemas: r.schemas,
  htmlLength: r.htmlLength
})), null, 2));
