<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vitepress';

const route = useRoute();

const contextualGroup = computed(() => {
  const p = route.path;
  if (p.startsWith('/ranking') || p.startsWith('/choose') || p.startsWith('/compare')) {
    return {
      title: '选购与对比参考',
      links: [
        { text: '10GB 差额什么时候有用？', link: '/choose/same-budget/' },
        { text: '边缘节点月付与流量包怎么比？', link: '/choose/irregular/' },
        { text: '流量倍率与成本计算器', link: '/tools/' },
        { text: '榜单规则与 A/B/C/D 口径', link: '/method/' }
      ]
    };
  }
  if (p.startsWith('/brands')) {
    return {
      title: '品牌核验与对比工具',
      links: [
        { text: '2–4 家套餐并排对比', link: '/compare/' },
        { text: '三步条件筛选机场', link: '/choose/' },
        { text: '客户端下载与选包指南', link: '/clients/' },
        { text: '100GB 实际能用多少？', link: '/guides/traffic/' }
      ]
    };
  }
  return {
    title: '热门科普与工具入口',
    links: [
      { text: '三步条件筛选机场', link: '/choose/' },
      { text: '流量倍率与单位成本计算器', link: '/tools/' },
      { text: 'Clash / 小火箭官方下载', link: '/clients/' },
      { text: 'IPLC、IEPL 与 BGP 区别', link: '/wiki/routes/' },
      { text: '热点正常宽带超时排查', link: '/fix/network/' }
    ]
  };
});
</script>

<template>
  <details class="side-card" open>
    <summary>{{ contextualGroup.title }}</summary>
    <ul class="topic-links">
      <li v-for="l in contextualGroup.links" :key="l.link">
        <a :href="l.link">{{ l.text }}</a>
      </li>
    </ul>
  </details>
</template>

<style scoped>
.side-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 12px 14px;
}

.side-card summary {
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 800;
  color: var(--ink);
  list-style: none;
}

.topic-links {
  list-style: none;
  margin: 10px 0 0;
  padding: 0;
  display: grid;
  gap: 7px;
}

.topic-links a {
  display: block;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-2);
  padding: 4px 6px;
  border-radius: 6px;
}

.topic-links a:hover {
  background: #f4f2ff;
  color: var(--p);
}
</style>
