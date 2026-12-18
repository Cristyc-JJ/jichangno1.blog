<script setup lang="ts">
import { computed } from 'vue';
import { BRANDS } from '../../../data/brands';
import { getSortedBrands } from '../../../data/brand-sort';
import BrandLogo from './BrandLogo.vue';
import AffiliateLink from './AffiliateLink.vue';

const edgeNova = computed(() => getSortedBrands(BRANDS, 'default')[0]);
</script>

<template>
  <section v-if="edgeNova" class="featured-panel" aria-label="本站主推品牌推荐">
    <div class="fp-badges">
      <span class="fp-main">本站主推</span>
      <span class="fp-pin">编辑推荐 · 固定置顶</span>
    </div>

    <div class="fp-brand">
      <BrandLogo
        :name="edgeNova.name"
        :seal-char="edgeNova.sealChar"
        :logo="edgeNova.logo"
        :featured="true"
        variant="ranking"
      />
      <div>
        <strong>{{ edgeNova.name }}</strong>
        <small>{{ edgeNova.officialEnglishName }}</small>
      </div>
    </div>

    <p class="fp-summary">{{ edgeNova.shortIntro }}</p>

    <div class="fp-specs">
      <div><span>参考档位：</span><b>{{ edgeNova.entryPlanSummary }}</b></div>
      <div><span>优惠码线索：</span><code>{{ edgeNova.coupon }}</code></div>
    </div>

    <p class="fp-disclaimer">
      本站编辑推荐顺序，不代表客观测速排名或全行业性能排名。
    </p>

    <div class="fp-actions">
      <a :href="`/brands/${edgeNova.slug}/`" class="btn-alt">完整档案</a>
      <AffiliateLink :href="edgeNova.affiliateUrl" label="官方注册" variant="primary" />
    </div>
  </section>
</template>

<style scoped>
.featured-panel {
  background: linear-gradient(155deg, #f3efff, #ffffff 72%);
  border: 1.5px solid #b5a4fb;
  border-radius: 16px;
  padding: 14px;
}

.fp-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 10px;
}

.fp-main {
  font-size: 11px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 5px;
  background: var(--lime);
  color: var(--lime-ink);
}

.fp-pin {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 5px;
  background: #eeeaff;
  color: var(--p);
}

.fp-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.fp-brand strong {
  display: block;
  font-size: 16px;
  color: var(--ink);
}

.fp-brand small {
  display: block;
  font-size: 11.5px;
  color: var(--ink-3);
}

.fp-summary {
  margin: 0 0 10px;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--ink-2);
}

.fp-specs {
  background: #ffffff;
  border: 1px solid #e7e5f5;
  border-radius: 9px;
  padding: 8px 10px;
  font-size: 12px;
  color: var(--ink-2);
  display: grid;
  gap: 4px;
  margin-bottom: 8px;
}

.fp-specs code {
  background: #eeeaff;
  color: var(--p);
  padding: 1px 5px;
  border-radius: 4px;
}

.fp-disclaimer {
  margin: 0 0 10px;
  font-size: 11px;
  line-height: 1.5;
  color: var(--ink-3);
}

.fp-actions {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.fp-actions > * {
  width: 100%;
  min-height: 38px;
  font-size: 13px;
}
</style>
