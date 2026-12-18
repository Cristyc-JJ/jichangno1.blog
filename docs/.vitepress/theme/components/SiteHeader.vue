<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute } from 'vitepress';
import { BRANDS } from '../../../data/brands';
import { getSortedBrands } from '../../../data/brand-sort';
import { PORTAL_NAV } from '../../../data/navigation';
import BrandLogo from './BrandLogo.vue';

const emit = defineEmits<{
  (e: 'open-search'): void;
  (e: 'toggle-mobile'): void;
}>();

const route = useRoute();
const openMenuId = ref<string | null>(null);
const brandQuickOpen = ref(false);

const sortedBrands = computed(() => getSortedBrands(BRANDS, 'default'));

watch(
  () => route.path,
  () => {
    openMenuId.value = null;
    brandQuickOpen.value = false;
  }
);

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    openMenuId.value = null;
    brandQuickOpen.value = false;
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <header class="site-header">
    <nav class="portal-wrap header-nav" aria-label="主导航">
      <a class="brand-logo" href="/" aria-label="机场No.1 首页">
        <svg width="30" height="34" viewBox="0 0 36 36" aria-hidden="true">
          <path fill="#5834E7" d="M5 13L21 3H30L19.5 33H9.5L16 15.5L2 23L5 13Z" />
          <path d="M21.5 33L27 17H32L26.5 33H21.5Z" fill="#A992FA" />
        </svg>
        <span>机场<em>No.1</em></span>
      </a>

      <ul class="portal-links">
        <li
          v-for="item in PORTAL_NAV"
          :key="item.id"
          class="nav-item"
          @mouseenter="openMenuId = item.id"
          @mouseleave="openMenuId = null"
        >
          <a
            :href="item.link"
            class="nav-link"
            :class="{ active: item.matchPrefix && route.path.startsWith(item.matchPrefix) }"
            :aria-expanded="item.children ? openMenuId === item.id : undefined"
            @focus="openMenuId = item.id"
          >
            {{ item.text }}
          </a>

          <div
            v-if="item.children && openMenuId === item.id"
            class="nav-dropdown"
            role="menu"
          >
            <a
              v-for="sub in item.children"
              :key="sub.link"
              :href="sub.link"
              role="menuitem"
              @click="openMenuId = null"
            >
              {{ sub.text }}
            </a>
          </div>
        </li>
      </ul>

      <div class="header-tools">
        <div class="quick-wrap">
          <button
            type="button"
            class="tool-btn"
            :aria-expanded="brandQuickOpen"
            @click="brandQuickOpen = !brandQuickOpen"
          >
            品牌速览 ▾
          </button>

          <div
            v-if="brandQuickOpen"
            class="quick-popover"
            role="region"
            aria-label="12家品牌速览"
          >
            <div class="quick-head">
              <strong>十二家品牌（边缘节点永久置顶）</strong>
              <a href="/brands/" @click="brandQuickOpen = false">全部档案 →</a>
            </div>
            <div class="quick-grid">
              <a
                v-for="(b, idx) in sortedBrands"
                :key="b.id"
                :href="`/brands/${b.slug}/`"
                class="quick-item"
                :class="{ pinned: b.pinned }"
                @click="brandQuickOpen = false"
              >
                <BrandLogo
                  :name="b.name"
                  :seal-char="b.sealChar"
                  :logo="b.logo"
                  :featured="b.featured"
                  variant="sidebar"
                  :decorative="true"
                />
                <span>
                  <b>{{ String(idx + 1).padStart(2, '0') }} {{ b.name }}</b>
                  <small v-if="b.featured">本站主推 · 固定置顶</small>
                  <small v-else>{{ b.topicLabel }}</small>
                </span>
              </a>
            </div>
          </div>
        </div>

        <button
          type="button"
          class="tool-btn"
          aria-label="打开全站搜索 (Ctrl+K)"
          @click="emit('open-search')"
        >
          搜索
        </button>

        <a href="/method/" class="tool-btn tool-dark">榜单规则</a>

        <button
          type="button"
          class="mobile-menu-btn"
          aria-label="打开导航菜单"
          @click="emit('toggle-mobile')"
        >
          ☰
        </button>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  background: #ffffff;
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 45;
}

.header-nav {
  height: 66px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 950;
  letter-spacing: -0.7px;
  white-space: nowrap;
  flex-shrink: 0;
}

.brand-logo em {
  font-style: normal;
  color: var(--p);
}

.portal-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: clamp(8px, 1.1vw, 18px);
}

.nav-item {
  position: relative;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 4px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ink-2);
  white-space: nowrap;
}

.nav-link:hover,
.nav-link.active {
  color: var(--p);
}

.nav-dropdown {
  position: absolute;
  left: 0;
  top: 100%;
  min-width: 210px;
  background: #ffffff;
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  padding: 8px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: 2px;
  z-index: 60;
}

.nav-dropdown a {
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2);
  white-space: nowrap;
}

.nav-dropdown a:hover {
  background: #f4f2ff;
  color: var(--p);
}

.header-tools {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;
}

.quick-wrap {
  position: relative;
}

.tool-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid var(--border);
  border-radius: 30px;
  font-size: 13px;
  font-weight: 600;
  background: #ffffff;
  white-space: nowrap;
}

.tool-btn:hover {
  border-color: var(--p);
  color: var(--p);
}

.tool-dark {
  background: #1c1934;
  color: #ffffff;
  border-color: #1c1934;
}

.tool-dark:hover {
  background: var(--p);
  border-color: var(--p);
  color: #ffffff;
}

.quick-popover {
  position: absolute;
  right: 0;
  top: calc(100% + 10px);
  width: min(580px, 92vw);
  background: #ffffff;
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  padding: 16px;
  box-shadow: var(--shadow-md);
  z-index: 65;
}

.quick-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 13.5px;
}

.quick-head a {
  color: var(--p);
  font-weight: 700;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.quick-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border-radius: 10px;
  border: 1px solid transparent;
}

.quick-item.pinned {
  background: #f5f2ff;
  border-color: #d0c6fa;
}

.quick-item:hover {
  background: #f4f2ff;
  border-color: #dad3fa;
}

.quick-item b {
  display: block;
  font-size: 13px;
}

.quick-item small {
  display: block;
  font-size: 11px;
  color: var(--ink-3);
}

.mobile-menu-btn {
  display: none;
  min-width: 42px;
  min-height: 42px;
  font-size: 20px;
  border: 1px solid var(--border);
  border-radius: 10px;
}

@media (max-width: 1180px) {
  .portal-links {
    display: none;
  }
  .mobile-menu-btn {
    display: inline-grid;
    place-items: center;
  }
}

@media (max-width: 740px) {
  .header-nav {
    height: 58px;
    gap: 6px;
  }
  .brand-logo {
    font-size: 18px;
  }
  .tool-btn {
    padding: 0 9px;
    font-size: 12px;
    min-height: 34px;
  }
  .quick-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
