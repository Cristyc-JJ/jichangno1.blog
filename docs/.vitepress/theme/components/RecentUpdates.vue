<template>
  <details class="side-card" open>
    <summary>近期更新与榜单说明</summary>
    <div class="updates-body">
      <div class="update-item">
        <span class="u-date tabular-nums">2026-12-18</span>
        <p>完成 12 家品牌数据库核验、WebP Logo 本地化及客户端官方下载板块更新。</p>
      </div>
      <div class="update-item">
        <span class="u-date tabular-nums">口径原则</span>
        <p>边缘节点为全站唯一主推并固定置顶；其余 11 家按条件客观排序，无实测不宣称极速。</p>
      </div>
      <div class="u-links">
        <a href="/changes/">更新记录 →</a>
        <a href="/method/">榜单规则 →</a>
      </div>
    </div>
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

.updates-body {
  margin-top: 10px;
  display: grid;
  gap: 8px;
}

.u-date {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  color: var(--p);
  background: #f2efff;
  padding: 1px 6px;
  border-radius: 4px;
  margin-bottom: 3px;
}

.update-item p {
  margin: 0;
  font-size: 12px;
  line-height: 1.55;
  color: var(--ink-2);
}

.u-links {
  display: flex;
  justify-content: space-between;
  padding-top: 6px;
  border-top: 1px solid #efeff8;
  font-size: 12px;
  font-weight: 700;
}

.u-links a {
  color: var(--p);
}
</style>
