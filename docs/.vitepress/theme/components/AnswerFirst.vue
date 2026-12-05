<script setup lang="ts">
defineProps<{
  tag?: string
  summary: string
  points?: string[]
}>()
</script>

<template>
  <aside class="gdb-answer-box" aria-label="核心结论直答">
    <div class="gdb-answer-head">
      <span class="gdb-answer-tag">{{ tag || '核心结论直答 · Answer-First' }}</span>
    </div>
    <p class="gdb-answer-body">{{ summary }}</p>
    <ul v-if="points && points.length" class="gdb-answer-points">
      <li v-for="(pt, idx) in points" :key="idx">{{ pt }}</li>
    </ul>
  </aside>
</template>
