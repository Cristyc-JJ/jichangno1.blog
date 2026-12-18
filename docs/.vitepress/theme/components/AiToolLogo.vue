<script setup lang="ts">
import { computed, ref } from 'vue';
import { getAiToolBySlug } from '../../../data/ai-tools';

const props = withDefaults(
  defineProps<{
    slug: string;
    size?: number;
  }>(),
  {
    size: 40
  }
);

const tool = computed(() => getAiToolBySlug(props.slug));
const imgError = ref(false);
const showImg = computed(() => Boolean(tool.value?.logo && tool.value.logoStatus === 'verified' && !imgError.value));
</script>

<template>
  <span
    class="ai-logo-box"
    :style="{ width: `${size}px`, height: `${size}px` }"
    :title="tool?.name || slug"
  >
    <img
      v-if="showImg && tool?.logo"
      :src="tool.logo"
      :alt="`${tool.name} 官方品牌标识`"
      :width="size"
      :height="size"
      loading="lazy"
      decoding="async"
      class="ai-logo-img"
      @error="imgError = true"
    />
    <span v-else class="ai-logo-seal" aria-label="临时文字标识">
      {{ tool?.sealChar || slug.slice(0, 1).toUpperCase() }}
    </span>
  </span>
</template>

<style scoped>
.ai-logo-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid rgba(107, 70, 193, 0.16);
  padding: 5px;
  flex-shrink: 0;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
}
.ai-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}
.ai-logo-seal {
  width: 100%;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.14), rgba(167, 139, 250, 0.22));
  color: #5b21b6;
  font-weight: 800;
  font-size: 0.95rem;
}
</style>
