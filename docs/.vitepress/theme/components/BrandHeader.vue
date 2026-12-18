<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug } from '../../../data/brands';
import BrandLogo from './BrandLogo.vue';
import AffiliateLink from './AffiliateLink.vue';

const props = defineProps<{
  slug: string;
}>();

const brand = computed(() => getBrandBySlug(props.slug));
</script>

<template>
  <section v-if="brand" class="brand-hero" :class="{ top: brand.featured }">
    <div class="bh-top">
      <BrandLogo
        :name="brand.name"
        :seal-char="brand.sealChar"
        :logo="brand.logo"
        :featured="brand.featured"
        variant="detail"
      />
      <div class="bh-title">
        <div class="bh-kicker">
          <span class="tabular-nums">收录序号 {{ brand.order }}</span>
          <span v-if="brand.officialEnglishName" class="bh-en">{{ brand.officialEnglishName }}</span>
          <span v-if="brand.featured" class="bh-badge">本站唯一主推</span>
        </div>
        <h1>{{ brand.name }}怎么样｜{{ brand.tagline }}</h1>
      </div>
    </div>

    <p class="bh-pos">{{ brand.positioning }}</p>

    <div class="bh-specs">
      <div><span>入门线索</span><b>{{ brand.entryPlanSummary }}</b></div>
      <div><span>线路线索</span><b>{{ brand.routes }}</b></div>
      <div><span>历史优惠码</span><b>{{ brand.coupon || '无公开记录' }}</b></div>
    </div>

    <div class="bh-actions">
      <AffiliateLink
        :href="brand.affiliateUrl"
        :label="`前往${brand.name}官方注册入口`"
        :variant="brand.featured ? 'primary' : 'alt'"
      />
      <a href="/compare/" class="btn-alt">加入横向对比</a>
      <a href="/tools/" class="btn-alt">用计算器核算成本</a>
    </div>
  </section>
</template>

<style scoped>
.brand-hero {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 24px;
  margin-bottom: 24px;
}

.brand-hero.top {
  background: linear-gradient(115deg, #f4f0ff, #ffffff 68%);
  border-color: #a794fa;
}

.bh-top {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 14px;
}

.bh-kicker {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ink-3);
  margin-bottom: 4px;
}

.bh-en {
  background: #f0eff8;
  color: #504685;
  padding: 2px 8px;
  border-radius: 5px;
}

.bh-badge {
  background: var(--lime);
  color: var(--lime-ink);
  padding: 2px 8px;
  border-radius: 5px;
}

.bh-title h1 {
  margin: 0;
  font-size: clamp(22px, 2.6vw, 32px);
  line-height: 1.25;
  font-weight: 900;
  color: var(--ink);
}

.bh-pos {
  margin: 0 0 16px;
  font-size: 15.5px;
  line-height: 1.75;
  color: var(--ink-2);
}

.bh-specs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 18px;
}

.bh-specs > div {
  background: #f9f9fd;
  border: 1px solid #e7e6f4;
  border-radius: 10px;
  padding: 10px 12px;
}

.bh-specs span {
  display: block;
  font-size: 11.5px;
  color: var(--ink-3);
  margin-bottom: 3px;
}

.bh-specs b {
  font-size: 13px;
  color: var(--ink);
}

.bh-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 740px) {
  .bh-specs {
    grid-template-columns: 1fr;
  }
}
</style>
