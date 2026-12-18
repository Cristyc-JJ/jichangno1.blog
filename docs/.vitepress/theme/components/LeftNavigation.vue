<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vitepress';
import { BRANDS } from '../../../data/brands';
import { getSortedBrands } from '../../../data/brand-sort';
import { TOPIC_ARTICLES } from '../../../data/topics';
import BrandLogo from './BrandLogo.vue';

const route = useRoute();
const collapsed = ref(false);
const showAllBrands = ref(true);

const sortedBrands = computed(() => getSortedBrands(BRANDS, 'default'));

const portalSections = [
  { text: '机场推荐榜', link: '/', match: '/' },
  { text: '完整排行榜', link: '/ranking/', match: '/ranking' },
  { text: '品牌数据库', link: '/brands/', match: '/brands' },
  { text: '三步选购指南', link: '/choose/', match: '/choose' },
  { text: '选购科普', link: '/guides/', match: '/guides' },
  { text: '网络知识库', link: '/wiki/', match: '/wiki' },
  { text: '客户端与下载', link: '/clients/', match: '/clients' },
  { text: 'AI 与流媒体', link: '/ai/', match: '/ai' },
  { text: '故障排查', link: '/fix/', match: '/fix' },
  { text: '实用工具', link: '/tools/', match: '/tools' },
  { text: '榜单规则', link: '/method/', match: '/method' },
  { text: '更新记录', link: '/changes/', match: '/changes' }
];

const currentCategoryTopics = computed(() => {
  const first = route.path.split('/').filter(Boolean)[0];
  if (['choose', 'guides', 'wiki', 'clients', 'ai', 'fix'].includes(first)) {
    return TOPIC_ARTICLES.filter((t) => t.category === first);
  }
  return [];
});

function isActive(item: { link: string; match: string }) {
  if (item.match === '/') return route.path === '/';
  return route.path.startsWith(item.match);
}
</script>

<template>
  <aside class="left-rail" :class="{ collapsed }" aria-label="左侧门户导航">
    <div class="rail-head">
      <strong v-show="!collapsed">门户导航</strong>
      <button type="button" class="collapse-btn" @click="collapsed = !collapsed">
        {{ collapsed ? '展开 ▸' : '收起 ◂' }}
      </button>
    </div>

    <div v-show="!collapsed" class="rail-body">
      <!-- 12 Brand Archives at top so EdgeNova pinned is immediately visible -->
      <div class="rail-block">
        <button
          type="button"
          class="block-toggle"
          @click="showAllBrands = !showAllBrands"
        >
          <span>12 家品牌档案</span>
          <span>{{ showAllBrands ? '－' : '＋' }}</span>
        </button>

        <div v-show="showAllBrands" class="brand-links">
          <a
            v-for="(b, idx) in sortedBrands"
            :key="b.id"
            :href="`/brands/${b.slug}/`"
            :class="{ current: route.path === `/brands/${b.slug}/`, pinned: b.pinned }"
          >
            <span class="b-left">
              <BrandLogo
                :name="b.name"
                :seal-char="b.sealChar"
                :logo="b.logo"
                :featured="b.featured"
                variant="sidebar"
                :decorative="true"
              />
              <span>{{ String(idx + 1).padStart(2, '0') }} {{ b.name }}</span>
            </span>
            <em v-if="b.featured" class="pin-badge">主推</em>
          </a>
        </div>
      </div>

      <!-- Current category articles if applicable -->
      <div v-if="currentCategoryTopics.length" class="rail-block">
        <div class="block-title">本栏目文章</div>
        <div class="nav-list">
          <a
            v-for="t in currentCategoryTopics"
            :key="t.link"
            :href="t.link"
            :class="{ current: route.path === t.link }"
          >
            {{ t.title }}
          </a>
        </div>
      </div>

      <!-- Portal sections -->
      <div class="rail-block">
        <div class="block-title">全站栏目</div>
        <div class="nav-list">
          <a
            v-for="sec in portalSections"
            :key="sec.link"
            :href="sec.link"
            :class="{ current: isActive(sec) }"
          >
            {{ sec.text }}
          </a>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.left-rail {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 12px;
  position: sticky;
  top: 78px;
  max-height: calc(100vh - 94px);
  overflow-y: auto;
}

.rail-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13.5px;
  margin-bottom: 8px;
}

.collapse-btn {
  font-size: 12px;
  font-weight: 700;
  color: var(--p);
  background: #f2efff;
  padding: 4px 8px;
  border-radius: 6px;
}

.rail-block {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid #efeff8;
}

.rail-block:first-child {
  margin-top: 0;
  padding-top: 0;
  border-top: none;
}

.block-toggle,
.block-title {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  font-weight: 800;
  color: var(--ink-3);
  margin-bottom: 6px;
}

.brand-links,
.nav-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.brand-links a,
.nav-list a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 8px;
  font-size: 13px;
  color: var(--ink-2);
}

.b-left {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.brand-links a.pinned {
  background: #f5f2ff;
  font-weight: 700;
  color: var(--p);
}

.brand-links a:hover,
.nav-list a:hover,
.brand-links a.current,
.nav-list a.current {
  background: #eeeaff;
  color: var(--p);
  font-weight: 700;
}

.pin-badge {
  font-style: normal;
  font-size: 10.5px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--lime);
  color: var(--lime-ink);
  flex-shrink: 0;
}
</style>
