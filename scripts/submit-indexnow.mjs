import fs from 'node:fs';

const HOST = 'jichangno1.blog';
const KEY = '5cbb87da8f104fa2a3c8f329cd18a2b4';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = 'docs/.vitepress/dist/sitemap.xml';

const sitemap = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);

if (urlList.length === 0) {
  console.error('No URLs found in sitemap.xml. Run npm run build first.');
  process.exit(1);
}

const keyRes = await fetch(KEY_LOCATION);
if (!keyRes.ok) {
  console.error(`Live key file not reachable yet: ${KEY_LOCATION} -> HTTP ${keyRes.status}`);
  process.exit(2);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
});

const body = await res.text();
console.log('IndexNow submission result:', {
  status: res.status,
  statusText: res.statusText,
  urlCount: urlList.length,
  body: body || '(empty)'
});

if (!res.ok) {
  process.exit(1);
}
