<script setup lang="ts">
import { computed, ref } from 'vue';

const activeTab = ref<'cost' | 'usage'>('cost');

// Tab 1: 倍率、套餐成本与年付月付对比
const planType = ref<'monthly' | 'one-time'>('monthly');
const totalPaid = ref<number>(18);
const months = ref<number>(1);
const monthlyQuota = ref<number>(100);
const multiplier = ref<number>(1);
const expectedUsage = ref<number>(65);
const compareMonthlyPrice = ref<number>(22);

function applyPreset(type: 'monthly' | 'one-time', paid: number, m: number, quota: number, mult: number, usage: number, cmpMonthly = 22) {
  planType.value = type;
  totalPaid.value = paid;
  months.value = m;
  monthlyQuota.value = quota;
  multiplier.value = mult;
  expectedUsage.value = usage;
  compareMonthlyPrice.value = cmpMonthly;
}

function resetAll() {
  applyPreset('monthly', 18, 1, 100, 1, 65, 22);
  webHoursPerDay.value = 2;
  videoHoursPerDay.value = 1;
  videoQuality.value = '1080p';
  extraDownloadGb.value = 10;
}

const validationError = computed(() => {
  if (Number.isNaN(Number(totalPaid.value)) || Number(totalPaid.value) < 0) return '实付总额不能为负数。';
  if (Number.isNaN(Number(months.value)) || Number(months.value) < 1) return '包含月数至少为 1 个月。';
  if (Number.isNaN(Number(monthlyQuota.value)) || Number(monthlyQuota.value) < 0) return '标称流量额度不能为负数。';
  if (Number.isNaN(Number(multiplier.value)) || Number(multiplier.value) <= 0) return '节点倍率必须大于 0（常规为 0.5 ~ 5）。';
  if (Number.isNaN(Number(expectedUsage.value)) || Number(expectedUsage.value) < 0) return '预计用量不能为负数。';
  return '';
});

const safeMonths = computed(() => Math.max(1, Number(months.value) || 1));
const safeMultiplier = computed(() => Math.max(0.1, Number(multiplier.value) || 1));
const safeQuota = computed(() => Math.max(0, Number(monthlyQuota.value) || 0));
const safePaid = computed(() => Math.max(0, Number(totalPaid.value) || 0));
const safeUsage = computed(() => Math.max(0, Number(expectedUsage.value) || 0));
const safeCompareMonthly = computed(() => Math.max(0, Number(compareMonthlyPrice.value) || 0));

const transferableGb = computed(() => safeQuota.value / safeMultiplier.value);
const monthlyCost = computed(() => safePaid.value / safeMonths.value);
const effectiveBillableGb = computed(() => Math.min(safeUsage.value, transferableGb.value));

const unitCost = computed(() => {
  if (validationError.value || safeUsage.value <= 0 || effectiveBillableGb.value <= 0) return null;
  if (planType.value === 'one-time') {
    return safePaid.value / Math.min(safeUsage.value * safeMonths.value, transferableGb.value);
  }
  return monthlyCost.value / effectiveBillableGb.value;
});

const gapGb = computed(() => {
  if (planType.value === 'one-time') {
    const totalNeed = safeUsage.value * safeMonths.value;
    return totalNeed > transferableGb.value ? totalNeed - transferableGb.value : 0;
  }
  return safeUsage.value > transferableGb.value ? safeUsage.value - transferableGb.value : 0;
});

// 年付 vs 月付对比与预付风险核算
const equivalentMonthlyTotal = computed(() => safeCompareMonthly.value * safeMonths.value);
const savingsAmount = computed(() => equivalentMonthlyTotal.value - safePaid.value);
const breakEvenMonths = computed(() => {
  if (safeCompareMonthly.value <= 0) return null;
  return safePaid.value / safeCompareMonthly.value;
});

// Tab 2: 每月用量估算器
const webHoursPerDay = ref<number>(2);
const videoHoursPerDay = ref<number>(1);
const videoQuality = ref<'720p' | '1080p' | '4k'>('1080p');
const extraDownloadGb = ref<number>(10);

const videoGbPerHourMap = {
  '720p': 0.9,
  '1080p': 1.8,
  '4k': 5.5
};

const estimatedMonthlyGb = computed(() => {
  const webGb = Math.max(0, Number(webHoursPerDay.value) || 0) * 0.12 * 30;
  const videoGb = Math.max(0, Number(videoHoursPerDay.value) || 0) * videoGbPerHourMap[videoQuality.value] * 30;
  const extraGb = Math.max(0, Number(extraDownloadGb.value) || 0);
  return webGb + videoGb + extraGb;
});

function applyEstimatedToCost() {
  expectedUsage.value = Math.ceil(estimatedMonthlyGb.value);
  activeTab.value = 'cost';
}
</script>

