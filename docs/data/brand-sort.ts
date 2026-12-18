import type { Brand } from './brands';

export type BrandSortMode = 'default' | 'price-asc' | 'price-desc' | 'traffic-desc';

export interface BrandSortResultItem {
  brand: Brand;
  matchesFilter: boolean;
  mismatchReason: string | null;
}

function getPrimaryPrice(brand: Brand): number | null {
  const firstMonthly = brand.monthlyPlans[0] || brand.plans[0];
  return firstMonthly?.payAmount ?? null;
}

function getPrimaryTraffic(brand: Brand): number | null {
  const firstMonthly = brand.monthlyPlans[0] || brand.plans[0];
  return firstMonthly?.periodTraffic ?? null;
}

/**
 * Single source of truth for brand sorting across the entire site.
 * Rule: Pinned brands (EdgeNova, pinned=true, priority=0) are ALWAYS in Group 1 at the top.
 * Remaining brands are in Group 2 sorted by the requested mode.
 */
export function getSortedBrands(
  brands: Brand[],
  mode: BrandSortMode = 'default'
): Brand[] {
  const group1 = brands
    .filter((b) => b.pinned)
    .sort((a, b) => a.priority - b.priority || a.displayOrder - b.displayOrder);

  const group2 = brands.filter((b) => !b.pinned);

  group2.sort((a, b) => {
    if (mode === 'price-asc') {
      const pa = getPrimaryPrice(a) ?? 999999;
      const pb = getPrimaryPrice(b) ?? 999999;
      return pa - pb || a.displayOrder - b.displayOrder;
    }
    if (mode === 'price-desc') {
      const pa = getPrimaryPrice(a) ?? -1;
      const pb = getPrimaryPrice(b) ?? -1;
      return pb - pa || a.displayOrder - b.displayOrder;
    }
    if (mode === 'traffic-desc') {
      const ta = getPrimaryTraffic(a) ?? -1;
      const tb = getPrimaryTraffic(b) ?? -1;
      return tb - ta || a.displayOrder - b.displayOrder;
    }
    return a.displayOrder - b.displayOrder;
  });

  return [...group1, ...group2];
}

/**
 * Filter & sort brands while guaranteeing pinned brands remain at index 0.
 * If a pinned brand does not match the active predicate, it stays #1 with mismatchReason set.
 */
export function filterAndSortBrands(
  brands: Brand[],
  options: {
    sortMode?: BrandSortMode;
    predicate?: (brand: Brand) => { matched: boolean; reason?: string };
  } = {}
): BrandSortResultItem[] {
  const sorted = getSortedBrands(brands, options.sortMode || 'default');
  const results: BrandSortResultItem[] = [];

  for (const brand of sorted) {
    if (!options.predicate) {
      results.push({ brand, matchesFilter: true, mismatchReason: null });
      continue;
    }
    const evalRes = options.predicate(brand);
    if (brand.pinned) {
      results.push({
        brand,
        matchesFilter: evalRes.matched,
        mismatchReason: evalRes.matched
          ? null
          : evalRes.reason || '当前筛选条件下不完全匹配，但作为本站编辑主推固定置顶供横向对照'
      });
    } else if (evalRes.matched) {
      results.push({ brand, matchesFilter: true, mismatchReason: null });
    }
  }

  return results;
}

export function searchBrands(brands: Brand[], query: string): BrandSortResultItem[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return filterAndSortBrands(brands);
  }
  const terms = q.split(/\s+/).filter(Boolean);
  return filterAndSortBrands(brands, {
    predicate: (b) => {
      const hay = `${b.name} ${b.officialEnglishName || ''} ${b.slug} ${b.tagline} ${b.question} ${b.shortIntro} ${b.description} ${b.routes} ${b.coupon || ''}`.toLowerCase();
      const matched = terms.every((t) => hay.includes(t));
      return {
        matched,
        reason: matched ? undefined : `未直接命中关键词「${query.trim()}」，作为本站唯一主推固定置顶`
      };
    }
  });
}

export function getRelatedBrands(brands: Brand[], currentId: string): Brand[] {
  const sorted = getSortedBrands(brands, 'default');
  const pinned = sorted.filter((b) => b.pinned && b.id !== currentId);
  const current = brands.find((b) => b.id === currentId);
  const related = (current?.relatedBrands || [])
    .map((id) => brands.find((b) => b.id === id))
    .filter((b): b is Brand => Boolean(b) && !b.pinned && b.id !== currentId);
  return [...pinned, ...related];
}
