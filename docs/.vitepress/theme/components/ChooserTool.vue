<script setup lang="ts">
import { computed, ref } from 'vue';
import { BRANDS, getPlansByBrandId } from '../../../data/brands';
import { filterAndSortBrands } from '../../../data/brand-sort';
import BrandLogo from './BrandLogo.vue';
import AffiliateLink from './AffiliateLink.vue';

const usageTier = ref<'low' | 'mid' | 'high' | 'irregular'>('mid');
const budgetTier = ref<'low-month' | 'mid-month' | 'long-term'>('mid-month');
const focusNeed = ref<'any' | 'client' | 'multi-device' | 'cycle'>('any');

interface EvaluatedBrand {
  brand: (typeof BRANDS)[number];
  matched: boolean;
  reason: string;
}

const evaluated = computed<EvaluatedBrand[]>(() => {
  return filterAndSortBrands(BRANDS, {
    predicate: (brand) => {
      const plan = getPlansByBrandId(brand.id)[0];
      const refPrice = plan?.payAmount ?? null;
      const refTraffic = plan?.periodTraffic ?? null;
      const reasonsFail: string[] = [];
      const reasonsPass: string[] = [];

      if (usageTier.value === 'irregular') {
        if (brand.id === 'edgenova' || brand.id === 'jilianyun') {
          reasonsPass.push('历史资料同时有不限时流量包线索，适合按需启用');
        } else {
          reasonsFail.push('历史资料以按月刷新为主，不固定频率使用可能浪费月度额度');
        }
      } else if (usageTier.value === 'high') {
        if (refTraffic !== null && refTraffic >= 120) {
          reasonsPass.push(`历史月度额度线索达 ${refTraffic}GB，接近高用量需求`);
        } else if (brand.id === 'kuaili' || brand.id === 'shenxing') {
          reasonsPass.push('历史多档记录含 120GB–250GB 以上档位线索');
        } else {
          reasonsFail.push('入门参考档流量偏小（60–110GB），高用量需核对更高档位');
        }
      } else if (usageTier.value === 'low') {
        reasonsPass.push('60GB 以内轻度使用均可覆盖，重点核对最低月付门槛');
      } else {
        if (refTraffic !== null && refTraffic < 70) {
          reasonsFail.push(`入门参考档仅 ${refTraffic}GB，61–110GB 用量可能不够用`);
        } else {
          reasonsPass.push('适合核对 100GB–150GB 常规月度档位');
        }
      }

      if (budgetTier.value === 'low-month') {
        if (refPrice !== null && refPrice <= 18) {
          reasonsPass.push(`历史月付线索 ¥${refPrice} 处于 18 元及以下区间`);
        } else {
          reasonsFail.push(
            refPrice !== null
              ? `历史月付参考 ¥${refPrice} 高于 ¥18 预算上限`
              : '缺少低于 ¥18 的明确月付参考线索'
          );
        }
      } else if (budgetTier.value === 'long-term') {
        if (['edgenova', 'speedworld', 'kexinyun', 'yunjiexian', 'shenxing'].includes(brand.id)) {
          reasonsPass.push('历史资料含年付或长周期对比记录，适合核算跨周期价差');
        } else {
          reasonsFail.push('本期选购切入点侧重单月流量或设备限制，长周期优惠线索较少');
        }
      } else {
        reasonsPass.push('月付 20–25 元常规档位区间可纳入对照');
      }

      if (focusNeed.value === 'client') {
        if (['kuaili', 'edgenova', 'speedworld'].includes(brand.id)) {
          reasonsPass.push('档案重点标注了第三方客户端与订阅格式核验项');
        }
      } else if (focusNeed.value === 'multi-device') {
        if (['dalaoyun', 'jilianyun', 'shandianshu'].includes(brand.id)) {
          reasonsPass.push('档案重点拆解了并发设备数、出口 IP 或双入口切换规则');
        } else {
          reasonsFail.push('未以多设备并发或双入口为核心对比维度');
        }
      } else if (focusNeed.value === 'cycle') {
        if (brand.topicGroup === 'billing-cycle') {
          reasonsPass.push('核心切入点直接对应付款周期、刷新日或首续费差异');
        } else {
          reasonsFail.push('当前重点切入点非付费周期专题');
        }
      }

      const matched = reasonsFail.length === 0;
      return {
        matched,
        reason: matched ? reasonsPass.join('；') : reasonsFail.join('；')
      };
    }
  }).map((item) => ({
    brand: item.brand,
    matched: item.brand.pinned ? true : item.matchesFilter,
    reason: item.brand.pinned && !item.matchesFilter
      ? `${item.mismatchReason}（作为本站编辑主推固定置顶，供横向对照）`
      : item.mismatchReason || '符合当前筛选条件'
  }));
});

const includedList = computed(() => evaluated.value.filter((e) => e.matched));
const excludedList = computed(() => evaluated.value.filter((e) => !e.matched));

function resetFilters() {
  usageTier.value = 'mid';
  budgetTier.value = 'mid-month';
  focusNeed.value = 'any';
}
</script>

