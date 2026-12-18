<script setup lang="ts">
defineProps<{
  href: string;
  label: string;
  variant?: 'primary' | 'alt';
}>();
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="sponsored nofollow noopener noreferrer"
    :class="variant === 'alt' ? 'btn-alt' : 'btn-cta'"
  >
    <span>{{ label }}</span>
    <span aria-hidden="true">↗</span>
  </a>
</template>
