<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug } from '../../../data/brands';

const props = defineProps<{
  slug: string;
}>();

const brand = computed(() => getBrandBySlug(props.slug));
</script>

<template>
  <div v-if="brand" class="brand-data-panel">
    <section class="panel-block">
      <h2>数据层核验参数总览（与首页及排行榜同源）</h2>
      <div class="table-wrap">
        <table class="tabular-nums">
          <tbody>
            <tr><th>品牌名称</th><td>{{ brand.name }}<span v-if="brand.officialEnglishName">（{{ brand.officialEnglishName }}）</span></td></tr>
            <tr><th>收录序号与定位</th><td>{{ brand.order }} · {{ brand.tagline }}</td></tr>
            <tr><th>入门套餐线索</th><td>{{ brand.entryPlanSummary }}</td></tr>
            <tr><th>流量与倍率线索</th><td>{{ brand.traffic }}；倍率：{{ brand.multiplier }}</td></tr>
            <tr><th>年付参考线索</th><td>{{ brand.annualSummary }}</td></tr>
            <tr><th>刷新与重置周期</th><td>{{ brand.resetCycle }}</td></tr>
            <tr><th>线路与协议线索</th><td>{{ brand.routes }}；协议：{{ brand.protocols }}</td></tr>
            <tr><th>地区与节点边界</th><td>{{ brand.regions }}（{{ brand.nodeCount }}）</td></tr>
            <tr><th>设备与系统支持</th><td>{{ brand.deviceLimit }}；系统：{{ brand.supportedSystems }}</td></tr>
            <tr><th>客户端兼容提示</th><td>{{ brand.supportedClients }}</td></tr>
            <tr><th>AI 与流媒体边界</th><td>AI：{{ brand.aiSupport }}；流媒体：{{ brand.streamingSupport }}</td></tr>
            <tr><th>历史优惠码线索</th><td>{{ brand.coupon ? `${brand.coupon}（${brand.couponConditions}）` : '暂无公开优惠码线索' }}</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="panel-block">
      <h2>统一数据源套餐明细（月付 → 年付 → 一次性）</h2>
      <div class="table-wrap">
        <table class="tabular-nums">
          <thead>
            <tr>
              <th>套餐名称</th>
              <th>支付周期</th>
              <th>参考金额</th>
              <th>每期流量</th>
              <th>线路与限制说明</th>
              <th>资料状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="plan in brand.plans" :key="plan.planId">
              <td><strong>{{ plan.name }}</strong></td>
              <td>{{ plan.payCycle === 'monthly' ? '月付' : plan.payCycle === 'yearly' ? '年付' : '一次性' }}</td>
              <td>{{ plan.payAmount !== null ? `¥${plan.payAmount}` : '未标明总价' }}</td>
              <td>{{ plan.periodTraffic !== null ? `${plan.periodTraffic} GB` : '以官网为准' }}</td>
              <td>{{ plan.routeRights }}；{{ plan.discountConditions }}</td>
              <td>{{ plan.source }}（{{ plan.sourceDate }}）</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="panel-block">
      <h2>{{ brand.name }}专属常见问题（{{ brand.faq.length }} 题）</h2>
      <div class="faq-list">
        <details v-for="(item, idx) in brand.faq" :key="idx" class="faq-item" open>
          <summary>{{ idx + 1 }}. {{ item.q }}</summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </section>
  </div>
</template>

<style scoped>
.brand-data-panel {
  margin: 28px 0;
}

.panel-block {
  margin-bottom: 28px;
}

.faq-list {
  display: grid;
  gap: 10px;
}

.faq-item {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 12px 16px;
}

.faq-item summary {
  cursor: pointer;
  font-weight: 700;
  color: var(--ink);
}

.faq-item p {
  margin: 10px 0 0;
  color: var(--ink-2);
  font-size: 14.5px;
  line-height: 1.75;
}
</style>
