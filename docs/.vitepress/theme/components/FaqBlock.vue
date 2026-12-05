<script setup lang="ts">
export interface FaqItem {
  q: string
  a: string
}

defineProps<{
  title?: string
  items: FaqItem[]
}>()
</script>

<template>
  <section class="gdb-section" aria-label="常见问题">
    <div class="gdb-section-head">
      <div>
        <h2 class="gdb-section-title">{{ title || '常见问题与实操答疑（FAQ）' }}</h2>
      </div>
    </div>
    <div class="gdb-faq-list">
      <div v-for="(item, idx) in items" :key="idx" class="gdb-faq-item">
        <h3 class="gdb-faq-q">{{ item.q }}</h3>
        <p class="gdb-faq-a">{{ item.a }}</p>
      </div>
    </div>
  </section>
</template>