<template>
  <section class="chooser-box" aria-label="三步机场条件筛选器">
    <div class="steps-grid">
      <fieldset class="step-card">
        <legend>第一步：每月预计实际用量</legend>
        <label><input v-model="usageTier" type="radio" value="low" /> 60GB 以内（轻度浏览/周末备用）</label>
        <label><input v-model="usageTier" type="radio" value="mid" /> 61–110GB（日常办公与资料检索）</label>
        <label><input v-model="usageTier" type="radio" value="high" /> 111GB 以上（视频会议/大文件）</label>
        <label><input v-model="usageTier" type="radio" value="irregular" /> 使用频率不固定（出差/跨月闲置）</label>
      </fieldset>

      <fieldset class="step-card">
        <legend>第二步：可接受预付方式与预算</legend>
        <label><input v-model="budgetTier" type="radio" value="low-month" /> 严格低门槛试水（历史参考 ≤ ¥18/月）</label>
        <label><input v-model="budgetTier" type="radio" value="mid-month" /> 常规月付比价（历史参考 ¥18–¥25/月）</label>
        <label><input v-model="budgetTier" type="radio" value="long-term" /> 接受年付或一次性流量包预付</label>
      </fieldset>

      <fieldset class="step-card">
        <legend>第三步：最在意的限制条件</legend>
        <label><input v-model="focusNeed" type="radio" value="any" /> 无额外偏好，先看综合入选名单</label>
        <label><input v-model="focusNeed" type="radio" value="client" /> 看重第三方客户端导入与订阅兼容</label>
        <label><input v-model="focusNeed" type="radio" value="multi-device" /> 多设备同时在线或双入口切换</label>
        <label><input v-model="focusNeed" type="radio" value="cycle" /> 看重首续费价差与流量刷新周期</label>
      </fieldset>
    </div>

    <div class="chooser-bar">
      <div class="chooser-summary tabular-nums">
        符合条件：<strong>{{ includedList.length }}</strong> 家 · 暂未入选：<strong>{{ excludedList.length }}</strong> 家
      </div>
      <button type="button" class="btn-alt" @click="resetFilters">清空重选</button>
    </div>

    <div v-if="includedList.length === 0" class="empty-state">
      <h3>当前组合条件下暂无完全匹配的参考品牌</h3>
      <p>
        原因：例如同时选择「≤¥18 低门槛月付」与「多设备并发/高用量」时，入门参考档通常受限于流量额度或缺少明确的多 IP 并发说明。建议放宽预算档位或改用「不固定频率」先核对流量包。
      </p>
      <button type="button" class="btn-cta" @click="resetFilters">恢复默认条件</button>
    </div>

    <div v-else class="result-list">
      <h3>符合当前条件的候选品牌（{{ includedList.length }} 家）</h3>
      <div
        v-for="item in includedList"
        :key="item.brand.id"
        class="result-card"
        :class="{ top: item.brand.featured }"
      >
        <div class="result-head">
          <BrandLogo
            :name="item.brand.name"
            :seal-char="item.brand.sealChar"
            :logo="item.brand.logo"
            :featured="item.brand.featured"
            variant="compare"
          />
          <strong>{{ item.brand.order }} {{ item.brand.name }}</strong>
          <span v-if="item.brand.featured" class="badge-lime">本站主推</span>
        </div>
        <p class="reason-ok">入选依据：{{ item.reason }}</p>
        <div class="result-actions">
          <a :href="`/brands/${item.brand.slug}/`" class="btn-alt">查看档案与待确认项</a>
          <AffiliateLink :href="item.brand.affiliateUrl" :label="`前往${item.brand.name}`" :variant="item.brand.featured ? 'primary' : 'alt'" />
        </div>
      </div>
    </div>

    <details class="excluded-box">
      <summary>查看未入选的 {{ excludedList.length }} 家及具体排除原因</summary>
      <ul>
        <li v-for="item in excludedList" :key="item.brand.id">
          <strong>{{ item.brand.order }} {{ item.brand.name }}</strong>：{{ item.reason }}
        </li>
      </ul>
    </details>
  </section>
</template>

<style scoped>
.chooser-box {
  margin: 24px 0 36px;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.step-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.step-card legend {
  font-weight: 800;
  color: var(--ink);
  padding: 0 6px;
  font-size: 14.5px;
}

.step-card label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13.5px;
  color: var(--ink-2);
  cursor: pointer;
}

.chooser-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 20px 0 16px;
  flex-wrap: wrap;
  gap: 12px;
}

.chooser-summary {
  font-size: 15px;
  color: var(--ink);
}

.empty-state {
  background: #fff9f2;
  border: 1px solid #f0d7b8;
  border-radius: 14px;
  padding: 22px;
}

.empty-state h3 {
  margin: 0 0 8px;
}

.result-list {
  display: grid;
  gap: 12px;
}

.result-list h3 {
  margin: 0 0 4px;
  font-size: 18px;
}

.result-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 16px 20px;
}

.result-card.top {
  background: linear-gradient(110deg, #f4f0ff, #ffffff 65%);
  border-color: #b5a4fb;
}

.result-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.badge-lime {
  font-size: 11px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 5px;
  background: var(--lime);
  color: var(--lime-ink);
}

.reason-ok {
  margin: 0 0 12px;
  font-size: 14px;
  color: var(--ink-2);
}

.result-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.excluded-box {
  margin-top: 22px;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 14px 18px;
}

.excluded-box summary {
  cursor: pointer;
  font-weight: 700;
  color: var(--ink-2);
}

.excluded-box ul {
  margin: 12px 0 0;
  padding-left: 1.2em;
  font-size: 13.5px;
  color: var(--ink-2);
}

@media (max-width: 900px) {
  .steps-grid {
    grid-template-columns: 1fr;
  }
}
</style>
