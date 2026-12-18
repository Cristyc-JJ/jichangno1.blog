<script setup lang="ts">
import { PORTAL_NAV } from '../../../data/navigation';
import { BRANDS } from '../../../data/brands';
import { getSortedBrands } from '../../../data/brand-sort';

defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const sortedBrands = getSortedBrands(BRANDS, 'default');
</script>

<template>
  <div v-if="open" class="mobile-drawer" role="dialog" aria-label="移动端导航菜单">
    <div class="drawer-inner portal-wrap">
      <div class="drawer-top">
        <strong>全站门户导航</strong>
        <button type="button" class="drawer-close" @click="emit('close')">关闭 ×</button>
      </div>

      <div class="drawer-section">
        <div class="drawer-title">核心门户栏目</div>
        <div class="drawer-links">
          <a
            v-for="item in PORTAL_NAV"
            :key="item.id"
            :href="item.link"
            @click="emit('close')"
          >
            {{ item.text }}
          </a>
        </div>
      </div>

      <div class="drawer-section">
        <div class="drawer-title">12 家品牌档案（边缘节点永久置顶）</div>
        <div class="drawer-links">
          <a
            v-for="(b, idx) in sortedBrands"
            :key="b.id"
            :href="`/brands/${b.slug}/`"
            :class="{ pinned: b.pinned }"
            @click="emit('close')"
          >
            {{ String(idx + 1).padStart(2, '0') }} {{ b.name }}
            <em v-if="b.featured">主推</em>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mobile-drawer {
  background: #ffffff;
  border-bottom: 1px solid var(--border-strong);
  box-shadow: var(--shadow-md);
  padding: 16px 0 22px;
}

.drawer-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.drawer-close {
  font-size: 13px;
  font-weight: 700;
  color: var(--p);
  padding: 6px 12px;
  background: #f2efff;
  border-radius: 8px;
}

.drawer-section {
  margin-top: 12px;
}

.drawer-title {
  font-size: 12px;
  font-weight: 800;
  color: var(--ink-3);
  margin-bottom: 8px;
}

.drawer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.drawer-links a {
  padding: 7px 12px;
  background: #f4f3fb;
  border-radius: 9px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink-2);
}

.drawer-links a.pinned {
  background: #eeeaff;
  color: var(--p);
  border: 1px solid #c5b6fb;
}

.drawer-links em {
  font-style: normal;
  font-size: 10.5px;
  background: var(--lime);
  color: var(--lime-ink);
  padding: 1px 5px;
  border-radius: 4px;
  margin-left: 4px;
}
</style>
