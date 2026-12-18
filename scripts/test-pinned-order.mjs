import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

const tmpBrands = path.resolve('reports/.tmp-test-brands.mjs');
const tmpSort = path.resolve('reports/.tmp-test-sort.mjs');

await esbuild.build({
  entryPoints: ['docs/data/brands.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: tmpBrands
});

await esbuild.build({
  entryPoints: ['docs/data/brand-sort.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: tmpSort
});

const { BRANDS } = await import(pathToFileURL(tmpBrands).href);
const { getSortedBrands, filterAndSortBrands, searchBrands, getRelatedBrands } = await import(
  pathToFileURL(tmpSort).href
);

try {
  // 1. Default order
  const def = getSortedBrands(BRANDS, 'default');
  assert.equal(def.length, 12);
  assert.equal(def[0].id, 'edgenova');
  assert.equal(def[0].pinned, true);
  assert.equal(def[0].priority, 0);

  // 2. Price ascending: EdgeNova MUST stay #1, while group 2 sorts by price ascending (e.g. kuaili/kexinyun ¥15 first in group 2)
  const priceAsc = getSortedBrands(BRANDS, 'price-asc');
  assert.equal(priceAsc[0].id, 'edgenova', 'EdgeNova must remain #1 on price-asc');
  assert.equal(priceAsc[1].monthlyPlans[0].payAmount, 15, 'Group 2 should sort by lowest price');

  // 3. Price descending: EdgeNova MUST stay #1
  const priceDesc = getSortedBrands(BRANDS, 'price-desc');
  assert.equal(priceDesc[0].id, 'edgenova', 'EdgeNova must remain #1 on price-desc');
  assert.equal(priceDesc[1].id, 'speedworld', 'Group 2 highest monthly reference ¥25 should be #2');

  // 4. Traffic descending: EdgeNova MUST stay #1
  const trafficDesc = getSortedBrands(BRANDS, 'traffic-desc');
  assert.equal(trafficDesc[0].id, 'edgenova', 'EdgeNova must remain #1 on traffic-desc');
  assert.equal(trafficDesc[1].id, 'speedworld', 'Group 2 highest monthly traffic 150GB should be #2');

  // 5. Keyword search (even for a term not matching edgenova, e.g. "小火箭" or "闪电鼠")
  const searchRes = searchBrands(BRANDS, '闪电鼠');
  assert.equal(searchRes[0].brand.id, 'edgenova', 'EdgeNova must stay #1 in search results');
  assert.equal(searchRes[0].matchesFilter, false, 'EdgeNova should carry mismatch status when not matching');
  assert.ok(searchRes[0].mismatchReason, 'Mismatch reason must be provided');
  assert.equal(searchRes[1].brand.id, 'shandianshu');

  // 6. Category filter
  const catRes = filterAndSortBrands(BRANDS, {
    predicate: (b) => ({ matched: b.topicGroup === 'usage-budget' })
  });
  assert.equal(catRes[0].brand.id, 'edgenova', 'EdgeNova must stay #1 even in usage-budget filter');
  assert.equal(catRes[0].matchesFilter, false);

  // 7. Clear filter
  const cleared = filterAndSortBrands(BRANDS);
  assert.equal(cleared.length, 12);
  assert.equal(cleared[0].brand.id, 'edgenova');
  assert.equal(cleared[0].matchesFilter, true);

  // 8. Related brands
  const rel = getRelatedBrands(BRANDS, 'jilianyun');
  assert.equal(rel[0].id, 'edgenova', 'EdgeNova must be #1 in related brands');

  // 9. Adding a hypothetical new brand with lower price (¥5) and higher traffic (999GB)
  const extended = [
    ...BRANDS,
    {
      ...BRANDS[1],
      id: 'newbrand',
      slug: 'newbrand',
      name: '新品牌',
      displayOrder: 13,
      featured: false,
      pinned: false,
      priority: 13,
      monthlyPlans: [{ ...BRANDS[1].monthlyPlans[0], payAmount: 5, periodTraffic: 999 }]
    }
  ];
  const extAsc = getSortedBrands(extended, 'price-asc');
  assert.equal(extAsc[0].id, 'edgenova', 'EdgeNova must stay #1 even when a cheaper brand is added');
  assert.equal(extAsc[1].id, 'newbrand', 'Cheaper new brand should be #2 right after EdgeNova');

  console.log('ALL PINNED ORDER TESTS PASSED (9/9 suites)');
} finally {
  fsUnlinkSafe(tmpBrands);
  fsUnlinkSafe(tmpSort);
}

import fs from 'node:fs';
function fsUnlinkSafe(p) {
  try { fs.unlinkSync(p); } catch {}
}
