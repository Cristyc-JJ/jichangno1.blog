<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { BRANDS } from '../../../data/brands';
import { searchBrands } from '../../../data/brand-sort';
import { TOPIC_ARTICLES } from '../../../data/topics';

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const query = ref('');
const inputRef = ref<HTMLInputElement | null>(null);

interface SearchEntry {
  title: string;
  subtitle: string;
  category: string;
  link: string;
  searchText: string;
}

const staticPages: SearchEntry[] = [
  {
    title: '三步条件筛选机场',
    subtitle: '按月用量、预付预算和设备条件筛选机场',
    category: '核心工具',
    link: '/choose/',
    searchText: '三步选机场 预算 月用量 筛选 怎么选'
  },
  {
    title: '十二家机场完整排行榜',
    subtitle: '同口径对比表、表头排序与 2–4 家对比',
    category: '核心榜单',
    link: '/ranking/',
    searchText: '机场排行榜 机场排名 完整榜单 价格 流量'
  },
  {
    title: '2026 年机场套餐回顾',
    subtitle: '2026 年有明确日期的常规档与活动线索回顾',
    category: '年度专题',
    link: '/year/2026/',
    searchText: '2026机场推荐 2026 年度回顾'
  },
  {
    title: '2027 跨年续费与选购前瞻',
    subtitle: '2027 年跨年续费、周期重置与迁移核对',
    category: '年度专题',
    link: '/year/2027/',
    searchText: '2027机场推荐 2027 年付 跨年续费'
  },
  {
    title: '流量倍率与单位成本计算器',
    subtitle: '计算每月实际可用流量、单位成本与缺口',
    category: '本地工具',
    link: '/tools/',
    searchText: '流量计算器 成本计算 年付 月均成本 倍率'
  },
  {
    title: '套餐并排对比工具',
    subtitle: '2–4 家品牌并排比对真实差异项与算例',
    category: '本地工具',
    link: '/compare/',
    searchText: '机场对比 套餐对比 同价不同流量'
  },
  {
    title: '榜单规则与资料口径说明',
    subtitle: '商业关系披露、来源分级与编辑口径',
    category: '站点说明',
    link: '/method/',
    searchText: '榜单规则 商业关系 主推 边缘节点'
  }
];

const allEntries = computed<SearchEntry[]>(() => {
  const brandEntries: SearchEntry[] = BRANDS.map((b) => ({
    title: `${b.order} ${b.name}${b.featured ? '（本站主推）' : ''}`,
    subtitle: `${b.tagline} · ${b.question}`,
    category: '品牌档案',
    link: `/brands/${b.slug}/`,
    searchText: `${b.name} ${b.slug} ${b.tagline} ${b.question} ${b.intro} ${b.positioning}`
  }));

  const articleEntries: SearchEntry[] = TOPIC_ARTICLES.map((t) => ({
    title: t.title,
    subtitle: t.summary,
    category: t.categoryLabel,
    link: t.link,
    searchText: `${t.title} ${t.summary} ${t.keywords.join(' ')} ${t.categoryLabel}`
  }));

  return [...brandEntries, ...articleEntries, ...staticPages];
});

const results = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return allEntries.value.slice(0, 10);
  const terms = q.split(/\s+/).filter(Boolean);
  const matchedBrands = searchBrands(BRANDS, query.value).map((res) => ({
    title: `${res.brand.order} ${res.brand.name}${res.brand.featured ? '（本站主推 · 固定置顶）' : ''}`,
    subtitle: res.mismatchReason ? `${res.mismatchReason} · ${res.brand.tagline}` : `${res.brand.tagline} · ${res.brand.question}`,
    category: '品牌档案',
    link: `/brands/${res.brand.slug}/`,
    searchText: ''
  }));
  const matchedOthers = allEntries.value
    .filter((item) => item.category !== '品牌档案')
    .filter((item) => {
      const hay = `${item.title} ${item.subtitle} ${item.searchText}`.toLowerCase();
      return terms.every((term) => hay.includes(term));
    });
  return [...matchedBrands, ...matchedOthers].slice(0, 18);
});

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick();
      inputRef.value?.focus();
    }
  }
);

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) {
    emit('close');
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div
    v-if="open"
    class="search-backdrop"
    role="dialog"
    aria-modal="true"
    aria-label="全站搜索"
    @click.self="emit('close')"
  >
    <div class="search-dialog">
      <div class="search-top">
        <h2>全站搜索</h2>
        <button
          type="button"
          class="close-btn"
          aria-label="关闭搜索"
          @click="emit('close')"
        >
          ×
        </button>
      </div>

      <label class="sr-only" for="site-search-input">搜索品牌、套餐、教程或故障关键词</label>
      <input
        id="site-search-input"
        ref="inputRef"
        v-model="query"
        type="search"
        placeholder="试试：边缘节点、年付、小火箭、订阅更新、Claude"
      />

      <div class="search-results">
        <p v-if="!results.length" class="no-result">
          未找到与「{{ query }}」相关的结果，请尝试缩短关键词或查看 <a href="/brands/" @click="emit('close')">品牌档案库</a>。
        </p>

        <a
          v-for="item in results"
          :key="item.link"
          :href="item.link"
          class="result-row"
          @click="emit('close')"
        >
          <span class="result-cat">{{ item.category }}</span>
          <strong class="result-title">{{ item.title }}</strong>
          <span class="result-sub">{{ item.subtitle }}</span>
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(24, 21, 57, 0.52);
  display: grid;
  place-items: start center;
  padding-top: min(10vh, 72px);
}

.search-dialog {
  width: min(640px, 94vw);
  max-height: 80vh;
  background: #ffffff;
  border-radius: 20px;
  padding: 22px 24px;
  box-shadow: 0 24px 80px rgba(24, 20, 67, 0.3);
  display: flex;
  flex-direction: column;
}

.search-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.search-top h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
}

.close-btn {
  width: 36px;
  height: 36px;
  font-size: 22px;
  border-radius: 8px;
  color: var(--ink-2);
}

.close-btn:hover {
  background: #f2f2ff;
  color: var(--p);
}

input[type="search"] {
  width: 100%;
  padding: 11px 14px;
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  font-size: 15px;
  margin-bottom: 14px;
}

.search-results {
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.result-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid transparent;
}

.result-row:hover {
  background: #f4f2ff;
  border-color: #d9d3fa;
}

.result-cat {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--p);
}

.result-title {
  font-size: 15px;
  color: var(--ink);
}

.result-sub {
  font-size: 13px;
  color: var(--ink-3);
}

.no-result {
  padding: 18px 8px;
  color: var(--ink-2);
  font-size: 14px;
}

.no-result a {
  color: var(--p);
  text-decoration: underline;
}
</style>
