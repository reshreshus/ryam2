<template>
  <header class="mb-6 flex items-center gap-3">
    <span class="font-mono text-micro uppercase tracking-[0.16em] text-violet">{{ index }}</span>
    <h2 :id="id" class="font-display text-title whitespace-nowrap text-ink">
      {{ title }}
    </h2>
    <span class="h-px flex-1 bg-gold-dim/35" aria-hidden="true" />
  </header>
</template>

<script setup lang="ts">
defineProps<{
  id: string
  index: string
  title: string
}>()
</script>
