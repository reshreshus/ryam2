<template>
  <NuxtLink
    :to="currentFocus.to"
    class="chip-parchment group block w-full px-4 py-3 no-underline transition duration-500 ease-realm hover:border-gold/60 md:px-5 md:py-4"
    :aria-label="t('status.currentFocus')"
  >
    <p class="font-mono text-micro uppercase tracking-[0.16em] text-ink-soft">
      {{ t('status.currentFocus') }}
    </p>
    <p class="mt-2 flex items-center gap-2 font-display text-heading text-ink">
      {{ t('status.buildingWaifu') }}
      <ArrowRight
        class="size-4 text-gold-dim transition duration-500 ease-realm group-hover:translate-x-1"
        :stroke-width="1.8"
        aria-hidden="true"
      />
    </p>
    <p class="mt-1 text-caption text-ink-soft">
      {{ t('status.waifuSummary') }}
    </p>
  </NuxtLink>
</template>

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { currentFocus } from '~/utils/realms'

const { t } = useI18n()
</script>
