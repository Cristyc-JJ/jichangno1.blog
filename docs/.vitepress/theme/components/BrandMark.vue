<script setup lang="ts">
defineProps<{
  sealChar: string;
  logo?: string | null;
  featured?: boolean;
  size?: 'sm' | 'md' | 'lg';
}>();
</script>

<template>
  <span
    class="brand-mark"
    :class="[`size-${size || 'md'}`, { featured }]"
    aria-hidden="true"
  >
    <img
      v-if="logo"
      :src="logo"
      alt=""
      loading="lazy"
      decoding="async"
    />
    <span v-else class="seal-char">{{ sealChar }}</span>
  </span>
</template>

<style scoped>
.brand-mark {
  display: inline-grid;
  place-items: center;
  border-radius: 13px;
  background: #eeedf8;
  color: #504685;
  font-weight: 900;
  flex-shrink: 0;
  user-select: none;
  overflow: hidden;
}

.brand-mark.size-sm {
  width: 36px;
  height: 36px;
  font-size: 17px;
  border-radius: 10px;
}

.brand-mark.size-md {
  width: 48px;
  height: 48px;
  font-size: 22px;
}

.brand-mark.size-lg {
  width: 60px;
  height: 60px;
  font-size: 28px;
  border-radius: 16px;
}

.brand-mark.featured {
  color: #ffffff;
  background: linear-gradient(140deg, #9a6cff, #4322da);
}

.brand-mark img {
  width: 78%;
  height: 78%;
  object-fit: contain;
}
</style>
