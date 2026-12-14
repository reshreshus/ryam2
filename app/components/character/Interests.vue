<template>
  <ul class="grid grid-cols-2 gap-3 md:grid-cols-4">
    <li
      v-for="interest in interests"
      :key="interest.id"
      class="chip-parchment flex items-center gap-2.5 rounded-md px-3 py-2.5"
    >
      <component
        :is="interest.icon"
        class="size-4 shrink-0 text-gold-dim"
        :stroke-width="1.6"
        aria-hidden="true"
      />
      <span class="text-sm text-ink">{{ t(`character.interest.${interest.id}`) }}</span>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { interests } from '~/data/character'

const { t } = useI18n()
</script>
