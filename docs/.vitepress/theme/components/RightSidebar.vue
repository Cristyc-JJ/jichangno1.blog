<script setup lang="ts">
import FeaturedBrandPanel from './FeaturedBrandPanel.vue';
import PopularTopics from './PopularTopics.vue';
import RecentUpdates from './RecentUpdates.vue';
</script>

<template>
  <aside class="right-rail" aria-label="右侧推荐与工具信息栏">
    <FeaturedBrandPanel />
    <PopularTopics />
    <RecentUpdates />
  </aside>
</template>

<style scoped>
.right-rail {
  display: flex;
  flex-direction: column;
  gap: 14px;
  position: sticky;
  top: 78px;
  max-height: calc(100vh - 94px);
  overflow-y: auto;
}

@media (max-width: 1040px) {
  .right-rail {
    position: static;
    max-height: none;
    overflow: visible;
  }
}
</style>
