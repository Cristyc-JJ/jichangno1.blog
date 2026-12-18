<script setup lang="ts">
import { computed, ref } from 'vue';
import { AI_CATEGORIES, AI_TOOLS, type AiCategoryId } from '../../../data/ai-tools';
import AiToolLogo from './AiToolLogo.vue';

const props = withDefaults(
  defineProps<{
    category?: AiCategoryId | 'all';
    hideFilter?: boolean;
  }>(),
  {
    category: 'all',
    hideFilter: false
  }
);

const activeCategory = ref<AiCategoryId | 'all'>(props.category);
const query = ref('');

const filteredTools = computed(() => {
  const q = query.value.trim().toLowerCase();
  return AI_TOOLS.filter((tool) => {
    if (activeCategory.value !== 'all' && tool.category !== activeCategory.value) return false;
    if (!q) return true;
    return (
      tool.name.toLowerCase().includes(q) ||
      tool.vendor.toLowerCase().includes(q) ||
      tool.positioning.toLowerCase().includes(q) ||
      tool.networkNeeds.toLowerCase().includes(q)
    );
  });
});
</script>

<template>
  <section class="ai-dir" aria-label="AI 工具图鉴目录">
    <div v-if="!hideFilter" class="ai-dir-controls">
      <div class="ai-tabs" role="tablist">
        <button
          type="button"
          class="ai-tab"
          :class="{ active: activeCategory === 'all' }"
          @click="activeCategory = 'all'"
        >
          全部 ({{ AI_TOOLS.length }})
        </button>
        <button
          v-for="cat in AI_CATEGORIES"
          :key="cat.id"
          type="button"
          class="ai-tab"
          :class="{ active: activeCategory === cat.id }"
          @click="activeCategory = cat.id"
        >
          {{ cat.title.replace(/^[A-D]\.\s*/, '') }} ({{ cat.count }})
        </button>
      </div>
      <div class="ai-search-wrap">
        <input
          v-model="query"
          type="search"
          class="ai-search-input"
          placeholder="搜索工具名称、开发商或网络特征（如 ChatGPT、TUN、直连）…"
          aria-label="搜索 AI 工具"
        />
      </div>
    </div>

    <div class="ai-grid">
      <a
        v-for="tool in filteredTools"
        :key="tool.slug"
        :href="`/ai/tools/${tool.slug}/`"
        class="ai-card"
      >
        <div class="ai-card-head">
          <AiToolLogo :slug="tool.slug" :size="42" />
          <div class="ai-card-titles">
            <div class="ai-card-name">{{ tool.name }}</div>
            <div class="ai-card-vendor">{{ tool.vendor }}</div>
          </div>
          <span class="ai-badge">{{ tool.categoryLabel.replace('AI ', '') }}</span>
        </div>
        <p class="ai-card-pos">{{ tool.positioning }}</p>
        <div class="ai-card-foot">
          <span class="ai-card-status">{{ tool.logoStatus === 'missing' ? '文字标识' : '官方图标' }}</span>
          <span class="ai-card-more">查看档案 →</span>
        </div>
      </a>
    </div>

    <p v-if="filteredTools.length === 0" class="ai-empty">
      未找到匹配“{{ query }}”的 AI 工具，请尝试清空关键词或切换分类。
    </p>
  </section>
</template>

<style scoped>
.ai-dir {
  margin: 18px 0 28px;
}
.ai-dir-controls {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
  padding: 14px;
  border-radius: 14px;
  background: rgba(248, 250, 252, 0.9);
  border: 1px solid rgba(107, 70, 193, 0.14);
}
.ai-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.ai-tab {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(107, 70, 193, 0.2);
  background: #ffffff;
  color: #334155;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}
.ai-tab.active,
.ai-tab:hover {
  background: #6b46c1;
  color: #ffffff;
  border-color: #6b46c1;
}
.ai-search-input {
  width: 100%;
  padding: 9px 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  font-size: 0.92rem;
  color: #0f172a;
}
.ai-search-input:focus {
  outline: none;
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.12);
}
.ai-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 14px;
}
.ai-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 14px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  text-decoration: none !important;
  color: inherit;
  transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
}
.ai-card:hover {
  transform: translateY(-2px);
  border-color: rgba(124, 58, 237, 0.45);
  box-shadow: 0 8px 20px rgba(107, 70, 193, 0.08);
}
.ai-card-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.ai-card-titles {
  flex: 1;
  min-width: 0;
}
.ai-card-name {
  font-weight: 700;
  font-size: 0.98rem;
  color: #0f172a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ai-card-vendor {
  font-size: 0.78rem;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ai-badge {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.09);
  color: #5b21b6;
  flex-shrink: 0;
}
.ai-card-pos {
  font-size: 0.85rem;
  line-height: 1.5;
  color: #475569;
  margin: 0 0 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.ai-card-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.78rem;
  padding-top: 8px;
  border-top: 1px dashed #e2e8f0;
}
.ai-card-status {
  color: #64748b;
}
.ai-card-more {
  color: #6b46c1;
  font-weight: 600;
}
.ai-empty {
  padding: 20px;
  text-align: center;
  color: #64748b;
}
</style>
