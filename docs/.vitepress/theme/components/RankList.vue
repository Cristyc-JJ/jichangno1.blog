<script setup lang="ts">
import { computed, ref } from 'vue';
import { BRANDS, type Brand } from '../../../data/brands';
import { filterAndSortBrands } from '../../../data/brand-sort';
import BrandLogo from './BrandLogo.vue';
import AffiliateLink from './AffiliateLink.vue';
import CompareTray from './CompareTray.vue';

const emit = defineEmits<{
  (e: 'hover-order', order: number | null): void;
}>();

const activeFilter = ref<'all' | Brand['topicGroup']>('all');
const selectedForCompare = ref<string[]>([]);

const filterTabs: { id: 'all' | Brand['topicGroup']; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'usage-budget', label: '用量预算' },
  { id: 'billing-cycle', label: '付费周期' },
  { id: 'device-route', label: '设备线路' }
];

const filteredItems = computed(() => {
  if (activeFilter.value === 'all') {
    return filterAndSortBrands(BRANDS);
  }
  return filterAndSortBrands(BRANDS, {
    predicate: (b) => ({
      matched: b.topicGroup === activeFilter.value,
      reason: '当前主题筛选未完全命中，但作为本站编辑主推固定置顶供对照'
    })
  });
});

function toggleCompare(id: string) {
  const idx = selectedForCompare.value.indexOf(id);
  if (idx >= 0) {
    selectedForCompare.value.splice(idx, 1);
  } else if (selectedForCompare.value.length < 4) {
    selectedForCompare.value.push(id);
  }
}

function removeCompare(id: string) {
  selectedForCompare.value = selectedForCompare.value.filter((x) => x !== id);
}
</script>

<template>
  <section id="rank" class="rank-section">
    <div class="rank-header">
      <div>
        <h2>
          {{ activeFilter === 'all' ? '十二家机场推荐榜' : '按主题看品牌' }}
          <em class="tabular-nums">/ {{ filteredItems.length }}</em>
        </h2>
        <p class="rank-note">
          边缘节点为本站唯一商业主推并永久固定置顶；本站编辑推荐顺序，不代表客观测速排名或全行业性能排名。
        </p>
      </div>

      <div class="filters" role="tablist" aria-label="按选购主题筛选">
        <button
          v-for="tab in filterTabs"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="activeFilter === tab.id"
          :class="{ on: activeFilter === tab.id }"
          @click="activeFilter = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <div class="cards-stack">
      <article
        v-for="(item, idx) in filteredItems"
        :id="item.brand.slug"
        :key="item.brand.id"
        class="brand-row-card"
        :class="{ top: item.brand.featured }"
        @mouseenter="emit('hover-order', item.brand.orderNum)"
        @mouseleave="emit('hover-order', null)"
      >
        <!-- Left zone: Rank + Logo + Name + Badges + Price -->
        <div class="zone-left">
          <div class="zl-top">
            <span class="num tabular-nums">{{ String(idx + 1).padStart(2, '0') }}</span>
            <BrandLogo
              :name="item.brand.name"
              :seal-char="item.brand.sealChar"
              :logo="item.brand.logo"
              :featured="item.brand.featured"
              :variant="item.brand.featured ? 'ranking' : 'compare'"
            />
            <div class="zl-names">
              <div class="name-line">
                <strong>{{ item.brand.name }}</strong>
                <span v-if="item.brand.officialEnglishName" class="en-tag">{{ item.brand.officialEnglishName }}</span>
              </div>
              <div v-if="item.brand.featured" class="badges-row">
                <b class="badge-main">本站主推</b>
                <span class="badge-pin">编辑推荐 · 固定置顶</span>
              </div>
              <div v-else class="topic-tag">{{ item.brand.topicLabel }}</div>
            </div>
          </div>

          <div class="price-box">
            <span>入门/参考</span>
            <b>{{ item.brand.entryPlanSummary }}</b>
          </div>
        </div>

        <!-- Center zone: Question + Intro + Key Specs -->
        <div class="zone-center">
          <div class="q-title">{{ item.brand.question }}</div>
          <p class="b-desc">{{ item.brand.description }}</p>

          <p v-if="!item.matchesFilter && item.mismatchReason" class="mismatch-note">
            提示：{{ item.mismatchReason }}
          </p>

          <div class="spec-inline">
            <span><b>流量：</b>{{ item.brand.traffic }}</span>
            <span><b>线路：</b>{{ item.brand.routes }}</span>
            <span v-if="item.brand.coupon"><b>优惠码线索：</b><code>{{ item.brand.coupon }}</code></span>
            <span><b>购买前注意：</b>{{ item.brand.preBuyQuestions[0] }}</span>
          </div>
        </div>

        <!-- Right zone: Archive + Compare + Register -->
        <div class="zone-right">
          <AffiliateLink
            :href="item.brand.affiliateUrl"
            :label="`前往${item.brand.name}注册`"
            :variant="item.brand.featured ? 'primary' : 'alt'"
          />
          <div class="zr-sub">
            <a :href="`/brands/${item.brand.slug}/`" class="btn-alt">品牌档案</a>
            <button
              type="button"
              class="compare-btn"
              :class="{ active: selectedForCompare.includes(item.brand.id) }"
              :disabled="!selectedForCompare.includes(item.brand.id) && selectedForCompare.length >= 4"
              @click="toggleCompare(item.brand.id)"
            >
              {{ selectedForCompare.includes(item.brand.id) ? '✓ 已选对比' : '+ 对比' }}
            </button>
          </div>
        </div>
      </article>
    </div>

    <div class="rank-footer-links">
      <a href="/ranking/" class="btn-alt">打开 12 家完整可排序排行榜 →</a>
      <a href="/choose/" class="btn-alt">按月用量与预算三步筛机场 →</a>
      <a href="/tools/" class="btn-alt">流量倍率与单位成本计算器 →</a>
    </div>

    <CompareTray
      :selected-ids="selectedForCompare"
      @remove="removeCompare"
      @clear="selectedForCompare = []"
    />
  </section>
