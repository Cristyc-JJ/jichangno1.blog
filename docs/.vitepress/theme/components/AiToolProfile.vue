<script setup lang="ts">
import { computed } from 'vue';
import { getAiToolBySlug } from '../../../data/ai-tools';
import AiToolLogo from './AiToolLogo.vue';

const props = defineProps<{
  slug: string;
}>();

const tool = computed(() => getAiToolBySlug(props.slug));
</script>

<template>
  <section v-if="tool" class="ai-profile-head" aria-label="AI 工具档案摘要">
    <div class="ai-profile-top">
      <AiToolLogo :slug="tool.slug" :size="60" />
      <div class="ai-profile-meta">
        <div class="ai-profile-kicker">{{ tool.categoryLabel }} · {{ tool.vendor }}</div>
        <div class="ai-profile-status">服务状态：{{ tool.status }}</div>
        <div class="ai-profile-links">
          <a :href="tool.officialUrl" target="_blank" rel="nofollow noopener noreferrer" class="ai-official-btn">
            访问官方网站 ↗
          </a>
          <span class="ai-logo-note">图标状态：{{ tool.logoStatus === 'verified' ? '已本地化官方图标' : '缺失官方矢量图（使用文字标识）' }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ai-profile-head {
  margin: 12px 0 20px;
  padding: 16px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.05), rgba(248, 250, 252, 0.95));
  border: 1px solid rgba(107, 70, 193, 0.2);
}
.ai-profile-top {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.ai-profile-meta {
  flex: 1;
  min-width: 220px;
}
.ai-profile-kicker {
  font-size: 0.86rem;
  font-weight: 700;
  color: #5b21b6;
  margin-bottom: 4px;
}
.ai-profile-status {
  font-size: 0.86rem;
  color: #334155;
  margin-bottom: 10px;
}
.ai-profile-links {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.ai-official-btn {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: 8px;
  background: #6b46c1;
  color: #ffffff !important;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none !important;
}
.ai-logo-note {
  font-size: 0.78rem;
  color: #64748b;
}
</style>
