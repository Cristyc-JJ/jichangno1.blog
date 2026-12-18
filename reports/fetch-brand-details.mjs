import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('reports/ref-logos-check');
fs.mkdirSync(OUT_DIR, { recursive: true });

const fqImgs = [
  'bianyuanjiedian.webp', 'jilianyun.webp', 'guangnianti.webp', 'sujie.webp',
  'kuaili.webp', 'kexinyun.webp', 'yunjiexian.webp', 'dalaoyun.webp',
  'huanqiuti.webp', 'shandianshu.webp', 'liulianyun.webp', 'shenxingjiasu.webp'
];

const ssrImgs = [
  'edgenova.webp', 'jiliancloud.webp', 'lightyear.webp', 'speedworld.webp',
  'kuaili.webp', 'kosing.webp', 'yunjiexian.webp', 'dalaoyun.webp',
  'huanqiuti.webp', 'shandianshu.webp', 'liulianyun.webp', 'shenxing.webp'
];

const logoReport = [];

for (let i = 0; i < 12; i++) {
  const fqUrl = `https://fanqiangjichang.cc/images/brands/${fqImgs[i]}`;
  const ssrUrl = `https://jichangssr.vip/images/brands/${ssrImgs[i]}`;
  for (const [site, url, name] of [['fq', fqUrl, fqImgs[i]], ['ssr', ssrUrl, ssrImgs[i]]]) {
    try {
      const res = await fetch(url);
      const buf = Buffer.from(await res.arrayBuffer());
      const outPath = path.join(OUT_DIR, `${site}-${name}`);
      fs.writeFileSync(outPath, buf);
      logoReport.push({ site, name, status: res.status, contentType: res.headers.get('content-type'), bytes: buf.length, outPath });
    } catch (e) {
      logoReport.push({ site, name, error: e.message });
    }
  }
}

fs.writeFileSync('reports/ref-logos-check/summary.json', JSON.stringify(logoReport, null, 2));
console.log('Downloaded', logoReport.length, 'logo candidates');
