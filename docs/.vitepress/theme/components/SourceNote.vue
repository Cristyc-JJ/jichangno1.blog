<script setup lang="ts">
defineProps<{
  title?: string;
  date?: string;
  tierLabel?: string;
}>();
</script>

<template>
  <aside class="source-note" role="note">
    <div class="source-head">
      <strong>{{ title || '资料口径与核验说明' }}</strong>
      <span v-if="tierLabel" class="tier-tag">{{ tierLabel }}</span>
      <span v-if="date" class="date-tag tabular-nums">整理日：{{ date }}</span>
    </div>
    <div class="source-body">
      <slot />
    </div>
  </aside>
</template>

<style scoped>
.source-note {
  margin: 22px 0;
  padding: 16px 20px;
  background: #f4f2ff;
  border: 1px solid #d9d3fa;
  border-radius: 14px;
  font-size: 14px;
  line-height: 1.7;
  color: #363452;
}

.source-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin-bottom: 8px;
}

.source-head strong {
  color: #19182d;
  font-size: 15px;
}

.tier-tag {
  font-size: 12px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  background: #e3fa93;
  color: #2c3807;
}

.date-tag {
  font-size: 12px;
  color: #5b5978;
}

.source-body :deep(p:last-child) {
  margin-bottom: 0;
}
</style>
