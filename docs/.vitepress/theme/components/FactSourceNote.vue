<script setup lang="ts">
defineProps<{
  title?: string
  scope?: string
}>()
</script>

<template>
  <div class="gdb-fact-box">
    <strong>{{ title || '数据口径与实测边界说明：' }}</strong>
    <span>
      {{
        scope ||
        '本站所有选型分析围绕多端客户端（Clash Verge Rev / Shadowrocket / v2rayN / sing-box）订阅兼容性、规则分流实操与晚高峰 20:00—23:00 稳连逻辑展开。核心梯队套餐标价来自公开选型表整理，备选扩展库与所有折扣码实际抵扣规则以服务商官网结算页为准；跨境网络受本地宽带运营商、DNS 解析及设备规则影响，建议优先采用月付或短周期按量方案完成晚高峰实测后再续费。'
      }}
    </span>
  </div>
</template>
