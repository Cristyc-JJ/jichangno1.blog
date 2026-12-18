<script setup lang="ts">
import { computed, ref } from 'vue';

export type BrandLogoVariant =
  | 'home-featured'
  | 'ranking'
  | 'directory'
  | 'detail'
  | 'sidebar'
  | 'compare';

const props = withDefaults(
  defineProps<{
    name: string;
    sealChar: string;
    logo?: string | null;
    featured?: boolean;
    variant?: BrandLogoVariant;
    decorative?: boolean;
  }>(),
  {
    logo: null,
    featured: false,
    variant: 'ranking',
    decorative: false
  }
);

const imgFailed = ref(false);

const sizePx = computed(() => {
  switch (props.variant) {
    case 'home-featured':
      return 84; // 72px-96px
    case 'detail':
      return 96; // 80px-120px
    case 'directory':
      return 64; // 56px-72px
    case 'ranking':
      return 52; // 48px-64px
    case 'compare':
      return 38; // 32px-44px
    case 'sidebar':
      return 26; // 24px-32px
    default:
      return 52;
  }
});

const showImage = computed(() => Boolean(props.logo) && !imgFailed.value);
</script>

<template>
  <span
    class="brand-logo-box"
    :class="[`variant-${variant}`, { featured, 'has-img': showImage }]"
    :style="{ '--logo-size': `${sizePx}px` }"
    :aria-hidden="decorative || !showImage ? 'true' : undefined"
  >
    <img
      v-if="showImage"
      :src="logo!"
      :alt="decorative ? '' : `${name} 品牌标志`"
      :width="sizePx"
      :height="sizePx"
      decoding="async"
      @error="imgFailed = true"
    />
    <span v-else class="seal-glyph">{{ sealChar }}</span>
  </span>
</template>

<style scoped>
.brand-logo-box {
  display: inline-grid;
  place-items: center;
  width: var(--logo-size);
  height: var(--logo-size);
  min-width: var(--logo-size);
  min-height: var(--logo-size);
  border-radius: clamp(8px, calc(var(--logo-size) * 0.24), 20px);
  background: #eeedf8;
  color: #4f4486;
  font-weight: 900;
  font-size: calc(var(--logo-size) * 0.46);
  line-height: 1;
  user-select: none;
  overflow: hidden;
  flex-shrink: 0;
  border: 1px solid rgba(88, 52, 231, 0.12);
}

.brand-logo-box.has-img {
  background: #ffffff;
  padding: clamp(3px, calc(var(--logo-size) * 0.08), 8px);
}

.brand-logo-box.featured:not(.has-img) {
  color: #ffffff;
  background: linear-gradient(140deg, #9a6cff, #4322da);
  border-color: transparent;
  box-shadow: 0 8px 20px rgba(88, 52, 231, 0.22);
}

.brand-logo-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

@media (max-width: 740px) {
  .brand-logo-box.variant-home-featured {
    width: 64px;
    height: 64px;
    min-width: 64px;
    min-height: 64px;
    font-size: 28px;
  }
  .brand-logo-box.variant-ranking {
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
    font-size: 20px;
  }
  .brand-logo-box.variant-detail {
    width: 72px;
    height: 72px;
    min-width: 72px;
    min-height: 72px;
    font-size: 32px;
  }
}
</style>