<template>
  <section class="calc-wrap" aria-label="机场流量与成本计算器">
    <div class="calc-mode-tabs" role="tablist">
      <button
        type="button"
        class="mode-tab"
        :class="{ active: activeTab === 'cost' }"
        @click="activeTab = 'cost'"
      >
        倍率、月均成本与年付对比器
      </button>
      <button
        type="button"
        class="mode-tab"
        :class="{ active: activeTab === 'usage' }"
        @click="activeTab = 'usage'"
      >
        每月流量用量估算器
      </button>
      <button type="button" class="btn-reset" @click="resetAll">
        重置所有参数
      </button>
    </div>

    <div v-if="activeTab === 'cost'">
      <div class="preset-bar">
        <span>快速填入假设示例（仅作演示，非实时报价）：</span>
        <button type="button" class="btn-alt" @click="applyPreset('monthly', 18, 1, 100, 1, 65, 18)">
          假设 A：月付 ¥18 / 100GB / 1倍
        </button>
        <button type="button" class="btn-alt" @click="applyPreset('monthly', 96, 12, 120, 1.5, 75, 22)">
          假设 B：年付 ¥96 / 120GB / 1.5倍
        </button>
        <button type="button" class="btn-alt" @click="applyPreset('one-time', 168, 6, 200, 1, 30, 22)">
          假设 C：一次性 ¥168 / 200GB 用 6 个月
        </button>
      </div>

      <div v-if="validationError" class="gap-alert" role="alert">
        <strong>输入校验提示：</strong>{{ validationError }}
      </div>

      <div class="calc-grid">
        <div class="calc-inputs">
          <div class="field">
            <label for="calc-type">计费类型</label>
            <select id="calc-type" v-model="planType">
              <option value="monthly">按月刷新套餐（各月不结转）</option>
              <option value="one-time">一次性不限时流量包（单独核算）</option>
            </select>
          </div>

          <div class="field">
            <label for="calc-paid">实付预付总额（元）</label>
            <input id="calc-paid" v-model.number="totalPaid" type="number" min="0" step="0.5" />
          </div>

          <div class="field">
            <label for="calc-months">{{ planType === 'monthly' ? '包含月数（如年付填 12）' : '预计分摊使用月数' }}</label>
            <input id="calc-months" v-model.number="months" type="number" min="1" step="1" />
          </div>

          <div class="field">
            <label for="calc-quota">{{ planType === 'monthly' ? '每月标称流量额度（GB）' : '流量包总标称额度（GB）' }}</label>
            <input id="calc-quota" v-model.number="monthlyQuota" type="number" min="0" step="1" />
          </div>

          <div class="field">
            <label for="calc-mult">常用节点扣费倍率（如 1、1.5、2）</label>
            <input id="calc-mult" v-model.number="multiplier" type="number" min="0.1" step="0.1" />
          </div>

          <div class="field">
            <label for="calc-usage">预计每月实际传输用量（GB）</label>
            <input id="calc-usage" v-model.number="expectedUsage" type="number" min="0" step="1" />
          </div>

          <div class="field field-full">
            <label for="calc-cmp-monthly">对比基准：同档位月付单价（元/月，用于算年付回本周期）</label>
            <input id="calc-cmp-monthly" v-model.number="compareMonthlyPrice" type="number" min="0" step="1" />
          </div>
        </div>

        <div class="calc-results tabular-nums">
          <h3>核算结果（本地计算，不上传任何数据）</h3>

          <div class="metric-row">
            <span>实际可传输流量上限</span>
            <strong>{{ transferableGb.toFixed(1) }} GB{{ planType === 'monthly' ? ' / 月' : '（总包）' }}</strong>
          </div>

          <div class="metric-row">
            <span>折算每月分摊支出</span>
            <strong>¥{{ monthlyCost.toFixed(2) }} / 月</strong>
          </div>

          <div class="metric-row">
            <span>实际有效单位成本</span>
            <strong v-if="unitCost !== null">¥{{ unitCost.toFixed(3) }} / GB</strong>
            <strong v-else>—（无法除零或输入有误）</strong>
          </div>

          <div v-if="safeMonths > 1 && safeCompareMonthly > 0" class="metric-row">
            <span>对比按月付费差额（{{ safeMonths }}个月）</span>
            <strong>
              {{ savingsAmount >= 0 ? `省 ¥${savingsAmount.toFixed(1)}` : `多花 ¥${Math.abs(savingsAmount).toFixed(1)}` }}
              <small v-if="breakEvenMonths !== null" class="sub-metric">（约 {{ breakEvenMonths.toFixed(1) }} 个月回本）</small>
            </strong>
          </div>

          <div v-if="gapGb > 0" class="gap-alert" role="alert">
            <strong>流量缺口提醒：</strong>按当前倍率折算，你的预计用量超出可传输上限 <strong>{{ gapGb.toFixed(1) }} GB</strong>。该档位无法满足当前预期，不应因低单价而选择不够用的套餐。
          </div>
          <div v-else-if="safeUsage > 0 && !validationError" class="ok-note">
            当前额度可覆盖你的预计用量（余量 {{ (transferableGb - (planType === 'one-time' ? safeUsage * safeMonths : safeUsage)).toFixed(1) }} GB）。
          </div>
        </div>
      </div>
    </div>

    <div v-else class="calc-grid">
      <div class="calc-inputs">
        <div class="field">
          <label for="est-web">每天网页 / AI 对话 / 文档办公（小时）</label>
          <input id="est-web" v-model.number="webHoursPerDay" type="number" min="0" step="0.5" />
        </div>
        <div class="field">
          <label for="est-vid">每天海外视频播放（小时）</label>
          <input id="est-vid" v-model.number="videoHoursPerDay" type="number" min="0" step="0.5" />
        </div>
        <div class="field">
          <label for="est-qual">主流视频清晰度</label>
          <select id="est-qual" v-model="videoQuality">
            <option value="720p">720P 标清（约 0.9 GB/小时）</option>
            <option value="1080p">1080P 高清（约 1.8 GB/小时）</option>
            <option value="4k">4K 超清（约 5.5 GB/小时）</option>
          </select>
        </div>
        <div class="field">
          <label for="est-dl">每月额外大文件 / Docker / 模型下载（GB）</label>
          <input id="est-dl" v-model.number="extraDownloadGb" type="number" min="0" step="5" />
        </div>
      </div>

      <div class="calc-results tabular-nums">
        <h3>每月实际传输流量估算</h3>
        <div class="metric-row">
          <span>预计每月净传输需求</span>
          <strong>{{ estimatedMonthlyGb.toFixed(1) }} GB / 月</strong>
        </div>
        <div class="metric-row">
          <span>若主力节点为 1.5x 倍率需买标称额度</span>
          <strong>≥ {{ Math.ceil(estimatedMonthlyGb * 1.5) }} GB / 月</strong>
        </div>
        <div class="metric-row">
          <span>若主力节点为 2.0x 倍率需买标称额度</span>
          <strong>≥ {{ Math.ceil(estimatedMonthlyGb * 2) }} GB / 月</strong>
        </div>
        <button type="button" class="btn-apply" @click="applyEstimatedToCost">
          将 {{ Math.ceil(estimatedMonthlyGb) }} GB 填入成本计算器 →
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.calc-wrap {
  margin: 24px 0 36px;
}
.calc-mode-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
  align-items: center;
}
.mode-tab {
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid rgba(107, 70, 193, 0.22);
  background: #ffffff;
  color: #334155;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
}
.mode-tab.active {
  background: #6b46c1;
  color: #ffffff;
  border-color: #6b46c1;
}
.btn-reset {
  margin-left: auto;
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #475569;
  font-size: 13px;
  cursor: pointer;
}
.preset-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
  font-size: 13.5px;
  color: var(--ink-2);
}
.calc-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 20px;
}
.calc-inputs,
.calc-results {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px 22px;
}
.calc-inputs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field-full {
  grid-column: 1 / -1;
}
.field label {
  font-size: 13px;
  font-weight: 700;
  color: var(--ink-2);
}
.field input,
.field select {
  min-height: 42px;
  padding: 8px 10px;
  border: 1px solid var(--border-strong);
  border-radius: 9px;
  background: #ffffff;
}
.calc-results h3 {
  margin: 0 0 14px;
  font-size: 18px;
}
.metric-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid var(--border);
  font-size: 14.5px;
  gap: 10px;
}
.metric-row strong {
  font-size: 18px;
  color: var(--p);
  text-align: right;
}
.sub-metric {
  font-size: 12.5px;
  color: #64748b;
  font-weight: 500;
}
.btn-apply {
  margin-top: 16px;
  width: 100%;
  padding: 10px 14px;
  border-radius: 10px;
  border: none;
  background: #6b46c1;
  color: #ffffff;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
}
.gap-alert {
  margin-top: 14px;
  margin-bottom: 14px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #fff3f2;
  border: 1px solid #f4b8b4;
  color: #7d1d17;
  font-size: 13.5px;
}
.ok-note {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #f3f9e8;
  border: 1px solid #c9e396;
  color: #2c3807;
  font-size: 13.5px;
}
@media (max-width: 860px) {
  .calc-grid,
  .calc-inputs {
    grid-template-columns: 1fr;
  }
  .btn-reset {
    margin-left: 0;
  }
}
</style>
