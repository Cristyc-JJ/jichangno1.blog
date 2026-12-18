<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { BRANDS, getPlansByBrandId } from '../../../data/brands';
import { getSortedBrands, type BrandSortMode } from '../../../data/brand-sort';
import BrandLogo from './BrandLogo.vue';
import AffiliateLink from './AffiliateLink.vue';

const props = defineProps<{
  mode?: 'ranking' | 'compare';
}>();

const sortKey = ref<BrandSortMode>('default');
const selectedIds = ref<string[]>(['edgenova', 'jilianyun']);

interface RowItem {
  id: string;
  order: string;
  orderNum: number;
  slug: string;
  name: string;
  sealChar: string;
  logo: string | null;
  featured: boolean;
  pinned: boolean;
  topicLabel: string;
  question: string;
  refPrice: number | null;
  refTraffic: number | null;
  routeClue: string;
  resetClue: string;
  affiliateUrl: string;
}

// Unified pinned sort: EdgeNova always #1, Group 2 sorted by sortKey
const sortedRows = computed<RowItem[]>(() => {
  const ordered = getSortedBrands(BRANDS, sortKey.value);
  return ordered.map((b, idx) => {
    const plans = getPlansByBrandId(b.id);
    const primary = plans[0];
    return {
      id: b.id,
      order: String(idx + 1).padStart(2, '0'),
      orderNum: b.orderNum,
      slug: b.slug,
      name: b.name,
      sealChar: b.sealChar,
      logo: b.logo,
      featured: b.featured,
      pinned: b.pinned,
      topicLabel: b.tagline,
      question: b.question,
      refPrice: primary?.payAmount ?? null,
      refTraffic: primary?.periodTraffic ?? null,
      routeClue: b.routes,
      resetClue: b.resetCycle,
      affiliateUrl: b.affiliateUrl
    };
  });
});

const rows = sortedRows;

const comparedBrands = computed(() =>
  selectedIds.value
    .map((id) => rows.value.find((r) => r.id === id))
    .filter((r): r is RowItem => Boolean(r))
);

function toggleBrand(id: string) {
  const idx = selectedIds.value.indexOf(id);
  if (idx >= 0) {
    selectedIds.value.splice(idx, 1);
  } else if (selectedIds.value.length < 4) {
    selectedIds.value.push(id);
  }
}

function resetAll() {
  sortKey.value = 'default';
  selectedIds.value = ['edgenova', 'jilianyun'];
}

onMounted(() => {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const b = params.get('brands');
  if (b) {
    const slugs = b
      .split(',')
      .map((s) => s.trim())
      .filter((s) => BRANDS.some((brand) => brand.slug === s))
      .slice(0, 4);
    if (slugs.length >= 2) {
      selectedIds.value = slugs;
    }
  }
});
</script>

