<script setup lang="ts">
import { computed } from 'vue';
import { BRANDS } from '../../../data/brands';

const props = defineProps<{
  selectedIds: string[];
}>();

const emit = defineEmits<{
  (e: 'remove', id: string): void;
  (e: 'clear'): void;
}>();

const selectedBrands = computed(() =>
  props.selectedIds
    .map((id) => BRANDS.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
);

const compareHref = computed(() => {
  const slugs = selectedBrands.value.map((b) => b.slug).join(',');
  return `/compare/?brands=${encodeURIComponent(slugs)}`;
});
</script>

<template>
  <aside
    v-if="selectedBrands.length > 0"
    class="compare-tray"
    aria-label="已选品牌对比栏"
  >
    <div class="tray-inner wrap">
      <div class="tray-items">
        <span class="tray-count tabular-nums">
          已选 {{ selectedBrands.length }} / 4 家对比：
        </span>
        <span
          v-for="brand in selectedBrands"
          :key="brand.id"
          class="tray-chip"
        >
          <span class="tabular-nums">{{ brand.order }}</span>
          <span>{{ brand.name }}</span>
          <button
            type="button"
            class="chip-remove"
            :aria-label="`移除 ${brand.name}`"
            @click="emit('remove', brand.id)"
          >
            ×
          </button>
        </span>
      </div>
      <div class="tray-actions">
        <button type="button" class="tray-clear" @click="emit('clear')">
          清空
        </button>
        <a
          v-if="selectedBrands.length >= 2"
          :href="compareHref"
          class="btn-cta tray-go"
        >
          开始并排对比 ({{ selectedBrands.length }}) →
        </a>
        <span v-else class="tray-hint">再选 1 家即可并排对比</span>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.compare-tray {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 14px;
  z-index: 40;
  pointer-events: none;
}

.tray-inner {
  pointer-events: auto;
  background: #19182d;
  color: #ffffff;
  border-radius: 16px;
  padding: 12px 18px;
  box-shadow: 0 18px 44px rgba(25, 24, 45, 0.28);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.tray-items {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.tray-count {
  font-size: 13px;
  color: #d2cef0;
  font-weight: 600;
}

.tray-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  padding: 4px 10px;
  border-radius: 9px;
  font-size: 13px;
  font-weight: 600;
}

.chip-remove {
  color: #e3fa93;
  font-size: 16px;
  line-height: 1;
  padding: 0 2px;
}

.tray-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tray-clear {
  color: #d2cef0;
  font-size: 13px;
  padding: 6px 10px;
  min-height: 36px;
}

.tray-clear:hover {
  color: #ffffff;
}

.tray-go {
  min-height: 38px;
  padding: 7px 16px;
  font-size: 13px;
}

.tray-hint {
  font-size: 13px;
  color: #e3fa93;
}
</style>