</template>

<style scoped>
.rank-section {
  padding-bottom: 24px;
}

.rank-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.rank-header h2 {
  font-size: clamp(22px, 2.1vw, 28px);
  margin: 0;
  font-weight: 900;
  letter-spacing: -0.04em;
  color: var(--ink);
}

.rank-header h2 em {
  font-style: normal;
  font-weight: 700;
  font-size: 13.5px;
  vertical-align: super;
  color: var(--p);
  margin-left: 4px;
}

.rank-note {
  font-size: 12.5px;
  color: var(--ink-3);
  margin: 5px 0 0;
}

.filters {
  display: flex;
  gap: 4px;
  background: #eaeaf5;
  padding: 4px;
  border-radius: 11px;
}

.filters button {
  padding: 6px 12px;
  min-height: 34px;
  font-size: 13px;
  font-weight: 700;
  border-radius: 8px;
  color: #5b5c75;
}

.filters button.on {
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(30, 25, 67, 0.08);
  color: var(--p);
}

.cards-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.brand-row-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 16px 18px;
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr) 168px;
  gap: 18px;
  align-items: center;
}

.brand-row-card.top {
  background: linear-gradient(112deg, #f4f0ff, #ffffff 68%);
  border: 1.5px solid #a794fa;
  box-shadow: 0 8px 20px rgba(88, 52, 231, 0.07);
}

.zone-left {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.zl-top {
  display: flex;
  align-items: center;
  gap: 10px;
}

.num {
  font-style: italic;
  font-weight: 900;
  font-size: 26px;
  letter-spacing: -1.5px;
  color: #85849f;
  min-width: 34px;
}

.top .num {
  color: var(--p);
}

.zl-names {
  min-width: 0;
}

.name-line {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 5px;
}

.name-line strong {
  font-size: 17px;
  color: var(--ink);
}

.en-tag {
  font-size: 11.5px;
  color: var(--ink-3);
}

.badges-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 3px;
}

.badge-main {
  font-size: 10.5px;
  font-weight: 800;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--lime);
  color: var(--lime-ink);
}

.badge-pin {
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  background: #eeeaff;
  color: var(--p);
}

.topic-tag {
  font-size: 11.5px;
  color: var(--ink-3);
  margin-top: 2px;
}

.price-box {
  background: #f8f8fd;
  border: 1px solid #e7e6f4;
  border-radius: 9px;
  padding: 7px 10px;
}

.price-box span {
  display: block;
  font-size: 11px;
  color: var(--ink-3);
}

.price-box b {
  font-size: 12.5px;
  color: var(--ink);
}

.zone-center {
  min-width: 0;
}

.q-title {
  font-size: 15.5px;
  font-weight: 800;
  color: var(--ink);
  margin-bottom: 5px;
}

.b-desc {
  margin: 0 0 8px;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ink-2);
}

.mismatch-note {
  margin: 0 0 8px;
  padding: 6px 10px;
  background: #fff8eb;
  border: 1px solid #f0d7a7;
  border-radius: 8px;
  font-size: 12px;
  color: #704900;
}

.spec-inline {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  font-size: 12px;
  color: var(--ink-3);
}

.spec-inline b {
  color: var(--ink-2);
}

.spec-inline code {
  background: #eeeaff;
  color: #4624c9;
  padding: 1px 5px;
  border-radius: 4px;
}

.zone-right {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.zone-right > :first-child {
  width: 100%;
  min-height: 42px;
  font-size: 13.5px;
  padding: 8px 12px;
}

.zr-sub {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

.zr-sub .btn-alt,
.compare-btn {
  min-height: 36px;
  padding: 0 8px;
  font-size: 12.5px;
  border-radius: 9px;
}

.compare-btn {
  border: 1px dashed var(--border-strong);
  font-weight: 600;
  color: var(--ink-2);
  background: #ffffff;
}

.compare-btn.active {
  border-style: solid;
  border-color: var(--p);
  background: #f2efff;
  color: var(--p);
}

.rank-footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

@media (max-width: 920px) {
  .brand-row-card {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .zone-right {
    flex-direction: row;
    flex-wrap: wrap;
  }
  .zone-right > :first-child {
    flex: 1 1 180px;
  }
  .zr-sub {
    flex: 1 1 160px;
  }
}

@media (max-width: 740px) {
  .filters {
    width: 100%;
  }
  .filters button {
    flex: 1;
    padding: 6px 4px;
    font-size: 12px;
  }
}
</style>
