<template>
  <aside
    class="chip-parchment w-full px-4 py-3 md:px-5 md:py-4"
    aria-label="Current focus"
  >
    <p class="font-mono text-micro uppercase tracking-[0.16em] text-ink-soft">
      Current focus
    </p>
    <p class="mt-2 font-display text-heading text-ink">
      {{ currentFocus.title }}
    </p>
    <p class="mt-1 text-caption text-ink-soft">
      {{ currentFocus.summary }}
    </p>
  </aside>
</template>

<script setup lang="ts">
import { currentFocus } from '~/utils/realms'
</script>
