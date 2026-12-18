<script setup lang="ts">
import { CATEGORY_HUBS } from '../../../data/topics';

const props = defineProps<{
  compactBar?: boolean;
}>();

const visibleHubs = props.compactBar ? CATEGORY_HUBS.slice(0, 4) : CATEGORY_HUBS;
</script>

<template>
  <section class="topic-bar" :class="{ 'compact-bar': compactBar }">
    <div class="portal-wrap topic-grid" :class="{ 'cols-4': compactBar }">
      <a
        v-for="hub in visibleHubs"
        :key="hub.id"
        :href="hub.link"
        class="topic-item"
      >
        <span class="ico" aria-hidden="true">
          <svg
            v-if="hub.icon === 'book'"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            stroke="currentColor"
            fill="none"
            stroke-linejoin="round"
            stroke-width="1.75"
          >
            <path d="M3 5Q8 3 12 6Q16 3 21 5V19Q16 17 12 20Q8 17 3 19ZM12 6V20" />
          </svg>
          <svg
            v-else-if="hub.icon === 'layers'"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            stroke="currentColor"
            fill="none"
            stroke-linejoin="round"
            stroke-width="1.75"
          >
            <path d="M12 2 2 7 12 12 22 7ZM2 12 12 17 22 12M2 17 12 22 22 17" />
          </svg>
          <svg
            v-else-if="hub.icon === 'terminal'"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            stroke="currentColor"
            fill="none"
            stroke-linejoin="round"
            stroke-width="1.75"
          >
            <path d="M3 4H21V17H3ZM7 21H17M12 17V21M7 9 10 11 7 13M13 13H17" />
          </svg>
          <svg
            v-else-if="hub.icon === 'sparkle'"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            stroke="currentColor"
            fill="none"
            stroke-linejoin="round"
            stroke-width="1.75"
          >
            <path d="M10 2Q10 12 1 12Q10 12 10 22Q10 12 19 12Q10 12 10 2ZM19 2V8M16 5H22" />
          </svg>
          <svg
            v-else-if="hub.icon === 'compass'"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            stroke="currentColor"
            fill="none"
            stroke-linejoin="round"
            stroke-width="1.75"
          >
            <circle cx="12" cy="12" r="9" />
            <polygon points="16,8 14,14 8,16 10,10" />
          </svg>
          <svg
            v-else
            viewBox="0 0 24 24"
            width="22"
            height="22"
            stroke="currentColor"
            fill="none"
            stroke-linejoin="round"
            stroke-width="1.75"
          >
            <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.5-2.5z" />
          </svg>
        </span>
        <span class="topic-text">
          <strong>{{ hub.title }}</strong>
          <small>{{ hub.subtitle }}</small>
        </span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.topic-bar.compact-bar {
  background: #ffffff;
  border-bottom: 1px solid #e5e5f0;
}

.topic-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  padding: 20px 0;
}

.topic-grid.cols-4 {
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  padding: 18px 0;
}

.topic-item {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 44px;
}

.cols-4 .topic-item {
  padding-left: 11%;
  border-left: 1px solid #e8e7f2;
}

.cols-4 .topic-item:first-child {
  padding-left: 0;
  border-left: none;
}

.ico {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  background: #f2efff;
  border-radius: 13px;
  color: var(--p);
  flex-shrink: 0;
}

.topic-text strong {
  display: block;
  font-size: 16px;
  color: var(--ink);
}

.topic-item:hover .topic-text strong {
  color: var(--p);
}

.topic-text small {
  display: block;
  color: var(--ink-3);
  font-size: 13px;
}

@media (max-width: 980px) {
  .cols-4 .topic-item {
    padding-left: 6%;
    gap: 8px;
  }
  .cols-4 .topic-text small {
    display: none;
  }
}

@media (max-width: 740px) {
  .topic-grid.cols-4 {
    padding: 12px 0;
  }
  .cols-4 .topic-item,
  .cols-4 .topic-item:first-child {
    flex-direction: column;
    border-left: none;
    padding-left: 0;
    gap: 5px;
    text-align: center;
  }
  .ico {
    width: 34px;
    height: 34px;
    border-radius: 10px;
  }
  .topic-text strong {
    font-size: 13px;
  }
}
</style>
