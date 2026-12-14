<template>
  <ol v-if="experience.length" class="relative flex flex-col gap-8 border-l border-violet/35 pl-6">
    <li v-for="entry in experience" :key="entry.id" class="relative">
      <span
        class="absolute top-2 -left-[1.72rem] size-2.5 rotate-45 border border-gold bg-void"
        aria-hidden="true"
      />
      <p class="font-mono text-micro uppercase tracking-[0.14em] text-lavender-muted">
        {{ entry.period }}
      </p>
      <h3 class="mt-1 font-display text-heading text-parchment-warm">
        {{ entry.role }}
        <span class="text-lavender">· {{ entry.organization }}</span>
      </h3>
      <p class="mt-2 max-w-2xl text-sm text-lavender">
        {{ entry.summary }}
      </p>
      <p v-if="entry.stack.length" class="mt-2 font-mono text-caption text-gold-dim">
        {{ entry.stack.join(' · ') }}
      </p>
    </li>
  </ol>

  <p
    v-else
    class="rounded-panel border border-dashed border-violet/40 px-5 py-6 text-sm text-lavender-muted"
  >
    {{ t('character.experience.empty') }}
  </p>
</template>

<script setup lang="ts">
import { experience } from '~/data/character'

const { t } = useI18n()
</script>
