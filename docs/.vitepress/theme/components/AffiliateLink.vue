<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { BRAND_LINKS } from '../../../data/brand-links';

const props = defineProps<{
  href: string;
  label: string;
  variant?: 'primary' | 'alt';
  urls?: string[];
}>();

const candidateUrls = computed(() => {
  if (props.urls && props.urls.length > 0) return props.urls;
  const matched = BRAND_LINKS.find(
    (link) => link.affiliateUrl === props.href || link.affiliateUrls?.includes(props.href)
  );
  return matched?.affiliateUrls && matched.affiliateUrls.length > 0 ? matched.affiliateUrls : [props.href];
});

function pickRandomUrl(): string {
  const list = candidateUrls.value;
  if (list.length <= 1) return list[0] ?? props.href;
  return list[Math.floor(Math.random() * list.length)];
}

const activeHref = ref(props.href);

watch(
  () => [props.href, props.urls],
  () => {
    activeHref.value = props.href;
  }
);

onMounted(() => {
  if (candidateUrls.value.length > 1) {
    activeHref.value = pickRandomUrl();
  }
});

function handleClick(event: MouseEvent) {
  if (candidateUrls.value.length <= 1) return;
  const chosen = pickRandomUrl();
  activeHref.value = chosen;
  const anchor = event.currentTarget as HTMLAnchorElement | null;
  if (anchor) {
    anchor.href = chosen;
  }
}
</script>

<template>
  <a
    :href="activeHref"
    target="_blank"
    rel="sponsored nofollow noopener noreferrer"
    :class="variant === 'alt' ? 'btn-alt' : 'btn-cta'"
    @click="handleClick"
    @auxclick="handleClick"
  >
    <span>{{ label }}</span>
    <span aria-hidden="true">↗</span>
  </a>
</template>