<template>
  <div class="matrix-wrap">
    <div class="matrix-toolbar">
      <div class="sort-group">
        <span class="toolbar-label">排序口径：</span>
        <button
          type="button"
          :class="{ on: sortKey === 'default' }"
          @click="sortKey = 'default'"
        >
          默认编辑序
        </button>
        <button
          type="button"
          :class="{ on: sortKey === 'price-asc' }"
          @click="sortKey = 'price-asc'"
        >
          历史月付参考 ↑
        </button>
        <button
          type="button"
          :class="{ on: sortKey === 'price-desc' }"
          @click="sortKey = 'price-desc'"
        >
          历史月付参考 ↓
        </button>
        <button
          type="button"
          :class="{ on: sortKey === 'traffic-desc' }"
          @click="sortKey = 'traffic-desc'"
        >
          历史流量线索 ↓
        </button>
      </div>

      <button type="button" class="reset-btn" @click="resetAll">
        重置排序与对比
      </button>
    </div>

    <div v-if="mode !== 'compare'" class="table-scroll">
      <table class="rank-table tabular-nums">
        <thead>
          <tr>
            <th>序号</th>
            <th>品牌</th>
            <th>选购切入点</th>
            <th>历史月付线索</th>
            <th>历史流量线索</th>
            <th>线路/刷新线索</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in sortedRows"
            :key="row.id"
            :class="{ 'featured-row': row.featured }"
          >
            <td class="col-order">{{ row.order }}</td>
            <td class="col-brand">
              <div class="brand-cell">
                <BrandLogo
                  :name="row.name"
                  :seal-char="row.sealChar"
                  :logo="row.logo"
                  :featured="row.featured"
                  variant="ranking"
                />
                <div>
                  <a :href="`/brands/${row.slug}/`" class="brand-link">{{ row.name }}</a>
                  <span v-if="row.featured" class="badge-main">本站主推</span>
                  <div class="sub-tag">{{ row.topicLabel }}</div>
                </div>
              </div>
            </td>
            <td class="col-q">{{ row.question }}</td>
            <td>{{ row.refPrice !== null ? `¥${row.refPrice}（线索）` : '未标明' }}</td>
            <td>{{ row.refTraffic !== null ? `${row.refTraffic} GB（线索）` : '60–120 GB 线索' }}</td>
            <td>
              <div>{{ row.routeClue }}</div>
              <small>{{ row.resetClue }}</small>
            </td>
            <td class="col-actions">
              <button
                type="button"
                class="pick-btn"
                :class="{ active: selectedIds.includes(row.id) }"
                :disabled="!selectedIds.includes(row.id) && selectedIds.length >= 4"
                @click="toggleBrand(row.id)"
              >
                {{ selectedIds.includes(row.id) ? '已选对比' : '加入对比' }}
              </button>
              <AffiliateLink :href="row.affiliateUrl" label="注册" variant="alt" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Side-by-side comparison selector & panel -->
    <section class="compare-panel" aria-label="2至4家品牌并排对比">
      <div class="compare-head">
        <h3>并排对比（已选 {{ comparedBrands.length }} / 4 家）</h3>
        <p>点击下方品牌标签可切换对比对象（支持 2–4 家同屏核对真实差异项）：</p>
      </div>

      <div class="brand-pills">
        <button
          v-for="b in rows"
          :key="b.id"
          type="button"
          class="pill-btn"
          :class="{ active: selectedIds.includes(b.id) }"
          :disabled="!selectedIds.includes(b.id) && selectedIds.length >= 4"
          @click="toggleBrand(b.id)"
        >
          {{ b.order }} {{ b.name }}
        </button>
      </div>

      <div v-if="comparedBrands.length >= 2" class="table-scroll">
        <table class="compare-table tabular-nums">
          <thead>
            <tr>
              <th>对比维度</th>
              <th v-for="b in comparedBrands" :key="b.id">
                <a :href="`/brands/${b.slug}/`">{{ b.order }} {{ b.name }}</a>
                <span v-if="b.featured" class="badge-main">主推</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>核心切入问题</th>
              <td v-for="b in comparedBrands" :key="b.id">{{ b.question }}</td>
            </tr>
            <tr>
              <th>历史月付参考</th>
              <td v-for="b in comparedBrands" :key="b.id">
                {{ b.refPrice !== null ? `¥${b.refPrice}（2026-12-18 整理线索）` : '未标明实时价' }}
              </td>
            </tr>
            <tr>
              <th>历史流量参考</th>
              <td v-for="b in comparedBrands" :key="b.id">
                {{ b.refTraffic !== null ? `${b.refTraffic} GB` : '历史年付 60–120 GB 线索' }}
              </td>
            </tr>
            <tr>
              <th>线路与刷新线索</th>
              <td v-for="b in comparedBrands" :key="b.id">{{ b.routeClue }} / {{ b.resetClue }}</td>
            </tr>
            <tr>
              <th>档案与入口</th>
              <td v-for="b in comparedBrands" :key="b.id">
                <div class="compare-links">
                  <a :href="`/brands/${b.slug}/`" class="btn-alt">完整档案</a>
                  <AffiliateLink :href="b.affiliateUrl" :label="`前往${b.name}`" :variant="b.featured ? 'primary' : 'alt'" />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="compare-empty">请至少选择 2 家品牌以展开并排对比。</p>
    </section>
  </div>
</template>

<style scoped>
.matrix-wrap {
  margin: 24px 0 36px;
}

.matrix-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.sort-group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.toolbar-label {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ink-2);
}

.sort-group button,
.reset-btn {
  min-height: 38px;
  padding: 6px 14px;
  border-radius: 9px;
  border: 1px solid var(--border-strong);
  background: #ffffff;
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2);
}

.sort-group button.on {
  background: var(--p);
  border-color: var(--p);
  color: #ffffff;
}

.table-scroll {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: #ffffff;
}

.rank-table,
.compare-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.rank-table th,
.rank-table td,
.compare-table th,
.compare-table td {
  padding: 13px 14px;
  border-bottom: 1px solid var(--border);
  text-align: left;
  vertical-align: middle;
}

.rank-table th,
.compare-table th {
  background: #f3f2fc;
  font-weight: 700;
  color: var(--ink);
  white-space: nowrap;
}

.featured-row {
  background: #f8f5ff;
}

.col-order {
  font-weight: 900;
  font-style: italic;
  font-size: 18px;
  color: var(--p);
}

.brand-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-link {
  font-weight: 800;
  color: var(--ink);
}

.brand-link:hover {
  color: var(--p);
  text-decoration: underline;
}

.badge-main {
  display: inline-block;
  margin-left: 6px;
  font-size: 11px;
  font-weight: 800;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--lime);
  color: var(--lime-ink);
}

.sub-tag {
  font-size: 12px;
  color: var(--ink-3);
}

.col-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.pick-btn {
  min-height: 38px;
  padding: 6px 12px;
  border-radius: 9px;
  border: 1px dashed var(--border-strong);
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2);
}

.pick-btn.active {
  border-style: solid;
  border-color: var(--p);
  background: #eeeaff;
  color: var(--p);
}

.compare-panel {
  margin-top: 30px;
  padding: 20px;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
}

.compare-head h3 {
  margin: 0 0 6px;
  font-size: 20px;
}

.compare-head p {
  margin: 0 0 12px;
  font-size: 13.5px;
  color: var(--ink-3);
}

.brand-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.pill-btn {
  min-height: 36px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2);
}

.pill-btn.active {
  background: var(--p);
  border-color: var(--p);
  color: #ffffff;
}

.compare-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.compare-empty {
  color: var(--ink-3);
  font-size: 14px;
}
</style>
