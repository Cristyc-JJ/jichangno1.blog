<script setup lang="ts">
import { ref } from 'vue';

const activeBranch = ref<'single' | 'broadband' | 'service'>('single');

const branches = {
  single: {
    title: '只有一台设备异常（另一台手机或电脑正常）',
    step1: '核对异常设备的系统时间与时区（误差超过 60 秒会导致 TLS/VMess 握手失败），并检查是否残留了旧代理工具的环境变量或浏览器扩展。',
    outcome: '若开启手机热点后仍仅该设备异常，90% 属于本地代理配置、系统时间或残留扩展冲突。',
    links: [
      { text: '手机可用、电脑不可用排查清单', href: '/fix/one-device/' },
      { text: '显示已连接但打不开网页恢复步骤', href: '/fix/connected/' }
    ]
  },
  broadband: {
    title: '同一宽带下所有设备全部异常（切手机热点恢复）',
    step1: '断开 Wi-Fi 改用手机 4G/5G 热点，只改变这一个变量后测试同一节点与订阅更新。',
    outcome: '若热点下立即恢复，说明问题位于家庭路由器 DNS 劫持、IPv6 优先回退或宽带运营商链路拦截。',
    links: [
      { text: '宽带超时但手机热点正常的单变量排查', href: '/fix/network/' },
      { text: '白天可用、晚上卡顿如何区分 Wi-Fi 与线路', href: '/fix/evening/' }
    ]
  },
  service: {
    title: '只有单一服务异常（如仅 GitHub 或仅订阅更新失败）',
    step1: '确认其他境外常规网页是否正常打开，然后分别检查分流规则（是否误走直连）、Git 代理端口或订阅接口的 HTTP 状态码。',
    outcome: '多数属于分流规则命中偏差、终端未走代理端口或订阅套餐已过期返回了 HTML 登录页。',
    links: [
      { text: 'GitHub 与 GitLab 同时打不开怎么定位', href: '/fix/github/' },
      { text: '订阅更新失败如何区分过期与格式错误', href: '/fix/refresh/' }
    ]
  }
};
</script>

<template>
  <section class="triage-box" aria-label="故障症状快速分诊">
    <div class="triage-tabs" role="tablist">
      <button
        type="button"
        role="tab"
        :aria-selected="activeBranch === 'single'"
        :class="{ on: activeBranch === 'single' }"
        @click="activeBranch = 'single'"
      >
        只有一台设备异常
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="activeBranch === 'broadband'"
        :class="{ on: activeBranch === 'broadband' }"
        @click="activeBranch = 'broadband'"
      >
        同一宽带全部异常
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="activeBranch === 'service'"
        :class="{ on: activeBranch === 'service' }"
        @click="activeBranch = 'service'"
      >
        单一服务或订阅异常
      </button>
    </div>

    <div class="triage-panel">
      <h3>{{ branches[activeBranch].title }}</h3>
      <p><strong>第一步操作：</strong>{{ branches[activeBranch].step1 }}</p>
      <p><strong>判断结果：</strong>{{ branches[activeBranch].outcome }}</p>
      <div class="triage-links">
        <a
          v-for="l in branches[activeBranch].links"
          :key="l.href"
          :href="l.href"
          class="btn-cta"
        >
          {{ l.text }} →
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.triage-box {
  margin: 22px 0 32px;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
}

.triage-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.triage-tabs button {
  min-height: 42px;
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid var(--border-strong);
  font-weight: 700;
  font-size: 14px;
  color: var(--ink-2);
}

.triage-tabs button.on {
  background: var(--p);
  border-color: var(--p);
  color: #ffffff;
}

.triage-panel h3 {
  margin: 0 0 10px;
  font-size: 18px;
}

.triage-panel p {
  margin: 0 0 10px;
  color: var(--ink-2);
}

.triage-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
}
</style>
