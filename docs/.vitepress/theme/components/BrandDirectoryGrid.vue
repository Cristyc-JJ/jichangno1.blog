<script setup lang="ts">
import { BRANDS } from '../../../data/brands';
import { getSortedBrands } from '../../../data/brand-sort';
import BrandLogo from './BrandLogo.vue';
import AffiliateLink from './AffiliateLink.vue';

const sortedBrands = getSortedBrands(BRANDS, 'default');
</script>

<template>
  <div class="brands-grid">
    <article
      v-for="brand in sortedBrands"
      :key="brand.id"
      class="brand-card"
      :class="{ top: brand.featured }"
    >
      <div class="b-head">
        <BrandLogo
          :name="brand.name"
          :seal-char="brand.sealChar"
          :logo="brand.logo"
          :featured="brand.featured"
          variant="directory"
        />
        <div class="b-title">
          <div class="b-line">
            <span class="b-num tabular-nums">{{ brand.order }}</span>
            <strong>{{ brand.name }}</strong>
            <span v-if="brand.featured" class="b-badge">本站主推</span>
          </div>
          <small>{{ brand.entryPlanSummary }}</small>
        </div>
      </div>

      <p class="b-short">{{ brand.shortIntro }}</p>

      <div class="b-meta">
        <span>线路：{{ brand.routes }}</span>
        <span v-if="brand.coupon">优惠码线索：{{ brand.coupon }}</span>
      </div>

      <div class="b-links">
        <a :href="`/brands/${brand.slug}/`" class="btn-alt">完整档案</a>
        <AffiliateLink
          :href="brand.affiliateUrl"
          :label="`前往${brand.name}`"
          :variant="brand.featured ? 'primary' : 'alt'"
        />
      </div>
    </article>
  </div>
</template>

<style scoped>
.brands-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 22px 0;
}

.brand-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.brand-card.top {
  background: linear-gradient(120deg, #f4f0ff, #ffffff 70%);
  border-color: #a794fa;
}

.b-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.b-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.b-num {
  font-weight: 900;
  font-style: italic;
  color: var(--p);
}

.b-title strong {
  font-size: 18px;
  color: var(--ink);
}

.b-title small {
  display: block;
  font-size: 12px;
  color: var(--ink-3);
  margin-top: 2px;
}

.b-badge {
  font-size: 11px;
  font-weight: 800;
  padding: 2px 6px;
  background: var(--lime);
  color: var(--lime-ink);
  border-radius: 5px;
}

.b-short {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ink-2);
  flex: 1;
}

.b-meta {
  font-size: 12px;
  color: var(--ink-3);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.b-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.b-links > * {
  flex: 1 1 auto;
}

@media (max-width: 1080px) {
  .brands-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 720px) {
  .brands-grid {
    grid-template-columns: 1fr;
  }
}
</style>
