const brands = [
  { order: '01', name: '边缘节点', slug: 'edgenova', url: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9' },
  { order: '02', name: '极连云', slug: 'jilianyun', url: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5' },
  { order: '03', name: '光年梯', slug: 'guangnianti', url: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz' },
  { order: '04', name: '速界', slug: 'speedworld', url: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY' },
  { order: '05', name: '快狸', slug: 'kuaili', url: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU' },
  { order: '06', name: '可信云', slug: 'kexinyun', url: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx' },
  { order: '07', name: '云界线', slug: 'yunjiexian', url: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT' },
  { order: '08', name: '大佬云', slug: 'dalaoyun', url: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf' },
  { order: '09', name: '环球梯', slug: 'huanqiuti', url: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF' },
  { order: '10', name: '闪电鼠', slug: 'shandianshu', url: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9' },
  { order: '11', name: '榴莲云', slug: 'liulianyun', url: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v' },
  { order: '12', name: '神行加速', slug: 'shenxing', url: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO' },
];

async function probe(item) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(item.url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const text = await res.text();
    const titleMatch = text.match(/<title[^>]*>([^<]*)<\/title>/i);
    const icons = [...text.matchAll(/<link[^>]+rel=["'][^"']*icon[^"']*["'][^>]*href=["']([^"']+)["']/gi)].map(m => m[1]);
    return {
      order: item.order,
      name: item.name,
      slug: item.slug,
      status: res.status,
      finalUrl: res.url,
      title: titleMatch ? titleMatch[1].trim() : '',
      icons,
      snippetLength: text.length
    };
  } catch (err) {
    return {
      order: item.order,
      name: item.name,
      slug: item.slug,
      error: err.message
    };
  } finally {
    clearTimeout(timer);
  }
}

const results = await Promise.all(brands.map(probe));
console.log(JSON.stringify(results, null, 2));
