<template>
  <header class="mb-6 flex items-end justify-between gap-4 border-b border-violet/25 pb-3">
    <div>
      <p v-if="eyebrow" class="eyebrow mb-1 text-gold">
        {{ eyebrow }}
      </p>
      <h2 :id="id" class="font-display text-title text-parchment-warm">
        {{ title }}
      </h2>
    </div>
    <slot />
  </header>
</template>

<script setup lang="ts">
defineProps<{
  id?: string
  title: string
  eyebrow?: string
}>()
</script>
