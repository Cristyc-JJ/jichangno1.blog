<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useData, useRoute } from 'vitepress';
import { FOOTER_COLUMNS, LEGAL_LINKS } from '../../data/navigation';
import SiteHeader from './components/SiteHeader.vue';
import MobileNavigation from './components/MobileNavigation.vue';
import LeftNavigation from './components/LeftNavigation.vue';
import RightSidebar from './components/RightSidebar.vue';
import NumberOneStage from './components/NumberOneStage.vue';
import TopicLibrary from './components/TopicLibrary.vue';
import RankList from './components/RankList.vue';
import SearchModal from './components/SearchModal.vue';

const { frontmatter, page } = useData();
const route = useRoute();

const layoutMode = computed(() => frontmatter.value.layout || 'article');
const isHome = computed(() => layoutMode.value === 'home');
const isWide = computed(() =>
  ['home', 'chooser', 'ranking', 'compare', 'tool', 'brand', 'hub'].includes(layoutMode.value)
);

const searchOpen = ref(false);
const mobileMenuOpen = ref(false);
const hoveredOrder = ref<number | null>(null);

const breadcrumbs = computed(() => {
  const path = route.path;
  const list = [{ text: '首页', link: '/' }];
  if (path === '/') return list;

  const segs = path.split('/').filter(Boolean);
  const labelMap: Record<string, string> = {
    choose: '选购与比较',
    ranking: '完整榜单',
    compare: '套餐对比',
    brands: '品牌档案库',
    guides: '选购科普',
    wiki: '技术知识库',
    clients: '客户端与下载',
    ai: 'AI 与流媒体',
    fix: '故障排查',
    tools: '实用工具',
    year: '年度专题',
    method: '榜单规则',
    changes: '更新记录'
  };

  if (segs.length >= 1 && segs[0] !== '404.html') {
    const first = segs[0];
    if (segs.length >= 2) {
      list.push({
        text: labelMap[first] || first,
        link: first === 'year' ? '/ranking/' : `/${first}/`
      });
    }
    list.push({
      text: page.value.title || segs[segs.length - 1],
      link: path
    });
  }
  return list;
});

watch(
  () => route.path,
  () => {
    mobileMenuOpen.value = false;
  }
);

function onKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchOpen.value = true;
  } else if (e.key === 'Escape') {
    mobileMenuOpen.value = false;
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content">跳到主要内容</a>

    <SiteHeader
      @open-search="searchOpen = true"
      @toggle-mobile="mobileMenuOpen = !mobileMenuOpen"
    />

    <MobileNavigation :open="mobileMenuOpen" @close="mobileMenuOpen = false" />

    <main id="main-content">
      <!-- Hero & 4-Category Strip on Home -->
      <template v-if="isHome">
        <NumberOneStage :highlighted-order="hoveredOrder" />
        <TopicLibrary :compact-bar="true" />
      </template>

      <!-- Unified 3-Column Portal Grid across Home & Inner Pages -->
      <div class="portal-wrap portal-grid">
        <LeftNavigation class="portal-left" />

        <section class="portal-center">
          <template v-if="isHome">
            <RankList @hover-order="(ord) => (hoveredOrder = ord)" />
            <div class="home-extra">
              <Content />
            </div>
          </template>

          <template v-else>
            <nav class="breadcrumbs" aria-label="面包屑导航">
              <template v-for="(crumb, idx) in breadcrumbs" :key="crumb.link">
                <span v-if="idx > 0" class="sep" aria-hidden="true">/</span>
                <a v-if="idx < breadcrumbs.length - 1" :href="crumb.link">{{ crumb.text }}</a>
                <span v-else aria-current="page">{{ crumb.text }}</span>
              </template>
            </nav>

            <article :class="isWide ? 'wide-content' : 'prose-body'">
              <Content />
            </article>
          </template>
        </section>

        <RightSidebar class="portal-right" />
      </div>
    </main>

    <footer class="site-footer">
      <div class="portal-wrap footer-grid">
        <div v-for="col in FOOTER_COLUMNS" :key="col.title" class="footer-col">
          <h3>{{ col.title }}</h3>
          <ul>
            <li v-for="l in col.links" :key="l.link">
              <a :href="l.link">{{ l.text }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="portal-wrap footer-bottom">
        <div class="legal-links">
          <a
            v-for="l in LEGAL_LINKS"
            :key="l.link"
            :href="l.link"
            :target="l.external ? '_blank' : undefined"
          >
            {{ l.text }}
          </a>
        </div>
        <p class="footer-copy">
          机场No.1（jichangno1.blog）· 边缘节点为全站唯一主推并永久置顶；历史资料仅供口径对照，外部注册链接含推广参数。
        </p>
      </div>
    </footer>

    <SearchModal :open="searchOpen" @close="searchOpen = false" />
  </div>
</template>

<style scoped>
.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  background: var(--p);
  color: #ffffff;
  padding: 10px 16px;
  z-index: 100;
}

.skip-link:focus {
  left: 12px;
  top: 12px;
  border-radius: 8px;
}

.portal-grid {
  display: grid;
  grid-template-columns: 225px minmax(0, 1fr) 240px;
  gap: 22px;
  padding-top: 24px;
  padding-bottom: 52px;
  align-items: start;
}

.portal-center {
  min-width: 0;
}

.home-extra {
  margin-top: 12px;
}

.breadcrumbs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 13px;
  color: var(--ink-3);
  margin-bottom: 16px;
}

.breadcrumbs a {
  color: var(--p);
}

.site-footer {
  background: #ffffff;
  border-top: 1px solid var(--border);
  padding: 36px 0 42px;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  margin-bottom: 28px;
}

.footer-col h3 {
  font-size: 15px;
  margin: 0 0 12px;
  color: var(--ink);
}

.footer-col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.footer-col a {
  font-size: 13.5px;
  color: var(--ink-2);
}

.footer-col a:hover {
  color: var(--p);
}

.footer-bottom {
  padding-top: 18px;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12.5px;
  color: var(--ink-3);
}

.legal-links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.legal-links a:hover {
  color: var(--p);
}

.footer-copy {
  margin: 0;
}

@media (max-width: 1320px) {
  .portal-grid {
    grid-template-columns: 205px minmax(0, 1fr) 215px;
    gap: 16px;
  }
}

@media (max-width: 1040px) {
  .portal-grid {
    grid-template-columns: 205px minmax(0, 1fr);
  }
  .portal-right {
    grid-column: 1 / -1;
  }
}

@media (max-width: 768px) {
  .portal-grid {
    grid-template-columns: 1fr;
    gap: 18px;
    padding-top: 16px;
  }
  .portal-left {
    display: none;
  }
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
